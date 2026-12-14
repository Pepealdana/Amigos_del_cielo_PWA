/* ==========================================
   BIBLIOTECA ESPIRITUAL
   Amigos del Cielo
========================================== */

function obtenerContenidoBiblioteca() {
    if (Array.isArray(state.catalogo) && state.catalogo.length) {
        return state.catalogo.filter(item => item?.status === "published");
    }

    /*
     * Fallback para el primer render: si el catálogo plano todavía no ha
     * terminado de construirse, usamos directamente los cuatro catálogos V2.
     */
    const categorias = ["santos", "beatos", "maria", "devociones"];
    return categorias.flatMap(categoria =>
        Array.isArray(state.catalogosV2?.[categoria])
            ? state.catalogosV2[categoria].filter(item => item?.status === "published")
            : []
    );
}

function obtenerSantoDelDiaBiblioteca() {
    const santos = Array.isArray(state.catalogosV2?.santos)
        ? state.catalogosV2.santos
        : [];

    return typeof obtenerSantoDelDia === "function"
        ? obtenerSantoDelDia(santos)
        : null;
}

function obtenerNovenaEnCursoBiblioteca() {
    if (typeof obtenerProgresoPrincipal !== "function") {
        return null;
    }

    return obtenerProgresoPrincipal(
        obtenerContenidoBiblioteca(),
        state.progreso || {}
    );
}

function obtenerProximaCelebracionBiblioteca() {
    if (typeof obtenerCandidatosCalendario !== "function") {
        return null;
    }

    const candidatos = obtenerCandidatosCalendario(
        obtenerContenidoBiblioteca()
    )
        .filter(item => item.estado?.estado === "proxima")
        .sort((a, b) =>
            a.fechaRelevante.getTime() - b.fechaRelevante.getTime()
        );

    return candidatos[0] || null;
}

function calcularDiasHastaBiblioteca(fecha) {
    if (!(fecha instanceof Date)) {
        return null;
    }

    const hoy = new Date();
    const inicioHoy = new Date(
        hoy.getFullYear(),
        hoy.getMonth(),
        hoy.getDate()
    );

    const inicioFecha = new Date(
        fecha.getFullYear(),
        fecha.getMonth(),
        fecha.getDate()
    );

    return Math.max(
        0,
        Math.round(
            (inicioFecha.getTime() - inicioHoy.getTime()) /
            86400000
        )
    );
}

