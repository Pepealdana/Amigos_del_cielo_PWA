const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

test("la activación migra imágenes y JSON offline sin reemplazar catálogos nuevos", async () => {
    const source = fs.readFileSync(
        path.join(__dirname, "..", "service-worker.js"),
        "utf8"
    );

    const cacheNames = [
        "amigos-del-cielo-v483",
        "amigos-del-cielo-v487",
        "amigos-del-cielo-v488",
        "amigos-del-cielo-v489",
        "amigos-del-cielo-v490",
        "amigos-del-cielo-v498",
        "amigos-del-cielo-v499",
        "amigos-del-cielo-v501",
        "amigos-del-cielo-v508",
        "amigos-del-cielo-v509",
        "amigos-del-cielo-v510",
        "otra-aplicacion-v12",
        "workbox-runtime-cache"
    ];
    const imageRequest = { url: "https://example.test/assets/images/santos/san-jose.webp" };
    const currentImageRequest = { url: "https://example.test/assets/images/santos/virgen-actualizada.webp" };
    const jsonRequest = { url: "https://example.test/data/san-jose.json" };
    const refreshedJsonRequest = { url: "https://example.test/data/catalog/santos.json" };
    const htmlRequest = { url: "https://example.test/index.html" };
    const imageResponse = { cached: "image" };
    const olderImageResponse = { cached: "older-image" };
    const currentImageResponse = { cached: "current-image" };
    const jsonResponse = { cached: "offline-json" };
    const refreshedJsonResponse = { cached: "new-json" };
    const deleted = [];
    const migrated = [];
    let claimed = false;
    const listeners = {};
    const olderCache = {
        async keys() { return [jsonRequest, imageRequest]; },
        async match(request) {
            if (request === jsonRequest) return { cached: "older-json" };
            if (request === imageRequest) return olderImageResponse;
            return undefined;
        }
    };
    const previousCache = {
        async keys() { return [imageRequest, jsonRequest, refreshedJsonRequest, htmlRequest, currentImageRequest]; },
        async match(request) {
            if (request === imageRequest) return imageResponse;
            if (request === jsonRequest) return jsonResponse;
            if (request === refreshedJsonRequest) return { cached: "old-json" };
            if (request === currentImageRequest) return { cached: "old-current-image" };
            return undefined;
        }
    };
    const currentCache = {
        async keys() { return [refreshedJsonRequest, currentImageRequest]; },
        async match(request) {
            if (request === refreshedJsonRequest) return refreshedJsonResponse;
            if (request === currentImageRequest) return currentImageResponse;
            return undefined;
        },
        async delete() { return true; },
        async put(request, response) { migrated.push({ request, response }); }
    };

    const self = {
        addEventListener(type, listener) { listeners[type] = listener; },
        clients: { async claim() { claimed = true; } }
    };

    const caches = {
        async keys() { return [...cacheNames]; },
        async open(name) {
            if (name === "amigos-del-cielo-v510") return currentCache;
            if (name === "amigos-del-cielo-v509" || name === "amigos-del-cielo-v508") return previousCache;
            if (name === "amigos-del-cielo-v499") return olderCache;
            if (name === "amigos-del-cielo-v490" || name === "amigos-del-cielo-v489" || name === "amigos-del-cielo-v488" || name === "amigos-del-cielo-v487" || name === "amigos-del-cielo-v483") return olderCache;
            return { async keys() { return []; }, async match() { return undefined; }, async put() {}, async delete() { return true; } };
        },
        async delete(name) { deleted.push(name); return true; }
    };

    vm.runInNewContext(source, { self, caches, URL, Promise, console });

    let activation;
    listeners.activate({ waitUntil(promise) { activation = promise; } });
    await activation;

    expect(migrated).toEqual([
        { request: imageRequest, response: imageResponse },
        { request: jsonRequest, response: jsonResponse }
    ]);
    expect(deleted).toEqual(["amigos-del-cielo-v483", "amigos-del-cielo-v487", "amigos-del-cielo-v488", "amigos-del-cielo-v489", "amigos-del-cielo-v490", "amigos-del-cielo-v498", "amigos-del-cielo-v499", "amigos-del-cielo-v501", "amigos-del-cielo-v508", "amigos-del-cielo-v509"]);
    expect(claimed).toBe(true);
});


