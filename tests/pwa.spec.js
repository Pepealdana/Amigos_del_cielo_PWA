const { test, expect } = require("@playwright/test");

async function esperarServiceWorker(page) {
    await expect
        .poll(
            () =>
                page.evaluate(
                    () =>
                        Boolean(
                            navigator.serviceWorker?.controller
                        )
                ),
            { timeout: 10_000 }
        )
        .toBe(true);
}

async function expectControlOutsideBottomNav(locator) {
    await locator.evaluate(element => element.scrollIntoView({ block: "center", inline: "nearest" }));
    await expect.poll(() => locator.evaluate(button => {
        const nav = document.querySelector(".bottom-nav");
        if (!nav) return true;
        const controlRect = button.getBoundingClientRect();
        const navRect = nav.getBoundingClientRect();
        const overlaps = controlRect.right > navRect.left &&
            controlRect.left < navRect.right &&
            controlRect.bottom > navRect.top &&
            controlRect.top < navRect.bottom;
        return !overlaps;
    })).toBe(true);
}

test.describe("Amigos del Cielo — navegación PWA", () => {

    test("Acerca muestra versión, compilación, conexión y estado del Service Worker", async ({ page }) => {
        await page.goto("/");
        await esperarServiceWorker(page);
        await page.evaluate(() => mostrarAcerca());

        await expect(page.locator("#pwa-app-version")).toHaveText("1.9.6");
        await expect(page.locator("#pwa-build-date")).toHaveText("2026-12-29");
        await expect(page.locator("#pwa-connection-status")).toHaveText("Con conexión");
        await expect(page.locator("#pwa-worker-status")).toContainText("Activo");
        await expect(page.locator("#pwa-check-updates")).toBeVisible();
    });

    test("la comprobación manual registra la fecha y comunica que no hay una versión nueva", async ({ page }) => {
        await page.goto("/");
        await esperarServiceWorker(page);
        await page.evaluate(() => {
            mostrarAcerca();
            registroServiceWorkerActual = {
                waiting: null,
                installing: null,
                async update() {}
            };
        });

        await page.locator("#pwa-check-updates").click();
        await expect(page.locator("#pwa-update-status")).toHaveText("Estás utilizando la versión más reciente.");
        await expect(page.locator("#pwa-last-check")).not.toHaveText("Todavía no se ha comprobado");
    });

    test("la comprobación manual informa cuando el dispositivo está sin conexión", async ({ page, context }) => {
        await page.goto("/");
        await esperarServiceWorker(page);
        await page.evaluate(() => {
            mostrarAcerca();
            registroServiceWorkerActual = {
                waiting: null,
                installing: null,
                async update() {}
            };
        });
        await context.setOffline(true);
        await page.locator("#pwa-check-updates").click();
        await expect(page.locator("#pwa-connection-status")).toHaveText("Sin conexión");
        await expect(page.locator("#pwa-update-status")).toContainText("No hay conexión");
    });


    test("publica los renderizadores de novena con URLs versionadas y coherentes en el App Shell", async ({ page }) => {
        await page.goto("/");

        const scripts = await page.locator("script[src]").evaluateAll(elements =>
            elements.map(element => new URL(element.src).pathname + new URL(element.src).search)
        );
        const styles = await page.locator('link[rel="stylesheet"][href]').evaluateAll(elements =>
            elements.map(element => new URL(element.href).pathname + new URL(element.href).search)
        );
        const serviceWorker = await page.evaluate(async () =>
            fetch("./service-worker.js").then(response => response.text())
        );

        for (const asset of [
            "js/render/novena/componentes.js?v=447",
            "js/render/novena/portada.js?v=447",
            "js/render/novena/dia.js?v=394",
            "js/render/novena/historia.js?v=446"
        ]) {
            expect(scripts.some(script => script.endsWith("/" + asset))).toBe(true);
            expect(serviceWorker).toContain('"./' + asset + '"');
        }
        const calendarAdapter = "js/utils/calendarEvents.js";
        expect(scripts.some(script => script.endsWith("/" + calendarAdapter))).toBe(true);
        expect(serviceWorker).toContain('"./' + calendarAdapter + '"');

        const editorialStylesheet = "css/30-patronazgos-virtudes.css?v=5";
        expect(styles.some(style => style.endsWith("/" + editorialStylesheet))).toBe(true);
        expect(serviceWorker).toContain('"./' + editorialStylesheet + '"');

        const navigationStylesheet = "css/32-navegacion-inferior-editorial.css?v=1";
        expect(styles.some(style => style.endsWith("/" + navigationStylesheet))).toBe(true);
        expect(serviceWorker).toContain('"./' + navigationStylesheet + '"');
        const statusStylesheet = "css/39-pwa-status.css?v=3";
        expect(styles.some(style => style.endsWith("/" + statusStylesheet))).toBe(true);
        expect(serviceWorker).toContain('"./' + statusStylesheet + '"');
        const readingStylesheet = "css/09-experiencia-oracion.css?v=8";
        expect(styles.some(style => style.endsWith("/" + readingStylesheet))).toBe(true);
        expect(serviceWorker).toContain('"./' + readingStylesheet + '"');
        const libraryStylesheet = "css/33-biblioteca-identidad-editorial.css?v=1";
        expect(styles.some(style => style.endsWith("/" + libraryStylesheet))).toBe(true);
        expect(serviceWorker).toContain('"./' + libraryStylesheet + '"');
        expect(serviceWorker).toContain("./css/36-inspiracion-pulido-final.css?v=2");
        expect(serviceWorker).toContain("./css/37-accesibilidad-wcag.css?v=14");
        expect(serviceWorker).toContain("./css/40-recordatorios.css?v=1");
        expect(serviceWorker).toContain("./js/services/reminderService.js?v=1");
        expect(serviceWorker).toContain('const CACHE_NAME = "amigos-del-cielo-v509";');
        expect(serviceWorker).toContain('const CACHE_PREFIX = "amigos-del-cielo-";');
        expect(serviceWorker).toContain(".filter(");
        expect(serviceWorker).toContain("key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME");
    });


    test("carga el tema guardado desde un archivo externo antes de las hojas de estilo", async ({ page }) => {
        await page.goto("/");

        await expect(page.locator('script[src="js/services/themePreload.js"]')).toHaveCount(1);
        await expect(page.locator("script:not([src])")).toHaveCount(0);
        const serviceWorker = await page.evaluate(() => fetch("./service-worker.js").then(response => response.text()));
        expect(serviceWorker).toContain('"./js/services/themePreload.js"');

        const order = await page.evaluate(() => {
            const preload = document.querySelector('script[src="js/services/themePreload.js"]');
            const stylesheet = document.querySelector('link[rel="stylesheet"]');
            return {
                preloadBeforeStyles: Boolean(preload && stylesheet &&
                    (preload.compareDocumentPosition(stylesheet) & Node.DOCUMENT_POSITION_FOLLOWING)),
                loaded: Boolean(preload && preload instanceof HTMLScriptElement)
            };
        });

        expect(order.loaded).toBe(true);
        expect(order.preloadBeforeStyles).toBe(true);

        await page.addInitScript(() => {
            localStorage.setItem("adc-settings", JSON.stringify({ tema: "oscuro" }));
        });
        await page.reload();
        await expect(page.locator("html")).toHaveAttribute("data-theme", "oscuro");
    });

    test("registra controllerchange desde la primera visita sin recargar por la activación inicial", async ({ page }) => {
        await page.addInitScript(() => {
            const loads = Number(sessionStorage.getItem("adc-document-loads") || "0") + 1;
            sessionStorage.setItem("adc-document-loads", String(loads));

            const addEventListenerOriginal = EventTarget.prototype.addEventListener;
            EventTarget.prototype.addEventListener = function (type, listener, options) {
                if (
                    this === navigator.serviceWorker &&
                    type === "controllerchange"
                ) {
                    window.__adcControllerChangeRegistration = {
                        registered: true,
                        startedWithoutController: navigator.serviceWorker.controller === null
                    };

                    const listenerObserved = function (event) {
                        window.__adcControllerChangeEventCount =
                            (window.__adcControllerChangeEventCount || 0) + 1;
                        return listener.call(this, event);
                    };
                    return addEventListenerOriginal.call(this, type, listenerObserved, options);
                }
                return addEventListenerOriginal.call(this, type, listener, options);
            };
        });

        await page.goto("/");
        await expect.poll(() => page.evaluate(
            () => window.__adcControllerChangeRegistration?.registered === true
        )).toBe(true);

        const registration = await page.evaluate(
            () => window.__adcControllerChangeRegistration
        );
        expect(registration).toEqual({
            registered: true,
            startedWithoutController: true
        });

        // La primera activación debe reclamar la página, pero no forzar una recarga.
        await expect.poll(() => page.evaluate(
            () => window.__adcControllerChangeEventCount || 0
        )).toBeGreaterThan(0);
        await expect.poll(() => page.evaluate(
            () => Number(sessionStorage.getItem("adc-document-loads") || "0")
        )).toBe(1);
    });

    test("las actualizaciones PWA esperan a que la persona salga de una lectura u oración", async ({ page }) => {
        await page.goto("/");
        const estado = await page.evaluate(() => {
            const comprobar = ruta => {
                window.router.rutaActual = ruta;
                return window.puedeAplicarActualizacionPWA();
            };
            const inicio = comprobar("inicio");
            const dia = comprobar("dia");
            const portada = comprobar("portada");
            const rosario = comprobar("rosario");
            const biblioteca = comprobar("biblioteca");
            document.body.classList.add("menu-open");
            const menuAbierto = window.puedeAplicarActualizacionPWA();
            document.body.classList.remove("menu-open");
            return { inicio, dia, portada, rosario, biblioteca, menuAbierto };
        });
        expect(estado).toEqual({
            inicio: true,
            dia: false,
            portada: false,
            rosario: false,
            biblioteca: true,
            menuAbierto: false
        });
    });

    test("una pestaña en lectura aplaza la recarga si otra pestaña activa el Service Worker", async ({ page }) => {
        await page.addInitScript(() => {
            const registrarCarga = () => {
                const cargas = Number(sessionStorage.getItem("adc-controllerchange-loads") || "0") + 1;
                sessionStorage.setItem("adc-controllerchange-loads", String(cargas));
            };
            registrarCarga();
        });

        await page.goto("/");
        await esperarServiceWorker(page);

        // Simula que otra pestaña activó una nueva versión mientras esta lee.
        await page.evaluate(() => {
            window.router.rutaActual = "dia";
            navigator.serviceWorker.dispatchEvent(new Event("controllerchange"));
        });

        await expect.poll(() => page.evaluate(
            () => Number(sessionStorage.getItem("adc-controllerchange-loads") || "0")
        )).toBe(1);

        // Al salir de la lectura, el cambio de controlador pendiente debe aplicarse.
        const recarga = page.waitForNavigation({ waitUntil: "load" });
        await page.evaluate(() => {
            window.router.rutaActual = "inicio";
            window.recargarTrasCambioControladorSiEsSeguroPWA();
        });
        await recarga;

        await expect.poll(() => page.evaluate(
            () => Number(sessionStorage.getItem("adc-controllerchange-loads") || "0")
        )).toBe(2);
    });

    test("una actualización pendiente se aplica al cerrar un modal", async ({ page }) => {
        await page.goto("/");
        await esperarServiceWorker(page);

        await page.evaluate(() => {
            const modal = document.createElement("div");
            modal.id = "adc-test-modal";
            modal.setAttribute("role", "dialog");
            document.body.appendChild(modal);
            navigator.serviceWorker.dispatchEvent(new Event("controllerchange"));
        });

        const recarga = page.waitForNavigation({ waitUntil: "load" });
        await page.evaluate(() => document.getElementById("adc-test-modal").remove());
        await recarga;

        await expect(page.locator("body")).toBeVisible();
    });

    test("una actualización pendiente se aplica al perder el foco de un campo", async ({ page }) => {
        await page.goto("/");
        await esperarServiceWorker(page);

        await page.evaluate(() => {
            const campo = document.createElement("input");
            campo.id = "adc-test-input";
            document.body.appendChild(campo);
            campo.focus();
            navigator.serviceWorker.dispatchEvent(new Event("controllerchange"));
        });

        const recarga = page.waitForNavigation({ waitUntil: "load" });
        await page.locator("#adc-test-input").evaluate(element => element.blur());
        await recarga;

        await expect(page.locator("body")).toBeVisible();
    });

    test("un fallo al solicitar SKIP_WAITING permite reintentar la actualización", async ({ page }) => {
        await page.goto("/");
        const resultado = await page.evaluate(() => {
            const descriptor = Object.getOwnPropertyDescriptor(navigator.serviceWorker, "controller");
            Object.defineProperty(navigator.serviceWorker, "controller", {
                configurable: true,
                value: {}
            });

            registroServiceWorkerActual = {
                waiting: {
                    postMessage() {
                        throw new Error("trabajador dejó de aceptar mensajes");
                    }
                }
            };
            const primerIntento = activarActualizacionPendientePWA();

            let mensajesEnReintento = 0;
            registroServiceWorkerActual.waiting = {
                postMessage() {
                    mensajesEnReintento += 1;
                }
            };
            const segundoIntento = activarActualizacionPendientePWA();

            registroServiceWorkerActual = null;
            if (descriptor) {
                Object.defineProperty(navigator.serviceWorker, "controller", descriptor);
            } else {
                delete navigator.serviceWorker.controller;
            }
            return { primerIntento, segundoIntento, mensajesEnReintento };
        });

        expect(resultado).toEqual({
            primerIntento: false,
            segundoIntento: true,
            mensajesEnReintento: 1
        });
    });

    test("un Service Worker descartado libera el bloqueo y permite una nueva activación", async ({ page }) => {
        await page.goto("/");
        const resultado = await page.evaluate(() => {
            const descriptor = Object.getOwnPropertyDescriptor(navigator.serviceWorker, "controller");
            Object.defineProperty(navigator.serviceWorker, "controller", {
                configurable: true,
                value: {}
            });

            let listenerStatechange;
            const trabajadorDescartado = {
                state: "installing",
                addEventListener(tipo, listener) {
                    if (tipo === "statechange") listenerStatechange = listener;
                }
            };
            const registro = {
                installing: trabajadorDescartado,
                waiting: null,
                addEventListener(tipo, listener) {
                    if (tipo === "updatefound") this.listenerUpdatefound = listener;
                }
            };

            recargaPorActualizacionPendiente = true;
            observarNuevaVersionPWA(registro);
            registro.listenerUpdatefound();
            trabajadorDescartado.state = "redundant";
            listenerStatechange();

            let mensajes = 0;
            registro.waiting = {
                postMessage() {
                    mensajes += 1;
                }
            };
            registroServiceWorkerActual = registro;
            const reintento = activarActualizacionPendientePWA();

            registroServiceWorkerActual = null;
            recargaPorActualizacionPendiente = false;
            if (descriptor) {
                Object.defineProperty(navigator.serviceWorker, "controller", descriptor);
            } else {
                delete navigator.serviceWorker.controller;
            }

            return { reintento, mensajes };
        });

        expect(resultado).toEqual({ reintento: true, mensajes: 1 });
    });

    test("el Service Worker nuevo no se activa por la fuerza durante su instalación", async ({ page }) => {
        await page.goto("/");
        const [serviceWorker, app] = await Promise.all([
            page.evaluate(() => fetch("./service-worker.js").then(response => response.text())),
            page.evaluate(() => fetch("./js/app.js").then(response => response.text()))
        ]);
        expect(serviceWorker).toContain('const CACHE_NAME = "amigos-del-cielo-v509";');
        expect(serviceWorker).not.toContain('.then(() => self.skipWaiting())');
        expect(app).toContain('document.addEventListener("visibilitychange"');
        expect(app).toContain('window.addEventListener("pageshow"');
        expect(app).toContain("INTERVALO_COMPROBACION_PWA");
        expect(app).toContain("new MutationObserver");
        expect(app).toContain("registroServiceWorkerActual?.waiting");
    });

    test("el header sincroniza el scroll restaurado sin animar la carga inicial", async ({ page }) => {
        await page.goto("/");
        const header = page.locator(".header");
        await expect(header).toHaveClass(/adc-header-ready/);
        await expect(header).not.toHaveClass(/is-hidden/);

        const transitionStates = await header.evaluate(element => {
            const readyDuration = getComputedStyle(element).transitionDuration;
            element.classList.remove("adc-header-ready");
            const initialDuration = getComputedStyle(element).transitionDuration;
            element.classList.add("adc-header-ready");
            return { initialDuration, readyDuration };
        });
        expect(transitionStates.initialDuration.split(",").every(value => parseFloat(value) === 0)).toBe(true);
        expect(transitionStates.readyDuration).not.toBe("0s");

        await page.reload({ waitUntil: "domcontentloaded" });
        await expect(header).toHaveClass(/adc-header-ready/);
        await expect(header).not.toHaveClass(/is-hidden/);
    });

    test("mantiene URL interna y permite atrás/adelante", async ({ page }) => {
        await page.goto("/?ruta=biblioteca");

        await expect(
            page.getByRole("heading", { name: "Biblioteca" })
        ).toBeVisible();

        await page.locator('[data-route="santos"]').first().click();

        await expect(page).toHaveURL(
            /[?&]ruta=santos(?:&|$)/
        );

        await expect(
            page.getByRole("heading", { name: "Santos" })
        ).toBeVisible();

        await page.goBack();

        await expect(page).toHaveURL(
            /[?&]ruta=biblioteca(?:&|$)/
        );

        await expect(
            page.getByRole("heading", { name: "Biblioteca" })
        ).toBeVisible();

        await page.goForward();

        await expect(page).toHaveURL(
            /[?&]ruta=santos(?:&|$)/
        );

        await expect(
            page.getByRole("heading", { name: "Santos" })
        ).toBeVisible();
    });

    test("abre una novena mediante deep link", async ({ page }) => {
        await page.goto(
            "/?ruta=dia&novena=san-jose&dia=2"
        );

        await expect(
            page.getByRole("heading", { name: "Llamado a una misión" })
        ).toBeVisible();

        await expect(
            page.locator("#app")
        ).toBeVisible();
    });

    test("encuentra los seis nuevos contenidos en los catálogos publicados", async ({ page }) => {
        await page.goto("/");

        const names = [
            "San Alfonso María de Ligorio",
            "San Jerónimo",
            "San John Henry Newman",
            "San Juan María Vianney",
            "San Nicolás de Tolentino",
            "Beato Fulton J. Sheen"
        ];

        for (const name of names) {
            await page.locator("#home-search").fill(name);
            await expect(page.locator("#home-search-results")).toContainText(name);
        }
    });


    test("un día abierto por enlace directo establece el inicio al marcarlo como rezado", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=6");

        // Abrir un día no debe iniciar la novena ni marcarlo como rezado.
        const progresoAntes = await page.evaluate(() =>
            JSON.parse(localStorage.getItem("adc-progress") || "{}")
        );
        expect(progresoAntes["san-jose"]).toBeUndefined();

        await page.getByRole("button", { name: "Marcar día como rezado" }).click();

        const progresoDespues = await page.evaluate(() =>
            JSON.parse(localStorage.getItem("adc-progress") || "{}")
        );
        expect(progresoDespues["san-jose"].iniciada).toBe(true);
        expect(progresoDespues["san-jose"].diaInicio).toBe(6);
        expect(progresoDespues["san-jose"].diasVisitados).toEqual([6]);
        await page.locator(".bottom-nav [data-route=\"inicio\"]").click();

        const tarjeta = page.locator(".continue-card").filter({
            hasText: "San José"
        });

        await expect(tarjeta).toContainText("Siguiente: día 7 de 9");
        await expect(
            tarjeta.getByRole("button", { name: "Continuar" })
        ).toBeVisible();
    });

    test("las novenas de agenda muestran imagen e invitan a rezar, nunca a continuar", async ({ page }) => {
        await page.goto("/");
        const agenda = page.locator("#upcoming-novenas-title").locator("..");
        await expect(agenda).toBeVisible();
        const items = agenda.locator(".calendar-agenda-item");
        const count = await items.count();
        for (let i = 0; i < count; i++) {
            const item = items.nth(i);
            await expect(item.locator(".calendar-agenda-image")).toBeVisible();
            await expect(item.getByRole("button", { name: "Rezar", exact: true })).toBeVisible();
            await expect(item.getByRole("button", { name: "Continuar" })).toHaveCount(0);
        }
        await expect(page.locator("#continue-title")).toHaveCount(0);
    });

    test("las tarjetas de Continuar se distribuyen sin superponer texto y botones en móvil", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.addInitScript(() => {
            localStorage.setItem("adc-progress", JSON.stringify({
                "san-jose": {
                    dia: 3, diaInicio: 1, diasVisitados: [1, 2],
                    iniciada: true, completada: false, pausada: false,
                    fechaInicio: "2026-12-01T12:00:00.000Z",
                    fecha: "2026-12-03T12:00:00.000Z",
                    historialCompletaciones: []
                }
            }));
        });
        await page.goto("/");
        const card = page.locator(".continue-card").filter({ hasText: "San José" });
        await expect(card).toBeVisible();
        const layout = await card.evaluate(element => {
            const content = element.querySelector(".continue-content").getBoundingClientRect();
            const actions = element.querySelector(".progress-card-actions").getBoundingClientRect();
            const title = element.querySelector("h3");
            return {
                contentBottom: content.bottom,
                actionsTop: actions.top,
                titleFits: title.scrollWidth <= title.clientWidth + 1,
                cardWidth: element.getBoundingClientRect().width
            };
        });
        expect(layout.actionsTop).toBeGreaterThanOrEqual(layout.contentBottom - 1);
        expect(layout.titleFits).toBe(true);
        expect(layout.cardWidth).toBeLessThanOrEqual(390);
        await expect(card.getByRole("button", { name: "Continuar" })).toBeVisible();
        await expect(card.getByRole("button", { name: "Pausar" })).toBeVisible();
    });

    test("la búsqueda de Biblioteca encuentra palabras clave y meses sin perder categorías", async ({ page }) => {
        await page.goto("/?ruta=todos");
        await page.locator("#catalog-search-input").fill("reina paz");
        await page.locator("#catalog-search-form button[type=submit]").click();
        const results = page.locator(".catalog-card");
        await expect(results.filter({ hasText: "Nuestra Señora Reina de la Paz" })).toHaveCount(1);
        await expect(results.first()).toBeVisible();

        await page.locator("#catalog-search-input").fill("esperanza");
        await page.locator("#catalog-search-form button[type=submit]").click();
        await expect(results.filter({ hasText: "Nuestra Señora Reina de la Paz" })).toHaveCount(1);

        await page.locator("#catalog-search-input").fill("noviembre");
        await page.locator("#catalog-search-form button[type=submit]").click();
        await expect.poll(async () => {
            const meses = await results.evaluateAll(cards =>
                cards.map(card => card.dataset.searchMonth)
            );
            return meses.length > 0 && meses.every(mes => mes === "noviembre");
        }).toBe(true);

        await page.locator('.catalog-section-nav [data-route="santos"]').click();
        await expect(page.locator("#catalog-search-input")).toHaveValue("noviembre");
        await expect(page.locator(".catalog-section-chip.active")).toContainText("Santos");
    });

    test("Biblioteca presenta un mosaico fotográfico adaptable y conserva el acceso a las fichas", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/?ruta=santos");
        const grid = page.locator(".catalog-grid");
        await expect(grid).toBeVisible();
        const layout = await grid.evaluate(element => ({
            display: getComputedStyle(element).display,
            columns: getComputedStyle(element).gridTemplateColumns.split(" ").length,
            cards: [...element.querySelectorAll(".catalog-card")].slice(0, 4).map(card => {
                const image = card.querySelector(".catalog-card-image");
                return {
                    imageVisible: Boolean(image && image.getAttribute("src")),
                    imageWidth: image?.getBoundingClientRect().width || 0,
                    title: card.querySelector("strong")?.textContent?.trim() || "",
                    date: card.querySelector("small")?.textContent?.trim() || ""
                };
            })
        }));
        expect(layout.display).toBe("grid");
        expect(layout.columns).toBe(2);
        expect(layout.cards.length).toBeGreaterThan(0);
        expect(layout.cards.every(card => card.imageVisible && card.imageWidth > 0 && card.title && card.date)).toBe(true);
        await grid.locator(".catalog-card").first().click();
        await expect(page.locator("#view .novena-page, .catalog-profile-image")).toBeVisible();
    });

    test("Santos muestra una galería fotográfica editorial con fecha integrada y orden estable", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/?ruta=santos");
        const grid = page.locator(".catalog-page--santos .catalog-grid");
        await expect(grid).toBeVisible();
        const layout = await grid.evaluate(element => {
            const cards = [...element.querySelectorAll(".catalog-card")].slice(0, 6);
            return {
                display: getComputedStyle(element).display,
                columns: getComputedStyle(element).gridTemplateColumns.split(" ").length,
                cards: cards.map(card => {
                    const image = card.querySelector(".catalog-card-image");
                    const title = card.querySelector(".catalog-card-body strong");
                    const date = card.querySelector(".catalog-card-body small");
                    const rect = card.getBoundingClientRect();
                    return { image: Boolean(image && image.getAttribute("src")),
                        imageHeight: image?.getBoundingClientRect().height || 0,
                        title: title?.textContent.trim() || "",
                        date: date?.textContent.trim() || "",
                        cardHeight: rect.height };
                })
            };
        });
        expect(layout.display).toBe("grid");
        expect(layout.columns).toBe(2);
        expect(layout.cards.length).toBeGreaterThan(0);
        expect(layout.cards.every(card => card.image && card.imageHeight > 150 && card.title && card.date && card.cardHeight > 150)).toBe(true);
        const heights = layout.cards.map(card => card.cardHeight);
        expect(Math.max(...heights) - Math.min(...heights)).toBeGreaterThan(20);

        const firstOrder = await grid.locator(".catalog-card").evaluateAll(cards => cards.map(card => card.dataset.id));
        await grid.locator(".catalog-card").first().click();
        // abrirNovena carga el JSON de forma asíncrona antes de insertar la ruta en el historial.
        await expect(page).toHaveURL(/[?&]ruta=portada(?:&|$)/);
        await expect(page.locator(".novena-page")).toBeVisible();
        await page.goBack();
        await expect(page).toHaveURL(/(?:[?&])ruta=santos(?:&|$)/);
        await expect(grid).toBeVisible();
        const returnedOrder = await grid.locator(".catalog-card").evaluateAll(cards => cards.map(card => card.dataset.id));
        expect(returnedOrder).toEqual(firstOrder);
    });

    test("la lectura pontificia elimina la nota genérica y nombra correctamente a los papas", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const source = obtenerFuentePontificiaDelDia(
                { name: "Servicio y caridad" },
                { day: 1, title: "Servicio a los pobres", virtue: "caridad" }
            );
            const rendered = renderAcompanamientoEspiritual(
                { name: "Servicio y caridad" },
                { day: 1, title: "Servicio a los pobres", virtue: "caridad" }
            );
            return {
                author: source.author,
                rendered,
                authors: FUENTES_PONTIFICIAS_DIA.map(item => item.author)
            };
        });
        expect(result.author).toBe("Papa León XIV");
        expect(result.rendered).not.toContain("Fragmento de un documento pontificio relacionado con el tema de esta jornada.");
        expect(result.rendered).toContain("Papa León XIV");
        expect(result.authors.filter(author => author === "Francisco" || author === "León XIV" || author === "Benedicto XVI")).toHaveLength(0);
        expect(result.authors).toContain("Papa Francisco");
    });

    test("las referencias de los evangelios se presentan como Evangelio según", async ({ page }) => {
        await page.goto("/");
        const reference = await page.evaluate(() => obtenerLecturaBiblica(
            { id: "san-francisco-de-asis" },
            { day: 2, virtue: "oracion", title: "Oración", theme: "oracion" }
        ).reference);
        expect(reference).toMatch(/^Evangelio según san Mateo /);
    });

    test("la portada y la historia comparten el diseño editorial de patronazgos y virtudes", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/?ruta=santos");
        // Elegimos una novena conocida con patronazgos y virtudes para que
        // la prueba no dependa del orden variable del catálogo o de tarjetas
        // que solo abren una ficha sin novena.
        const targetCard = page.locator('.catalog-page--santos .catalog-card[data-id="santa-marta-de-betania"]');
        await expect(targetCard).toBeVisible();
        await targetCard.click();

        const identity = page.locator(".novena-page .novena-identity");
        await expect(identity.locator(".novena-identity-name")).toBeVisible();
        await expect(identity.locator(".novena-identity-feast time")).toBeVisible();
        await expect(identity).not.toContainText("📅");
        const intro = page.locator(".novena-page .novena-intro");
        const hasDescription = await page.evaluate(() =>
            Boolean(String(state.novenaActual?.description || "").trim())
        );
        if (hasDescription) {
            await intro.scrollIntoViewIfNeeded();
            await expect(intro).toBeVisible();
            await expect(intro.locator(".novena-intro-text")).not.toBeEmpty();
        } else {
            await expect(intro).toHaveCount(0);
        }
        const status = identity.locator(".novena-identity-status");
        if (await status.count()) {
            await expect(status).toContainText(/Próximo inicio|Novena en curso/);
        }

        const patronages = page.locator(".novena-page .novena-patronages");
        const virtues = page.locator(".novena-page .novena-virtues");
        await expect(patronages).toBeVisible();
        await expect(virtues).toBeVisible();
        await expect(patronages.locator(".novena-relation-row").first()).toBeVisible();
        await expect(virtues.locator(".novena-virtue-row").first()).toBeVisible();

        const structure = await page.evaluate(() => ({
            patronageItems: document.querySelectorAll(".novena-page .novena-relation-row").length,
            virtueItems: document.querySelectorAll(".novena-page .novena-virtue-row").length,
            legacyCards: document.querySelectorAll(".novena-page .novena-patronage-card, .novena-page .novena-virtue-chip").length,
            decorativeMarks: document.querySelectorAll(".novena-page .novena-relations-kicker, .novena-page .novena-patronage-mark, .novena-page .novena-virtue-dot").length,
            revealTargets: document.querySelectorAll(".novena-page [data-reveal='stagger']").length,
            horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth
        }));
        expect(structure.patronageItems).toBeGreaterThan(0);
        expect(structure.virtueItems).toBeGreaterThan(0);
        expect(structure.legacyCards).toBe(0);
        expect(structure.decorativeMarks).toBe(0);
        expect(structure.revealTargets).toBeGreaterThan(0);
        expect(structure.horizontalOverflow).toBe(false);

        await page.locator('.novena-page [data-route="historia"]').click();
        await expect(page.locator(".saint-history-page .novena-patronages")).toBeVisible();
        await expect(page.locator(".saint-history-page .novena-virtues")).toBeVisible();
    });


    test("todas las novenas publicadas del catálogo V2 conservan la misma cabecera editorial en portada, historia y día", async ({ page }) => {
        test.setTimeout(360_000);
        await page.goto("/");

        const audit = await page.evaluate(async () => {
            await cargarCatalogo();
            const novenas = (state.catalogo || []).filter(item => item.status === "published");
            const failures = [];

            function inspectHeader(selector, novena, expectedName, view) {
                const root = document.querySelector(selector);
                const identity = root?.querySelector(".novena-identity");
                const name = identity?.querySelector(".novena-identity-name");
                const feast = identity?.querySelector(".novena-identity-feast time");
                const image = root?.querySelector(".saint-image");
                const font = name ? getComputedStyle(name).fontFamily : "";
                const titleSize = name ? getComputedStyle(name).fontSize : "";
                const imageWidth = image ? getComputedStyle(image).width : "";
                const legacyHeaderFeast = root?.querySelector(
                    ":scope > .saint-feast, .novena-identity .saint-feast"
                );
                const reasons = [];

                if (!root) reasons.push("vista-no-renderizada");
                if (!identity) reasons.push("identidad-ausente");
                if (name?.textContent.trim() !== expectedName) reasons.push("nombre-no-coincide");
                if (!feast || !feast.textContent.trim()) reasons.push("fecha-ausente");
                if (!image || !image.getAttribute("src")) reasons.push("imagen-ausente");
                if (!font.toLowerCase().includes("georgia")) reasons.push("tipografia-no-georgia");
                if (!titleSize) reasons.push("tamano-titulo-ausente");
                if (!imageWidth) reasons.push("ancho-imagen-ausente");
                if (identity?.textContent.includes("📅")) reasons.push("emoji-calendario-en-identidad");
                if (legacyHeaderFeast) reasons.push("cabecera-legada-saint-feast");

                if (reasons.length) {
                    failures.push({
                        id: novena.id,
                        view,
                        reasons,
                        title: name?.textContent.trim() || "",
                        font,
                        titleSize,
                        imageWidth
                    });
                }

                return { titleSize, imageWidth, font };
            }

            function esperarRenderVista() {
                return new Promise(resolve => {
                    requestAnimationFrame(() => requestAnimationFrame(resolve));
                });
            }

            for (const novena of novenas) {
                await abrirNovena(novena.id);

                // La interfaz se alimenta del JSON completo cargado por cargarNovena(),
                // no del nombre resumido del índice del catálogo. Comparamos las vistas
                // con la misma fuente de datos que realmente renderiza la aplicación.
                const expectedName = String(state.novenaActual?.name || "").trim();
                if (!expectedName || state.novenaActual?.id !== novena.id) {
                    failures.push({
                        id: novena.id,
                        view: "carga",
                        reasons: ["contenido-no-cargado-o-identidad-invalida"],
                        expectedName
                    });
                    continue;
                }

                await esperarRenderVista();
                const portada = inspectHeader(".novena-page", novena, expectedName, "portada");

                navegar("historia");
                await esperarRenderVista();
                const historia = inspectHeader(".saint-history-page", novena, expectedName, "historia");

                navegar("dia", { dia: 1 });
                await esperarRenderVista();
                const dia = inspectHeader(".novena-day-page", novena, expectedName, "día");

                if (portada.titleSize !== historia.titleSize ||
                    portada.titleSize !== dia.titleSize ||
                    portada.imageWidth !== historia.imageWidth ||
                    portada.imageWidth !== dia.imageWidth) {
                    failures.push({
                        id: novena.id,
                        view: "consistencia",
                        sizes: [portada.titleSize, historia.titleSize, dia.titleSize],
                        images: [portada.imageWidth, historia.imageWidth, dia.imageWidth]
                    });
                }
            }

            return { total: novenas.length, failures };
        });

        // El catálogo actual contiene 119 entradas publicadas; el recorrido es dinámico
        // y también incluirá automáticamente las nuevas incorporaciones.
        expect(audit.total).toBeGreaterThanOrEqual(119);
        expect(audit.failures).toEqual([]);
    });

    test("las relaciones de novena permanecen visibles cuando el dispositivo solicita movimiento reducido", async ({ page }) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto("/?ruta=santos");
        await page.locator(".catalog-page--santos .catalog-card").first().click();

        const items = page.locator(".novena-page [data-reveal='stagger']");
        await expect(items.first()).toBeVisible();
        await expect.poll(() => items.first().evaluate(element =>
            getComputedStyle(element).opacity
        )).toBe("1");
    });

    test("el índice de búsqueda incluye virtudes, patronazgos e intenciones de los JSON fuente", async ({ page }) => {
        await page.goto("/?ruta=todos");
        const resultado = await page.evaluate(async () => {
            const indice = await cargarIndiceBusquedaCatalogo();
            const reina = state.catalogo.find(item => item.id === "nuestra-senora-reina-de-la-paz");
            return {
                total: indice.total, indexados: indice.indexados, completo: indice.completo,
                esperanza: coincideBusquedaCatalogo(reina, "esperanza"),
                constructores: coincideBusquedaCatalogo(reina, "constructores de paz"),
                reconciliacion: coincideBusquedaCatalogo(reina, "reconciliacion")
            };
        });
        expect(resultado.completo).toBe(true);
        expect(resultado.indexados).toBeGreaterThan(100);
        expect(resultado.esperanza).toBe(true);
        expect(resultado.constructores).toBe(true);
        expect(resultado.reconciliacion).toBe(true);
    });

    test("el buscador reutiliza las mismas asociaciones de Mi Camino", async ({ page }) => {
        await page.goto("/?ruta=todos");
        const resultado = await page.evaluate(async () => {
            const indice = await cargarIndiceBusquedaCatalogo();
            const id = "nuestra-senora-reina-de-la-paz";
            const item = state.catalogo.find(entrada => entrada.id === id);
            const asociaciones = indice.associationsById[id] || [];
            const tieneAsociacion = (tipo, asociacionId) =>
                asociaciones.some(asociacion =>
                    asociacion.tipo === tipo && asociacion.id === asociacionId
                );
            return {
                indexado: Boolean(indice.termsById[id]),
                esperanza: coincideBusquedaCatalogo(item, "esperanza"),
                constructoresDePaz: coincideBusquedaCatalogo(item, "constructores de paz"),
                reconciliacion: coincideBusquedaCatalogo(item, "reconciliacion"),
                asociacionVirtudEsperanza: tieneAsociacion("virtud", "esperanza"),
                asociacionIntencionPaz: tieneAsociacion("intencion", "paz"),
                asociaciones: asociaciones.length
            };
        });
        expect(resultado.indexado).toBe(true);
        expect(resultado.esperanza).toBe(true);
        expect(resultado.constructoresDePaz).toBe(true);
        expect(resultado.reconciliacion).toBe(true);
        expect(resultado.asociacionVirtudEsperanza).toBe(true);
        expect(resultado.asociacionIntencionPaz).toBe(true);
        expect(resultado.asociaciones).toBeGreaterThan(0);
    });

    test("el lector de novena no repite el aviso de preferencias guardadas", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=1");
        await expect(page.locator(".adc-reader-toolbar")).toHaveCount(0);
        await expect(page.locator(".adc-reader-help")).toHaveCount(0);
        await expect(page.getByText("Tus preferencias y tu última novena se guardan en este dispositivo.")).toHaveCount(0);
    });

    test("genera y valida una copia de seguridad local", async ({ page }) => {
        await page.goto("/");
        const resultado = await page.evaluate(() => {
            const copia = crearRespaldo();
            const validada = validarRespaldo(JSON.stringify(copia));
            return {
                ok: validada.ok,
                schema: validada.respaldo?.backupSchema,
                claves: Object.keys(validada.respaldo?.data || {}).sort()
            };
        });
        expect(resultado.ok).toBe(true);
        expect(resultado.schema).toBe(1);
        expect(resultado.claves).toEqual([
            "annualPatron", "favorites", "intentions", "progress", "settings"
        ]);
    });

    test("exporta una copia desde Configuración", async ({ page }) => {
        await page.goto("/?ruta=configuracion");
        await expect(page.getByRole("button", { name: "Exportar copia" })).toBeVisible();
        const descarga = page.waitForEvent("download");
        await page.getByRole("button", { name: "Exportar copia" }).click();
        const archivo = await descarga;
        expect(archivo.suggestedFilename()).toMatch(/^amigos-del-cielo-respaldo-.*\.json$/);
    });

    test("permite importar y combinar una copia válida desde Configuración", async ({ page }) => {
        await page.goto("/?ruta=configuracion");
        const contenido = await page.evaluate(() => {
            const copia = crearRespaldo();
            copia.data.favorites = ["san-jose"];
            copia.data.progress = {
                "san-jose": {
                    dia: 2, diaInicio: 1, diasVisitados: [1],
                    iniciada: true, completada: false,
                    fechaInicio: "2026-12-01T12:00:00.000Z",
                    fecha: "2026-12-02T12:00:00.000Z",
                    historialCompletaciones: []
                }
            };
            return JSON.stringify(copia);
        });
        await page.locator("#backup-file").setInputFiles({
            name: "respaldo-prueba.json",
            mimeType: "application/json",
            buffer: Buffer.from(contenido)
        });
        await expect(page.getByRole("button", { name: "Combinar datos" })).toBeVisible();
        await page.getByRole("button", { name: "Combinar datos" }).click();
        await expect.poll(() => page.evaluate(() =>
            JSON.parse(localStorage.getItem("adc-favorites") || "[]")
        )).toContain("san-jose");
        await expect.poll(() => page.evaluate(() =>
            JSON.parse(localStorage.getItem("adc-progress") || "{}")["san-jose"]?.diasVisitados
        )).toEqual([1]);
    });

    test("rechaza copias incompatibles sin modificar el almacenamiento", async ({ page }) => {
        await page.goto("/");
        const resultado = await page.evaluate(() => {
            const antes = localStorage.getItem("adc-progress");
            const validada = validarRespaldo(JSON.stringify({
                app: "Amigos del Cielo",
                backupSchema: 99,
                createdAt: new Date().toISOString(),
                data: {}
            }));
            return {
                ok: validada.ok,
                antes,
                despues: localStorage.getItem("adc-progress")
            };
        });
        expect(resultado.ok).toBe(false);
        expect(resultado.despues).toBe(resultado.antes);
    });

    test("la ruta antigua de Mi progreso conduce a Inspiración", async ({ page }) => {
        await page.goto("/?ruta=progreso");
        await expect(page.locator(".camino-page")).toBeVisible();
        await expect(page.getByRole("heading", { name: "Mi progreso" })).toHaveCount(0);
        await expect(page.getByRole("heading", { name: "Tu vida de oración" })).toBeVisible();
    });
    
    test("Inicio mantiene accesibles las novenas pausadas cuando no hay novenas activas", async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem("adc-progress", JSON.stringify({
                "san-jose": {
                    dia: 4, diaInicio: 1, diasVisitados: [1, 2, 3],
                    iniciada: true, completada: false, pausada: true,
                    fechaInicio: "2026-11-01T12:00:00.000Z",
                    fechaPausa: "2026-11-04T12:00:00.000Z",
                    fecha: "2026-11-04T12:00:00.000Z",
                    historialCompletaciones: []
                }
            }));
        });
        await page.goto("/");
        const pausada = page.locator(".paused-continue-card").filter({ hasText: "San José" });
        await expect(pausada).toBeVisible();
        await expect(pausada.getByRole("button", { name: "Reanudar" })).toBeVisible();
        await expect(pausada.getByRole("button", { name: "Dejar de rezar" })).toBeVisible();
        await pausada.getByRole("button", { name: "Reanudar" }).click();
        await expect(page).toHaveURL(/[?&]ruta=dia/);
        await expect(page).toHaveURL(/[?&]novena=san-jose/);
        const registro = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-progress"))["san-jose"]);
        expect(registro.diasVisitados).toEqual([1, 2, 3]);
        expect(registro.pausada).toBe(false);
    });

    test("cancelar la pausa mantiene la novena activa y su avance intacto", async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem("adc-progress", JSON.stringify({
                "san-jose": {
                    dia: 3, diaInicio: 1, diasVisitados: [1, 2],
                    iniciada: true, completada: false, pausada: false,
                    fechaInicio: "2026-12-01T12:00:00.000Z",
                    fecha: "2026-12-03T12:00:00.000Z",
                    historialCompletaciones: []
                }
            }));
        });
        await page.goto("/");
        const activa = page.locator(".continue-card").filter({ hasText: "San José" });
        await activa.getByRole("button", { name: "Pausar" }).click();
        await expect(page.getByRole("heading", { name: "Pausar novena" })).toBeVisible();
        await page.getByRole("button", { name: "Seguir rezando" }).click();
        await expect(activa).toBeVisible();
        const registro = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-progress"))["san-jose"]);
        expect(registro.pausada).toBe(false);
        expect(registro.diasVisitados).toEqual([1, 2]);
        await expect(page.locator(".paused-continue-card")).toHaveCount(0);
    });

    test("Inicio permite pausar y reanudar sin perder los días rezados", async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem("adc-progress", JSON.stringify({
                "san-jose": { dia: 3, diaInicio: 1, diasVisitados: [1, 2], iniciada: true, completada: false, pausada: false, fechaInicio: "2026-12-01T12:00:00.000Z", fecha: "2026-12-03T12:00:00.000Z", historialCompletaciones: [] },
                "santa-teresita-de-lisieux": { dia: 4, diaInicio: 1, diasVisitados: [1, 2, 3], iniciada: true, completada: false, pausada: true, fechaInicio: "2026-11-01T12:00:00.000Z", fechaPausa: "2026-11-04T12:00:00.000Z", fecha: "2026-11-04T12:00:00.000Z", historialCompletaciones: [] }
            }));
        });
        await page.goto("/");
        const activa = page.locator(".continue-card").filter({ hasText: "San José" });
        const pausada = page.locator(".paused-continue-card").filter({ hasText: "Santa Teresita de Lisieux" });
        await expect(activa).toContainText("Siguiente: día 3 de 9");
        await expect(activa.getByRole("button", { name: "Pausar" })).toBeVisible();
        await expect(pausada).toContainText("siguiente: día 4 de 9");
        await expect(pausada.getByRole("button", { name: "Reanudar" })).toBeVisible();
        await activa.getByRole("button", { name: "Pausar" }).click();
        await expect(page.getByRole("heading", { name: "Pausar novena" })).toBeVisible();
        await expect(page.getByText(/Tu avance y los días que ya rezaste quedarán guardados/)).toBeVisible();
        await page.getByRole("button", { name: "Sí, pausar novena" }).click();
        await expect(page.locator(".paused-continue-card").filter({ hasText: "San José" })).toBeVisible();
        let registro = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-progress"))["san-jose"]);
        expect(registro.diasVisitados).toEqual([1, 2]);
        expect(registro.pausada).toBe(true);
        await pausada.getByRole("button", { name: "Reanudar" }).click();
        await expect(page).toHaveURL(/[?&]ruta=dia/);
        await expect(page).toHaveURL(/[?&]novena=santa-teresita-de-lisieux/);
        registro = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-progress"))["santa-teresita-de-lisieux"]);
        expect(registro.diasVisitados).toEqual([1, 2, 3]);
        expect(registro.pausada).toBe(false);
        await expect(page.locator(".adc-reader-toolbar")).toHaveCount(0);
    });

    test("oculta del inicio las novenas completadas y conserva las activas", async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem("adc-progress", JSON.stringify({
                "santa-teresita-de-lisieux": {
                    dia: 9,
                    diasVisitados: [1, 2, 3, 4, 5, 6, 7, 8, 9],
                    iniciada: true,
                    completada: false,
                    fechaInicio: "2026-10-01T12:00:00.000Z",
                    fecha: "2026-10-09T12:00:00.000Z",
                    historialCompletaciones: []
                },
                "san-jose": {
                    dia: 6,
                    diaInicio: 1,
                    diasVisitados: [1, 2, 3, 4, 5],
                    iniciada: true,
                    completada: false,
                    fechaInicio: "2026-12-01T12:00:00.000Z",
                    fecha: "2026-12-03T12:00:00.000Z",
                    historialCompletaciones: []
                }
            }));
        });

        await page.goto("/");

        const lista = page.locator(".continue-list");
        await expect(
            lista.locator(".continue-card").filter({ hasText: "Santa Teresita de Lisieux" })
        ).toHaveCount(0);

        const activa = lista.locator(".continue-card").filter({
            hasText: "San José"
        });
        await expect(activa).toContainText("Siguiente: día 6 de 9");
        await expect(
            activa.getByRole("button", { name: "Continuar" })
        ).toBeVisible();
    });

    test("funciona sin conexión después de preparar el App Shell", async ({
        page,
        context
    }) => {
        await page.goto(
            "/?ruta=dia&novena=san-jose&dia=2"
        );

        await esperarServiceWorker(page);

        await context.setOffline(true);

        await page.reload({
            waitUntil: "domcontentloaded"
        });

        await expect(
            page.getByRole("heading", { name: "Llamado a una misión" })
        ).toBeVisible();

        await expect(
            page.locator("body")
        ).not.toContainText(
            "Error iniciando la aplicación"
        );
    });

    test("abre una novena no visitada cuando la aplicación ya está preparada y sin conexión", async ({
        page,
        context
    }) => {
        await page.goto("/");
        await esperarServiceWorker(page);

        // Esta novena no se ha abierto durante esta prueba. Debe estar disponible
        // porque sus datos publicados forman parte del App Shell precargado.
        await context.setOffline(true);
        await page.goto(
            "/?ruta=dia&novena=san-alfonso-maria-de-ligorio&dia=1",
            { waitUntil: "domcontentloaded" }
        );

        await expect(
            page.getByRole("heading", { name: "Discernir un nuevo rumbo" })
        ).toBeVisible();

        await expect(page.locator("body")).not.toContainText(
            "Error iniciando la aplicación"
        );
    });

    test("el App Shell incluye los archivos de las 120 novenas publicadas para uso offline", async ({ page }) => {
        await page.goto("/");

        const auditoria = await page.evaluate(async () => {
            const catalogos = ["santos", "beatos", "maria", "devociones"];
            const [serviceWorker, ...respuestas] = await Promise.all([
                fetch("./service-worker.js").then(response => response.text()),
                ...catalogos.map(nombre =>
                    fetch("./data/catalog/" + nombre + ".json").then(response => {
                        if (!response.ok) throw new Error("No se pudo leer el catálogo " + nombre);
                        return response.json();
                    })
                )
            ]);

            const inicio = serviceWorker.indexOf("const APP_SHELL = [");
            const fin = serviceWorker.indexOf("];", inicio);
            if (inicio < 0 || fin < 0) throw new Error("No se pudo identificar APP_SHELL");

            const bloque = serviceWorker.slice(inicio, fin);
            const recursos = new Set(
                [...bloque.matchAll(/["'](\.\/[^"']+)["']/g)]
                    .map(coincidencia => coincidencia[1].split("?")[0])
            );

            const publicados = respuestas.flatMap(catalogo =>
                (catalogo.items || [])
                    .filter(item => item.status === "published" && item.sourceFile)
                    .map(item => item.sourceFile.replace(/^\.\//, ""))
            );

            return {
                totalPublicados: publicados.length,
                faltantes: publicados.filter(ruta => !recursos.has("./" + ruta))
            };
        });

        expect(auditoria.totalPublicados).toBeGreaterThanOrEqual(120);
        expect(auditoria.faltantes).toEqual([]);
    });


    test("el menú lateral ofrece accesos directos y refleja la sección activa", async ({ page }) => {
        // El menú es permanente a partir de 901 px; validar aquí el panel desplegable.
        await page.setViewportSize({ width: 900, height: 800 });
        await page.goto("/");
        await page.locator("#btn-menu").click();

        const menu = page.locator("#side-menu");
        await expect(menu).toHaveAttribute("aria-hidden", "false");
        await menu.locator("#menu-toggle-novenas").click();
        await expect(menu.getByRole("button", { name: "Advocaciones marianas" })).toBeVisible();

        await menu.getByRole("button", { name: "Novenas", exact: true }).click();
        await expect(page).toHaveURL(/[?&]ruta=novenas(?:&|$)/);
        await expect(page.locator("#menu-novenas")).toHaveAttribute("aria-current", "page");
        await expect(page.locator(".bottom-nav [data-route=\"biblioteca\"]")).toHaveAttribute("aria-current", "page");
        await expect(menu).toHaveAttribute("aria-hidden", "true");
    });

    test("el menú móvil mantiene grupos compactos y permite desplazamiento vertical", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 640 });
        await page.goto("/");
        await page.locator("#btn-menu").click();

        const menu = page.locator("#side-menu");
        await expect(menu).toHaveAttribute("aria-hidden", "false");

        const metrics = await menu.evaluate(element => {
            const style = getComputedStyle(element);
            const groups = [...element.querySelectorAll(".menu-group")];
            const firstButton = groups[0]?.querySelector("button");
            return {
                overflowY: style.overflowY,
                height: element.clientHeight,
                scrollHeight: element.scrollHeight,
                groupPadding: groups[0] ? parseFloat(getComputedStyle(groups[0]).paddingTop) : null,
                buttonHeight: firstButton?.getBoundingClientRect().height ?? null
            };
        });

        expect(metrics.overflowY).toBe("auto");
        expect(metrics.groupPadding).toBeLessThanOrEqual(4);
        expect(metrics.buttonHeight).toBeLessThanOrEqual(40);
        await menu.locator("#menu-acerca").scrollIntoViewIfNeeded();
        await expect(menu.locator("#menu-acerca")).toBeInViewport();
    });

    test("el menú evita títulos redundantes y conserva accesos inferiores", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 640 });
        await page.goto("/");
        await page.locator("#btn-menu").click();

        const menu = page.locator("#side-menu");
        await expect(menu.locator("#menu-inicio")).toBeVisible();
        await expect(menu.locator("#menu-toggle-seguimiento")).toContainText("Seguimiento");
        await expect(menu.locator("#menu-camino")).toBeVisible();

        const acerca = menu.locator("#menu-acerca");
        await acerca.scrollIntoViewIfNeeded();
        await expect(acerca).toBeInViewport();
    });

    test("el menú devuelve el foco al control que lo abrió al cerrarse con Escape", async ({ page }) => {
        // Mantener la prueba dentro del breakpoint con botón de apertura.
        await page.setViewportSize({ width: 900, height: 800 });
        await page.goto("/");
        const trigger = page.locator("#btn-menu");
        await trigger.click();

        const menu = page.locator("#side-menu");
        await expect(menu).toHaveAttribute("aria-hidden", "false");
        await page.keyboard.press("Escape");

        await expect(menu).toHaveAttribute("aria-hidden", "true");
        await expect(trigger).toHaveAttribute("aria-expanded", "false");
        await expect(trigger).toBeFocused();
    });


    test("la portada agrupa acciones y conserva los identificadores funcionales", async ({ page }) => {
        await page.goto("/?ruta=santos");
        const firstCard = page.locator(".catalog-page--santos .catalog-card").first();
        await expect(firstCard).toBeVisible();
        await firstCard.click();

        const actions = page.locator(".novena-page .novena-actions--editorial");
        await expect(actions.locator('[data-action="start-novena"]')).toBeVisible();
        await expect(actions.locator('[data-route="historia"]')).toBeVisible();
        await expect(actions.locator('[data-action="favorite-novena"]')).toBeVisible();
        await expect(actions.locator('[data-action="share-novena"]')).toBeVisible();
        await expect(actions.locator(".novena-actions-tools button")).toHaveCount(3);
        await expect(actions.locator(".novena-actions-danger")).toHaveCount(0);

        await actions.locator('[data-action="start-novena"]').click();
        await expect(page).toHaveURL(/[?&]ruta=dia/);
        await expect(page.locator(".novena-day-navigation")).toBeVisible();
    });

    test("Pequeño, Normal y Grande escalan títulos y texto de todos los apartados del día", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=1");
        const title = page.locator(".novena-day-page h3").first();
        const paragraph = page.locator(".novena-day-page p").filter({ hasText: /.+/ }).first();
        await expect(title).toBeVisible();
        await expect(paragraph).toBeVisible();

        await page.goto("/?ruta=configuracion");
        const settings = page.locator(".settings-reading-panel");
        await settings.locator('[data-action="text-size"][data-size="grande"]').click();
        await expect(page.locator("html")).toHaveAttribute("data-text-size", "grande");

        await page.goto("/?ruta=dia&novena=san-jose&dia=1");
        const largeSize = await paragraph.evaluate(node => parseFloat(getComputedStyle(node).fontSize));
        await expect.poll(() => title.evaluate(node => parseFloat(getComputedStyle(node).fontSize))).toBeGreaterThan(0);
        expect(largeSize).toBeGreaterThan(0);

        await page.goto("/?ruta=configuracion");
        await page.locator('[data-action="text-size"][data-size="pequeno"]').click();
        await expect(page.locator("html")).toHaveAttribute("data-text-size", "pequeno");
        await page.goto("/?ruta=dia&novena=san-jose&dia=1");
        const smallSize = await paragraph.evaluate(node => parseFloat(getComputedStyle(node).fontSize));
        expect(smallSize).toBeLessThan(largeSize);
    });

    test("la identidad de la novena mantiene la misma jerarquía en portada, historia y día", async ({ page }) => {
        await page.goto("/?ruta=santos");
        await page.locator('.catalog-page--santos .catalog-card[data-id="santa-marta-de-betania"]').click();
        await expect(page.locator(".novena-page .novena-identity-name")).toBeVisible();
        const portada = await page.locator(".novena-page .novena-identity-name").evaluate(el => ({
            family: getComputedStyle(el).fontFamily,
            size: getComputedStyle(el).fontSize,
            weight: getComputedStyle(el).fontWeight
        }));
        await page.locator('[data-route="historia"]').click();
        await expect(page.locator(".saint-history-page .novena-identity-name")).toBeVisible();
        const historia = await page.locator(".saint-history-page .novena-identity-name").evaluate(el => ({
            family: getComputedStyle(el).fontFamily,
            size: getComputedStyle(el).fontSize,
            weight: getComputedStyle(el).fontWeight
        }));
        await page.goBack();
        await expect(page.locator(".novena-page")).toBeVisible();
        await page.locator('[data-action="start-novena"]').click();
        await expect(page.locator(".novena-day-page .novena-identity-name")).toBeVisible();
        const dia = await page.locator(".novena-day-page .novena-identity-name").evaluate(el => ({
            family: getComputedStyle(el).fontFamily,
            size: getComputedStyle(el).fontSize,
            weight: getComputedStyle(el).fontWeight
        }));
        expect(historia).toEqual(portada);
        expect(dia).toEqual(portada);
    });

    test("la navegación diaria conserva límites y permite avanzar y retroceder", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=2");
        const previous = page.locator('.novena-day-navigation [data-action="previous-day"]');
        const next = page.locator('.novena-day-navigation [data-action="next-day"]');
        await expect(previous).toBeEnabled();
        await expect(next).toBeEnabled();

        await next.click();
        await expect(page).toHaveURL(/[?&]dia=3(?:&|$)/);
        await expectControlOutsideBottomNav(previous);
        await previous.click();
        await expect(page).toHaveURL(/[?&]dia=2(?:&|$)/);

        await page.goto("/?ruta=dia&novena=san-jose&dia=1");
        await expect(page.locator('.novena-day-navigation [data-action="previous-day"]')).toBeDisabled();
        await page.goto("/?ruta=dia&novena=san-jose&dia=9");
        await expect(page.locator('.novena-day-navigation [data-action="next-day"]')).toBeDisabled();
    });

    test("dejar de rezar está separado de la navegación diaria y pide confirmación", async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem("adc-progress", JSON.stringify({
                "san-jose": {
                    dia: 2, diaInicio: 1, diasVisitados: [1],
                    iniciada: true, completada: false, pausada: false,
                    fechaInicio: "2026-12-01T12:00:00.000Z",
                    fecha: "2026-12-02T12:00:00.000Z",
                    historialCompletaciones: []
                }
            }));
        });
        await page.goto("/?ruta=dia&novena=san-jose&dia=2");
        const abandon = page.locator(".novena-day-abandon [data-action='abandon-novena']");
        await expect(abandon).toBeVisible();
        await expect(page.locator(".novena-day-navigation")).not.toContainText("Dejar de rezar");
        await expectControlOutsideBottomNav(abandon);
        await abandon.click();
        await expect(page.getByText(/¿Quieres dejar de rezar esta novena/)).toBeVisible();
        await expect(page.locator('[data-action="confirm-abandon-novena"]')).toBeVisible();
    });

    test("la navegación inferior conserva exactamente cinco destinos y sus rutas", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/");

        const nav = page.locator(".bottom-nav");
        const items = nav.locator(".bottom-nav-item");
        await expect(items).toHaveCount(5);

        const destinations = await items.evaluateAll(elements =>
            elements.map(element => ({
                route: element.dataset.route,
                label: element.querySelector(":scope > span:last-child")?.textContent.trim(),
                hasIcon: Boolean(element.querySelector(".bottom-nav-icon svg"))
            }))
        );
        expect(destinations).toEqual([
            { route: "inicio", label: "Inicio", hasIcon: true },
            { route: "santos", label: "Santos", hasIcon: true },
            { route: "biblioteca", label: "Biblioteca", hasIcon: true },
            { route: "rosario", label: "Rosario", hasIcon: true },
            { route: "camino", label: "Inspiración", hasIcon: true }
        ]);

        for (const route of ["inicio", "santos", "biblioteca", "rosario", "camino"]) {
            await nav.locator(`[data-route="${route}"]`).click();
            if (route === "inicio") {
                await expect(page).toHaveURL(/\/$/);
            } else {
                await expect(page).toHaveURL(new RegExp(`[?&]ruta=${route}(?:&|$)`));
            }
            await expect(nav.locator(`[data-route="${route}"]`)).toHaveAttribute("aria-current", "page");
            await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
        }

        await page.goto("/?ruta=beatos");
        await expect(nav.locator('[data-route="biblioteca"]')).toHaveAttribute("aria-current", "page");
        await page.goto("/?ruta=progreso");
        await expect(nav.locator('[data-route="camino"]')).toHaveAttribute("aria-current", "page");
        await page.goto("/?ruta=favoritas");
        await expect(nav.locator('[data-route="camino"]')).toHaveAttribute("aria-current", "page");
    });

    test("la barra editorial ocupa el ancho móvil y muestra una marca discreta en el destino activo", async ({ page }) => {
        await page.setViewportSize({ width: 320, height: 740 });
        await page.goto("/");

        const nav = page.locator(".bottom-nav");
        const geometry = await nav.evaluate(element => {
            const rect = element.getBoundingClientRect();
            const activeMark = getComputedStyle(element.querySelector(".bottom-nav-item.active"), "::after");
            return {
                left: Math.round(rect.left),
                width: Math.round(rect.width),
                viewportWidth: document.documentElement.clientWidth,
                borderRadius: getComputedStyle(element).borderRadius,
                activeMarkVisible: activeMark.content !== "none" && Number(activeMark.opacity) > 0
            };
        });

        expect(geometry.left).toBe(0);
        expect(geometry.width).toBe(geometry.viewportWidth);
        expect(geometry.borderRadius).toBe("0px");
        expect(geometry.activeMarkVisible).toBe(true);

        const itemBounds = await nav.locator(".bottom-nav-item").evaluateAll(elements =>
            elements.map(element => {
                const rect = element.getBoundingClientRect();
                return { left: rect.left, right: rect.right, width: rect.width };
            })
        );
        expect(itemBounds).toHaveLength(5);
        expect(itemBounds.every(item => item.width > 0 && item.left >= 0 && item.right <= 320)).toBe(true);
    });

    test("el encabezado usa solo tres controles alineados en su rejilla", async ({ page }) => {
        await page.goto("/");
        await expect(page.locator(".header-top > *")).toHaveCount(2);
        const columnas = await page.locator(".header-top").evaluate(el =>
            getComputedStyle(el).gridTemplateColumns
        );
        expect(columnas.split(" ").length).toBe(2);
    });

});


