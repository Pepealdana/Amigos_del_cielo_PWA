const { test, expect } = require("@playwright/test");

test.describe("Límite de tamaño de copias de seguridad", () => {
    test("mide bytes UTF-8 y rechaza contenido multibyte superior a 5 MB", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            // Cada emoji ocupa 2 unidades UTF-16, pero 4 bytes en UTF-8.
            // La longitud JS queda por debajo de 5 MB y el tamaño UTF-8 lo supera.
            const texto = "😀".repeat(1_310_721);
            return {
                longitudUtf16: texto.length,
                bytesUtf8: new TextEncoder().encode(texto).byteLength,
                validacion: validarRespaldo(texto)
            };
        });

        expect(result.longitudUtf16).toBeLessThan(5 * 1024 * 1024);
        expect(result.bytesUtf8).toBeGreaterThan(5 * 1024 * 1024);
        expect(result.validacion.ok).toBe(false);
        expect(result.validacion.error).toContain("5 MB");
    });
});
