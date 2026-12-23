/* ==========================================
   EVENTOS DE CALENDARIO
   Adaptador compatible con el campo heredado feast.
   No modifica el contenido de origen.
========================================== */

function copiarDatoCalendario(valor) {
    if (Array.isArray(valor)) {
        return valor.map(copiarDatoCalendario);
    }

    if (valor && typeof valor === "object") {
        return Object.fromEntries(
            Object.entries(valor).map(([clave, dato]) => [
                clave,
                copiarDatoCalendario(dato)
            ])
        );
    }

    return valor;
}

function normalizarEventosCalendario(contenido) {
    if (!contenido || typeof contenido !== "object" || Array.isArray(contenido)) {
        return [];
    }

    if (Array.isArray(contenido.calendarEvents)) {
        return contenido.calendarEvents
            .filter(evento =>
                evento &&
                typeof evento === "object" &&
                !Array.isArray(evento)
            )
            .map(evento => copiarDatoCalendario(evento));
    }

    if (!contenido.feast) {
        return [];
    }

    const tieneProgramacionNovena =
        Boolean(contenido.sourceFile) || Array.isArray(contenido.days);

    return [{
        id: String(contenido.id || "contenido") + "-legacy-feast",
        type: "legacy-unknown",
        label: String(
            contenido.feast?.text ||
            contenido.name ||
            "Celebración heredada"
        ),
        legacyFeast: copiarDatoCalendario(contenido.feast),
        scope: { type: "unknown" },
        rank: null,
        sourceIds: [],
        displayInCalendar: true,
        schedulesNovena: tieneProgramacionNovena
    }];
}

function obtenerEventoProgramadorNovena(contenido) {
    const eventos = normalizarEventosCalendario(contenido);
    const programadores = eventos.filter(
        evento => evento.schedulesNovena === true
    );

    return programadores.length === 1 ? programadores[0] : null;
}

function obtenerFechaEventoCalendario(evento, anio) {
    if (!evento || typeof evento !== "object" ||
        !Number.isInteger(anio) || anio < 1 || anio > 9999) {
        return null;
    }

    if (evento.type === "legacy-unknown") {
        return obtenerFechaFestividad(evento.legacyFeast, anio);
    }

    const regla = evento.dateRule;
    if (!regla || typeof regla !== "object") {
        return null;
    }

    if (regla.type === "fixed") {
        const dia = Number(regla.day);
        const mes = Number(regla.month);
        if (!Number.isInteger(dia) || !Number.isInteger(mes) ||
            mes < 1 || mes > 12 || dia < 1 || dia > 31) {
            return null;
        }

        const fecha = crearFechaLocal(anio, mes, dia);
        return fecha.getFullYear() === anio &&
            fecha.getMonth() === mes - 1 &&
            fecha.getDate() === dia
            ? fecha
            : null;
    }

    if (regla.type === "easter-relative") {
        const desplazamiento = Number(regla.offsetDays);
        if (!Number.isInteger(desplazamiento) || Math.abs(desplazamiento) > 366) {
            return null;
        }
        return sumarDias(calcularPascua(anio), desplazamiento);
    }

    if (regla.type === "nth-weekday") {
        const mes = Number(regla.month);
        const diaSemana = Number(regla.weekday);
        const ocurrencia = Number(regla.occurrence);
        const desplazamiento = regla.offsetDays === undefined
            ? 0
            : Number(regla.offsetDays);

        if (!Number.isInteger(mes) || mes < 1 || mes > 12 ||
            !Number.isInteger(diaSemana) || diaSemana < 0 || diaSemana > 6 ||
            !Number.isInteger(ocurrencia) || ocurrencia < 1 || ocurrencia > 5 ||
            !Number.isInteger(desplazamiento) || Math.abs(desplazamiento) > 31) {
            return null;
        }

        const primerDia = crearFechaLocal(anio, mes, 1);
        const diferencia = (diaSemana - primerDia.getDay() + 7) % 7;
        const fechaBase = sumarDias(
            primerDia,
            diferencia + ((ocurrencia - 1) * 7)
        );

        if (fechaBase.getMonth() !== mes - 1) {
            return null;
        }

        // El desplazamiento puede cruzar el límite de mes o de año.
        return sumarDias(fechaBase, desplazamiento);
    }

    return null;
}

function obtenerFechaProgramacionNovena(contenido, anio) {
    const evento = obtenerEventoProgramadorNovena(contenido);
    return evento
        ? obtenerFechaEventoCalendario(evento, anio)
        : null;
}

/*
 * Resuelve el periodo de novena a partir del evento que declara
 * schedulesNovena, sin cambiar la regla heredada de nueve días.
 */
function obtenerEstadoProgramacionNovena(contenido, fechaActual = obtenerFechaActual()) {
    if (!(fechaActual instanceof Date) || Number.isNaN(fechaActual.getTime())) {
        return null;
    }

    const anioActual = fechaActual.getFullYear();
    const fechaSoloDia = crearFechaLocal(
        anioActual,
        fechaActual.getMonth() + 1,
        fechaActual.getDate()
    );

    let fin = obtenerFechaProgramacionNovena(contenido, anioActual);
    if (!(fin instanceof Date)) {
        return null;
    }

    let inicio = sumarDias(fin, -8);

    if (fechaSoloDia < inicio) {
        return { estado: "proxima", dia: 0, inicio, fin };
    }

    if (fechaSoloDia > fin) {
        fin = obtenerFechaProgramacionNovena(contenido, anioActual + 1);
        if (!(fin instanceof Date)) {
            return null;
        }
        inicio = sumarDias(fin, -8);
        return { estado: "proxima", dia: 0, inicio, fin };
    }

    const diferencia = diferenciaDiasCalendario(inicio, fechaSoloDia);
    return {
        estado: "en-curso",
        dia: Math.min(9, diferencia + 1),
        inicio,
        fin
    };
}