test.describe("Calendario litúrgico y programación de novenas", () => {
    test("calcula el Lunes de Pentecostés para Nuestra Señora del Rocío", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const fecha = obtenerFechaFestividad({
                movable: true,
                text: "Lunes de Pentecostés"
            }, 2026);
            return formatearFechaISO(fecha);
        });
        expect(result).toBe("2026-05-25");
    });

    test("programa la novena del Rocío ocho días antes de su festividad", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const feast = { movable: true, text: "Lunes de Pentecostés" };
            const estado = obtenerDiaProgramadoNovena(feast, new Date(2026, 4, 17));
            const diaInicio = obtenerDiaProgramadoNovena(feast, new Date(2026, 4, 17));
            const diaNovena = obtenerDiaProgramadoNovena(feast, new Date(2026, 4, 25));
            return {
                inicio: formatearFechaISO(diaInicio.inicio),
                estadoInicio: diaInicio.estado,
                numeroDia: diaNovena.dia,
                fin: formatearFechaISO(estado.fin)
            };
        });
        expect(result).toEqual({
            inicio: "2026-05-17",
            estadoInicio: "en-curso",
            numeroDia: 9,
            fin: "2026-05-25"
        });
    });

    test("Inicio muestra las celebraciones del día y las novenas próximas", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("heading", { name: "Novenas próximas" })).toBeVisible();
        await expect(page.locator(".calendar-agenda-list")).toBeAttached();

        const programacion = await page.evaluate(() => {
            const agenda = obtenerNovenasCalendarioProximas(
                state.catalogo,
                new Date(2026, 11, 4),
                8
            );
            return agenda.map(item => ({
                id: item.novena.id,
                inicio: formatearFechaISO(item.estado.inicio),
                estado: item.estado.estado,
                dias: item.diasParaInicio
            }));
        });

        expect(programacion).toContainEqual({
            id: "virgen-de-guadalupe",
            inicio: "2026-12-04",
            estado: "en-curso",
            dias: 0
        });
    });
});


