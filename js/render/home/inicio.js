/* ==========================================
   INICIO
   Amigos del Cielo
========================================== */

function obtenerPrioridadLiturgica(novena) {
    const rango = String(novena?.liturgicalRank || novena?.feast?.liturgicalRank || "").toLowerCase();

    if (rango.includes("solemnidad")) return 4;
    if (rango.includes("fiesta")) return 3;
    if (rango.includes("memoria")) return 2;
    if (rango.includes("feria")) return 1;

    return 0;
}

function obtenerCandidatosCalendario(catalogo = []) {
    if (!Array.isArray(catalogo)) {
        return [];
    }

    const publicados = catalogo.filter(
        novena => novena?.status === "published" || !novena?.status
    );

    return publicados
        .map(novena => {
            const estado = obtenerEstadoNovena(novena.feast);

            if (!estado) {
                return null;
            }

            const fechaRelevante =
                estado.estado === "en-curso"
                    ? estado.fin
                    : estado.inicio;

            return {
                novena,
                estado,
                fechaRelevante
            };
        })
        .filter(item => item?.fechaRelevante instanceof Date);
}

function obtenerNovenaCalendarioPrincipal(catalogo = []) {
    const candidatos = obtenerCandidatosCalendario(catalogo);

    if (!candidatos.length) {
        return obtenerNovenaDestacada(catalogo);
    }

    const enCurso = candidatos
        .filter(item => item.estado.estado === "en-curso")
        .sort((a, b) => {
            const fechaA = a.estado.fin.getTime();
            const fechaB = b.estado.fin.getTime();

            if (fechaA !== fechaB) {
                return fechaA - fechaB;
            }

            const prioridadA = obtenerPrioridadLiturgica(a.novena);
            const prioridadB = obtenerPrioridadLiturgica(b.novena);

            if (prioridadA !== prioridadB) {
                return prioridadB - prioridadA;
            }

            return String(a.novena.name || "")
                .localeCompare(String(b.novena.name || ""), "es");
        });

    if (enCurso.length) {
        return enCurso[0].novena;
    }

    const proximas = candidatos
        .filter(item => item.estado.estado === "proxima")
        .sort((a, b) => {
            const fechaA = a.estado.inicio.getTime();
            const fechaB = b.estado.inicio.getTime();

            if (fechaA !== fechaB) {
                return fechaA - fechaB;
            }

            const prioridadA = obtenerPrioridadLiturgica(a.novena);
            const prioridadB = obtenerPrioridadLiturgica(b.novena);

            if (prioridadA !== prioridadB) {
                return prioridadB - prioridadA;
            }

            const destacadaA = a.novena.featured === true ? 1 : 0;
            const destacadaB = b.novena.featured === true ? 1 : 0;

            if (destacadaA !== destacadaB) {
                return destacadaB - destacadaA;
            }

            return String(a.novena.name || "")
                .localeCompare(String(b.novena.name || ""), "es");
        });

    return proximas[0]?.novena || obtenerNovenaDestacada(catalogo);
}

function obtenerNovenaEnProgresoActiva(catalogo = [], progreso = {}) {
    if (!progreso || typeof progreso !== "object") {
        return null;
    }

    const candidatos = Object.entries(progreso)
        .map(([id, datos]) => {
            const novena = buscarNovenaPorId(catalogo, id);
            const estado = novena
                ? obtenerEstadoNovena(novena.feast)
                : null;

            if (
                !novena ||
                datos?.completada === true ||
                estado?.estado !== "en-curso"
            ) {
                return null;
            }

            return {
                novena,
                fecha: new Date(datos?.fecha || 0).getTime()
            };
        })
        .filter(Boolean)
        .sort((a, b) => b.fecha - a.fecha);

    return candidatos[0]?.novena || null;
}

/*
 * Las celebraciones del día se obtienen directamente de las
 * fechas de cada registro publicado, sin limitarse a santos.
 * La agenda conserva las coincidencias entre categorías.
 */
function obtenerCelebracionesDelDia(catalogo = [], fecha = obtenerFechaActual()) {
    if (!Array.isArray(catalogo)) {
        return [];
    }

    return catalogo
        .filter(item => {
            const estado = obtenerDiaProgramadoNovena(item?.feast, fecha);
            return estado?.fin instanceof Date &&
                estado.fin.getFullYear() === fecha.getFullYear() &&
                estado.fin.getMonth() === fecha.getMonth() &&
                estado.fin.getDate() === fecha.getDate();
        })
        .sort((a, b) => {
            const prioridadA = obtenerPrioridadLiturgica(a);
            const prioridadB = obtenerPrioridadLiturgica(b);

            if (prioridadA !== prioridadB) {
                return prioridadB - prioridadA;
            }

            return String(a.name || "")
                .localeCompare(String(b.name || ""), "es");
        });

    return [];
}