function renderBiblioteca(catalogo = []) {
    const contenido = obtenerContenidoBiblioteca();
    const santoDelDia = obtenerSantoDelDiaBiblioteca();
    const novenaEnCurso = obtenerNovenaEnCursoBiblioteca();
    const proxima = obtenerProximaCelebracionBiblioteca();

    const santos = Array.isArray(state.catalogosV2?.santos)
        ? state.catalogosV2.santos.filter(item => item?.status === "published")
        : [];

    const beatos = Array.isArray(state.catalogosV2?.beatos)
        ? state.catalogosV2.beatos.filter(item => item?.status === "published")
        : [];

    const maria = Array.isArray(state.catalogosV2?.maria)
        ? state.catalogosV2.maria.filter(item => item?.status === "published")
        : [];

    const devociones = Array.isArray(state.catalogosV2?.devociones)
        ? state.catalogosV2.devociones.filter(item => item?.status === "published")
        : [];

    const diasProxima = proxima
        ? calcularDiasHastaBiblioteca(proxima.estado.inicio)
        : null;

    const estadoProgresoBiblioteca = novenaEnCurso?.estado || null;
    const porcentaje = estadoProgresoBiblioteca?.porcentaje || 0;
    const diaContinuacionBiblioteca =
        estadoProgresoBiblioteca?.siguienteDia || 1;

    return `
        <section class="library-new page-shell">

            <header class="library-hero">
                <p class="section-kicker">Tu espacio de oración</p>
                <h2 class="page-title">Biblioteca espiritual</h2>
                <p class="page-subtitle">
                    Un lugar para encontrar qué rezar, qué conocer
                    y qué celebrar hoy.
                </p>
            </header>

            <section class="library-santidad" aria-labelledby="library-santidad-title">
<div class="library-section-heading"><div><p class="library-kicker">Una mirada diferente</p><h3 id="library-santidad-title">Los santos también tuvieron un camino</h3></div></div>
<div class="library-santidad-intro"><p>Los santos no fueron personas perfectas desde el comienzo. Cada uno recorrió una historia distinta: algunos descubrieron a Dios desde muy jóvenes; otros cambiaron de rumbo; otros aprendieron a amar en medio de la vida cotidiana y de la prueba.</p><p>Conocer sus historias no significa copiarlas. Significa descubrir cómo la fe, la esperanza y el amor pueden transformar una vida concreta.</p></div>
<div class="library-santidad-paths" aria-label="Distintas formas de recorrer un camino de fe">
<div class="library-santidad-path"><div><strong>Comenzar desde joven</strong><p>Una vocación descubierta temprano.</p></div></div>
<div class="library-santidad-path"><div><strong>Recomenzar</strong><p>Una conversión o un cambio profundo de rumbo.</p></div></div>
<div class="library-santidad-path"><div><strong>Vivir lo cotidiano</strong><p>La fe vivida en la familia, el trabajo y el servicio.</p></div></div>
<div class="library-santidad-path"><div><strong>Perseverar en la prueba</strong><p>Aprender a amar y servir en circunstancias difíciles.</p></div></div></div>
<div class="library-santidad-callout"><strong>Tu camino también está comenzando.</strong><p>No necesitas ser perfecto para comenzar a seguir a Cristo.</p></div>
</section>

<section class="library-today" aria-labelledby="library-today-title">
                <div class="library-section-heading">
                    <div>
                        <p class="library-kicker">Para hoy</p>
                        <h3 id="library-today-title">Un momento para acercarte a Dios</h3>
                    </div>
                    
                </div>

                ${santoDelDia ? `
                    <article class="library-today-card">
                        ${santoDelDia.image ? `
                            <img
                                src="${escaparHTML(santoDelDia.image)}"
                                alt="${escaparHTML(santoDelDia.name)}"
                                class="library-today-image"
                                loading="eager">
                        ` : `
                            <div class="library-today-image library-image-placeholder" aria-hidden="true">✦</div>
                        `}

                        <div class="library-today-content">
                            <span class="library-card-label">Santo del día</span>
                            <h4>${escaparHTML(santoDelDia.name)}</h4>
                            ${santoDelDia.title ? `
                                <p>${escaparHTML(santoDelDia.title)}</p>
                            ` : ""}
                            ${santoDelDia.feast?.text ? `
                                <span class="library-card-meta">
                                    ${escaparHTML(santoDelDia.feast.text)}
                                </span>
                            ` : ""}
                            <button
                                class="btn btn-primary"
                                type="button"
                                data-action="${(state.catalogo || []).some(novena => novena.id === santoDelDia.id) ? "open-novena" : "open-profile"}"
                                data-id="${escaparHTML(santoDelDia.id)}">
                                ${(state.catalogo || []).some(novena => novena.id === santoDelDia.id) ? "Abrir novena" : "Conocerlo"}
                            </button>
                        </div>
                    </article>
                ` : `
                    <div class="library-empty-today">
                        
                        <p>Hoy puedes dedicar un momento a la oración, continuar una novena o descubrir un nuevo santo.</p>
                    </div>
                `}
            </section>

            <section class="library-actions" aria-labelledby="library-actions-title">
                <div class="library-section-heading">
                    <div>
                        <p class="library-kicker">Explorar</p>
                        <h3 id="library-actions-title">¿Qué quieres hacer?</h3>
                    </div>
                </div>

                <div class="library-action-grid">

                    <button class="library-action-card" type="button" data-route="novenas">
                        
                        <span class="library-action-text">
                            <strong>Novenas</strong>
                            <small>Comienza o continúa una novena.</small>
                        </span>
                        
                    </button>

                    <button class="library-action-card" type="button" data-route="devociones">
                        
                        <span class="library-action-text">
                            <strong>Devociones</strong>
                            <small>Encuentra una forma de oración para este momento.</small>
                        </span>
                        
                    </button>

                    <button class="library-action-card" type="button" data-route="maria">
                        
                        <span class="library-action-text">
                            <strong>María</strong>
                            <small>Descubre advocaciones y su tradición devocional.</small>
                        </span>
                        
                    </button>

                    <button class="library-action-card" type="button" data-route="santos">
                        
                        <span class="library-action-text">
                            <strong>Conocer santos</strong>
                            <small>Explora vidas, vocaciones y testimonios de santidad.</small>
                        </span>
                        
                    </button>

                </div>
            </section>

            ${novenaEnCurso ? `
                <section class="library-continuity" aria-labelledby="library-continuity-title">
                    <div class="library-section-heading">
                        <div>
                            <p class="library-kicker">Tu oración</p>
                            <h3 id="library-continuity-title">Continúa donde lo dejaste</h3>
                        </div>
                    </div>

                    <article class="library-continuity-card">
                        ${novenaEnCurso.novena.image ? `
                            <img
                                src="${escaparHTML(novenaEnCurso.novena.image)}"
                                alt=""
                                class="library-continuity-image"
                                loading="lazy">
                        ` : ""}

                        <div class="library-continuity-content">
                            <strong>${escaparHTML(novenaEnCurso.novena.name)}</strong>
                            <span>
                                Día ${escaparHTML(String(diaContinuacionBiblioteca))}
                                de ${escaparHTML(String(APP_CONFIG.diasNovena || 9))}
                            </span>

                            <div class="library-progress" aria-label="Progreso de la novena">
                                <span style="width:${porcentaje}%"></span>
                            </div>

                            <button
                                class="btn btn-primary"
                                type="button"
                                data-action="continue-novena"
                                data-id="${escaparHTML(novenaEnCurso.novena.id)}">
                                Continuar oración
                            </button>
                        </div>
                    </article>
                </section>
            ` : ""}

            ${proxima ? `
                <section class="library-next" aria-labelledby="library-next-title">
                    <div class="library-section-heading">
                        <div>
                            <p class="library-kicker">Calendario</p>
                            <h3 id="library-next-title">Próximamente</h3>
                        </div>
                    </div>

                    <article class="library-next-card">
                        <div>
                            <span class="library-card-label">Próxima celebración</span>
                            <strong>${escaparHTML(proxima.novena.name)}</strong>
                            <span class="library-card-meta">
                                ${escaparHTML(
                                    formatearFechaLiturgica(proxima.novena.feast)
                                )}
                            </span>
                        </div>

                        <div class="library-next-count">
                            <strong>${diasProxima === 0 ? "Hoy" : diasProxima === 1 ? "Mañana" : String(diasProxima)}</strong>
                            ${diasProxima > 1 ? "<span>días</span>" : ""}
                        </div>

                        <button
                            class="btn btn-outline"
                            type="button"
                            data-action="open-novena"
                            data-id="${escaparHTML(proxima.novena.id)}">
                            Ver contenido
                        </button>
                    </article>
                </section>
            ` : ""}

            <section class="library-search-section" aria-labelledby="library-search-title">
                <div class="library-section-heading">
                    <div>
                        <p class="library-kicker">Buscar</p>
                        <h3 id="library-search-title">Encuentra un contenido</h3>
                    </div>
                </div>

                <div class="library-search-box">
                    <span aria-hidden="true" class="library-search-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.8" cy="10.8" r="5.8"/><path d="m15.2 15.2 4.2 4.2"/></svg></span>
                    <input
                        id="library-search"
                        type="search"
                        value="${escaparHTML(state.busqueda || "")}"
                        placeholder="Busca una novena, devoción o santo..."
                        autocomplete="off"
                        aria-label="Buscar contenido espiritual">
                </div>

                <div id="library-list" class="library-results">
                    ${state.busqueda?.trim()
                        ? renderResultadosBiblioteca(state.busqueda)
                        : `
                            <div class="library-search-hint">
                                <span aria-hidden="true" class="library-search-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.8" cy="10.8" r="5.8"/><path d="m15.2 15.2 4.2 4.2"/></svg></span>
                                <p>Escribe un nombre o una palabra para buscar dentro de la biblioteca.</p>
                            </div>
                        `}
                </div>
            </section>

            <section class="library-summary" aria-label="Contenido disponible">
                <span><strong>${contenido.length}</strong> contenidos</span>
                <span><strong>${santos.length}</strong> santos</span>
                <span><strong>${beatos.length}</strong> beatos</span>
                <span><strong>${maria.length}</strong> contenidos marianos</span>
                <span><strong>${devociones.length}</strong> devociones</span>
            </section>

        </section>
    `;
}

