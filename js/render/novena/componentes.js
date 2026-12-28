/* ==========================================
   COMPONENTES DE NOVENA
   Amigos del Cielo
========================================== */

/**
 * Sección genérica.
 */
function renderSeccion(titulo, contenido) {
    return `
        <section class="section">
            <h2 class="section-title">${titulo}</h2>
            ${contenido}
        </section>
    `;
}

/**
 * Sección con lista.
 */
function renderListaSeccion(titulo, items) {
    return renderSeccion(titulo, renderLista(items));
}

/**
 * Imagen principal del santo.
 */
function renderImagenNovena(novena) {
    return `
        <img
            src="${escaparHTML(novena.image)}"
            alt="${escaparHTML(novena.name)}"
            class="saint-image${novena?.id === "divina-misericordia" ? " saint-image--divine-mercy" : ""}">
    `;
}

/**
 * Encabezado de la novena.
 */
function renderCabeceraNovena(novena, mensajeCalendario = "") {
    return `
        ${renderImagenNovena(novena)}
        ${renderIdentidadNovena(novena, mensajeCalendario)}
    `;
}

/**
 * Festividad.
 */
function renderFestividad(novena) {
    return `
        <p class="novena-identity-feast">
            <span class="novena-identity-meta-label">Celebración</span>
            <time>${escaparHTML((Array.isArray(novena.calendarEvents) ? obtenerTextoCelebracionesCalendario(novena) : (obtenerTextoCelebracionesCalendario(novena) || formatearFechaLiturgica(novena.feast))))}</time>
        </p>
    `;
}

/**
 * Normaliza relaciones para su presentación sin alterar los datos originales.
 * El escape HTML se aplica una sola vez, al generar cada etiqueta.
 */
function obtenerRelacionesNovena(items) {
    if (!Array.isArray(items)) return [];

    return items
        .filter(item => typeof item === "string")
        .map(item => item.trim())
        .filter(Boolean);
}

/**
 * Encabezado editorial compartido por las relaciones de la novena.
 */
function renderEncabezadoRelaciones(titulo, numero, id) {
    return `
        <header class="novena-relations-heading">
            <span class="novena-relations-index" aria-hidden="true">${numero}</span>
            <h3 id="${id}" class="novena-relations-title">${titulo}</h3>
            <span class="novena-relations-rule" aria-hidden="true"></span>
        </header>
    `;
}

/**
 * Patronazgos: lista editorial numerada, sin iconografía decorativa.
 */
function renderPatronazgos(novena) {
    const patronazgos = obtenerRelacionesNovena(novena?.patronages);
    if (!patronazgos.length) return "";

    return `
        <section class="novena-relations novena-patronages" aria-labelledby="novena-patronages-title">
            ${renderEncabezadoRelaciones("Patronazgos", "01", "novena-patronages-title")}
            <ol class="novena-relations-list novena-patronages-list">
                ${patronazgos.map((item, index) => `
                    <li class="novena-relation-row" data-reveal="stagger" data-reveal-index="${index}">
                        <span class="novena-relation-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
                        <span class="novena-relation-text">${escaparHTML(item)}</span>
                    </li>
                `).join("")}
            </ol>
        </section>
    `;
}

/**
 * Virtudes: lista tipográfica compacta con el mismo lenguaje editorial.
 */
function renderVirtudes(novena) {
    const virtudes = obtenerRelacionesNovena(novena?.virtues);
    if (!virtudes.length) return "";

    return `
        <section class="novena-relations novena-virtues" aria-labelledby="novena-virtues-title">
            ${renderEncabezadoRelaciones("Virtudes", "02", "novena-virtues-title")}
            <ul class="novena-relations-list novena-virtues-list">
                ${virtudes.map((item, index) => `
                    <li class="novena-virtue-row" data-reveal="stagger" data-reveal-index="${index}">
                        <span class="novena-virtue-text">${escaparHTML(item)}</span>
                    </li>
                `).join("")}
            </ul>
        </section>
    `;
}

/**
 * Botonera estándar.
 */
function renderBotonera(botones) {
    return `
        <div class="button-group">
            ${botones.join("")}
        </div>
    `;
}
