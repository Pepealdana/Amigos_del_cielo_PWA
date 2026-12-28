/* ==========================================
   PROGRESS SERVICE — V1.6
   Amigos del Cielo
========================================== */

/*
 * Fuente única de verdad para el estado de las novenas.
 * Abrir un día no lo marca como rezado: solo marcarDiaRezado().
 */

function obtenerTotalDiasProgreso(novenaId = null) {
    if (novenaId && state.novenaActual?.id === novenaId) {
        const configurados = Number(state.novenaActual?.novena?.days);
        const disponibles = Array.isArray(state.novenaActual?.days)
            ? state.novenaActual.days.length
            : 0;

        if (Number.isInteger(configurados) && configurados > 0) {
            return configurados;
        }
        if (disponibles > 0) {
            return disponibles;
        }
    }

    return Number(APP_CONFIG.diasNovena) || 9;
}

function obtenerDiasRezado(novenaId) {
    const progreso = state.progreso?.[novenaId];

    if (!progreso || typeof progreso !== "object") {
        return [];
    }

    const totalDias = obtenerTotalDiasProgreso(novenaId);
    const fuente = Array.isArray(progreso.diasVisitados)
        ? progreso.diasVisitados
        : Array.isArray(progreso.completados)
            ? progreso.completados
            : [];

    return [...new Set(
        fuente
            .map(Number)
            .filter(dia =>
                Number.isInteger(dia) &&
                dia >= 1 &&
                dia <= totalDias
            )
    )].sort((a, b) => a - b);
}

function obtenerEstadoProgresoNovena(novenaId) {
    const registro = state.progreso?.[novenaId];
    const totalDias = obtenerTotalDiasProgreso(novenaId);
    const diasRezado = obtenerDiasRezado(novenaId);
    const diasCompletos = Array.from(
        { length: totalDias },
        (_, indice) => indice + 1
    );

    const todosLosDiasRezados = diasCompletos.every(
        dia => diasRezado.includes(dia)
    );

    const completada =
        registro?.completada === true ||
        todosLosDiasRezados;

    const iniciada = Boolean(
        registro?.iniciada === true ||
        registro?.fechaInicio ||
        diasRezado.length > 0 ||
        completada
    );

    const diaInicioGuardado = Number(registro?.diaInicio);
    const diaInicioInferido = diasRezado.length
        ? diasRezado[0]
        : Number(registro?.dia);

    const diaInicio =
        Number.isInteger(diaInicioGuardado) &&
        diaInicioGuardado >= 1 &&
        diaInicioGuardado <= totalDias
            ? diaInicioGuardado
            : (
                Number.isInteger(diaInicioInferido) &&
                diaInicioInferido >= 1 &&
                diaInicioInferido <= totalDias
                    ? diaInicioInferido
                    : 1
            );

    /*
     * Si la novena comenzó durante el calendario litúrgico en el día 6,
     * la continuidad sigue 6,7,8,9,1... y no salta de inmediato al día 1.
     */
    const ordenDias = [
        ...Array.from(
            { length: totalDias - diaInicio + 1 },
            (_, indice) => diaInicio + indice
        ),
        ...Array.from(
            { length: diaInicio - 1 },
            (_, indice) => indice + 1
        )
    ];

    const siguienteDia = completada
        ? totalDias
        : (
            iniciada
                ? (ordenDias.find(dia => !diasRezado.includes(dia)) || diaInicio)
                : 1
        );

    return {
        novenaId,
        iniciada,
        completada,
        totalDias,
        diaInicio,
        diasRezado,
        cantidadRezada: diasRezado.length,
        siguienteDia,
        pausada: Boolean(registro?.pausada === true && !completada),
        porcentaje: completada
            ? 100
            : Math.min(
                100,
                Math.round((diasRezado.length / totalDias) * 100)
            )
    };
}

