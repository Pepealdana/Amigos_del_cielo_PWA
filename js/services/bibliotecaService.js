/* ==========================================
   RELACIONES DE BIBLIOTECA
   Amigos del Cielo
========================================== */

const BIBLIOTECA_INTENCIONES = [
    { id:"salud", label:"Salud y enfermedad", icon:"✚", description:"Orar por quienes atraviesan enfermedad, recuperación o cuidado.", keywords:["salud","enfermo","enfermos","enfermedad","hospital","médico","medico","cura","cuidado","epidemia","epidemias"] },
    { id:"familia", label:"Familia y hogar", icon:"⌂", description:"Poner en oración la familia, el matrimonio, los hijos y el hogar.", keywords:["familia","familias","madre","padre","padres","hijo","hijos","matrimonio","esposa","esposo","hogar"] },
    { id:"trabajo", label:"Trabajo y sustento", icon:"✦", description:"Orar por el trabajo, el empleo, las responsabilidades y las necesidades materiales.", keywords:["trabajo","empleo","sustento","trabajador","trabajadores","oficio","profesion","profesión","economía","economia","pobreza","necesidades materiales"] },
    { id:"estudios", label:"Estudios y aprendizaje", icon:"⌘", description:"Buscar inspiración para estudiar, enseñar y crecer en conocimiento.", keywords:["estudios","estudiar","educación","educacion","educador","educadores","enseñanza","enseñanza","ciencia","cientificos","científicos","conocimiento","sabiduria","sabiduría"] },
    { id:"vocacion", label:"Vocación y decisiones", icon:"◇", description:"Buscar luz para discernir una vocación o una decisión importante.", keywords:["vocacion","vocación","discernimiento","decisiones","decision","decisión","llamada","llamado","consagracion","consagración","sacerdote","religiosa","religioso","laico","futuro"] },
    { id:"dificultades", label:"Pruebas y dificultades", icon:"◇", description:"Acompañar momentos de adversidad, obstáculos y situaciones difíciles.", keywords:["dificultad","dificultades","difícil","dificil","prueba","pruebas","adversidad","obstaculos","obstáculos","problemas","crisis","urgente","urgencias","imposible","desesperada","desesperado","perseverancia"] },
    { id:"esperanza", label:"Esperanza y desánimo", icon:"☼", description:"Encontrar testimonios de confianza y esperanza en medio de la incertidumbre.", keywords:["esperanza","confianza","desanimo","desánimo","desaliento","incertidumbre","consuelo","ánimo","animo","angustia","tribulacion","tribulación"] },
    { id:"fe", label:"Fe y conversión", icon:"✧", description:"Profundizar la fe, volver a Dios y crecer en la vida cristiana.", keywords:["fe","conversion","conversión","pecadores","evangelio","evangelizacion","evangelización","testimonio","vida cristiana","confesion","confesión","penitencia"] },
    { id:"oracion", label:"Oración y vida interior", icon:"♡", description:"Aprender de vidas marcadas por la oración, la contemplación y la unión con Dios.", keywords:["oracion","oración","rezar","plegaria","contemplacion","contemplación","vida interior","rosario","eucaristia","eucaristía"] },
    { id:"seres-queridos", label:"Por otra persona", icon:"♡", description:"Orar por la conversión, salud, necesidades o camino de alguien que amas.", keywords:["conversion de","conversión de","seres queridos","familiares","por otros","intercesion","intercesión","oracion por","oración por"] },
    { id:"servicio", label:"Caridad y servicio", icon:"♧", description:"Descubrir testimonios de entrega, misericordia y servicio al prójimo.", keywords:["caridad","servicio","ayuda","pobres","pobreza","misericordia","compasion","compasión","necesitados","solidaridad"] },
    { id:"juventud", label:"Jóvenes y adolescentes", icon:"✦", description:"Conocer testimonios especialmente cercanos a la juventud y su formación.", keywords:["joven","jóvenes","jovenes","adolescente","adolescentes","niño","niños","educacion","educación","juventud"] },
    { id:"paz", label:"Paz y reconciliación", icon:"☼", description:"Orar por la paz, el perdón, la reconciliación y los conflictos.", keywords:["paz","reconciliacion","reconciliación","perdon","perdón","conflicto","conflictos","guerra","dialogo","diálogo"] },
    { id:"mision", label:"Evangelización y misión", icon:"➜", description:"Encontrar testimonios de anuncio del Evangelio, misión y servicio a la Iglesia.", keywords:["mision","misión","misionero","misioneros","evangelizacion","evangelización","apostolado","apostol","apóstol","catequesis"] },
    { id:"sufrimiento", label:"Dolor, duelo y sufrimiento", icon:"◇", description:"Acompañar el dolor con testimonios de fe, fortaleza y esperanza.", keywords:["sufrimiento","dolor","duelo","muerte","muerte de","persecucion","persecución","martir","mártir","martires","mártires"] }
];

