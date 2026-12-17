const { test, expect } = require("@playwright/test");

test.describe("Navegación móvil modernizada", () => {
  test("muestra cinco destinos y activa Rosario sin perder las demás rutas", async ({ page }) => {
    await page.goto("/");
    const nav = page.locator(".bottom-nav");
    await expect(nav.locator(".bottom-nav-item")).toHaveCount(5);
    await expect(nav.getByText("Inicio")).toBeVisible();
    await expect(nav.getByText("Santos")).toBeVisible();
    await expect(nav.getByText("Biblioteca")).toBeVisible();
    await expect(nav.getByText("Rosario")).toBeVisible();
    await expect(nav.getByText("Inspiración")).toBeVisible();

    await nav.locator('[data-route="rosario"]').click();
    await expect(page.getByRole("heading", { name: "Santo Rosario" })).toBeVisible();
    await expect(nav.locator('[data-route="rosario"]')).toHaveAttribute("aria-current", "page");
  });

  test("la portada del Rosario utiliza la misma altura responsive que Santos", async ({ page }) => {
    await page.goto("/?ruta=santos");
    const santosHero = page.locator("#view .catalog-head, #view .page-header").first();
    await expect(santosHero).toBeVisible();
    const santosHeight = await santosHero.evaluate(el => el.getBoundingClientRect().height);

    await page.locator('.bottom-nav [data-route="rosario"]').click();
    const rosarioHero = page.locator("#view .rosario-page > .rosario-hero");
    await expect(rosarioHero).toBeVisible();
    const rosarioHeight = await rosarioHero.evaluate(el => el.getBoundingClientRect().height);
    expect(Math.abs(rosarioHeight - santosHeight)).toBeLessThanOrEqual(1);
  });

  test("el encabezado adopta el estado translúcido al desplazarse y reaparece al subir", async ({ page }) => {
    await page.goto("/");
    const header = page.locator(".header");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.evaluate(() => window.scrollTo(0, 260));
    await expect.poll(() => header.evaluate(el => el.classList.contains("is-scrolled"))).toBe(true);
    await expect.poll(() => header.evaluate(el => el.classList.contains("is-hidden"))).toBe(true);

    await page.evaluate(() => window.scrollTo(0, 110));
    await expect.poll(() => header.evaluate(el => el.classList.contains("is-hidden"))).toBe(false);
  });
});
