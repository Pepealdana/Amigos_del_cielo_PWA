const { test, expect } = require("@playwright/test");

test.describe("Resiliencia del almacenamiento local", () => {
    test("revierte el nuevo progreso en memoria cuando localStorage rechaza la escritura", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const originalSetItem = Storage.prototype.setItem;
            state.progreso = {};
            state.ultimaNovenaId = "novena-anterior";

            Storage.prototype.setItem = function (key, value) {
                if (key === STORAGE_KEYS.PROGRESS) {
                    throw new DOMException("Quota exceeded", "QuotaExceededError");
                }
                return originalSetItem.call(this, key, value);
            };

            const accepted = iniciarProgresoNovena("san-jose", 1);
            const snapshot = {
                accepted,
                progreso: state.progreso["san-jose"] || null,
                ultimaNovenaId: state.ultimaNovenaId
            };
            Storage.prototype.setItem = originalSetItem;
            return snapshot;
        });

        expect(result.accepted).toBe(false);
        expect(result.progreso).toBeNull();
        expect(result.ultimaNovenaId).toBe("novena-anterior");
    });

    test("restaura el registro anterior si falla la actualización del progreso", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const originalSetItem = Storage.prototype.setItem;
            const anterior = {
                dia: 2,
                diasVisitados: [1],
                iniciada: true,
                completada: false
            };
            state.progreso = { "san-jose": anterior };
            state.ultimaNovenaId = "san-jose";

            Storage.prototype.setItem = function (key, value) {
                if (key === STORAGE_KEYS.PROGRESS) throw new Error("Storage unavailable");
                return originalSetItem.call(this, key, value);
            };

            const accepted = guardarRegistroProgreso("san-jose", {
                ...anterior,
                dia: 3,
                diasVisitados: [1, 2]
            });
            const snapshot = {
                accepted,
                progreso: state.progreso["san-jose"],
                mismaReferencia: state.progreso["san-jose"] === anterior
            };
            Storage.prototype.setItem = originalSetItem;
            return snapshot;
        });

        expect(result.accepted).toBe(false);
        expect(result.progreso).toEqual({
            dia: 2,
            diasVisitados: [1],
            iniciada: true,
            completada: false
        });
        expect(result.mismaReferencia).toBe(true);
    });

    test("restaura favoritos y su orden si falla la escritura", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const originalSetItem = Storage.prototype.setItem;
            state.favoritos = ["san-jose", "santa-lucia", "san-miguel"];
            const antes = [...state.favoritos];

            Storage.prototype.setItem = function (key, value) {
                if (key === STORAGE_KEYS.FAVORITES) throw new Error("Storage unavailable");
                return originalSetItem.call(this, key, value);
            };

            const accepted = alternarFavorita("santa-lucia");
            const despues = [...state.favoritos];
            Storage.prototype.setItem = originalSetItem;
            return { accepted, antes, despues };
        });

        expect(result.accepted).toBe(false);
        expect(result.despues).toEqual(result.antes);
    });

    test("no abre el día 1 si falla el reinicio de una novena completada", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            let opened = false;
            let feedback = "";
            const reiniciarOriginal = reiniciarNovena;
            const abrirOriginal = abrirNovena;
            const feedbackOriginal = mostrarConfirmacionAccion;

            reiniciarNovena = () => false;
            abrirNovena = () => {
                opened = true;
                return Promise.resolve();
            };
            mostrarConfirmacionAccion = mensaje => {
                feedback = mensaje;
            };

            reiniciarYComenzarNovena("san-jose");

            reiniciarNovena = reiniciarOriginal;
            abrirNovena = abrirOriginal;
            mostrarConfirmacionAccion = feedbackOriginal;

            return { opened, feedback };
        });

        expect(result.opened).toBe(false);
        expect(result.feedback).toContain("No se pudo reiniciar");
        expect(result.feedback).toContain("conservado");
    });


    test("revierte el tema y restaura la interfaz si falla su persistencia", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const originalSetItem = Storage.prototype.setItem;
            const anterior = { ...state.configuracion, tema: "claro" };
            state.configuracion = anterior;

            Storage.prototype.setItem = function (key, value) {
                if (key === STORAGE_KEYS.SETTINGS) throw new Error("Storage unavailable");
                return originalSetItem.call(this, key, value);
            };

            cambiarTema("oscuro");
            const snapshot = {
                configuracion: state.configuracion,
                temaAplicado: document.documentElement.dataset.theme || document.documentElement.getAttribute("data-theme")
            };
            Storage.prototype.setItem = originalSetItem;
            return snapshot;
        });

        expect(result.configuracion.tema).toBe("claro");
        expect(result.temaAplicado).not.toBe("oscuro");
    });

    test("revierte el tamaño de texto si falla su persistencia", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const originalSetItem = Storage.prototype.setItem;
            const anterior = { ...state.configuracion, tamanoTexto: "normal" };
            state.configuracion = anterior;

            Storage.prototype.setItem = function (key, value) {
                if (key === STORAGE_KEYS.SETTINGS) throw new Error("Storage unavailable");
                return originalSetItem.call(this, key, value);
            };

            cambiarTamanoTexto("grande");
            const snapshot = {
                configuracion: state.configuracion,
                escala: getComputedStyle(document.documentElement).getPropertyValue("--text-scale").trim(),
                escalaEsperada: obtenerEscalaTexto("normal")
            };
            Storage.prototype.setItem = originalSetItem;
            return snapshot;
        });

        expect(result.configuracion.tamanoTexto).toBe("normal");
        expect(result.escala).toBe(result.escalaEsperada);
    });


    test("restaura los cinco apartados anteriores si falla la tercera escritura de una copia", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const keys = [STORAGE_KEYS.PROGRESS, STORAGE_KEYS.FAVORITES, STORAGE_KEYS.SETTINGS, STORAGE_KEYS.INTENTIONS, STORAGE_KEYS.ANNUAL_PATRON];
            const previous = keys.map((key, index) => JSON.stringify({ anterior: index }));
            keys.forEach((key, index) => localStorage.setItem(key, previous[index]));
            const originalSetItem = Storage.prototype.setItem;
            let writes = 0;
            Storage.prototype.setItem = function (key, value) {
                if (keys.includes(key)) {
                    writes += 1;
                    if (key === STORAGE_KEYS.SETTINGS && writes === 3) throw new DOMException("Quota exceeded", "QuotaExceededError");
                }
                return originalSetItem.call(this, key, value);
            };
            const accepted = guardarRestauracionBackup({
                progress: { nuevo: true }, favorites: ["nuevo"], settings: { tema: "oscuro" },
                intentions: { nueva: true }, annualPatron: { "2026": { santoId: "nuevo" } }
            });
            const after = keys.map(key => localStorage.getItem(key));
            Storage.prototype.setItem = originalSetItem;
            return { accepted, previous, after, writes };
        });
        expect(result.accepted).toBe(false);
        expect(result.after).toEqual(result.previous);
        expect(result.writes).toBeGreaterThanOrEqual(5);
    });

    test("continúa revirtiendo los apartados restantes si falla una escritura de rollback", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const keys = [STORAGE_KEYS.PROGRESS, STORAGE_KEYS.FAVORITES, STORAGE_KEYS.SETTINGS, STORAGE_KEYS.INTENTIONS, STORAGE_KEYS.ANNUAL_PATRON];
            const previous = keys.map((key, index) => JSON.stringify({ anterior: index }));
            keys.forEach((key, index) => localStorage.setItem(key, previous[index]));
            const originalSetItem = Storage.prototype.setItem;
            const rollbackAttempts = [];
            let failedRestore = false;
            let failedRollback = false;
            Storage.prototype.setItem = function (key, value) {
                if (key === STORAGE_KEYS.SETTINGS && !failedRestore) {
                    failedRestore = true;
                    throw new Error("Fallo de escritura principal");
                }
                if (key === STORAGE_KEYS.PROGRESS && failedRestore && !failedRollback && value === previous[0]) {
                    failedRollback = true;
                    throw new Error("Fallo de rollback");
                }
                if (keys.includes(key) && failedRestore) rollbackAttempts.push(key);
                return originalSetItem.call(this, key, value);
            };
            const accepted = guardarRestauracionBackup({
                progress: { nuevo: true }, favorites: ["nuevo"], settings: { tema: "oscuro" },
                intentions: { nueva: true }, annualPatron: { "2026": { santoId: "nuevo" } }
            });
            const after = keys.map(key => localStorage.getItem(key));
            Storage.prototype.setItem = originalSetItem;
            return { accepted, previous, after, rollbackAttempts };
        });
        expect(result.accepted).toBe(false);
        expect(result.rollbackAttempts).toEqual(expect.arrayContaining([
            STORAGE_KEYS.PROGRESS, STORAGE_KEYS.FAVORITES, STORAGE_KEYS.SETTINGS,
            STORAGE_KEYS.INTENTIONS, STORAGE_KEYS.ANNUAL_PATRON
        ]));
        expect(result.after[1]).toBe(result.previous[1]);
        expect(result.after[2]).toBe(result.previous[2]);
        expect(result.after[3]).toBe(result.previous[3]);
        expect(result.after[4]).toBe(result.previous[4]);
    });

});
