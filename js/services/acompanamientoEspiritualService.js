/* =========================================================
   ACOMPAÑAMIENTO ESPIRITUAL DIARIO
   Prioridad: escritos auténticos del santo/beato.
   Alternativa: fragmento breve de un documento pontificio
   con referencia precisa y fuente oficial de la Santa Sede.
========================================================= */

const FUENTES_PONTIFICIAS_DIA = [
    {
        keys: ["pobres", "pobreza", "caridad", "misericordia", "servicio", "necesitados"],
        quote: "El amor cristiano supera cualquier barrera, acerca a los lejanos, reúne a los extraños.",
        author: "León XIV",
        document: "Exhortación apostólica Dilexi te",
        reference: "§120",
        url: "https://www.vatican.va/content/leo-xiv/es/apost_exhortations/documents/20251004-dilexi-te.html",
        guide: "La caridad cristiana no se limita a quienes forman parte de nuestro círculo. Nos mueve a acercarnos a quienes están lejos, solos o excluidos.",
        question: "¿Qué barrera puedo ayudar a superar mediante un gesto concreto de caridad?"
    },
    {
        keys: ["dignidad", "paz", "fraternidad", "respeto", "unidad", "dialogo", "justicia"],
        quote: "El verdadero progreso nace siempre de un corazón abierto al otro, de una inteligencia dispuesta a escuchar.",
        author: "León XIV",
        document: "Carta encíclica Magnifica humanitas",
        reference: "§15",
        url: "https://www.vatican.va/content/leo-xiv/es/encyclicals/documents/20260515-magnifica-humanitas.html",
        guide: "La dignidad humana se protege cuando escuchamos, buscamos lo que une y orientamos nuestras capacidades al bien común.",
        question: "¿A quién necesito escuchar con más atención para construir comunión y paz?"
    },
    {
        keys: ["amor", "caridad", "fraternidad", "amistad", "familia", "unidad"],
        quote: "El amor no es solamente un sentimiento.",
        author: "Benedicto XVI",
        document: "Carta encíclica Deus caritas est",
        reference: "§17",
        url: "https://www.vatican.va/content/benedict-xvi/es/encyclicals/documents/hf_ben-xvi_enc_20051225_deus-caritas-est.html",
        guide: "El amor cristiano se comprueba en decisiones y acciones concretas. La fe transforma la manera de mirar y tratar a cada persona.",
        question: "¿Qué acción concreta puede expresar hoy el amor que digo tener?"
    },
    {
        keys: ["esperanza", "confianza", "perseverancia", "fortaleza", "sufrimiento", "prueba", "consuelo"],
        quote: "Nuestra esperanza es siempre y esencialmente también esperanza para los otros.",
        author: "Benedicto XVI",
        document: "Carta encíclica Spe salvi",
        reference: "§48",
        url: "https://www.vatican.va/content/benedict-xvi/es/encyclicals/documents/hf_ben-xvi_enc_20071130_spe-salvi.html",
        guide: "La esperanza cristiana no se encierra en el propio bienestar: impulsa a sostener a otras personas y a trabajar por su bien.",
        question: "¿Quién necesita hoy que comparta con él un motivo de esperanza?"
    },
    {
        keys: ["misericordia", "perdon", "reconciliacion", "conversion", "pecado"],
        quote: "Con Jesucristo siempre nace y renace la alegría.",
        author: "Francisco",
        document: "Exhortación apostólica Evangelii gaudium",
        reference: "§1",
        url: "https://www.vatican.va/content/francesco/es/apost_exhortations/documents/papa-francesco_esortazione-ap_20131124_evangelii-gaudium.html",
        guide: "El encuentro con Cristo abre la posibilidad de comenzar de nuevo. La conversión no se queda en el arrepentimiento: orienta la vida hacia el bien.",
        question: "¿Qué paso de conversión o reconciliación puedo dar con responsabilidad?"
    },
    {
        keys: ["servicio", "servir", "pobres", "pobreza", "educacion", "educador", "ninos", "jóvenes", "jovenes", "acogida"],
        quote: "Los pobres tienen mucho que enseñarnos.",
        author: "Francisco",
        document: "Exhortación apostólica Evangelii gaudium",
        reference: "§198",
        url: "https://www.vatican.va/content/francesco/es/apost_exhortations/documents/papa-francesco_esortazione-ap_20131124_evangelii-gaudium.html",
        guide: "El servicio cristiano comienza por reconocer la dignidad de cada persona y dejarse interpelar por quienes viven situaciones de fragilidad.",
        question: "¿A quién puedo escuchar, acompañar o ayudar sin juzgar?"
    },
    {
        keys: ["vocacion", "llamada", "discernimiento", "juventud", "joven", "decision"],
        quote: "Él está en ti, Él está contigo y nunca se va.",
        author: "Francisco",
        document: "Exhortación apostólica Christus vivit",
        reference: "§2",
        url: "https://www.vatican.va/content/francesco/es/apost_exhortations/documents/papa-francesco_esortazione-ap_20190325_christus-vivit.html",
        guide: "El discernimiento cristiano se realiza desde la certeza de que Dios acompaña el camino, incluso en medio de dudas, errores y decisiones difíciles.",
        question: "¿Qué decisión puedo poner hoy delante de Dios con confianza?"
    },
    {
        keys: ["creacion", "ecologia", "naturaleza", "francisco de asis", "cuidado"],
        quote: "Nos invitan a «labrar y cuidar» el jardín del mundo.",
        author: "Francisco",
        document: "Carta encíclica Laudato si'",
        reference: "§67",
        url: "https://www.vatican.va/content/francesco/es/encyclicals/documents/papa-francesco_20150524_enciclica-laudato-si.html",
        guide: "La creación no es un objeto para explotar sin límite. Cuidarla es una responsabilidad que incluye a las generaciones futuras y a las personas más vulnerables.",
        question: "¿Qué hábito puedo cambiar para cuidar mejor la casa común?"
    },
    {
        keys: ["dignidad", "respeto", "justicia", "verdad", "integridad"],
        quote: "Cada uno de nosotros es querido, cada uno es amado, cada uno es necesario.",
        author: "Francisco",
        document: "Carta encíclica Laudato si'",
        reference: "§65 (cita recogida por el documento)",
        url: "https://www.vatican.va/content/francesco/es/encyclicals/documents/papa-francesco_20150524_enciclica-laudato-si.html",
        guide: "La dignidad humana no depende de la utilidad, la edad, la condición social o las capacidades. Toda persona merece reconocimiento y cuidado.",
        question: "¿Estoy tratando a cada persona como alguien valioso y no como un medio?"
    },
    {
        keys: ["maria", "virgen", "madre", "rosario", "anunciacion", "advocacion"],
        quote: "Santa María, Madre de Dios, Madre nuestra, enséñanos a creer, esperar y amar contigo.",
        author: "Benedicto XVI",
        document: "Carta encíclica Spe salvi",
        reference: "§50",
        url: "https://www.vatican.va/content/benedict-xvi/es/encyclicals/documents/hf_ben-xvi_enc_20071130_spe-salvi.html",
        guide: "La contemplación de María conduce a Cristo y enseña a permanecer en la fe incluso cuando el camino atraviesa incertidumbre y sufrimiento.",
        question: "¿Qué actitud de María puedo llevar hoy a mi vida?"
    },
    {
        keys: ["oracion", "contemplacion", "silencio", "eucaristia", "adoracion", "vida interior"],
        quote: "La oración es un ejercicio del deseo.",
        author: "Benedicto XVI, citando a san Agustín",
        document: "Carta encíclica Spe salvi",
        reference: "§33",
        url: "https://www.vatican.va/content/benedict-xvi/es/encyclicals/documents/hf_ben-xvi_enc_20071130_spe-salvi.html",
        guide: "La oración ensancha el corazón y lo dispone para recibir a Dios. No consiste solo en repetir palabras, sino en aprender a desear y buscar lo que conduce a Él.",
        question: "¿Qué deseo necesito ordenar o presentar hoy en mi oración?"
    },
    {
        keys: ["mision", "apostolado", "evangelizacion", "testimonio", "martirio"],
        quote: "La alegría del Evangelio llena el corazón y la vida entera de los que se encuentran con Jesús.",
        author: "Francisco",
        document: "Exhortación apostólica Evangelii gaudium",
        reference: "§1",
        url: "https://www.vatican.va/content/francesco/es/apost_exhortations/documents/papa-francesco_esortazione-ap_20131124_evangelii-gaudium.html",
        guide: "El testimonio nace del encuentro con Cristo y se comunica mediante una vida coherente, cercana y comprometida con el bien.",
        question: "¿Qué gesto puede hacer visible mi fe en mi entorno?"
    }
];

