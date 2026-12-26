const { test, expect } = require("@playwright/test");

async function loadNovena(request, file) {
    const response = await request.get("/data/" + file);
    expect(response.ok(), "Debe cargarse " + file).toBeTruthy();
    return response.json();
}

function uniqueDailyTexts(days, getter) {
    return new Set(days.map(getter)
        .filter(value => typeof value === "string" && value.trim())
        .map(value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .toLowerCase().replace(/\s+/g, " ").trim()));
}

test("Andacollo mantiene contenido histórico, aprendizaje y compromisos propios por jornada", async ({ request }) => {
    const novena = await loadNovena(request, "nuestra-senora-del-rosario-de-andacollo.json");
    expect(novena.days).toHaveLength(9);
    for (const [field, getter] of [
        ["life.text", day => day.life?.text],
        ["learning.text", day => day.learning?.text],
        ["action", day => day.action]
    ]) {
        expect(uniqueDailyTexts(novena.days, getter), field + " no debe repetirse entre jornadas").toHaveProperty("size", 9);
    }
    expect(novena.sources.length).toBeGreaterThanOrEqual(5);
});

test("Santa Eduviges presenta una enseñanza específica para cada uno de los nueve días", async ({ request }) => {
    const novena = await loadNovena(request, "santa-eduviges.json");
    expect(novena.days).toHaveLength(9);
    expect(uniqueDailyTexts(novena.days, day => day.learning?.text).size).toBe(9);
    expect(novena.sources.some(source => /vaticannews\.va/.test(source?.url || ""))).toBe(true);
});

test("San Óscar Romero presenta etapas históricas e intenciones diferenciadas", async ({ request }) => {
    const novena = await loadNovena(request, "san-oscar-romero.json");
    expect(novena.days).toHaveLength(9);
    expect(uniqueDailyTexts(novena.days, day => day.life?.text).size).toBe(9);
    expect(uniqueDailyTexts(novena.days, day => day.intention?.text).size).toBe(9);
    expect(novena.sources.some(source => /vatican\.va/.test(source?.url || ""))).toBe(true);
});


test("Novena de Aguinaldos conserva nueve consideraciones y sus oraciones tradicionales", async ({ request }) => {
    const novena = await loadNovena(request, "novena-de-aguinaldos.json");
    expect(novena.days).toHaveLength(9);
    expect(novena.days.every(day => typeof day.consideration === "string" && day.consideration.trim().length > 100)).toBe(true);
    expect(novena.days[8].rubric).toBe("Todo lo demás se reza como en el día primero.");
    expect(novena.prayers.daily).toContain("Benignísimo Dios de infinita caridad");
    expect(novena.prayers.mary).toContain("Soberana María");
    expect(novena.prayers.joseph).toContain("¡Oh santísimo José");
    expect(novena.prayers.child).toContain("Acordáos ¡oh dulcísimo Niño Jesús!");
    expect(novena.gozos).toHaveLength(13);
    expect(novena.gozosRefrain).toBe("¡Ven a nuestras almas! ¡Ven, no tardes tanto!");
});


test("Novena de Aguinaldos conserva fechas fijas y saltos de párrafo en el contenido", async ({ request }) => {
    const novena = await loadNovena(request, "novena-de-aguinaldos.json");
    const catalogResponse = await request.get("/data/catalog/devociones.json");
    expect(catalogResponse.ok()).toBeTruthy();
    const catalog = await catalogResponse.json();
    const entry = catalog.items.find(item => item.id === "novena-de-aguinaldos");

    expect(entry).toBeTruthy();
    expect(entry.feast.movable).toBe(false);
    expect(entry.feast.day).toBe(16);
    expect(entry.feast.month).toBe(12);
    expect(novena.feast.movable).toBe(false);
    expect(novena.feast.day).toBe(16);
    expect(novena.feast.month).toBe(12);
    expect(novena.feast.text).toContain("16 al 24 de diciembre");
    expect(novena.prayers.daily).toContain("\n\n");
    expect(novena.days.every(day => day.consideration.includes("\n\n"))).toBe(true);
    expect(novena.gozos).toHaveLength(13);
});