function normalizarRegistroProgreso(novenaId) {
    if (!novenaId) {
        return null;
    }

    const anterior = state.progreso?.[novenaId];

    if (!anterior || typeof anterior !== "object") {
        return {
            dia: 0,
            diaInicio: 1,
            diasVisitados: [],
            iniciada: false,
            completada: false,
            fecha: null,
            fechaInicio: null,
            fechaFinalizacion: null,
            historialCompletaciones: []
        };
    }

    const diasVisitados = obtenerDiasRezado(novenaId);
    const diaInicioActual = Number(anterior.diaInicio);
    const diaGuardado = Number(anterior.dia);

    const diaInicio =
        Number.isInteger(diaInicioActual) &&
        diaInicioActual >= 1 &&
        diaInicioActual <= obtenerTotalDiasProgreso(novenaId)
            ? diaInicioActual
            : (
                diasVisitados[0] ||
                (
                    Number.isInteger(diaGuardado) &&
                    diaGuardado >= 1 &&
                    diaGuardado <= obtenerTotalDiasProgreso(novenaId)
                        ? diaGuardado
                        : 1
                )
            );

    return {
        ...anterior,
        diasVisitados,
        diaInicio,
        historialCompletaciones: Array.isArray(anterior.historialCompletaciones)
            ? anterior.historialCompletaciones
            : []
    };
}

function guardarRegistroProgreso(novenaId, registro) {
    if (!novenaId || !registro) {
        return false;
    }

    const existia = Object.prototype.hasOwnProperty.call(state.progreso, novenaId);
    const registroAnterior = state.progreso[novenaId];
    const ultimaNovenaAnterior = state.ultimaNovenaId;

    state.progreso[novenaId] = registro;
    state.ultimaNovenaId = novenaId;

    if (guardarProgreso()) return true;

    // Revertir también el estado en memoria: un fallo de cuota o permisos
    // no debe mostrar como guardado un progreso que se perderá al recargar.
    if (existia) {
        state.progreso[novenaId] = registroAnterior;
    } else {
        delete state.progreso[novenaId];
    }
    state.ultimaNovenaId = ultimaNovenaAnterior;
    return false;
}

function iniciarProgresoNovena(novenaId, diaInicial = 1) {
    if (!novenaId) {
        return false;
    }

    const anterior = normalizarRegistroProgreso(novenaId);
    const estadoAnterior = obtenerEstadoProgresoNovena(novenaId);

    if (estadoAnterior.completada) {
        return false;
    }

    if (estadoAnterior.iniciada) {
        return estadoAnterior.pausada ? reanudarNovena(novenaId) : true;
    }

    const totalDias = obtenerTotalDiasProgreso(novenaId);
    const numeroDia = Number(diaInicial);

    const diaValido =
        Number.isInteger(numeroDia) &&
        numeroDia >= 1 &&
        numeroDia <= totalDias
            ? numeroDia
            : 1;

    const ahora = new Date().toISOString();

    return guardarRegistroProgreso(novenaId, {
        ...anterior,
        dia: diaValido,
        diaInicio: diaValido,
        diasVisitados: [],
        iniciada: true,
        completada: false,
        pausada: false,
        fechaPausa: null,
        fecha: ahora,
        fechaInicio: ahora,
        fechaFinalizacion: null
    });
}

