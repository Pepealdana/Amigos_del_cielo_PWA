const { test, expect } = require("@playwright/test");

test.describe("Amigos del Cielo — experiencia de oración V1.8", () => {
    test("administra modo oración y tamaño de letra desde Configuración", async ({ page }) => {
        await page.goto("/?ruta=configuracion");
        const panel = page.locator("[data-adc-reading-settings]");
        await expect(panel).toBeVisible();

        await panel.getByRole("button", { name: "Aumentar tamaño de letra" }).click();
        await expect(panel.locator(".adc-reading-scale-value")).toHaveText("105%");

        await panel.getByRole("button", { name: "Desactivado" }).click();
        await expect(panel.getByRole("button", { name: "Activado" })).toBeVisible();

        const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-reading-experience")));
        expect(saved.prayerMode).toBe(true);
        expect(saved.scale).toBeGreaterThan(1);

        await page.goto("/?ruta=dia&novena=san-jose&dia=2");
        await expect(page.locator("body")).toHaveClass(/adc-prayer-mode/);
        await expect(page.locator(".adc-reader-toolbar")).toHaveCount(0);
        const readingSize = await page.locator(".novena-day-page").evaluate(node =>
            parseFloat(getComputedStyle(node).fontSize)
        );
        expect(readingSize).toBeGreaterThan(0);

        await page.reload();
        await expect(page.locator("body")).toHaveClass(/adc-prayer-mode/);
        await expect(page.locator(".adc-reader-toolbar")).toHaveCount(0);
    });

    test("muestra los controles de lectura cómodamente en Configuración móvil", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/?ruta=configuracion");

        const panel = page.locator("[data-adc-reading-settings]");
        await expect(panel).toBeVisible();
        const controls = panel.locator(".adc-reading-scale-controls");
        await expect(controls.getByRole("button", { name: "Reducir tamaño de letra" })).toBeVisible();
        await expect(controls.getByRole("button", { name: "Aumentar tamaño de letra" })).toBeVisible();
        await expect(panel.getByText("Modo oración")).toBeVisible();

        const boxes = await controls.locator("button").evaluateAll(nodes =>
            nodes.map(node => node.getBoundingClientRect().width)
        );
        expect(boxes.every(width => width >= 44)).toBe(true);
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
        expect(saved.scale).toBe(1);
    });

    test("Configuración ya no muestra opciones de país ni espaciado", async ({ page }) => {
        await page.goto("/?ruta=configuracion");
        await expect(page.getByText("País o región")).toHaveCount(0);
        await expect(page.getByText("Espaciado de lectura")).toHaveCount(0);
        await expect(page.locator(".settings-reading-panel")).toBeVisible();
        await expect(page.locator(".settings-appearance-panel")).toBeVisible();
        await expect(page.locator(".settings-data-panel")).toBeVisible();
        await expect(page.locator("[data-adc-reading-settings]")).toBeVisible();
        await expect(page.locator(".settings-reading-panel")).toContainText("Modo oración");
    });

    test("muestra favoritos y novenas en curso sin duplicar completadas", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/?ruta=camino");

        const summary = page.locator(".camino-prayer-hub-social");
        await expect(summary).toBeVisible();
        await expect(summary.getByRole("heading", { name: "Tu vida de oración" })).toBeVisible();
        await expect(summary.locator(".camino-prayer-social-footer")).toHaveCount(0);

        const stats = summary.locator(".camino-prayer-social-stat");
        await expect(stats).toHaveCount(2);
        await expect(stats.nth(0)).toContainText("Favoritos");
        await expect(stats.nth(1)).toContainText("En curso");
        await expect(stats.nth(1)).not.toHaveAttribute("data-route", "progreso");
        await expect(stats.nth(1).locator("button")).toHaveCount(0);

        const columns = await stats.first().evaluate(element =>
            getComputedStyle(element.parentElement).gridTemplateColumns.split(" ").length
        );
        expect(columns).toBe(2)

        await stats.nth(0).click();
        await expect(page).toHaveURL(/[?&]ruta=favoritas/);
    });

    test("Inspiración permite abrir y cerrar la misma forma de exploración", async ({ page }) => {
        await page.goto("/?ruta=camino");
        const situations = page.locator('[data-action="library-explorer-mode"][data-mode="intencion"]');
        const virtues = page.locator('[data-action="library-explorer-mode"][data-mode="virtud"]');

        await situations.click();
        await expect(situations).toHaveAttribute("aria-pressed", "true");
        await situations.click();
        await expect(situations).toHaveAttribute("aria-pressed", "false");

        await virtues.click();
        await expect(virtues).toHaveAttribute("aria-pressed", "true");
        await situations.click();
        await expect(situations).toHaveAttribute("aria-pressed", "true");
        await expect(virtues).toHaveAttribute("aria-pressed", "false");
    });

    test("guarda la última lectura y la muestra en Inicio", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=3");
        await expect(page.locator(".adc-reader-toolbar")).toHaveCount(0);

        const last = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-reading-experience")).lastReading);
        expect(last).toMatchObject({ id: "san-jose", day: 3 });

        await page.goto("/?ruta=camino");
        await expect(page.locator("[data-adc-recent-reading]")).toHaveCount(0);

        await page.goto("/?ruta=inicio");
        const card = page.locator("[data-adc-recent-reading]");
        await expect(card).toBeVisible();
        await expect(card).toContainText("día 3");

        await card.getByRole("button", { name: "Continuar lectura" }).click();
        await expect(page).toHaveURL(/[?&]ruta=dia/);
        await expect(page).toHaveURL(/[?&]novena=san-jose/);
        await expect(page).toHaveURL(/[?&]dia=3/);
    });


    test("usa contraste legible en la tarjeta de continuidad con tema oscuro", async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem("adc-settings", JSON.stringify({ tema: "oscuro" }));
            localStorage.setItem("adc-reading-experience", JSON.stringify({
                scale: 1,
                paragraphSpacing: false,
                prayerMode: false,
                lastReading: { id: "san-jose", day: 3, title: "San José" },
                positions: {}
            }));
        });
        await page.goto("/?ruta=inicio");
        await expect(page.locator("body")).toHaveClass(/dark/);

        const button = page.locator("[data-adc-resume-reading]");
        await expect(button).toBeVisible();
        const colors = await button.evaluate(element => ({
            foreground: getComputedStyle(element).color,
            background: getComputedStyle(element).backgroundColor
        }));
        expect(colors.foreground).toBe("rgb(23, 43, 61)");
        expect(colors.background).toBe("rgb(169, 201, 225)");
    });

    test("descarta días guardados fuera del rango admitido por el enrutador", async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem("adc-reading-experience", JSON.stringify({
                scale: 1,
                paragraphSpacing: false,
                prayerMode: false,
                lastReading: { id: "san-jose", day: 10, title: "San José" },
                positions: {}
            }));
        });
        await page.goto("/?ruta=inicio");

        await expect(page.locator("[data-adc-recent-reading]")).toHaveCount(0);
        const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-reading-experience")));
        expect(saved.lastReading).toBeNull();
    });

    test("mantiene la continuidad por novena y día sin depender del scroll", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=4");
        await expect(page.locator(".adc-reader-toolbar")).toHaveCount(0);

        await page.evaluate(() => navegar("inicio"));
        await expect(page.locator(".dashboard")).toBeVisible();

        const card = page.locator("[data-adc-recent-reading]");
        await expect(card).toBeVisible();
        await expect(card).toContainText("día 4");
        await card.getByRole("button", { name: "Continuar lectura" }).click();

        await expect(page).toHaveURL(/[?&]ruta=dia/);
        await expect(page).toHaveURL(/[?&]novena=san-jose/);
        await expect(page).toHaveURL(/[?&]dia=4/);
        await expect(page.locator(".adc-reader-toolbar")).toHaveCount(0);
    });

    test("protege la elección del amigo del cielo contra sobrescrituras", async ({ page }) => {
        await page.goto("/?ruta=camino");
        const result = await page.evaluate(() => {
            const year = new Date().getFullYear();
            const original = {
                santoId: "santa-lucia-de-siracusa",
                fechaAsignacion: "2026-01-01T12:00:00.000Z"
            };
            state.patronoAnual[String(year)] = original;
            const accepted = registrarPatronoAnual(year, { id: "san-jose" });
            return {
                accepted,
                saved: state.patronoAnual[String(year)],
                otherYearAccepted: registrarPatronoAnual(year + 1, { id: "san-jose" })
            };
        });

        expect(result.accepted).toBe(false);
        expect(result.saved.santoId).toBe("santa-lucia-de-siracusa");
        expect(result.otherYearAccepted).toBe(false);
    });
});
