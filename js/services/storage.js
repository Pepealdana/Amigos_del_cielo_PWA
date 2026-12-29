/* ==========================================
   STORAGE
   Amigos del Cielo
========================================== */

function guardarEnStorage(clave, datos) {
    try {
        localStorage.setItem(clave, JSON.stringify(datos));
        return true;
    } catch (error) {
        console.error("Error guardando datos:", error);
        return false;
    }
}

function leerDeStorage(clave, valorPorDefecto = null) {
    try {
        const datos = localStorage.getItem(clave);
        return datos ? JSON.parse(datos) : valorPorDefecto;
    } catch (error) {
        console.error("Error leyendo datos:", error);
        return valorPorDefecto;
    }
}

function eliminarDeStorage(clave) {
    try {
        localStorage.removeItem(clave);
    } catch (error) {
        console.error("Error eliminando datos:", error);
    }
}

function limpiarStorage() {
    try {
        Object.values(STORAGE_KEYS).forEach(clave => localStorage.removeItem(clave));
    } catch (error) {
        console.error("Error limpiando almacenamiento:", error);
    }
}

/* ==========================================
   FAVORITOS
========================================== */

function cargarFavoritos() {
    state.favoritos = leerDeStorage(STORAGE_KEYS.FAVORITES, []);
    if (!Array.isArray(state.favoritos)) state.favoritos = [];
}

function guardarFavoritos() {
    return guardarEnStorage(STORAGE_KEYS.FAVORITES, state.favoritos);
}

function esFavorita(id) {
    return state.favoritos.includes(id);
}

function alternarFavorita(id) {
    if (!id) return false;

    const favoritosAnteriores = [...state.favoritos];

    if (esFavorita(id)) {
        state.favoritos = state.favoritos.filter(item => item !== id);
    } else {
        state.favoritos.push(id);
    }

    if (guardarFavoritos()) return true;

    // Restaurar exactamente el estado anterior, incluido el orden.
    state.favoritos = favoritosAnteriores;
    return false;
}

/* ==========================================
   PROGRESO — PERSISTENCIA
========================================== */

function cargarProgreso() {
    let progresoGuardado;
    let contenido;

    // No convertir un fallo de lectura o un JSON dañado en un objeto vacío
    // persistible: hacerlo sobrescribiría la única copia que aún queda en el navegador.
    try {
        contenido = localStorage.getItem(STORAGE_KEYS.PROGRESS);
        progresoGuardado = contenido === null ? {} : JSON.parse(contenido);
    } catch (error) {
        state.progreso = {};
        state.ultimaNovenaId = null;
        console.error(
            "No se pudo leer el progreso guardado. Se conserva el contenido original para evitar pérdida de datos:",
            error
        );
        return { ok: false, migrated: false, migrationPending: false, reason: "read-error" };
    }

    if (!progresoGuardado || typeof progresoGuardado !== "object" || Array.isArray(progresoGuardado)) {
        state.progreso = {};
        state.ultimaNovenaId = null;
        console.error(
            "El progreso guardado tiene un formato inesperado. Se conserva el contenido original."
        );
        return { ok: false, migrated: false, migrationPending: false, reason: "invalid-format" };
    }

    state.progreso = progresoGuardado;

    for (const datos of Object.values(state.progreso)) {
        if (!datos || typeof datos !== "object") continue;

        if (!Array.isArray(datos.diasVisitados) && Array.isArray(datos.completados)) {
            datos.diasVisitados = [...new Set(
                datos.completados
                    .map(Number)
                    .filter(dia => Number.isInteger(dia) && dia >= 1)
            )].sort((a, b) => a - b);
        }

        /*
         * Migración V1.6: recupera si la novena fue iniciada y el día
         * de calendario desde el que comenzó, sin eliminar datos previos.
         */
        const diasGuardados = Array.isArray(datos.diasVisitados)
            ? datos.diasVisitados
            : [];

        if (datos.iniciada !== true) {
            datos.iniciada = Boolean(
                datos.fechaInicio ||
                diasGuardados.length > 0 ||
                datos.completada === true
            );
        }

        const diaInicioActual = Number(datos.diaInicio);
        if (
            !Number.isInteger(diaInicioActual) ||
            diaInicioActual < 1 ||
            diaInicioActual > 9
        ) {
            const diasValidos = diasGuardados
                .map(Number)
                .filter(dia => Number.isInteger(dia) && dia >= 1 && dia <= 9);

            const diaGuardado = Number(datos.dia);
            datos.diaInicio = diasValidos[0] || (
                Number.isInteger(diaGuardado) && diaGuardado >= 1 && diaGuardado <= 9
                    ? diaGuardado
                    : 1
            );
        }

        /*
         * Migración V1.5:
         * los registros antiguos solo conocían el estado "completada".
         * Ese estado se convierte una sola vez en la primera entrada
         * del historial, para que nadie pierda sus amigos del cielo.
         */
        if (
            datos.completada === true &&
            !Array.isArray(datos.historialCompletaciones)
        ) {
            const fecha = datos.fechaFinalizacion || datos.fecha || new Date().toISOString();

            datos.historialCompletaciones = [{
                fechaInicio: datos.fechaInicio || fecha,
                fechaFinalizacion: fecha
            }];
        } else if (!Array.isArray(datos.historialCompletaciones)) {
            datos.historialCompletaciones = [];
        }
    }

    // Persistir únicamente si la normalización cambió el formato guardado.
    // Si el navegador no tiene espacio, conservar el JSON original y comunicar
    // que la migración queda pendiente para que pueda reintentarse.
    const progresoNormalizado = JSON.stringify(state.progreso);
    const migracionNecesaria =
        contenido !== null && contenido !== progresoNormalizado;
    const migracionGuardada = !migracionNecesaria ||
        guardarEnStorage(STORAGE_KEYS.PROGRESS, state.progreso);

    const ids = Object.keys(state.progreso);

    if (ids.length > 0) {
        state.ultimaNovenaId = ids.sort((a, b) => {
            const fechaA = new Date(state.progreso[a]?.fecha || 0).getTime();
            const fechaB = new Date(state.progreso[b]?.fecha || 0).getTime();
            return fechaB - fechaA;
        })[0];
    } else {
        state.ultimaNovenaId = null;
    }

    if (migracionNecesaria && !migracionGuardada) {
        console.warn(
            "La migración del progreso está pendiente. Los datos originales siguen conservados."
        );
    }

    return {
        ok: migracionGuardada,
        migrated: migracionNecesaria && migracionGuardada,
        migrationPending: migracionNecesaria && !migracionGuardada,
        reason: migracionNecesaria && !migracionGuardada ? "write-failed" : null
    };
}