function marcarDiaRezado(novenaId, dia) {
    if (!novenaId) {
        return { ok: false, reason: "NOVENA_ID_MISSING" };
    }

    const numeroDia = Number(dia);
    const totalDias = obtenerTotalDiasProgreso(novenaId);

    if (
        !Number.isInteger(numeroDia) ||
        numeroDia < 1 ||
        numeroDia > totalDias
    ) {
        return { ok: false, reason: "DAY_INVALID" };
    }

    // El primer marcado explícito desde un deep link establece el día de inicio.
    // Abrir el día no inicia la novena; esta acción sí lo hace.
    const estadoPrevio = obtenerEstadoProgresoNovena(novenaId);
    const anterior = normalizarRegistroProgreso(novenaId);

    if (!estadoPrevio.iniciada) {
        anterior.dia = numeroDia;
        anterior.diaInicio = numeroDia;
    }

    const diasVisitados = [...anterior.diasVisitados];

    if (!diasVisitados.includes(numeroDia)) {
        diasVisitados.push(numeroDia);
        diasVisitados.sort((a, b) => a - b);
    }

    const completada = Array.from(
        { length: totalDias },
        (_, indice) => indice + 1
    ).every(diaRequerido => diasVisitados.includes(diaRequerido));

    const ordenDias = [
        ...Array.from(
            { length: totalDias - anterior.diaInicio + 1 },
            (_, indice) => anterior.diaInicio + indice
        ),
        ...Array.from(
            { length: anterior.diaInicio - 1 },
            (_, indice) => indice + 1
        )
    ];

    const siguienteDia = completada
        ? totalDias
        : (
            ordenDias.find(item => !diasVisitados.includes(item)) ||
            anterior.diaInicio
        );

    const ahora = new Date().toISOString();

    const fechaFinalizacion = completada
        ? (anterior.fechaFinalizacion || ahora)
        : null;
    const historialCompletaciones = Array.isArray(anterior.historialCompletaciones)
        ? [...anterior.historialCompletaciones]
        : [];

    // El último día y su entrada de historial se persisten en una sola escritura.
    if (
        completada &&
        !historialCompletaciones.some(item =>
            item?.fechaFinalizacion === fechaFinalizacion
        )
    ) {
        historialCompletaciones.push({
            fechaInicio: anterior.fechaInicio || ahora,
            fechaFinalizacion
        });
    }

    const registro = {
        ...anterior,
        dia: siguienteDia,
        diaInicio: anterior.diaInicio,
        diasVisitados,
        iniciada: true,
        completada,
        fecha: ahora,
        fechaInicio: anterior.fechaInicio || ahora,
        fechaFinalizacion,
        historialCompletaciones
    };

    const guardado = guardarRegistroProgreso(novenaId, registro);

    return {
        ok: guardado,
        dia: numeroDia,
        siguienteDia,
        diasVisitados,
        totalDias,
        completada
    };
}

function estaDiaRezado(novenaId, dia) {
    return obtenerDiasRezado(novenaId).includes(Number(dia));
}

function obtenerDiaContinuacion(novenaId) {
    return obtenerEstadoProgresoNovena(novenaId).siguienteDia;
}

function obtenerProgreso(novenaId) {
    const estado = obtenerEstadoProgresoNovena(novenaId);

    return {
        novenaId,
        diasRezado: estado.diasRezado,
        totalDias: estado.totalDias,
        cantidadRezada: estado.cantidadRezada,
        iniciada: estado.iniciada,
        completada: estado.completada,
        siguienteDia: estado.siguienteDia,
        porcentaje: estado.porcentaje
    };
}

function obtenerNovenasConProgreso(catalogo = state.catalogo) {
    if (!Array.isArray(catalogo)) {
        return [];
    }

    return catalogo.filter(item =>
        item?.id &&
        obtenerEstadoProgresoNovena(item.id).iniciada
    );
}

function obtenerNovenasEnCurso(catalogo = state.catalogo) {
    return obtenerNovenasConProgreso(catalogo).filter(item => {
        const estado = obtenerEstadoProgresoNovena(item.id);
        return !estado.completada && !estado.pausada;
    });
}

function obtenerNovenasPausadas(catalogo = state.catalogo) {
    return obtenerNovenasConProgreso(catalogo).filter(item =>
        obtenerEstadoProgresoNovena(item.id).pausada
    );
}

function pausarNovena(novenaId) {
    const estado = obtenerEstadoProgresoNovena(novenaId);
    if (!estado.iniciada || estado.completada || estado.pausada) return false;
    const anterior = normalizarRegistroProgreso(novenaId);
    const ahora = new Date().toISOString();
    return guardarRegistroProgreso(novenaId, {
        ...anterior, pausada: true, fechaPausa: ahora, fecha: ahora
    });
}

function reanudarNovena(novenaId) {
    const estado = obtenerEstadoProgresoNovena(novenaId);
    if (!estado.iniciada || estado.completada || !estado.pausada) return false;
    const anterior = normalizarRegistroProgreso(novenaId);
    const ahora = new Date().toISOString();
    return guardarRegistroProgreso(novenaId, {
        ...anterior, pausada: false, fechaPausa: null,
        fechaReanudacion: ahora, fecha: ahora
    });
}

