/* ==========================================
   ROUTER
   Amigos del Cielo
========================================== */

const RUTAS_VALIDAS = new Set([
    "inicio",
    "biblioteca",
    "camino",
    "todos",
    "santos",
    "beatos",
    "maria",
    "novenas",
    "devociones",
    "rosario",
    "portada",
    "historia",
    "dia",
    "favoritas",
    "progreso",
    "configuracion",
    "participa",
    "acerca"
]);

const router = {

    rutaActual: "inicio",

    rutaAnterior: null,

    datos: null,

    ir(

        ruta,

        datos = null,

        opciones = {}

    ) {

        // Guardar la posición de lectura antes de actualizar la URL o sustituir
        // el contenido. El servicio decide si la ruta actual es una lectura.
        if (typeof window !== "undefined") {
            window.ADCReadingExperience?.beforeNavigate?.();
        }

        const rutaNormalizada =
            RUTAS_VALIDAS.has(ruta)
                ? ruta
                : "inicio";

        this.establecerRuta(
            rutaNormalizada,
            datos,
            opciones
        );

        cerrarMenu();

        switch (rutaNormalizada) {

            case "inicio":

                mostrarInicio();

                break;

            case "biblioteca":

                mostrarBiblioteca();

                break;

            case "camino":

                mostrarCamino();

                break;

            case "todos":

                mostrarTodos();

                break;

            case "santos":

                mostrarSantos();

                break;

            case "beatos":

                mostrarBeatos();

                break;

            case "maria":

                mostrarMaria();

                break;

            case "novenas":

                mostrarNovenas();

                break;

            case "devociones":

                mostrarDevociones();

                break;

            case "rosario":

                mostrarRosario();

                break;

            case "portada":

                mostrarPortadaNovena(false);

                break;

            case "historia":

                mostrarHistoria(false);

                break;

            case "dia":

                mostrarDia(
                    Number(datos?.dia) || 1,
                    false
                );

                break;

            case "favoritas":

                mostrarFavoritas();

                break;

            case "progreso":

                mostrarCamino();

                break;

            case "configuracion":

                mostrarConfiguracion();

                break;

            case "participa":

                mostrarParticipa();

                break;

            case "acerca":

                mostrarAcerca();

                break;

            default:

                mostrarInicio();

        }

    },

    establecerRuta(

        ruta,

        datos = null,

        opciones = {}

    ) {

        this.rutaAnterior =
            this.rutaActual;

        this.rutaActual =
            ruta;

        this.datos =
            datos;

        if (opciones.actualizarURL !== false) {

            this.actualizarURL(
                ruta,
                datos,
                opciones.reemplazar === true
            );

        }

        actualizarNavegacionInferior(
            ruta
        );

    },

    actualizarURL(

        ruta,

        datos = null,

        reemplazar = false

    ) {

        if (
            typeof window === "undefined" ||
            !window.history?.pushState
        ) {
            return;
        }

        const url =
            new URL(
                window.location.href
            );

        url.search = "";
        url.hash = "";

        if (ruta !== "inicio") {

            url.searchParams.set(
                "ruta",
                ruta
            );

        }

        const novenaId =
            datos?.novenaId ||
            (
                ruta === "portada" ||
                ruta === "historia" ||
                ruta === "dia"
                    ? state?.novenaActual?.id
                    : null
            );

        if (novenaId) {

            url.searchParams.set(
                "novena",
                novenaId
            );

        }

        const rutasDetalleNovena = ["portada", "historia", "dia"];
        const origenNovena = rutasDetalleNovena.includes(ruta)
            ? (datos?.origenNovena || state?.origenNovena || "biblioteca")
            : null;
        const origenValido = RUTAS_VALIDAS.has(origenNovena) &&
            !rutasDetalleNovena.includes(origenNovena);

        if (origenValido) {
            url.searchParams.set("origen", origenNovena);
        }

        if (ruta === "dia") {

            const dia =
                Number(datos?.dia) ||
                Number(state?.diaActual) ||
                1;

            url.searchParams.set(
                "dia",
                String(dia)
            );

        }

        const estado =
            {
                ruta,
                datos: {
                    ...(datos || {}),
                    ...(novenaId
                        ? { novenaId }
                        : {}),
                    ...(origenValido
                        ? { origenNovena }
                        : {})
                }
            };

        if (reemplazar) {

            window.history.replaceState(
                estado,
                "",
                url.href
            );

        } else {

            window.history.pushState(
                estado,
                "",
                url.href
            );

        }

    },

    obtenerDestinoURL() {

        const params =
            new URLSearchParams(
                window.location.search
            );

        const rutaSolicitada =
            params.get("ruta");

        const novenaId =
            params.get("novena");

        const dia =
            Number(
                params.get("dia")
            );

        const origenSolicitado = params.get("origen");
        const rutasDetalleNovena = ["portada", "historia", "dia"];
        const origenNovena = RUTAS_VALIDAS.has(origenSolicitado) &&
            !rutasDetalleNovena.includes(origenSolicitado)
                ? origenSolicitado
                : "biblioteca";

        if (novenaId) {

            const ruta =
                RUTAS_VALIDAS.has(
                    rutaSolicitada
                ) &&
                [
                    "portada",
                    "historia",
                    "dia"
                ].includes(rutaSolicitada)
                    ? rutaSolicitada
                    : "portada";

            return {
                ruta,
                datos: {
                    novenaId,
                    origenNovena,
                    ...(ruta === "dia"
                        ? {
                            dia:
                                Number.isInteger(dia) &&
                                dia >= 1 &&
                                dia <= 9
                                    ? dia
                                    : 1
                        }
                        : {})
                }
            };

        }

        const ruta =
            RUTAS_VALIDAS.has(
                rutaSolicitada
            ) &&
            ![
                "portada",
                "historia",
                "dia"
            ].includes(rutaSolicitada)
                ? rutaSolicitada
                : "inicio";

        return {
            ruta,
            datos: null
        };

    }

};

