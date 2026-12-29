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
        await expect.poll(async () => button.evaluate(element => {
          const css = getComputedStyle(element);
          return {
            color: css.color,
            textFill: css.webkitTextFillColor,
            background: css.backgroundColor,
            border: css.borderColor
          };
        }), { timeout: 5000 }).toEqual({
          color: "rgb(172, 188, 201)",
          textFill: "rgb(172, 188, 201)",
          background: "rgb(48, 75, 99)",
          border: "rgb(120, 152, 178)"
        });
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
    await expect.poll(async () => previous.evaluate(element => {
      const css = getComputedStyle(element);
      return {
        color: css.color,
        textFill: css.webkitTextFillColor,
        background: css.backgroundColor,
        border: css.borderColor,
        opacity: css.opacity
      };
    }), { timeout: 5000 }).toEqual({
      color: "rgb(172, 188, 201)",
      textFill: "rgb(172, 188, 201)",
      background: "rgb(48, 75, 99)",
      border: "rgb(120, 152, 178)",
      opacity: "1"
    });
  });
});
