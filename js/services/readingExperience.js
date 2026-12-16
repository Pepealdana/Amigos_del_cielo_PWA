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
        positions: {}
    };

    let preferences = readPreferences();
    let activeReadingKey = null;
    let restorePending = false;
    let restoreSequence = 0;
    let restoreTimer = null;
    let lastPositionSaveAt = 0;
    let lastKnownScrollY = 0;
    let restoreObserver = null;
    let observer = null;

    function readPreferences() {
        try {
            const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
            const scale = Number(stored.scale);
            const rawPositions = stored.positions && typeof stored.positions === "object"
                ? stored.positions
                : {};
            const positions = {};

            Object.entries(rawPositions).forEach(([key, value]) => {
                const position = Number(value);
                if (key.length <= 180 && Number.isFinite(position) && position >= 0 && position <= 10000000) {
                    positions[key] = Math.round(position);
                }
            });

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
                positions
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
        body.classList.toggle("adc-prayer-mode", Boolean(preferences.prayerMode && routeReading()));
    }

    function routeReading() {
        const params = new URLSearchParams(location.search);
        if (params.get("ruta") !== "dia") return null;
        const id = params.get("novena");
        const day = Number(params.get("dia") || 1);
        if (!id || !Number.isInteger(day) || day < 1 || day > 9) return null;
        return { id, day, key: id + ":" + day };
    }

    function savePosition(options = {}) {
        if (!activeReadingKey) return;

        // Durante pagehide/beforeunload algunos navegadores reajustan scrollY
        // mientras desmontan el documento. En esos eventos se conserva la última
        // posición observada por el listener de scroll, no ese valor transitorio.
        const currentPosition = Number(window.scrollY);
        const useLastKnown = options.useLastKnown === true;
        const position = Math.max(0, Math.round(
            useLastKnown && Number.isFinite(lastKnownScrollY)
                ? lastKnownScrollY
                : Number.isFinite(currentPosition) ? currentPosition : lastKnownScrollY
        ));
        lastKnownScrollY = position;
        preferences.positions[activeReadingKey] = position;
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
        const restoreId = ++restoreSequence;
        if (restoreTimer !== null) window.clearTimeout(restoreTimer);
        restoreTimer = null;
        const position = Number(preferences.positions[reading.key]);
        if (!Number.isFinite(position) || position < 1) return;

        restorePending = true;
        let attempts = 0;
        let stableFrames = 0;
        let finished = false;
        const startedAt = Date.now();
        const maxWaitMs = 7000;
        const requiredStableFrames = 5;
        const previousRootBehavior = document.documentElement.style.scrollBehavior;
        const previousBodyBehavior = document.body?.style.scrollBehavior || "";

        // La restauración puede competir con el render asíncrono de la novena.
        // Mantenerla activa hasta comprobar que scrollY llegó al destino evita
        // declarar éxito solo porque el documento ya tenga altura suficiente.
        document.documentElement.style.scrollBehavior = "auto";
        if (document.body) document.body.style.scrollBehavior = "auto";

        const getMaximum = () => {
            const scrollingElement = document.scrollingElement || document.documentElement;
            const height = Math.max(
                scrollingElement.scrollHeight || 0,
                document.documentElement.scrollHeight || 0,
                document.body?.scrollHeight || 0
            );
            const viewport = scrollingElement.clientHeight || window.innerHeight || 0;
            return Math.max(0, height - viewport);
        };

        const applyScrollPosition = (destination) => {
            const scrollingElement = document.scrollingElement || document.documentElement;
            // Escribir sobre el elemento de desplazamiento real evita diferencias
            // entre Chromium de escritorio y Chromium Android al restaurar tras
            // una navegación completa.
            scrollingElement.scrollTop = destination;
            window.scrollTo({ top: destination, left: 0, behavior: "instant" });
        };

        const finish = (destination) => {
            if (finished || restoreId !== restoreSequence) return;
            finished = true;
            restoreTimer = null;
            restoreObserver?.disconnect();
            restoreObserver = null;
            document.documentElement.style.scrollBehavior = previousRootBehavior;
            if (document.body) document.body.style.scrollBehavior = previousBodyBehavior;
            lastKnownScrollY = destination;
            restorePending = false;
        };

        const attemptRestore = () => {
            if (finished || restoreId !== restoreSequence) return;
            attempts += 1;

            const maximum = Math.max(0, getMaximum());
            const canReachSavedPosition = maximum >= position;
            const destination = canReachSavedPosition ? position : maximum;

            // Reaplicar mientras el contenido termina de montarse: otros cambios
            // de layout pueden desplazar la página después del primer scrollTo.
            applyScrollPosition(destination);

            requestAnimationFrame(() => {
                if (finished || restoreId !== restoreSequence) return;

                const reached = canReachSavedPosition &&
                    Math.abs(window.scrollY - position) <= 2;

                stableFrames = reached ? stableFrames + 1 : 0;

                if (stableFrames >= requiredStableFrames) {
                    finish(position);
                    return;
                }

                if (Date.now() - startedAt >= maxWaitMs) {
                    // Si el contenido nunca alcanza la altura guardada, al menos
                    // dejar la lectura en el punto máximo disponible.
                    const finalMaximum = Math.max(0, getMaximum());
                    const finalDestination = Math.min(position, finalMaximum);
                    applyScrollPosition(finalDestination);
                    finish(finalDestination);
                    return;
                }

                restoreTimer = window.setTimeout(attemptRestore, 80);
            });
        };

        restoreObserver?.disconnect();
        restoreObserver = null;

        attemptRestore();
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

    function addReaderToolbar(reading) {
        const home = document.querySelector("#view .home");
        if (!home) return;

        // La clave debe actualizarse aunque el toolbar ya exista en la vista.
        activeReadingKey = reading.key;
        if (home.querySelector("[data-adc-reader-toolbar]")) return;
        lastKnownScrollY = Math.max(0, Math.round(window.scrollY));

        const wrapper = document.createElement("div");
        wrapper.dataset.adcReaderToolbar = "true";

        const toolbar = document.createElement("section");
        toolbar.className = "adc-reader-toolbar";
        toolbar.setAttribute("aria-label", "Herramientas de lectura");

        const main = document.createElement("div");
        main.className = "adc-reader-toolbar-main";

        const label = document.createElement("span");
        label.className = "adc-reader-toolbar-label";
        label.textContent = "Lectura";

        const actions = document.createElement("div");
        actions.className = "adc-reader-toolbar-actions";
        actions.append(
            createReaderButton(
                "focus",
                preferences.prayerMode ? "Salir del modo oración" : "Modo oración",
                preferences.prayerMode ? "Salir del modo oración" : "Activar modo oración",
                preferences.prayerMode
            ),
            createReaderButton("smaller", "A−", "Reducir tamaño del texto"),
            createReaderButton("larger", "A+", "Aumentar tamaño del texto")
        );

        main.append(label, actions);

        const help = document.createElement("p");
        help.className = "adc-reader-help";
        help.setAttribute("aria-live", "polite");
        help.textContent = "Tus preferencias y la posición de lectura se guardan en este dispositivo.";

        toolbar.append(main, help);
        wrapper.appendChild(toolbar);
        home.insertBefore(wrapper, home.firstChild);

        rememberReading(reading);
        applyPreferences();
        restorePosition(reading);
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

        const focusRow = createSettingsRow(
            "Modo oración",
            "Reduce las distracciones mientras lees una novena.",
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

        panel.append(focusRow, reset);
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

    function changeScale(delta) {
        preferences.scale = Math.min(1.25, Math.max(0.9, Math.round((preferences.scale + delta) * 100) / 100));
        persist();
        applyPreferences();
        const help = document.querySelector(".adc-reader-help");
        if (help) help.textContent = "Tamaño de lectura: " + Math.round(preferences.scale * 100) + "% · Se guarda en este dispositivo.";
    }

    function updateSettingsButtons() {
        const focus = document.querySelector('[data-adc-setting="focus"]');
        if (focus) {
            focus.textContent = preferences.prayerMode ? "Activado" : "Desactivado";
            focus.setAttribute("aria-pressed", String(preferences.prayerMode));
        }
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

    window.addEventListener("scroll", () => {
        if (!activeReadingKey || restorePending) return;

        // Registrar cada posición observada evita perder el último desplazamiento
        // si pagehide ocurre antes del siguiente guardado limitado por tiempo.
        lastKnownScrollY = Math.max(0, Math.round(window.scrollY));

        const now = Date.now();
        if (now - lastPositionSaveAt < 250) return;
        lastPositionSaveAt = now;
        savePosition();
    }, { passive: true });

    window.addEventListener("pagehide", () => savePosition({ useLastKnown: true }));
    window.addEventListener("beforeunload", () => savePosition({ useLastKnown: true }));
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") savePosition({ useLastKnown: true });
    });

    // Punto de integración explícito con el router. Se consulta la URL vigente
    // justo antes de cambiar de vista, en vez de depender de que una función del
    // router haya sido envuelta en window (patrón sensible al orden de carga).
    function saveBeforeNavigation() {
        // La vista de lectura ya estableció la clave al insertar su barra.
        // Priorizarla evita depender de que la URL siga reflejando la ruta
        // durante todas las variantes de navegación SPA.
        const reading = routeReading();
        const readingKey = activeReadingKey || reading?.key;
        if (!readingKey) return;

        activeReadingKey = readingKey;
        const currentPosition = Number(window.scrollY);
        if (Number.isFinite(currentPosition)) {
            lastKnownScrollY = Math.max(0, Math.round(currentPosition));
        }
        savePosition();
        activeReadingKey = null;
    }

    window.ADCReadingExperience = Object.freeze({
        beforeNavigate: saveBeforeNavigation,
        restoreCurrentPosition: () => {
            // Esperar a que el navegador complete el ciclo de renderizado de la
            // ruta inicial. La vista puede insertarse durante una tarea asíncrona
            // y todavía recibir ajustes de altura en el mismo ciclo de carga.
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    window.setTimeout(() => {
                        const reading = routeReading();
                        if (reading) restorePosition(reading);
                    }, 120);
                });
            });
        }
    });

    function start() {
        // Esta PWA restaura sus propias posiciones de lectura. Si el navegador
        // conserva además su restauración automática al recargar, puede aplicar
        // scrollY = 0 después de nuestro scrollTo() y borrar visualmente el avance.
        // En modo manual, la única fuente de verdad es adc-reading-experience.
        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }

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