function obtenerSantoDelDia(catalogo = []) {
    return obtenerCelebracionesDelDia(catalogo)[0] || null;
}

function obtenerNovenasCalendarioProximas(catalogo = [], fecha = obtenerFechaActual(), ventanaDias = 8) {
    if (!Array.isArray(catalogo)) {
        return [];
    }

    return catalogo
        .map(novena => {
            const estado = obtenerDiaProgramadoNovena(novena?.feast, fecha);
            if (!estado) return null;

            const diasParaInicio = diferenciaDiasCalendario(fecha, estado.inicio);
            if (estado.estado !== "en-curso" &&
                (diasParaInicio < 0 || diasParaInicio > ventanaDias)) {
                return null;
            }

            return { novena, estado, diasParaInicio };
        })
        .filter(Boolean)
        .sort((a, b) => {
            if (a.estado.estado !== b.estado.estado) {
                return a.estado.estado === "en-curso" ? -1 : 1;
            }
            return a.estado.inicio - b.estado.inicio ||
                obtenerPrioridadLiturgica(b.novena) - obtenerPrioridadLiturgica(a.novena) ||
                String(a.novena.name || "").localeCompare(String(b.novena.name || ""), "es");
        });
}

function obtenerContenidoPrincipalInicio(catalogo = [], progreso = {}) {
    const santoDelDia = obtenerSantoDelDia(catalogo);

    if (santoDelDia) {
        return {
            novena: santoDelDia,
            tipo: "celebracion-del-dia"
        };
    }

    const activa = obtenerNovenaEnProgresoActiva(catalogo, progreso);

    if (activa) {
        return {
            novena: activa,
            tipo: "novena-en-curso"
        };
    }

    const proxima = obtenerNovenaCalendarioPrincipal(catalogo);

    return proxima
        ? {
            novena: proxima,
            tipo: "proxima-novena"
        }
        : null;
}

function obtenerProgresoPrincipal(catalogo = [], progreso = {}) {
    if (!Array.isArray(catalogo) || !progreso || typeof progreso !== "object") {
        return null;
    }

    const candidatos = catalogo
        .map(novena => ({
            novena,
            estado: obtenerEstadoProgresoNovena(novena?.id),
            fecha: new Date(progreso[novena?.id]?.fecha || 0).getTime()
        }))
        .filter(item => item.novena?.id && item.estado.iniciada && !item.estado.completada)
        .sort((a, b) => {
            if (a.estado.completada !== b.estado.completada) {
                return a.estado.completada ? 1 : -1;
            }
            return b.fecha - a.fecha;
        });

    const preferida = candidatos.find(
        item => item.novena.id === state.ultimaNovenaId
    );
    const seleccionada = preferida && !preferida.estado.completada
        ? preferida
        : candidatos[0];

    if (!seleccionada) return null;

    return {
        novena: seleccionada.novena,
        progreso: progreso[seleccionada.novena.id],
        estado: seleccionada.estado
    };
}

function obtenerMensajeCalendario(novena) {
    const estado =
        obtenerEstadoNovena(novena?.feast);

    if (!estado) {
        return "";
    }

    if (estado.estado === "en-curso") {
        return `Novena en curso · Día ${estado.dia} de 9`;
    }

    if (estado.estado === "proxima") {
        const inicio =
            formatearFechaLiturgica({
                day: estado.inicio.getDate(),
                month: estado.inicio.getMonth() + 1
            });

        return `Próximo inicio · ${inicio}`;
    }

    return "";
}

function obtenerTituloPrincipal(tipo) {
    if (tipo === "celebracion-del-dia") {
        return "Celebración de hoy";
    }

    if (tipo === "novena-en-curso") {
        return "Novena en curso";
    }

    return "Próxima novena";
}