test.describe("Novenas marianas del 8 de diciembre", () => {
    test("mantiene La Purísima y la Inmaculada Concepción como novenas independientes", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(async () => {
            const catalog = await fetch("./data/catalog/maria.json").then(response => response.json());
            const ids = ["la-purisima", "inmaculada-concepcion"];
            const entries = ids.map(id => catalog.items.find(item => item.id === id));
            const contents = await Promise.all(entries.map(item =>
                fetch("./" + item.sourceFile).then(response => response.json())
            ));
            return {
                entries: entries.map(item => ({ id: item.id, feast: item.feast, image: item.image })),
                contents: contents.map(item => ({ id: item.id, days: item.days?.length, image: item.image }))
            };
        });
        expect(result.entries.map(item => item.id)).toEqual(["la-purisima", "inmaculada-concepcion"]);
        expect(result.entries.every(item => item.feast.day === 8 && item.feast.month === 12)).toBe(true);
        expect(result.contents.every(item => item.days === 9)).toBe(true);
        expect(result.contents[0].id).not.toBe(result.contents[1].id);
        expect(result.entries[1].image).toBe("assets/images/santos/inmaculada.webp");
    });
});

test.describe("Santo Rosario: recorrido único", () => {
    test("elimina la elección de modos y comienza al seleccionar un misterio", async ({ page }) => {
        await page.goto("/?ruta=rosario");
        await expect(page.getByRole("heading", { name: "Santo Rosario" })).toBeVisible();
        await expect(page.locator(".rosario-hero-image")).toBeVisible();
        await expect(page.locator(".rosario-hero-image")).toHaveAttribute("src", /santo-rosario-banner\.png/);
        await expect(page.locator("[data-rosario-mode]")).toHaveCount(0);
        await page.locator('[data-group="gozosos"] summary').click();
        await page.locator('[data-open-mystery="gozosos"][data-index="0"]').click();
        await expect(page.locator(".rosario-hail")).toContainText("Avemaría");
        await expect(page.locator("[data-start-mystery]")).toHaveCount(0);
        await expect(page.locator("[data-rosario-close]")).toHaveCount(0);
        await expect(page.locator(".rosario-bead")).toHaveCount(10);
        const progress = await page.evaluate(() =>
            JSON.parse(localStorage.getItem("adc-rosario-progress-v1") || "null")
        );
        expect(progress.groupId).toBe("gozosos");
        expect(progress.mysteryIndex).toBe(0);
        expect(progress.startedAt).toBeTruthy();
    });

    test("el avance y reinicio del misterio actualizan las diez cuentas", async ({ page }) => {
        await page.goto("/?ruta=rosario");
        await page.locator('[data-group="gozosos"] summary').click();
        await page.locator('[data-open-mystery="gozosos"][data-index="0"]').click();
        await page.locator('[data-count="1"]').click();
        await expect(page.locator(".rosario-bead.done")).toHaveCount(1);
        await page.locator("[data-reset]").click();
        await page.getByRole("button", { name: "Sí, reiniciar" }).click();
        await expect(page.locator(".rosario-bead.done")).toHaveCount(0);
        const progress = await page.evaluate(() =>
            JSON.parse(localStorage.getItem("adc-rosario-progress-v1") || "null")
        );
        expect(progress.decadeCount).toBe(0);
        expect(progress.completed).toEqual([]);
    });
    test("Biblioteca aplica la identidad editorial y conserva búsqueda y accesos en móvil", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/?ruta=biblioteca");

        const library = page.locator(".library-new");
        await expect(library).toBeVisible();
        await expect(library.locator(".library-hero .page-title")).toContainText("Biblioteca espiritual");
        await expect(library.locator(".library-today")).toBeVisible();
        await expect(library.locator(".library-action-card")).toHaveCount(4);
        await expect(library.locator("#library-search")).toBeVisible();

        const visual = await library.evaluate(element => {
            const heading = element.querySelector(".library-section-heading h3");
            const today = element.querySelector(".library-today-card");
            return {
                headingFont: heading ? getComputedStyle(heading).fontFamily : "",
                todayRadius: today ? getComputedStyle(today).borderRadius : "",
                horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth
            };
        });
        expect(visual.headingFont.toLowerCase()).toContain("georgia");
        expect(visual.todayRadius).not.toBe("0px");
        expect(visual.horizontalOverflow).toBe(false);

        await library.locator("#library-search").fill("san jose");
        await expect(library.locator("#library-list .library-result").first()).toBeVisible();
        await expect(library.locator("#library-list")).toContainText("San José");
    });

    test("Biblioteca admite imágenes con caracteres españoles y no muestra ayuda bajo el buscador", async ({ page }) => {
        await page.goto("/?ruta=biblioteca");
        const library = page.locator(".library-new");
        const search = library.locator("#library-search");
        const results = library.locator("#library-list");
        await expect(search).toBeVisible();
        await expect(results.locator(".library-search-hint")).toHaveCount(0);
        await expect(results).toBeEmpty();
        await search.fill("Laura Vicuña");
        const result = results.locator(".library-result").filter({ hasText: "Laura Vicuña" }).first();
        await expect(result).toBeVisible();
        const image = result.locator("img.library-result-image");
        await expect(image).toHaveAttribute("src", /beata_laura_vicuña\.webp/);
        await expect.poll(() => image.evaluate(element => element.complete && element.naturalWidth > 0)).toBe(true);
    });

    test("Biblioteca conserva contraste de superficies en modo oscuro", async ({ page }) => {
        await page.goto("/?ruta=biblioteca");
        await page.evaluate(() => {
            document.documentElement.dataset.theme = "oscuro";
            document.documentElement.classList.add("dark-preload");
        });

        const library = page.locator(".library-new");
        await expect(library).toBeVisible();
        const ink = await library.evaluate(element =>
            getComputedStyle(element).getPropertyValue("--library-ink").trim()
        );
        expect(ink).toBe("#e0ebf4");
    });

});



