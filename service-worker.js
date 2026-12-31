async function limitarCacheImagenes(cache) {
    const requests = await cache.keys();
    const imageRequests = requests.filter(request =>
        new URL(request.url).pathname.includes("/assets/images/")
    );
    const excess = imageRequests.length - MAX_RUNTIME_IMAGE_CACHE_ENTRIES;
    if (excess <= 0) return;

    // Cache.keys() mantiene el orden de las entradas: se retiran primero
    // las imágenes más antiguas y se conservan recursos ajenos a imágenes.
    await Promise.all(
        imageRequests.slice(0, excess).map(request => cache.delete(request))
    );
}

function guardarImagenEnCache(cache, request, response) {
    const operation = runtimeImageCacheWriteQueue.then(async () => {
        await cache.put(request, response);
        await limitarCacheImagenes(cache);
    });
    // Un fallo no bloquea las escrituras posteriores.
    runtimeImageCacheWriteQueue = operation.catch(() => undefined);
    return operation;
}

// Un fallo de lectura de Cache Storage debe tratarse como cache miss:
// la petición todavía puede resolverse correctamente desde la red.
async function buscarEnCache(request) {
    try {
        // Prioriza siempre la caché de la versión activa. Las cachés antiguas
        // pueden permanecer si su eliminación falla y nunca deben ocultar
        // una respuesta más reciente guardada por este Service Worker.
        const currentCache = await caches.open(CACHE_NAME);
        const currentResponse = await currentCache.match(request);
        if (currentResponse) {
            return currentResponse;
        }

        // Solo se consulta el conjunto de cachés como respaldo cuando la
        // versión activa no contiene el recurso (por ejemplo, datos offline
        // que aún no se han podido migrar).
        return await caches.match(request);
    } catch {
        return undefined;
    }
}
self.addEventListener("message", event => {
    if (event.data?.type === "SKIP_WAITING") {
        self.skipWaiting();
    }
});

/* ==========================================
   AMIGOS DEL CIELO
   SERVICE WORKER
========================================== */

const CACHE_PREFIX = "amigos-del-cielo-";
const CACHE_NAME = "amigos-del-cielo-v510";
const MAX_RUNTIME_IMAGE_CACHE_ENTRIES = 160;
let runtimeImageCacheWriteQueue = Promise.resolve();

