const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

test("la activación migra imágenes guardadas y elimina solo cachés antiguas de Amigos del Cielo", async () => {
    const source = fs.readFileSync(
        path.join(__dirname, "..", "service-worker.js"),
        "utf8"
    );

    const cacheNames = [
        "amigos-del-cielo-v483",
        "amigos-del-cielo-v484",
        "otra-aplicacion-v12",
        "workbox-runtime-cache"
    ];
    const imageRequest = { url: "https://example.test/assets/images/santos/san-jose.webp" };
    const htmlRequest = { url: "https://example.test/index.html" };
    const imageResponse = { cached: "image" };
    const deleted = [];
    const migrated = [];
    let claimed = false;
    const listeners = {};
    const emptyPreviousCache = {
        async keys() { return []; },
        async match() { return undefined; }
    };
    const previousCache = {
        async keys() { return [imageRequest, htmlRequest]; },
        async match(request) { return request === imageRequest ? imageResponse : undefined; }
    };
    const currentCache = {
        async put(request, response) { migrated.push({ request, response }); }
    };

    const self = {
        addEventListener(type, listener) { listeners[type] = listener; },
        clients: { async claim() { claimed = true; } }
    };

    const caches = {
        async keys() { return [...cacheNames]; },
        async open(name) {
            if (name === "amigos-del-cielo-v485") return currentCache;
            if (name === "amigos-del-cielo-v484") return previousCache;
            return emptyPreviousCache;
        },
        async delete(name) { deleted.push(name); return true; }
    };

    vm.runInNewContext(source, { self, caches, URL, Promise, console });

    let activation;
    listeners.activate({ waitUntil(promise) { activation = promise; } });
    await activation;

    expect(migrated).toEqual([{ request: imageRequest, response: imageResponse }]);
    expect(deleted).toEqual(["amigos-del-cielo-v483", "amigos-del-cielo-v484"]);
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
