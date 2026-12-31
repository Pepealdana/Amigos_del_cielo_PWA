/* ==========================================
   RENDER DÍA DE NOVENA
========================================== */

function renderDia(
    novena,
    numeroDia,
    opciones = {}
) {

    if (!novena) {
        return crearEmptyState(
            "No fue posible cargar la novena."
        );
    }

    const dia = novena.days.find(
        item => Number(item.day) === Number(numeroDia)
    );

    if (!dia) {
        return crearEmptyState(
            "El día solicitado no existe."
        );
    }


    const total =
        Number(novena?.novena?.days) ||
        APP_CONFIG.diasNovena;

    const estadoProgreso = obtenerEstadoProgresoNovena(novena.id);
    const marcadoAhora = opciones?.marcadoAhora === true;

    const estadoCalendario =
        obtenerEstadoProgramacionNovena(novena);

    const mensajeCalendario =
        estadoCalendario?.estado === "en-curso"
            ? `Novena en curso · Día ${estadoCalendario.dia} de ${total}`
            : "";

    const anteriorDisponible =
        numeroDia > 1;

    const siguienteDisponible =
        numeroDia < total &&
        Boolean(
            novena.days.find(
                item => Number(item.day) === Number(numeroDia) + 1
            )
        );

    const esUltimoDia = Number(numeroDia) === total;

    return `

        <section class="home novena-day-page" data-novena-category="${escaparHTML(String(novena.category || "Devociones").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase())}">

            <div class="novena-context-nav">
                <button
                    class="context-back"
                    type="button"
                    data-action="back-novena"
                    data-back-level="portada"
                    aria-label="Volver a la portada de la novena">
                    ← Volver a la novena
                </button>
            </div>

            ${renderCabeceraNovena(novena, mensajeCalendario)}

            ${crearBadge(
                "Día " + dia.day + " de " + total
            )}

            <section class="novena-reading-progress" aria-label="Avance de la novena">
                <div class="novena-reading-progress-label">
                    <span>Avance de la novena</span>
                    <strong>${estadoProgreso.cantidadRezada} de ${total} días rezados</strong>
                </div>
                <progress
                    class="novena-reading-progress-meter"
                    max="${total}"
                    value="${estadoProgreso.cantidadRezada}"
                    aria-label="Progreso de la novena">
                </progress>
            </section>

            ${esNovenaConEstructuraIntacta(novena) ? `
                <h3 id="novena-day-title" tabindex="-1">
                    ${escaparHTML(dia.title)}
                </h3>

                ${novena.id === "divina-misericordia" ? "" : crearChip(escaparHTML(dia.virtue || ""))}
                <div class="divider"></div>

                ${novena.id === "divina-misericordia" ? `
                    ${renderSenalDeLaCruz()}
                    ${renderOracion("Intención del día", dia.jesusText || "")}
                    ${renderOracion("Oración a Jesús misericordioso", dia.prayerAdapted || "")}
                    ${renderOracion("Oración al Padre eterno", dia.eternalFather || "")}
                    ${renderOracionesDelDia(novena, dia)}
                ` : `
                    ${dia.life?.text ? renderOracion(dia.life.title || "Conozcamos su vida", dia.life.text) : ""}
                    ${novena.id === "novena-de-aguinaldos" ? "" : renderLecturaBiblicaDelDia(dia)}
                    ${novena.id === "novena-de-aguinaldos" ? "" : renderAcompanamientoEspiritual(novena, dia)}
                    ${novena.id !== "novena-de-aguinaldos" && dia.learning?.text ? renderOracion(dia.learning.title || "¿Qué podemos aprender?", dia.learning.text) : ""}
                    ${novena.id !== "novena-de-aguinaldos" && dia.reflection ? renderOracion("Reflexión", dia.reflection) : ""}
                    ${novena.id !== "novena-de-aguinaldos" && dia.intention?.text ? renderOracion("Intención del día", dia.intention.text) : ""}
                    ${renderOracionesDelDia(novena, dia)}
                    ${dia.action ? renderListaSeccion("Compromiso del día", [dia.action]) : ""}
                `}
                ${novena.id === "beata-clara-fey" && novena.intercessionPrayer?.text
                    ? renderOracion(novena.intercessionPrayer.title, novena.intercessionPrayer.text)
                    : ""}
                ${novena.id === "divina-misericordia" ? "" : renderOracionesComunesDelDia(novena)}
                ${renderOracionCierreNovena(novena, numeroDia, total)}
            ` : `
                ${renderOracionAperturaNovena(novena)}

                <h3 id="novena-day-title" tabindex="-1">
                    ${escaparHTML(dia.title)}
                </h3>

                ${crearChip(escaparHTML(dia.virtue || ""))}
                <div class="divider"></div>

                <div class="novena-prayer-flow">
                    ${dia.life?.text
                        ? renderOracion(dia.life.title || "Consideración del día", dia.life.text)
                        : ""}
                    ${renderLecturaBiblicaDelDia(dia)}
                    ${dia.life?.text
                        ? renderTransicionNovena("A la luz de este camino, detengámonos a reconocer qué nos enseña hoy este testimonio.")
                        : ""}
                    ${renderAcompanamientoEspiritual(novena, dia)}
                    ${dia.learning?.text
                        ? renderOracion(dia.learning.title || "¿Qué podemos aprender?", dia.learning.text)
                        : ""}
                    ${dia.learning?.text || dia.life?.text
                        ? renderTransicionNovena("Llevemos ahora esta enseñanza a nuestra propia vida y presentemos al Señor aquello que necesita crecer, sanar o fortalecerse en nosotros.")
                        : ""}
                    ${dia.reflection ? renderOracion("Reflexión", dia.reflection) : ""}
                    ${dia.intention?.text
                        ? `
                            ${renderTransicionNovena("Con esta reflexión en el corazón, unamos nuestra oración a la siguiente intención.")}
                            ${renderOracion("Intención del día", dia.intention.text)}
                        `
                        : ""}
                    ${dia.action ? renderListaSeccion("Compromiso del día", [dia.action]) : ""}
                    ${renderTransicionNovena("Presentemos ahora nuestra súplica, confiando en la intercesión y el ejemplo que hemos contemplado.")}
                    ${renderOracionesDelDia(novena, dia)}
                    ${novena.id === "beata-clara-fey" && novena.intercessionPrayer?.text
                        ? renderOracion(novena.intercessionPrayer.title, novena.intercessionPrayer.text)
                        : ""}
                    ${novena.id === "divina-misericordia" ? "" : renderOracionesComunesDelDia(novena)}
                    ${novena.id === "beata-clara-fey" ? "" : renderOracionCierreNovena(novena, numeroDia, total)}
                </div>
            `}

            <div class="prayer-day-status" role="status" aria-live="polite" aria-atomic="true">
                ${estaDiaRezado(novena.id, numeroDia)
                    ? `
                        <p class="text-muted">
                            ${marcadoAhora ? "Día marcado como rezado." : "Este día ya está marcado como rezado."}
                        </p>
                    `
                    : `
                        <button
                            class="btn btn-primary"
                            type="button"
                            data-action="mark-day-prayed">
                            Marcar día como rezado
                        </button>
                    `}
            </div>

            <nav class="novena-day-navigation" aria-label="Navegación entre días">
                <button
                    class="btn btn-secondary novena-day-control novena-day-control--previous"
                    type="button"
                    data-action="previous-day"
                    ${anteriorDisponible ? "" : "disabled"}
                    aria-label="Ir al día anterior">
                    <span aria-hidden="true">←</span>
                    <span>Anterior</span>
                </button>

                <button
                    class="btn btn-primary novena-day-control novena-day-control--next"
                    type="button"
                    data-action="next-day"
                    ${siguienteDisponible ? "" : "disabled"}
                    aria-label="Ir al día siguiente">
                    <span>Siguiente</span>
                    <span aria-hidden="true">→</span>
                </button>
            </nav>

            ${obtenerEstadoProgresoNovena(novena.id).iniciada && !obtenerEstadoProgresoNovena(novena.id).completada ? `
                <div class="novena-abandon-action novena-day-abandon">
                    <button
                        class="btn btn-outline"
                        type="button"
                        data-action="abandon-novena"
                        data-id="${escaparHTML(novena.id)}">
                        Dejar de rezar esta novena
                    </button>
                </div>
            ` : ""}

        </section>

    `;
}
