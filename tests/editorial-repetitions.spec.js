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
    .replace(/[\\u0300-\\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\\s+/g, " ");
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