const APP_SHELL = [
    "./",
    "./index.html",
    "./manifest.json",
    "./js/services/themePreload.js",
    "./css/09-experiencia-oracion.css?v=8",
    "./css/10-navegacion-v19.css?v=395",
    "./css/11-mobile-layout-fix.css?v=360",
    "./css/12-calendario-liturgico.css?v=365",
    "./css/13-escritos-espirituales.css?v=380",
    "./css/14-identidad-visual-v20.css?v=392",
    "./js/services/escritosService.js?v=373",
    "./js/render/novena/escritos.js?v=373",
    "./data/escritos.json",
    "./js/services/readingExperience.js?v=5",
    "./js/services/rosarioService.js?v=4",
    "./js/render/home/rosario.js?v=11",
    "./data/rosario.json",
    "./css/15-santo-rosario.css?v=9",
    "./css/16-microinteracciones.css?v=1",
    "./css/17-biblioteca-layout.css?v=1",
    "./css/18-experiencia-visual.css?v=1",
    "./css/19-identidad-unificada.css?v=1",
    "./css/20-rosario-portada.css?v=421",
    "./css/21-modernizacion-ui.css?v=424",
    "./css/22-dark-mode-refinement.css?v=427",
    "./css/23-configuracion-header-armonizados.css?v=7",
    "./css/24-pulido-microinteracciones.css?v=2",
    "./css/25-scroll-reveal.css?v=3",
    "./css/26-mi-camino-redesign.css?v=2",
    "./css/27-inicio-agenda-continuidad.css?v=1",
    "./css/28-biblioteca-mosaico.css?v=1",
    "./css/29-santos-galeria.css?v=2",
    "./css/30-patronazgos-virtudes.css?v=5",
    "./css/31-acciones-novena.css?v=7",
    "./css/32-navegacion-inferior-editorial.css?v=1",
    "./css/33-biblioteca-identidad-editorial.css?v=1",
    "./css/34-biblioteca-tarjetas-visuales.css?v=2",
    "./css/35-inspiracion-identidad.css?v=1",
    "./css/36-inspiracion-pulido-final.css?v=2",
    "./css/37-accesibilidad-wcag.css?v=13",
    "./css/38-ios-layout-stability.css?v=1",
    "./css/39-pwa-status.css?v=2",
    "./css/40-recordatorios.css?v=1",
    "./js/services/headerMotion.js?v=428",
    "./js/services/scrollReveal.js?v=3",
    "./js/services/lecturasBiblicasService.js?v=378",
    "./js/services/acompanamientoEspiritualService.js?v=379",
    "./data/san-juan-pablo-ii.json",
    "./data/san-maximiliano-maria-kolbe.json",
    "./data/santa-monica.json",
    "./data/santa-bernardita-soubirous.json",
    "./data/santa-clara-de-asis.json",
    "./data/san-charbel-makhlouf.json",
    "./data/santa-marta-de-betania.json",
    "./data/santa-teresa-de-calcuta.json",
    "./data/san-francisco-javier.json",
    "./data/san-luis-gonzaga.json",
    "./data/santa-lucia-de-siracusa.json",
    "./data/santa-cecilia.json",
    "./data/santa-barbara.json",
    "./data/san-roque.json",
    "./data/san-pancracio.json",
    "./data/san-patricio.json",
    "./data/san-pedro-apostol.json",
    "./data/san-pablo-apostol.json",
    "./data/santiago-apostol.json",
    "./data/roadmap-hispanohablante.json",
    "./data/catalogo-expansion-hispanohablante.json",
    "./data/catalog/santos.json",
    "./data/catalog/beatos.json",
    "./data/catalog/maria.json",
    "./data/catalog/devociones.json",
    "./data/catalog/index.json",
    "./data/oraciones.json",
    "./data/calendar-sources.json",
    "./data/catalog/paises.json",
    "./data/beata-clara-fey.json",
    "./data/beata-chiara-luce-badano.json",
    "./data/beato-michael-mcgivney.json",
    "./data/beato-padre-marianito.json",
    "./data/beato-ceferino-namuncura.json",
    "./data/beata-ana-de-los-angeles-monteagudo.json",
    "./data/beata-laura-vicuna.json",
    "./data/beata-guadalupe-ortiz-de-landazuri.json",
    "./data/divina-misericordia.json",
    "./data/espiritu-santo.json",
    "./data/sagrado-corazon-de-jesus.json",
    "./data/divino-nino-jesus.json",
    "./data/santo-nino-de-atocha.json",
    "./data/santos-arcangeles.json",
    "./data/santos-cosme-y-damian.json",
    "./data/senor-de-los-milagros-de-buga.json",
    "./data/senor-de-los-milagros-peru.json",
    "./data/virgen-de-guadalupe.json",
    "./data/virgen-del-carmen.json",
    "./data/virgen-de-fatima.json",
    "./data/virgen-de-lourdes.json",
    "./data/santo-tomas-de-aquino.json",
    "./data/santa-margarita-maria-alacoque.json",
    "./data/san-jose.json",
    "./data/san-antonio-de-padua.json",
    "./data/san-agustin-de-hipona.json",
    "./data/san-benito-abad.json",
    "./data/san-francisco-de-asis.json",
    "./data/san-ignacio-de-loyola.json",
    "./data/san-juan-bosco.json",
        "./data/santo-domingo-savio.json",
    "./data/san-juan-bautista.json",
    "./data/san-martin-de-porres.json",
    "./data/san-pio-de-pietrelcina.json",
    "./data/san-pedro-claver.json",
    "./data/san-camilo-de-lelis.json",
    "./data/san-carlo-acutis.json",
    "./data/san-cayetano.json",
    "./data/san-expedito.json",
    "./data/san-jose-gregorio-hernandez.json",
    "./data/san-josemaria-escriva.json",
    "./data/san-judas-tadeo.json",
    "./data/san-pier-giorgio-frassati.json",
    "./data/santa-rita-de-casia.json",
    "./data/santa-rosa-de-lima.json",
    "./data/santa-teresa-de-avila.json",
    "./data/santa-teresita-de-lisieux.json",
    "./data/santa-catalina-de-siena.json",
    "./data/santa-eduviges.json",
    "./data/santa-faustina-kowalska.json",
    "./data/santa-filomena.json",
    "./data/santa-gemma-galgani.json",
    "./data/santa-laura-montoya.json",
    "./data/san-juan-macias.json",
    "./data/santa-teresa-de-jesus-de-los-andes.json",
    "./data/san-alberto-hurtado.json",
    "./data/san-jose-gabriel-del-rosario-brochero.json",
    "./data/santa-carmen-rendiles-martinez.json",
    "./data/virgen-de-lujan.json",
    "./data/nuestra-senora-de-la-dulce-espera.json",
    "./data/nuestra-senora-del-perpetuo-socorro.json",
    "./data/virgen-de-chiquinquira.json",
    "./data/virgen-de-coromoto.json",
    "./data/virgen-de-suyapa.json",
    "./data/novena-de-aguinaldos.json",
    "./data/novenas.json",
    "./data/virgen-de-la-caridad-del-cobre.json",
    "./data/virgen-de-el-quinche.json",
    "./data/virgen-de-caacupe.json",
    "./data/virgen-de-la-merced.json",
    "./data/virgen-de-la-altagracia.json",
    "./data/virgen-de-copacabana.json",
    "./data/santa-maria-la-antigua.json",
    "./data/nuestra-senora-reina-de-la-paz.json",
    "./data/nuestra-senora-de-los-angeles.json",
    "./data/la-purisima.json",
    "./data/inmaculada-concepcion.json",
    "./data/nuestra-senora-de-la-divina-providencia.json",
    "./data/virgen-de-los-treinta-y-tres.json",
    "./data/nuestra-senora-del-pilar.json",
    "./data/nuestra-senora-de-la-almudena.json",
    "./data/nuestra-senora-de-los-desamparados.json",
    "./data/nuestra-senora-de-la-candelaria.json",
    "./data/nuestra-senora-del-rosario-de-las-lajas.json",
    "./data/nuestra-senora-del-valle.json",
    "./data/nuestra-senora-del-rosario-de-chiquinquira-de-maracaibo.json",
    "./data/nuestra-senora-de-el-cisne.json",
    "./data/nuestra-senora-del-rosario-de-andacollo.json",
    "./data/nuestra-senora-de-covadonga.json",
    "./data/nuestra-senora-de-montserrat.json",
    "./data/nuestra-senora-del-rocio.json",
    "./data/san-juan-diego.json",
    "./data/san-jose-sanchez-del-rio.json",
    "./data/san-pedro-de-san-jose-de-betancur.json",
    "./data/san-oscar-romero.json",
    "./data/santa-mariana-de-jesus.json",
    "./data/santo-toribio-de-mogrovejo.json",
    "./css/style.css",
    "./css/01-base.css",
    "./css/02-layout.css",
    "./css/03-components.css",
    "./css/04-utilities.css",
    "./css/05-themes.css",
    "./css/06-pwa.css",
    "./css/07-design-system-v15.css",
        "./css/08-visual-v15.css",
    "./js/config/appConfig.js",
    "./js/services/reminderService.js?v=1",
    "./js/state/state.js",
    "./js/services/storage.js",
    "./js/services/backupService.js",
    "./js/services/progressService.js",
    "./js/services/dataService.js?v=307",
    "./js/services/oracionesService.js",
    "./js/services/bibliotecaService.js?v=307",
    "./js/services/shareService.js",
    "./js/services/searchService.js",
    "./js/utils/constants.js",
    "./js/utils/dateUtils.js",
    "./js/utils/calendarEvents.js",
    "./js/utils/domUtils.js",
    "./js/utils/formatUtils.js",
    "./js/utils/searchUtils.js",
    "./js/utils/validators.js",
    "./js/render/shared/button.js",
    "./js/render/shared/badge.js",
    "./js/render/shared/card.js",
    "./js/render/shared/chip.js",
    "./js/render/shared/divider.js",
    "./js/render/shared/emptyState.js",
    "./js/render/shared/header.js",
    "./js/render/shared/intenciones.js",
    "./js/render/shared/lista.js",
    "./js/render/shared/loader.js",
    "./js/render/shared/modal.js",
    "./js/render/shared/oracion.js",
    "./js/render/novena/componentes.js?v=447",
    "./js/render/novena/portada.js?v=447",
    "./js/render/novena/historia.js?v=446",
    "./js/render/novena/dia.js?v=394",
    "./js/render/novena/oraciones.js",
    "./js/render/novena/intenciones.js",
    "./js/render/novena/agradecimiento.js",
    "./js/render/home/inicio.js",
    "./js/render/home/biblioteca.js?v=311",
    "./js/render/home/catalogo.js?v=340",
    "./js/render/home/favoritas.js",
    "./js/render/home/camino.js?v=343",
    "./js/render/home/progreso.js",
    "./js/render/home/configuracion.js",
    "./js/render/home/participa.js",
    "./js/render/home/acerca.js",
    "./js/router.js",
    "./js/app.js?v=345",
    "./assets/branding/isotipo-amigos-del-cielo.webp?v=285",
    "./data/san-alfonso-maria-de-ligorio.json",
    "./data/san-jeronimo.json",
    "./data/san-john-henry-newman.json",
    "./data/san-juan-maria-vianney.json",
    "./data/san-nicolas-de-tolentino.json",
    "./data/beato-fulton-j-sheen.json",
];

