const { test, expect } = require("@playwright/test");

const CATALOG_ROUTES = [
  { name: "Santos", path: "/?ruta=santos" },
  { name: "Beatos", path: "/?ruta=beatos" }
];

test.describe("Estabilidad de galerías y encabezado en móvil", () => {
  for (const route of CATALOG_ROUTES) {
    test(route.name + ": las tarjetas comienzan en parejas", async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(route.path);

      const grid = page.locator("#view .catalog-page .catalog-grid").first();
      await expect(grid).toBeVisible();
      const cards = grid.locator(".catalog-card");
      await expect(cards.nth(1)).toBeVisible();

      const layout = await grid.evaluate(element => {
        const style = getComputedStyle(element);
        const first = element.querySelectorAll(".catalog-card");
        const firstBox = first[0].getBoundingClientRect();
        const secondBox = first[1].getBoundingClientRect();
        return {
          display: style.display,
          columns: style.gridTemplateColumns.split(" ").length,
          firstRowDelta: Math.abs(firstBox.top - secondBox.top),
          secondIsRight: secondBox.left > firstBox.left
        };
      });

      expect(layout.display).toBe("grid");
      expect(layout.columns).toBe(2);
      expect(layout.firstRowDelta).toBeLessThan(2);
      expect(layout.secondIsRight).toBe(true);
    });
  }

  test("pageshow no reinicia la transición ni oculta el encabezado en Safari", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const header = page.locator(".header");
    await expect(header).toHaveClass(/adc-header-ready/);

    const result = await header.evaluate(element => {
      element.classList.add("is-hidden");
      const before = {
        ready: element.classList.contains("adc-header-ready"),
        hidden: element.classList.contains("is-hidden"),
        transform: getComputedStyle(element).transform
      };
      window.dispatchEvent(new Event("pageshow"));
      return new Promise(resolve => requestAnimationFrame(() => {
        const after = {
          ready: element.classList.contains("adc-header-ready"),
          hidden: element.classList.contains("is-hidden"),
          transform: getComputedStyle(element).transform
        };
        resolve({ before, after });
      }));
    });

    expect(result.after.ready).toBe(result.before.ready);
    expect(result.after.hidden).toBe(result.before.hidden);
    expect(result.after.transform).toBe(result.before.transform);
  });
});