function normalizarTextoAcompanamiento(value) {
    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function obtenerFuentePontificiaDelDia(novena, dia) {
    const texto = normalizarTextoAcompanamiento([
        novena?.name, novena?.title, novena?.subtitle,
        dia?.theme, dia?.title, dia?.virtue, dia?.reflection,
        dia?.learning?.text, dia?.intention?.text, dia?.intention
    ].filter(Boolean).join(" "));

    let mejor = null;
    let mejorPuntaje = 0;
    for (const fuente of FUENTES_PONTIFICIAS_DIA) {
        const puntaje = fuente.keys.reduce((total, key) =>
            total + (texto.includes(normalizarTextoAcompanamiento(key)) ? 1 : 0), 0);
        if (puntaje > mejorPuntaje) {
            mejor = fuente;
            mejorPuntaje = puntaje;
        }
    }
    return mejor || FUENTES_PONTIFICIAS_DIA[0];
}

function obtenerAcompanamientoEspiritual(novena, dia) {
    const author = novena?.escritos;
    const entry = typeof obtenerTextoEscrito === "function"
        ? obtenerTextoEscrito(author, dia?.day)
        : author?.dailyTexts?.find(item => Number(item.day) === Number(dia?.day));

    if (entry?.excerpt) {
        const work = author?.works?.find(item => item.id === entry.workId);
        if (work) {
            return {
                kind: "author",
                heading: "De sus escritos",
                quote: entry.excerpt,
                author: entry.attribution || author.authorName,
                document: work.title,
                reference: entry.reference || "",
                source: entry.sourceName || "",
                note: entry.note || "Fragmento de una obra atribuida al autor; se conserva la referencia indicada."
            };
        }
    }

    const source = obtenerFuentePontificiaDelDia(novena, dia);
    return {
        kind: "pontifical",
        heading: "Para meditar",
        ...source,
        note: "Fragmento de un documento pontificio relacionado con el tema de esta jornada."
    };
}

function renderAcompanamientoEspiritual(novena, dia) {
    const item = obtenerAcompanamientoEspiritual(novena, dia);
    if (!item) return "";
    const sourceLine = item.kind === "author"
        ? [item.document, item.reference].filter(Boolean).join(" · ")
        : [item.document, item.reference].filter(Boolean).join(" · ");

    return `
        <section class="spiritual-companion ${item.kind === "author" ? "author-writing-day" : "papal-reading-day"}" aria-labelledby="spiritual-companion-title">
            <p class="spiritual-companion-kicker">Lectura y reflexión del día</p>
            <h3 id="spiritual-companion-title">${escaparHTML(item.heading)}</h3>
            <blockquote><p>${escaparHTML(item.quote)}</p></blockquote>
            <p class="spiritual-companion-author">${escaparHTML(item.author || "")}</p>
            <p class="spiritual-companion-source">${escaparHTML(sourceLine)}</p>
            ${item.source ? `<p class="spiritual-companion-source">${escaparHTML(item.source)}</p>` : ""}
            <p class="spiritual-companion-note">${escaparHTML(item.note)}</p>
            ${item.url ? `<p class="spiritual-companion-source">Fuente documental: <a href="${escaparHTML(item.url)}" target="_blank" rel="noopener noreferrer">Santa Sede</a></p>` : ""}
            ${item.guide ? `<p class="spiritual-companion-guide"><strong>Para meditar:</strong> ${escaparHTML(item.guide)}</p>` : ""}
            ${item.question ? `<p class="spiritual-companion-question"><strong>Pregunta para la oración:</strong> ${escaparHTML(item.question)}</p>` : ""}
        </section>
    `;
}