test.describe("Biblioteca: seguimiento de novenas y próximas celebraciones", () => {
    test("muestra todas las novenas activas y pausadas con sus acciones correspondientes", async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem("adc-progress", JSON.stringify({
                "san-jose": {
                    dia: 3, diaInicio: 1, diasVisitados: [1, 2],
                    iniciada: true, completada: false, pausada: false,
                    fechaInicio: "2026-12-01T12:00:00.000Z",
                    fecha: "2026-12-03T12:00:00.000Z",
                    historialCompletaciones: []
                },
                "santa-teresita-de-lisieux": {
                    dia: 4, diaInicio: 1, diasVisitados: [1, 2, 3],
                    iniciada: true, completada: false, pausada: true,
                    fechaInicio: "2026-11-01T12:00:00.000Z",
                    fechaPausa: "2026-11-04T12:00:00.000Z",
                    fecha: "2026-11-04T12:00:00.000Z",
                    historialCompletaciones: []
                },
                "santa-marta-de-betania": {
                    dia: 2, diaInicio: 1, diasVisitados: [1],
                    iniciada: true, completada: false, pausada: false,
                    fechaInicio: "2026-12-02T12:00:00.000Z",
                    fecha: "2026-12-02T12:00:00.000Z",
                    historialCompletaciones: []
                },
                "virgen-de-guadalupe": {
                    dia: 2, diaInicio: 1, diasVisitados: [1],
                    iniciada: true, completada: false, pausada: true,
                    fechaInicio: "2026-11-02T12:00:00.000Z",
                    fechaPausa: "2026-11-03T12:00:00.000Z",
                    fecha: "2026-11-03T12:00:00.000Z",
                    historialCompletaciones: []
                }
            }));
        });
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/?ruta=biblioteca");

        const rows = page.locator(".library-follow-item");
        await expect(rows).toHaveCount(4);
        await expect(page.locator(".library-section-description").first()).toContainText("2 activas · 2 en pausa");
        await expect(rows.filter({ hasText: "San José" }).locator('[data-action="continue-novena"]')).toHaveText("Continuar");
        await expect(rows.filter({ hasText: "Santa Teresita de Lisieux" }).locator('[data-action="resume-novena"]')).toHaveText("Reanudar");
        await expect(rows.filter({ hasText: "Santa Teresita de Lisieux" })).toContainText("Retomas en el día 4");
        await expect(rows.locator('[data-action="abandon-novena"]')).toHaveCount(4);
        await expect(rows.locator(".library-follow-image")).toHaveCount(4);
        await expect(rows.locator(".library-follow-image").first()).toHaveAttribute("src", /assets/);
        await expect(rows.locator(".library-follow-progress")).toHaveCount(4);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        expect(overflow).toBe(false);
    });

    test("muestra la celebración próxima con su fecha y ámbito documentado", async ({ page }) => {
        await page.clock.install({ time: new Date("2026-12-17T12:00:00") });
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/?ruta=biblioteca");
        await page.evaluate(() => {
            state.configuracion.region = "CL";
            document.getElementById("view").innerHTML = renderBiblioteca();
        });

        const upcoming = page.locator(".library-upcoming-item");
        const andacollo = upcoming.filter({ hasText: "Nuestra Señora del Rosario de Andacollo" });
        await expect(andacollo).toBeVisible();
        await expect(page.locator("#library-next-title")).toHaveText("Próximas celebraciones");
        await expect(andacollo).toContainText("Celebración litúrgica · Solemnidad");
        await expect(andacollo).toContainText("En 9 días · 26 de diciembre");
        await expect(andacollo).toContainText("Ámbito: Arquidiócesis de La Serena");
        await expect(andacollo.locator(".library-upcoming-button")).toHaveText("Ver novena");
        await expect(andacollo.locator(".library-upcoming-button")).toHaveAttribute("data-action", "open-novena");
        await expect(andacollo.locator(".library-upcoming-image")).toBeVisible();
        await expect(andacollo.locator(".library-upcoming-image")).toHaveAttribute("src", /assets/);
    });

    test("dejar de rezar desde Biblioteca pide confirmación y actualiza el listado", async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem("adc-progress", JSON.stringify({
                "san-jose": {
                    dia: 2, diaInicio: 1, diasVisitados: [1],
                    iniciada: true, completada: false, pausada: false,
                    fechaInicio: "2026-12-01T12:00:00.000Z",
                    fecha: "2026-12-02T12:00:00.000Z",
                    historialCompletaciones: []
                }
            }));
        });
        await page.goto("/?ruta=biblioteca");
        await page.locator('.library-follow-item [data-action="abandon-novena"]').click();
        await expect(page.getByText(/¿Quieres dejar de rezar esta novena/)).toBeVisible();
        await page.locator('[data-action="confirm-abandon-novena"]').click();
        await expect(page.locator(".library-continuity")).toHaveCount(0);
        const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("adc-progress") || "{}"));
        expect(saved["san-jose"].iniciada).toBe(false);
    });
    test("muestra el avance rezado y confirma el marcado del día de forma accesible", async ({ page }) => {
        await page.goto("/?ruta=dia&novena=san-jose&dia=6");

        const progress = page.locator(".novena-reading-progress");
        const meter = progress.getByRole("progressbar", { name: "Progreso de la novena" });
        await expect(progress).toContainText("0 de 9 días rezados");
        await expect(meter).toHaveAttribute("value", "0");
        await expect(meter).toHaveAttribute("max", "9");

        await page.getByRole("button", { name: "Marcar día como rezado" }).click();

        await expect(page.locator(".prayer-day-status[role=\"status\"]")).toContainText("Día marcado como rezado.");
        await expect(progress).toContainText("1 de 9 días rezados");
        await expect(meter).toHaveAttribute("value", "1");

        await page.reload();
        await expect(page.locator(".prayer-day-status[role=\"status\"]")).toContainText("Este día ya está marcado como rezado.");
        await expect(progress).toContainText("1 de 9 días rezados");
    });

});


