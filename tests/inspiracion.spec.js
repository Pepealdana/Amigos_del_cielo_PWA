const { test, expect } = require("@playwright/test");

test.describe("Inspiración — accesibilidad y colecciones", () => {
    test("las tarjetas conservan el rol nativo de botón dentro de elementos de lista", async ({ page }) => {
        await page.goto("/?ruta=camino");
        await page.waitForFunction(() =>
            Array.isArray(state.catalogosV2?.santos) &&
            state.catalogosV2.santos.length > 0
        );
        const collections = page.locator(".camino-collection");
        const count = await collections.count();

        for (let i = 0; i < count; i++) {
            const collection = collections.nth(i);
            await collection.locator("summary").click();

            const gallery = collection.locator(".camino-gallery");
            const galleryCount = await gallery.count();

            // Una colección sin encuentros muestra su estado vacío y no crea
            // una galería ficticia. Solo las colecciones con tarjetas exponen
            // el patrón list > listitem > button.
            if (galleryCount === 0) {
                await expect(collection.locator(".camino-collection-empty")).toBeVisible();
                continue;
            }

            await expect(gallery).toHaveAttribute("role", "list");
            const items = gallery.locator('[role="listitem"]');
            expect(await items.count()).toBeGreaterThan(0);

            for (let j = 0; j < await items.count(); j++) {
                const button = items.nth(j).getByRole("button");
                await expect(button).toHaveAttribute("type", "button");
                await expect(button).not.toHaveAttribute("role");
                await expect(button).toHaveAttribute("data-action", "open-camino-profile");
            }
        }
    });

    test("muestra las tres colecciones, sus contadores y estados vacíos", async ({ page }) => {
        await page.goto("/?ruta=camino");
        const collections = [
            { id: "santos-beatos", title: "Mis santos y beatos", route: "santos" },
            { id: "maria", title: "Jardín de María", route: "maria" },
            { id: "devociones", title: "Mis devociones", route: "devociones" }
        ];

        for (const item of collections) {
            const section = page.locator(".camino-collection-" + item.id);
            await expect(section).toBeVisible();
            await expect(section.locator(".camino-collection-count")).toHaveText("0");
            await section.locator("summary").click();
            await expect(section.locator(".camino-collection-empty")).toBeVisible();
            await expect(section.locator('[data-route="' + item.route + '"]')).toBeVisible();
        }
    });

    test("renderiza elementos de las tres colecciones, cuenta encuentros y abre sus perfiles", async ({ page }) => {
        await page.goto("/?ruta=camino");
        await page.waitForFunction(() =>
            ["santos", "beatos", "maria", "devociones"].every(category =>
                Array.isArray(state.catalogosV2?.[category]) &&
                state.catalogosV2[category].some(item =>
                    item?.status === "published" && item?.id
                )
            )
        );
        await page.evaluate(() => {
            const catalogos = state.catalogosV2;
            const primero = items => items.find(item => item.status === "published" && item.id);
            const seleccionados = [
                primero(catalogos.santos),
                primero(catalogos.beatos),
                primero(catalogos.maria),
                primero(catalogos.devociones)
            ].filter(Boolean);

            for (const item of seleccionados) {
                const registrado = registrarCompletacion(item.id, "2026-12-01T12:00:00.000Z");
                if (!registrado) throw new Error("No se pudo registrar la completación de " + item.id);
            }

            mostrarCamino();
        });

        const santosSection = page.locator(".camino-collection-santos-beatos");
        const mariaSection = page.locator(".camino-collection-maria");
        const devocionesSection = page.locator(".camino-collection-devociones");

        await expect(santosSection.locator(".camino-collection-count")).toHaveText("2");
        await expect(mariaSection.locator(".camino-collection-count")).toHaveText("1");
        await expect(devocionesSection.locator(".camino-collection-count")).toHaveText("1");

        await santosSection.locator("summary").click();
        const semanticItems = santosSection.locator('[role="listitem"]');
        await expect(semanticItems).toHaveCount(2);
        await expect(semanticItems.first().locator("button")).toHaveAttribute("type", "button");
        await expect(semanticItems.first().locator("button")).not.toHaveAttribute("role");
        const card = santosSection.locator(".camino-gallery-card").first();
        await expect(card).toBeVisible();
        const name = await card.locator("strong").textContent();
        await card.click();
        await expect(page.locator(".modal")).toContainText(name.trim());
        await expect(page.locator(".modal [data-action='restart-novena']")).toBeVisible();
        await expect(page.locator(".modal [data-action='open-camino-history']")).toBeVisible();
    });
});