/*
 * Devuelve los eventos visibles listos para presentación.
 * No elige un evento principal por posición: cada evento visible
 * conserva su identidad, ámbito y fecha calculada.
 */
function obtenerResumenEventosCalendario(contenido, anio = obtenerFechaActual().getFullYear()) {
    return normalizarEventosCalendario(contenido)
        .filter(evento => evento.displayInCalendar === true)
        .map(evento => {
            const fecha = obtenerFechaEventoCalendario(evento, anio);
            const fechaTexto = evento.type === "legacy-unknown"
                ? formatearFechaLiturgica(evento.legacyFeast)
                : (fecha
                    ? formatearFechaLiturgica({
                        day: fecha.getDate(),
                        month: fecha.getMonth() + 1
                    })
                    : "");

            const etiqueta = String(
                evento.label ||
                evento.legacyFeast?.text ||
                contenido?.name ||
                "Celebración"
            ).trim();

            return {
                id: String(evento.id || ""),
                type: evento.type || "legacy-unknown",
                label: etiqueta,
                fecha,
                fechaTexto,
                scope: copiarDatoCalendario(evento.scope || { type: "unknown" }),
                texto: evento.type === "legacy-unknown"
                    ? (fechaTexto || etiqueta)
                    : [etiqueta, fechaTexto].filter(Boolean).join(" · ")
            };
        });
}

/*
 * Agenda de celebraciones futuras: incluye eventos litúrgicos,
 * devocionales y conmemorativos, aunque no programen una novena.
 * Las fechas se resuelven con el modelo de eventos y su ámbito se conserva.
 */
function obtenerEtiquetaAmbitoCalendario(scope) {
    if (!scope || typeof scope !== "object") return "Ámbito no especificado";
    if (scope.type === "universal") return "Universal";
    const region = String(scope.region || scope.countryName || "").trim();
    if (region) return region;
    if (scope.country) return String(scope.country).trim();
    return scope.type === "unknown" ? "Ámbito no especificado" : "Ámbito particular";
}

function obtenerTipoEtiquetaCalendario(tipo) {
    const etiquetas = {
        liturgical: "Celebración litúrgica",
        devotional: "Celebración devocional",
        devotion: "Celebración devocional",
        anniversary: "Aniversario",
        commemorative: "Conmemoración",
        public: "Celebración pública",
        pastoral: "Jornada pastoral"
    };
    return etiquetas[String(tipo || "").toLowerCase()] || (tipo === "legacy-unknown" ? "Celebración sin clasificar" : "Celebración");
}

function coincideAmbitoCalendarioConPais(evento, pais = state.configuracion?.region || "CO") {
    const codigoPais = String(pais || "").trim().toUpperCase();
    const codigoEvento = String(evento?.scope?.country || "").trim().toUpperCase();
    if (!codigoPais || !codigoEvento || evento?.scope?.type === "universal") return true;
    return codigoEvento === codigoPais;
}

function obtenerProximasCelebracionesCalendario(catalogo = [], fechaActual = obtenerFechaActual(), ventanaDias = 30, limite = 8, pais = state.configuracion?.region || "CO") {
    if (!Array.isArray(catalogo) || !(fechaActual instanceof Date) ||
        Number.isNaN(fechaActual.getTime()) || !Number.isInteger(ventanaDias) ||
        ventanaDias < 0 || ventanaDias > 366 || !Number.isInteger(limite) ||
        limite < 1 || limite > 50) return [];

    const hoy = crearFechaLocal(fechaActual.getFullYear(), fechaActual.getMonth() + 1, fechaActual.getDate());
    return catalogo
        .filter(item => item && (item.status === "published" || !item.status))
        .flatMap(item => normalizarEventosCalendario(item)
            .filter(evento => evento.displayInCalendar === true && coincideAmbitoCalendarioConPais(evento, pais))
            .flatMap(evento => {
                let fecha = null;
                for (let desplazamientoAnio = 0; desplazamientoAnio <= 8; desplazamientoAnio++) {
                    const candidata = obtenerFechaEventoCalendario(evento, hoy.getFullYear() + desplazamientoAnio);
                    if (candidata instanceof Date && candidata >= hoy) {
                        fecha = candidata;
                        break;
                    }
                }
                if (!(fecha instanceof Date)) return [];
                const diasRestantes = diferenciaDiasCalendario(hoy, fecha);
                if (diasRestantes < 0 || diasRestantes > ventanaDias) return [];
                return [{
                    contenido: item, evento, fecha, diasRestantes,
                    ambito: obtenerEtiquetaAmbitoCalendario(evento.scope),
                    tipoEtiqueta: obtenerTipoEtiquetaCalendario(evento.type)
                }];
            }))
        .sort((a, b) => {
            if (a.diasRestantes !== b.diasRestantes) return a.diasRestantes - b.diasRestantes;
            const prioridad = valor => {
                const rango = String(valor || "").toLowerCase();
                if (rango.includes("solemnidad")) return 4;
                if (rango.includes("fiesta")) return 3;
                if (rango.includes("memoria")) return 2;
                return 0;
            };
            const diferenciaPrioridad = prioridad(b.evento.rank) - prioridad(a.evento.rank);
            if (diferenciaPrioridad) return diferenciaPrioridad;
            return String(a.evento.label || a.contenido.name || "").localeCompare(String(b.evento.label || b.contenido.name || ""), "es");
        })
        .slice(0, limite);
}

function obtenerTextoCelebracionesCalendario(contenido, anio) {
    return obtenerResumenEventosCalendario(contenido, anio)
        .map(evento => evento.texto)
        .filter(Boolean)
        .join(" · ");
}