test("las imágenes se almacenan bajo demanda y no bloquean la instalación del App Shell", async () => {
    const source = fs.readFileSync(
        path.join(__dirname, "..", "service-worker.js"),
        "utf8"
    );
    const listeners = {};
    let precached = [];
    const stored = [];
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) {
            listeners[type] = listener;
        },
        clients: { async claim() {} }
    };
    const caches = {
        async open() {
            return {
                async addAll(urls) { precached = [...urls]; },
                async keys() { return []; },
                async delete() { return true; },
                async put(request) { stored.push(String(request.url || request)); }
            };
        },
        async match() { return undefined; },
        async keys() { return []; },
        async delete() { return true; }
    };

    vm.runInNewContext(source, {
        self,
        caches,
        URL,
        Promise,
        fetch: async () => new Response("image", { status: 200 }),
        Response,
        console
    });

    let installPromise;
    listeners.install({ waitUntil(promise) { installPromise = promise; } });
    await installPromise;

    expect(precached.some(url => String(url).includes("/assets/images/"))).toBe(false);
    expect(precached).toContain("./index.html");

    let responsePromise;
    let backgroundPromise;
    listeners.fetch({
        request: {
            method: "GET",
            url: "https://example.test/assets/images/santos/ejemplo.webp"
        },
        respondWith(promise) { responsePromise = promise; },
        waitUntil(promise) { backgroundPromise = promise; }
    });
    const response = await responsePromise;
    expect(response.status).toBe(200);
    expect(backgroundPromise).toBeInstanceOf(Promise);
    await backgroundPromise;
    expect(stored).toContain("https://example.test/assets/images/santos/ejemplo.webp");
});

test("la caché runtime limita imágenes a 160 y conserva recursos ajenos a imágenes", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const requests = Array.from({ length: 162 }, (_, index) => ({
        url: "https://example.test/assets/images/santos/imagen-" + String(index).padStart(3, "0") + ".webp"
    }));
    const unrelatedRequest = { url: "https://example.test/data/catalogo.json" };
    requests.push(unrelatedRequest);
    const deleted = [];
    const cache = {
        async keys() { return [...requests]; },
        async put(request) { requests.push(request); },
        async delete(request) {
            deleted.push(request.url);
            const index = requests.indexOf(request);
            if (index >= 0) requests.splice(index, 1);
            return true;
        }
    };
    const self = { location: new URL("https://example.test/"), addEventListener(type, listener) { listeners[type] = listener; } };
    const caches = { async open() { return cache; }, async match() { return undefined; } };

    vm.runInNewContext(source, { self, caches, URL, Promise, fetch: async () => new Response("image", { status: 200 }), Response, console });
    let responsePromise;
    let backgroundPromise;
    listeners.fetch({
        request: { method: "GET", url: "https://example.test/assets/images/santos/nueva.webp" },
        respondWith(promise) { responsePromise = promise; },
        waitUntil(promise) { backgroundPromise = promise; }
    });

    expect((await responsePromise).status).toBe(200);
    await backgroundPromise;
    const remainingImages = requests.filter(request => new URL(request.url).pathname.includes("/assets/images/"));
    expect(remainingImages).toHaveLength(160);
    expect(deleted).toHaveLength(3);
    expect(deleted[0]).toContain("imagen-000.webp");
    expect(requests).toContain(unrelatedRequest);
});


test("los JSON entregan la copia disponible y actualizan la caché en segundo plano", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const request = { method: "GET", url: "https://example.test/data/catalog/santos.json" };
    const cachedResponse = new Response('{"version":"cached"}', { status: 200 });
    let storedResponse = cachedResponse;
    let networkCalls = 0;
    let resolveNetwork;
    const networkPending = new Promise(resolve => { resolveNetwork = resolve; });
    const cache = {
        async match(key) {
            return key.url === request.url ? cachedResponse : undefined;
        },
        async put(key, response) {
            storedResponse = response;
        }
    };
    const caches = {
        async match(key) {
            return key.url === request.url ? cachedResponse : undefined;
        },
        async open() { return cache; }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };

    vm.runInNewContext(source, {
        self,
        caches,
        URL,
        Promise,
        Response,
        fetch: async () => {
            networkCalls += 1;
            return networkPending;
        },
        console
    });

    let responsePromise;
    let backgroundPromise;
    listeners.fetch({
        request,
        respondWith(promise) { responsePromise = promise; },
        waitUntil(promise) { backgroundPromise = promise; }
    });

    const immediate = await responsePromise;
    expect(await immediate.json()).toEqual({ version: "cached" });
    expect(networkCalls).toBe(1);
    resolveNetwork(new Response('{"version":"fresh"}', { status: 200 }));
    await backgroundPromise;
    expect(await storedResponse.clone().json()).toEqual({ version: "fresh" });
});

