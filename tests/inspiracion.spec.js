const { test, expect } = require("@playwright/test");

test.describe("Inspiración — accesibilidad y colecciones", () => {
    test("las tarjetas conservan el rol nativo de botón dentro de elementos de lista", async ({ page }) => {
        await page.goto("/?ruta=camino");
        const galleries = page.locator(".camino-gallery");
        const count = await galleries.count();

        for (let i = 0; i < count; i++) {
            const gallery = galleries.nth(i);
            await expect(gallery).toHaveAttribute("role", "list");
            const items = gallery.locator('[role="listitem"]');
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
        await page.evaluate(() => {
            const catalogos = state.catalogosV2;
            const primero = (items, categoria) => items.find(item =>
                item.status === "published" && item.category === categoria
            ) || items.find(item => item.status === "published");

            const santos = primero(catalogos.santos, "santos");
            const maria = primero(catalogos.maria, "maria");
            const devocion = primero(catalogos.devociones, "devociones");
            const beato = primero(catalogos.beatos, "beatos");
            const seleccionados = [santos, maria, devocion, beato].filter(Boolean);

            state.progreso = Object.fromEntries(seleccionados.map(item => [item.id, {
                completada: true,
                fechaFinalizacion: "2026-12-01T12:00:00.000Z",
                historialCompletaciones: [{ fechaFinalizacion: "2026-12-01T12:00:00.000Z" }]
            }]));

            window.obtenerEstadoProgresoNovena = id => ({
                iniciada: true,
                completada: seleccionados.some(item => item.id === id)
            });
            window.obtenerHistorialCompletaciones = id =>
                seleccionados.some(item => item.id === id)
                    ? [{ fechaFinalizacion: "2026-12-01T12:00:00.000Z" }]
                    : [];

            mostrarCamino();
        });

        const santosSection = page.locator(".camino-collection-santos-beatos");
        const mariaSection = page.locator(".camino-collection-maria");
        const devocionesSection = page.locator(".camino-collection-devociones");

        await expect(santosSection.locator(".camino-collection-count")).toHaveText("2");
        await expect(mariaSection.locator(".camino-collection-count")).toHaveText("1");
        await expect(devocionesSection.locator(".camino-collection-count")).toHaveText("1");

        await santosSection.locator("summary").click();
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
        const result = await page.evaluate(() => {
            const current = new Date().getFullYear();
            const santo = state.catalogosV2.santos.find(item => item.status === "published");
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
    test("carga las cuatro categorías y conserva las 119 novenas publicadas", async ({ page }) => {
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
        expect(result.total).toBe(119);
        expect(Object.values(result.counts).every(count => count > 0)).toBe(true);
    });
});