test.describe("Inspiración — amigo del cielo anual", () => {
    test("sortea un santo publicado, persiste la elección y la conserva tras recargar", async ({ page }) => {
        await page.goto("/?ruta=camino");
        await page.evaluate(() => {
            Math.random = () => 0;
        });

        await page.locator('[data-action="draw-patron"]').click();
        const saved = await page.evaluate(() => {
            const year = String(new Date().getFullYear());
            return JSON.parse(localStorage.getItem("adc-annual-patron") || "{}")[year];
        });

        expect(saved).toBeTruthy();
        expect(saved.santoId).toBeTruthy();
        expect(saved.fechaAsignacion).toBeTruthy();

        const chosen = await page.evaluate(id =>
            state.catalogosV2.santos.some(item =>
                item.id === id && item.status === "published"
            ), saved.santoId);
        expect(chosen).toBe(true);

        await page.reload();
        await expect(page.locator(".annual-patron-result-featured")).toBeVisible();
        await expect(page.locator(".annual-patron-result-featured h3")).toBeVisible();
        const afterReload = await page.evaluate(() => {
            const year = String(new Date().getFullYear());
            return JSON.parse(localStorage.getItem("adc-annual-patron") || "{}")[year];
        });
        expect(afterReload).toEqual(saved);

        const secondAttempt = await page.evaluate(() => {
            const original = obtenerPatronoAnual();
            Math.random = () => 0.99;
            sortearAmigoDelCieloAnual();
            return { original, current: obtenerPatronoAnual() };
        });
        expect(secondAttempt.current).toEqual(secondAttempt.original);
        expect(secondAttempt.current.santoId).toBe(saved.santoId);
    });

    test("no deja una elección fantasma si falla la persistencia", async ({ page }) => {
        await page.goto("/?ruta=camino");
        const result = await page.evaluate(() => {
            const year = new Date().getFullYear();
            const originalSetItem = Storage.prototype.setItem;
            Storage.prototype.setItem = function (key, value) {
                if (key === "adc-annual-patron") throw new Error("storage disabled for test");
                return originalSetItem.call(this, key, value);
            };

            const accepted = registrarPatronoAnual(year, { id: "san-jose" });
            const inMemory = state.patronoAnual[String(year)] || null;
            Storage.prototype.setItem = originalSetItem;
            return { accepted, inMemory };
        });

        expect(result.accepted).toBe(false);
        expect(result.inMemory).toBeNull();
    });

    test("no sobrescribe el santo del año actual ni permite registrar otro año", async ({ page }) => {
        await page.goto("/?ruta=camino");
        const result = await page.evaluate(() => {
            const year = new Date().getFullYear();
            const original = {
                santoId: "santa-lucia-de-siracusa",
                fechaAsignacion: "2026-01-01T12:00:00.000Z"
            };
            state.patronoAnual[String(year)] = original;
            const overwrite = registrarPatronoAnual(year, { id: "san-jose" });
            const otherYear = registrarPatronoAnual(year + 1, { id: "san-jose" });
            return { overwrite, otherYear, saved: state.patronoAnual[String(year)] };
        });

        expect(result.overwrite).toBe(false);
        expect(result.otherYear).toBe(false);
        expect(result.saved.santoId).toBe("santa-lucia-de-siracusa");
    });

    test("conserva el historial de amigos de años anteriores", async ({ page }) => {
        await page.goto("/?ruta=camino");
        await page.waitForFunction(() =>
            Array.isArray(state.catalogosV2?.santos) &&
            state.catalogosV2.santos.some(item =>
                item?.status === "published" && item?.id
            )
        );
        const result = await page.evaluate(() => {
            const current = new Date().getFullYear();
            const santo = state.catalogosV2.santos.find(item =>
                item?.status === "published" && item?.id
            );
            if (!santo) throw new Error("No hay santos publicados para probar el historial");
            const previous = current - 1;
            state.patronoAnual[String(previous)] = {
                santoId: santo.id,
                fechaAsignacion: previous + "-01-01T12:00:00.000Z"
            };
            mostrarCamino();
            return { id: santo.id, name: santo.name, previous };
        });

        await expect(page.locator(".annual-patron-history")).toContainText(String(result.previous));
        await expect(page.locator(".annual-patron-history")).toContainText(result.name);
    });
});