test("los JSON sin copia local responden desde la red y quedan disponibles offline", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const request = { method: "GET", url: "https://example.test/data/catalog/beatos.json" };
    let storedResponse = null;
    const cache = {
        async match(key) {
            return key.url === request.url && cacheHasResponse
                ? storedResponse.clone()
                : undefined;
        },
        async put(key, response) {
            storedResponse = response.clone();
            cacheHasResponse = true;
        }
    };
    let cacheHasResponse = false;
    const caches = {
        async match() { return cacheHasResponse ? storedResponse.clone() : undefined; },
        async open() { return cache; }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };

    vm.runInNewContext(source, {
        self,
        caches,
        URL,
        Promise,
        Response,
        fetch: async () => new Response('{"items":[]}', { status: 200 }),
        console
    });

    let responsePromise;
    listeners.fetch({
        request,
        respondWith(promise) { responsePromise = promise; },
        waitUntil() {}
    });

    const response = await responsePromise;
    expect(await response.json()).toEqual({ items: [] });
    // The JSON branch stores a successful network response before returning it.
    // A subsequent cache lookup can therefore serve it without connectivity.
    expect(storedResponse).not.toBeNull();
    expect(await storedResponse.clone().json()).toEqual({ items: [] });

    const offlineListeners = {};
    vm.runInNewContext(source, {
        self: {
            location: new URL("https://example.test/"),
            addEventListener(type, listener) { offlineListeners[type] = listener; }
        },
        caches,
        URL,
        Promise,
        Response,
        fetch: async () => { throw new Error("offline"); },
        console
    });
    let offlineResponsePromise;
    offlineListeners.fetch({
        request,
        respondWith(promise) { offlineResponsePromise = promise; },
        waitUntil() {}
    });
    const offlineResponse = await offlineResponsePromise;
    expect(await offlineResponse.json()).toEqual({ items: [] });
});

test("los JSON conservan la respuesta de red si falla su escritura en caché", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const request = { method: "GET", url: "https://example.test/data/catalog/nuevo.json" };
    const caches = {
        async match() { return undefined; },
        async open() {
            return { async put() { throw new Error("quota exceeded"); } };
        }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };

    vm.runInNewContext(source, {
        self, caches, URL, Promise, Response,
        fetch: async () => new Response('{"items":["nuevo"]}', { status: 200 }),
        console
    });

    let responsePromise;
    listeners.fetch({
        request,
        respondWith(promise) { responsePromise = promise; }
    });

    const response = await responsePromise;
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ items: ["nuevo"] });
});

test("los recursos de interfaz conservan la respuesta de red si falla su escritura en caché", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const request = { method: "GET", url: "https://example.test/css/style.css" };
    const caches = {
        async match() { return undefined; },
        async open() {
            return { async put() { throw new Error("storage unavailable"); } };
        }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };

    vm.runInNewContext(source, {
        self, caches, URL, Promise, Response,
        fetch: async () => new Response("body { color: navy; }", { status: 200 }),
        console
    });

    let responsePromise;
    listeners.fetch({
        request,
        respondWith(promise) { responsePromise = promise; }
    });

    const response = await responsePromise;
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("body { color: navy; }");
});

test("un fallo al guardar el App Shell no rechaza la tarea en segundo plano ni la navegación", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const cachedShell = new Response("offline-shell", { status: 200 });
    const caches = {
        async match() { return cachedShell.clone(); },
        async open() {
            return { async put() { throw new Error("quota exceeded"); } };
        }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };

    vm.runInNewContext(source, {
        self, caches, URL, Promise, Response,
        fetch: async () => new Response("online-shell", { status: 200 }),
        console
    });

    let responsePromise;
    let backgroundPromise;
    listeners.fetch({
        request: {
            method: "GET",
            mode: "navigate",
            url: "https://example.test/novenas"
        },
        respondWith(promise) { responsePromise = promise; },
        waitUntil(promise) { backgroundPromise = promise; }
    });

    const response = await responsePromise;
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("online-shell");
    await expect(backgroundPromise).resolves.toBeNull();
});