function renderNovenasPausadasInicio(novenasPausadas = []) {
    if (!novenasPausadas.length) return "";
    const tarjetas = novenasPausadas.map(({ novena, estado }) => {
        const imagen = novena.image
            ? '<img src="' + escaparHTML(novena.image) + '" alt="" class="continue-image" loading="lazy">'
            : '<div class="continue-image continue-image-placeholder" aria-hidden="true">✦</div>';
        return '<article class="continue-card paused-continue-card">' + imagen +
            '<div class="continue-content"><h3>' + escaparHTML(novena.name) + '</h3><p>En pausa · siguiente: día ' + estado.siguienteDia + ' de ' + estado.totalDias + '</p><div class="progress-track" aria-label="' + estado.porcentaje + '% completado"><div class="progress-fill" style="width:' + estado.porcentaje + '%"></div></div></div>' +
            '<div class="button-group progress-card-actions"><button class="btn btn-primary continue-action" type="button" data-action="resume-novena" data-id="' + escaparHTML(novena.id) + '">Reanudar</button><button class="btn btn-outline" type="button" data-action="abandon-novena" data-id="' + escaparHTML(novena.id) + '">Dejar de rezar</button></div></article>';
    }).join("");
    return '<section class="continue-section paused-novenas-section" aria-labelledby="paused-novenas-title"><p class="section-kicker" id="paused-novenas-title">En pausa</p><p class="section-description">Puedes retomarlas cuando quieras; conservan los días que ya rezaste.</p><div class="continue-list">' + tarjetas + '</div></section>';
}

