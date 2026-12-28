const { test, expect } = require("@playwright/test");

test.describe("Contraste de acciones de novena en tema oscuro", () => {
  test("aplica el tono azul grisáceo a Historia, favoritas y Compartir en todas las novenas", async ({ page }) => {
    const novenas = ["san-jose", "divina-misericordia", "novena-de-aguinaldos"];

    for (const id of novenas) {
      await page.goto(`/?ruta=portada&novena=${id}`);
      await page.evaluate(() => {
        document.body.classList.add("dark");
        document.documentElement.setAttribute("data-theme", "oscuro");
      });

      for (const selector of [
        ".novena-action--history",
        ".novena-action--favorite",
        ".novena-action--share"
      ]) {
        const button = page.locator(`#view ${selector}`);
        await expect(button).toBeVisible();
        const style = await button.evaluate(element => {
          const css = getComputedStyle(element);
          return {
            color: css.color,
            textFill: css.webkitTextFillColor,
            background: css.backgroundColor,
            border: css.borderColor
          };
        });
        expect(style.color).toBe("rgb(172, 188, 201)");
        expect(style.textFill).toBe("rgb(172, 188, 201)");
        expect(style.background).toBe("rgb(48, 75, 99)");
        expect(style.border).toBe("rgb(120, 152, 178)");
      }
    }
  });

  test("Anterior conserva el contraste de Historia incluso cuando está deshabilitado", async ({ page }) => {
    await page.goto("/?ruta=dia&novena=san-jose&dia=1");
    await page.evaluate(() => {
      document.body.classList.add("dark");
      document.documentElement.setAttribute("data-theme", "oscuro");
    });

    const previous = page.locator("#view .novena-day-control--previous");
    await expect(previous).toBeDisabled();
    const style = await previous.evaluate(element => {
      const css = getComputedStyle(element);
      return {
        color: css.color,
        textFill: css.webkitTextFillColor,
        background: css.backgroundColor,
        border: css.borderColor,
        opacity: css.opacity
      };
    });
    expect(style.color).toBe("rgb(172, 188, 201)");
    expect(style.textFill).toBe("rgb(172, 188, 201)");
    expect(style.background).toBe("rgb(48, 75, 99)");
    expect(style.border).toBe("rgb(120, 152, 178)");
    expect(style.opacity).toBe("1");
  });
});
