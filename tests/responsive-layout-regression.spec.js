const { test, expect } = require("@playwright/test");

const VIEWPORTS = [
  { name: "320px", width: 320, height: 640 },
  { name: "360px", width: 360, height: 740 },
  { name: "375px", width: 375, height: 812 },
  { name: "390px", width: 390, height: 844 },
  { name: "430px", width: 430, height: 932 }
];

const ROUTES = [
  { name: "Inicio", path: "/" },
  { name: "Santos", path: "/?ruta=santos" },
  { name: "Biblioteca", path: "/?ruta=biblioteca" },
  { name: "Rosario", path: "/?ruta=rosario" },
  { name: "Inspiración", path: "/?ruta=camino" },
  { name: "Configuración", path: "/?ruta=configuracion" }
];

test.describe("Regresión de distribución en pantallas pequeñas", () => {
  for (const viewport of VIEWPORTS) {
    for (const route of ROUTES) {
      test(route.name + " sin desbordamiento horizontal a " + viewport.name, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(route.path);
        await expect(page.locator("#view")).toBeVisible();
        await expect(page.locator("#view > *").first()).toBeVisible();

        const layout = await page.evaluate(() => {
          const root = document.documentElement;
          const body = document.body;
          const view = document.querySelector("#view");
          const header = document.querySelector(".header");
          const bottomNav = document.querySelector(".bottom-nav");
          const overflow = [...document.querySelectorAll("body *")]
            .filter(element => {
              const style = getComputedStyle(element);
              const rect = element.getBoundingClientRect();
              return style.position !== "fixed" &&
                rect.width > 0 &&
                (rect.left < -1 || rect.right > root.clientWidth + 1) &&
                style.overflowX !== "hidden" &&
                style.overflowX !== "clip";
            })
            .slice(0, 8)
            .map(element => ({
              tag: element.tagName.toLowerCase(),
              id: element.id || null,
              className: typeof element.className === "string" ? element.className : "",
              left: Math.round(element.getBoundingClientRect().left),
              right: Math.round(element.getBoundingClientRect().right)
            }));

          return {
            viewportWidth: root.clientWidth,
            documentWidth: Math.max(root.scrollWidth, body.scrollWidth),
            viewWidth: Math.round(view.getBoundingClientRect().width),
            headerWidth: header ? Math.round(header.getBoundingClientRect().width) : null,
            bottomNavWidth: bottomNav ? Math.round(bottomNav.getBoundingClientRect().width) : null,
            overflow
          };
        });

        expect(
          layout.documentWidth,
          "Desbordamiento horizontal en " + route.name + " (" + viewport.name + "): " +
          JSON.stringify(layout.overflow)
        ).toBeLessThanOrEqual(layout.viewportWidth + 1);

        expect(layout.viewWidth).toBeLessThanOrEqual(layout.viewportWidth + 1);
        if (layout.bottomNavWidth !== null) {
          expect(layout.bottomNavWidth).toBeLessThanOrEqual(layout.viewportWidth + 1);
        }
      });
    }
  }
});