function tieneNovenaDisponibleBiblioteca(item) {
    if (!item?.id) {
        return false;
    }

    if (
        Number(item?.novena?.days) > 0 ||
        (Array.isArray(item?.days) && item.days.length > 0)
    ) {
        return true;
    }

    return Array.isArray(state.catalogo) &&
        state.catalogo.some(novena => novena?.id === item.id);
}

function renderResultadosBiblioteca(texto = "") {
    const termino = String(texto).trim();

    if (!termino) {
        return `
            <div class="library-search-hint">
                <span aria-hidden="true" class="library-search-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.8" cy="10.8" r="5.8"/><path d="m15.2 15.2 4.2 4.2"/></svg></span>
                <p>Escribe un nombre o una palabra para buscar dentro de la biblioteca.</p>
            </div>
        `;
    }

    const resultados = typeof buscarNovenas === "function"
        ? buscarNovenas(obtenerContenidoBiblioteca(), termino).slice(0, 8)
        : [];

    if (!resultados.length) {
        return `
            <div class="simple-panel library-no-results">
                <strong>No encontramos ese contenido.</strong>
                <p>Prueba con otro nombre, santo o palabra clave.</p>
            </div>
        `;
    }

    return resultados.map(item => `
        <button
            class="library-result"
            type="button"
            data-action="${tieneNovenaDisponibleBiblioteca(item) ? "open-novena" : "open-profile"}"
            data-id="${escaparHTML(item.id)}"
            aria-label="${tieneNovenaDisponibleBiblioteca(item) ? "Abrir novena" : "Conocer"} ${escaparHTML(item.name)}">

            ${item.image ? `
                <img
                    src="${escaparHTML(item.image)}"
                    alt=""
                    class="library-result-image"
                    loading="lazy">
            ` : `
                <span class="library-result-image library-image-placeholder" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/></svg></span>
            `}

            <span class="library-result-content">
                <strong>${escaparHTML(item.name)}</strong>
                <span>${escaparHTML(item.title || "")}</span>
                <small>${escaparHTML(item.feast?.text || "Contenido espiritual")}</small>
            </span>

            
        </button>
    `).join("");
}

