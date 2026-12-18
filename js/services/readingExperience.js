/* ==========================================
   EXPERIENCIA DE ORACIÓN — V1.8
   Preferencias de lectura, modo oración y continuidad.
   Sin dependencias externas; persistencia local.
========================================== */
(() => {
    "use strict";

    const STORAGE_KEY = "adc-reading-experience";
    const DEFAULTS = {
        scale: 1,
        prayerMode: false,
        lastReading: null,
    };

    let preferences = readPreferences();
    let observer = null;

    function readPreferences() {
        try {
            const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
            const scale = Number(stored.scale);
            const last = stored.lastReading && typeof stored.lastReading === "object"
                ? stored.lastReading
                : null;
            const lastDay = Number(last?.day);
            const validLastReading = typeof last?.id === "string" && last.id.length <= 180 &&
                Number.isInteger(lastDay) && lastDay >= 1 && lastDay <= 9;

            // Persistir la limpieza evita que datos inválidos reaparezcan en futuras sesiones.
            if (last && !validLastReading) {
                try {
                    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...stored, lastReading: null }));
                } catch (error) {
                    console.warn("No fue posible limpiar la última lectura inválida:", error);
                }
            }

            return {
                scale: Number.isFinite(scale) ? Math.min(1.25, Math.max(0.9, scale)) : DEFAULTS.scale,
                prayerMode: stored.prayerMode === true,
                lastReading: validLastReading
                    ? {
                        id: last.id,
                        day: lastDay,
                        title: typeof last.title === "string" ? last.title.slice(0, 180) : "Tu novena",
                        updatedAt: typeof last.updatedAt === "string" ? last.updatedAt : null
                    }
                    : null,
            };
        } catch {
            return { ...DEFAULTS };
        }
    }

    function persist() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
            return true;
        } catch (error) {
            console.warn("No fue posible guardar las preferencias de lectura:", error);
            return false;
        }
    }

    function applyPreferences() {
        const body = document.body;
        if (!body) return;
        body.style.setProperty("--adc-reading-scale", String(preferences.scale));
        body.classList.toggle("adc-prayer-mode", Boolean(preferences.prayerMode && routeReading()));

        // Escala todos los contenedores semánticos de cada texto, no solo
        // el nodo más profundo. En algunas novenas el párrafo contiene spans,
        // strong o enlaces con estilos propios; escalar únicamente esos hijos
        // deja intacto el tamaño calculado del párrafo y rompe la lectura.
        // Primero capturamos todos los tamaños base y después aplicamos el factor,
        // evitando que los ancestros ya escalados alteren la medida de sus hijos.
        const readingRoot = document.querySelector("#view .novena-day-page");
        if (readingRoot) {
            const walker = document.createTreeWalker(readingRoot, NodeFilter.SHOW_TEXT);
            const textElements = new Set();
            while (walker.nextNode()) {
                const node = walker.currentNode;
                if (!node.nodeValue.trim()) continue;
                let element = node.parentElement;
                if (!element || element.closest("button, nav, .adc-reader-toolbar, script, style, svg")) continue;
                while (element && element !== readingRoot) {
                    textElements.add(element);
                    element = element.parentElement;
                }
            }
            const baseSizes = new Map();
            textElements.forEach(element => {
                if (!element.dataset.adcReadingBaseFontSize) {
                    const baseSize = getComputedStyle(element).fontSize;
                    if (baseSize) element.dataset.adcReadingBaseFontSize = baseSize;
                }
                const pixels = Number.parseFloat(element.dataset.adcReadingBaseFontSize || "");
                if (Number.isFinite(pixels)) baseSizes.set(element, pixels);
            });
            baseSizes.forEach((pixels, element) => {
                // Varios estilos editoriales fijan tamaños con !important.
                // La asignación normal de style.fontSize no los supera;
                // por eso A+ parecía funcionar en títulos, pero no en algunos
                // párrafos y subtítulos. Aplicamos el mismo nivel de prioridad
                // y conservamos el tamaño base de cada nodo.
                element.style.setProperty(
                    "font-size",
                    (pixels * preferences.scale) + "px",
                    "important"
                );
            });
        }
    }

    function routeReading() {
        const params = new URLSearchParams(location.search);
        if (params.get("ruta") !== "dia") return null;
        const id = params.get("novena");
        const day = Number(params.get("dia") || 1);
        if (!id || !Number.isInteger(day) || day < 1 || day > 9) return null;
        return { id, day, key: id + ":" + day };
    }

    function rememberReading(reading) {
        if (!reading) return;
        const title = document.querySelector("#view .home h2, #view .home h1")?.textContent?.trim();
        preferences.lastReading = {
            id: reading.id,
            day: reading.day,
            title: title || preferences.lastReading?.title || "Tu novena",
            updatedAt: new Date().toISOString()
        };
        persist();
    }

    function createReaderButton(action, text, label, pressed) {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.adcReader = action;
        button.textContent = text;
        button.setAttribute("aria-label", label);
        if (typeof pressed === "boolean") {
            button.setAttribute("aria-pressed", String(pressed));
        }
        return button;
    }

    function createSettingsRow(title, description, action, buttonText, pressed) {
        const row = document.createElement("div");
        row.className = "adc-settings-row";

        const copy = document.createElement("div");
        const heading = document.createElement("strong");
        heading.textContent = title;

        const help = document.createElement("small");
        help.textContent = description;
        copy.append(heading, help);

        const button = document.createElement("button");
        button.type = "button";
        button.dataset.adcSetting = action;
        button.textContent = buttonText;
        button.setAttribute("aria-pressed", String(pressed));

        row.append(copy, button);
        return row;
    }

    function addSettingsPanel() {
        const view = document.getElementById("view");
        const panel = view?.querySelector(".settings-reading-panel");
        if (!panel || panel.dataset.adcReadingSettings === "true") return;

        panel.dataset.adcReadingSettings = "true";

        const scaleRow = document.createElement("div");
        scaleRow.className = "adc-settings-row adc-reading-scale-row";

        const scaleCopy = document.createElement("div");
        const scaleHeading = document.createElement("strong");
        scaleHeading.textContent = "Tamaño de letra de las novenas";
        const scaleHelp = document.createElement("small");
        scaleHelp.textContent = "Ajusta el texto de las lecturas y oraciones. Se guarda en este dispositivo.";
        scaleCopy.append(scaleHeading, scaleHelp);

        const scaleControls = document.createElement("div");
        scaleControls.className = "adc-reading-scale-controls";
        scaleControls.setAttribute("aria-label", "Tamaño de letra de las novenas");

        const smaller = document.createElement("button");
        smaller.type = "button";
        smaller.dataset.adcSetting = "smaller";
        smaller.setAttribute("aria-label", "Reducir tamaño de letra");
        smaller.textContent = "A−";
        smaller.disabled = preferences.scale <= 0.9;

        const scaleValue = document.createElement("output");
        scaleValue.className = "adc-reading-scale-value";
        scaleValue.setAttribute("aria-live", "polite");
        scaleValue.textContent = Math.round(preferences.scale * 100) + "%";

        const larger = document.createElement("button");
        larger.type = "button";
        larger.dataset.adcSetting = "larger";
        larger.setAttribute("aria-label", "Aumentar tamaño de letra");
        larger.textContent = "A+";
        larger.disabled = preferences.scale >= 1.25;

        scaleControls.append(smaller, scaleValue, larger);
        scaleRow.append(scaleCopy, scaleControls);

        const focusRow = createSettingsRow(
            "Modo oración",
            "Oculta los elementos de navegación durante la lectura para favorecer la concentración.",
            "focus",
            preferences.prayerMode ? "Activado" : "Desactivado",
            preferences.prayerMode
        );
        focusRow.classList.add("settings-prayer-row");

        const reset = document.createElement("button");
        reset.type = "button";
        reset.className = "adc-reading-reset";
        reset.dataset.adcSetting = "reset";
        reset.textContent = "Restablecer preferencias de lectura";

        panel.append(scaleRow, focusRow, reset);
    }

    function addRecentReading() {
        const view = document.getElementById("view");
        const page = view?.querySelector(".dashboard");
        const last = preferences.lastReading;
        if (!page || !last?.id || !Number.isInteger(Number(last.day)) ||
            page.querySelector("[data-adc-recent-reading]")) return;

        const card = document.createElement("section");
        card.className = "adc-recent-reading";
        card.dataset.adcRecentReading = "true";

        const copy = document.createElement("div");
        copy.className = "adc-recent-reading-copy";

        const kicker = document.createElement("span");
        kicker.className = "adc-recent-reading-kicker";
        kicker.textContent = "Continuidad";

        const heading = document.createElement("h3");
        heading.textContent = "Retomar la lectura";

        const description = document.createElement("p");
        description.textContent = "Continúa donde estuviste: día " + Number(last.day) +
            (last.title ? " · " + String(last.title) : "");

        const button = document.createElement("button");
        button.type = "button";
        button.dataset.adcResumeReading = "true";
        button.textContent = "Continuar lectura";

        copy.append(kicker, heading, description);
        card.append(copy, button);

        const header = page.querySelector(".saint-of-day");
        if (header?.nextSibling) page.insertBefore(card, header.nextSibling);
        else page.insertBefore(card, page.firstChild);
    }

    function refreshView() {
        const reading = routeReading();
        if (reading) {
            rememberReading(reading);
            // Las preferencias se administran desde Configuración; la novena
            // queda libre de controles que interrumpan la lectura.
            applyPreferences();
        } else {
            addSettingsPanel();
            addRecentReading();
            applyPreferences();
        }
    }

    function toggleFocus() {
        preferences.prayerMode = !preferences.prayerMode;
        persist();
        applyPreferences();
        const toolbar = document.querySelector(".adc-reader-toolbar");
        const button = toolbar?.querySelector('[data-adc-reader="focus"]');
        if (button) {
            button.textContent = preferences.prayerMode ? "Salir del modo oración" : "Modo oración";
            button.setAttribute("aria-pressed", String(preferences.prayerMode));
            button.setAttribute("aria-label", preferences.prayerMode ? "Salir del modo oración" : "Activar modo oración");
        }
        updateSettingsButtons();
    }

    function changeScale(delta) {
        preferences.scale = Math.min(1.25, Math.max(0.9, Math.round((preferences.scale + delta) * 100) / 100));
        persist();
        applyPreferences();
        updateSettingsButtons();
    }

    function updateSettingsButtons() {
        const focus = document.querySelector('[data-adc-setting="focus"]');
        if (focus) {
            focus.textContent = preferences.prayerMode ? "Activado" : "Desactivado";
            focus.setAttribute("aria-pressed", String(preferences.prayerMode));
        }
        const value = document.querySelector(".adc-reading-scale-value");
        if (value) value.textContent = Math.round(preferences.scale * 100) + "%";
        const smaller = document.querySelector('[data-adc-setting="smaller"]');
        const larger = document.querySelector('[data-adc-setting="larger"]');
        if (smaller) smaller.disabled = preferences.scale <= 0.9;
        if (larger) larger.disabled = preferences.scale >= 1.25;
    }

    document.addEventListener("click", event => {
        const readerAction = event.target.closest("[data-adc-reader]");
        if (readerAction) {
            const action = readerAction.dataset.adcReader;
            if (action === "focus") toggleFocus();
            if (action === "smaller") changeScale(-0.05);
            if (action === "larger") changeScale(0.05);
            return;
        }

        const settingAction = event.target.closest("[data-adc-setting]");
        if (settingAction) {
            const action = settingAction.dataset.adcSetting;
            if (action === "focus") toggleFocus();
            if (action === "smaller") changeScale(-0.05);
            if (action === "larger") changeScale(0.05);
            if (action === "reset") {
                preferences.scale = 1;
                preferences.prayerMode = false;
                persist();
                applyPreferences();
                refreshView();
                updateSettingsButtons();
            }
            return;
        }

        if (event.target.closest("[data-adc-resume-reading]") && preferences.lastReading) {
            const last = preferences.lastReading;
            const params = new URLSearchParams({
                ruta: "dia",
                novena: last.id,
                dia: String(last.day)
            });
            location.href = "?" + params.toString();
        }
    });

    // La continuidad se conserva por novena y día, no por píxeles de scroll.
    // Así el navegador puede gestionar el desplazamiento de forma nativa.
    function saveBeforeNavigation() {
        const reading = routeReading();
        if (reading) rememberReading(reading);
    }

    window.ADCReadingExperience = Object.freeze({
        beforeNavigate: saveBeforeNavigation
    });

    function start() {
        applyPreferences();
        refreshView();
        const view = document.getElementById("view");
        if (!view || !("MutationObserver" in window)) return;
        observer = new MutationObserver(() => refreshView());
        observer.observe(view, { childList: true, subtree: true });
        window.addEventListener("popstate", refreshView);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
        start();
    }
})();