test.describe("Adaptador de eventos de calendario", () => {
    test("normaliza feast heredado sin inferir tipo ni ámbito y conserva el objeto original", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const feast = { movable: true, type: "lunes-pentecostes", text: "Lunes de Pentecostés" };
            const contenido = { id: "rocio", name: "Nuestra Señora del Rocío", sourceFile: "data/rocio.json", feast };
            const eventos = normalizarEventosCalendario(contenido);
            eventos[0].legacyFeast.text = "texto modificado";
            return {
                type: eventos[0].type,
                scope: eventos[0].scope,
                dateRule: eventos[0].dateRule ?? null,
                legacyText: eventos[0].legacyFeast.text,
                originalText: contenido.feast.text,
                schedulesNovena: eventos[0].schedulesNovena
            };
        });
        expect(result).toEqual({
            type: "legacy-unknown",
            scope: { type: "unknown" },
            dateRule: null,
            legacyText: "texto modificado",
            originalText: "Lunes de Pentecostés",
            schedulesNovena: true
        });
    });

    test("resuelve una regla fija y rechaza fechas imposibles", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => ({
            valida: formatearFechaISO(obtenerFechaEventoCalendario({
                type: "liturgical",
                dateRule: { type: "fixed", day: 19, month: 3 }
            }, 2027)),
            invalida: obtenerFechaEventoCalendario({
                type: "liturgical",
                dateRule: { type: "fixed", day: 31, month: 2 }
            }, 2027)
        }));
        expect(result).toEqual({ valida: "2027-03-19", invalida: null });
    });

    test("resuelve reglas relativas a Pascua y ordinales de día de semana", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => ({
            pascua: formatearFechaISO(obtenerFechaEventoCalendario({
                type: "liturgical",
                dateRule: { type: "easter-relative", offsetDays: 49 }
            }, 2026)),
            ordinal: formatearFechaISO(obtenerFechaEventoCalendario({
                type: "public",
                dateRule: { type: "nth-weekday", month: 5, weekday: 0, occurrence: 2, offsetDays: -1 }
            }, 2026)),
            cruceAnio: formatearFechaISO(obtenerFechaEventoCalendario({
                type: "public",
                dateRule: { type: "nth-weekday", month: 1, weekday: 0, occurrence: 1, offsetDays: -3 }
            }, 2027))
        }));
        expect(result).toEqual({ pascua: "2026-05-24", ordinal: "2026-05-09", cruceAnio: "2026-12-31" });
    });

    test("separa la fiesta litúrgica y la celebración pública de Desamparados", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(async () => {
            const response = await fetch("./data/nuestra-senora-de-los-desamparados.json");
            const contenido = await response.json();
            const eventos = normalizarEventosCalendario(contenido);
            return {
                fechas: eventos.map(evento => formatearFechaISO(
                    obtenerFechaEventoCalendario(evento, 2026)
                )),
                tipos: eventos.map(evento => evento.type),
                rangos: eventos.map(evento => evento.rank),
                programadores: eventos.filter(evento => evento.schedulesNovena).map(evento => evento.id),
                cantidadVisibles: eventos.filter(evento => evento.displayInCalendar).length
            };
        });
        expect(result).toEqual({
            fechas: ["2026-05-09", "2026-05-10"],
            tipos: ["liturgical", "public"],
            rangos: [null, null],
            programadores: ["desamparados-valencia-public-sunday"],
            cantidadVisibles: 2
        });
    });


    test("migra Andacollo y Las Lajas a eventos particulares sin perder la programación heredada", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(async () => {
            const [andacolloResponse, lajasResponse] = await Promise.all([
                fetch("./data/nuestra-senora-del-rosario-de-andacollo.json"),
                fetch("./data/nuestra-senora-del-rosario-de-las-lajas.json")
            ]);
            const andacollo = await andacolloResponse.json();
            const lajas = await lajasResponse.json();
            const andacolloEvents = normalizarEventosCalendario(andacollo);
            const lajasEvents = normalizarEventosCalendario(lajas);
            return {
                andacollo: {
                    dates: andacolloEvents.map(evento => formatearFechaISO(obtenerFechaEventoCalendario(evento, 2027))),
                    scope: andacolloEvents[0].scope.type,
                    rank: andacolloEvents[0].rank,
                    sourceIds: andacolloEvents[0].sourceIds,
                    scheduler: obtenerEventoProgramadorNovena(andacollo)?.id
                },
                lajas: {
                    dates: lajasEvents.map(evento => formatearFechaISO(obtenerFechaEventoCalendario(evento, 2027))),
                    types: lajasEvents.map(evento => evento.type),
                    scopes: lajasEvents.map(evento => evento.scope.type),
                    ranks: lajasEvents.map(evento => evento.rank),
                    scheduler: obtenerEventoProgramadorNovena(lajas)?.id,
                    visibleCount: lajasEvents.filter(evento => evento.displayInCalendar).length
                },
                legacyFeastDates: {
                    andacollo: formatearFechaISO(obtenerFechaEventoCalendario({ type: "legacy-unknown", legacyFeast: andacollo.feast }, 2027)),
                    lajas: formatearFechaISO(obtenerFechaEventoCalendario({ type: "legacy-unknown", legacyFeast: lajas.feast }, 2027))
                }
            };
        });
        expect(result).toEqual({
            andacollo: {
                dates: ["2027-12-26"],
                scope: "diocesan",
                rank: "Solemnidad",
                sourceIds: ["archdiocese-la-serena-andacollo-solemnity-2017"],
                scheduler: "andacollo-archdiocese-solemnity-dec-26"
            },
            lajas: {
                dates: ["2027-09-15", "2027-09-16"],
                types: ["pastoral", "pastoral"],
                scopes: ["local", "local"],
                ranks: [null, null],
                scheduler: "lajas-vigil-sep-15",
                visibleCount: 2
            },
            legacyFeastDates: { andacollo: "2027-12-26", lajas: "2027-09-15" }
        });
    });

    test("solo permite un evento programador de novena y mantiene la fecha heredada", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const legacy = { id: "rocio", sourceFile: "data/rocio.json", feast: { movable: true, text: "Lunes de Pentecostés" } };
            const explicit = {
                id: "desamparados",
                calendarEvents: [
                    { id: "liturgica", type: "liturgical", dateRule: { type: "fixed", day: 9, month: 5 }, schedulesNovena: false },
                    { id: "publica", type: "public", dateRule: { type: "fixed", day: 10, month: 5 }, schedulesNovena: true }
                ]
            };
            const sinNovena = { id: "perfil-sin-novena", feast: { day: 1, month: 1 } };
            const duplicado = {
                calendarEvents: [
                    { id: "uno", schedulesNovena: true },
                    { id: "dos", schedulesNovena: true }
                ]
            };
            return {
                legacy: formatearFechaISO(obtenerFechaProgramacionNovena(legacy, 2026)),
                explicit: formatearFechaISO(obtenerFechaProgramacionNovena(explicit, 2026)),
                sinNovena: normalizarEventosCalendario(sinNovena)[0].schedulesNovena,
                duplicado: obtenerEventoProgramadorNovena(duplicado)
            };
        });
        expect(result).toEqual({
            legacy: "2026-05-25",
            explicit: "2026-05-10",
            sinNovena: false,
            duplicado: null
        });
    });
});

