const { test, expect } = require("@playwright/test");

test("Biblioteca incluye eventos que no programan novena y conserva su ámbito", async ({ page }) => {
    await page.goto("/?ruta=biblioteca");
    const result = await page.evaluate(() => {
        const fecha = new Date(2026, 11, 23);
        const catalogo = [
            { id: "evento-liturgico", name: "Contenido litúrgico", status: "published", calendarEvents: [{ id: "liturgico-25-diciembre", type: "liturgical", label: "Celebración litúrgica de prueba", dateRule: { type: "fixed", day: 25, month: 12 }, scope: { type: "particular", country: "CO", region: "Colombia" }, rank: "Fiesta", displayInCalendar: true, schedulesNovena: false }] },
            { id: "evento-devocional", name: "Contenido devocional", status: "published", calendarEvents: [{ id: "devocional-28-diciembre", type: "devotional", label: "Memoria devocional de prueba", dateRule: { type: "fixed", day: 28, month: 12 }, scope: { type: "universal" }, rank: null, displayInCalendar: true, schedulesNovena: false }] },
            { id: "evento-anio-siguiente", name: "Contenido de enero", status: "published", calendarEvents: [{ id: "enero-1", type: "liturgical", label: "Celebración del primer día del año", dateRule: { type: "fixed", day: 1, month: 1 }, scope: { type: "universal" }, rank: null, displayInCalendar: true, schedulesNovena: false }] },
            { id: "evento-oculto", name: "No debe aparecer", status: "published", calendarEvents: [{ id: "oculto", type: "devotional", dateRule: { type: "fixed", day: 26, month: 12 }, displayInCalendar: false, schedulesNovena: false }] }
        ];
        return obtenerProximasCelebracionesCalendario(catalogo, fecha, 10, 8).map(item => ({ id: item.contenido.id, date: item.fecha.toISOString().slice(0, 10), days: item.diasRestantes, scope: item.ambito, type: item.tipoEtiqueta }));
    });
    expect(result).toEqual([
        { id: "evento-liturgico", date: "2026-12-25", days: 2, scope: "Colombia", type: "Celebración litúrgica" },
        { id: "evento-devocional", date: "2026-12-28", days: 5, scope: "Universal", type: "Celebración devocional" },
        { id: "evento-anio-siguiente", date: "2027-01-01", days: 9, scope: "Universal", type: "Celebración litúrgica" }
    ]);
    await expect(page.locator(".library-new")).toBeVisible();
});

test("las celebraciones abren una novena solo cuando el contenido tiene una disponible", async ({ page }) => {
    await page.goto("/?ruta=biblioteca");
    const actions = await page.evaluate(() => {
        const soloEvento = { id: "evento-sin-novena", name: "Celebración sin novena", calendarEvents: [] };
        const conNovena = { id: "contenido-con-novena", name: "Contenido con novena", days: [{ day: 1 }] };
        return [soloEvento, conNovena].map(item => ({
            action: obtenerAccionCelebracionBiblioteca(item),
            label: obtenerTextoAccionCelebracionBiblioteca(item)
        }));
    });
    expect(actions).toEqual([
        { action: "open-profile", label: "Conocer" },
        { action: "open-novena", label: "Ver novena" }
    ]);
});

test("Biblioteca presenta la celebración del día desde cualquier categoría y muestra su ámbito", async ({ page }) => {
    await page.clock.install({ time: new Date("2026-12-25T12:00:00") });
    await page.goto("/?ruta=biblioteca");
    await page.clock.setFixedTime(new Date("2026-12-25T12:00:00"));
    await page.evaluate(() => {
        state.configuracion.region = "CO";
        state.catalogo = [
            {
                id: "devocion-dia-prueba",
                name: "Devoción de prueba",
                category: "devociones",
                status: "published",
                calendarEvents: [{
                    id: "devocion-prueba-25-diciembre",
                    type: "devotional",
                    label: "Devoción del día de prueba",
                    dateRule: { type: "fixed", day: 25, month: 12 },
                    scope: { type: "universal" },
                    rank: null,
                    displayInCalendar: true,
                    schedulesNovena: false
                }]
            },
            {
                id: "advocacion-dia-prueba",
                name: "Advocación de prueba",
                category: "maria",
                status: "published",
                calendarEvents: [{
                    id: "advocacion-prueba-25-diciembre",
                    type: "liturgical",
                    label: "Solemnidad de prueba",
                    dateRule: { type: "fixed", day: 25, month: 12 },
                    scope: { type: "diocesan", country: "CO", region: "Diócesis de Prueba" },
                    rank: "Solemnidad",
                    displayInCalendar: true,
                    schedulesNovena: false
                }]
            }
        ];
        const celebraciones = obtenerCelebracionesDelDia(state.catalogo, new Date(), "CO");
        if (!celebraciones.some(evento => evento.name === "Solemnidad de prueba")) {
            throw new Error("La fixture no produjo la celebración territorial esperada.");
        }
        document.getElementById("view").innerHTML = renderBiblioteca();
    });
    const card = page.locator(".library-today-card");
    await expect(page.locator("#library-today-title")).toHaveText("La celebración de hoy");
    await expect(card).toContainText("Celebración del día · Celebración litúrgica");
    await expect(card.locator("h4")).toHaveText("Solemnidad de prueba");
    await expect(card).toContainText("Rango: Solemnidad");
    await expect(card).toContainText("Ámbito: Diócesis de Prueba");
    await expect(card.locator("button")).toHaveAttribute("data-action", "open-profile");
    await expect(card.locator("button")).toHaveText("Conocer");
});