test.describe("Integridad de catálogos", () => {
    test("carga las cuatro categorías y conserva los 121 contenidos publicados", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(async () => {
            await cargarCatalogo();
            const categories = ["santos", "beatos", "maria", "devociones"];
            const counts = Object.fromEntries(categories.map(category => [
                category,
                (state.catalogosV2[category] || []).filter(item => item.status === "published").length
            ]));
            return {
                counts,
                total: Object.values(counts).reduce((sum, count) => sum + count, 0),
                catalogLoaded: Array.isArray(state.catalogo) && state.catalogo.length > 0
            };
        });

        expect(result.catalogLoaded).toBe(true);
        expect(result.total).toBe(121);
        expect(Object.values(result.counts).every(count => count > 0)).toBe(true);
    });
});

test.describe("Inspiración — explorador sin parpadeo", () => {
    test("cambia de modo y despliega resultados sin reconstruir toda la pantalla", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/?ruta=camino");
        await page.waitForFunction(() =>
            Array.isArray(state.catalogosV2?.santos) &&
            state.catalogosV2.santos.length > 0
        );

        await page.evaluate(() => {
            window.__inspiracionHeroAntes = document.querySelector(".inspiracion-hero");
        });

        await page.locator('[data-action="library-explorer-mode"][data-mode="virtud"]').click();
        await expect(page.locator("#inspiracion-explorer-content .library-discover-panel")).toBeVisible();
        expect(await page.evaluate(() =>
            window.__inspiracionHeroAntes === document.querySelector(".inspiracion-hero")
        )).toBe(true);

        await page.locator('#inspiracion-explorer-content [data-action="library-explorer-select"][data-id="fe"]').click();
        await page.waitForFunction(() =>
            state.bibliotecaExplorador?.modo === "virtud" &&
            state.bibliotecaExplorador?.seleccion === "fe" &&
            state.bibliotecaExplorador.cargando === false &&
            Array.isArray(state.bibliotecaExplorador.resultados)
        );

        await expect(page.locator("#inspiracion-explorer-content .library-explorer-results")).toBeVisible();
        await expect(page.locator("#inspiracion-explorer-content .library-discover-chip[data-id='fe']")).toHaveAttribute("aria-pressed", "true");
        expect(await page.evaluate(() =>
            window.__inspiracionHeroAntes === document.querySelector(".inspiracion-hero")
        )).toBe(true);
        await expect(page.locator("#inspiracion-explorer-content .library-inline-recommendations")).toHaveCount(0);

        const results = page.locator("#inspiracion-explorer-content .library-related-results");
        if (await results.count()) {
            const cards = results.locator(".library-related-card");
            if (await cards.count()) {
                await expect(cards.first()).toBeVisible();
            } else {
                await expect(results.locator(".library-discover-empty")).toBeVisible();
            }
            const resultsContainer = page.locator("#inspiracion-explorer-content .library-explorer-results");
            expect(await resultsContainer.evaluate(node => ({
                immediatelyAfterSelectedOption: node.previousElementSibling?.matches(".library-discover-option") &&
                    Boolean(node.previousElementSibling.querySelector('.library-discover-chip[aria-pressed="true"]')),
                insideOptionsList: Boolean(node.parentElement?.matches(".library-discover-chips"))
            }))).toEqual({
                immediatelyAfterSelectedOption: true,
                insideOptionsList: true
            });
        }

        await page.locator('[data-action="library-explorer-mode"][data-mode="intencion"]').click();
        await expect(page.locator("#inspiracion-explorer-content .library-discover-panel")).toBeVisible();
        await expect(page.locator("#inspiracion-explorer-content .library-discover-chip").first()).toContainText("Salud y enfermedad");
        await page.locator('#inspiracion-explorer-content [data-action="library-explorer-select"]').first().click();
        await page.waitForFunction(() =>
            state.bibliotecaExplorador?.modo === "intencion" &&
            Boolean(state.bibliotecaExplorador?.seleccion) &&
            state.bibliotecaExplorador.cargando === false &&
            Array.isArray(state.bibliotecaExplorador.resultados)
        );
        const intentionResults = page.locator("#inspiracion-explorer-content .library-explorer-results");
        await expect(intentionResults).toBeVisible();
        expect(await intentionResults.evaluate(node => ({
            immediatelyAfterSelectedOption: node.previousElementSibling?.matches(".library-discover-option") &&
                Boolean(node.previousElementSibling.querySelector('.library-discover-chip[aria-pressed="true"]')),
            insideOptionsList: Boolean(node.parentElement?.matches(".library-discover-chips"))
        }))).toEqual({
            immediatelyAfterSelectedOption: true,
            insideOptionsList: true
        });
        expect(await page.evaluate(() =>
            window.__inspiracionHeroAntes === document.querySelector(".inspiracion-hero")
        )).toBe(true);
    });

    test("presenta favoritos y novenas en curso en una sola fila compacta", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/?ruta=camino");
        const stats = page.locator(".camino-prayer-social-stats");
        await expect(stats).toBeVisible();
        const layout = await stats.evaluate(node => {
            const stat = node.querySelector(".camino-prayer-social-stat");
            const number = stat?.querySelector(".camino-prayer-social-number");
            const label = stat?.querySelector(".camino-prayer-social-label");
            return {
                columns: getComputedStyle(node).gridTemplateColumns,
                direction: getComputedStyle(stat).flexDirection,
                number: number?.getBoundingClientRect().width,
                label: label?.getBoundingClientRect().width
            };
        });
        expect(layout.columns.split(" ").length).toBe(2);
        expect(layout.direction).toBe("row");
        expect(layout.number).toBeGreaterThan(0);
        expect(layout.number).toBeLessThanOrEqual(40);
        expect(layout.label).toBeGreaterThan(0);
        const summaryCard = page.locator(".camino-prayer-hub-social");
        const cardGeometry = await summaryCard.evaluate(node => {
            const rect = node.getBoundingClientRect();
            const stat = node.querySelector(".camino-prayer-social-stat");
            return {
                height: rect.height,
                statBackground: getComputedStyle(stat).backgroundColor,
                statRadius: getComputedStyle(stat).borderRadius,
                overflow: document.documentElement.scrollWidth > window.innerWidth
            };
        });
        expect(cardGeometry.height).toBeLessThan(190);
        expect(cardGeometry.statBackground).not.toBe("rgba(0, 0, 0, 0)");
        expect(cardGeometry.statRadius).not.toBe("0px");
        expect(cardGeometry.overflow).toBe(false);
        await expect(page.locator(".inspiracion-virtue")).toBeVisible();
        expect(await page.locator(".inspiracion-virtue").evaluate(node =>
            getComputedStyle(node, "::after").content
        )).toBe("none");
    });
});
