/* ==========================================
   ORACIONES DE LA NOVENA
   La implementación compartida de
   renderOracion() vive en render/shared/oracion.js.
========================================== */

/* ==========================================
   ORACIONES COMUNES DE LA NOVENA — V1.4
========================================== */

function renderOracionesDelDia(novena, dia) {

    const fields = Array.isArray(novena?.prayerStructure?.dailyPrayerFields)
        ? novena.prayerStructure.dailyPrayerFields
        : ["prayer"];

    return fields.map(field => {

        const value = dia?.[field];

        if (!value) {
            return "";
        }

        if (typeof value === "object" && !Array.isArray(value)) {
            return renderOracion(
                value.title || "Oración",
                value.text || ""
            );
        }

        return renderOracion(
            field === "eternalFather" ? "Oración al Padre eterno" : "Oración del día",
            value
        );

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

    if (oraciones.length === 0) {
        return "";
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
