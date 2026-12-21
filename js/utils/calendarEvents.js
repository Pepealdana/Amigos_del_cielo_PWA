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