function guardarProgreso() {
    return guardarEnStorage(STORAGE_KEYS.PROGRESS, state.progreso);
}

/* ==========================================
   CONFIGURACIÓN
========================================== */

function normalizarConfiguracionSegura(configuracion = {}, base = state.configuracion || {}) {
    const entrada = configuracion && typeof configuracion === "object" && !Array.isArray(configuracion)
        ? configuracion
        : {};
    const valoresBase = base && typeof base === "object" && !Array.isArray(base)
        ? base
        : {};

    return {
        tema: ["claro", "oscuro", "automatico"].includes(entrada.tema)
            ? entrada.tema
            : (["claro", "oscuro", "automatico"].includes(valoresBase.tema) ? valoresBase.tema : "claro"),
        tamanoTexto: ["pequeno", "normal", "grande"].includes(entrada.tamanoTexto)
            ? entrada.tamanoTexto
            : (["pequeno", "normal", "grande"].includes(valoresBase.tamanoTexto) ? valoresBase.tamanoTexto : "normal"),
        idioma: typeof entrada.idioma === "string" && /^[a-z]{2}$/i.test(entrada.idioma)
            ? entrada.idioma.toLowerCase()
            : (typeof valoresBase.idioma === "string" && /^[a-z]{2}$/i.test(valoresBase.idioma) ? valoresBase.idioma : "es"),
        region: typeof entrada.region === "string" && /^[A-Z]{2}$/i.test(entrada.region)
            ? entrada.region.toUpperCase()
            : (typeof valoresBase.region === "string" && /^[A-Z]{2}$/i.test(valoresBase.region) ? valoresBase.region : "CO"),
        recordatorios: {
            habilitados: entrada.recordatorios?.habilitados === true || (entrada.recordatorios?.habilitados == null && valoresBase.recordatorios?.habilitados === true),
            hora: typeof entrada.recordatorios?.hora === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(entrada.recordatorios.hora)
                ? entrada.recordatorios.hora
                : (typeof valoresBase.recordatorios?.hora === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(valoresBase.recordatorios.hora) ? valoresBase.recordatorios.hora : "19:00")
        }
    };
}

function cargarConfiguracion() {
    const configuracion = leerDeStorage(STORAGE_KEYS.SETTINGS, null);
    state.configuracion = normalizarConfiguracionSegura(configuracion);
}

function guardarConfiguracion() {
    return guardarEnStorage(STORAGE_KEYS.SETTINGS, state.configuracion);
}

/* ==========================================
   INTENCIONES
========================================== */

function cargarPatronoAnual() {
    state.patronoAnual = leerDeStorage(STORAGE_KEYS.ANNUAL_PATRON, {});

    if (!state.patronoAnual || typeof state.patronoAnual !== "object" || Array.isArray(state.patronoAnual)) {
        state.patronoAnual = {};
    }
}

function guardarPatronoAnual() {
    return guardarEnStorage(STORAGE_KEYS.ANNUAL_PATRON, state.patronoAnual);
}

function obtenerPatronoAnual(anio = new Date().getFullYear()) {
    return state.patronoAnual[String(anio)] || null;
}

function registrarPatronoAnual(anio, santo) {
    const anioActual = new Date().getFullYear();
    const clave = String(anio);

    // Solo se puede registrar el amigo del año vigente y una única vez.
    // La comprobación se hace también en la capa de almacenamiento para
    // impedir sobrescrituras desde cualquier otro flujo de la aplicación.
    if (
        !Number.isInteger(Number(anio)) ||
        Number(anio) !== anioActual ||
        !santo?.id ||
        !state.patronoAnual ||
        Object.prototype.hasOwnProperty.call(state.patronoAnual, clave)
    ) {
        return false;
    }

    const registro = {
        santoId: santo.id,
        fechaAsignacion: new Date().toISOString()
    };

    state.patronoAnual[clave] = registro;

    if (guardarPatronoAnual()) return true;

    // Si el almacenamiento falla, no dejar una elección fantasma en memoria.
    delete state.patronoAnual[clave];
    return false;
}

/* ==========================================
   INTENCIONES
========================================== */

function cargarIntenciones() {
    state.intenciones = leerDeStorage(STORAGE_KEYS.INTENTIONS, {});

    if (
        !state.intenciones ||
        typeof state.intenciones !== "object" ||
        Array.isArray(state.intenciones)
    ) {
        state.intenciones = {};
    }
}

function guardarIntenciones() {
    return guardarEnStorage(STORAGE_KEYS.INTENTIONS, state.intenciones);
}

/* ==========================================
   INICIALIZAR STORAGE
========================================== */

function inicializarStorage() {
    cargarFavoritos();
    const resultadoProgreso = cargarProgreso();
    cargarConfiguracion();
    cargarPatronoAnual();
    cargarIntenciones();

    return { progreso: resultadoProgreso };
}


