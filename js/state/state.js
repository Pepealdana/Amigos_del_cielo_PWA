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
        tamanoTexto: "normal",
        recordatorios: {
            habilitados: false,
            hora: "19:00"
        }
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
