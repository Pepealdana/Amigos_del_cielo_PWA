/* ==========================================
   AMIGOS DEL CIELO
   ESTADO GLOBAL
========================================== */

const state = {
    catalogo: [],
    catalogosV2: {
        santos: [],
        beatos: [],
        maria: [],
        devociones: [],
        paises: []
    },
    novenaActual: null,
    origenNovena: "biblioteca",
    diaActual: 1,
    ultimaNovenaId: null,
    favoritos: [],
    progreso: {},
    intenciones: {},
    patronoAnual: {},
    configuracion: {
        tema: "claro",
        idioma: "es",
        region: "CO",
        tamanoTexto: "normal"
    },
    busqueda: "",
    busquedaCatalogo: "",
    paisCatalogo: "ALL",
    grupoCatalogo: "ALL",
    bibliotecaExplorador: {
        modo: null,
        seleccion: null,
        cargando: false,
        resultados: null
    }
};
