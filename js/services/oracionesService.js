/* ==========================================
   ORACIONES SERVICE — V1.4
   Amigos del Cielo
========================================== */

const ORACIONES_PATH = "./data/oraciones.json";

let oracionesCargadas = null;
let oracionesPromise = null;

async function cargarOraciones({ reintentar = false } = {}) {
    if (oracionesCargadas && !reintentar) {
        return oracionesCargadas;
    }

    if (oracionesPromise) {
        return oracionesPromise;
    }

    const solicitud = (async () => {
        let response;

        try {
            response = await fetch(ORACIONES_PATH, {
                cache: reintentar ? "reload" : "no-cache"
            });
        } catch (error) {
            const fallo = new Error("No fue posible cargar el banco de oraciones.");
            fallo.code = "PRAYERS_NETWORK";
            fallo.cause = error;
            throw fallo;
        }

        if (!response.ok) {
            const error = new Error(
                "No fue posible cargar el banco de oraciones (" +
                response.status +
                ")."
            );
            error.code = response.status === 404
                ? "PRAYERS_NOT_FOUND"
                : "PRAYERS_HTTP";
            error.status = response.status;
            throw error;
        }

        let datos;
        try {
            datos = await response.json();
        } catch (error) {
            const fallo = new Error(
                "El banco de oraciones contiene JSON inválido."
            );
            fallo.code = "PRAYERS_INVALID_JSON";
            fallo.cause = error;
            throw fallo;
        }

        if (!datos || typeof datos !== "object" ||
            !datos.common || typeof datos.common !== "object" ||
            Array.isArray(datos.common)) {
            const error = new Error("El banco de oraciones tiene un formato inválido.");
            error.code = "PRAYERS_INVALID";
            throw error;
        }

        oracionesCargadas = datos;
        return datos;
    })();

    oracionesPromise = solicitud;
    try {
        return await solicitud;
    } finally {
        if (oracionesPromise === solicitud) {
            oracionesPromise = null;
        }
    }
}

function estaDisponibleBancoOraciones() {
    return Boolean(oracionesCargadas?.common);
}

function obtenerOracion(id) {
    const grupos = oracionesCargadas?.common || {};
    return grupos[id] || null;
}

function obtenerOraciones(ids = []) {
    return ids
        .map(id => obtenerOracion(id))
        .filter(Boolean);
}

