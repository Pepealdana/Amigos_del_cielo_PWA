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
  test("las vistas de una novena conservan la sección desde la que se abrió", async ({ page }) => {
    await page.goto("/?ruta=portada&novena=san-jose&origen=santos");

    const santos = page.locator('.bottom-nav [data-route="santos"]');
    await expect(santos).toHaveAttribute("aria-current", "page");
    await expect(page.locator("#menu-toggle-novenas")).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#menu-santos")).toHaveClass(/is-current/);

    await page.reload();
    await expect(santos).toHaveAttribute("aria-current", "page");
    await expect(page.locator("#menu-toggle-novenas")).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#menu-santos")).toHaveClass(/is-current/);

    await page.evaluate(() => router.ir("historia", {
      novenaId: state.novenaActual.id
    }));
    await expect.poll(() => new URL(page.url()).searchParams.get("ruta")).toBe("historia");

    await page.goBack();
    await expect.poll(() => new URL(page.url()).searchParams.get("ruta")).toBe("portada");
    await expect(santos).toHaveAttribute("aria-current", "page");

    await page.goForward();
    await expect.poll(() => new URL(page.url()).searchParams.get("ruta")).toBe("historia");
    await expect(santos).toHaveAttribute("aria-current", "page");
    await expect(page.locator("#menu-santos")).toHaveClass(/is-current/);
  });

  test("las vistas de novena usan Biblioteca como origen seguro cuando no hay contexto", async ({ page }) => {
    await page.goto("/?ruta=portada&novena=san-jose");
    await expect(page.locator('.bottom-nav [data-route="biblioteca"]')).toHaveAttribute("aria-current", "page");
    await expect(page.locator("#menu-toggle-novenas")).toHaveAttribute("aria-expanded", "true");
  });

  test("el tema oscuro inicial se puede cambiar a claro sin conservar la precarga oscura", async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("adc-settings", JSON.stringify({ tema: "oscuro" }));
    });
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("data-theme", "oscuro");
    await expect(page.locator("body")).toHaveClass(/dark/);
    await expect(page.locator("html")).not.toHaveClass(/dark-preload/);
    await expect.poll(() => page.locator("html").evaluate(el => getComputedStyle(el).colorScheme)).toBe("dark");

    await page.evaluate(() => cambiarTema("claro"));

    await expect(page.locator("html")).toHaveAttribute("data-theme", "claro");
    await expect(page.locator("body")).not.toHaveClass(/dark/);
    await expect(page.locator("html")).not.toHaveClass(/dark-preload/);
    await expect.poll(() => page.locator("html").evaluate(el => getComputedStyle(el).colorScheme)).toBe("light");
  });

  test("el tema automático sigue la preferencia del sistema", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.addInitScript(() => {
      localStorage.setItem("adc-settings", JSON.stringify({ tema: "automatico" }));
    });
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("data-theme", "oscuro");
    await page.emulateMedia({ colorScheme: "light" });
    await expect.poll(() => page.locator("html").getAttribute("data-theme")).toBe("claro");
    await expect(page.locator("html")).not.toHaveClass(/dark-preload/);
  });

});
