const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

test("la activación elimina solo cachés antiguas de Amigos del Cielo", async () => {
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
    const deleted = [];
    let claimed = false;
    const listeners = {};

    const self = {
        addEventListener(type, listener) {
            listeners[type] = listener;
        },
        clients: {
            async claim() {
                claimed = true;
            }
        }
    };

    const caches = {
        async keys() {
            return [...cacheNames];
        },
        async delete(name) {
            deleted.push(name);
            return true;
        }
    };

    vm.runInNewContext(source, {
        self,
        caches,
        URL,
        Promise,
        console
    });

    expect(typeof listeners.activate).toBe("function");

    let activation;
    listeners.activate({
        waitUntil(promise) {
            activation = promise;
        }
    });

    await activation;

    expect(deleted).toEqual(["amigos-del-cielo-v483"]);
    expect(claimed).toBe(true);
});
