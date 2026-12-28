const { test, expect } = require("@playwright/test");

test.describe("Amigos del Cielo — experiencia de oración V1.8", () => {
    test("usa el selector Pequeño, Normal y Grande para escalar las novenas", async ({ page }) => {
        await page.goto("/?ruta=configuracion");
        const settings = page.locator(".settings-reading-panel");
        await expect(settings).toBeVisible();

        await settings.locator('[data-action="text-size"][data-size="grande"]').click();
        await expect(page.locator("html")).toHaveAttribute("data-text-size", "grande");
        await expect(page.locator("html")).toHaveCSS("--text-scale", "1.12");

        const readingPreferences = await page.evaluate(() =>
            JSON.parse(localStorage.getItem("adc-reading-experience") || "{}")
        );
        expect(readingPreferences.scale).toBeUndefined();

        await settings.getByRole("button", { name: "Desactivado" }).click();
        await expect(settings.getByRole("button", { name: "Activado" })).toBeVisible();

        await page.goto("/?ruta=dia&novena=san-jose&dia=2");
        await expect(page.locator("body")).toHaveClass(/adc-prayer-mode/);
        await expect(page.locator(".adc-reader-toolbar")).toHaveCount(0);
        await expect(page.locator(".novena-day-page")).toBeVisible();
        const scaledText = await page.locator(".novena-day-page").evaluate(root => {
            const node = [...root.querySelectorAll("p")]
                .find(candidate => !candidate.closest(".novena-identity") && candidate.textContent.trim());
            if (!node) return null;
            return {
                fontSize: parseFloat(getComputedStyle(node).fontSize),
                inlineSize: node.style.getPropertyValue("font-size")
            };
        });
        expect(scaledText).not.toBeNull();
        expect(scaledText.fontSize).toBeGreaterThan(0);
        expect(scaledText.inlineSize).toBe("");

        await page.reload();
        await expect(page.locator("body")).toHaveClass(/adc-prayer-mode/);
        await expect(page.locator(".novena-day-page")).toBeVisible();
    });

    test("permite salir del modo oración aunque la preferencia esté guardada", async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem("adc-reading-experience", JSON.stringify({
                prayerMode: true,
                lastReading: { id: "san-jose", day: 2, title: "San José" }
            }));
        });
        await page.goto("/?ruta=dia&novena=san-jose&dia=2");

        await expect(page.locator("body")).toHaveClass(/adc-prayer-mode/);
        const exit = page.getByRole("button", { name: "Salir del modo oración y mostrar los menús" });
        await expect(exit).toBeVisible();
        await exit.click();

        await expect(page.locator("body")).not.toHaveClass(/adc-prayer-mode/);
        await expect(page.locator(".header")).toBeVisible();
        await expect(page.locator(".bottom-nav")).toBeVisible();
        const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-reading-experience")));
        expect(saved.prayerMode).toBe(false);
        await expect(page.locator("[data-adc-prayer-exit]")).toHaveCount(0);
    });

    test("muestra un único selector de tamaño de texto en Configuración móvil", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/?ruta=configuracion");

        const settings = page.locator(".settings-reading-panel");
        await expect(settings).toBeVisible();
        const sizeOptions = settings.locator(".text-size-options");
        await expect(sizeOptions.getByRole("button", { name: "Pequeño" })).toBeVisible();
        await expect(sizeOptions.getByRole("button", { name: "Normal" })).toBeVisible();
        await expect(sizeOptions.getByRole("button", { name: "Grande" })).toBeVisible();
        await expect(settings.locator(".adc-reading-scale-controls")).toHaveCount(0);
        await expect(settings.getByText("Modo oración")).toBeVisible();

        const widths = await sizeOptions.locator("button").evaluateAll(nodes =>
            nodes.map(node => node.getBoundingClientRect().width)
        );
        expect(widths.every(width => width > 0)).toBe(true);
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
        expect(saved.scale).toBeUndefined();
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

        await page.waitForFunction(() => {
            const saved = JSON.parse(localStorage.getItem("adc-reading-experience") || "{}");
            return saved.lastReading?.id === "san-jose" && saved.lastReading?.day === 4;
        });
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
    test("aplica Pequeño, Normal y Grande una sola vez a todos los textos de la novena", async ({ page }) => {
        const captureTextSizes = async size => {
            await page.goto("/?ruta=configuracion");
            await page.locator(`[data-action="text-size"][data-size="${size}"]`).click();
            await page.goto("/?ruta=dia&novena=san-jose&dia=2");
            const root = page.locator(".novena-day-page");
            await expect(root).toBeVisible();

            return root.evaluate(element => [...element.querySelectorAll("h1,h2,h3,h4,p,li,blockquote")]
                .filter(node =>
                    node.textContent.trim() &&
                    !node.closest(".novena-identity, .novena-day-navigation, .novena-day-abandon, nav, button")
                )
                .map(node => ({
                    tag: node.tagName,
                    size: parseFloat(getComputedStyle(node).fontSize),
                    inlineSize: node.style.getPropertyValue("font-size")
                })));
        };

        const small = await captureTextSizes("pequeno");
        const normal = await captureTextSizes("normal");
        const large = await captureTextSizes("grande");

        expect(small.length).toBeGreaterThan(0);
        expect(normal.length).toBe(small.length);
        expect(large.length).toBe(small.length);

        for (let index = 0; index < normal.length; index += 1) {
            expect(small[index].tag).toBe(normal[index].tag);
            expect(large[index].tag).toBe(normal[index].tag);
            expect(small[index].inlineSize).toBe("");
            expect(normal[index].inlineSize).toBe("");
            expect(large[index].inlineSize).toBe("");
            expect(small[index].size / normal[index].size).toBeCloseTo(0.94 / 1.04, 2);
            expect(large[index].size / normal[index].size).toBeCloseTo(1.12 / 1.04, 2);
        }
    });


    test("cambiar de día lleva el foco al encabezado y comienza la lectura arriba", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=2");
        const next = page.getByRole("button", { name: "Ir al día siguiente" });
        await next.click();
        await expect(page).toHaveURL(/[?&]dia=3(?:&|$)/);
        const heading = page.locator("#novena-day-title");
        await expect(heading).toBeFocused();
        await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
    });

    test("el modo oración recupera la navegación al salir de la lectura", async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem("adc-reading-experience", JSON.stringify({ prayerMode: true }));
        });
        await page.goto("/?ruta=dia&novena=san-jose&dia=2");
        await expect(page.locator("body")).toHaveClass(/adc-prayer-mode/);
        await page.locator('[data-adc-prayer-exit]').click();
        await expect(page.locator(".header")).toBeVisible();
        await page.locator('.bottom-nav [data-route="inicio"]').click();
        await expect(page.locator(".dashboard")).toBeVisible();
        await expect(page.locator(".bottom-nav")).toBeVisible();
        await expect(page.locator("body")).not.toHaveClass(/adc-prayer-mode/);
    });

    test("favoritos confirma el cambio y expone el estado del botón", async ({ page }) => {
        await page.goto("/?ruta=portada&novena=san-jose");
        const favorite = page.locator('[data-action="favorite-novena"]');
        await expect(favorite).toBeVisible();
        await favorite.click();
        await expect(page.locator("#action-feedback")).toContainText("Novena agregada a favoritas.");
        await expect(page.locator('[data-action="favorite-novena"]')).toHaveAttribute("aria-pressed", "true");
        await page.locator('[data-action="favorite-novena"]').click();
        await expect(page.locator("#action-feedback")).toContainText("Novena retirada de favoritas.");
        await expect(page.locator('[data-action="favorite-novena"]')).toHaveAttribute("aria-pressed", "false");
    });

    test("confirma el uso de compartir nativo sin confundirlo con el estado de conexión", async ({ page }) => {
        await page.addInitScript(() => {
            Object.defineProperty(navigator, "share", {
                configurable: true,
                value: async () => {}
            });
        });
        await page.goto("/?ruta=portada&novena=san-jose");
        await page.locator('[data-action="share-novena"]').click();
        await expect(page.locator("#action-feedback")).toContainText("Contenido compartido.");
        await expect(page.locator("#connection-status")).toBeHidden();
    });

    test("confirma cuando compartir recurre al portapapeles", async ({ page }) => {
        await page.addInitScript(() => {
            Object.defineProperty(navigator, "share", {
                configurable: true,
                value: undefined
            });
            Object.defineProperty(navigator, "clipboard", {
                configurable: true,
                value: {
                    writeText: async text => { window.__copiedShareText = text; }
                }
            });
        });
        await page.goto("/?ruta=portada&novena=san-jose");
        await page.locator('[data-action="share-novena"]').click();
        await expect(page.locator("#action-feedback")).toContainText("Enlace copiado al portapapeles.");
        const copied = await page.evaluate(() => window.__copiedShareText);
        expect(copied).toContain("Novena a San José");
    });

    test("los avisos de acción y conexión no se superponen", async ({ page }) => {
        await page.goto("/");
        const connection = page.locator("#connection-status");
        const action = page.locator("#action-feedback");
        await connection.evaluate(element => {
            element.hidden = false;
            element.textContent = "Sin conexión";
            element.classList.add("offline", "show");
        });
        await action.evaluate(element => {
            element.hidden = false;
            element.textContent = "Novena agregada a favoritas.";
            element.classList.add("show");
        });
        const connectionBox = await connection.boundingBox();
        const actionBox = await action.boundingBox();
        expect(connectionBox).not.toBeNull();
        expect(actionBox).not.toBeNull();
        expect(actionBox.y + actionBox.height).toBeLessThanOrEqual(connectionBox.y);
    });


    test("la oración para todos los días aparece también en los días intermedios y finales", async ({ page }) => {
        for (const day of [2, 5, 9]) {
            await page.goto(`/?ruta=dia&novena=san-jose&dia=${day}`);
            const opening = page.locator(".novena-opening-sequence");
            await expect(opening).toBeVisible();
            await expect(opening.getByRole("heading", { name: "Señal de la cruz" })).toBeVisible();
            await expect(opening.getByRole("heading", { name: "Oración para todos los días" })).toBeVisible();
            await expect(opening).toContainText("En el nombre del Padre");
        }
    });

    test("las oraciones comunes están disponibles antes de marcar el día como rezado", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=2");
        const common = page.locator(".common-prayers");
        const mark = page.locator('[data-action="mark-day-prayed"]');
        await expect(common).toBeVisible();
        await expect(common.getByRole("heading", { name: "Padre Nuestro" })).toBeVisible();
        await expect(common.getByRole("heading", { name: "Ave María" })).toBeVisible();
        await expect(common.getByRole("heading", { name: "Gloria" })).toBeVisible();
        const order = await page.evaluate(() => {
            const prayer = document.querySelector(".novena-prayer-flow .prayer:not(.common-prayers)");
            const commonPrayers = document.querySelector(".common-prayers");
            const markButton = document.querySelector('[data-action="mark-day-prayed"]');
            return {
                prayerBeforeCommon: Boolean(prayer && commonPrayers && prayer.compareDocumentPosition(commonPrayers) & Node.DOCUMENT_POSITION_FOLLOWING),
                commonBeforeMark: Boolean(commonPrayers && markButton && commonPrayers.compareDocumentPosition(markButton) & Node.DOCUMENT_POSITION_FOLLOWING)
            };
        });
        expect(order.prayerBeforeCommon).toBe(true);
        expect(order.commonBeforeMark).toBe(true);
        await expect(mark).toBeVisible();
    });

    test("espera el banco de oraciones antes de renderizar el día aunque su descarga sea lenta", async ({ page }) => {
        await page.route("**/data/oraciones.json", async route => {
            await new Promise(resolve => setTimeout(resolve, 500));
            await route.continue();
        });
        await page.goto("/?ruta=dia&novena=san-jose&dia=2");
        await expect(page.locator(".common-prayers")).toBeVisible();
        await expect(page.locator(".common-prayers")).toContainText("Padre Nuestro");
    });

    test("San José presenta una lectura bíblica integrada y específica en cada jornada", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=7");
        const reading = page.locator(".novena-bible-reading");
        await expect(reading).toBeVisible();
        await expect(reading).toContainText("Mateo 13,55");
        await expect(reading).toContainText("hijo del artesano ó carpintero");
        await expect(reading).toContainText("Torres Amat (edición de 1836)");
    });

    test("Divina Misericordia conserva su estructura especial sin la introducción general", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=divina-misericordia&dia=2");
        await expect(page.locator(".novena-opening-sequence")).toHaveCount(0);
        await expect(page.locator(".novena-day-page")).toBeVisible();
    });


    test("San José integra lecturas bíblicas de una traducción católica histórica", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=1");
        const reading = page.locator(".novena-bible-reading");
        await expect(reading).toBeVisible();
        await expect(reading.locator(".novena-bible-translation")).toHaveText("Torres Amat (edición de 1836)");
        await expect(reading).toContainText("Joseph su esposo");
        await page.goto("/?ruta=dia&novena=san-jose&dia=8");
        await expect(page.locator(".novena-bible-reading")).toContainText(
            "no como una palabra o acción atribuida a José"
        );
    });

    test("permite recuperar el banco de oraciones después de un fallo temporal", async ({ browser }) => {
        // El service worker usa cache-first para JSON y puede ocultar una
        // respuesta 503 simulada. Se bloquea solo en esta prueba para que
        // las dos peticiones de red sean observables y deterministas.
        const context = await browser.newContext({ baseURL: "http://127.0.0.1:4173", serviceWorkers: "block" });
        const page = await context.newPage();
        let requests = 0;

        try {
            await page.route("**/data/oraciones.json", async route => {
                requests += 1;
                if (requests === 1) {
                    await route.fulfill({
                        status: 503,
                        contentType: "application/json",
                        body: JSON.stringify({ error: "Fallo temporal simulado" })
                    });
                    return;
                }
                await route.continue();
            });

            await page.goto("/?ruta=dia&novena=san-jose&dia=2");
            const unavailable = page.locator(".common-prayers-unavailable");
            await expect(unavailable).toBeVisible();
            await expect(unavailable).toContainText("No se pudo cargar el banco de oraciones");

            await unavailable.getByRole("button", { name: "Reintentar carga de oraciones" }).click();

            const common = page.locator(".common-prayers");
            await expect(common).toBeVisible();
            await expect(common).toContainText("Padre Nuestro");
            await expect(common).toContainText("Ave María");
            await expect.poll(() => requests).toBe(2);
        } finally {
            await context.close();
        }
    });

});