self.addEventListener("install", event => {
    // La nueva versión queda en espera hasta que la aplicación
    // confirme que es un momento seguro para activarla.
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_SHELL))
    );
});

self.addEventListener("activate", event => {
    const migrarCachesAnteriores = async () => {
        const keys = await caches.keys();
        const previousCaches = keys.filter(
            key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME
        );

        const currentCache = await caches.open(CACHE_NAME);
        // Identifica lo que ya estaba en la caché nueva antes de migrar.
        // Las entradas migradas no deben confundirse con recursos precargados.
        const currentRequests = await currentCache.keys();
        const currentRequestUrls = new Set(currentRequests.map(request => request.url));
        const migratedJsonUrls = new Set();

        // Las cachés más recientes se consultan primero para conservar
        // la última copia offline de imágenes y JSON cuando aparecen en varias versiones.
        const migratedImageUrls = new Set();
        for (const cacheName of [...previousCaches].reverse()) {
            const previousCache = await caches.open(cacheName);
            const requests = await previousCache.keys();

            for (const request of requests) {
                const requestUrl = new URL(request.url);
                const isImage = requestUrl.pathname.includes("/assets/images/");
                const isJson = requestUrl.pathname.endsWith(".json");
                if (!isImage && !isJson) {
                    continue;
                }

                // Conserva datos JSON descargados dinámicamente para uso offline.
                // Si la nueva versión ya precargó ese JSON, prevalece la copia nueva.
                if (
                    (isJson && (currentRequestUrls.has(request.url) || migratedJsonUrls.has(request.url))) ||
                    (isImage && (currentRequestUrls.has(request.url) || migratedImageUrls.has(request.url)))
                ) {
                    continue;
                }

                const response = await previousCache.match(request);
                if (response) {
                    await currentCache.put(request, response);
                    if (isJson) migratedJsonUrls.add(request.url);
                    if (isImage) migratedImageUrls.add(request.url);
                }
            }
        }

        await limitarCacheImagenes(currentCache);

        // Solo se eliminan versiones anteriores después de completar la migración.
        // Un fallo individual de limpieza no debe impedir que el worker se active.
        await Promise.all(
            previousCaches.map(async cacheName => {
                try {
                    await caches.delete(cacheName);
                } catch (error) {
                    console.warn("No se pudo eliminar una caché anterior:", cacheName, error);
                }
            })
        );
    };

    event.waitUntil(
        migrarCachesAnteriores()
            .catch(error => {
                // La migración es una optimización: ante un fallo se conservan
                // las cachés anteriores y se permite activar el nuevo worker.
                console.warn("No se pudo completar la migración de cachés:", error);
            })
            .then(() => self.clients.claim())
    );
});


