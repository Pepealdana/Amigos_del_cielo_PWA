const { test, expect } = require("@playwright/test");

test.describe("PWA — instalabilidad y manifiesto", () => {
    test("publica un manifiesto válido con alcance y modo de visualización coherentes", async ({ page }) => {
        await page.goto("/");

        const manifestLink = page.locator('link[rel="manifest"]');
        await expect(manifestLink).toHaveCount(1);

        const manifestUrl = await manifestLink.evaluate(element => element.href);
        const response = await page.request.get(manifestUrl);
        expect(response.ok()).toBe(true);
        expect(response.headers()["content-type"]).toContain("application/json");

        const manifest = await response.json();
        const base = new URL(manifestUrl);
        const scope = new URL(manifest.scope, base);
        const startUrl = new URL(manifest.start_url, base);

        expect(manifest.name).toBe("Amigos del Cielo");
        expect(manifest.short_name).toBeTruthy();
        expect(manifest.lang).toBe("es");
        expect(manifest.display).toBe("standalone");
        expect(manifest.id).toBeTruthy();
        expect(startUrl.origin).toBe(base.origin);
        expect(scope.origin).toBe(base.origin);
        expect(startUrl.pathname.startsWith(scope.pathname)).toBe(true);
    });

    test("los iconos declarados existen y se sirven como imágenes WebP", async ({ page }) => {
        await page.goto("/");
        const manifestUrl = await page.locator('link[rel="manifest"]').evaluate(element => element.href);
        const manifestResponse = await page.request.get(manifestUrl);
        expect(manifestResponse.ok()).toBe(true);

        const manifest = await manifestResponse.json();
        expect(Array.isArray(manifest.icons)).toBe(true);
        expect(manifest.icons.length).toBeGreaterThanOrEqual(2);

        const declaredSizes = new Set();
        for (const icon of manifest.icons) {
            expect(icon.src).toBeTruthy();
            expect(icon.type).toBe("image/webp");
            expect(icon.sizes).toMatch(/\b(192x192|512x512)\b/);
            declaredSizes.add(icon.sizes);

            const iconUrl = new URL(icon.src, manifestUrl);
            expect(iconUrl.origin).toBe(new URL(manifestUrl).origin);
            const response = await page.request.get(iconUrl.href);
            expect(response.ok(), icon.src).toBe(true);
            expect(response.headers()["content-type"], icon.src).toContain("image/webp");
            expect((await response.body()).byteLength, icon.src).toBeGreaterThan(0);
        }

        expect(declaredSizes.has("192x192")).toBe(true);
        expect(declaredSizes.has("512x512")).toBe(true);
    });
});
