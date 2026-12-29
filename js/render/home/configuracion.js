/* CONFIGURACIÓN — Amigos del Cielo */
function renderConfiguracion() {
    const temaActual = ["claro", "oscuro", "automatico"].includes(state.configuracion?.tema)
        ? state.configuracion.tema
        : "claro";
    const paisesDisponibles = Array.isArray(state.catalogosV2?.paises)
        ? state.catalogosV2.paises.slice().sort((a, b) => a.name.localeCompare(b.name, "es"))
        : [];
    const regionPredeterminada = paisesDisponibles.some(pais => pais.id === "CO")
        ? "CO"
        : (paisesDisponibles[0]?.id || "CO");
    const regionActual = paisesDisponibles.some(pais => pais.id === state.configuracion?.region)
        ? state.configuracion.region
        : regionPredeterminada;
    return `
        <section class="page-shell settings-page">
            <header class="page-header">
                <h2 class="page-title">Configuración</h2>
                <p class="page-subtitle">Ajusta tu experiencia de lectura, la apariencia y los datos de la aplicación.</p>
            </header>

            <section class="simple-panel settings-section settings-reading-panel" aria-labelledby="settings-reading-title">
                <div class="settings-section-heading">
                    <span class="settings-section-symbol" aria-hidden="true">Aa</span>
                    <div><h3 id="settings-reading-title">Lectura</h3><p>Personaliza la comodidad con la que lees y haces oración.</p></div>
                </div>
                <div class="settings-control-group text-size-panel">
                    <h4>Tamaño del texto</h4>
                    <p>Ajusta la lectura de toda la aplicación, incluidas las novenas y oraciones.</p>
                    <div class="text-size-options" role="group" aria-label="Tamaño del texto">
                        <button class="btn btn-text-size ${state.configuracion?.tamanoTexto === "pequeno" ? "active" : ""}" type="button" data-action="text-size" data-size="pequeno" aria-pressed="${state.configuracion?.tamanoTexto === "pequeno" ? "true" : "false"}">Pequeño</button>
                        <button class="btn btn-text-size ${state.configuracion?.tamanoTexto === "normal" ? "active" : ""}" type="button" data-action="text-size" data-size="normal" aria-pressed="${state.configuracion?.tamanoTexto === "normal" ? "true" : "false"}">Normal</button>
                        <button class="btn btn-text-size ${state.configuracion?.tamanoTexto === "grande" ? "active" : ""}" type="button" data-action="text-size" data-size="grande" aria-pressed="${state.configuracion?.tamanoTexto === "grande" ? "true" : "false"}">Grande</button>
                    </div>
                </div>
            </section>

            <section class="simple-panel settings-section settings-appearance-panel" aria-labelledby="settings-appearance-title">
                <div class="settings-section-heading">
                    <span class="settings-section-symbol" aria-hidden="true">◐</span>
                    <div><h3 id="settings-appearance-title">Apariencia</h3><p>Elige cómo quieres ver Amigos del Cielo.</p></div>
                </div>
                <div class="appearance-options" role="radiogroup" aria-label="Apariencia">
                    <button class="appearance-option ${temaActual === "claro" ? "active" : ""}" type="button" data-action="theme" data-theme="claro" role="radio" aria-checked="${temaActual === "claro" ? "true" : "false"}">
                        <span class="appearance-option-title">Claro</span><span class="appearance-option-description">Una lectura luminosa y serena.</span>
                    </button>
                    <button class="appearance-option ${temaActual === "oscuro" ? "active" : ""}" type="button" data-action="theme" data-theme="oscuro" role="radio" aria-checked="${temaActual === "oscuro" ? "true" : "false"}">
                        <span class="appearance-option-title">Oscuro</span><span class="appearance-option-description">Tonos suaves para ambientes con poca luz.</span>
                    </button>
                    <button class="appearance-option ${temaActual === "automatico" ? "active" : ""}" type="button" data-action="theme" data-theme="automatico" role="radio" aria-checked="${temaActual === "automatico" ? "true" : "false"}">
                        <span class="appearance-option-title">Automático</span><span class="appearance-option-description">Sigue la configuración del dispositivo.</span>
                    </button>
                </div>
            </section>

            <section class="simple-panel settings-section settings-calendar-panel" aria-labelledby="settings-calendar-title">
                <div class="settings-section-heading">
                    <span class="settings-section-symbol" aria-hidden="true">⌖</span>
                    <div><h3 id="settings-calendar-title">Calendario</h3><p>Adapta las celebraciones al país que deseas consultar.</p></div>
                </div>
                <div class="settings-control-group settings-region-group">
                    <h4>País de referencia</h4>
                    <p>Se muestran los eventos con ámbito territorial documentado para este país. Las celebraciones universales y las que no especifican país se mantienen visibles.</p>
                    <label for="settings-region">País</label>
                    <select id="settings-region" class="settings-region-select" data-action="region" aria-describedby="settings-region-help">
                        ${paisesDisponibles.map(pais => `<option value="${escaparHTML(pais.id)}" ${pais.id === regionActual ? "selected" : ""}>${escaparHTML(pais.bandera || "")} ${escaparHTML(pais.name)}</option>`).join("")}
                    </select>
                    <p class="settings-help" id="settings-region-help">Esta preferencia se guarda en este dispositivo y puedes cambiarla cuando quieras.</p>
                </div>
            </section>

            <section class="simple-panel settings-section settings-reminders-panel" aria-labelledby="settings-reminders-title">
                <div class="settings-section-heading">
                    <span class="settings-section-symbol" aria-hidden="true">♧</span>
                    <div><h3 id="settings-reminders-title">Recordatorios de oración</h3><p>Recibe un aviso a la hora que prefieras cuando tengas una novena en curso.</p></div>
                </div>
                <div class="settings-control-group reminder-settings">
                    <div class="reminder-permission-row">
                        <div>
                            <h4>Permiso de notificaciones</h4>
                            <p id="reminder-permission-status" class="settings-help" role="status" aria-live="polite">Comprobando disponibilidad…</p>
                        </div>
                        <button class="btn btn-outline" id="reminder-permission-button" type="button" data-reminder-action="request-permission">Activar notificaciones</button>
                    </div>
                    <label class="reminder-toggle" for="reminder-enabled">
                        <span><strong>Recordatorio diario</strong><small>Solo se enviará si tienes una novena activa.</small></span>
                        <input id="reminder-enabled" type="checkbox" data-reminder-setting="enabled" ${state.configuracion?.recordatorios?.habilitados === true ? "checked" : ""} disabled>
                    </label>
                    <div class="reminder-time-control">
                        <label for="reminder-time">Hora preferida</label>
                        <input id="reminder-time" type="time" value="${/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(state.configuracion?.recordatorios?.hora || "") ? state.configuracion.recordatorios.hora : "19:00"}" data-reminder-setting="time" ${state.configuracion?.recordatorios?.habilitados === true ? "" : "disabled"}>
                    </div>
                    <p class="settings-help reminder-support-note">En esta versión, el aviso programado funciona mientras Amigos del Cielo permanece abierto. Para recibir notificaciones con la aplicación cerrada será necesario conectar un servicio de envío Push.</p>
                    <p id="reminder-next-status" class="settings-help" aria-live="polite"></p>
                </div>
            </section>

            <section class="simple-panel settings-section settings-data-panel" aria-labelledby="settings-data-title">
                <div class="settings-section-heading">
                    <span class="settings-section-symbol" aria-hidden="true">▤</span>
                    <div><h3 id="settings-data-title">Datos de la aplicación</h3><p>Información y respaldo de tu experiencia espiritual.</p></div>
                </div>
                <ul class="settings-list">
                    <li>Contenido disponible sin conexión después de la primera carga.</li>
                    <li>Guardado local del progreso y favoritos.</li>
                    <li>Calendario de festividades y novenas.</li>
                    <li>Preferencias visuales guardadas en el dispositivo.</li>
                </ul>
                <div class="settings-backup">
                    <h4>Copias de seguridad</h4>
                    <p>Guarda tu progreso, favoritos, preferencias, intenciones y amigo del cielo anual en un archivo JSON local.</p>
                    <div class="button-group">
                        <button class="btn btn-primary" type="button" data-action="backup-export">Exportar copia</button>
                        <button class="btn btn-outline" type="button" data-action="backup-import-open">Restaurar copia</button>
                    </div>
                    <input id="backup-file" type="file" accept="application/json,.json" hidden>
                    <p class="settings-help">El archivo queda bajo tu control. Puedes conservarlo o transferirlo a otro dispositivo.</p>
                </div>
            </section>
            <p class="version">Versión ${APP_CONFIG.version}</p>
        </section>
    `;
}
