const { test, expect } = require("@playwright/test");

test.describe("Recordatorios web", () => {
    async function simularPermisoConcedido(page) {
        await page.evaluate(() => {
            const NotificacionPrueba = function () {};
            NotificacionPrueba.permission = "granted";
            NotificacionPrueba.requestPermission = async () => "granted";
            Object.defineProperty(window, "Notification", {
                configurable: true,
                value: NotificacionPrueba
            });
        });
    }

    test("muestra la configuración de recordatorios y explica el alcance de esta versión", async ({ page }) => {
        await page.goto("/");
        await page.evaluate(() => navegar("configuracion"));

        await expect(page.getByRole("heading", { name: "Recordatorios de oración" })).toBeVisible();
        await expect(page.locator("#reminder-time")).toHaveValue("19:00");
        await expect(page.locator("#reminder-enabled")).toBeDisabled();
        await expect(page.locator(".reminder-support-note")).toContainText("mientras Amigos del Cielo permanece abierto");
    });

    test("normaliza y conserva las preferencias sin aceptar horas inválidas", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const normalizada = normalizarConfiguracionSegura({
                tema: "claro",
                tamanoTexto: "normal",
                idioma: "es",
                region: "CO",
                recordatorios: { habilitados: true, hora: "27:90" }
            });
            state.configuracion = normalizada;
            guardarConfiguracion();
            return {
                recordatorios: normalizada.recordatorios,
                guardado: JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS)).recordatorios
            };
        });

        expect(result.recordatorios).toEqual({ habilitados: true, hora: "19:00" });
        expect(result.guardado).toEqual({ habilitados: true, hora: "19:00" });
    });

    test("permite activar el recordatorio y guardar la hora cuando el permiso está concedido", async ({ page }) => {
        await page.goto("/");
        await simularPermisoConcedido(page);
        await page.evaluate(() => navegar("configuracion"));

        const enabled = page.locator("#reminder-enabled");
        await expect(enabled).toBeEnabled();
        await enabled.check();
        await page.locator("#reminder-time").fill("20:15");

        await expect.poll(() => page.evaluate(() => state.configuracion.recordatorios)).toEqual({
            habilitados: true,
            hora: "20:15"
        });
        await page.reload();
        await page.evaluate(() => navegar("configuracion"));
        await expect(page.locator("#reminder-enabled")).toBeChecked();
        await expect(page.locator("#reminder-time")).toHaveValue("20:15");
    });

    test("envía un único aviso cuando existe una novena en curso", async ({ page }) => {
        await page.goto("/");
        await simularPermisoConcedido(page);
        const resultado = await page.evaluate(async () => {
            state.catalogo = [{ id: "san-jose", name: "San José" }];
            state.progreso = {
                "san-jose": {
                    dia: 2,
                    diaInicio: 1,
                    diasVisitados: [1],
                    iniciada: true,
                    completada: false,
                    pausada: false,
                    fechaInicio: "2026-12-28T12:00:00.000Z"
                }
            };
            state.configuracion.recordatorios = { habilitados: true, hora: "19:00" };
            localStorage.removeItem("adc-reminder-last-fired");

            const contenedor = navigator.serviceWorker;
            const metodoOriginal = contenedor.getRegistration;
            window.__avisoPrueba = null;
            contenedor.getRegistration = async () => ({
                showNotification: async (title, options) => {
                    window.__avisoPrueba = { title, options };
                }
            });

            const fecha = new Date();
            fecha.setHours(19, 0, 0, 0);
            const primero = await ADCRecordatorios.comprobar(fecha);
            const segundo = await ADCRecordatorios.comprobar(fecha);
            contenedor.getRegistration = metodoOriginal;

            return { primero, segundo, aviso: window.__avisoPrueba };
        });

        expect(resultado.primero).toBe(true);
        expect(resultado.segundo).toBe(false);
        expect(resultado.aviso.title).toBe("Tu momento de oración");
        expect(resultado.aviso.options.body).toContain("San José");
        expect(resultado.aviso.options.body).toContain("Día 2");
    });

    test("no envía avisos si no hay ninguna novena en curso", async ({ page }) => {
        await page.goto("/");
        await simularPermisoConcedido(page);
        const resultado = await page.evaluate(async () => {
            state.progreso = {};
            state.configuracion.recordatorios = { habilitados: true, hora: "19:00" };
            localStorage.removeItem("adc-reminder-last-fired");
            const fecha = new Date();
            fecha.setHours(19, 0, 0, 0);
            return ADCRecordatorios.comprobar(fecha);
        });
        expect(resultado).toBe(false);
    });


    test("la actualización de la interfaz es idempotente y no crea mutaciones recursivas", async ({ page }) => {
        await page.goto("/");
        await page.evaluate(() => navegar("configuracion"));
        await expect(page.locator(".reminder-settings")).toBeVisible();

        const mutaciones = await page.evaluate(async () => {
            const panel = document.querySelector(".reminder-settings");
            let total = 0;
            const observer = new MutationObserver(records => {
                total += records.length;
            });
            observer.observe(panel, { childList: true, subtree: true });
            ADCRecordatorios.actualizarInterfaz();
            await new Promise(resolve => setTimeout(resolve, 60));
            observer.disconnect();
            return total;
        });

        expect(mutaciones).toBe(0);
    });

    test("el Service Worker contiene los manejadores Push y de apertura de notificaciones", async ({ request }) => {
        const response = await request.get("/service-worker.js");
        expect(response.ok()).toBeTruthy();
        const source = await response.text();
        expect(source).toContain('self.addEventListener("push"');
        expect(source).toContain('self.addEventListener("notificationclick"');
        expect(source).toContain("showNotification");
    });
});
