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
            const keys = ["adc-progress", "adc-favorites", "adc-settings", "adc-intentions", "adc-annual-patron"];
            const previous = keys.map((key, index) => JSON.stringify({ anterior: index }));
            keys.forEach((key, index) => localStorage.setItem(key, previous[index]));
            const originalSetItem = Storage.prototype.setItem;
            let writes = 0;
            Storage.prototype.setItem = function (key, value) {
                if (keys.includes(key)) {
                    writes += 1;
                    if (key === "adc-settings" && writes === 3) throw new DOMException("Quota exceeded", "QuotaExceededError");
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
            const keys = ["adc-progress", "adc-favorites", "adc-settings", "adc-intentions", "adc-annual-patron"];
            const previous = keys.map((key, index) => JSON.stringify({ anterior: index }));
            keys.forEach((key, index) => localStorage.setItem(key, previous[index]));
            const originalSetItem = Storage.prototype.setItem;
            const rollbackAttempts = [];
            let failedRestore = false;
            let failedRollback = false;
            Storage.prototype.setItem = function (key, value) {
                if (keys.includes(key) && failedRestore) rollbackAttempts.push(key);
                if (key === "adc-settings" && !failedRestore) {
                    failedRestore = true;
                    throw new Error("Fallo de escritura principal");
                }
                if (key === "adc-progress" && failedRestore && !failedRollback && value === previous[0]) {
                    failedRollback = true;
                    throw new Error("Fallo de rollback");
                }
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
            "adc-progress", "adc-favorites", "adc-settings",
            "adc-intentions", "adc-annual-patron"
        ]));
        expect(result.after[1]).toBe(result.previous[1]);
        expect(result.after[2]).toBe(result.previous[2]);
        expect(result.after[3]).toBe(result.previous[3]);
        expect(result.after[4]).toBe(result.previous[4]);
    });

    test("rechaza respaldos con valores de configuración manipulados", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const respaldo = crearRespaldo();
            const valido = validarRespaldo(JSON.stringify(respaldo)).ok;
            respaldo.data.settings.tema = 'claro" data-inyectado="si';
            const manipulado = validarRespaldo(JSON.stringify(respaldo));
            return { valido, manipulado };
        });
        expect(result.valido).toBe(true);
        expect(result.manipulado.ok).toBe(false);
    });

    test("normaliza preferencias locales antes de renderizar Configuración", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify({
                tema: 'claro" data-inyectado="si',
                tamanoTexto: "normal",
                idioma: "es",
                region: "CO",
                propiedadExtra: "<img src=x onerror=alert(1)>"
            }));
            cargarConfiguracion();
            const html = renderConfiguracion();
            return { configuracion: state.configuracion, html };
        });
        expect(result.configuracion).toEqual({
            tema: "claro",
            tamanoTexto: "normal",
            idioma: "es",
            region: "CO"
        });
        expect(result.html).not.toContain("data-inyectado");
        expect(result.html).not.toContain("propiedadExtra");
    });

    test("no modifica datos si falla la lectura previa de una copia de seguridad", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const keys = [
                STORAGE_KEYS.PROGRESS,
                STORAGE_KEYS.FAVORITES,
                STORAGE_KEYS.SETTINGS,
                STORAGE_KEYS.INTENTIONS,
                STORAGE_KEYS.ANNUAL_PATRON
            ];
            const previous = keys.map((key, index) => JSON.stringify({ anterior: index }));
            keys.forEach((key, index) => localStorage.setItem(key, previous[index]));

            const originalGetItem = Storage.prototype.getItem;
            const originalSetItem = Storage.prototype.setItem;
            let writes = 0;
            Storage.prototype.getItem = function (key) {
                if (key === STORAGE_KEYS.SETTINGS) {
                    throw new DOMException("Storage unavailable", "SecurityError");
                }
                return originalGetItem.call(this, key);
            };
            Storage.prototype.setItem = function (key, value) {
                if (keys.includes(key)) writes += 1;
                return originalSetItem.call(this, key, value);
            };

            const accepted = guardarRestauracionBackup({
                progress: { nuevo: true },
                favorites: ["nuevo"],
                settings: { tema: "oscuro" },
                intentions: { nueva: true },
                annualPatron: { "2026": { santoId: "nuevo" } }
            });

            Storage.prototype.getItem = originalGetItem;
            Storage.prototype.setItem = originalSetItem;
            const after = keys.map(key => localStorage.getItem(key));
            return { accepted, previous, after, writes };
        });

        expect(result.accepted).toBe(false);
        expect(result.after).toEqual(result.previous);
        expect(result.writes).toBe(0);
    });

    test("no muestra la novena como finalizada si falla el guardado de la finalización", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const finalizarOriginal = finalizarNovena;
            const confirmarOriginal = mostrarConfirmacionAccion;
            const tituloOriginal = actualizarTituloPagina;
            const renderizarOriginal = renderizar;
            let feedback = "";
            let tituloActualizado = false;
            let vistaRenderizada = false;

            state.novenaActual = { id: "san-jose" };
            state.origenNovena = "biblioteca";
            state.diaActual = 4;

            finalizarNovena = () => false;
            mostrarConfirmacionAccion = mensaje => { feedback = mensaje; };
            actualizarTituloPagina = () => { tituloActualizado = true; };
            renderizar = () => { vistaRenderizada = true; };

            finalizarNovenaActual();

            finalizarNovena = finalizarOriginal;
            mostrarConfirmacionAccion = confirmarOriginal;
            actualizarTituloPagina = tituloOriginal;
            renderizar = renderizarOriginal;

            return {
                feedback,
                tituloActualizado,
                vistaRenderizada,
                diaActual: state.diaActual
            };
        });

        expect(result.feedback).toContain("No se pudo completar el guardado de la finalización");
        expect(result.feedback).toContain("Comprueba el progreso e inténtalo de nuevo");
        expect(result.tituloActualizado).toBe(false);
        expect(result.vistaRenderizada).toBe(false);
        expect(result.diaActual).toBe(4);
    });

    test("guarda el último día y el historial de finalización en una sola escritura", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const originalSetItem = Storage.prototype.setItem;
            const inicio = "2026-12-20T10:00:00.000Z";
            state.progreso = {
                "san-jose": {
                    dia: 9,
                    diaInicio: 1,
                    diasVisitados: [1, 2, 3, 4, 5, 6, 7, 8],
                    iniciada: true,
                    completada: false,
                    fechaInicio: inicio,
                    fechaFinalizacion: null,
                    historialCompletaciones: []
                }
            };
            let writes = 0;
            Storage.prototype.setItem = function (key, value) {
                if (key === STORAGE_KEYS.PROGRESS) writes += 1;
                return originalSetItem.call(this, key, value);
            };

            const outcome = marcarDiaRezado("san-jose", 9);
            const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS));
            Storage.prototype.setItem = originalSetItem;
            return {
                outcome,
                writes,
                completed: stored["san-jose"].completada,
                days: stored["san-jose"].diasVisitados,
                history: stored["san-jose"].historialCompletaciones
            };
        });

        expect(result.outcome.ok).toBe(true);
        expect(result.outcome.completada).toBe(true);
        expect(result.writes).toBe(1);
        expect(result.completed).toBe(true);
        expect(result.days).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        expect(result.history).toHaveLength(1);
        expect(result.history[0].fechaFinalizacion).toBeTruthy();
    });

    test("no deja progreso completado sin historial si falla la escritura final", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const originalSetItem = Storage.prototype.setItem;
            const previous = {
                dia: 9,
                diaInicio: 1,
                diasVisitados: [1, 2, 3, 4, 5, 6, 7, 8, 9],
                iniciada: true,
                completada: true,
                fechaInicio: "2026-12-20T10:00:00.000Z",
                fechaFinalizacion: "2026-12-28T10:00:00.000Z",
                historialCompletaciones: []
            };
            state.progreso = { "san-jose": { ...previous } };
            const persistedBefore = JSON.stringify(state.progreso);
            localStorage.setItem(STORAGE_KEYS.PROGRESS, persistedBefore);

            Storage.prototype.setItem = function (key, value) {
                if (key === STORAGE_KEYS.PROGRESS) {
                    throw new DOMException("Quota exceeded", "QuotaExceededError");
                }
                return originalSetItem.call(this, key, value);
            };

            const accepted = finalizarNovena("san-jose");
            const memoryAfter = JSON.stringify(state.progreso);
            const persistedAfter = originalSetItem === Storage.prototype.setItem
                ? null
                : localStorage.getItem(STORAGE_KEYS.PROGRESS);
            Storage.prototype.setItem = originalSetItem;

            return {
                accepted,
                memoryAfter,
                persistedAfter,
                persistedBefore
            };
        });

        expect(result.accepted).toBe(false);
        expect(result.memoryAfter).toBe(result.persistedBefore);
        expect(result.persistedAfter).toBe(result.persistedBefore);
    });

    test("finalizar una novena registra el historial sin duplicarlo", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            state.progreso = {
                "san-jose": {
                    dia: 9,
                    diaInicio: 1,
                    diasVisitados: [1, 2, 3, 4, 5, 6, 7, 8, 9],
                    iniciada: true,
                    completada: true,
                    fechaInicio: "2026-12-20T10:00:00.000Z",
                    fechaFinalizacion: "2026-12-28T10:00:00.000Z",
                    historialCompletaciones: []
                }
            };
            const first = finalizarNovena("san-jose");
            const second = finalizarNovena("san-jose");
            return {
                first,
                second,
                history: state.progreso["san-jose"].historialCompletaciones
            };
        });

        expect(result.first).toBe(true);
        expect(result.second).toBe(true);
        expect(result.history).toHaveLength(1);
        expect(result.history[0].fechaFinalizacion).toBe("2026-12-28T10:00:00.000Z");
    });

});