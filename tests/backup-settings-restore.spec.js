const { test, expect } = require("@playwright/test");

test.describe("Restauración de preferencias desde respaldos parciales", () => {
    test("reemplazar usa valores predeterminados cuando faltan preferencias", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            state.configuracion = {
                tema: "oscuro",
                tamanoTexto: "grande",
                idioma: "en",
                region: "US"
            };
            const respaldo = crearRespaldo();
            respaldo.data.settings = { tema: "oscuro" };

            return prepararRestauracionBackup(respaldo, "reemplazar").settings;
        });

        expect(result).toEqual({
            tema: "oscuro",
            tamanoTexto: "normal",
            idioma: "es",
            region: "CO",
            recordatorios: { habilitados: false, hora: "19:00" }
        });
    });

    test("combinar conserva las preferencias locales que el respaldo no incluye", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            state.configuracion = {
                tema: "oscuro",
                tamanoTexto: "grande",
                idioma: "en",
                region: "US"
            };
            const respaldo = crearRespaldo();
            respaldo.data.settings = { tema: "claro" };

            return prepararRestauracionBackup(respaldo, "combinar").settings;
        });

        expect(result).toEqual({
            tema: "claro",
            tamanoTexto: "grande",
            idioma: "en",
            region: "US",
            recordatorios: { habilitados: false, hora: "19:00" }
        });
    });
});