test("los JSON usan la red cuando falla la lectura de Cache Storage", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const request = { method: "GET", url: "https://example.test/data/catalog/cache-read.json" };
    const cache = { async put() {} };
    const caches = {
        async match() { throw new Error("cache storage unavailable"); },
        async open() { return cache; }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };

    vm.runInNewContext(source, {
        self, caches, URL, Promise, Response,
        fetch: async () => new Response('{"source":"network"}', { status: 200 }),
        console
    });

    let responsePromise;
    listeners.fetch({ request, respondWith(promise) { responsePromise = promise; } });
    const response = await responsePromise;
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ source: "network" });
});

test("los recursos de interfaz usan la red cuando falla la lectura de Cache Storage", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const request = { method: "GET", url: "https://example.test/css/cache-read.css" };
    const caches = {
        async match() { throw new Error("cache storage unavailable"); },
        async open() { return { async put() {} }; }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };

    vm.runInNewContext(source, {
        self, caches, URL, Promise, Response,
        fetch: async () => new Response("/* network css */", { status: 200 }),
        console
    });

    let responsePromise;
    listeners.fetch({ request, respondWith(promise) { responsePromise = promise; } });
    const response = await responsePromise;
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("/* network css */");
});

test("las imágenes usan la red cuando falla la lectura de Cache Storage", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const request = { method: "GET", url: "https://example.test/assets/images/santos/cache-read.webp" };
    const caches = {
        async match() { throw new Error("cache storage unavailable"); },
        async open() {
            return {
                async put() {},
                async keys() { return [request]; },
                async delete() { return true; }
            };
        }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };

    vm.runInNewContext(source, {
        self, caches, URL, Promise, Response,
        fetch: async () => new Response("network image", { status: 200 }),
        console
    });

    let responsePromise;
    let backgroundPromise;
    listeners.fetch({
        request,
        respondWith(promise) { responsePromise = promise; },
        waitUntil(promise) { backgroundPromise = promise; }
    });
    const response = await responsePromise;
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("network image");
    await backgroundPromise;
});


test("la navegación conserva la respuesta de red cuando falla la lectura del App Shell", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const caches = {
        async match() { throw new Error("cache storage unavailable"); },
        async open() { return { async put() {} }; }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };

    vm.runInNewContext(source, {
        self, caches, URL, Promise, Response,
        fetch: async () => new Response("online navigation", { status: 200 }),
        console
    });

    let responsePromise;
    let backgroundPromise;
    listeners.fetch({
        request: {
            method: "GET",
            mode: "navigate",
            url: "https://example.test/novenas"
        },
        respondWith(promise) { responsePromise = promise; },
        waitUntil(promise) { backgroundPromise = promise; }
    });

    const response = await responsePromise;
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("online navigation");
});


test("la caché activa tiene prioridad sobre una caché anterior que no pudo eliminarse", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const request = { method: "GET", url: "https://example.test/data/catalog/actualizado.json" };
    const currentResponse = new Response('{"version":"current"}', { status: 200 });
    const previousResponse = new Response('{"version":"stale"}', { status: 200 });
    const currentCache = {
        async match(key) { return key.url === request.url ? currentResponse.clone() : undefined; },
        async put() {}
    };
    const caches = {
        async open() { return currentCache; },
        async match() { return previousResponse.clone(); }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };

    vm.runInNewContext(source, {
        self, caches, URL, Promise, Response,
        fetch: async () => new Response('{"version":"network"}', { status: 200 }),
        console
    });

    let responsePromise;
    listeners.fetch({ request, respondWith(promise) { responsePromise = promise; }, waitUntil() {} });
    const response = await responsePromise;
    expect(await response.json()).toEqual({ version: "current" });
});

test("la activación continúa si Cache Storage falla al enumerar cachés", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    let claimed = false;
    const self = {
        addEventListener(type, listener) { listeners[type] = listener; },
        clients: { async claim() { claimed = true; } }
    };
    const caches = {
        async keys() { throw new Error("cache storage unavailable"); }
    };

    vm.runInNewContext(source, { self, caches, URL, Promise, console });

    let activation;
    listeners.activate({ waitUntil(promise) { activation = promise; } });
    await activation;
    expect(claimed).toBe(true);
});

