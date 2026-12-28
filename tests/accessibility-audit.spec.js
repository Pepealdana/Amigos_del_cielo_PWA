const { test, expect } = require("@playwright/test");
const axe = require("axe-core");

/*
 * Auditoría WCAG 2.1 A/AA y 2.2 A/AA en las vistas principales.
 * La línea base ya fue revisada: ahora bloqueamos regresiones críticas
 * y fallos de contraste de texto detectados por axe-core.
 */
const ROUTES = [
  { name: "Inicio", path: "/" },
  { name: "Santos", path: "/?ruta=santos" },
  { name: "Biblioteca", path: "/?ruta=biblioteca" },
  { name: "Rosario", path: "/?ruta=rosario" },
  { name: "Inspiración", path: "/?ruta=camino" },
  { name: "Configuración", path: "/?ruta=configuracion" },
  { name: "Portada de novena", path: "/?ruta=portada&novena=san-jose" }
];

test.describe("Auditoría inicial de accesibilidad WCAG", () => {
  test("registra hallazgos de las vistas principales en escritorio y Android", async ({ page }, testInfo) => {
    test.setTimeout(120_000);

    for (const route of ROUTES) {
      await test.step(route.name, async () => {
        await page.goto(route.path);
        await expect(page.locator("#view")).toBeVisible();
        await expect(page.locator("#view > *").first()).toBeVisible();

        await page.addScriptTag({ content: axe.source });

        const results = await page.evaluate(async () => {
          return window.axe.run(document, {
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]
            }
          });
        });

        const report = {
          route: route.name,
          url: route.path,
          scannedAt: new Date().toISOString(),
          violationCount: results.violations.length,
          violations: results.violations.map(item => ({
            id: item.id,
            impact: item.impact,
            help: item.help,
            helpUrl: item.helpUrl,
            nodes: item.nodes.map(node => ({
              target: node.target,
              html: node.html,
              summary: node.failureSummary
            }))
          })),
          incomplete: results.incomplete.map(item => ({
            id: item.id,
            impact: item.impact,
            help: item.help
          }))
        };

        await testInfo.attach(
          "accesibilidad-" + route.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json",
          {
            body: JSON.stringify(report, null, 2),
            contentType: "application/json"
          }
        );

        console.log(
          "[A11Y BASELINE] " + route.name +
          ": " + report.violationCount + " reglas con hallazgos."
        );
        for (const violation of report.violations) {
          console.log(
            "[A11Y] " + violation.impact + " | " +
            violation.id + " | " + violation.help
          );
        }

        expect(results).toHaveProperty("violations");
        expect(
          results.violations.filter(item => item.impact === "critical"),
          "No deben quedar infracciones críticas de accesibilidad"
        ).toEqual([]);
        expect(
          results.violations.filter(item => item.id === "color-contrast"),
          "Los textos y controles deben cumplir el contraste mínimo WCAG AA"
        ).toEqual([]);
      });
    }
  });

  test("el enlace para saltar al contenido funciona con teclado", async ({ page }) => {
    await page.goto("/");

    // Establece un punto de partida neutro para que el primer Tab
    // recorra el orden de foco del documento de forma determinista.
    await page.locator("body").evaluate(element => {
      element.setAttribute("tabindex", "-1");
      element.focus();
    });
    await page.keyboard.press("Tab");

    const skipLink = page.locator(".skip-link");
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toHaveAttribute("href", "#view");

    await page.keyboard.press("Enter");
    await expect(page.locator("#view")).toBeFocused();
  });

  test("el menú lateral gestiona el foco y se cierra con Escape", async ({ page }) => {
    await page.goto("/");
    const menuButton = page.locator("#btn-menu");
    const menu = page.locator("#side-menu");

    await menuButton.focus();
    await page.keyboard.press("Enter");

    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await expect(menu).toHaveAttribute("aria-hidden", "false");
    await expect(menu.locator("#menu-inicio")).toBeFocused();

    await page.keyboard.press("Escape");

    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toHaveAttribute("aria-hidden", "true");
    await expect(menuButton).toBeFocused();
  });

});


test("las acciones de favoritas y compartir conservan contraste en modo oscuro", async ({ page }) => {
  await page.goto("/?ruta=portada&novena=san-jose");
  await expect(page.locator("#view .novena-actions--editorial")).toBeVisible();

  // Usa el estado de tema que gobierna los estilos globales de la aplicación.
  await page.locator("body").evaluate(element => element.classList.add("dark"));

  const expectations = [
    {
      selector: "#view .novena-action--favorite",
      color: "rgb(255, 226, 160)",
      backgroundColor: "rgb(81, 67, 45)"
    },
    {
      selector: "#view .novena-action--share",
      color: "rgb(234, 243, 250)",
      backgroundColor: "rgb(41, 70, 95)"
    }
  ];

  for (const expected of expectations) {
    const button = page.locator(expected.selector);
    await expect(button).toBeVisible();
    await expect.poll(() => button.evaluate(element => {
      const css = getComputedStyle(element);
      return { color: css.color, backgroundColor: css.backgroundColor };
    })).toEqual({
      color: expected.color,
      backgroundColor: expected.backgroundColor
    });
  }
});