test.describe("Migración de agenda de Inicio al adaptador de calendario", () => {
    test("conserva el estado y las fechas de novena heredadas en fechas representativas", async ({ page }) => {
        await page.goto("/");
        const resultados = await page.evaluate(() => {
            const contenidos = [
                { id: "lunes-pentecostes", sourceFile: "data/rocio.json", feast: { movable: true, type: "lunes-pentecostes", text: "Lunes de Pentecostés" } },
                { id: "fecha-fija", sourceFile: "data/san-jose.json", feast: { day: 19, month: 3 } },
                { id: "domingo-ordinal", sourceFile: "data/divino-nino.json", feast: { movable: true, text: "Primer domingo de septiembre" } }
            ];
            const fechas = [
                new Date(2026, 4, 16),
                new Date(2026, 4, 25),
                new Date(2026, 4, 26),
                new Date(2026, 2, 11),
                new Date(2026, 8, 1),
                new Date(2026, 11, 30)
            ];

            return contenidos.flatMap(contenido => fechas.map(fecha => {
                const anterior = obtenerDiaProgramadoNovena(contenido.feast, fecha);
                const nuevo = obtenerEstadoProgramacionNovena(contenido, fecha);
                const serializar = estado => estado ? {
                    estado: estado.estado,
                    dia: estado.dia,
                    inicio: formatearFechaISO(estado.inicio),
                    fin: formatearFechaISO(estado.fin)
                } : null;
                return {
                    id: contenido.id,
                    fecha: formatearFechaISO(fecha),
                    anterior: serializar(anterior),
                    nuevo: serializar(nuevo)
                };
            }));
        });

        for (const resultado of resultados) {
            expect(resultado.nuevo, resultado.id + " · " + resultado.fecha).toEqual(resultado.anterior);
        }
    });

});

