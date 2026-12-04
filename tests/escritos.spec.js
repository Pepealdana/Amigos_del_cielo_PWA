const { test, expect } = require("@playwright/test");

test.describe("Escritos espirituales", () => {
    test("muestra la obra de Santa Faustina y enlaza al texto de referencia", async ({ page }) => {
        await page.goto("/?ruta=portada&novena=santa-faustina-kowalska");
        await expect(page.locator(".author-writings")).toContainText("Diario");
        await expect(page.locator(".author-writings a")).toHaveAttribute("href", /saint-faustina\.org/);
        await page.goto("/?ruta=dia&novena=santa-faustina-kowalska&dia=6");
        await expect(page.locator(".author-writing-day")).toContainText("No se reproduce un fragmento");
    });

    test("muestra el fragmento de Nada te turbe con referencia", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=santa-teresa-de-avila&dia=1");
        const section = page.locator(".author-writing-day");
        await expect(section).toContainText("Nada te turbe");
        await expect(section).toContainText("Letrilla");
        await expect(section).toContainText("Solo Dios basta");
    });

    test("el banco tiene esquema válido y autores únicos", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(async () => {
            const data = await (await fetch("./data/escritos.json")).json();
            return { version: data.schemaVersion, count: data.authors.length,
                unique: new Set(data.authors.map(x => x.authorId)).size === data.authors.length,
                valid: data.authors.every(x => x.authorId && Array.isArray(x.works) && x.works.length) };
        });
        expect(result.version).toBe(1);
        expect(result.count).toBeGreaterThanOrEqual(10);
        expect(result.unique).toBe(true);
        expect(result.valid).toBe(true);
    });
});