/* ==========================================
   NOTIFICACIONES PUSH
   La suscripción requiere una clave pública VAPID
   y un servicio emisor que todavía no está conectado.
========================================== */

self.addEventListener("push", event => {
    let payload = {};
    try {
        payload = event.data ? event.data.json() : {};
    } catch {
        payload = { body: event.data?.text?.() || "" };
    }

    const title = typeof payload.title === "string" && payload.title.trim()
        ? payload.title.trim()
        : "Amigos del Cielo";
    const options = {
        body: typeof payload.body === "string" ? payload.body : "Tienes un momento de oración pendiente.",
        icon: "./assets/branding/isotipo-amigos-del-cielo.webp",
        badge: "./assets/branding/isotipo-amigos-del-cielo.webp",
        tag: typeof payload.tag === "string" ? payload.tag : "adc-push-notification",
        renotify: false,
        data: {
            url: typeof payload.url === "string" ? payload.url : "./"
        }
    };

    event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", event => {
    event.notification.close();
    const destinoSolicitado = event.notification.data?.url || "./";
    const alcance = new URL(self.registration.scope);
    let destino = new URL("./", alcance);

    try {
        const candidato = new URL(destinoSolicitado, alcance);
        if (
            candidato.origin === alcance.origin &&
            candidato.pathname.startsWith(alcance.pathname)
        ) destino = candidato;
    } catch {
        // Un destino inválido o externo nunca se abre desde la notificación.
    }

    event.waitUntil((async () => {
        const ventanas = await self.clients.matchAll({
            type: "window",
            includeUncontrolled: true
        });
        for (const ventana of ventanas) {
            if (new URL(ventana.url).origin === self.location.origin && "focus" in ventana) {
                await ventana.focus();
                if ("navigate" in ventana) await ventana.navigate(destino.href);
                return;
            }
        }
        if (self.clients.openWindow) await self.clients.openWindow(destino.href);
    })());
});

