const { test, expect } = require("@playwright/test");

test("Santo Niño de Atocha está integrado en el catálogo y disponible offline", async ({ request }) => {
    const [novenaResponse, catalogResponse, indexResponse, imageResponse] = await Promise.all([
        request.get("/data/santo-nino-de-atocha.json"),
        request.get("/data/catalog/devociones.json"),
        request.get("/data/novenas.json"),
        request.get("/assets/images/santos/file_000000006bb89212af6a96314035f8f5.png")
    ]);

    expect(novenaResponse.ok()).toBeTruthy();
    expect(catalogResponse.ok()).toBeTruthy();
    expect(indexResponse.ok()).toBeTruthy();
    expect(imageResponse.ok()).toBeTruthy();

    const [novena, catalog, index] = await Promise.all([
        novenaResponse.json(), catalogResponse.json(), indexResponse.json()
    ]);
    const catalogEntry = catalog.items.find(item => item.id === "santo-nino-de-atocha");
    const indexEntry = index.find(item => item.id === "santo-nino-de-atocha");

    expect(novena.days).toHaveLength(9);
    expect(novena.openingPrayer).toContain("En el nombre del Padre");
    expect(novena.closingPrayer).toContain("Jesús Niño");
    expect(novena.image).toBe("assets/images/santos/file_000000006bb89212af6a96314035f8f5.png");
    expect(catalogEntry.sourceFile).toBe("data/santo-nino-de-atocha.json");
    expect(catalogEntry.calendarEvents[0].schedulesNovena).toBe(true);
    expect(indexEntry.file).toBe("data/santo-nino-de-atocha.json");
    expect(novena.days.every((day, i) => day.day === i + 1)).toBe(true);
    expect(new Set(novena.days.map(day => day.reflection)).size).toBe(9);
    expect(new Set(novena.days.map(day => day.action)).size).toBe(9);
});

test("Service Worker precarga el contenido de la novena del Santo Niño de Atocha", async ({ request }) => {
    const response = await request.get("/service-worker.js");
    expect(response.ok()).toBeTruthy();
    const source = await response.text();
    expect(source).toContain('"./data/santo-nino-de-atocha.json"');
    expect(source).toContain('amigos-del-cielo-v502');
});