test("la activación conserva cachés anteriores si falla la migración", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const deleted = [];
    let claimed = false;
    const request = { url: "https://example.test/data/catalog/offline.json" };
    const currentCache = { async keys() { return []; }, async put() {} };
    const previousCache = {
        async keys() { return [request]; },
        async match() { throw new Error("cache read failed"); }
    };
    const self = {
        addEventListener(type, listener) { listeners[type] = listener; },
        clients: { async claim() { claimed = true; } }
    };
    const caches = {
        async keys() { return ["amigos-del-cielo-v485", "amigos-del-cielo-v488", "amigos-del-cielo-v489", "amigos-del-cielo-v490", "amigos-del-cielo-v499", "amigos-del-cielo-v501"]; },
        async open(name) {
            return name === "amigos-del-cielo-v509" ? currentCache : previousCache;
        },
        async delete(name) { deleted.push(name); return true; }
    };

    vm.runInNewContext(source, { self, caches, URL, Promise, console });

    let activation;
    listeners.activate({ waitUntil(promise) { activation = promise; } });
    await activation;
    expect(deleted).toEqual([]);
    expect(claimed).toBe(true);
});

test("un fallo al eliminar una caché anterior no bloquea la activación", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const deleted = [];
    let claimed = false;
    const self = {
        addEventListener(type, listener) { listeners[type] = listener; },
        clients: { async claim() { claimed = true; } }
    };
    const currentCache = { async keys() { return []; } };
    const previousCache = { async keys() { return []; } };
    const caches = {
        async keys() { return ["amigos-del-cielo-v485", "amigos-del-cielo-v488", "amigos-del-cielo-v489", "amigos-del-cielo-v490", "amigos-del-cielo-v499", "amigos-del-cielo-v501", "amigos-del-cielo-v508"]; },
        async open(name) {
            return name === "amigos-del-cielo-v509" ? currentCache : previousCache;
        },
        async delete(name) {
            deleted.push(name);
            throw new Error("cache deletion failed");
        }
    };

    vm.runInNewContext(source, { self, caches, URL, Promise, console });

    let activation;
    listeners.activate({ waitUntil(promise) { activation = promise; } });
    await activation;
    expect(deleted).toEqual(["amigos-del-cielo-v485", "amigos-del-cielo-v488", "amigos-del-cielo-v489", "amigos-del-cielo-v490", "amigos-del-cielo-v499", "amigos-del-cielo-v501", "amigos-del-cielo-v508"]);
    expect(claimed).toBe(true);
});


test("las escrituras concurrentes mantienen el límite de 160 imágenes en caché", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const requests = Array.from({ length: 160 }, (_, index) => ({
        url: "https://example.test/assets/images/santos/existente-" + String(index).padStart(3, "0") + ".webp"
    }));
    const deleted = [];
    const cache = {
        async match() { return undefined; },
        async put(request) {
            await Promise.resolve();
            requests.push(request);
        },
        async keys() {
            await Promise.resolve();
            return [...requests];
        },
        async delete(request) {
            deleted.push(request.url);
            const index = requests.indexOf(request);
            if (index >= 0) requests.splice(index, 1);
            return true;
        }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };
    const caches = {
        async open() { return cache; },
        async match() { return undefined; }
    };

    vm.runInNewContext(source, {
        self,
        caches,
        URL,
        Promise,
        Response,
        fetch: async request => new Response(request.url, { status: 200 }),
        console
    });

    const backgroundWrites = [];
    const responses = await Promise.all(Array.from({ length: 12 }, (_, index) => {
        const request = {
            method: "GET",
            url: "https://example.test/assets/images/santos/nueva-" + index + ".webp"
        };
        let responsePromise;
        listeners.fetch({
            request,
            respondWith(promise) { responsePromise = promise; },
            waitUntil(promise) { backgroundWrites.push(promise); }
        });
        return responsePromise;
    }));

    expect(responses.every(response => response.status === 200)).toBe(true);
    await Promise.all(backgroundWrites);

    const remainingImages = requests.filter(request =>
        new URL(request.url).pathname.includes("/assets/images/")
    );
    expect(remainingImages).toHaveLength(160);
    expect(deleted).toHaveLength(12);
});


