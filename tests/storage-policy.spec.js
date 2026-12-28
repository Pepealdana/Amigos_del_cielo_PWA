const { test, expect } = require("@playwright/test");

test.describe("Política de almacenamiento del navegador", () => {
  test("la aplicación solo crea claves locales declaradas y no persiste datos de sesión", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#view")).toBeVisible();

    const result = await page.evaluate(() => {
      const allowed = Object.values(STORAGE_KEYS).sort();
      const localKeys = Object.keys(localStorage).sort();
      const sessionKeys = Object.keys(sessionStorage).sort();
      return {
        allowed,
        localKeys,
        unexpectedLocalKeys: localKeys.filter(key => !allowed.includes(key)),
        sessionKeys
      };
    });

    expect(result.allowed).toEqual([
      "adc-annual-patron",
      "adc-favorites",
      "adc-intentions",
      "adc-progress",
      "adc-settings"
    ]);
    expect(
      result.unexpectedLocalKeys,
      "No se deben crear claves locales fuera de la lista documentada"
    ).toEqual([]);
    expect(
      result.sessionKeys,
      "La aplicación no debe persistir información de sesión en sessionStorage"
    ).toEqual([]);
  });

  test("limpiar almacenamiento elimina únicamente las claves propias de la aplicación", async ({ page }) => {
    await page.goto("/");
    const result = await page.evaluate(() => {
      localStorage.setItem("adc-test-unrelated", "preserve");
      Object.values(STORAGE_KEYS).forEach(key => localStorage.setItem(key, "{}"));
      limpiarStorage();
      const snapshot = {
        unrelated: localStorage.getItem("adc-test-unrelated"),
        appKeys: Object.values(STORAGE_KEYS).filter(key => localStorage.getItem(key) !== null)
      };
      localStorage.removeItem("adc-test-unrelated");
      return snapshot;
    });

    expect(result.unrelated).toBe("preserve");
    expect(result.appKeys).toEqual([]);
  });
});