function renderInicio(catalogo = [], progreso = {}) {

    const principal =
        obtenerContenidoPrincipalInicio(catalogo, progreso);

    const continuidadEncontrada =
        obtenerProgresoPrincipal(
            catalogo,
            progreso
        );

    // Una novena pausada se administra en su propio bloque para evitar
    // duplicarla como recomendación principal de continuidad.
    const continuidad = continuidadEncontrada?.estado?.pausada
        ? null
        : continuidadEncontrada;

    const novenasConProgreso = typeof obtenerNovenasEnCurso === "function"
        ? obtenerNovenasEnCurso(catalogo)
            .map(novena => ({
                novena,
                progreso: progreso?.[novena.id] || {},
                estado: obtenerEstadoProgresoNovena(novena.id)
            }))
            .sort((a, b) => {
                if (a.estado.completada !== b.estado.completada) {
                    return a.estado.completada ? 1 : -1;
                }
                const fechaA = new Date(a.progreso?.fecha || 0).getTime();
                const fechaB = new Date(b.progreso?.fecha || 0).getTime();
                return fechaB - fechaA;
            })
        : [];

    const novenasPausadas = typeof obtenerNovenasPausadas === "function"
        ? obtenerNovenasPausadas(catalogo).map(novena => ({
            novena,
            estado: obtenerEstadoProgresoNovena(novena.id),
            progreso: progreso?.[novena.id] || {}
        })).sort((a, b) =>
            new Date(b.progreso?.fecha || 0).getTime() -
            new Date(a.progreso?.fecha || 0).getTime()
        )
        : [];

    if (!principal?.novena) {
        if (novenasPausadas.length) {
            return renderEmptyState(
                "Tus novenas están en pausa",
                "Puedes retomarlas cuando quieras; conservan los días que ya rezaste."
            ) + renderNovenasPausadasInicio(novenasPausadas);
        }
        return renderEmptyState(
            "No hay novenas disponibles",
            "Agrega una novena al catálogo para comenzar."
        );
    }

    const santo = principal.novena;

    const novenaContinuar =
        continuidad?.novena || santo;

    const dia =
        continuidad?.progreso?.dia || 1;

    const total =
        Number(
            continuidad?.novena?.novena?.days
        ) || APP_CONFIG.diasNovena;

    const completada =
        continuidad?.progreso?.completada === true;

    const diasVisitados =
        Array.isArray(
            continuidad?.progreso?.diasVisitados
        )
            ? continuidad.progreso.diasVisitados.length
            : Array.isArray(continuidad?.progreso?.completados)
                ? continuidad.progreso.completados.length
                : 0;

    const porcentaje =
        continuidad
            ? Math.min(
                100,
                Math.round(
                    (diasVisitados / total) * 100
                )
            )
            : 0;

    const tituloPrincipal =
        obtenerTituloPrincipal(principal.tipo);

    const mensajeCalendario =
        obtenerMensajeCalendario(santo);

    const imagenPrincipal = santo.image
        ? `
                <img
                    src="${escaparHTML(santo.image)}"
                    alt="${escaparHTML(santo.name)}"
                    class="saint-of-day-image"
                    loading="eager">
            `
        : `
                <div
                    class="saint-of-day-placeholder"
                    aria-hidden="true">
                    ✦
                </div>
            `;

    const imagenContinuar = novenaContinuar.image
        ? `
                    <img
                        src="${escaparHTML(novenaContinuar.image)}"
                        alt=""
                        class="continue-image"
                        loading="lazy">
            `
        : `
                    <div
                        class="continue-image continue-image-placeholder"
                        aria-hidden="true">
                        ✦
                    </div>
            `;

    const esCelebracionDelDia = principal.tipo === "celebracion-del-dia";
    const mostrarPerfilSanto = false;

    const accionPrincipal = "open-novena";
    const textoBoton = esCelebracionDelDia ? "Rezar esta novena" : "Abrir novena";

    const celebracionesHoy = obtenerCelebracionesDelDia(catalogo);
    const agendaNovenas = obtenerNovenasCalendarioProximas(catalogo);

    return `

        <section class="dashboard">

            <section class="saint-of-day">

                <p class="eyebrow">
                    ${tituloPrincipal}
                </p>

                ${imagenPrincipal}

                <h2>
                    ${escaparHTML(santo.name)}
                </h2>

                <p class="saint-of-day-title">
                    ${escaparHTML(santo.title)}
                </p>

                <p class="saint-of-day-feast">
                    ${escaparHTML(formatearFechaLiturgica(santo.feast))}
                </p>

                ${mensajeCalendario ? `
                    <p class="calendar-status">
                        ${escaparHTML(mensajeCalendario)}
                    </p>
                ` : ""}

                <button
                    class="btn btn-primary btn-hero"
                    type="button"
                    data-action="${accionPrincipal}"
                    data-id="${escaparHTML(santo.id)}">
                    ${textoBoton}
                </button>

            </section>

            ${celebracionesHoy.length > 1 ? `
                <section class="calendar-agenda" aria-labelledby="today-feasts-title">
                    <h2 id="today-feasts-title">Otras celebraciones de hoy</h2>
                    <ul class="calendar-agenda-list">
                        ${celebracionesHoy.slice(1).map(item => `
                            <li>
                                <span>${escaparHTML(item.name)}</span>
                                <span class="calendar-agenda-category">${escaparHTML(item.category || "Celebración")}</span>
                                <button type="button" class="btn btn-secondary" data-action="open-novena" data-id="${escaparHTML(item.id)}">Abrir</button>
                            </li>
                        `).join("")}
                    </ul>
                </section>
            ` : ""}

            <section class="calendar-agenda" aria-labelledby="upcoming-novenas-title">
                <h2 id="upcoming-novenas-title">Novenas próximas</h2>
                ${agendaNovenas.length ? `
                    <ul class="calendar-agenda-list">
                        ${agendaNovenas.map(({ novena, estado, diasParaInicio }) => {
                            const mensaje = estado.estado === "en-curso"
                                ? (estado.dia === 1
                                    ? "Comienza hoy"
                                    : `En curso · Día ${estado.dia} de 9`)
                                : diasParaInicio === 0
                                    ? "Comienza hoy"
                                    : `Comienza en ${diasParaInicio} ${diasParaInicio === 1 ? "día" : "días"}`;
                            const fechaInicio = formatearFechaLiturgica({
                                day: estado.inicio.getDate(),
                                month: estado.inicio.getMonth() + 1
                            });
                            const fechaFin = formatearFechaLiturgica(novena.feast);
                            return `
                                <li>
                                    <div class="calendar-agenda-content">
                                        <strong>${escaparHTML(novena.name)}</strong>
                                        <span>${escaparHTML(mensaje)} · ${escaparHTML(fechaInicio)} – ${escaparHTML(fechaFin)}</span>
                                    </div>
                                    <button type="button" class="btn btn-secondary" data-action="open-novena" data-id="${escaparHTML(novena.id)}">${estado.estado === "en-curso" ? "Continuar" : "Comenzar"}</button>
                                </li>
                            `;
                        }).join("")}
                    </ul>
                ` : "<p>No hay novenas que comiencen en los próximos ocho días.</p>"}
            </section>

            <section
                id="install-app-card"
                class="install-app-card"
                aria-labelledby="install-app-title"
                hidden>

                <div class="install-app-content">
                    <p class="install-app-kicker">
                        Amigos del Cielo
                    </p>

                    <h2 id="install-app-title">
                        Lleva tus novenas contigo
                    </h2>

                    <p>
                        Instala la aplicación para tener tus
                        novenas siempre a mano y acceder a ellas
                        incluso sin conexión.
                    </p>
                </div>

                <div class="install-app-actions">
                    <button
                        id="install-app"
                        class="btn btn-primary"
                        type="button">
                        Instalar aplicación
                    </button>

                    <button
                        id="install-app-dismiss"
                        class="btn btn-secondary"
                        type="button">
                        Ahora no
                    </button>
                </div>

            </section>

            <section class="home-search">

                <p class="section-kicker">
                    ¿Qué quieres rezar hoy?
                </p>

                <div class="search-box">

                    <span
                        class="search-box-icon"
                        aria-hidden="true">
                        🔎
                    </span>

                    <input
                        id="home-search"
                        type="search"
                        value="${escaparHTML(state.busqueda || "")}"
                        placeholder="Buscar una novena, santo o devoción..."
                        autocomplete="off"
                        aria-label="Buscar una novena, santo o devoción"
                        aria-controls="home-search-results"
                        aria-expanded="false">

                </div>

                <div
                    id="home-search-results"
                    class="search-results"
                    hidden>
                </div>

            </section>

            <section class="continue-section">

                <p class="section-kicker">
                    ${novenasConProgreso.length > 0
                        ? "Continuar"
                        : (mostrarPerfilSanto ? "Conocer" : (continuidad ? "Continuar" : "Comenzar"))}
                </p>

                <div class="continue-list">

                    ${novenasConProgreso.length > 0
                        ? novenasConProgreso.map(({ novena, estado }) => {
                            const diaNovena = estado.siguienteDia;
                            const totalNovena = estado.totalDias;
                            const porcentajeNovena = estado.porcentaje;
                            const completadaNovena = estado.completada;
                            const textoEstado = completadaNovena
                                ? "Novena completada"
                                : `Siguiente: día ${diaNovena} de ${totalNovena}`;
                            const accion = completadaNovena
                                ? "restart-novena"
                                : "continue-novena";
                            const textoAccion = completadaNovena
                                ? "Volver a rezar"
                                : "Continuar";

                            const imagen =
                                novena.image
                                    ? `
                                        <img
                                            src="${escaparHTML(novena.image)}"
                                            alt=""
                                            class="continue-image"
                                            loading="lazy">
                                    `
                                    : `
                                        <div
                                            class="continue-image continue-image-placeholder"
                                            aria-hidden="true">
                                            ✦
                                        </div>
                                    `;

                            return `
                                <article class="continue-card">
                                    ${imagen}
                                    <div class="continue-content">
                                        <h3>${escaparHTML(novena.name)}</h3>
                                        <p>${textoEstado}</p>
                                        <div class="progress-track"
                                             aria-label="${porcentajeNovena}% completado">
                                            <div class="progress-fill"
                                                 style="width:${porcentajeNovena}%">
                                            </div>
                                        </div>
                                    </div>
                                    <div class="button-group progress-card-actions">
                                        <button class="btn btn-primary continue-action" type="button" data-action="${accion}" data-id="${escaparHTML(novena.id)}">${textoAccion}</button>
                                        ${!completadaNovena ? '<button class="btn btn-outline" type="button" data-action="pause-novena" data-id="' + escaparHTML(novena.id) + '">Pausar</button>' : ""}
                                    </div>
                                </article>
                            `;
                        }).join("")
                        : `
                            <article class="continue-card">

                                ${imagenContinuar}

                                <div class="continue-content">

                                    <h3>
                                        ${escaparHTML(novenaContinuar.name)}
                                    </h3>

                                    <p>
                                        ${mostrarPerfilSanto
                                            ? "Descubre su vida y su testimonio"
                                            : (continuidad
                                                ? (completada
                                                    ? "Novena completada"
                                                    : `Día ${dia} de ${total}`)
                                                : "Aún no has iniciado esta novena")}
                                    </p>

                                    ${continuidad ? `
                                        <div
                                            class="progress-track"
                                            aria-label="${porcentaje}% completado">

                                            <div
                                                class="progress-fill"
                                                style="width:${porcentaje}%">
                                            </div>

                                        </div>
                                    ` : ""}

                                </div>

                                <button
                                    class="btn btn-primary continue-action"
                                    type="button"
                                    data-action="${mostrarPerfilSanto ? "open-profile" : (completada ? "restart-novena" : "continue-novena")}"
                                    data-id="${escaparHTML(novenaContinuar.id)}">

                                    ${mostrarPerfilSanto
                                        ? "Conocer al santo"
                                        : (completada
                                            ? "Volver a rezar"
                                            : (continuidad ? "Continuar" : "Comenzar"))}

                                </button>

                            </article>
                        `}

                </div>

            </section>

            ${renderNovenasPausadasInicio(novenasPausadas)}

        </section>

    `;
}
