const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

function listarJson(directorio) {
    return fs.readdirSync(directorio, { withFileTypes: true }).flatMap(entry => {
        const ruta = path.join(directorio, entry.name);
        if (entry.isDirectory()) return listarJson(ruta);
        return entry.isFile() && entry.name.endsWith(".json")
            ? [path.relative(path.join(__dirname, ".."), ruta).split(path.sep).join("/")]
            : [];
    });
}

function listarImagenes(directorio) {
    return fs.readdirSync(directorio, { withFileTypes: true }).flatMap(entry => {
        const ruta = path.join(directorio, entry.name);
        if (entry.isDirectory()) return listarImagenes(ruta);
        return entry.isFile() && /\.(webp|png|jpe?g|avif)$/i.test(entry.name) ? [ruta] : [];
    });
}

test.describe("Auditoría de disponibilidad offline", () => {
    test("todos los archivos JSON de contenido y catálogos están en el App Shell", () => {
        const root = path.join(__dirname, "..");
        const source = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
        const block = source.match(/const APP_SHELL = \[([\s\S]*?)\n\];/);
        expect(block, "Debe existir la lista APP_SHELL").not.toBeNull();

        const precache = new Set(
            [...block[1].matchAll(/"\.\/([^"]+)"/g)]
                .map(match => match[1].split("?")[0])
        );
        const dataFiles = listarJson(path.join(root, "data"));
        const missing = dataFiles.filter(file => !precache.has(file));

        expect(missing, "Todos los JSON deben estar precargados para el primer uso offline").toEqual([]);
    });

    test("la capacidad de caché de imágenes cubre el catálogo de imágenes del repositorio", () => {
        const root = path.join(__dirname, "..");
        const images = listarImagenes(path.join(root, "assets", "images"));
        const source = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
        const match = source.match(/const MAX_RUNTIME_IMAGE_CACHE_ENTRIES = (\d+);/);
        expect(match).not.toBeNull();
        expect(Number(match[1])).toBeGreaterThanOrEqual(images.length);
    });

    test("el App Shell contiene todos los recursos locales enlazados desde index.html", () => {
        const root = path.join(__dirname, "..");
        const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
        const source = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
        const block = source.match(/const APP_SHELL = \[([\s\S]*?)\n\];/);
        const precache = new Set(
            [...block[1].matchAll(/"\.\/([^"]+)"/g)]
                .map(match => match[1].split("?")[0])
        );
        const references = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
            .map(match => match[1])
            .filter(value => value && !/^(?:https?:|data:|#)/i.test(value))
            .map(value => value.replace(/^\.\//, "").split("?")[0]);
        const missing = references.filter(value => value && !precache.has(value));
        expect(missing).toEqual([]);
    });


    test("la aplicación no queda en blanco y permite abrir una novena, su lectura y el Rosario sin red", async ({ page, context }) => {
        await page.goto("/");
        await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker?.controller))).toBe(true);
        await context.setOffline(true);
        await page.reload();

        await expect(page.locator("#view")).toBeVisible();
        await page.evaluate(async () => {
            await abrirNovena("san-jose");
        });
        await expect(page.locator("#view")).toContainText("San José");

        await page.evaluate(() => mostrarDia(1));
        await expect(page.locator("#view")).toContainText("Día 1");

        await page.evaluate(() => mostrarRosario());
        await expect(page.locator("#view")).toContainText("Santo Rosario");
    });

    test("la aplicación conserva el App Shell y todos los JSON cuando se pierde Internet", async ({ page, context }) => {
        const root = path.join(__dirname, "..");
        const dataFiles = listarJson(path.join(root, "data"));
        await page.goto("/");
        await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker?.controller))).toBe(true);

        await context.setOffline(true);
        const result = await page.evaluate(async files => {
            const shell = await fetch("./index.html");
            const checks = await Promise.all(files.map(async file => {
                try {
                    const response = await fetch("./" + file);
                    if (!response.ok) return { file, ok: false, status: response.status };
                    const text = await response.text();
                    JSON.parse(text);
                    return { file, ok: true };
                } catch (error) {
                    return { file, ok: false, error: String(error) };
                }
            }));
            return {
                shellOk: shell.ok,
                checks,
                online: navigator.onLine
            };
        }, dataFiles);

        expect(result.online).toBe(false);
        expect(result.shellOk).toBe(true);
        expect(result.checks.filter(item => !item.ok)).toEqual([]);
    });
});

    test("si falla la carga de una novena, ofrece reintentar y recupera el contenido", async ({ page }) => {
        await page.goto("/");
        await expect(page.locator("#view")).toBeVisible();
        await expect.poll(() => page.evaluate(() => Array.isArray(state.catalogo) && state.catalogo.length > 0)).toBe(true);

        await page.evaluate(() => {
            window.__adcOriginalFetch = window.fetch.bind(window);
            window.fetch = (input, options) => {
                const url = typeof input === "string" ? input : input.url;
                if (url.includes("/data/san-jose.json")) {
                    return Promise.reject(new TypeError("Fallo de red simulado"));
                }
                return window.__adcOriginalFetch(input, options);
            };
        });

        await page.evaluate(() => abrirNovena("san-jose"));

        const retry = page.getByRole("button", { name: "Reintentar carga" });
        await expect(retry).toBeVisible();
        await expect(page.locator(".loader")).toHaveCount(0);
        await expect(page.locator("#view")).toContainText("No fue posible cargar la novena");

        await page.evaluate(() => {
            window.fetch = window.__adcOriginalFetch;
            delete window.__adcOriginalFetch;
        });

        await retry.click();
        await expect(page.locator("#view")).toContainText("San José");
        await expect(page.locator(".loader")).toHaveCount(0);
    });

