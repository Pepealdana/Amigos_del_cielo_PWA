function renderObrasDelAutor(novena) {
    const author = novena?.escritos;
    if (!author?.works?.length) return "";

    return `
        <section class="author-writings" aria-labelledby="author-writings-title">
            <h3 id="author-writings-title">De sus escritos</h3>
            <p class="author-writings-intro">${escaparHTML(author.intro || "Obras y pensamientos para conocer su espiritualidad.")}</p>
            <div class="author-work-list">
                ${author.works.map(work => {
                    const excerpts = (author.dailyTexts || []).filter(item => item.workId === work.id);
                    return `
                        <article class="author-work">
                            <h4>${escaparHTML(work.title)}</h4>
                            <p class="author-work-meta">${escaparHTML(work.kindLabel || "Obra")}</p>
                            ${work.description ? `<p>${escaparHTML(work.description)}</p>` : ""}
                            ${work.reference ? `<p class="author-work-reference">${escaparHTML(work.reference)}</p>` : ""}
                            ${excerpts.length
                                ? excerpts.map(entry => `
                                    <div class="author-excerpt">
                                        <blockquote><p>${escaparHTML(entry.excerpt)}</p></blockquote>
                                        <p class="author-writing-reference">${escaparHTML(entry.reference || "")}</p>
                                        <p class="author-writing-attribution">${escaparHTML(entry.attribution || author.authorName)}</p>
                                        ${entry.sourceName ? `<p class="author-writing-source">Fuente cotejada: ${escaparHTML(entry.sourceName)}</p>` : ""}
                                        ${entry.note ? `<p class="author-writing-note">${escaparHTML(entry.note)}</p>` : ""}
                                    </div>
                                `).join("")
                                : `<p class="author-work-pending">Fragmentos en preparación editorial. Se mostrarán aquí cuando el texto y su referencia estén verificados.</p>`}
                        </article>`;
                }).join("")}
            </div>
        </section>`;
}

function renderEscritosDelDia(novena, dia) {
    const author = novena?.escritos;
    if (!author) return "";

    const entry = obtenerTextoEscrito(author, dia?.day);
    if (!entry) {
        const primary = author.works?.find(work => work.primary);
        if (!primary) return "";
        return `
            <section class="author-writing-day" aria-labelledby="author-writing-day-title">
                <h3 id="author-writing-day-title">De sus escritos</h3>
                <p class="author-writing-work"><strong>${escaparHTML(primary.title)}</strong></p>
                <p class="author-work-pending">Estamos preparando fragmentos auténticos y referencias verificadas para que puedas leerlos directamente aquí.</p>
            </section>`;
    }

    const work = author.works?.find(item => item.id === entry.workId);
    if (!work) return "";

    return `
        <section class="author-writing-day" aria-labelledby="author-writing-day-title">
            <h3 id="author-writing-day-title">De sus escritos</h3>
            <p class="author-writing-work">${escaparHTML(work.title)}</p>
            <blockquote><p>${escaparHTML(entry.excerpt)}</p></blockquote>
            <p class="author-writing-reference">${escaparHTML(entry.reference || "")}</p>
            <p class="author-writing-attribution">${escaparHTML(entry.attribution || author.authorName)}</p>
            ${entry.sourceName ? `<p class="author-writing-source">Fuente cotejada: ${escaparHTML(entry.sourceName)}</p>` : ""}
            ${entry.note ? `<p class="author-writing-note">${escaparHTML(entry.note)}</p>` : ""}
        </section>`;
}
