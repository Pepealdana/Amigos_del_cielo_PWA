/* ==========================================
   ORACIONES DE LA NOVENA
   La implementación compartida de
   renderOracion() vive en render/shared/oracion.js.
========================================== */

/* ==========================================
   ORACIONES COMUNES DE LA NOVENA — V1.4
========================================== */

function renderOracionesDelDia(novena, dia) {
    if (novena?.id === "divina-misericordia") {
        const contenido = novena.resources?.chapletText;
        if (!contenido) return "";
        const inicio = (contenido.opening || []).map(item =>
            renderOracion(item[0], item[1])
        ).join("");
        const decena = Array.from({ length: 5 }, (_, index) => `
            <section class="prayer divine-mercy-decade" aria-label="Decena ${index + 1}">
                <h4>Decena ${index + 1}</h4>
                ${renderOracion("Padre eterno", contenido.large)}
                ${renderOracion("En las diez cuentas", contenido.small)}
            </section>
        `).join("");
        return `
            <section class="divine-mercy-daily" aria-label="Coronilla a la Divina Misericordia">
                <h3>Coronilla a la Divina Misericordia</h3>
                ${renderOracion("Oraciones iniciales", "Al comenzar, reza una vez cada oración:")}
                ${inicio}
                ${decena}
                ${renderOracion("Oración final · 3 veces", contenido.ending)}
            </section>
        `;
    }

    if (novena?.id === "novena-de-aguinaldos") {
        const texto = novena.prayers || {};
        const comun = id => obtenerOraciones([id])[0]?.text || "";
        const repetir = (id, cantidad, titulo) => renderOracion(
            cantidad > 1 ? `Rezar ${cantidad} veces: ${titulo}` : titulo,
            comun(id)
        );
        const gozos = Array.isArray(novena.gozos) ? novena.gozos : [];
        const estrofas = gozos.slice(1);
        const coro = novena.gozosRefrain || "¡Ven a nuestras almas! ¡Ven, no tardes tanto!";
        return `
            ${renderSenalDeLaCruz()}
            ${dia.rubric ? renderOracion("Indicación del día", dia.rubric) : ""}
            ${renderOracion(dia.title || "Consideración del día", dia.consideration || "")}
            ${renderOracion("Oración para todos los días", texto.daily || "")}
            ${repetir("gloria", 3, "Gloria al Padre")}
            ${renderOracion("Oración a la Santísima Virgen María", texto.mary || "")}
            ${repetir("ave-maria", 9, "Avemaría")}
            ${repetir("gloria", 3, "Gloria al Padre")}
            ${renderOracion("Oración a San José", texto.joseph || "")}
            ${repetir("padre-nuestro", 1, "Padrenuestro")}
            ${repetir("ave-maria", 1, "Avemaría")}
            ${repetir("gloria", 1, "Gloria al Padre")}
            <section class="prayer novena-aguinaldos-gozos" aria-label="Gozos al Niño Jesús">
                <h3>Gozos al Niño Jesús</h3>
                ${gozos.length ? renderOracion("Todos", gozos[0]) : ""}
                ${renderOracion("Coro", coro)}
                ${estrofas.map((estrofa, index) => `
                    ${renderOracion("Estrofa " + (index + 1), estrofa)}
                    ${renderOracion("Coro", coro)}
                `).join("")}
            </section>
            ${renderOracion("Oración al Niño Jesús", texto.child || "")}
        `;
    }

    const fields = Array.isArray(novena?.prayerStructure?.dailyPrayerFields)
        ? novena.prayerStructure.dailyPrayerFields : ["prayer"];
    return fields.map(field => {
        const value = dia?.[field];
        if (!value) return "";
        if (typeof value === "object" && !Array.isArray(value)) {
            return renderOracion(value.title || "Oración", value.text || "");
        }
        return renderOracion(field === "eternalFather" ? "Oración al Padre eterno" : "Oración del día", value);
    }).join("");
}

