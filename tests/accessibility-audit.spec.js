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

test("las acciones de novena mantienen la paleta azul y texto legible en modo oscuro", async ({ page }) => {
  await page.goto("/?ruta=portada&novena=san-jose");
  await expect(page.locator("#view .novena-actions--editorial")).toBeVisible();

  // Activa el selector de tema que utiliza la hoja de estilos de la aplicación.
  await page.locator("body").evaluate(element => element.classList.add("dark"));

  const expected = {
    color: "rgb(172, 188, 201)",
    backgroundColor: "rgb(48, 75, 99)",
    borderColor: "rgb(120, 152, 178)"
  };

  for (const selector of [
    "#view .novena-action--history",
    "#view .novena-action--favorite",
    "#view .novena-action--share"
  ]) {
    const button = page.locator(selector);
    await expect(button).toBeVisible();
    await expect.poll(() => button.evaluate(element => {
      const css = getComputedStyle(element);
      return {
        color: css.color,
        backgroundColor: css.backgroundColor,
        borderColor: css.borderTopColor
      };
    })).toEqual(expected);
  }
});


test("el catálogo mantiene contraste AA de chips y ayuda en tema oscuro", async ({ page }) => {
  await page.goto("/?ruta=santos");
  await page.locator("body").evaluate(element => element.classList.add("dark"));
  const result = await page.evaluate(() => {
    const ratio = (foreground, background) => {
      const luminance = color => {
        const values = color.slice(color.indexOf('(') + 1, color.indexOf(')')).split(',').map(Number).map(value => value / 255);
        const linear = values.map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
        return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
      };
      const [a, b] = [luminance(foreground), luminance(background)].sort((x, y) => y - x);
      return (a + 0.05) / (b + 0.05);
    };
    const chip = document.querySelector("#view .catalog-section-chip.active");
    const hint = document.querySelector("#view .catalog-search-hint");
    const style = element => {
      const css = getComputedStyle(element);
      return { foreground: css.color, background: css.backgroundColor };
    };
    const chipStyle = style(chip);
    const hintStyle = style(hint);
    return {
      chipRatio: ratio(chipStyle.foreground, chipStyle.background),
      hintRatio: ratio(hintStyle.foreground, getComputedStyle(document.body).backgroundColor)
    };
  });
  expect(result.chipRatio).toBeGreaterThanOrEqual(4.5);
  expect(result.hintRatio).toBeGreaterThanOrEqual(4.5);
});
