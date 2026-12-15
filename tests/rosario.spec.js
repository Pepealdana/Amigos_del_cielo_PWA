const { test, expect } = require("@playwright/test");

test.describe("Santo Rosario", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/?ruta=rosario");
  });

  test("restaura la imagen de portada y conserva el título", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Santo Rosario" })).toBeVisible();
    const image = page.locator(".rosario-hero-image");
    await expect(image).toHaveAttribute("src", /jesus-con-los-pueblos\.webp/);
    await expect(image).toBeVisible();
  });

  test("presenta categorías con descripción y chevron, sin rótulo Ver misterios", async ({ page }) => {
    const group = page.locator('[data-group="gloriosos"]');
    await expect(group.locator("summary")).toContainText("Misterios gloriosos");
    await expect(group.locator("summary")).toContainText("La Resurrección y la gloria de Cristo y de María");
    await expect(group.locator(".rosario-chevron svg")).toBeVisible();
    await expect(group.locator(".rosario-open-label")).toHaveCount(0);
  });

  test("permite abrir y contraer una categoría y un misterio con el mismo control", async ({ page }) => {
    const group = page.locator('[data-group="gozosos"]');
    const summary = group.locator("summary");
    await summary.click();
    await expect(group).toHaveAttribute("open", "");
    await summary.click();
    await expect(group).not.toHaveAttribute("open", "");

    await summary.click();
    const mystery = page.locator('[data-open-mystery="gozosos"][data-index="0"]');
    await mystery.click();
    await expect(page.locator('[data-mystery-item="gozosos-0"] .rosario-inline-panel')).toBeVisible();
    await expect(mystery).toHaveAttribute("aria-expanded", "true");
    await mystery.click();
    await expect(page.locator('[data-mystery-item="gozosos-0"] .rosario-inline-panel')).toBeHidden();
    await expect(mystery).toHaveAttribute("aria-expanded", "false");
  });

  test("avanza las cuentas y reinicia solo el misterio seleccionado", async ({ page }) => {
    await page.locator('[data-group="gozosos"] summary').click();
    await page.locator('[data-open-mystery="gozosos"][data-index="0"]').click();
    await page.locator('[data-count="1"]').click();
    await page.locator('[data-count="1"]').click();
    await expect(page.locator(".rosario-bead.done")).toHaveCount(2);
    await page.getByRole("button", { name: "Reiniciar este misterio" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("button", { name: "Sí, reiniciar" }).click();
    await expect(page.locator(".rosario-bead.done")).toHaveCount(0);
    await expect(page.locator("[data-resume-rosario]")).toHaveCount(0);
  });

  test("cambia de misterio y despliega el nuevo contenido en su propia posición", async ({ page }) => {
    await page.locator('[data-group="gloriosos"] summary').click();
    await page.locator('[data-open-mystery="gloriosos"][data-index="0"]').click();
    await expect(page.locator('[data-mystery-item="gloriosos-0"] .rosario-inline-panel')).toBeVisible();
    await page.locator('[data-open-mystery="gloriosos"][data-index="1"]').click();
    await expect(page.locator('[data-mystery-item="gloriosos-0"] .rosario-inline-panel')).toBeHidden();
    await expect(page.locator('[data-mystery-item="gloriosos-1"] .rosario-inline-panel')).toBeVisible();
  });

  test("presenta las oraciones de cada decena en el orden correcto", async ({ page }) => {
    await page.locator('[data-group="gozosos"] summary').click();
    await page.locator('[data-open-mystery="gozosos"][data-index="0"]').click();

    const run = page.locator(".rosario-run-card");
    await expect(run.locator(".rosario-our-father")).toContainText("Padre Nuestro");
    await expect(run.locator(".rosario-our-father")).toContainText("santificado sea tu Nombre");
    await expect(run.locator(".rosario-hail")).toContainText("Avemaría");
    const firstPrayer = await run.locator(".rosario-our-father").evaluate(el => el.compareDocumentPosition(el.nextElementSibling) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(firstPrayer).toBeTruthy();

    for (let i = 0; i < 10; i++) {
      await run.locator('[data-count="1"]').click();
    }

    await expect(run.locator(".rosario-prayer-step").filter({ has: page.getByRole("heading", { name: "Gloria al Padre" }) })).toContainText("Gloria al Padre");
    await expect(run.locator(".rosario-fatima-prayer")).toContainText("Oh Jesús mío, perdónanos");
    await expect(run.locator(".rosario-fatima-prayer")).toContainText("lleva al cielo a todas las almas");
    await expect(run.locator(".rosario-fatima-prayer")).toContainText("especialmente las más necesitadas de tu misericordia");
    await expect(run.getByRole("button", { name: "Continuar al siguiente misterio" })).toBeVisible();
  });


  test("actualiza una cuenta sin volver a animar todo el panel", async ({ page }) => {
    await page.locator('[data-group="gozosos"] summary').click();
    await page.locator('[data-open-mystery="gozosos"][data-index="0"]').click();
    const panel = page.locator('[data-mystery-item="gozosos-0"] .rosario-inline-panel');
    await page.locator('[data-count="1"]').click();
    await expect(panel).toHaveClass(/rosario-no-enter/);
    await expect(panel.locator(".rosario-bead.done")).toHaveCount(1);
    await expect(panel.locator(".rosario-bead-feedback")).toHaveCount(1);
    await page.locator('[data-count="1"]').click();
    await expect(panel.locator(".rosario-bead.done")).toHaveCount(2);
    await expect(panel.locator(".rosario-bead-feedback")).toHaveCount(1);
  });

});