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
                    <time>${escaparHTML((Array.isArray(novena.calendarEvents) ? obtenerTextoCelebracionesCalendario(novena) : (obtenerTextoCelebracionesCalendario(novena) || formatearFechaLiturgica(novena.feast))))}</time>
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
        obtenerEstadoProgramacionNovena(novena);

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

            ${String(novena.description || "").trim() ? `
                <section class="novena-intro" aria-label="Presentación de la novena" data-reveal="stagger">
                    <p class="novena-intro-text">${escaparHTML(String(novena.description || "").trim())}</p>
                </section>
            ` : ""}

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


            <div class="novena-actions novena-actions--editorial">

                <div class="novena-actions-primary">

                    <button
                        class="btn btn-primary novena-action novena-action--start"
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
                    class="novena-actions-secondary novena-actions-tools"
                    aria-label="Otras acciones de la novena">

                    <button
                        class="btn btn-outline novena-action novena-action--history"
                        type="button"
                        data-route="historia">

                        Historia

                    </button>

                    <button
                        class="btn btn-secondary novena-action novena-action--favorite"
                        type="button"
                        data-action="favorite-novena"
                        data-id="${escaparHTML(novena.id)}"
                        aria-pressed="${esFavorita(novena.id) ? "true" : "false"}">

                        ${esFavorita(novena.id)
                            ? "En favoritas"
                            : "Agregar a favoritas"}

                    </button>

                    <button
                        class="btn btn-secondary novena-action novena-action--share"
                        type="button"
                        data-action="share-novena">

                        Compartir

                    </button>



                </div>

                ${puedeAbandonar ? `
                    <div class="novena-actions-danger">
                        <button
                            class="btn btn-outline novena-action novena-action--abandon"
                            type="button"
                            data-action="abandon-novena"
                            data-id="${escaparHTML(novena.id)}">
                            Dejar de rezar
                        </button>
                    </div>
                ` : ""}

            </div>

        </section>

    `;
}