test("un fallo de cuota al guardar una imagen no interrumpe la respuesta ni bloquea escrituras posteriores", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const stored = [];
    let putCalls = 0;
    const cache = {
        async match(request) {
            return stored.find(item => item.request.url === request.url)?.response;
        },
        async put(request, response) {
            putCalls += 1;
            if (putCalls === 1) {
                const error = new Error("Storage quota exceeded");
                error.name = "QuotaExceededError";
                throw error;
            }
            stored.push({ request, response });
        },
        async keys() { return stored.map(item => item.request); },
        async delete(request) {
            const index = stored.findIndex(item => item.request === request);
            if (index >= 0) stored.splice(index, 1);
            return index >= 0;
        }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };
    const caches = {
        async open() { return cache; },
        async match() { return undefined; }
    };

    vm.runInNewContext(source, {
        self, caches, URL, Promise, Response,
        fetch: async request => new Response("image:" + request.url, { status: 200 }),
        console
    });

    const backgroundWrites = [];
    const responses = await Promise.all(["cuota.webp", "recuperada.webp"].map(name => {
        let responsePromise;
        const request = {
            method: "GET",
            url: "https://example.test/assets/images/santos/" + name
        };
        listeners.fetch({
            request,
            respondWith(promise) { responsePromise = promise; },
            waitUntil(promise) { backgroundWrites.push(promise); }
        });
        return responsePromise;
    }));

    expect(responses.map(response => response.status)).toEqual([200, 200]);
    await Promise.all(backgroundWrites);
    expect(putCalls).toBe(2);
    expect(stored.map(item => item.request.url)).toEqual([
        "https://example.test/assets/images/santos/recuperada.webp"
    ]);
});


test("un error de cuota durante la migración conserva la caché anterior y permite recuperar JSON offline", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const request = { url: "https://example.test/data/catalog/offline-preservado.json" };
    const oldResponse = new Response('{"offline":true}', { status: 200 });
    const deleted = [];
    let claimed = false;
    const currentCache = {
        async keys() { return []; },
        async match() { return undefined; },
        async put() {
            const error = new Error("Storage quota exceeded");
            error.name = "QuotaExceededError";
            throw error;
        }
    };
    const previousCache = {
        async keys() { return [request]; },
        async match(key) { return key.url === request.url ? oldResponse.clone() : undefined; }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; },
        clients: { async claim() { claimed = true; } }
    };
    const caches = {
        async keys() { return ["amigos-del-cielo-v497", "amigos-del-cielo-v499", "amigos-del-cielo-v501", "amigos-del-cielo-v508"]; },
        async open(name) { return name === "amigos-del-cielo-v509" ? currentCache : previousCache; },
        async delete(name) { deleted.push(name); return true; },
        async match(key) { return key.url === request.url ? oldResponse.clone() : undefined; }
    };

    vm.runInNewContext(source, {
        self, caches, URL, Promise, Response,
        fetch: async () => { throw new Error("offline"); },
        console
    });

    let activation;
    listeners.activate({ waitUntil(promise) { activation = promise; } });
    await activation;
    expect(deleted).toEqual([]);
    expect(claimed).toBe(true);

    let responsePromise;
    listeners.fetch({
        request: { ...request, method: "GET" },
        respondWith(promise) { responsePromise = promise; },
        waitUntil() {}
    });
    const response = await responsePromise;
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ offline: true });
});


test("la navegación offline recupera el App Shell cacheado aunque la URL incluya parámetros", async () => {
    const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
    const listeners = {};
    const cachedShell = new Response("<!doctype html><title>Amigos del Cielo offline</title>", { status: 200 });
    const requestedUrls = [];
    const caches = {
        async match(request) {
            requestedUrls.push(typeof request === "string" ? request : request.url);
            return cachedShell.clone();
        },
        async open() {
            return {
                async match(request) {
                    const url = typeof request === "string" ? request : request.url;
                    requestedUrls.push(url);
                    return url === "https://example.test/index.html"
                        ? cachedShell.clone()
                        : undefined;
                },
                async put() {}
            };
        }
    };
    const self = {
        location: new URL("https://example.test/"),
        addEventListener(type, listener) { listeners[type] = listener; }
    };

    vm.runInNewContext(source, {
        self, caches, URL, Promise, Response,
        fetch: async () => { throw new Error("offline"); },
        console
    });

    let responsePromise;
    listeners.fetch({
        request: {
            method: "GET",
            mode: "navigate",
            url: "https://example.test/novenas?categoria=santos&origen=agenda"
        },
        respondWith(promise) { responsePromise = promise; },
        waitUntil() {}
    });

    const response = await responsePromise;
    expect(response.status).toBe(200);
    expect(await response.text()).toContain("Amigos del Cielo offline");
    expect(requestedUrls).toContain("https://example.test/index.html");
});
