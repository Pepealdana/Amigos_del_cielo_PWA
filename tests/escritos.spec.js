const { test, expect } = require("@playwright/test");

test.describe("Escritos y legado espiritual", () => {
    test("no muestra una síntesis como si fuera una lectura del Diario de Santa Faustina", async ({ page }) => {
        await page.goto("/?ruta=portada&novena=santa-faustina-kowalska");
        await expect(page.locator(".author-writings")).toHaveCount(0);
        await page.goto("/?ruta=dia&novena=santa-faustina-kowalska&dia=6");
        await expect(page.locator(".author-writing-day")).toHaveCount(0);
    });


    test("ofrece acompañamiento espiritual integrado en los nueve días de las 77 novenas publicadas", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(async () => {
            const entries = (await fetch("./data/novenas.json").then(response => response.json()))
                .filter(item => item.status === "published");
            await cargarEscritos();
            const contents = await Promise.all(entries.map(async item => {
                const novena = await fetch("./" + item.file).then(response => response.json());
                novena.escritos = obtenerEscritosAutor(novena.id);
                return { id: item.id, days: (novena.days || []).map(day => ({
                    day: day.day,
                    reading: obtenerAcompanamientoEspiritual(novena, day)
                })) };
            }));
            const missing = contents.flatMap(item => item.days
                .filter(day => !day.reading?.quote || !day.reading?.author || !day.reading?.document || !day.reading?.reference)
                .map(day => item.id + ":" + day.day));
            return {
                published: entries.length,
                totalDays: contents.reduce((sum, item) => sum + item.days.length, 0),
                missing
            };
        });
        expect(result.published).toBeGreaterThanOrEqual(77);
        expect(result.totalDays).toBe(result.published * 9);
        expect(result.missing).toEqual([]);
    });

    test("muestra una fuente pontificia integrada cuando no existe escrito propio disponible", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=santa-faustina-kowalska&dia=6");
        const section = page.locator(".papal-reading-day");
        await expect(section).toContainText("Para meditar");
        await expect(section).toContainText("Benedicto XVI");
        await expect(section).toContainText("Fuente documental");
        await expect(section).not.toContainText("Lee el pasaje completo en tu Biblia");
    });

    test("muestra el fragmento de Nada te turbe con referencia", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=santa-teresa-de-avila&dia=1");
        const section = page.locator(".author-writing-day");
        await expect(section).toContainText("Nada te turbe");
        await expect(section).toContainText("Letrilla");
        await expect(section).toContainText("Solo Dios basta");
    });

    test("no muestra fichas bibliográficas vacías de obras sin fragmentos", async ({ page }) => {
        await page.goto("/?ruta=portada&novena=san-josemaria-escriva");
        await expect(page.locator(".author-writings")).toHaveCount(0);
    });

    test("muestra lecturas auténticas de Teresa, Teresita y Alfonso", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=santa-teresita-de-lisieux&dia=4");
        await expect(page.locator(".author-writing-day")).toContainText("El amor de Nuestro Señor");
        await expect(page.locator(".author-writing-day")).toContainText("Manuscrito A, capítulo I");

        await page.goto("/?ruta=dia&novena=san-alfonso-maria-de-ligorio&dia=1");
        await expect(page.locator(".author-writing-day")).toContainText("Toda la santidad y toda la perfección");
        await expect(page.locator(".author-writing-day")).toContainText("capítulo I, §1");
    });


    test("muestra una carta misionera auténtica de san Francisco Javier", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-francisco-javier&dia=1");
        const section = page.locator(".author-writing-day");
        await expect(section).toContainText("cantares de su loor y alabanza");
        await expect(section).toContainText("Carta n.º 59");
        await expect(section).toContainText("20 de enero de 1548");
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
                rightsPolicy: data.rightsPolicy,
                claraFey: data.authors.find(author => author.authorId === "beata-clara-fey"),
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
                primarySources: ["san-francisco-de-asis", "santa-clara-de-asis", "san-benito-abad", "san-ignacio-de-loyola", "santa-laura-montoya"].every(id => {
                    const author = data.authors.find(item => item.authorId === id);
                    return author?.sourceResearch?.length > 0 && author.works.every(work => work.url);
                }),
                quoteCount: data.authors.reduce((total, author) => total + author.dailyTexts.length, 0)
            };
        });
        expect(result.version).toBe(1);
        expect(result.rightsPolicy?.principle).toContain("no comercial");
        expect(result.claraFey?.works.length).toBeGreaterThanOrEqual(4);
        expect(result.claraFey?.dailyTexts).toEqual([]);
        expect(result.claraFey?.works.every(work => work.digitalReproductionStatus !== "approved")).toBe(true);
        expect(result.count).toBeGreaterThanOrEqual(28);
        expect(result.uniqueAuthors).toBe(true);
        expect(result.allWorksHaveDescription).toBe(true);
        expect(result.quotesHaveMetadata).toBe(true);
        expect(result.primarySources).toBe(true);
        expect(result.quoteCount).toBe(15);
    });
});
