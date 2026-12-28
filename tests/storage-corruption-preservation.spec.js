const { test, expect } = require("@playwright/test");

test.describe("Protección del progreso ante almacenamiento dañado", () => {
    test("no sobrescribe el JSON corrupto durante la carga inicial del progreso", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const corrupto = '{"san-jose":';
            localStorage.setItem(STORAGE_KEYS.PROGRESS, corrupto);
            state.ultimaNovenaId = "dato-anterior";

            cargarProgreso();

            return {
                contenidoConservado: localStorage.getItem(STORAGE_KEYS.PROGRESS),
                progresoEnMemoria: state.progreso,
                ultimaNovenaId: state.ultimaNovenaId
            };
        });

        expect(result.contenidoConservado).toBe('{"san-jose":');
        expect(result.progresoEnMemoria).toEqual({});
        expect(result.ultimaNovenaId).toBeNull();
    });

    test("no reemplaza un valor JSON válido pero incompatible con el formato de progreso", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const incompatible = JSON.stringify(["dato", "no", "compatible"]);
            localStorage.setItem(STORAGE_KEYS.PROGRESS, incompatible);

            cargarProgreso();

            return {
                contenidoConservado: localStorage.getItem(STORAGE_KEYS.PROGRESS),
                progresoEnMemoria: state.progreso
            };
        });

        expect(result.contenidoConservado).toBe('["dato","no","compatible"]');
        expect(result.progresoEnMemoria).toEqual({});
    });

    test("no escribe ni borra progreso cuando el navegador bloquea su lectura", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const originalGetItem = Storage.prototype.getItem;
            const originalSetItem = Storage.prototype.setItem;
            const previo = JSON.stringify({ "san-jose": { dia: 4 } });
            originalSetItem.call(localStorage, STORAGE_KEYS.PROGRESS, previo);
            let writes = 0;

            Storage.prototype.getItem = function (key) {
                if (key === STORAGE_KEYS.PROGRESS) {
                    throw new DOMException("Storage access denied", "SecurityError");
                }
                return originalGetItem.call(this, key);
            };
            Storage.prototype.setItem = function (key, value) {
                if (key === STORAGE_KEYS.PROGRESS) writes += 1;
                return originalSetItem.call(this, key, value);
            };

            cargarProgreso();

            Storage.prototype.getItem = originalGetItem;
            Storage.prototype.setItem = originalSetItem;

            return {
                contenidoConservado: localStorage.getItem(STORAGE_KEYS.PROGRESS),
                writes,
                progresoEnMemoria: state.progreso
            };
        });

        expect(result.contenidoConservado).toBe('{"san-jose":{"dia":4}}');
        expect(result.writes).toBe(0);
        expect(result.progresoEnMemoria).toEqual({});
    });
});
