/* ==========================================
   COMPONENTES DE NOVENA
   Amigos del Cielo
========================================== */

/**
 * Sección genérica.
 */

function renderSeccion(
    titulo,
    contenido
) {

    return `

        <section class="section">

            <h2 class="section-title">

                ${titulo}

            </h2>

            ${contenido}

        </section>

    `;

}

/**
 * Sección con lista.
 */

function renderListaSeccion(
    titulo,
    items
) {

    return renderSeccion(

        titulo,

        renderLista(items)

    );

}

/**
 * Imagen principal del santo.
 */

function renderImagenNovena(
    novena
) {

    return `

        <img

            src="${escaparHTML(novena.image)}"

            alt="${escaparHTML(novena.name)}"

            class="saint-image">

    `;

}

/**
 * Encabezado de la novena.
 */

function renderCabeceraNovena(
    novena
) {

    return `

        ${renderImagenNovena(

            novena

        )}

        <h2>

            ${escaparHTML(novena.name)}

        </h2>

        <p class="saint-title">

            ${escaparHTML(novena.title)}

        </p>

    `;

}

/**
 * Festividad.
 */

function renderFestividad(
    novena
) {

    return `

        <p class="saint-feast">

            📅
            ${formatearFechaLiturgica(

                novena.feast

            )}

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
 * Patronazgos: tarjetas compactas y adaptables.
 */
function renderPatronazgos(novena) {
    const patronazgos = obtenerRelacionesNovena(novena?.patronages);
    if (!patronazgos.length) return "";

    return `
        <section class="novena-relations novena-patronages" aria-labelledby="novena-patronages-title">
            <header class="novena-relations-heading">
                <span class="novena-relations-kicker" aria-hidden="true">✦</span>
                <h3 id="novena-patronages-title" class="novena-relations-title">Patronazgos</h3>
            </header>
            <div class="novena-patronages-grid">
                ${patronazgos.map((item, index) => `
                    <article class="novena-patronage-card" data-reveal="stagger" data-reveal-index="${index}">
                        <span class="novena-patronage-mark" aria-hidden="true">✧</span>
                        <span>${escaparHTML(item)}</span>
                    </article>
                `).join("")}
            </div>
        </section>
    `;
}

/**
 * Virtudes: etiquetas visuales que aprovechan el ancho disponible.
 */
function renderVirtudes(novena) {
    const virtudes = obtenerRelacionesNovena(novena?.virtues);
    if (!virtudes.length) return "";

    return `
        <section class="novena-relations novena-virtues" aria-labelledby="novena-virtues-title">
            <header class="novena-relations-heading">
                <span class="novena-relations-kicker" aria-hidden="true">✧</span>
                <h3 id="novena-virtues-title" class="novena-relations-title">Virtudes</h3>
            </header>
            <ul class="novena-virtues-list" aria-label="Virtudes destacadas">
                ${virtudes.map((item, index) => `
                    <li class="novena-virtue-chip" data-reveal="stagger" data-reveal-index="${index}">
                        <span class="novena-virtue-dot" aria-hidden="true"></span>
                        <span>${escaparHTML(item)}</span>
                    </li>
                `).join("")}
            </ul>
        </section>
    `;
}

/**
 * Botonera estándar.
 */

function renderBotonera(
    botones
) {

    return `

        <div class="button-group">

            ${botones.join("")}

        </div>

    `;

}