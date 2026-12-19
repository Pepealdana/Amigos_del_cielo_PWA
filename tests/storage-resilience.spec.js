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

});