const BIBLIOTECA_VIRTUDES = [
    { id:"fe", label:"Fe", icon:"✧", keywords:["fe","fidelidad","creer"] },
    { id:"esperanza", label:"Esperanza", icon:"☼", keywords:["esperanza","confianza"] },
    { id:"caridad", label:"Caridad", icon:"♡", keywords:["caridad","amor","misericordia","compasion","compasión"] },
    { id:"fortaleza", label:"Fortaleza", icon:"◇", keywords:["fortaleza","valentia","valentía","firmeza","valor"] },
    { id:"prudencia", label:"Prudencia", icon:"⌘", keywords:["prudencia","discernimiento","sabiduria","sabiduría"] },
    { id:"justicia", label:"Justicia", icon:"⚖", keywords:["justicia","rectitud"] },
    { id:"templanza", label:"Templanza", icon:"◌", keywords:["templanza","moderacion","moderación","sobriedad"] },
    { id:"humildad", label:"Humildad", icon:"⌄", keywords:["humildad","sencillez","pequeñez","pequenez"] },
    { id:"obediencia", label:"Obediencia", icon:"↳", keywords:["obediencia","docilidad","fidelidad"] },
    { id:"paciencia", label:"Paciencia", icon:"◷", keywords:["paciencia","mansedumbre","serenidad"] },
    { id:"perseverancia", label:"Perseverancia", icon:"↗", keywords:["perseverancia","constancia","fidelidad","firmeza"] },
    { id:"oracion", label:"Oración", icon:"♡", keywords:["oracion","oración","contemplacion","contemplación","plegaria"] },
    { id:"discernimiento", label:"Discernimiento", icon:"◇", keywords:["discernimiento","prudencia","decisiones","sabiduria","sabiduría"] },
    { id:"generosidad", label:"Generosidad", icon:"♧", keywords:["generosidad","entrega","donacion","donación","servicio"] },
    { id:"compasion", label:"Compasión", icon:"♡", keywords:["compasion","compasión","misericordia","cuidado"] },
    { id:"servicio", label:"Servicio", icon:"♧", keywords:["servicio","caridad","ayuda","apostolado"] },
    { id:"fidelidad", label:"Fidelidad", icon:"✦", keywords:["fidelidad","perseverancia","constancia"] },
    { id:"sencillez", label:"Sencillez", icon:"⌄", keywords:["sencillez","humildad","simpleza"] },
    { id:"pureza", label:"Pureza de corazón", icon:"✧", keywords:["pureza","castidad","virginidad","limpieza de corazon","limpieza de corazón"] },
    { id:"alegria", label:"Alegría", icon:"☼", keywords:["alegria","alegría","gozo"] },
    { id:"sabiduria", label:"Sabiduría", icon:"⌘", keywords:["sabiduria","sabiduría","conocimiento","discernimiento"] }
];

const bibliotecaContenidoCache = new Map();
const BIBLIOTECA_RESULTADOS_RECIENTES_KEY = "amigos-del-cielo-biblioteca-resultados-v1";
const BIBLIOTECA_RESULTADOS_LIMITE = 5;