function renderExploradorBiblioteca() {
    const explorador = state.bibliotecaExplorador || {};

    if (!explorador.modo) {
        return `
            <div class="library-discover-start">
                <span class="library-discover-start-icon" aria-hidden="true">✦</span>
                <div>
                    <strong>Elige cómo quieres acercarte a una historia</strong>
                    <p>Una virtud puede convertirse en una pequeña forma de vivir la fe hoy.</p>
                </div>
            </div>
        `;
    }

    const definiciones = explorador.modo === "virtud"
        ? BIBLIOTECA_VIRTUDES
        : BIBLIOTECA_INTENCIONES;

    const titulo = explorador.modo === "virtud"
        ? "Elige una virtud"
        : "¿Qué estás viviendo?";

    const seleccion = obtenerDefinicionBiblioteca(
        explorador.modo,
        explorador.seleccion
    );

    const opciones = definiciones.map(item => `
        <button
            class="library-discover-chip ${item.id === explorador.seleccion ? "is-selected" : ""}"
            type="button"
            data-action="library-explorer-select"
            data-mode="${escaparHTML(explorador.modo)}"
            data-id="${escaparHTML(item.id)}"
            aria-pressed="${item.id === explorador.seleccion}">
            <span class="library-discover-chip-icon" aria-hidden="true">${escaparHTML(item.icon)}</span>
            <span>${escaparHTML(item.label)}</span>
        </button>
    `).join("");

    return `
        <div class="library-discover-panel">
            <div class="library-discover-panel-heading">
                <div>
                    <span class="library-kicker">${explorador.modo === "virtud" ? "Paso 1 · Elige" : "Paso 1 · Reconoce"}</span>
                    <strong>${titulo}</strong>
                </div>
                <button
                    type="button"
                    class="library-discover-clear"
                    data-action="library-explorer-reset">
                    Cambiar
                </button>
            </div>

            <div class="library-discover-chips" aria-label="${escaparHTML(titulo)}">
                ${opciones}
            </div>

            ${explorador.error ? `
                <div class="library-discover-error" role="alert" aria-live="assertive">
                    <strong>No pudimos completar la búsqueda.</strong>
                    <p>${escaparHTML(explorador.error)}</p>
                    <button
                        type="button"
                        class="btn btn-outline"
                        data-action="library-explorer-select"
                        data-mode="${escaparHTML(explorador.modo)}"
                        data-id="${escaparHTML(explorador.seleccion || "")}">
                        Intentar nuevamente
                    </button>
                </div>
            ` : explorador.cargando ? `
                <div class="library-discover-loading" role="status" aria-live="polite">
                    <span class="library-loading-dot" aria-hidden="true">✦</span>
                    <p>Buscando testimonios relacionados…</p>
                </div>
            ` : seleccion && explorador.resultados ? `
                ${renderResultadosRelacionBiblioteca(seleccion, explorador.resultados)}
            ` : seleccion ? `
                <div class="library-discover-hint">
                    <strong>${escaparHTML(seleccion.label)}</strong>
                    <p>Ahora busca ejemplos concretos de esta virtud en las historias de Amigos del Cielo.</p>
                </div>
            ` : `
                <div class="library-discover-hint">
                    <strong>Tu punto de partida</strong>
                    <p>Selecciona una opción. La aplicación buscará relaciones documentadas en las fichas del catálogo.</p>
                </div>
            `}
        </div>
    `;
}

