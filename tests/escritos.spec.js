const { test, expect } = require("@playwright/test");

test.describe("Escritos y legado espiritual", () => {
    test("muestra una síntesis útil del Diario de Santa Faustina sin reproducir texto protegido", async ({ page }) => {
        await page.goto("/?ruta=portada&novena=santa-faustina-kowalska");
        const section = page.locator(".author-writings");
        await expect(section).toContainText("Diario");
        await expect(section).toContainText("Seis cuadernos");
        await expect(section).toContainText("Síntesis editorial");
        await expect(section).not.toContainText("en preparación");
        await expect(section).not.toContainText("Síntesis editorial");
        await page.goto("/?ruta=dia&novena=santa-faustina-kowalska&dia=6");
        await expect(page.locator(".author-writing-day")).toContainText("Seis cuadernos");
        await expect(page.locator(".author-writing-day")).not.toContainText("Estamos preparando");
    });

    test("muestra el fragmento de Nada te turbe con referencia", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=santa-teresa-de-avila&dia=1");
        const section = page.locator(".author-writing-day");
        await expect(section).toContainText("Nada te turbe");
        await expect(section).toContainText("Letrilla");
        await expect(section).toContainText("Solo Dios basta");
    });

    test("muestra contenido editorial de Camino en la ficha de san Josemaría", async ({ page }) => {
        await page.goto("/?ruta=portada&novena=san-josemaria-escriva");
        const section = page.locator(".author-writings");
        await expect(section).toContainText("Camino");
        await expect(section).toContainText("Camino");
        await expect(section).not.toContainText("en preparación");
        await expect(section.locator("a")).toHaveCount(0);
    });


    test("muestra un fragmento literal de Las moradas de santa Teresa con referencia exacta", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=santa-teresa-de-avila&dia=2");
        const section = page.locator(".author-writing-day");
        await expect(section).toContainText("Las moradas");
        await expect(section).toContainText("Terceras Moradas, capítulo 1");
        await expect(section).toContainText("probado por obras");
        await expect(section).toContainText("determinación de nuestra voluntad");
        await expect(section).not.toContainText("Síntesis editorial");
    });


    test("muestra lecturas auténticas de Teresa, Teresita y Alfonso", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=santa-teresita-de-lisieux&dia=4");
        await expect(page.locator(".author-writing-day")).toContainText("El amor de Nuestro Señor");
        await expect(page.locator(".author-writing-day")).toContainText("Manuscrito A, capítulo I");

        await page.goto("/?ruta=dia&novena=san-alfonso-maria-de-ligorio&dia=1");
        await expect(page.locator(".author-writing-day")).toContainText("Toda la santidad y toda la perfección");
        await expect(page.locator(".author-writing-day")).toContainText("capítulo I, §1");
    });

    test("muestra la Confessio de san Patricio como traducción propia del latín", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-patricio&dia=1");
        const section = page.locator(".author-writing-day");
        await expect(section).toContainText("creció en mí el amor de Dios");
        await expect(section).toContainText("traducción propia del texto latino");
    });

    test("no muestra una sección vacía cuando no hay escrito propio verificado para ese día", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-josemaria-escriva&dia=1");
        await expect(page.locator(".author-writing-day")).toHaveCount(0);
    });

    test("todas las obras del banco tienen síntesis y los identificadores son únicos", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(async () => {
            const data = await (await fetch("./data/escritos.json")).json();
            return {
                version: data.schemaVersion,
                count: data.authors.length,
                uniqueAuthors: new Set(data.authors.map(x => x.authorId)).size === data.authors.length,
                allWorksHaveDescription: data.authors.every(author =>
                    author.works.length > 0 &&
                    author.works.every(work => typeof work.description === "string" && work.description.trim().length > 30) &&
                    new Set(author.works.map(work => work.id)).size === author.works.length
                ),
                quotesHaveMetadata: data.authors.every(author => author.dailyTexts.every(entry =>
                    entry.excerpt && entry.reference && entry.attribution && entry.sourceName && entry.sourceUrl
                )),
                quoteCount: data.authors.reduce((total, author) => total + author.dailyTexts.length, 0)
            };
        });
        expect(result.version).toBe(1);
        expect(result.count).toBe(25);
        expect(result.uniqueAuthors).toBe(true);
        expect(result.allWorksHaveDescription).toBe(true);
        expect(result.quotesHaveMetadata).toBe(true);
        expect(result.quoteCount).toBe(10);
    });
});