function esNovenaConEstructuraIntacta(novena) {
    const tipo = novena?.prayerStructure?.type;
    return tipo === "divine-mercy" ||
        tipo === "traditional-christmas" ||
        novena?.id === "divina-misericordia" ||
        novena?.id === "novena-de-aguinaldos";
}

function renderSenalDeLaCruz() {
    return renderOracion(
        "Señal de la cruz",
        "En el nombre del Padre, del Hijo y del Espíritu Santo. Amén."
    );
}

function renderTransicionNovena(texto) {
    if (!texto) return "";
    return `<p class="novena-prayer-transition">${escaparHTML(texto)}</p>`;
}

function renderOracionAperturaNovena(novena) {
    if (!novena || esNovenaConEstructuraIntacta(novena)) {
        return "";
    }

    const valor = novena?.openingPrayer?.text || novena?.openingPrayer;
    const texto = typeof valor === "string" ? valor : "";
    const textoSinSenal = texto.replace(
        /^\s*En el nombre del Padre, del Hijo y del Espíritu Santo\. Amén\.?\s*/i,
        ""
    ).trim();

    return `
        <section class="novena-opening-sequence" aria-label="Inicio de la oración diaria">
            ${renderSenalDeLaCruz()}
            ${textoSinSenal ? renderOracion("Oración para todos los días", textoSinSenal) : ""}
        </section>
    `;
}

function renderOracionCierreNovena(novena, numeroDia, total) {

    if (Number(numeroDia) !== Number(total)) {
        return "";
    }

    const texto = novena?.closingPrayer?.text || novena?.closingPrayer;

    return texto ? renderOracion("Oración final", texto) : "";
}

function renderOracionesComunesDelDia(novena) {

    const ids = novena?.prayerStructure?.closingPrayers;

    if (!Array.isArray(ids) || ids.length === 0) {
        return "";
    }

    const oraciones = obtenerOraciones(ids);

    if (oraciones.length !== ids.length) {
        return `
            <section class="prayer common-prayers common-prayers-unavailable"
                aria-live="polite" aria-labelledby="oraciones-comunes-error">
                <h3 id="oraciones-comunes-error">Oraciones comunes no disponibles</h3>
                <p>No se pudo cargar el banco de oraciones. Puedes continuar leyendo y volver a intentarlo.</p>
                <button type="button" class="btn btn-outline"
                    data-action="retry-prayer-bank">Reintentar carga de oraciones</button>
            </section>
        `;
    }

    return `
        <section
            class="prayer common-prayers"
            aria-labelledby="oraciones-comunes-titulo">

            <h3 id="oraciones-comunes-titulo">
                Oraciones comunes
            </h3>

            <p class="common-prayers-intro">
                Oraciones que acompañan la novena.
            </p>
            ${oraciones.map(oracion => `
                <article class="prayer-card">
                    <div class="prayer-text">
                        <h4>${escaparHTML(oracion.title)}</h4>
                        <p>${escaparHTML(oracion.text)}</p>
                    </div>
                </article>
            `).join("")}
        </section>
    `;
}


function renderLecturaBiblicaDelDia(dia) {
    const lectura = dia?.bible;
    if (!lectura || typeof lectura.reference !== "string" || typeof lectura.text !== "string") {
        return "";
    }

    return `
        <section class="novena-bible-reading" aria-label="Lectura bíblica del día">
            <h3>Lectura bíblica</h3>
            <p class="novena-bible-reference">${escaparHTML(lectura.reference)}</p>
            <blockquote>${escaparHTML(lectura.text)}</blockquote>
            ${lectura.translation
                ? `<p class="novena-bible-translation">${escaparHTML(lectura.translation)}</p>`
                : ""}
            ${lectura.note
                ? `<p class="novena-bible-note">${escaparHTML(lectura.note)}</p>`
                : ""}
        </section>
    `;
}
