const { test, expect } = require("@playwright/test");

test.describe("Recuperación de migraciones cuando se agota el almacenamiento", () => {
    test("conserva el registro anterior y completa la migración cuando vuelve a haber espacio", async ({ page }) => {
        await page.goto("/");

        const result = await page.evaluate(() => {
            const originalSetItem = Storage.prototype.setItem;
            const originalGetItem = Storage.prototype.getItem;
            const legacy = {
                "san-jose": {
                    dia: 2,
                    completados: [1, 2],
                    completada: true,
                    fechaInicio: "2026-12-20T10:00:00.000Z",
                    fechaFinalizacion: "2026-12-28T10:00:00.000Z"
                }
            };
            const legacyJson = JSON.stringify(legacy);
            originalSetItem.call(localStorage, STORAGE_KEYS.PROGRESS, legacyJson);

            Storage.prototype.setItem = function (key, value) {
                if (key === STORAGE_KEYS.PROGRESS) {
                    throw new DOMException("Quota exceeded", "QuotaExceededError");
                }
                return originalSetItem.call(this, key, value);
            };

            cargarProgreso();
            const persistedAfterQuotaFailure = originalGetItem.call(localStorage, STORAGE_KEYS.PROGRESS);
            const migratedInMemory = state.progreso["san-jose"];

            // Simular que el usuario libera espacio y vuelve a cargar el progreso.
            Storage.prototype.setItem = originalSetItem;
            cargarProgreso();

            const persistedAfterRetry = JSON.parse(
                originalGetItem.call(localStorage, STORAGE_KEYS.PROGRESS)
            );

            return {
                legacyPreservedAfterFailure: persistedAfterQuotaFailure === legacyJson,
                memoryHasMigratedDays: migratedInMemory.diasVisitados,
                persistedMigratedDays: persistedAfterRetry["san-jose"].diasVisitados,
                persistedInitiated: persistedAfterRetry["san-jose"].iniciada,
                persistedHistory: persistedAfterRetry["san-jose"].historialCompletaciones
            };
        });

        expect(result.legacyPreservedAfterFailure).toBe(true);
        expect(result.memoryHasMigratedDays).toEqual([1, 2]);
        expect(result.persistedMigratedDays).toEqual([1, 2]);
        expect(result.persistedInitiated).toBe(true);
        expect(result.persistedHistory).toHaveLength(1);
        expect(result.persistedHistory[0].fechaFinalizacion).toBe("2026-12-28T10:00:00.000Z");
    });
});