function obtenerHistorialResultadosBiblioteca() {
    try {
        const guardado = JSON.parse(
            localStorage.getItem(BIBLIOTECA_RESULTADOS_RECIENTES_KEY) || "{}"
        );
        return guardado && typeof guardado === "object" ? guardado : {};
    } catch (error) {
        return {};
    }
}

function guardarHistorialResultadosBiblioteca(historial) {
    try {
        localStorage.setItem(
            BIBLIOTECA_RESULTADOS_RECIENTES_KEY,
            JSON.stringify(historial)
        );
    } catch (error) {
        // La variación de resultados sigue funcionando aunque el almacenamiento local no esté disponible.
    }
}

function mezclarResultadosBiblioteca(resultados) {
    const copia = [...resultados];

    for (let indice = copia.length - 1; indice > 0; indice -= 1) {
        const posicion = Math.floor(Math.random() * (indice + 1));
        [copia[indice], copia[posicion]] = [copia[posicion], copia[indice]];
    }

    return copia;
}

function seleccionarMuestraBiblioteca(resultados, tipo, id) {
    if (resultados.length <= BIBLIOTECA_RESULTADOS_LIMITE) {
        return mezclarResultadosBiblioteca(resultados);
    }

    const clave = String(tipo) + ":" + String(id);
    const historial = obtenerHistorialResultadosBiblioteca();
    let vistos = Array.isArray(historial[clave])
        ? historial[clave].filter(Boolean)
        : [];

    const idsDisponibles = new Set(
        resultados.map(resultado => String(resultado.item?.id || ""))
    );

    vistos = vistos.filter(idResultado => idsDisponibles.has(String(idResultado)));

    let pendientes = resultados.filter(
        resultado => !vistos.includes(String(resultado.item?.id || ""))
    );

    /*
     * No mostramos siempre los mismos cinco. Primero agotamos los que aún
     * no han aparecido en esta virtud/intención y, cuando ya no quedan
     * suficientes para completar la muestra, completamos con los anteriores.
     */
    if (pendientes.length < BIBLIOTECA_RESULTADOS_LIMITE) {
        vistos = [];
        pendientes = [...resultados];
    }

    const seleccion = mezclarResultadosBiblioteca(pendientes)
        .slice(0, BIBLIOTECA_RESULTADOS_LIMITE);

    const nuevosVistos = [
        ...new Set([
            ...vistos,
            ...seleccion.map(resultado => String(resultado.item?.id || ""))
        ])
    ];

    historial[clave] = nuevosVistos;
    guardarHistorialResultadosBiblioteca(historial);

    return seleccion;
}

