/* ==========================================
   PORTADA DE NOVENA
   Amigos del Cielo
========================================== */


/**
 * Identidad editorial: nombre, títulos, festividad y estado.
 */
function renderIdentidadNovena(novena, mensajeCalendario) {
    return `
        <header class="novena-identity">
            <h2 class="novena-identity-name">${escaparHTML(novena.name || "")}</h2>
            ${novena.subtitle ? `<p class="novena-identity-subtitle">${escaparHTML(novena.subtitle)}</p>` : ""}
            ${novena.title ? `<p class="novena-identity-title">${escaparHTML(novena.title)}</p>` : ""}
            <div class="novena-identity-meta">
                <p class="novena-identity-feast" data-reveal="stagger">
                    <span class="novena-identity-meta-label">Celebración</span>
                    <time>${escaparHTML(formatearFechaLiturgica(novena.feast))}</time>
                </p>
                ${mensajeCalendario ? `
                    <p class="novena-identity-status" data-reveal="stagger">
                        <span class="novena-identity-status-dot" aria-hidden="true"></span>
                        ${escaparHTML(mensajeCalendario)}
                    </p>
                ` : ""}
            </div>
        </header>
    `;
}

function renderPortadaNovena(novena) {

    const estado =
        obtenerEstadoNovena(novena?.feast);

    const total =
        Number(novena?.novena?.days) ||
        APP_CONFIG.diasNovena;

    const estadoProgreso = obtenerEstadoProgresoNovena(novena?.id);
    const puedeAbandonar =
        estadoProgreso.iniciada &&
        !estadoProgreso.completada;

    let mensajeCalendario = "";

    if (estado?.estado === "en-curso") {
        mensajeCalendario =
            `Novena en curso · Día ${estado.dia} de ${total}`;
    } else if (estado?.estado === "proxima") {
        mensajeCalendario =
            `Próximo inicio · ${formatearFechaLiturgica({
                day: estado.inicio.getDate(),
                month: estado.inicio.getMonth() + 1
            })}`;
    }

    return `

        <section class="novena-page" data-novena-category="${escaparHTML(String(novena.category || "Devociones").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase())}">

            <div class="novena-context-nav">
                <button
                    class="context-back"
                    type="button"
                    data-action="back-novena"
                    data-back-level="origen"
                    aria-label="Volver al lugar anterior">
                    ← Volver
                </button>
            </div>


            ${renderImagenNovena(novena)}

            ${renderIdentidadNovena(novena, mensajeCalendario)}

            <section class="novena-intro" aria-label="Presentación de la novena" data-reveal="stagger">
                <p class="novena-intro-text">${escaparHTML(novena.description || "")}</p>
            </section>

            ${novena.quote?.text ? `

                ${crearDivider()}

                <blockquote class="saint-quote">

                    <p>
                        "${escaparHTML(novena.quote.text)}"
                    </p>

                    <footer>
                        ${novena.quote.attribution
                            ? `${escaparHTML(novena.quote.attribution)} · `
                            : ""}
                        ${escaparHTML(
                            novena.quote.reference || ""
                        )}
                    </footer>

                </blockquote>

            ` : ""}

            ${renderObrasDelAutor(novena)}

            ${renderPatronazgos(novena)}

            ${renderVirtudes(novena)}


            <div class="novena-actions">

                <div class="novena-actions-primary">

                    <button
                        class="btn btn-primary"
                        type="button"
                        data-action="start-novena">

                        ${estadoProgreso.completada
                            ? "Volver a rezar"
                            : (estadoProgreso.iniciada
                                ? `Continuar · Día ${estadoProgreso.siguienteDia}`
                                : (estado?.estado === "en-curso"
                                    ? `Comenzar · Día ${estado.dia}`
                                    : "Comenzar Novena"))}

                    </button>

                </div>

                <div
                    class="novena-actions-secondary"
                    aria-label="Acciones adicionales">

                    <button
                        class="btn btn-outline"
                        type="button"
                        data-route="historia">

                        Historia

                    </button>

                    <button
                        class="btn btn-secondary"
                        type="button"
                        data-action="favorite-novena"
                        data-id="${escaparHTML(novena.id)}">

                        ${esFavorita(novena.id)
                            ? "En favoritas"
                            : "Agregar a favoritas"}

                    </button>

                    <button
                        class="btn btn-secondary"
                        type="button"
                        data-action="share-novena">

                        Compartir

                    </button>

                    ${puedeAbandonar ? `
                        <button
                            class="btn btn-outline"
                            type="button"
                            data-action="abandon-novena"
                            data-id="${escaparHTML(novena.id)}">

                            Dejar de rezar

                        </button>
                    ` : ""}

                </div>

            </div>

        </section>

    `;
}
