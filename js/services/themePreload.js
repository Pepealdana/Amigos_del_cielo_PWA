/* ==========================================
   THEME PRELOAD
   Amigos del Cielo
========================================== */

/*
 * Aplica el tema guardado antes de cargar las hojas de estilo.
 * Mantener este archivo síncrono en el <head> evita el destello
 * del tema claro cuando el usuario tiene activado el modo oscuro.
 */
(function () {
    try {
        var raw = localStorage.getItem("adc-settings");
        var settings = raw ? JSON.parse(raw) : null;
        var tema = settings && settings.tema ? settings.tema : "claro";
        var oscuro = tema === "oscuro" || (
            tema === "automatico" &&
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
        );

        if (oscuro) {
            document.documentElement.dataset.theme = "oscuro";
            document.documentElement.classList.add("dark-preload");
            document.documentElement.style.colorScheme = "dark";

            var metaThemeColor = document.querySelector('meta[name="theme-color"]');
            if (metaThemeColor) {
                metaThemeColor.setAttribute("content", "#111827");
            }
        }
    } catch (error) {
        // La aplicación aplicará la preferencia cuando inicialice su estado.
    }
}());