function renderResultadosRelacionBiblioteca(definicion, resultados) {
    if (!resultados.length) {
        return `
            <div class="library-discover-empty">
                <strong>Aún no hay testimonios suficientemente relacionados.</strong>
                <p>Preferimos mostrar pocos vínculos bien sustentados antes que convertir esta sección en un ranking de santos.</p>
            </div>
        `;
    }

    const grupos = [
        { clave: "santos", titulo: "Santos" },
        { clave: "beatos", titulo: "Beatos y beatas" },
        { clave: "maria", titulo: "María" },
        { clave: "devociones", titulo: "Devociones" }
    ];

    const secciones = grupos.map(grupo => {
        const items = resultados.filter(
            resultado => String(resultado.item?.category || "").toLowerCase() === grupo.clave
        );

        if (!items.length) return "";

        return `
            <section class="library-related-group" aria-labelledby="library-related-${grupo.clave}">
                <h4 id="library-related-${grupo.clave}">${grupo.titulo}</h4>
                <div class="library-related-list">
                    ${items.map(resultado => {
                        const item = resultado.item;
                        const accion = tieneNovenaDisponibleBiblioteca(item)
                            ? "open-novena"
                            : "open-profile";
                        const esDevocion = ["maria", "devociones"].includes(
                            String(item?.category || "").toLowerCase()
                        );
                        const etiquetaEjemplo = esDevocion
                            ? "Lo que se resalta"
                            : "Un ejemplo de su camino";

                        return `
                            <article class="library-related-card">
                                ${item.image ? `
                                    <img
                                        src="${escaparHTML(item.image)}"
                                        alt=""
                                        class="library-related-image"
                                        loading="lazy">
                                ` : `
                                    <span
                                        class="library-related-image library-image-placeholder"
                                        aria-hidden="true">✦</span>
                                `}

                                <div class="library-related-content">
                                    <span class="library-related-category">
                                        ${escaparHTML(resultado.categoria || "Testimonio cristiano")}
                                    </span>

                                    <strong>${escaparHTML(item.name)}</strong>

                                    <p class="library-related-example">
                                         <span>
                                             ${resultado.referenciaNovena?.day
                                                 ? "Día " + escaparHTML(String(resultado.referenciaNovena.day)) + " · " + escaparHTML(etiquetaEjemplo)
                                                 : etiquetaEjemplo}
                                         </span>
                                         ${escaparHTML(resultado.ejemplo || "Su testimonio invita a vivir esta virtud de forma concreta.")}
                                     </p>

                                    <button
                                        type="button"
                                        class="btn btn-outline library-related-button"
                                        data-action="${accion}"
                                        data-id="${escaparHTML(item.id)}">
                                        ${accion === "open-novena" ? "Ver novena" : "Conocer su historia"}
                                    </button>
                                </div>
                            </article>
                        `;
                    }).join("")}
                </div>
            </section>
        `;
    }).join("");

    return `
        <div class="library-related-results">
            <div class="library-related-heading">
                <div>
                    <span class="library-kicker">Historias para inspirarte</span>
                    <strong>${escaparHTML(definicion.label)}</strong>
                    <p>
                        Son algunas vidas y testimonios del catálogo relacionados
                        con esta búsqueda. La selección puede cambiar para que
                        puedas descubrir distintas historias.
                    </p>
                </div>
                <span class="library-related-count">
                    ${resultados.length} testimonios
                </span>
            </div>

            ${secciones}
        </div>
    `;
}

function actualizarBibliotecaPWA() {
    const contenedor = document.getElementById("library-list");

    if (!contenedor) {
        return;
    }

    contenedor.innerHTML = renderResultadosBiblioteca(
        state.busqueda || ""
    );
}