function normalizarBibliotecaTexto(texto) {
    return String(texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function obtenerTextoContenidoBiblioteca(item) {
    const intervenciones = Array.isArray(item?.interventions)
        ? item.interventions.flatMap(intervencion => {
            if (typeof intervencion === "string") return [intervencion];
            return [
                intervencion?.id,
                intervencion?.label,
                ...(Array.isArray(intervencion?.keywords) ? intervencion.keywords : [])
            ];
        })
        : [];

    return [
        item?.name,
        item?.title,
        item?.subtitle,
        item?.description,
        ...(Array.isArray(item?.search) ? item.search : []),
        ...(Array.isArray(item?.searchTerms) ? item.searchTerms : []),
        ...(Array.isArray(item?.tags) ? item.tags : []),
        ...(Array.isArray(item?.patronages) ? item.patronages : []),
        ...(Array.isArray(item?.virtues) ? item.virtues : []),
        ...intervenciones,
        obtenerTextoDiasBiblioteca(item)
    ].filter(Boolean).join(" ");
}

async function cargarContenidoBibliotecaCompleto() {
    /*
     * El explorador espiritual se alimenta del contenido real de las novenas.
     * No mantiene una lista manual de santos recomendados.
     *
     * Un contenido entra aquí cuando:
     * - está publicado en el catálogo maestro;
     * - tiene sourceFile;
     * - y su JSON contiene una novena o sus días.
     *
     * Así, una novena nueva queda integrada automáticamente al explorador
     * al incorporarse al catálogo.
     */
    /*
     * El catálogo contiene metadatos (nombre, imagen, sourceFile), mientras
     * que los días de la novena viven en el JSON de cada contenido.
     * Por eso NO debemos filtrar aquí por item.days: todavía no hemos cargado
     * ese JSON. Cargamos todas las novenas publicadas y después comprobamos
     * qué contenido real aporta cada archivo.
     */
    const publicados = obtenerContenidoBiblioteca()
        .filter(item =>
            item?.status === "published" &&
            item?.sourceFile
        );

    const pendientes = publicados.filter(item => {
        const clave = item.id;
        const cacheado = clave ? bibliotecaContenidoCache.get(clave) : null;

        /*
         * Los fallos de carga son temporales: no los tratamos como
         * definitivos. Así una novena que no pudo descargarse en un
         * intento vuelve a intentarse cuando el explorador se utiliza.
         */
        return clave && (
            !cacheado ||
            cacheado._relacionesNoDisponibles === true
        );
    });

    const lote = 8;

    for (let inicio = 0; inicio < pendientes.length; inicio += lote) {
        const grupo = pendientes.slice(inicio, inicio + lote);

        await Promise.all(
            grupo.map(async item => {
                try {
                    const contenido = await cargarJSONConRecuperacion(
                        "./" + String(item.sourceFile || item.file || "").replace(/^\.\//, "")
                    );
                    const contenidoCompleto = {
                        ...item,
                        ...contenido,
                        id: item.id,
                        image: contenido?.image || item.image || "",
                        sourceFile: item.sourceFile || item.file
                    };

                    /*
                     * Solo el contenido que realmente contiene días de
                     * novena entra al explorador. Así se incluyen las
                     * novenas actuales y cualquier novena nueva sin mantener
                     * una lista manual.
                     */
                    if (Array.isArray(contenidoCompleto.days) && contenidoCompleto.days.length) {
                        bibliotecaContenidoCache.set(item.id, contenidoCompleto);
                    }
                } catch (error) {
                    /*
                     * Conservamos el registro del catálogo aunque el JSON
                     * no pueda cargarse. Las relaciones generales (virtudes,
                     * intervenciones, patronazgos, etc.) siguen siendo útiles
                     * y el siguiente intento volverá a solicitar el JSON.
                     */
                    bibliotecaContenidoCache.set(item.id, {
                        ...item,
                        _relacionesNoDisponibles: true
                    });
                }
            })
        );
    }

    return publicados
        .map(item => bibliotecaContenidoCache.get(item.id) || item)
        .filter(Boolean);
}

function bibliotecaTextoContiene(texto, termino) {
    const valor = normalizarBibliotecaTexto(termino);
    if (!valor) return false;

    if (valor.length <= 4 && !valor.includes(" ")) {
        const escapado = valor.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&");
        return new RegExp("(^|\\s)" + escapado + "(?=\\s|$)", "i").test(texto);
    }

    return texto.includes(valor);
}

function obtenerDefinicionBiblioteca(tipo, id) {
    const lista = tipo === "virtud"
        ? BIBLIOTECA_VIRTUDES
        : BIBLIOTECA_INTENCIONES;

    return lista.find(item => item.id === id) || null;
}

function obtenerTerminosDefinicionBiblioteca(definicion) {
    return [
        definicion?.label,
        ...(Array.isArray(definicion?.keywords) ? definicion.keywords : [])
    ]
        .map(normalizarBibliotecaTexto)
        .filter(Boolean);
}

function obtenerReferenciaNovenaBiblioteca(item, definicion, tipo) {
    const dias = obtenerDiasBiblioteca(item);
    if (!dias.length) return null;

    const terminos = obtenerTerminosDefinicionBiblioteca(definicion);
    const terminoPrincipal = normalizarBibliotecaTexto(definicion?.label);
    let mejor = null;
    let mejorPuntuacion = 0;

    for (const dia of dias) {
        const virtud = normalizarBibliotecaTexto(dia?.virtue || "");
        const tema = normalizarBibliotecaTexto(dia?.theme || "");
        const titulo = normalizarBibliotecaTexto(dia?.title || "");
        const campos = [
            dia?.theme,
            dia?.title,
            dia?.virtue,
            dia?.reflection,
            dia?.intention,
            dia?.action,
            dia?.life?.text,
            dia?.learning?.text
        ].filter(Boolean).join(" ");
        const texto = normalizarBibliotecaTexto(campos);
        let puntuacion = 0;

        if (tipo === "virtud" && terminoPrincipal) {
            if (virtud === terminoPrincipal) {
                puntuacion += 30;
            } else if (virtud.includes(terminoPrincipal)) {
                puntuacion += 24;
            } else if (tema === terminoPrincipal || titulo === terminoPrincipal) {
                puntuacion += 20;
            }
        }

        for (const termino of terminos) {
            if (!termino) continue;
            if (virtud === termino) {
                puntuacion += tipo === "virtud" ? 16 : 4;
            } else if (texto.includes(termino)) {
                puntuacion += tipo === "virtud" ? 3 : 5;
            }
        }

        if (puntuacion > mejorPuntuacion) {
            mejorPuntuacion = puntuacion;
            mejor = dia;
        }
    }

    if (!mejor || mejorPuntuacion <= 0) return null;

    return {
        day: mejor.day || null,
        title: mejor.title || mejor.theme || null,
        virtue: mejor.virtue || null
    };
}

function obtenerCategoriaBiblioteca(item) {
    const categoria = String(item?.category || "").toLowerCase();

    return {
        santos: "Santo",
        beatos: "Beato o Beata",
        maria: "Advocación mariana",
        devociones: "Devoción"
    }[categoria] || "Testimonio cristiano";
}

function obtenerEjemploBiblioteca(item, definicion, tipo) {
    const textoBase = [
        item?.history?.short,
        item?.description,
        item?.subtitle
    ]
        .filter(Boolean)
        .join("\n");

    const frases = textoBase
        .split(/(?<=[.!?])\s+|\n+/)
        .map(frase => frase.trim())
        .filter(frase => frase.length >= 35);

    const terminos = [
        definicion?.label,
        ...(Array.isArray(definicion?.keywords) ? definicion.keywords : [])
    ]
        .map(normalizarBibliotecaTexto)
        .filter(Boolean);

    let mejor = null;
    let mejorPuntuacion = 0;

    for (const frase of frases) {
        const textoFrase = normalizarBibliotecaTexto(frase);
        let puntuacion = 0;

        for (const termino of terminos) {
            if (textoFrase.includes(termino)) {
                puntuacion += termino.length >= 7 ? 3 : 2;
            }
        }

        if (puntuacion > mejorPuntuacion) {
            mejorPuntuacion = puntuacion;
            mejor = frase;
        }
    }

    if (mejor) {
        return mejor;
    }

    if (Array.isArray(item?.patronages) && item.patronages.length) {
        return "Su tradición y su ficha destacan especialmente " +
            item.patronages.slice(0, 2).join(" y ") + ".";
    }

    if (Array.isArray(item?.virtues) && item.virtues.length) {
        return "Su ficha destaca especialmente " +
            item.virtues.slice(0, 3).join(", ") + ".";
    }

    return item?.description ||
        "Su testimonio invita a vivir esta virtud de forma concreta.";
}

function obtenerDiasBiblioteca(item) {
    return Array.isArray(item?.days)
        ? item.days.filter(Boolean)
        : [];
}

function obtenerTextoDiasBiblioteca(item) {
    return obtenerDiasBiblioteca(item)
        .flatMap(dia => [
            dia?.theme,
            dia?.title,
            dia?.virtue,
            dia?.reflection,
            dia?.intention,
            dia?.action,
            dia?.life?.text,
            dia?.learning?.text,
            dia?.prayer?.text
        ])
        .filter(Boolean)
        .join(" ");
}

function obtenerEjemploDesdeNovenaBiblioteca(item, definicion, tipo) {
    const dias = obtenerDiasBiblioteca(item);

    if (!dias.length) return null;

    const terminos = [
        definicion?.label,
        ...(Array.isArray(definicion?.keywords) ? definicion.keywords : [])
    ]
        .map(normalizarBibliotecaTexto)
        .filter(Boolean);

    let mejor = null;
    let mejorPuntuacion = 0;

    for (const dia of dias) {
        const campos = [
            dia?.theme,
            dia?.title,
            dia?.virtue,
            dia?.reflection,
            dia?.intention,
            dia?.action,
            dia?.life?.text,
            dia?.learning?.text
        ]
            .filter(Boolean)
            .join(" ");

        const texto = normalizarBibliotecaTexto(campos);
        let puntuacion = 0;

        for (const termino of terminos) {
            if (!termino) continue;

            if (normalizarBibliotecaTexto(String(dia?.virtue || "")).includes(termino)) {
                puntuacion += tipo === "virtud" ? 14 : 4;
            }

            if (texto.includes(termino)) {
                puntuacion += tipo === "virtud" ? 3 : 5;
            }
        }

        if (puntuacion > mejorPuntuacion) {
            mejorPuntuacion = puntuacion;
            mejor = dia;
        }
    }

    if (!mejor) return null;

    /*
     * Para personas usamos primero el relato de vida del día:
     * permite mostrar una acción o decisión concreta del santo/beato.
     * Para María y devociones se utiliza el aprendizaje o la acción
     * que la propia novena destaca.
     */
    const categoria = String(item?.category || "").toLowerCase();

    const diaReferencia = mejor.day
        ? "Día " + mejor.day + ": "
        : "";

    if (mejor.life?.text) {
        return diaReferencia + mejor.life.text;
    }

    if (mejor.learning?.text) {
        return diaReferencia + mejor.learning.text;
    }

    if (mejor.action) {
        return diaReferencia + mejor.action;
    }

    if (mejor.reflection) {
        return mejor.reflection;
    }

    return mejor.title || mejor.theme || null;
}

function puntuarRelacionBiblioteca(item, definicion, tipo) {
    const intervenciones = Array.isArray(item?.interventions)
        ? item.interventions
        : [];

    const patronages = Array.isArray(item?.patronages)
        ? item.patronages
        : [];

    const virtues = Array.isArray(item?.virtues)
        ? item.virtues
        : [];

    const textoIntervenciones = normalizarBibliotecaTexto(
        intervenciones.map(intervencion =>
            typeof intervencion === "string"
                ? intervencion
                : [
                    intervencion?.id,
                    intervencion?.label,
                    ...(Array.isArray(intervencion?.keywords) ? intervencion.keywords : [])
                ].join(" ")
        ).join(" ")
    );

    const textoPatronages = normalizarBibliotecaTexto(patronages.join(" "));
    const textoVirtudes = normalizarBibliotecaTexto(virtues.join(" "));
    const textoGeneral = normalizarBibliotecaTexto(
        obtenerTextoContenidoBiblioteca(item)
    );

    let score = 0;
    const coincidencias = [];

    const textoDias = normalizarBibliotecaTexto(
        obtenerTextoDiasBiblioteca(item)
    );
    const terminoPrincipal = normalizarBibliotecaTexto(definicion?.label);

    if (tipo === "virtud" && terminoPrincipal) {
        /*
         * Para virtudes, la relación principal debe venir de la misma palabra
         * que figura en la ficha o en el día de la novena. Las palabras
         * relacionadas de la definición sirven como contexto, pero no
         * convierten por sí solas una virtud distinta en la virtud buscada.
         */
        if (bibliotecaTextoContiene(textoVirtudes, terminoPrincipal)) {
            score += 14;
            coincidencias.push("virtudes");
        }

        if (bibliotecaTextoContiene(textoDias, terminoPrincipal)) {
            score += 12;
            coincidencias.push("días de la novena");
        }
    }

    for (const keyword of definicion.keywords) {
        const termino = normalizarBibliotecaTexto(keyword);
        if (!termino || (tipo === "virtud" && termino === terminoPrincipal)) continue;

        if (tipo === "virtud") {
            if (bibliotecaTextoContiene(textoDias, termino)) {
                score += 3;
                coincidencias.push("contexto de la novena");
            } else if (bibliotecaTextoContiene(textoVirtudes, termino)) {
                score += 2;
                coincidencias.push("virtudes relacionadas");
            }
        } else if (bibliotecaTextoContiene(textoIntervenciones, termino)) {
            score += 8;
            coincidencias.push("intervenciones");
        } else if (bibliotecaTextoContiene(textoDias, termino)) {
            score += 7;
            coincidencias.push("días de la novena");
        } else if (bibliotecaTextoContiene(textoPatronages, termino)) {
            score += 6;
            coincidencias.push("tradición devocional");
        } else if (bibliotecaTextoContiene(textoVirtudes, termino)) {
            score += 3;
            coincidencias.push("virtudes");
        } else if (bibliotecaTextoContiene(textoGeneral, termino)) {
            score += 2;
            coincidencias.push("contenido");
        }
    }

    return {
        score,
        coincidencias: [...new Set(coincidencias)]
    };
}

/**
 * Devuelve las mismas relaciones semánticas que utiliza Mi Camino.
 * El buscador aplica el mismo puntuador y umbrales del explorador.
 */
function obtenerAsociacionesBusquedaBiblioteca(item) {
    const asociaciones = [];
    for (const [tipo, definiciones, minimo] of [
        ["virtud", BIBLIOTECA_VIRTUDES, 6],
        ["intencion", BIBLIOTECA_INTENCIONES, 4]
    ]) {
        for (const definicion of definiciones) {
            const relacion = puntuarRelacionBiblioteca(item, definicion, tipo);
            if (relacion.score < minimo) continue;
            asociaciones.push({
                tipo,
                id: definicion.id,
                label: definicion.label,
                keywords: [...(definicion.keywords || [])],
                coincidencias: relacion.coincidencias
            });
        }
    }
    return asociaciones;
}

async function obtenerResultadosBiblioteca(tipo, id) {
    const definicion = obtenerDefinicionBiblioteca(tipo, id);

    if (!definicion) {
        return { definicion: null, resultados: [] };
    }

    const contenidos = await cargarContenidoBibliotecaCompleto();

    const resultadosCompletos = contenidos
        .map(item => {
            const relacion = puntuarRelacionBiblioteca(
                item,
                definicion,
                tipo
            );
            const referenciaNovena = obtenerReferenciaNovenaBiblioteca(
                item,
                definicion,
                tipo
            );

            return {
                item,
                score: relacion.score,
                coincidencias: relacion.coincidencias,
                categoria: obtenerCategoriaBiblioteca(item),
                referenciaNovena,
                ejemplo:
                    obtenerEjemploDesdeNovenaBiblioteca(item, definicion, tipo) ||
                    obtenerEjemploBiblioteca(item, definicion, tipo)
            };
        })
        .filter(resultado => resultado.score >= (tipo === "intencion" ? 4 : 6));

    /*
     * El score solo determina si existe una relación suficiente. No se
     * muestra al usuario ni ordena los resultados: la sección no es un ranking.
     */
    const resultados = seleccionarMuestraBiblioteca(
        resultadosCompletos,
        tipo,
        id
    );

    return {
        definicion,
        totalResultados: resultadosCompletos.length,
        resultados
    };
}
