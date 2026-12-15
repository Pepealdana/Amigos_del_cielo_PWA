/* ==========================================
   MI CAMINO
   Amigos del Cielo
========================================== */

function obtenerDatosAmigoDelCielo(patronoAnual = {}) {
    const anio = new Date().getFullYear();
    const registro = patronoAnual?.[String(anio)];

    if (!registro?.santoId) return null;

    const santo = (state.catalogosV2?.santos || [])
        .find(item => item?.id === registro.santoId);

    if (!santo) return null;

    return { anio, registro, santo };
}

function renderCamino(
    catalogo = [],
    progreso = {},
    favoritos = [],
    patronoAnual = {}
) {
    const patron = obtenerDatosAmigoDelCielo(patronoAnual);

    const entradasProgreso = Object.entries(progreso || {})
        .filter(([id]) => buscarNovenaPorId(catalogo, id))
        .sort((a, b) =>
            new Date(b[1]?.fecha || 0).getTime() -
            new Date(a[1]?.fecha || 0).getTime()
        );

    /*
     * Una novena solo cuenta como "En curso" si conserva progreso
     * real de la oración actual. Al abandonar una novena se limpian
     * los días rezados y el registro queda disponible para retomarla
     * más adelante, pero no debe seguir apareciendo como activa.
     */
    const novenasEnCurso = entradasProgreso.filter(([id]) => {
        const estado = obtenerEstadoProgresoNovena(id);
        return estado.iniciada && !estado.completada;
    }).length;

    const novenasCompletadas = entradasProgreso.filter(([id]) =>
        obtenerEstadoProgresoNovena(id).completada
    ).length;

    const catalogos = state.catalogosV2 || {};

    const resolverCompletados = (lista = []) => (Array.isArray(lista) ? lista : [])
        .map(item => ({
            item,
            progreso: state.progreso?.[item?.id],
            estado: obtenerEstadoProgresoNovena(item?.id),
            historial: typeof obtenerHistorialCompletaciones === "function"
                ? obtenerHistorialCompletaciones(item?.id)
                : []
        }))
        .filter(({ item, estado }) => item?.id && estado.completada);

    const obtenerFechaUltimaCompletacion = registro =>
        registro?.historial?.length
            ? registro.historial[registro.historial.length - 1]?.fechaFinalizacion
            : registro?.progreso?.fechaFinalizacion || registro?.progreso?.fecha || 0;

    const ordenarPorUltimaCompletacion = (a, b) =>
        new Date(obtenerFechaUltimaCompletacion(b)).getTime() -
        new Date(obtenerFechaUltimaCompletacion(a)).getTime();

    const amigosDelCielo = resolverCompletados(catalogos.santos)
        .sort(ordenarPorUltimaCompletacion);

    const beatosDelCamino = resolverCompletados(catalogos.beatos)
        .sort(ordenarPorUltimaCompletacion);

    const jardinDeMaria = resolverCompletados(catalogos.maria)
        .sort(ordenarPorUltimaCompletacion);

    const misDevociones = resolverCompletados(catalogos.devociones)
        .sort(ordenarPorUltimaCompletacion);

    const renderCaminoCollection = (items, tipo, titulo, descripcion, rutaExplorar, textoExplorar) => {
        const coleccion = Array.isArray(items) ? items : [];
        const idSeccion = `camino-collection-${tipo}`;
        const cantidad = coleccion.length;
        const etiquetaCantidad = cantidad === 1 ? "encuentro" : "encuentros";

        const tarjetas = coleccion.map(({ item, progreso, historial }) => {
            const estado = obtenerEstadoProgresoNovena(item.id);
            const etiqueta = progreso && estado.iniciada && !estado.completada
                ? "En curso"
                : `${historial.length} ${historial.length === 1 ? "novena" : "novenas"}`;

            return `
                <button class="camino-gallery-card" type="button"
                    data-action="open-camino-profile" data-id="${escaparHTML(item.id)}"
                    aria-label="Abrir ${escaparHTML(item.name)}. ${escaparHTML(etiqueta)}">
                    <span class="camino-gallery-image">
                        ${item.image
                            ? `<img src="${escaparHTML(item.image)}" alt="" loading="lazy">`
                            : `<span class="camino-friend-placeholder" aria-hidden="true">✦</span>`}
                    </span>
                    <span class="camino-gallery-caption">
                        <strong>${escaparHTML(item.name)}</strong>
                        <small>${escaparHTML(etiqueta)}</small>
                    </span>
                </button>
            `;
        }).join("");

        return `
            <details class="camino-collection camino-collection-${tipo}" ${cantidad ? "" : ""}>
                <summary class="camino-accordion-trigger" aria-controls="${idSeccion}">
                    <span class="camino-accordion-copy">
                        <span class="camino-section-eyebrow">Colección personal</span>
                        <strong>${titulo}</strong>
                        <small>${descripcion}</small>
                    </span>
                    <span class="camino-accordion-end">
                        <span class="camino-collection-count" aria-label="${cantidad} ${etiquetaCantidad}">${cantidad}</span>
                        <span class="camino-accordion-chevron" aria-hidden="true"></span>
                    </span>
                </summary>
                <div class="camino-collection-panel" id="${idSeccion}">
                    ${cantidad
                        ? `<div class="camino-gallery" role="list" aria-label="${titulo}">${tarjetas}</div>`
                        : `
                            <div class="camino-collection-empty">
                                <span class="camino-collection-empty-mark" aria-hidden="true">✦</span>
                                <div>
                                    <strong>Aún no hay encuentros en esta colección.</strong>
                                    <p>Cuando completes una novena, su imagen aparecerá aquí.</p>
                                    <button class="camino-text-link" type="button" data-route="${rutaExplorar}">${textoExplorar}</button>
                                </div>
                            </div>
                        `}
                </div>
            </details>
        `;
    };

    const coleccionesHTML = [
        renderCaminoCollection(amigosDelCielo, "santos", "Mis santos", "Santos con quienes has caminado.", "santos", "Explorar santos"),
        renderCaminoCollection(beatosDelCamino, "beatos", "Mis beatos", "Beatos que han acompañado tu oración.", "beatos", "Explorar beatos"),
        renderCaminoCollection(jardinDeMaria, "maria", "Jardín de María", "Advocaciones marianas que ya forman parte de tu camino.", "maria", "Conocer a María"),
        renderCaminoCollection(misDevociones, "devociones", "Mis devociones", "Devociones cuyas novenas ya has recorrido.", "devociones", "Explorar devociones")
    ].join("");

    const estadoCirculoHTML = "";

    const anioActual = new Date().getFullYear();

    const historialPatronos = Object.entries(patronoAnual || {})
        .map(([anio, registro]) => ({
            anio: Number(anio),
            santo: (state.catalogosV2?.santos || [])
                .find(item => item?.id === registro?.santoId)
        }))
        .filter(item => item.anio < anioActual && item.santo)
        .sort((a, b) => b.anio - a.anio);

    const historialHTML = historialPatronos.length
        ? `
            <section class="annual-patron-history" aria-labelledby="patron-history-title">

                <h3 id="patron-history-title">
                    Mis amigos del cielo de años anteriores
                </h3>

                <div class="annual-patron-history-list">
                    ${historialPatronos.map(item => `
                        <article class="annual-patron-history-item">

                            ${item.santo.image ? `
                                <img
                                    src="${escaparHTML(item.santo.image)}"
                                    alt=""
                                    class="annual-patron-history-image"
                                    loading="lazy">
                            ` : ""}

                            <div>
                                <strong>${escaparHTML(String(item.anio))}</strong>
                                <span>${escaparHTML(item.santo.name)}</span>
                            </div>

                        </article>
                    `).join("")}
                </div>

            </section>
        `
        : "";

    return `
        <section class="page-shell camino-page">

            <header class="page-header">
                <h2 class="page-title">Mi camino</h2>
                <p class="page-subtitle">
                    Un espacio para recordar tus encuentros, retomar la oración y seguir caminando junto a quienes te acercan a Cristo.
                </p>
            </header>

            <section class="annual-patron-card">

                <div class="annual-patron-header">
                    <span class="annual-patron-kicker">
                        Amigo del cielo para el año:
                    </span>
                    <span class="annual-patron-year">
                        ${new Date().getFullYear()}
                    </span>
                </div>

                ${patron ? `
                    <div class="annual-patron-result">

                        ${patron.santo.image ? `
                            <img
                                src="${escaparHTML(patron.santo.image)}"
                                alt="${escaparHTML(patron.santo.name)}"
                                class="annual-patron-image"
                                loading="eager">
                        ` : `
                            <div
                                class="annual-patron-placeholder"
                                aria-hidden="true">
                                ✦
                            </div>
                        `}

                        <div class="annual-patron-content">

                            <p class="annual-patron-label">
                                Tu amigo del cielo para ${patron.anio}
                            </p>

                            <h3>
                                ${escaparHTML(patron.santo.name)}
                            </h3>

                            ${patron.santo.title ? `
                                <p class="annual-patron-title">
                                    ${escaparHTML(patron.santo.title)}
                                </p>
                            ` : ""}

                            ${patron.santo.feast?.text ? `
                                <p class="annual-patron-feast">
                                    ${escaparHTML(patron.santo.feast.text)}
                                </p>
                            ` : ""}

                            <p class="annual-patron-date">
                                Recibido el
                                ${escaparHTML(
                                    new Date(patron.registro.fechaAsignacion)
                                        .toLocaleDateString("es-CO", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric"
                                        })
                                )}
                            </p>

                            <button
                                class="btn btn-primary"
                                type="button"
                                data-action="open-patron-profile"
                                data-id="${escaparHTML(patron.santo.id)}">
                                Conocer a mi amigo del cielo
                            </button>

                        </div>

                    </div>

                ` : `

                    <div class="annual-patron-intro">

                        <div class="annual-patron-symbol" aria-hidden="true">
                            ✦
                        </div>

                        <h3>
                            Un amigo para caminar este año
                        </h3>

                        <p>
                            Antes de realizar el sorteo, haz una breve
                            oración y pide al Espíritu Santo que te ayude
                            a recibir este momento con fe.
                        </p>

                        <div class="annual-patron-prayer">
                            <p>
                                Espíritu Santo, acompáñame en este momento.
                                Abre mi corazón para recibir con fe a este
                                amigo del cielo, conocer su vida, aprender de
                                sus virtudes y caminar más cerca de Cristo.
                                Amén.
                            </p>
                        </div>

                        <button
                            class="btn btn-accent"
                            type="button"
                            data-action="draw-patron">
                            Conocer a mi amigo del cielo
                        </button>

                        <p class="annual-patron-tradition">
                            Esta experiencia está inspirada en una práctica
                            que Santa Faustina recoge en su Diario y que hoy
                            continúa promoviendo Faustinum: recibir por sorteo
                            un patrono especial para acompañar el año.
                        </p>

                    </div>

                `}

            </section>

            ${historialHTML}

            <section class="camino-prayer-hub" aria-labelledby="camino-prayer-hub-title">
                <div class="camino-section-intro">
                    <div>
                        <p class="camino-section-eyebrow">Tu recorrido</p>
                        <h3 id="camino-prayer-hub-title">Mi vida de oración</h3>
                    </div>
                    <p>Lo que has guardado y las novenas que puedes retomar, reunidos en un mismo lugar.</p>
                </div>

                <div class="camino-prayer-grid">
                    <article class="camino-prayer-card camino-prayer-favorites">
                        <div class="camino-prayer-card-top">
                            <span class="camino-prayer-symbol" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M20.8 8.8c0 5.2-8.8 10.2-8.8 10.2S3.2 14 3.2 8.8A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.8 2.4Z"/>
                                </svg>
                            </span>
                            <span class="camino-prayer-number">${Array.isArray(favoritos) ? favoritos.length : 0}</span>
                        </div>
                        <div class="camino-prayer-card-copy">
                            <h4>Mis favoritos</h4>
                            <p>Contenidos que has guardado para volver a ellos en otro momento.</p>
                        </div>
                        <button class="camino-prayer-action" type="button" data-route="favoritas">
                            Ver favoritos <span aria-hidden="true">→</span>
                        </button>
                    </article>

                    <article class="camino-prayer-card camino-prayer-progress">
                        <div class="camino-prayer-card-top">
                            <span class="camino-prayer-symbol" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="8.5"/>
                                    <path d="M12 7v5l3.2 2"/>
                                </svg>
                            </span>
                            <span class="camino-prayer-number camino-prayer-number-word">Novenas</span>
                        </div>
                        <div class="camino-prayer-card-copy">
                            <h4>Mi progreso</h4>
                            <div class="camino-prayer-stats">
                                <span><strong>${novenasEnCurso}</strong><small>En curso</small></span>
                                <span><strong>${novenasCompletadas}</strong><small>Completadas</small></span>
                            </div>
                        </div>
                        <button class="camino-prayer-action" type="button" data-route="progreso">
                            Retomar mi camino <span aria-hidden="true">→</span>
                        </button>
                    </article>
                </div>
            </section>

            ${estadoCirculoHTML}

            ${coleccionesHTML}

            <section class="camino-explorer library-discover" aria-labelledby="camino-explorer-title">

                <div class="camino-explorer-inner">
                    <div class="camino-explorer-hero">
                    <div>
                        <p class="library-kicker">Conoce un camino</p>
                        <h3 id="camino-explorer-title">¿Qué quieres aprender de un santo?</h3>
                        <p>
                            La santidad no se queda en una idea. Se descubre en decisiones,
                            gestos y formas concretas de amar a Dios y a los demás.
                        </p>
                    </div>
                </div>

                <div class="library-discover-modes" aria-label="Formas de explorar">
                    <button
                        class="library-discover-mode ${state.bibliotecaExplorador?.modo === "intencion" ? "is-active" : ""}"
                        type="button"
                        data-action="library-explorer-mode"
                        data-mode="intencion"
                        aria-pressed="${state.bibliotecaExplorador?.modo === "intencion"}">
                        <span>
                            <strong>Desde lo que estoy viviendo</strong>
                            <small>Encuentra testimonios relacionados con una situación.</small>
                        </span>
                    </button>

                    <button
                        class="library-discover-mode ${state.bibliotecaExplorador?.modo === "virtud" ? "is-active" : ""}"
                        type="button"
                        data-action="library-explorer-mode"
                        data-mode="virtud"
                        aria-pressed="${state.bibliotecaExplorador?.modo === "virtud"}">
                        <span>
                            <strong>Desde una virtud</strong>
                            <small>Elige una virtud y descubre cómo la vivieron otros.</small>
                        </span>
                    </button>
                </div>

                    ${renderExploradorBiblioteca()}
                </div>

            </section>


        </section>
    `;
}