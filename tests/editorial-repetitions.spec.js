const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

const FILES = [
  "data/santa-maria-la-antigua.json",
  "data/nuestra-senora-reina-de-la-paz.json",
  "data/la-purisima.json",
  "data/nuestra-senora-de-la-divina-providencia.json",
  "data/nuestra-senora-de-la-almudena.json",
  "data/nuestra-senora-de-los-desamparados.json",
  "data/nuestra-senora-del-rosario-de-las-lajas.json",
  "data/nuestra-senora-del-valle.json",
  "data/nuestra-senora-del-rosario-de-chiquinquira-de-maracaibo.json",
  "data/nuestra-senora-de-el-cisne.json",
  "data/nuestra-senora-de-covadonga.json",
  "data/nuestra-senora-de-montserrat.json",
  "data/nuestra-senora-del-rocio.json"
];

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

test.describe("Intervención editorial: repetición diaria", () => {
  for (const relativePath of FILES) {
    test(relativePath, () => {
      const absolutePath = path.resolve(process.cwd(), relativePath);
      const novena = JSON.parse(fs.readFileSync(absolutePath, "utf8"));
      expect(novena.days, "La novena debe conservar sus nueve días").toHaveLength(9);

      const texts = novena.days.map(day => normalize(day.life?.text));
      expect(texts.every(Boolean), "Cada día debe tener una consideración histórica o espiritual").toBe(true);
      expect(new Set(texts).size, "No debe repetirse exactamente la consideración de un día a otro").toBe(9);
    });
  }
});


test("el inventario cuenta las 121 novenas y valida las dos estructuras especiales", () => {
  const catalogNames = ["santos", "beatos", "maria", "devociones"];
  const published = catalogNames.flatMap(name => {
    const catalog = JSON.parse(fs.readFileSync(
      path.resolve(process.cwd(), "data/catalog/" + name + ".json"), "utf8"
    ));
    return catalog.items.filter(item => item.status === "published" && item.sourceFile);
  });

  expect(published).toHaveLength(121);
  const special = published.filter(item =>
    ["divine-mercy", "traditional-christmas"].includes(item.prayerStructure?.type)
  );
  expect(special).toHaveLength(2);
  expect(published.length - special.length).toBe(119);

  const mercy = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/divina-misericordia.json"), "utf8"));
  expect(mercy.days).toHaveLength(9);
  for (const field of ["sourceReference", "theme", "title", "jesusText", "prayerAdapted", "eternalFather"]) {
    expect(mercy.days.every(day => typeof day[field] === "string" && day[field].trim())).toBe(true);
  }

  const christmas = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/novena-de-aguinaldos.json"), "utf8"));
  expect(christmas.days).toHaveLength(9);
  expect(christmas.days.every(day => typeof day.consideration === "string" && day.consideration.trim())).toBe(true);
  for (const prayer of ["daily", "mary", "joseph", "child"]) {
    expect(typeof christmas.prayers?.[prayer]).toBe("string");
    expect(christmas.prayers[prayer].trim()).not.toBe("");
  }
});