test.describe("Inicio distingue eventos visibles y eventos que programan novenas", () => {
    test("muestra celebraciones visibles aunque no programen la novena", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const catalogo = [
                {
                    id: "celebracion-visible",
                    name: "Nombre del registro",
                    calendarEvents: [
                        {
                            id: "liturgica",
                            type: "liturgical",
                            label: "Celebración litúrgica",
                            dateRule: { type: "fixed", day: 19, month: 3 },
                            displayInCalendar: true,
                            schedulesNovena: false
                        },
                        {
                            id: "memoria",
                            type: "liturgical",
                            label: "Memoria propia",
                            dateRule: { type: "fixed", day: 19, month: 3 },
                            displayInCalendar: true,
                            schedulesNovena: false
                        },
                        {
                            id: "interno",
                            type: "internal",
                            dateRule: { type: "fixed", day: 19, month: 3 },
                            displayInCalendar: false,
                            schedulesNovena: true
                        }
                    ]
                },
                {
                    id: "evento-oculto",
                    name: "Evento no visible",
                    calendarEvents: [{
                        id: "oculto",
                        type: "internal",
                        dateRule: { type: "fixed", day: 19, month: 3 },
                        displayInCalendar: false,
                        schedulesNovena: true
                    }]
                }
            ];
            return obtenerCelebracionesDelDia(catalogo, new Date(2027, 2, 19))
                .map(item => ({
                    id: item.id,
                    eventId: item.calendarEventId,
                    name: item.name
                }));
        });
        expect(result).toEqual([
            { id: "celebracion-visible", eventId: "liturgica", name: "Celebración litúrgica" },
            { id: "celebracion-visible", eventId: "memoria", name: "Memoria propia" }
        ]);
    });
});


test.describe("Consumidores de novena con eventos de calendario", () => {
    test("resuelve el día inicial desde calendarEvents sin depender de feast", async ({ page }) => {
        await page.goto("/");
        const dia = await page.evaluate(() => {
            const hoy = new Date();
            const contenido = {
                id: "novena-evento-moderno",
                calendarEvents: [{
                    id: "inicio-novena",
                    type: "devotional",
                    dateRule: {
                        type: "fixed",
                        day: hoy.getDate(),
                        month: hoy.getMonth() + 1
                    },
                    displayInCalendar: false,
                    schedulesNovena: true
                }]
            };

            state.novenaActual = {
                novena: { days: 9 },
                days: Array.from({ length: 9 }, (_, index) => ({
                    day: index + 1
                }))
            };

            return obtenerDiaInicialPorCalendario(contenido);
        });

        expect(dia).toBe(9);
    });
});


test.describe("Presentación de eventos múltiples de calendario", () => {
    test("presenta todas las celebraciones visibles sin confundir el evento programador", async ({ page }) => {
        await page.goto("/");
        const resultado = await page.evaluate(() => {
            const contenido = {
                id: "desamparados",
                name: "Nuestra Señora de los Desamparados",
                calendarEvents: [
                    {
                        id: "fecha-liturgica",
                        type: "liturgical",
                        label: "Fiesta litúrgica propia",
                        dateRule: { type: "fixed", day: 9, month: 5 },
                        scope: { type: "particular", region: "Valencia" },
                        displayInCalendar: true,
                        schedulesNovena: false
                    },
                    {
                        id: "celebracion-publica",
                        type: "public",
                        label: "Celebración pública",
                        dateRule: { type: "fixed", day: 10, month: 5 },
                        scope: { type: "local", region: "Valencia" },
                        displayInCalendar: true,
                        schedulesNovena: true
                    },
                    {
                        id: "nota-interna",
                        type: "pastoral",
                        label: "Nota interna",
                        dateRule: { type: "fixed", day: 11, month: 5 },
                        displayInCalendar: false,
                        schedulesNovena: false
                    }
                ]
            };

            return {
                resumen: obtenerResumenEventosCalendario(contenido, 2027)
                    .map(evento => ({ id: evento.id, texto: evento.texto })),
                texto: obtenerTextoCelebracionesCalendario(contenido, 2027),
                programador: obtenerEventoProgramadorNovena(contenido)?.id
            };
        });

        expect(resultado.resumen).toEqual([
            { id: "fecha-liturgica", texto: "Fiesta litúrgica propia · 9 de mayo" },
            { id: "celebracion-publica", texto: "Celebración pública · 10 de mayo" }
        ]);
        expect(resultado.texto).toContain("Fiesta litúrgica propia · 9 de mayo");
        expect(resultado.texto).toContain("Celebración pública · 10 de mayo");
        expect(resultado.programador).toBe("celebracion-publica");
    });

    test("mantiene el texto de celebración de registros heredados", async ({ page }) => {
        await page.goto("/");
        const texto = await page.evaluate(() => obtenerTextoCelebracionesCalendario({
            id: "registro-heredado",
            name: "Registro heredado",
            feast: { day: 13, month: 5, text: "13 de mayo" }
        }, 2027));

        expect(texto).toBe("13 de mayo");
    });
});