function obtenerHistorialCompletaciones(novenaId) {
    const progreso = state.progreso?.[novenaId];

    if (!progreso || typeof progreso !== "object") {
        return [];
    }

    const historial = Array.isArray(progreso.historialCompletaciones)
        ? progreso.historialCompletaciones.filter(item =>
            item &&
            typeof item === "object" &&
            item.fechaFinalizacion
        )
        : [];

    /*
     * Repara solo la lectura de registros antiguos: si los nueve días
     * existen pero nunca se escribió historial, se expone una entrada
     * derivada. El almacenamiento no se modifica durante el render.
     */
    if (!historial.length && obtenerEstadoProgresoNovena(novenaId).completada) {
        const fecha =
            progreso.fechaFinalizacion ||
            progreso.fecha ||
            progreso.fechaInicio;

        if (fecha) {
            return [{
                fechaInicio: progreso.fechaInicio || fecha,
                fechaFinalizacion: fecha
            }];
        }
    }

    return historial;
}

function obtenerUltimaCompletacion(novenaId) {
    const historial = obtenerHistorialCompletaciones(novenaId);

    return historial.length
        ? historial[historial.length - 1]
        : null;
}

function obtenerVecesCompletada(novenaId) {
    return obtenerHistorialCompletaciones(novenaId).length;
}

function tieneCaminoRecorrido(novenaId) {
    return obtenerVecesCompletada(novenaId) > 0;
}

function registrarCompletacion(novenaId, fechaFinalizacion = new Date().toISOString()) {
    if (!novenaId) {
        return false;
    }

    const anterior = normalizarRegistroProgreso(novenaId);
    const historialGuardado = state.progreso?.[novenaId]?.historialCompletaciones;
    const historial = Array.isArray(historialGuardado)
        ? [...historialGuardado]
        : [];
    const ultima = historial[historial.length - 1];

    if (ultima?.fechaFinalizacion === fechaFinalizacion) {
        return true;
    }

    historial.push({
        fechaInicio: anterior.fechaInicio || fechaFinalizacion,
        fechaFinalizacion
    });

    return guardarRegistroProgreso(novenaId, {
        ...anterior,
        iniciada: true,
        completada: true,
        historialCompletaciones: historial
    });
}

function obtenerNovenasTerminadas(catalogo = state.catalogo) {
    if (!Array.isArray(catalogo)) {
        return [];
    }

    return catalogo.filter(item =>
        item?.id &&
        obtenerEstadoProgresoNovena(item.id).completada
    );
}

function abandonarNovena(novenaId) {
    if (!novenaId) {
        return false;
    }

    const anterior = normalizarRegistroProgreso(novenaId);

    if (!anterior) {
        return false;
    }

    return guardarRegistroProgreso(novenaId, {
        ...anterior,
        dia: 0,
        diaInicio: 1,
        diasVisitados: [],
        iniciada: false,
        completada: false,
        pausada: false,
        fechaPausa: null,
        fecha: null,
        fechaInicio: null,
        fechaFinalizacion: null
    });
}

function reiniciarNovena(novenaId) {
    if (!novenaId) {
        return false;
    }

    const ahora = new Date().toISOString();
    const anterior = normalizarRegistroProgreso(novenaId);

    return guardarRegistroProgreso(novenaId, {
        ...anterior,
        dia: 1,
        diaInicio: 1,
        diasVisitados: [],
        iniciada: true,
        completada: false,
        pausada: false,
        fechaPausa: null,
        fecha: ahora,
        fechaInicio: ahora,
        fechaFinalizacion: null
    });
}

function finalizarNovena(novenaId) {
    if (
        !novenaId ||
        !obtenerEstadoProgresoNovena(novenaId).completada
    ) {
        return false;
    }

    const anterior = normalizarRegistroProgreso(novenaId);
    const fechaFinalizacion =
        anterior.fechaFinalizacion ||
        new Date().toISOString();

    const historialCompletaciones = Array.isArray(anterior.historialCompletaciones)
        ? [...anterior.historialCompletaciones]
        : [];

    // Progreso completado e historial forman una única operación persistente.
    // Si la escritura falla, guardarRegistroProgreso restaura el registro anterior.
    if (
        !historialCompletaciones.some(item =>
            item?.fechaFinalizacion === fechaFinalizacion
        )
    ) {
        historialCompletaciones.push({
            fechaInicio: anterior.fechaInicio || fechaFinalizacion,
            fechaFinalizacion
        });
    }

    return guardarRegistroProgreso(novenaId, {
        ...anterior,
        dia: obtenerTotalDiasProgreso(novenaId),
        iniciada: true,
        completada: true,
        fecha: fechaFinalizacion,
        fechaFinalizacion,
        historialCompletaciones
    });
}
