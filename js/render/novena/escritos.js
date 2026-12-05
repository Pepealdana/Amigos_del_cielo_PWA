function renderObrasDelAutor(novena) {
    const author = novena?.escritos;
    if (!author?.works?.length || !author?.dailyTexts?.length) return "";

    const worksWithReadings = author.works.filter(work =>
        author.dailyTexts.some(entry => entry.workId === work.id && entry.excerpt)
    );
    if (!worksWithReadings.length) return "";

    return `
        <section class="author-writings" aria-labelledby="author-writings-title">
            <h3 id="author-writings-title">De sus escritos</h3>
            <div class="author-work-list">
                ${worksWithReadings.map(work => {
                    const excerpts = author.dailyTexts.filter(item =>
                        item.workId === work.id && item.excerpt
                    );
                    return `
                        <article class="author-work">
                            <h4>${escaparHTML(work.title)}</h4>
                            ${excerpts.map(entry => `
                                <div class="author-excerpt">
                                    <blockquote><p>${escaparHTML(entry.excerpt)}</p></blockquote>
                                    <p class="author-writing-reference">${escaparHTML(entry.reference || "")}</p>
                                    <p class="author-writing-attribution">${escaparHTML(entry.attribution || author.authorName)}</p>
                                    ${entry.sourceName ? `<p class="author-writing-source">Edición / fuente: ${escaparHTML(entry.sourceName)}</p>` : ""}
                                    ${entry.note ? `<p class="author-writing-note">${escaparHTML(entry.note)}</p>` : ""}
                                </div>
                            `).join("")}
                        </article>`;
                }).join("")}
            </div>
        </section>`;
}

function renderEscritosDelDia(novena, dia) {
    const author = novena?.escritos;
    if (!author) return "";

    const entry = obtenerTextoEscrito(author, dia?.day);
    if (!entry?.excerpt) return "";

    const work = author.works?.find(item => item.id === entry.workId);
    if (!work) return "";

    return `
        <section class="author-writing-day" aria-labelledby="author-writing-day-title">
            <h3 id="author-writing-day-title">De sus escritos</h3>
            <p class="author-writing-work">${escaparHTML(work.title)}</p>
            <blockquote><p>${escaparHTML(entry.excerpt)}</p></blockquote>
            <p class="author-writing-reference">${escaparHTML(entry.reference || "")}</p>
            <p class="author-writing-attribution">${escaparHTML(entry.attribution || author.authorName)}</p>
            ${entry.sourceName ? `<p class="author-writing-source">Edición / fuente: ${escaparHTML(entry.sourceName)}</p>` : ""}
            ${entry.note ? `<p class="author-writing-note">${escaparHTML(entry.note)}</p>` : ""}
        </section>`;
}