self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    const url = new URL(event.request.url);

    if (url.origin !== self.location.origin) return;

    /*
     * Las navegaciones de una SPA pueden incluir query params
     * que no coinciden literalmente con la copia de index.html.
     * En offline, siempre se utiliza el App Shell como fallback.
     */
    if (event.request.mode === "navigate") {

        const appShell = buscarEnCache(
            new URL("./index.html", self.location).href
        );

        event.respondWith(
            fetch(event.request)
                .then(response => {

                    if (response && response.ok) {
                        const clone = response.clone();

                        event.waitUntil(
                            caches.open(CACHE_NAME)
                                .then(cache =>
                                    cache.put(
                                        new URL(
                                            "./index.html",
                                            self.location
                                        ).href,
                                        clone
                                    )
                                )
                                .catch(() => null)
                        );
                    }

                    return response;

                })
                .catch(() => appShell)
        );

        return;
    }

    /*
     * Los JSON son contenido de datos.
     *
     * Si ya existe una copia en caché, se entrega inmediatamente
     * para que la interfaz no dependa de la latencia de red.
     * En paralelo se consulta la versión actual y se actualiza
     * el caché para la siguiente apertura.
     *
     * Si no existe una copia, se espera a la red y se guarda
     * el resultado para usos posteriores y funcionamiento offline.
     */
    if (url.pathname.endsWith(".json")) {

        const cachedPromise = buscarEnCache(event.request);

        const networkPromise = fetch(event.request)
            .then(response => {

                if (response && response.ok) {
                    const clone = response.clone();

                    return caches.open(CACHE_NAME)
                        .then(cache =>
                            cache.put(event.request, clone)
                        )
                        .then(() => response)
                        .catch(() => response);
                }

                return response;

            });

        event.respondWith(
            cachedPromise.then(cached => {

                if (cached) {
                    event.waitUntil(
                        networkPromise.catch(() => null)
                    );

                    return cached;
                }

                return networkPromise.catch(() =>
                    buscarEnCache(event.request)
                );

            })
        );

        return;
    }

    /*
     * HTML, CSS, JS y manifest usan network-first cuando hay conexión.
     * Así una publicación nueva de GitHub Pages no queda bloqueada
     * indefinidamente por una copia antigua del App Shell.
     * Si no hay red, se conserva el funcionamiento offline desde caché.
     */
    const esRecursoDeInterfaz =
        url.pathname.endsWith(".html") ||
        url.pathname.endsWith(".css") ||
        url.pathname.endsWith(".js") ||
        url.pathname.endsWith(".json") ||
        url.pathname.endsWith("manifest.json");

    if (esRecursoDeInterfaz) {

        const cachedPromise = buscarEnCache(event.request);

        const networkPromise = fetch(event.request)
            .then(response => {

                if (response && response.ok) {
                    const clone = response.clone();

                    return caches.open(CACHE_NAME)
                        .then(cache =>
                            cache.put(event.request, clone)
                        )
                        .then(() => response)
                        .catch(() => response);
                }

                return response;

            });

        event.respondWith(
            networkPromise.catch(() =>
                cachedPromise
            )
        );

        return;
    }

    /*
     * Imágenes y demás recursos binarios mantienen cache-first.
     */
    event.respondWith(
        buscarEnCache(event.request)
            .then(cached => {

                if (cached) {
                    return cached;
                }

                return fetch(event.request)
                    .then(response => {

                        if (response && response.ok) {
                            const clone = response.clone();

                            event.waitUntil(
                                caches.open(CACHE_NAME)
                                    .then(cache =>
                                        guardarImagenEnCache(cache, event.request, clone)
                                    )
                                    .catch(() => null)
                            );
                        }

                        return response;

                    });

            })
            .catch(() =>
                buscarEnCache(event.request)
            )
    );
});