test("el país configurado filtra eventos de otros territorios y conserva los universales", async ({ page }) => {
    await page.goto("/?ruta=biblioteca");
    const result = await page.evaluate(() => {
        state.configuracion.region = "CO";
        const catalogo = [
            { id: "evento-co", name: "Evento Colombia", status: "published", calendarEvents: [{ id: "evento-co-25", type: "liturgical", label: "Celebración Colombia", dateRule: { type: "fixed", day: 25, month: 12 }, scope: { type: "diocesan", country: "CO", region: "Diócesis de Colombia" }, rank: "Fiesta", displayInCalendar: true }] },
            { id: "evento-mx", name: "Evento México", status: "published", calendarEvents: [{ id: "evento-mx-25", type: "liturgical", label: "Celebración México", dateRule: { type: "fixed", day: 25, month: 12 }, scope: { type: "diocesan", country: "MX", region: "Diócesis de México" }, rank: "Solemnidad", displayInCalendar: true }] },
            { id: "evento-universal", name: "Evento universal", status: "published", calendarEvents: [{ id: "evento-universal-25", type: "liturgical", label: "Celebración universal", dateRule: { type: "fixed", day: 25, month: 12 }, scope: { type: "universal" }, rank: "Solemnidad", displayInCalendar: true }] },
            { id: "evento-sin-pais", name: "Evento sin país", status: "published", calendarEvents: [{ id: "evento-sin-pais-25", type: "devotional", label: "Devoción sin país definido", dateRule: { type: "fixed", day: 25, month: 12 }, scope: { type: "unknown" }, rank: null, displayInCalendar: true }] }
        ];
        const fecha = new Date(2026, 11, 25, 12);
        return {
            proximas: obtenerProximasCelebracionesCalendario(catalogo, fecha, 10, 10).map(item => item.contenido.id),
            delDia: obtenerCelebracionesDelDia(catalogo, fecha).map(item => item.id)
        };
    });
    expect(result.proximas).toEqual(["evento-universal", "evento-co", "evento-sin-pais"]);
    expect(result.delDia).toEqual(["evento-universal", "evento-co", "evento-sin-pais"]);
});

test("Configuración guarda el país de referencia y lo recupera al recargar", async ({ page }) => {
    await page.goto("/?ruta=configuracion");
    const selector = page.locator("#settings-region");
    await expect(selector).toHaveValue("CO");
    await selector.selectOption("MX");
    await expect.poll(() => page.evaluate(() => state.configuracion.region)).toBe("MX");
    const visibles = await page.evaluate(() => {
        const catalogo = [
            { id: "co", name: "Evento Colombia", status: "published", calendarEvents: [{ id: "co-25", type: "liturgical", label: "Celebración Colombia", dateRule: { type: "fixed", day: 25, month: 12 }, scope: { type: "diocesan", country: "CO", region: "Diócesis de Colombia" }, rank: "Fiesta", displayInCalendar: true }] },
            { id: "mx", name: "Evento México", status: "published", calendarEvents: [{ id: "mx-25", type: "liturgical", label: "Celebración México", dateRule: { type: "fixed", day: 25, month: 12 }, scope: { type: "diocesan", country: "MX", region: "Diócesis de México" }, rank: "Solemnidad", displayInCalendar: true }] },
            { id: "universal", name: "Evento universal", status: "published", calendarEvents: [{ id: "universal-25", type: "liturgical", label: "Celebración universal", dateRule: { type: "fixed", day: 25, month: 12 }, scope: { type: "universal" }, rank: "Solemnidad", displayInCalendar: true }] }
        ];
        return obtenerCelebracionesDelDia(catalogo, new Date(2026, 11, 25)).map(item => item.id);
    });
    expect(visibles).toEqual(["mx", "universal"]);
    await page.reload();
    await expect(page.locator("#settings-region")).toHaveValue("MX");
});

test("Configuración usa Colombia como país predeterminado cuando aún no hay preferencia", async ({ page }) => {
    await page.goto("/?ruta=configuracion");
    await page.waitForFunction(() =>
        Array.isArray(state.catalogosV2?.paises) &&
        state.catalogosV2.paises.some(pais => pais.id === "CO")
    );
    await page.evaluate(() => {
        delete state.configuracion.region;
        document.getElementById("view").innerHTML = renderConfiguracion();
    });
    await expect(page.locator("#settings-region")).toHaveValue("CO");
});
