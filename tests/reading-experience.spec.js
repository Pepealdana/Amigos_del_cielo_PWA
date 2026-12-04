const { test, expect } = require("@playwright/test");

test.describe("Amigos del Cielo — experiencia de oración V1.8", () => {
    test("activa el modo oración y conserva tamaño y espaciado", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=2");

        const toolbar = page.locator(".adc-reader-toolbar");
        await expect(toolbar).toBeVisible();

        await toolbar.getByRole("button", { name: "Activar modo oración" }).click();
        await expect(page.locator("body")).toHaveClass(/adc-prayer-mode/);

        await toolbar.getByRole("button", { name: "Aumentar tamaño del texto" }).click();
        await toolbar.getByRole("button", { name: "Alternar espacio entre párrafos" }).click();

        const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-reading-experience")));
        expect(saved.prayerMode).toBe(true);
        expect(saved.scale).toBeGreaterThan(1);
        expect(saved.paragraphSpacing).toBe(true);

        await page.reload();
        await expect(page.locator("body")).toHaveClass(/adc-prayer-mode/);
        await expect(page.locator("body")).toHaveClass(/adc-reading-spaced/);
        await expect(page.locator(".adc-reader-toolbar")).toBeVisible();
    });

    test("permite administrar preferencias desde Configuración", async ({ page }) => {
        await page.goto("/?ruta=configuracion");
        const panel = page.locator("[data-adc-reading-settings]");
        await expect(panel).toBeVisible();

        await panel.getByRole("button", { name: "Desactivado" }).click();
        await expect(panel.getByRole("button", { name: "Activado" })).toBeVisible();

        await panel.getByRole("button", { name: "Restablecer preferencias de lectura" }).click();
        const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-reading-experience")));
        expect(saved.prayerMode).toBe(false);
        expect(saved.paragraphSpacing).toBe(false);
        expect(saved.scale).toBe(1);
    });

    test("guarda la última lectura y la muestra en Mi Camino", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=3");
        await expect(page.locator(".adc-reader-toolbar")).toBeVisible();

        const last = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-reading-experience")).lastReading);
        expect(last).toMatchObject({ id: "san-jose", day: 3 });

        await page.goto("/?ruta=camino");
        const card = page.locator("[data-adc-recent-reading]");
        await expect(card).toBeVisible();
        await expect(card).toContainText("día 3");

        await card.getByRole("button", { name: "Continuar lectura" }).click();
        await expect(page).toHaveURL(/[?&]ruta=dia/);
        await expect(page).toHaveURL(/[?&]novena=san-jose/);
        await expect(page).toHaveURL(/[?&]dia=3/);
    });

    test("recuerda la posición de lectura por novena y día", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=4");
        await expect(page.locator(".adc-reader-toolbar")).toBeVisible();

        await page.evaluate(() => window.scrollTo(0, 420));
        await page.waitForFunction(() => window.scrollY >= 350);

        await page.goto("/?ruta=camino");
        await page.goto("/?ruta=dia&novena=san-jose&dia=4");

        await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 })
            .toBeGreaterThan(300);

        const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-reading-experience")));
        expect(saved.positions["san-jose:4"]).toBeGreaterThan(300);
    });
});
