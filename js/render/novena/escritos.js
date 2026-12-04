function renderObrasDelAutor(novena) {
    const author = novena?.escritos;
    if (!author?.works?.length) return "";
    return `
        <section class="author-writings" aria-labelledby="author-writings-title">
            <h3 id="author-writings-title">De sus escritos</h3>
            <p class="author-writings-intro">${escaparHTML(author.intro || "Obras y fuentes para conocer su pensamiento y espiritualidad.")}</p>
            <div class="author-work-list">
                ${author.works.map(work => `
                    <article class="author-work">
                        <h4>${escaparHTML(work.title)}</h4>
                        ${work.description ? `<p>${escaparHTML(work.description)}</p>` : ""}
                        <p class="author-work-meta">${escaparHTML(work.kindLabel || "Obra")}${work.rightsStatus === "restricted" ? " · Consulta externa" : ""}</p>
                        ${work.reference ? `<p class="author-work-reference">${escaparHTML(work.reference)}</p>` : ""}
                        ${work.url ? `<a href="${escaparHTML(work.url)}" target="_blank" rel="noopener noreferrer">${escaparHTML(work.linkLabel || "Consultar fuente")}</a>` : ""}
                    </article>
                `).join("")}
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
                <p><strong>${escaparHTML(primary.title)}</strong></p>
                <p>No se reproduce un fragmento en este día. Consulta la obra original y su edición en la fuente indicada.</p>
                ${primary.url ? `<a href="${escaparHTML(primary.url)}" target="_blank" rel="noopener noreferrer">${escaparHTML(primary.linkLabel || "Consultar obra")}</a>` : ""}
            </section>`;
    }
    const work = author.works.find(item => item.id === entry.workId);
    if (!work) return "";
    return `
        <section class="author-writing-day" aria-labelledby="author-writing-day-title">
            <h3 id="author-writing-day-title">De sus escritos</h3>
            <p class="author-writing-work">${escaparHTML(work.title)}</p>
            <blockquote><p>${escaparHTML(entry.excerpt)}</p></blockquote>
            <p class="author-writing-reference">${escaparHTML(entry.reference)}</p>
            <p class="author-writing-attribution">${escaparHTML(entry.attribution || author.authorName)}</p>
            ${entry.note ? `<p class="author-writing-note">${escaparHTML(entry.note)}</p>` : ""}
            ${work.url ? `<a href="${escaparHTML(work.url)}" target="_blank" rel="noopener noreferrer">${escaparHTML(work.linkLabel || "Consultar obra")}</a>` : ""}
        </section>`;
}
