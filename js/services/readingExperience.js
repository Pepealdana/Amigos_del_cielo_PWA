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
        paragraphSpacing: false,
        prayerMode: false,
        lastReading: null,
        positions: {}
    };

    let preferences = readPreferences();
    let activeReadingKey = null;
    let restorePending = false;
    let lastPositionSaveAt = 0;
    let observer = null;

    function readPreferences() {
        try {
            const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
            return {
                ...DEFAULTS,
                ...stored,
                positions: stored.positions && typeof stored.positions === "object"
                    ? stored.positions
                    : {}
            };
        } catch {
            return { ...DEFAULTS, positions: {} };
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
        body.classList.toggle("adc-reading-spaced", Boolean(preferences.paragraphSpacing));
        body.classList.toggle("adc-prayer-mode", Boolean(preferences.prayerMode && routeReading()));
    }

    function routeReading() {
        const params = new URLSearchParams(location.search);
        if (params.get("ruta") !== "dia") return null;
        const id = params.get("novena");
        const day = Number(params.get("dia") || 1);
        if (!id || !Number.isInteger(day) || day < 1 || day > 99) return null;
        return { id, day, key: id + ":" + day };
    }

    function savePosition() {
        if (!activeReadingKey || !Number.isFinite(window.scrollY)) return;
        preferences.positions[activeReadingKey] = Math.max(0, Math.round(window.scrollY));
        persist();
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

    function restorePosition(reading) {
        const position = Number(preferences.positions[reading.key]);
        if (!Number.isFinite(position) || position < 1) return;
        restorePending = true;
        requestAnimationFrame(() => requestAnimationFrame(() => {
            window.scrollTo({ top: position, behavior: "auto" });
            restorePending = false;
        }));
    }

    function toolbarMarkup() {
        return `
            <section class="adc-reader-toolbar" aria-label="Herramientas de lectura">
                <div class="adc-reader-toolbar-main">
                    <span class="adc-reader-toolbar-label">Lectura</span>
                    <div class="adc-reader-toolbar-actions">
                        <button type="button" data-adc-reader="focus" aria-pressed="${preferences.prayerMode}" aria-label="${preferences.prayerMode ? "Salir del modo oración" : "Activar modo oración"}">
                            ${preferences.prayerMode ? "Salir del modo oración" : "Modo oración"}
                        </button>
                        <button type="button" data-adc-reader="smaller" aria-label="Reducir tamaño del texto" title="Reducir texto">A−</button>
                        <button type="button" data-adc-reader="larger" aria-label="Aumentar tamaño del texto" title="Aumentar texto">A+</button>
                        <button type="button" data-adc-reader="spacing" aria-pressed="${preferences.paragraphSpacing}" aria-label="Alternar espacio entre párrafos">
                            ${preferences.paragraphSpacing ? "Espaciado amplio" : "Espaciado normal"}
                        </button>
                    </div>
                </div>
                <p class="adc-reader-help" aria-live="polite">Tus preferencias y la posición de lectura se guardan en este dispositivo.</p>
            </section>
        `;
    }

    function addReaderToolbar(reading) {
        const home = document.querySelector("#view .home");
        if (!home || home.querySelector("[data-adc-reader-toolbar]")) return;
        const wrapper = document.createElement("div");
        wrapper.dataset.adcReaderToolbar = "true";
        wrapper.innerHTML = toolbarMarkup();
        home.insertBefore(wrapper, home.firstChild);
        activeReadingKey = reading.key;
        rememberReading(reading);
        applyPreferences();
        restorePosition(reading);
    }

    function addSettingsPanel() {
        const view = document.getElementById("view");
        const shell = view?.querySelector(".page-shell");
        const heading = shell?.querySelector(".page-title");
        if (!shell || heading?.textContent?.trim() !== "Configuración" ||
            shell.querySelector("[data-adc-reading-settings]")) return;

        const panel = document.createElement("section");
        panel.className = "simple-panel adc-reading-settings";
        panel.dataset.adcReadingSettings = "true";
        panel.innerHTML = `
            <h3>Lectura y oración</h3>
            <p>Configura una experiencia de lectura más cómoda y tranquila.</p>
            <div class="adc-settings-row">
                <div><strong>Modo oración</strong><small>Reduce las distracciones mientras lees una novena.</small></div>
                <button type="button" data-adc-setting="focus" aria-pressed="${preferences.prayerMode}">${preferences.prayerMode ? "Activado" : "Desactivado"}</button>
            </div>
            <div class="adc-settings-row">
                <div><strong>Espaciado de lectura</strong><small>Amplía la separación entre párrafos.</small></div>
                <button type="button" data-adc-setting="spacing" aria-pressed="${preferences.paragraphSpacing}">${preferences.paragraphSpacing ? "Amplio" : "Normal"}</button>
            </div>
            <button type="button" class="adc-reading-reset" data-adc-setting="reset">Restablecer preferencias de lectura</button>
        `;
        const textPanel = shell.querySelector(".text-size-panel");
        if (textPanel?.nextSibling) shell.insertBefore(panel, textPanel.nextSibling);
        else shell.appendChild(panel);
    }

    function addRecentReading() {
        const view = document.getElementById("view");
        const page = view?.querySelector(".camino-page");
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

        const header = page.querySelector(".page-header, .camino-hero");
        if (header?.nextSibling) page.insertBefore(card, header.nextSibling);
        else page.insertBefore(card, page.firstChild);
    }

    function refreshView() {
        const reading = routeReading();
        if (reading) {
            if (activeReadingKey && activeReadingKey !== reading.key) savePosition();
            addReaderToolbar(reading);
        } else {
            if (activeReadingKey) savePosition();
            activeReadingKey = null;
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

    function toggleSpacing() {
        preferences.paragraphSpacing = !preferences.paragraphSpacing;
        persist();
        applyPreferences();
        const readerButton = document.querySelector('[data-adc-reader="spacing"]');
        if (readerButton) {
            readerButton.textContent = preferences.paragraphSpacing ? "Espaciado amplio" : "Espaciado normal";
            readerButton.setAttribute("aria-pressed", String(preferences.paragraphSpacing));
        }
        updateSettingsButtons();
    }

    function changeScale(delta) {
        preferences.scale = Math.min(1.25, Math.max(0.9, Math.round((preferences.scale + delta) * 100) / 100));
        persist();
        applyPreferences();
        const help = document.querySelector(".adc-reader-help");
        if (help) help.textContent = "Tamaño de lectura: " + Math.round(preferences.scale * 100) + "% · Se guarda en este dispositivo.";
    }

    function updateSettingsButtons() {
        const focus = document.querySelector('[data-adc-setting="focus"]');
        const spacing = document.querySelector('[data-adc-setting="spacing"]');
        if (focus) {
            focus.textContent = preferences.prayerMode ? "Activado" : "Desactivado";
            focus.setAttribute("aria-pressed", String(preferences.prayerMode));
        }
        if (spacing) {
            spacing.textContent = preferences.paragraphSpacing ? "Amplio" : "Normal";
            spacing.setAttribute("aria-pressed", String(preferences.paragraphSpacing));
        }
    }

    document.addEventListener("click", event => {
        const readerAction = event.target.closest("[data-adc-reader]");
        if (readerAction) {
            const action = readerAction.dataset.adcReader;
            if (action === "focus") toggleFocus();
            if (action === "spacing") toggleSpacing();
            if (action === "smaller") changeScale(-0.05);
            if (action === "larger") changeScale(0.05);
            return;
        }

        const settingAction = event.target.closest("[data-adc-setting]");
        if (settingAction) {
            const action = settingAction.dataset.adcSetting;
            if (action === "focus") toggleFocus();
            if (action === "spacing") toggleSpacing();
            if (action === "reset") {
                preferences.scale = 1;
                preferences.paragraphSpacing = false;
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

    window.addEventListener("scroll", () => {
        if (!activeReadingKey || restorePending) return;
        const now = Date.now();
        if (now - lastPositionSaveAt < 250) return;
        lastPositionSaveAt = now;
        savePosition();
    }, { passive: true });

    window.addEventListener("pagehide", savePosition);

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