// El servicio de continuidad de lectura necesita interceptar la navegación
// antes de que el router sustituya el contenido y cambie la altura del documento.
// Se expone la misma instancia (no una copia) para mantener sincronizado el router.
if (typeof window !== "undefined") {
    window.router = router;
}

/* ==========================================
   NAVEGACIÓN
========================================== */

function navegar(

    ruta,

    datos = null

) {

    router.ir(

        ruta,

        datos

    );

}

/* ==========================================
   NAVEGACIÓN INFERIOR
========================================== */

function obtenerRutaContextualNovena(ruta) {
    if (!["portada", "historia", "dia"].includes(ruta)) {
        return ruta;
    }

    const origen = state?.origenNovena;
    return RUTAS_VALIDAS.has(origen) &&
        !["portada", "historia", "dia"].includes(origen)
            ? origen
            : "biblioteca";
}

function obtenerRutaNavegacionPrincipal(ruta) {
    const rutaContextual = obtenerRutaContextualNovena(ruta);

    if (["favoritas", "progreso"].includes(rutaContextual)) {
        return "camino";
    }

    if (["todos", "beatos", "maria", "novenas", "devociones"].includes(rutaContextual)) {
        return "biblioteca";
    }

    return rutaContextual;
}

function actualizarNavegacionInferior(ruta) {
    const rutaContextual = obtenerRutaContextualNovena(ruta);
    const grupoPorRuta = {
        biblioteca: "novenas", todos: "novenas", santos: "novenas",
        beatos: "novenas", maria: "novenas", novenas: "novenas",
        devociones: "novenas", favoritas: "seguimiento", progreso: "seguimiento"
    };
    const grupoActivo = grupoPorRuta[rutaContextual];
    document.querySelectorAll(".menu-accordion-group").forEach(grupo => {
        const boton = grupo.querySelector(".menu-accordion-trigger");
        const panel = grupo.querySelector(".menu-accordion-panel");
        if (!boton || !panel) return;
        const coincide = boton.id === (grupoActivo ? "menu-toggle-" + grupoActivo : "");
        boton.setAttribute("aria-expanded", String(coincide));
        boton.classList.toggle("is-expanded", coincide);
        panel.hidden = !coincide;
    });

    const rutaPrincipal = obtenerRutaNavegacionPrincipal(ruta);

    document.querySelectorAll(".bottom-nav-item").forEach(boton => {
        const activo = boton.dataset.route === rutaPrincipal;

        boton.classList.toggle("active", activo);

        if (activo) {
            boton.setAttribute("aria-current", "page");
        } else {
            boton.removeAttribute("aria-current");
        }
    });

    document.querySelectorAll("[data-menu-route]").forEach(boton => {
        const activo = boton.dataset.menuRoute === rutaContextual;

        boton.classList.toggle("is-current", activo);

        if (activo) {
            boton.setAttribute("aria-current", "page");
        } else {
            boton.removeAttribute("aria-current");
        }
    });

    const botonConfiguracion = document.getElementById("btn-header-settings");
    if (botonConfiguracion) {
        if (ruta === "configuracion") {
            botonConfiguracion.setAttribute("aria-current", "page");
        } else {
            botonConfiguracion.removeAttribute("aria-current");
        }
    }
}

/* ==========================================
   HISTORIAL DEL NAVEGADOR
========================================== */

function inicializarHistorialRouter() {

    if (
        typeof window === "undefined" ||
        !window.history?.replaceState
    ) {
        return;
    }

    window.addEventListener(
        "popstate",
        () => {

            restaurarRutaDesdeURL()
                .catch(error =>
                    console.error(
                        "Error restaurando navegación:",
                        error
                    )
                );

        }
    );

    const destino =
        router.obtenerDestinoURL();

    window.history.replaceState(
        {
            ruta: destino.ruta,
            datos: destino.datos
        },
        "",
        window.location.href
    );

}

async function restaurarRutaDesdeURL() {

    const destino =
        router.obtenerDestinoURL();

    if (
        destino.ruta === "portada" ||
        destino.ruta === "historia" ||
        destino.ruta === "dia"
    ) {

        const id =
            destino.datos?.novenaId;

        if (!id) {

            router.ir(
                "biblioteca",
                null,
                {
                    actualizarURL: false
                }
            );

            return;

        }

        state.origenNovena =
            destino.datos?.origenNovena || "biblioteca";

        if (
            !state.novenaActual ||
            state.novenaActual.id !== id
        ) {

            try {

                await cargarNovena(id);

            } catch (error) {

                console.error(
                    "No fue posible restaurar la novena desde la URL:",
                    error
                );

                router.ir(
                    "biblioteca",
                    null,
                    {
                        actualizarURL: false
                    }
                );

                return;

            }

        }

        if (!state.novenaActual) {

            router.ir(
                "biblioteca",
                null,
                {
                    actualizarURL: false
                }
            );

            return;

        }

        if (destino.ruta === "portada") {

            router.ir(
                "portada",
                {
                    novenaId: id
                },
                {
                    actualizarURL: false
                }
            );

            return;

        }

        if (destino.ruta === "historia") {

            router.ir(
                "historia",
                {
                    novenaId: id
                },
                {
                    actualizarURL: false
                }
            );

            return;

        }

        router.ir(
            "dia",
            {
                novenaId: id,
                dia: destino.datos?.dia || 1
            },
            {
                actualizarURL: false
            }
        );

        return;

    }

    router.ir(
        destino.ruta,
        null,
        {
            actualizarURL: false
        }
    );

}