test.describe("Regresiones de visibilidad y búsqueda de eventos", () => {
    test("no recupera feast heredado cuando el calendario explícito oculta sus eventos", async ({ page }) => {
        await page.goto("/");
        const resultado = await page.evaluate(() => {
            const item = {
                id: "evento-oculto",
                feast: { day: 13, month: 5, text: "13 de mayo" },
                calendarEvents: [{
                    id: "oculto",
                    type: "public",
                    label: "Celebración privada",
                    dateRule: { type: "fixed", day: 13, month: 5 },
                    displayInCalendar: false,
                    schedulesNovena: false
                }]
            };
            return {
                texto: obtenerTextoCelebracionesCalendario(item, 2027),
                busqueda: obtenerTextoBusquedaCatalogo(item)
            };
        });
        expect(resultado.texto).toBe("");
        expect(resultado.busqueda).not.toContain("13 de mayo");
        expect(resultado.busqueda).not.toContain("celebración privada");
    });

    test("encuentra fechas visibles con formato numérico DD/MM", async ({ page }) => {
        await page.goto("/");
        const coincide = await page.evaluate(() => {
            const item = {
                id: "evento-numerico",
                calendarEvents: [{
                    id: "fecha-visible",
                    type: "public",
                    label: "Celebración",
                    dateRule: { type: "fixed", day: 9, month: 5 },
                    displayInCalendar: true,
                    schedulesNovena: false
                }]
            };
            return obtenerTextoBusquedaCatalogo(item).includes("09/05");
        });
        expect(coincide).toBe(true);
    });

    test("calcula la fecha del resumen en el año solicitado", async ({ page }) => {
        await page.goto("/");
        const resultado = await page.evaluate(() => {
            const item = {
                id: "evento-movil",
                calendarEvents: [{
                    id: "segundo-domingo",
                    type: "public",
                    label: "Celebración móvil",
                    dateRule: { type: "nth-weekday", month: 5, weekday: 0, occurrence: 2 },
                    displayInCalendar: true,
                    schedulesNovena: true
                }]
            };
            return obtenerResumenEventosCalendario(item, 2028)[0].fecha.toISOString().slice(0, 10);
        });
        expect(resultado).toBe("2028-05-14");
    });
});


test.describe("Búsqueda global respeta visibilidad de calendario", () => {
    test("no indexa fecha ni texto heredado cuando los eventos explícitos están ocultos", async ({ page }) => {
        await page.goto("/");
        const resultado = await page.evaluate(() => {
            const item = {
                id: "evento-oculto-global",
                name: "Registro de prueba",
                feast: { day: 13, month: 5, text: "13 de mayo" },
                calendarEvents: [{
                    id: "oculto",
                    label: "Celebración privada",
                    dateRule: { type: "fixed", day: 13, month: 5 },
                    displayInCalendar: false,
                    schedulesNovena: false
                }]
            };
            return {
                mes: buscarNovenas([item], "mayo").length,
                fecha: buscarNovenas([item], "13/05").length,
                texto: buscarNovenas([item], "celebración privada").length,
                indiceMes: obtenerTextoBusquedaCatalogo(item).includes("mayo"),
                indiceFecha: obtenerTextoBusquedaCatalogo(item).includes("13/05")
            };
        });
        expect(resultado).toEqual({
            mes: 0,
            fecha: 0,
            texto: 0,
            indiceMes: false,
            indiceFecha: false
        });
    });

    test("mantiene búsquedas por mes y fecha de eventos visibles", async ({ page }) => {
        await page.goto("/");
        const resultado = await page.evaluate(() => {
            const item = {
                id: "evento-visible-global",
                name: "Registro visible",
                calendarEvents: [{
                    id: "visible",
                    label: "Celebración pública",
                    dateRule: { type: "fixed", day: 9, month: 5 },
                    displayInCalendar: true,
                    schedulesNovena: false
                }]
            };
            return {
                mes: buscarNovenas([item], "mayo").length,
                fecha: obtenerTextoBusquedaCatalogo(item).includes("09/05"),
                fechaGlobal: buscarNovenas([item], "09/05").length,
                fechaNatural: buscarNovenas([item], "9 de mayo").length,
                texto: buscarNovenas([item], "celebración pública").length
            };
        });
        expect(resultado).toEqual({
            mes: 1,
            fecha: true,
            fechaGlobal: 1,
            fechaNatural: 1,
            texto: 1
        });
    });
});

test.describe("Calendario móvil — matriz multianual B2.9.3", () => {
    test("resuelve las seis reglas móviles de 2024 a 2030 sin desplazamientos", async ({ page }) => {
        await page.goto("/");
        const result = await page.evaluate(() => {
            const casos = {
                desamparados: { movable: true, text: "Segundo domingo de mayo" },
                rocio: { movable: true, type: "lunes-pentecostes", text: "Lunes de Pentecostés" },
                divinaMisericordia: { movable: true, text: "II Domingo de Pascua — Domingo de la Divina Misericordia" },
                espirituSanto: { movable: true, text: "Domingo de Pentecostés" },
                sagradoCorazon: { movable: true, text: "Solemnidad del Sagrado Corazón de Jesús — viernes después de la Solemnidad del Corpus Christi" },
                divinoNino: { movable: true, text: "Fiesta del Divino Niño Jesús en el Santuario del 20 de Julio — primer domingo de septiembre" }
            };
            const resultado = {};
            for (let anio = 2024; anio <= 2030; anio += 1) {
                resultado[anio] = Object.fromEntries(
                    Object.entries(casos).map(([id, feast]) => [
                        id,
                        formatearFechaISO(obtenerFechaFestividad(feast, anio))
                    ])
                );
            }
            return resultado;
        });

        expect(result).toEqual({
            "2024": {
                desamparados: "2024-05-12",
                rocio: "2024-05-20",
                divinaMisericordia: "2024-04-07",
                espirituSanto: "2024-05-19",
                sagradoCorazon: "2024-06-07",
                divinoNino: "2024-09-01"
            },
            "2025": {
                desamparados: "2025-05-11",
                rocio: "2025-06-09",
                divinaMisericordia: "2025-04-27",
                espirituSanto: "2025-06-08",
                sagradoCorazon: "2025-06-27",
                divinoNino: "2025-09-07"
            },
            "2026": {
                desamparados: "2026-05-10",
                rocio: "2026-05-25",
                divinaMisericordia: "2026-04-12",
                espirituSanto: "2026-05-24",
                sagradoCorazon: "2026-06-12",
                divinoNino: "2026-09-06"
            },
            "2027": {
                desamparados: "2027-05-09",
                rocio: "2027-05-17",
                divinaMisericordia: "2027-04-04",
                espirituSanto: "2027-05-16",
                sagradoCorazon: "2027-06-04",
                divinoNino: "2027-09-05"
            },
            "2028": {
                desamparados: "2028-05-14",
                rocio: "2028-06-05",
                divinaMisericordia: "2028-04-23",
                espirituSanto: "2028-06-04",
                sagradoCorazon: "2028-06-23",
                divinoNino: "2028-09-03"
            },
            "2029": {
                desamparados: "2029-05-13",
                rocio: "2029-05-21",
                divinaMisericordia: "2029-04-08",
                espirituSanto: "2029-05-20",
                sagradoCorazon: "2029-06-08",
                divinoNino: "2029-09-02"
            },
            "2030": {
                desamparados: "2030-05-12",
                rocio: "2030-06-10",
                divinaMisericordia: "2030-04-28",
                espirituSanto: "2030-06-09",
                sagradoCorazon: "2030-06-28",
                divinoNino: "2030-09-01"
            }
        });
    });

test.describe("Calendario mariano: fechas y rangos territoriales", () => {
    test("conserva fechas, rangos y ámbitos particulares en catálogo y fichas", async ({ page }) => {
        await page.goto("/");
        const resultado = await page.evaluate(async () => {
            const catalogo = await fetch("./data/catalog/maria.json").then(response => response.json());
            const ids = [
                "santa-maria-la-antigua",
                "nuestra-senora-reina-de-la-paz",
                "nuestra-senora-de-la-divina-providencia",
                "nuestra-senora-de-la-almudena",
                "virgen-del-valle",
                "virgen-de-chiquinquira-de-maracaibo",
                "nuestra-senora-de-covadonga",
                "virgen-de-montserrat"
            ];
            const salida = [];
            for (const id of ids) {
                const item = catalogo.items.find(entry => entry.id === id);
                const contenido = await fetch("./" + item.sourceFile).then(response => response.json());
                const eventos = normalizarEventosCalendario(contenido);
                const evento = eventos[0];
                salida.push({
                    id,
                    concordante: JSON.stringify(item.calendarEvents) === JSON.stringify(contenido.calendarEvents),
                    fecha: formatearFechaISO(obtenerFechaEventoCalendario(evento, 2027)),
                    tipo: evento.type,
                    ambito: evento.scope.type,
                    rango: evento.rank,
                    programaNovena: evento.schedulesNovena,
                    rangoRaiz: contenido.liturgicalRank ?? null
                });
            }
            return salida;
        });
        expect(resultado).toEqual([
            { id: "santa-maria-la-antigua", concordante: true, fecha: "2027-09-09", tipo: "liturgical", ambito: "particular", rango: "Solemnidad", programaNovena: true, rangoRaiz: null },
            { id: "nuestra-senora-reina-de-la-paz", concordante: true, fecha: "2027-11-21", tipo: "liturgical", ambito: "particular", rango: "Solemnidad", programaNovena: true, rangoRaiz: null },
            { id: "nuestra-senora-de-la-divina-providencia", concordante: true, fecha: "2027-11-19", tipo: "liturgical", ambito: "particular", rango: "Solemnidad", programaNovena: true, rangoRaiz: null },
            { id: "nuestra-senora-de-la-almudena", concordante: true, fecha: "2027-11-09", tipo: "liturgical", ambito: "diocesan", rango: "Solemnidad", programaNovena: true, rangoRaiz: null },
            { id: "virgen-del-valle", concordante: true, fecha: "2027-09-08", tipo: "liturgical", ambito: "particular", rango: "Fiesta", programaNovena: true, rangoRaiz: null },
            { id: "virgen-de-chiquinquira-de-maracaibo", concordante: true, fecha: "2027-11-18", tipo: "liturgical", ambito: "diocesan", rango: "Solemnidad", programaNovena: true, rangoRaiz: null },
            { id: "nuestra-senora-de-covadonga", concordante: true, fecha: "2027-09-08", tipo: "liturgical", ambito: "particular", rango: "Solemnidad", programaNovena: true, rangoRaiz: null },
            { id: "virgen-de-montserrat", concordante: true, fecha: "2027-04-27", tipo: "liturgical", ambito: "particular", rango: "Solemnidad", programaNovena: true, rangoRaiz: null }
        ]);
    });

    test("El Quinche y Andacollo no dependen de rangos heredados de nivel raíz", async ({ page }) => {
        await page.goto("/");
        const resultado = await page.evaluate(async () => {
            const rutas = ["data/virgen-de-el-quinche.json", "data/nuestra-senora-del-rosario-de-andacollo.json"];
            const fichas = await Promise.all(rutas.map(ruta => fetch("./" + ruta).then(response => response.json())));
            return fichas.map(ficha => {
                const evento = normalizarEventosCalendario(ficha)[0];
                return {
                    id: ficha.id,
                    rangoRaiz: ficha.liturgicalRank ?? null,
                    rangoEvento: evento.rank,
                    ambito: evento.scope.type,
                    fecha: formatearFechaISO(obtenerFechaEventoCalendario(evento, 2027))
                };
            });
        });
        expect(resultado).toEqual([
            { id: "virgen-de-el-quinche", rangoRaiz: null, rangoEvento: null, ambito: "diocesan", fecha: "2027-11-21" },
            { id: "nuestra-senora-del-rosario-de-andacollo", rangoRaiz: null, rangoEvento: "Solemnidad", ambito: "diocesan", fecha: "2027-12-26" }
        ]);
    });
});

});
