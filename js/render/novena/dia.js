/* ==========================================
   RENDER DÍA DE NOVENA
========================================== */

function renderDia(
    novena,
    numeroDia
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

    const estadoCalendario =
        obtenerEstadoNovena(novena.feast);

    const mensajeCalendario =
        estadoCalendario?.estado === "en-curso"
            ? `Calendario litúrgico · Día ${estadoCalendario.dia} de ${total}`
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

            ${renderCabeceraNovena(novena)}

            ${crearBadge(
                "Día " + dia.day + " de " + total
            )}

            ${mensajeCalendario ? `
                <p class="calendar-status">
                    ${escaparHTML(mensajeCalendario)}
                </p>
            ` : ""}

            ${renderOracionAperturaNovena(novena, numeroDia)}

            <h3>
                ${escaparHTML(dia.title)}
            </h3>

            ${crearChip(
                escaparHTML(dia.virtue || "")
            )}

            <div class="divider"></div>

            ${dia.life?.text
                ? renderOracion(
                    "Conozcamos su vida",
                    dia.life.text
                )
                : ""}

            ${renderAcompanamientoEspiritual(novena, dia)}

            ${dia.learning?.text
                ? renderOracion(
                    "¿Qué podemos aprender?",
                    dia.learning.text
                )
                : ""}

            ${dia.reflection
                ? renderOracion(
                    "Reflexión",
                    dia.reflection
                )
                : ""}

            ${dia.intention?.text
                ? renderOracion(
                    "Intención del día",
                    dia.intention.text
                )
                : ""}

            ${renderOracionesDelDia(novena, dia)}

            ${dia.action
                ? renderListaSeccion(
                    "Compromiso del día",
                    [dia.action]
                )
                : ""}

            ${novena.id === "beata-clara-fey" && novena.intercessionPrayer?.text
                ? renderOracion(
                    novena.intercessionPrayer.title,
                    novena.intercessionPrayer.text
                )
                : ""}

            ${renderOracionesComunesDelDia(novena)}

            ${renderOracionCierreNovena(novena, numeroDia, total)}

            <div class="prayer-day-status" aria-live="polite">
                ${estaDiaRezado(novena.id, numeroDia)
                    ? `
                        <p class="text-muted">
                            Este día ya está marcado como rezado.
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
