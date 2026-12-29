/* ==========================================
   APP
   Amigos del Cielo
   Parte 1 de 4
========================================== */

/* ==========================================
   INSTALACIÓN PWA
========================================== */

let eventoInstalacionPWA = null;

const CLAVE_RECHAZO_INSTALACION =
    "adc-install-prompt-dismissed";

function estaInstaladaComoPWA() {
    const modosDeAplicacion = [
        "standalone",
        "fullscreen",
        "minimal-ui",
        "window-controls-overlay"
    ];

    const estaEnModoAplicacion =
        modosDeAplicacion.some(modo =>
            window.matchMedia?.(
                `(display-mode: ${modo})`
            ).matches
        );

    /*
     * Algunos lanzadores Android pueden abrir la PWA instalada
     * con un contexto que no expone correctamente display-mode.
     * En esos casos, Chromium suele identificar el origen de
     * lanzamiento mediante un referrer android-app://.
     */
    const referrerIndicaAplicacionAndroid =
        /^android-app:\/\//i.test(
            document.referrer || ""
        );

    return estaEnModoAplicacion ||
        window.navigator.standalone === true ||
        referrerIndicaAplicacionAndroid;
}

function usuarioRechazoInvitacionInstalacion() {
    try {
        return localStorage.getItem(
            CLAVE_RECHAZO_INSTALACION
        ) === "1";
    } catch (error) {
        return false;
    }
}

function ocultarInvitacionInstalacion() {
    const tarjeta =
        document.getElementById(
            "install-app-card"
        );

    if (tarjeta) {
        tarjeta.hidden = true;
    }
}

function actualizarInvitacionInstalacion() {
    const tarjeta =
        document.getElementById(
            "install-app-card"
        );

    if (!tarjeta) {
        return;
    }

    const mostrar =
        Boolean(eventoInstalacionPWA) &&
        !estaInstaladaComoPWA() &&
        !usuarioRechazoInvitacionInstalacion();

    tarjeta.hidden = !mostrar;
}

function posponerInvitacionInstalacion() {
    try {
        localStorage.setItem(
            CLAVE_RECHAZO_INSTALACION,
            "1"
        );
    } catch (error) {
        // La instalación seguirá disponible desde el menú.
    }

    ocultarInvitacionInstalacion();
}

window.addEventListener(
    "beforeinstallprompt",
    evento => {

        evento.preventDefault();

        /*
         * Este evento solo debe habilitar la promoción en contexto
         * de navegador. Si el sistema ya está mostrando la PWA
         * instalada, ocultamos inmediatamente la invitación.
         */
        if (estaInstaladaComoPWA()) {
            eventoInstalacionPWA = null;
            ocultarInvitacionInstalacion();
            actualizarBotonInstalacion();
            return;
        }

        eventoInstalacionPWA = evento;

        actualizarBotonInstalacion();
        actualizarInvitacionInstalacion();

    }
);

window.addEventListener(
    "appinstalled",
    () => {

        eventoInstalacionPWA = null;

        actualizarBotonInstalacion();
        ocultarInvitacionInstalacion();

        cerrarMenu();

    }
);

function actualizarBotonInstalacion() {

    const boton =
        document.getElementById("menu-instalar");

    if (!boton) {
        return;
    }

    boton.hidden = estaInstaladaComoPWA();

}

async function instalarAplicacion() {

    if (eventoInstalacionPWA) {

        const evento =
            eventoInstalacionPWA;

        eventoInstalacionPWA = null;

        actualizarBotonInstalacion();

        try {

            await evento.prompt();

        } catch (error) {

            console.warn(
                "No fue posible mostrar el aviso de instalación:",
                error
            );

        }

        return;

    }

    mostrarInstruccionesInstalacion();

}

function mostrarInstruccionesInstalacion() {

    const agente =
        navigator.userAgent || "";

    const esIOS =
        /iPad|iPhone|iPod/i.test(agente);

    const esAndroid =
        /Android/i.test(agente);

    let contenido = "";

    if (esIOS) {

        contenido = `
            <p>
                En iPhone o iPad, abre el menú
                <strong>Compartir</strong> del navegador.
            </p>

            <p>
                Selecciona
                <strong>Agregar a pantalla de inicio</strong>
                y confirma.
            </p>
        `;

    } else if (esAndroid) {

        contenido = `
            <p>
                En Android, abre el menú del navegador.
            </p>

            <p>
                Busca
                <strong>Instalar aplicación</strong>,
                <strong>Instalar app</strong> o
                <strong>Agregar a pantalla de inicio</strong>,
                según el navegador.
            </p>
        `;

    } else {

        contenido = `
            <p>
                En un navegador compatible, busca la opción
                <strong>Instalar Amigos del Cielo</strong>
                en el menú del navegador o el icono de instalación
                de la barra de direcciones.
            </p>
        `;

    }

    contenido += `
        <p>
            Una vez instalada, aparecerá un icono de
            <strong>Amigos del Cielo</strong> en el dispositivo
            y podrás abrirla como una aplicación.
        </p>
    `;

    mostrarModal(
        "Instalar Amigos del Cielo",
        contenido
    );

}

/* ==========================================
   INICIALIZACIÓN
========================================== */

document.addEventListener(

    "DOMContentLoaded",

    iniciarApp

);
/* ==========================================
   INICIAR APLICACIÓN
========================================== */

async function iniciarApp() {

    try {

        registrarEventos();

        const resultadoStorage = inicializarStorage();

        if (resultadoStorage?.progreso?.migrationPending) {
            mostrarConfirmacionAccion(
                "Tu progreso se pudo cargar, pero su actualización quedó pendiente por falta de espacio. Tus datos anteriores se conservaron; libera espacio y vuelve a abrir la aplicación."
            );
        }

        aplicarPreferenciasVisuales();
        escucharPreferenciaSistema();

        if (!navigator.onLine) {
            mostrarEstadoConexion(false);
        }

        solicitarPersistenciaStorage();

        await cargarCatalogo();

        actualizarBotonInstalacion();
        actualizarInvitacionInstalacion();

        inicializarHistorialRouter();

        await restaurarRutaDesdeURL();

    }

    catch (error) {

        console.error(

            "Error iniciando la aplicación:",

            error

        );

        mostrarError(
            obtenerMensajeErrorInicio(error),
            obtenerTituloErrorInicio(error),
            "reload"
        );

    }

}

/* ==========================================
   REGISTRO DE EVENTOS
========================================== */

function registrarEventos() {

    registrarEvento(

        "btn-menu",

        alternarMenu

    );

    registrarEvento(

        "menu-overlay",

        cerrarMenu

    );

    registrarEvento(

        "menu-close",

        cerrarMenu

    );

    registrarEvento(

        "menu-inicio",

        () => navegarDesdeMenu("inicio")

    );

    registrarEvento(

        "menu-biblioteca",

        () => navegarDesdeMenu("biblioteca")

    );

    registrarEvento("menu-santos", () => navegarDesdeMenu("santos"));
    registrarEvento("menu-beatos", () => navegarDesdeMenu("beatos"));
    registrarEvento("menu-maria", () => navegarDesdeMenu("maria"));
    registrarEvento("menu-novenas", () => navegarDesdeMenu("novenas"));
    registrarEvento("menu-devociones", () => navegarDesdeMenu("devociones"));
    registrarEvento("menu-rosario", () => navegarDesdeMenu("rosario"));
    registrarEvento("menu-favoritas", () => navegarDesdeMenu("favoritas"));

    ["novenas", "seguimiento", "comunidad", "aplicacion"].forEach(grupo => {
        registrarEvento("menu-toggle-" + grupo, () => alternarGrupoMenu(grupo));
    });

    registrarEvento(

        "menu-camino",

        () => navegarDesdeMenu("camino")

    );

    registrarEvento(

        "menu-configuracion",

        () => navegarDesdeMenu("configuracion")

    );

    registrarEvento(

        "menu-compartir",

        () => {

            compartirAplicacion()
                .then(
                    mostrarResultadoCompartir
                );

        }

    );

    registrarEvento(

        "menu-instalar",

        instalarAplicacion

    );

    registrarEvento(
        "install-app",

        instalarAplicacion
    );

    registrarEvento(
        "install-app-dismiss",

        posponerInvitacionInstalacion
    );

    registrarEvento(

        "menu-participa",

        () => navegarDesdeMenu("participa")

    );

    registrarEvento(

        "menu-acerca",

        () => navegarDesdeMenu("acerca")

    );
window.addEventListener(
        "online",
        () => mostrarEstadoConexion(true)
    );

    window.addEventListener(
        "offline",
        () => mostrarEstadoConexion(false)
    );

}

/* ==========================================
   REGISTRAR EVENTO
========================================== */

function registrarEvento(

    id,

    callback

) {

    const elemento =

        document.getElementById(id);

    if (!elemento) {

        return;

    }

    elemento.addEventListener(

        "click",

        callback

    );

}

/* ==========================================
   MENÚ LATERAL
========================================== */

function alternarGrupoMenu(grupo) {
    const boton = document.getElementById("menu-toggle-" + grupo);
    const panel = document.getElementById("menu-panel-" + grupo);
    if (!boton || !panel) return;

    const abrir = boton.getAttribute("aria-expanded") !== "true";
    boton.setAttribute("aria-expanded", String(abrir));
    panel.hidden = !abrir;
    boton.classList.toggle("is-expanded", abrir);
}

function navegarDesdeMenu(ruta) {
    cerrarMenu();
    navegar(ruta);
}


let elementoConFocoAntesDelMenu = null;

function actualizarEstadoMenu(abierto) {
    const boton = document.getElementById("btn-menu");
    const menu = document.getElementById("side-menu");

    boton?.setAttribute("aria-expanded", String(abierto));

    if (menu) {
        menu.setAttribute("aria-hidden", String(!abierto));
        menu.inert = !abierto;
    }
}

function alternarMenu() {
    const menu =
        document.getElementById("side-menu");

    if (menu?.classList.contains("open")) {
        cerrarMenu();
    } else {
        abrirMenu();
    }
}

function restablecerAcordeonesMenu() {
    document.querySelectorAll("#side-menu .menu-accordion-trigger").forEach(boton => {
        boton.setAttribute("aria-expanded", "false");
        boton.classList.remove("is-expanded");
    });
    document.querySelectorAll("#side-menu .menu-accordion-panel").forEach(panel => {
        panel.hidden = true;
    });
}

function abrirMenu() {
    // Cada apertura comienza desde un estado predecible y contraído.
    restablecerAcordeonesMenu();
    elementoConFocoAntesDelMenu =
        document.activeElement;

    document
        .getElementById("side-menu")
        ?.classList.add("open");

    document.body.classList.add("menu-open");

    document
        .getElementById("menu-overlay")
        ?.classList.add("show");

    actualizarEstadoMenu(true);

    window.setTimeout(() => {
        document
            .getElementById("menu-inicio")
            ?.focus();
    }, 0);
}

function cerrarMenu() {
    document
        .getElementById("side-menu")
        ?.classList.remove("open");

    document.body.classList.remove("menu-open");

    document
        .getElementById("menu-overlay")
        ?.classList.remove("show");

    actualizarEstadoMenu(false);

    if (
        elementoConFocoAntesDelMenu &&
        document.contains(elementoConFocoAntesDelMenu)
    ) {
        elementoConFocoAntesDelMenu.focus();
    }

    elementoConFocoAntesDelMenu = null;
}

document.addEventListener("keydown", evento => {

    if (evento.key === "Escape") {
        cerrarMenu();
        cerrarModal();

        if (typeof cerrarPanelFiltrosCatalogo === "function") {
            cerrarPanelFiltrosCatalogo();
        }

        return;
    }

    if (evento.key !== "Tab") return;

    const modal = document.querySelector(".modal");

    if (modal) {
        if (typeof mantenerFocoModal === "function") {
            mantenerFocoModal(evento);
        }
        return;
    }

    const menu = document.getElementById("side-menu");

    if (menu?.classList.contains("open")) {
        mantenerFocoEnContenedor(
            evento,
            menu,
            "#side-menu button, #side-menu a, #side-menu input, #side-menu select, #side-menu textarea"
        );
        return;
    }

    const panelFiltros = document.getElementById("catalog-filter-sheet");

    if (panelFiltros) {
        mantenerFocoEnContenedor(
            evento,
            panelFiltros,
            'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href]'
        );
    }
});

function mantenerFocoEnContenedor(evento, contenedor, selector) {

    const elementos = Array.from(
        contenedor.querySelectorAll(selector)
    ).filter(elemento => !elemento.disabled && elemento.offsetParent !== null);

    if (!elementos.length) {
        evento.preventDefault();
        return;
    }

    const primero = elementos[0];
    const ultimo = elementos[elementos.length - 1];

    if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault();
        ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primero.focus();
    }
}
function mostrarConfirmacionAccion(mensaje) {
    const indicador = document.getElementById("action-feedback");
    if (!indicador || !mensaje) return;

    indicador.textContent = mensaje;
    indicador.classList.remove("online", "offline");
    indicador.hidden = false;
    indicador.classList.add("show");

    window.clearTimeout(mostrarConfirmacionAccion.temporizador);
    mostrarConfirmacionAccion.temporizador = window.setTimeout(() => {
        indicador.classList.remove("show");
        indicador.hidden = true;
    }, 2600);
}

function mostrarResultadoCompartir(resultado) {
    if (!resultado?.compartido) return;

    mostrarConfirmacionAccion(
        resultado.metodo === "portapapeles"
            ? "Enlace copiado al portapapeles."
            : "Contenido compartido."
    );
}

function mostrarEstadoConexion(online) {
    const indicador =
        document.getElementById("connection-status");

    if (!indicador) {
        return;
    }

    indicador.textContent = online
        ? "Con conexión"
        : "Sin conexión · contenido disponible";

    indicador.classList.toggle("online", online);
    indicador.classList.toggle("offline", !online);
    indicador.hidden = false;
    indicador.classList.add("show");

    window.clearTimeout(
        mostrarEstadoConexion.temporizador
    );

    if (online) {
        mostrarEstadoConexion.temporizador =
            window.setTimeout(() => {
                indicador.classList.remove("show");
            }, 2200);
    }
}

/* ==========================================
   NAVEGACIÓN PRINCIPAL
========================================== */

function mostrarInicio() {

    cerrarMenu();

    actualizarTituloPagina(

        "Inicio"

    );

    renderizar(

        renderInicio(

            state.catalogo,

            state.progreso

        )

    );

}

function mostrarCatalogoV2(
    seccion,
    pais = state.paisCatalogo || "ALL",
    grupo = state.grupoCatalogo || "ALL"
) {

    state.paisCatalogo = pais;
    state.grupoCatalogo = grupo;
    cerrarMenu();

    const titulos = {
        todos: "Todos",
        santos: "Santos",
        maria: "María",
        novenas: "Novenas",
        devociones: "Devociones",
        beatos: "Beatos"
    };

    actualizarTituloPagina(
        titulos[seccion] || "Explorar"
    );

    renderizar(
        renderCatalogoV2(seccion)
    );
}

function mostrarTodos() {
    mostrarCatalogoV2("todos");
}

function mostrarSantos() {
    mostrarCatalogoV2("santos");
}

function mostrarBeatos() {
    mostrarCatalogoV2("beatos");
}

function mostrarMaria() {
    mostrarCatalogoV2("maria");
}

function mostrarNovenas() {
    mostrarCatalogoV2("novenas");
}

function mostrarDevociones() {
    mostrarCatalogoV2("devociones");
}

function mostrarRosario() {
    cerrarMenu();
    actualizarTituloPagina("Santo Rosario");
    renderRosario();
}

function mostrarBiblioteca() {

    cerrarMenu();

    actualizarTituloPagina(

        "Biblioteca"

    );

    renderizar(

        renderBiblioteca(

            state.catalogo

        )

    );

}

/* ==========================================
   ABRIR NOVENA
========================================== */

async function abrirNovena(id) {

    cerrarMenu();

    if (!id) {
        return;
    }

    /*
     * Conservamos el origen para que la portada de la novena
     * pueda devolver al usuario al contexto desde el que llegó.
     */
    const rutasOrigenNovena = [
        "inicio",
        "biblioteca",
        "todos",
        "santos",
        "beatos",
        "maria",
        "novenas",
        "devociones",
        "favoritas",
        "progreso",
        "camino"
    ];

    state.origenNovena =
        rutasOrigenNovena.includes(router.rutaActual)
            ? router.rutaActual
            : "biblioteca";

    /*
     * Respuesta visual inmediata:
     * el usuario recibe confirmación del toque mientras
     * se obtiene el contenido de la novena.
     */
    renderizar(
        renderLoader("Abriendo contenido...")
    );

    try {

        await cargarNovena(id);

        if (!state.novenaActual) {

            throw new Error(

                "No fue posible cargar la novena."

            );

        }

        router.ir(
            "portada",
            {
                novenaId: id
            }
        );

    }

    catch (error) {

        console.error(error);

        mostrarError(
            obtenerMensajeErrorNovena(error),
            obtenerTituloErrorNovena(error),
            "biblioteca",
            id
        );

    }

}

function volverDesdeNovena(nivel = "portada") {

    if (nivel === "origen") {
        navegar(state.origenNovena || "biblioteca");
        return;
    }

    if (!state.novenaActual) {
        navegar(state.origenNovena || "biblioteca");
        return;
    }

    mostrarPortadaNovena();

}

/* ==========================================
   PORTADA NOVENA
========================================== */

function mostrarPortadaNovena(
    actualizarURL = true
) {

    if (
        actualizarURL &&
        state.novenaActual?.id
    ) {

        router.establecerRuta(
            "portada",
            {
                novenaId:
                    state.novenaActual.id
            }
        );

    }

    actualizarTituloPagina(

        state.novenaActual.name

    );

    renderizar(

        renderPortadaNovena(

            state.novenaActual

        )

    );

}

/* ==========================================
   HISTORIA
========================================== */

function mostrarHistoria(
    actualizarURL = true
) {

    if (
        actualizarURL &&
        state.novenaActual?.id
    ) {

        router.establecerRuta(
            "historia",
            {
                novenaId:
                    state.novenaActual.id
            }
        );

    }

    actualizarTituloPagina(

        "Historia"

    );

    renderizar(

        renderHistoria(

            state.novenaActual

        )

    );

}

/* ==========================================
   INICIAR NOVENA
========================================== */

function iniciarNovena() {

    if (!state.novenaActual) {
        return;
    }

    const novenaId = state.novenaActual.id;
    const estado = obtenerEstadoProgresoNovena(novenaId);

    if (estado.completada) {
        reiniciarYComenzarNovena(novenaId);
        return;
    }

    const diaInicial = estado.iniciada
        ? estado.siguienteDia
        : obtenerDiaInicialPorCalendario(state.novenaActual) || 1;

    if (!iniciarProgresoNovena(novenaId, diaInicial)) {
        mostrarConfirmacionAccion("No se pudo guardar el progreso. Revisa el espacio disponible en el dispositivo.");
        return;
    }

    mostrarDia(diaInicial);
}

function marcarDiaActualComoRezado() {

    if (!state.novenaActual) {
        return;
    }

    const resultado = marcarDiaRezado(
        state.novenaActual.id,
        state.diaActual
    );

    if (!resultado.ok) {
        mostrarConfirmacionAccion("No se pudo guardar este día. Tu progreso anterior se ha conservado.");
        return;
    }

    if (resultado.completada) {
        /*
         * La finalización real ocurre al marcar el último día.
         * Registramos aquí la completación histórica para que
         * Mi Camino reconozca inmediatamente esta novena como
         * parte del recorrido del usuario.
         *
         * finalizarNovena() mantiene una segunda capa de seguridad
         * y evita duplicados si se invoca posteriormente.
         */
        if (typeof registrarCompletacion === "function") {
            const fechaFinalizacion =
                state.progreso?.[state.novenaActual.id]?.fechaFinalizacion;

            registrarCompletacion(
                state.novenaActual.id,
                fechaFinalizacion || new Date().toISOString()
            );
        }

        actualizarTituloPagina("Novena completada");
        renderizar(
            renderAgradecimiento(
                state.novenaActual,
                state.origenNovena || "biblioteca"
            )
        );
        return;
    }

    renderizar(
        renderDia(
            state.novenaActual,
            state.diaActual,
            { marcadoAhora: true }
        )
    );
}

function finalizarNovenaActual() {

    if (!state.novenaActual) {
        return;
    }

    if (!finalizarNovena(state.novenaActual.id)) {
        mostrarConfirmacionAccion(
            "No se pudo completar el guardado de la finalización. Comprueba el progreso e inténtalo de nuevo."
        );
        return;
    }

    state.diaActual =
        obtenerTotalDiasNovena();

    actualizarTituloPagina("Novena finalizada");

    renderizar(
        renderAgradecimiento(
            state.novenaActual,
            state.origenNovena || "biblioteca"
        )
    );
}

function reiniciarYComenzarNovena(id) {

    if (!id) {
        return;
    }

    if (!reiniciarNovena(id)) {
        mostrarConfirmacionAccion("No se pudo reiniciar la novena. Tu progreso anterior se ha conservado.");
        return;
    }

    abrirNovena(id).then(() => {

        if (!state.novenaActual) {
            return;
        }

        state.diaActual = 1;
        mostrarDia(1);

    });
}

function solicitarPausaNovena(id) {
    if (!id) return;

    const novena = buscarNovenaPorId(state.catalogo, id);
    const estado = obtenerEstadoProgresoNovena(id);

    if (!novena || !estado.iniciada || estado.completada || estado.pausada) {
        return;
    }

    const contenido = `
        <p>¿Deseas pausar la novena de <strong>${escaparHTML(novena.name)}</strong>?</p>
        <p>Tu avance y los días que ya rezaste quedarán guardados. Podrás reanudarla cuando quieras desde la sección «En pausa» de Inicio.</p>
        <div class="button-group modal-action-group">
            <button class="btn btn-primary" type="button"
                data-action="confirm-pause-novena" data-id="${escaparHTML(id)}">
                Sí, pausar novena
            </button>
        </div>
    `;

    mostrarModal("Pausar novena", contenido, "Seguir rezando");
}

function confirmarPausaNovena(id) {
    if (!id) return;

    const pausada = pausarNovena(id);

    if (pausada) {
        cerrarModal();
        mostrarInicio();
    } else {
        mostrarConfirmacionAccion("No se pudo guardar la pausa. Inténtalo de nuevo.");
    }
}

function solicitarAbandonoNovena(id) {
    if (!id) {
        return;
    }

    const novena = buscarNovenaPorId(state.catalogo, id);

    if (!novena) {
        return;
    }

    const contenido = `
        <p>
            ¿Quieres dejar de rezar esta novena?
        </p>

        <p>
            Se quitarán todos los días que hayas marcado como rezados
            y dejará de aparecer entre tus novenas en curso.
            Podrás volver a iniciarla más adelante.
        </p>

        <div class="button-group modal-action-group">
            <button
                class="btn btn-primary"
                type="button"
                data-action="confirm-abandon-novena"
                data-id="${escaparHTML(id)}">
                Sí, dejar de rezar
            </button>
        </div>
    `;

    mostrarModal(
        "Dejar de rezar",
        contenido,
        "Cancelar"
    );
}

function confirmarAbandonoNovena(id) {
    if (!id) {
        return;
    }

    const abandonada = abandonarNovena(id);

    if (!abandonada) {
        cerrarModal();
        return;
    }

    cerrarModal();

    state.diaActual = 1;

    if (state.novenaActual?.id === id) {
        state.novenaActual = null;
    }

    if (router.rutaActual === "biblioteca") {
        mostrarBiblioteca();
    } else {
        navegar("inicio");
    }
}

/* ==========================================
   FAVORITAS
========================================== */

function mostrarFavoritas() {

    cerrarMenu();

    actualizarTituloPagina(

        "Favoritas"

    );

    renderizar(

        renderFavoritas(

            state.catalogo,

            state.favoritos

        )

    );

}

/* ==========================================
   PROGRESO
========================================== */

function mostrarCamino() {

    cerrarMenu();
    actualizarTituloPagina("Inspiración");

    renderizar(
        renderCamino(
            state.catalogo,
            state.progreso,
            state.favoritos,
            state.patronoAnual
        )
    );

}

/* ==========================================
   CONFIGURACIÓN
========================================== */

function mostrarConfiguracion() {

    cerrarMenu();

    actualizarTituloPagina(

        "Configuración"

    );

    renderizar(

        renderConfiguracion()

    );

}

/* ==========================================
   ACERCA DE
========================================== */

function mostrarParticipa() {

    cerrarMenu();

    actualizarTituloPagina(

        "Participa"

    );

    renderizar(

        renderParticipa()

    );

}

function mostrarAcerca() {

    cerrarMenu();

    actualizarTituloPagina(

        "Acerca de"

    );

    renderizar(

        renderAcerca()

    );

    actualizarPanelEstadoPWA();

}

/* ==========================================
   AMIGO DEL CIELO DEL AÑO
========================================== */

function obtenerSantosDisponiblesParaSorteo() {
    return (state.catalogosV2?.santos || [])
        .filter(item => item?.status === "published" && item?.id);
}

function sortearAmigoDelCieloAnual() {
    const anio = new Date().getFullYear();
    const existente = obtenerPatronoAnual(anio);

    if (existente) {
        mostrarCamino();
        return;
    }

    const candidatos = obtenerSantosDisponiblesParaSorteo();

    if (!candidatos.length) {
        mostrarError(
            "No hay santos disponibles para realizar el sorteo en este momento.",
            "No fue posible realizar el sorteo",
            "camino"
        );
        return;
    }

    const santo = candidatos[Math.floor(Math.random() * candidatos.length)];

    if (!registrarPatronoAnual(anio, santo)) {
        mostrarError(
            "No pudimos guardar tu amigo del cielo. Inténtalo nuevamente.",
            "No fue posible guardar la elección",
            "camino"
        );
        return;
    }

    mostrarCamino();
}


function obtenerIdVirtudExplorable(virtud) {
    const texto = typeof normalizarBibliotecaTexto === "function"
        ? normalizarBibliotecaTexto(virtud)
        : String(virtud || "").trim().toLowerCase();

    if (!texto || !Array.isArray(typeof BIBLIOTECA_VIRTUDES !== "undefined" ? BIBLIOTECA_VIRTUDES : [])) {
        return null;
    }

    const definicion = BIBLIOTECA_VIRTUDES.find(item => {
        const terminos = [
            item?.label,
            ...(Array.isArray(item?.keywords) ? item.keywords : [])
        ]
            .filter(Boolean)
            .map(valor =>
                typeof normalizarBibliotecaTexto === "function"
                    ? normalizarBibliotecaTexto(valor)
                    : String(valor).trim().toLowerCase()
            );

        return terminos.includes(texto);
    });

    return definicion?.id || null;
}

async function mostrarPerfilCamino(id) {
    const catalogos = [
        ...(state.catalogosV2?.santos || []),
        ...(state.catalogosV2?.beatos || []),
        ...(state.catalogosV2?.maria || []),
        ...(state.catalogosV2?.devociones || [])
    ];

    const item = catalogos.find(entry => entry?.id === id);
    const progreso = state.progreso?.[id];

    const historial = typeof obtenerHistorialCompletaciones === "function"
        ? obtenerHistorialCompletaciones(id)
        : [];

    if (!item || !progreso || historial.length === 0) {
        return;
    }

    const categoria = normalizarCategoriaNovena(item.category || "");
    const esPersona = categoria === "santos" || categoria === "beatos";
    const esMaria = categoria === "maria";

    let contenidoNovena = null;

    /*
     * Las virtudes viven en el contenido de la novena, no en el
     * catálogo maestro. Las cargamos solo al entrar en esta vista
     * para mantener una única fuente de verdad.
     */
    if (item.sourceFile) {
        try {
            contenidoNovena = await cargarJSONConRecuperacion(
                "./" + item.sourceFile.replace(/^\.\//, "")
            );
        } catch (error) {
            console.warn("No fue posible cargar las virtudes de Mi Camino:", error);
        }
    }

    const virtudes = Array.isArray(contenidoNovena?.virtues)
        ? contenidoNovena.virtues.filter(Boolean).slice(0, 5)
        : [];

    const frase = esPersona
        ? "Has caminado junto a " + item.name + "."
        : esMaria
            ? "Esta advocación mariana ya forma parte de tu camino."
            : "Esta devoción ya forma parte de tu camino.";

    const ultimaCompletacion = historial[historial.length - 1];
    const fechaUltima = ultimaCompletacion?.fechaFinalizacion || progreso.fechaFinalizacion;
    const fecha = fechaUltima
        ? new Date(fechaUltima).toLocaleDateString(
            "es-CO",
            { day: "numeric", month: "long", year: "numeric" }
        )
        : "";

    const vecesCompletada = historial.length;
    const enCurso = progreso.completada !== true &&
        typeof obtenerDiasRezado === "function" &&
        obtenerDiasRezado(id).length > 0;

    const imagen = item.image || "";
    const virtudesHTML = virtudes.length
        ? `
            <section class="camino-profile-virtues" aria-labelledby="camino-profile-virtues-title">
                <h3 id="camino-profile-virtues-title">Virtudes que acompañan este camino</h3>
                <p>Aspectos de la vida y espiritualidad que esta novena invita a contemplar.</p>
                <div class="camino-profile-virtue-list">
                    ${virtudes.map(virtud => {
                        const virtudId = obtenerIdVirtudExplorable(virtud);

                        return virtudId
                            ? `
                                <button
                                    class="camino-profile-virtue camino-profile-virtue-action"
                                    type="button"
                                    data-action="explore-camino-virtue"
                                    data-id="${escaparHTML(virtudId)}"
                                    aria-label="Explorar testimonios sobre ${escaparHTML(virtud)}">
                                    ${escaparHTML(virtud)}
                                </button>
                            `
                            : `
                                <span class="camino-profile-virtue">${escaparHTML(virtud)}</span>
                            `;
                    }).join("")}
                </div>
            </section>
        `
        : "";

    const contenido =
        (imagen
            ? '<div class="camino-profile-media"><img src="' +
              escaparHTML(imagen) +
              '" alt="" class="camino-profile-image"></div>'
            : "") +
        '<p class="camino-profile-kicker">Parte de tu camino</p>' +
        '<p class="camino-profile-message">' +
            escaparHTML(frase) +
        '</p>' +
        '<div class="camino-profile-meta">' +
            '<p><strong>' + vecesCompletada + (vecesCompletada === 1 ? ' novena completada' : ' novenas completadas') + '</strong></p>' +
            (fecha
                ? '<p>Última vez: ' + escaparHTML(fecha) + '</p>'
                : '') +
            (enCurso
                ? '<p class="camino-profile-current">Actualmente estás rezando esta novena.</p>'
                : '') +
        '</div>' +
        virtudesHTML +
        '<p class="modal-note">' +
            (esPersona
                ? 'Puedes volver a rezar su novena o continuar conociendo su historia.'
                : 'Puedes volver a rezar esta novena o conocer más sobre esta advocación o devoción.') +
        '</p>' +
        '<div class="camino-profile-actions">' +
            '<button class="btn btn-primary" type="button" data-action="restart-novena" data-id="' +
                escaparHTML(item.id) + '">Volver a rezar</button>' +
            '<button class="btn btn-outline" type="button" data-action="open-camino-history" data-id="' +
                escaparHTML(item.id) + '">Conocer su historia</button>' +
        '</div>';

    mostrarModal(
        escaparHTML(item.name),
        contenido
    );
}

async function abrirHistoriaDesdeCamino(id) {
    if (!id) {
        return;
    }

    /*
     * La ficha de Mi Camino vive en un modal, pero la historia
     * pertenece a la novena completa. Cargamos la misma fuente
     * de datos que utiliza la novena y después mostramos su historia.
     *
     * Esto mantiene un único flujo para Santos, Beatos, María y
     * Devociones, sin depender de una implementación específica
     * de cada categoría.
     */
    cerrarModal();

    state.origenNovena = "camino";
    renderizar(
        renderLoader("Abriendo historia...")
    );

    try {
        await cargarNovena(id);

        if (!state.novenaActual) {
            throw new Error("No fue posible cargar la novena.");
        }

        mostrarHistoria();
    } catch (error) {
        console.error(
            "No fue posible abrir la historia desde Mi Camino:",
            error
        );

        mostrarError(
            obtenerMensajeErrorNovena(error),
            obtenerTituloErrorNovena(error),
            "camino"
        );
    }
}

function mostrarPerfilAmigoDelCielo(id) {
    const santo = (state.catalogosV2?.santos || [])
        .find(item => item?.id === id);

    if (!santo) return;

    const contenido =
        (santo.image
            ? '<img src="' + escaparHTML(santo.image) + '" alt="' + escaparHTML(santo.name) + '" class="patron-modal-image">'
            : '') +
        '<p><strong>' + escaparHTML(santo.title || "Santo") + '</strong></p>' +
        (santo.description ? '<p>' + escaparHTML(santo.description) + '</p>' : '') +
        (santo.feast?.text ? '<p><strong>Celebración:</strong> ' + escaparHTML(santo.feast.text) + '</p>' : '') +
        (santo.sourceFile ? '<button class="btn btn-primary" type="button" data-action="open-novena" data-id="' + escaparHTML(santo.id) + '">Conocer su contenido</button>' : '');

    mostrarModal(escaparHTML(santo.name), contenido);
}

/* ==========================================
   DÍAS DE LA NOVENA
========================================== */

function mostrarDia(
    numeroDia,
    actualizarURL = true
) {

    state.diaActual = numeroDia;

    const dia =

        obtenerDia(numeroDia);

    if (!dia) {

        mostrarError(
            "El día solicitado no está disponible en esta novena.",
            "Día no disponible",
            "portada"
        );

        return;

    }

    actualizarTituloPagina(

        `Día ${numeroDia}`

    );

    renderizar(

        renderDia(

            state.novenaActual,

            numeroDia

        )

    );

    // El cambio de día comienza en el encabezado de lectura. El foco se
    // mueve sin desplazarlo y el scroll vuelve al inicio de forma predecible.
    window.requestAnimationFrame(() => {
        // Asigna scrollTop directamente para evitar que scroll-behavior:smooth
        // convierta el reinicio en una animación que compita con el cambio de vista.
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        document.getElementById("novena-day-title")?.focus({ preventScroll: true });
    });

    if (
        actualizarURL &&
        state.novenaActual?.id
    ) {

        router.establecerRuta(
            "dia",
            {
                novenaId:
                    state.novenaActual.id,
                dia: numeroDia
            }
        );

    }

}

/* ==========================================
   NAVEGACIÓN ENTRE DÍAS
========================================== */

function siguienteDia() {

    const siguiente =
        state.diaActual + 1;

    if (
        siguiente <= obtenerTotalDiasNovena() &&
        obtenerDia(siguiente)
    ) {
        mostrarDia(siguiente);
    }

}

function anteriorDia() {

    const anterior =
        state.diaActual - 1;

    if (anterior >= 1) {
        mostrarDia(anterior);
    }

}
/* ==========================================
   RENDERIZADO
========================================== */

function renderizar(html) {

    const view = obtenerView();

    view.innerHTML = html;

    if (typeof window.inicializarReveladoScroll === "function") {
        window.inicializarReveladoScroll(view);
    }

    window.requestAnimationFrame(() => {
        // El foco del contenedor no debe desplazar la lectura ni la página.
        view.focus({ preventScroll: true });
    });

}

/* ==========================================
   OBTENER CONTENEDOR PRINCIPAL
========================================== */

function obtenerView() {

    const view =

        document.getElementById(

            "view"

        );

    if (!view) {

        throw new Error(

            "No existe el contenedor #view."

        );

    }

    return view;

}

/* ==========================================
   MENSAJES DE ERROR
========================================== */

function mostrarError(
    mensaje,
    titulo = "Error",
    accion = null,
    novenaIdReintento = null
) {

    const tituloSeguro =
        escaparHTML(titulo);

    const mensajeSeguro =
        escaparHTML(mensaje);

    const botones = [];

    if (accion === "reload") {
        botones.push(
            '<button class="btn btn-primary" type="button" data-action="retry-app">Reintentar</button>'
        );
    }

    if (accion === "biblioteca") {
        botones.push(
            '<button class="btn btn-primary" type="button" data-action="go-library">Ir a la biblioteca</button>'
        );
    }

    if (novenaIdReintento) {
        botones.push(
            '<button class="btn btn-primary" type="button" data-action="retry-novena" data-id="' +
            escaparHTML(novenaIdReintento) +
            '">Reintentar carga</button>'
        );
    }

    if (accion === "portada") {
        botones.push(
            '<button class="btn btn-primary" type="button" data-action="go-novena">Volver a la novena</button>'
        );
    }

    if (accion === "camino") {
        botones.push(
            '<button class="btn btn-primary" type="button" data-action="go-camino">Volver a Inspiración</button>'
        );
    }

    const acciones =
        botones.length
            ? '<div class="empty-state-actions">' +
              botones.join("") +
              '</div>'
            : "";

    renderizar(
        '<section class="empty-state error-state" role="alert" aria-live="assertive">' +
        '<div class="empty-state-icon" aria-hidden="true">!</div>' +
        '<h2>' + tituloSeguro + '</h2>' +
        '<p>' + mensajeSeguro + '</p>' +
        acciones +
        '</section>'
    );
}

function obtenerTituloErrorInicio(error) {
    switch (error?.code) {
        case "CATALOG_NOT_FOUND":
            return "Catálogo no disponible";
        case "CATALOG_INVALID":
        case "CATALOG_INVALID_JSON":
            return "Catálogo no válido";
        case "CATALOG_NETWORK":
            return "Sin conexión";
        default:
            return "No fue posible iniciar la aplicación";
    }
}

function obtenerMensajeErrorInicio(error) {
    switch (error?.code) {
        case "CATALOG_NETWORK":
            return "No pudimos conectar con el catálogo de novenas. Comprueba tu conexión e inténtalo nuevamente.";
        case "CATALOG_NOT_FOUND":
            return "El catálogo de novenas no está disponible en este momento.";
        case "CATALOG_INVALID":
        case "CATALOG_INVALID_JSON":
            return "El catálogo no pudo interpretarse correctamente. Puedes intentar cargarlo nuevamente.";
        default:
            return "Ocurrió un problema al iniciar Amigos del Cielo. Puedes intentar nuevamente.";
    }
}

function obtenerTituloErrorNovena(error) {
    switch (error?.code) {
        case "NOVENA_NOT_FOUND":
            return "Novena no disponible";
        case "NOVENA_INVALID":
        case "NOVENA_INVALID_JSON":
        case "NOVENA_EMPTY":
            return "Contenido no válido";
        case "NOVENA_OFFLINE":
            return "Sin conexión";
        default:
            return "No fue posible cargar la novena";
    }
}

function obtenerMensajeErrorNovena(error) {
    switch (error?.code) {
        case "NOVENA_NOT_FOUND":
            return "No encontramos el contenido de esta novena. Puede que el enlace sea incorrecto o que el contenido ya no esté disponible.";
        case "NOVENA_INVALID":
        case "NOVENA_INVALID_JSON":
            return "El contenido de esta novena no pudo interpretarse correctamente.";
        case "NOVENA_EMPTY":
            return "Esta novena no contiene días disponibles para comenzar.";
        case "NOVENA_OFFLINE":
            return "Estás sin conexión y el contenido de esta novena no está disponible en el dispositivo.";
        default:
            return "Ocurrió un problema al cargar esta novena. Puedes volver a la biblioteca.";
    }
}

/* ==========================================
   TÍTULO DE LA PÁGINA
========================================== */

function actualizarTituloPagina(

    titulo

) {

    document.title =

        `${titulo} · ${APP.NAME}`;

}

/* ==========================================
   RECARGAR VISTA ACTUAL
========================================== */

function refrescarVista() {

    navegar(

        router.rutaActual,

        router.datos

    );

}

/* ==========================================
   UTILIDAD
========================================== */

function existeNovenaAbierta() {

    return (

        state.novenaActual !== null

    );

}

/* ==========================================
   UTILIDAD
========================================== */

function existeCatalogo() {

    return (

        Array.isArray(

            state.catalogo

        ) &&

        state.catalogo.length > 0

    );

}


/* COPIAS DE SEGURIDAD V1.7 */
let copiaSeguridadPendiente=null;
function descargarCopiaSeguridad(){const blob=new Blob([JSON.stringify(crearRespaldo(),null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`amigos-del-cielo-respaldo-${new Date().toISOString().slice(0,10)}.json`;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);}
async function procesarArchivoCopia(file){if(file.size>BACKUP_MAX_BYTES){mostrarModal("Copia demasiado grande","<p>El límite permitido es 5 MB.</p>");return;}try{const r=validarRespaldo(await file.text());if(!r.ok){mostrarModal("Copia no válida",`<p>${escaparHTML(r.error)}</p>`);return;}copiaSeguridadPendiente=r.respaldo;const d=r.respaldo.data,fecha=new Date(r.respaldo.createdAt).toLocaleString("es");mostrarModal("Restaurar copia de seguridad",`<p>Archivo validado correctamente.</p><ul><li>Fecha: ${escaparHTML(fecha)}</li><li>Versión: ${escaparHTML(r.respaldo.appVersion)}</li><li>Novenas: ${Object.keys(d.progress).length}</li><li>Favoritos: ${d.favorites.length}</li><li>Intenciones: ${Object.keys(d.intentions).length}</li><li>Patronos anuales: ${Object.keys(d.annualPatron).length}</li></ul><p><strong>Combinar</strong> conserva los datos actuales. <strong>Reemplazar</strong> sustituye los cinco apartados locales.</p><div class="button-group modal-action-group"><button class="btn btn-primary" type="button" data-action="backup-restore-merge">Combinar datos</button><button class="btn btn-outline" type="button" data-action="backup-restore-replace">Reemplazar datos</button></div>`,"Cancelar");}catch{copiaSeguridadPendiente=null;mostrarModal("Error al leer la copia","<p>No fue posible leer el archivo seleccionado.</p>");}}
function restaurarCopiaPendiente(modo){if(!copiaSeguridadPendiente)return;const datos=prepararRestauracionBackup(copiaSeguridadPendiente,modo);if(!guardarRestauracionBackup(datos)){mostrarModal("No se pudo restaurar","<p>No fue posible guardar los datos. Se intentó recuperar el almacenamiento anterior.</p>");return;}copiaSeguridadPendiente=null;cerrarModal();window.location.reload();}

/* ==========================================
   FIN APP
========================================== */

/* ==========================================
   INTERACCIONES PWA
========================================== */

document.addEventListener("click", manejarClicksPWA);
document.addEventListener("input", manejarInputsPWA);
document.addEventListener("change", manejarCambiosPWA);

function manejarClicksPWA(evento) {

    const accion = evento.target.closest("[data-action]");

    if (accion) {

        const tipo = accion.dataset.action;
        const id = accion.dataset.id;

        if (tipo === "backup-export") { descargarCopiaSeguridad(); return; }
        if (tipo === "backup-import-open") { document.getElementById("backup-file")?.click(); return; }
        if (tipo === "backup-restore-merge") { restaurarCopiaPendiente("combinar"); return; }
        if (tipo === "backup-restore-replace") { restaurarCopiaPendiente("reemplazar"); return; }

        if (tipo === "open-novena" && id) {
            cerrarModal();
            abrirNovena(id);
            return;
        }

        if (tipo === "explore-camino-virtue" && id) {
            seleccionarExploradorBiblioteca("virtud", id);
            cerrarModal();
            return;
        }

        if (tipo === "open-camino-history" && id) {
            abrirHistoriaDesdeCamino(id);
            return;
        }

        if (tipo === "open-camino-profile" && id) {
            mostrarPerfilCamino(id);
            return;
        }

        if (tipo === "open-profile" && id) {
            mostrarPerfilCatalogo(id);
            return;
        }

        if (tipo === "draw-patron") {
            sortearAmigoDelCieloAnual();
            return;
        }

        if (tipo === "open-patron-profile" && id) {
            mostrarPerfilAmigoDelCielo(id);
            return;
        }

        if (tipo === "continue-novena" && id) {
            continuarNovena(id);
            return;
        }

        if (tipo === "pause-novena" && id) {
            solicitarPausaNovena(id);
            return;
        }

        if (tipo === "confirm-pause-novena" && id) {
            confirmarPausaNovena(id);
            return;
        }

        if (tipo === "resume-novena" && id) {
            if (reanudarNovena(id)) {
                continuarNovena(id);
            } else {
                mostrarConfirmacionAccion("No se pudo guardar la reanudación. Inténtalo de nuevo.");
            }
            return;
        }

        if (tipo === "next-day") {
            siguienteDia();
            return;
        }

        if (tipo === "previous-day") {
            anteriorDia();
            return;
        }

        if (tipo === "favorite-novena" && id) {
            if (!alternarFavorita(id)) {
                mostrarConfirmacionAccion("No se pudo guardar el cambio de favoritos. Revisa el almacenamiento del dispositivo.");
                return;
            }
            mostrarPortadaNovena();
            mostrarConfirmacionAccion(
                esFavorita(id)
                    ? "Novena agregada a favoritas."
                    : "Novena retirada de favoritas."
            );
            return;
        }

        if (tipo === "share-novena") {

            compartirNovena(
                state.novenaActual
            ).then(
                mostrarResultadoCompartir
            );

            return;

        }

        if (tipo === "start-novena") {
            iniciarNovena();
            return;
        }

        if (tipo === "mark-day-prayed") {
            marcarDiaActualComoRezado();
            return;
        }

        if (tipo === "finish-novena") {
            finalizarNovenaActual();
            return;
        }

        if (tipo === "restart-novena" && id) {
            cerrarModal();
            reiniciarYComenzarNovena(id);
            return;
        }

        if (tipo === "abandon-novena" && id) {
            solicitarAbandonoNovena(id);
            return;
        }

        if (tipo === "confirm-abandon-novena" && id) {
            confirmarAbandonoNovena(id);
            return;
        }

        if (tipo === "toggle-extended-history") {

            alternarHistoriaExtendida(accion);

            return;
        }

        if (tipo === "text-size" && accion.dataset.size) {
            cambiarTamanoTexto(accion.dataset.size);
            return;
        }

        if (tipo === "theme" && accion.dataset.theme) {
            cambiarTema(accion.dataset.theme);
            return;
        }

        if (tipo === "close-modal") {

            cerrarModal();
            return;

        }

        if (tipo === "pwa-check-updates") {
            void comprobarActualizacionPWA({ manual: true });
            return;
        }

        if (tipo === "retry-app") {
            window.location.reload();
            return;
        }

        if (tipo === "retry-novena" && accion.dataset.id) {
            void abrirNovena(accion.dataset.id);
            return;
        }

        if (tipo === "retry-prayer-bank") {
            accion.disabled = true;
            void cargarOraciones({ reintentar: true })
                .then(() => mostrarDia(state.diaActual))
                .catch(error => {
                    console.warn("No fue posible recuperar el banco de oraciones:", error);
                    mostrarDia(state.diaActual);
                });
            return;
        }

        if (tipo === "go-library") {
            navegar("biblioteca");
            return;
        }
        if (tipo === "library-explorer-mode" && accion.dataset.mode) {
            abrirExploradorBiblioteca(accion.dataset.mode);
            return;
        }

        if (tipo === "library-explorer-select" && accion.dataset.mode && accion.dataset.id) {
            seleccionarExploradorBiblioteca(
                accion.dataset.mode,
                accion.dataset.id
            );
            return;
        }

        if (tipo === "library-explorer-retry" && accion.dataset.mode && accion.dataset.id) {
            seleccionarExploradorBiblioteca(
                accion.dataset.mode,
                accion.dataset.id,
                true
            );
            return;
        }

        if (tipo === "library-explorer-reset") {
            state.bibliotecaExplorador = {
                modo: null,
                seleccion: null,
                cargando: false,
                resultados: null,
                error: null
            };
            if (router.rutaActual === "biblioteca") {
                mostrarBiblioteca();
            } else if (router.rutaActual === "camino") {
                actualizarExploradorInspiracion();
            }
            return;
        }


        if (tipo === "go-camino") {
            navegar("camino");
            return;
        }

        if (tipo === "go-novena" && state.novenaActual) {
            mostrarPortadaNovena();
            return;
        }

        if (tipo === "back-novena") {
            volverDesdeNovena(accion.dataset.backLevel || "portada");
            return;
        }
    }

    const ruta = evento.target.closest("[data-route]");

    if (ruta) {
        navegar(ruta.dataset.route);
        return;
    }

    const filtroPais = evento.target.closest("[data-country-filter]");

    if (filtroPais) {
        const seccionActual = ["todos", "santos", "beatos", "maria", "novenas", "devociones"].includes(router.rutaActual)
            ? router.rutaActual
            : "todos";

        mostrarCatalogoV2(
            seccionActual,
            filtroPais.dataset.countryFilter || "ALL",
            state.grupoCatalogo || "ALL"
        );
        return;
    }

    const filtroGrupo = evento.target.closest("[data-group-filter]");

    if (filtroGrupo) {
        const seccionActual = ["santos", "beatos", "maria"].includes(router.rutaActual)
            ? router.rutaActual
            : "todos";

        mostrarCatalogoV2(
            seccionActual,
            state.paisCatalogo || "ALL",
            filtroGrupo.dataset.groupFilter || "ALL"
        );
        return;
    }

}

async function manejarFormularioCatalogo(evento) {
    if (evento.target.id !== "catalog-search-form") return;
    evento.preventDefault();
    state.busquedaCatalogo = document.getElementById("catalog-search-input")?.value || "";
    if (typeof cargarIndiceBusquedaCatalogo === "function") {
        try {
            await cargarIndiceBusquedaCatalogo();
        } catch (error) {
            console.warn("Índice ampliado no disponible; se usa el catálogo básico.", error);
        }
    }
    mostrarCatalogoV2(
        router.rutaActual,
        state.paisCatalogo || "ALL",
        state.grupoCatalogo || "ALL"
    );
}

function manejarFormularioParticipa(evento) {

    if (evento.target.id !== "participa-form") {
        return;
    }

    evento.preventDefault();

    const tipo = document.getElementById("participa-tipo")?.value?.trim();
    const nombre = document.getElementById("participa-nombre")?.value?.trim();
    const correo = document.getElementById("participa-correo")?.value?.trim();
    const mensaje = document.getElementById("participa-mensaje")?.value?.trim();

    if (!tipo || !mensaje) {
        mostrarAvisoParticipa("Selecciona un tipo de sugerencia y escribe tu mensaje.");
        return;
    }

    if (correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
        mostrarAvisoParticipa("Revisa el correo electrónico ingresado.");
        return;
    }

    const asunto = encodeURIComponent(
        `Amigos del Cielo — ${tipo}`
    );

    const cuerpo = encodeURIComponent(
        [
            "Sugerencia recibida desde Amigos del Cielo.",
            "",
            `Tipo: ${tipo}`,
            `Nombre: ${nombre || "No indicado"}`,
            `Correo: ${correo || "No indicado"}`,
            "",
            "Mensaje:",
            mensaje
        ].join("\n")
    );

    window.location.href =
        `mailto:${APP_CONFIG.correoContacto}?subject=${asunto}&body=${cuerpo}`;

}

function mostrarAvisoParticipa(mensaje) {

    const aviso = document.getElementById("participa-aviso");

    if (!aviso) {
        return;
    }

    aviso.textContent = mensaje;
    aviso.hidden = false;

}

document.addEventListener("submit", manejarFormularioParticipa);
document.addEventListener("submit", manejarFormularioCatalogo);

function manejarCambiosPWA(evento) {

    if (evento.target.id === "backup-file" && evento.target.files?.[0]) {
        procesarArchivoCopia(evento.target.files[0]);
        evento.target.value = "";
        return;
    }

    const tipo = evento.target?.dataset?.action;
    if (tipo === "region") {
        cambiarRegion(evento.target.value);
        return;
    }
}

function actualizarExploradorInspiracion() {
    if (router.rutaActual !== "camino") return;

    const modoActivo = state.bibliotecaExplorador?.modo || null;

    // Mantener sincronizado el estado accesible de ambos controles sin
    // reconstruir la sección ni perder el foco del botón pulsado.
    document.querySelectorAll('[data-action="library-explorer-mode"]').forEach(boton => {
        const activo = boton.dataset.mode === modoActivo;
        boton.setAttribute("aria-pressed", String(activo));
        boton.classList.toggle("is-active", activo);
    });

    const contenedor = document.getElementById("inspiracion-explorer-content");
    if (!contenedor) return;

    contenedor.innerHTML = modoActivo
        ? renderExploradorBiblioteca()
        : "";
}

function abrirExploradorBiblioteca(modo) {
    if (!["intencion", "virtud"].includes(modo)) {
        return;
    }

    // La misma opción funciona como interruptor: abrir y volver a pulsar cierra.
    // En Inspiración se actualiza solo el explorador para evitar reconstruir la página.
    if (state.bibliotecaExplorador?.modo === modo) {
        state.bibliotecaExplorador = null;
    } else {
        state.bibliotecaExplorador = {
            modo,
            seleccion: null,
            cargando: false,
            resultados: null,
            error: null
        };
    }

    if (router.rutaActual === "biblioteca") {
        mostrarBiblioteca();
    } else if (router.rutaActual === "camino") {
        actualizarExploradorInspiracion();
    }
}

async function seleccionarExploradorBiblioteca(modo, id, forzarBusqueda = false) {
    if (!["intencion", "virtud"].includes(modo) || !id) {
        return;
    }

    const definicion = obtenerDefinicionBiblioteca(modo, id);
    if (!definicion) return;

    const esInspiracion = router.rutaActual === "camino";

    // Volver a pulsar la opción abierta la contrae sin reconstruir Inspiración.
    if (
        state.bibliotecaExplorador?.modo === modo &&
        state.bibliotecaExplorador?.seleccion === id &&
        !forzarBusqueda
    ) {
        state.bibliotecaExplorador = {
            modo, seleccion: null, cargando: false,
            resultados: null, error: null
        };
        if (esInspiracion) actualizarExploradorInspiracion();
        else if (router.rutaActual === "biblioteca") mostrarBiblioteca();
        return;
    }

    state.bibliotecaExplorador = {
        modo,
        seleccion: id,
        cargando: true,
        resultados: null,
        error: null
    };

    if (esInspiracion) actualizarExploradorInspiracion();
    else if (router.rutaActual === "biblioteca") mostrarBiblioteca();

    try {
        const resultado = await obtenerResultadosBiblioteca(modo, id);

        // Una respuesta antigua nunca debe sustituir la selección más reciente.
        if (
            state.bibliotecaExplorador?.modo !== modo ||
            state.bibliotecaExplorador?.seleccion !== id
        ) return;

        state.bibliotecaExplorador = {
            modo,
            seleccion: id,
            cargando: false,
            resultados: resultado.resultados,
            error: null
        };
    } catch (error) {
        console.error("Error cargando relaciones de Biblioteca:", error);

        if (
            state.bibliotecaExplorador?.modo !== modo ||
            state.bibliotecaExplorador?.seleccion !== id
        ) return;

        state.bibliotecaExplorador = {
            modo,
            seleccion: id,
            cargando: false,
            resultados: [],
            error: "No pudimos completar la búsqueda en este momento. Inténtalo nuevamente."
        };
    }

    if (router.rutaActual === "biblioteca") {
        mostrarBiblioteca();
    } else if (router.rutaActual === "camino") {
        actualizarExploradorInspiracion();
    }
}

function manejarInputsPWA(evento) {

    if (evento.target.id === "catalog-search-input") {
        state.busquedaCatalogo = evento.target.value || "";
        return;
    }

    if (evento.target.id === "home-search") {

        state.busqueda = evento.target.value;

        mostrarResultadosBusquedaPWA(
            evento.target.value
        );

        return;
    }

    if (evento.target.id === "library-search") {

        state.busqueda = evento.target.value;

        actualizarBibliotecaPWA();
    }
}

function tieneNovenaDisponibleBusqueda(item) {
    if (!item?.id) {
        return false;
    }

    return Number(item?.novena?.days) > 0 ||
        (Array.isArray(item?.days) && item.days.length > 0) ||
        (Array.isArray(state.catalogo) &&
            state.catalogo.some(novena => novena?.id === item.id));
}

function obtenerCategoriaBusqueda(item) {
    return {
        santos: "Santo",
        beatos: "Beato o Beata",
        maria: "Advocación mariana",
        devociones: "Devoción"
    }[String(item?.category || "").toLowerCase()] || "Contenido espiritual";
}

function mostrarResultadosBusquedaPWA(texto) {

    const contenedor =
        document.getElementById(
            "home-search-results"
        );

    if (!contenedor) {
        return;
    }

    const termino = texto.trim();

    if (!termino) {
        contenedor.hidden = true;
        contenedor.innerHTML = "";

        return;
    }

    const resultados =
        buscarNovenas(
            state.catalogo,
            termino
        ).slice(0, 5);

    contenedor.innerHTML =
        resultados.length
            ? resultados.map(novena => `
                <button
                    class="search-result"
                    type="button"
                    data-action="${tieneNovenaDisponibleBusqueda(novena) ? "open-novena" : "open-profile"}"
                    data-id="${escaparHTML(novena.id)}">

                    ${novena.image
                        ? `
                            <img
                                src="${escaparHTML(novena.image)}"
                                alt=""
                                class="search-result-image"
                                loading="lazy">
                        `
                        : `
                            <span
                                class="search-result-image search-result-image-placeholder"
                                aria-hidden="true">✦</span>
                        `}

                    <span class="search-result-text">

                        <strong class="search-result-name">
                            ${escaparHTML(novena.name)}
                        </strong>

                        <span class="search-result-subtitle">
                            ${escaparHTML(novena.title || obtenerCategoriaBusqueda(novena))}
                        </span>

                        ${obtenerEtiquetasIntervencion(novena, termino)
                            ? `
                                <span class="search-result-meta">
                                    Para: ${escaparHTML(
                                        obtenerEtiquetasIntervencion(
                                            novena,
                                            termino
                                        )
                                    )}
                                </span>
                            `
                            : ""}

                    </span>

                </button>
            `).join("")
            : `
                <div class="search-result">
                    <span class="search-result-text">
                        <strong class="search-result-name">
                            No encontramos coincidencias
                        </strong>
                        <span class="search-result-subtitle">
                            Prueba con otro nombre, santo, devoción o palabra clave.
                        </span>
                    </span>
                </div>
            `;

    contenedor.hidden = false;

}

function actualizarBibliotecaPWA() {
    const contenedor = document.getElementById("library-list");

    if (!contenedor) {
        return;
    }

    contenedor.innerHTML = renderResultadosBiblioteca(
        state.busqueda || ""
    );

}

function continuarNovena(id) {

    const novenaId =
        id || state.ultimaNovenaId;

    if (!novenaId) {
        mostrarInicio();
        return;
    }

    abrirNovena(novenaId)
        .then(() => {

            if (!state.novenaActual) {
                return;
            }

            const estado = obtenerEstadoProgresoNovena(novenaId);

            if (estado.completada) {
                reiniciarYComenzarNovena(novenaId);
                return;
            }

            const dia = estado.iniciada
                ? estado.siguienteDia
                : (obtenerDiaInicialPorCalendario(state.novenaActual) || 1);

            if (!iniciarProgresoNovena(novenaId, dia)) {
                mostrarConfirmacionAccion("No se pudo guardar el progreso. Revisa el espacio disponible en el dispositivo.");
                return;
            }

            mostrarDia(dia);
        });
}

/* ==========================================
   ACTUALIZACIONES SEGURAS DE LA PWA
========================================== */

let registroServiceWorkerActual = null;
let comprobacionActualizacionEnCurso = false;
let recargaPorActualizacionPendiente = false;
let controladorInicialEstablecido = Boolean(navigator.serviceWorker?.controller);
let cambioControladorPendientePWA = false;
let estadoActualizacionPWA = "La aplicación comprobará las actualizaciones automáticamente cuando haya conexión.";
let ultimaComprobacionActualizacionPWA = null;

const CLAVE_ULTIMA_COMPROBACION_PWA = "adc-pwa-last-update-check";
const INTERVALO_COMPROBACION_PWA = 15 * 60 * 1000;

function puedeAplicarActualizacionPWA() {
    const ruta = window.router?.rutaActual || "inicio";
    const rutasDeLecturaUOracion = new Set([
        "portada",
        "historia",
        "dia",
        "rosario"
    ]);

    if (rutasDeLecturaUOracion.has(ruta)) return false;

    if (
        document.body.classList.contains("menu-open") ||
        document.querySelector(".modal.show, .modal.is-open, [role='dialog']:not([hidden])")
    ) return false;

    const elementoActivo = document.activeElement;
    if (
        elementoActivo &&
        (
            elementoActivo.matches("input, textarea, select") ||
            elementoActivo.isContentEditable
        )
    ) return false;

    return true;
}

function recargarTrasCambioControladorSiEsSeguroPWA() {
    if (
        !cambioControladorPendientePWA ||
        !puedeAplicarActualizacionPWA() ||
        recargaPorActualizacionPendiente
    ) return false;

    recargaPorActualizacionPendiente = true;
    window.location.reload();
    return true;
}

function activarActualizacionPendientePWA() {
    const trabajadorEnEspera = registroServiceWorkerActual?.waiting;

    if (
        !trabajadorEnEspera ||
        !navigator.serviceWorker.controller ||
        !puedeAplicarActualizacionPWA() ||
        recargaPorActualizacionPendiente
    ) return false;

    recargaPorActualizacionPendiente = true;
    try {
        trabajadorEnEspera.postMessage({ type: "SKIP_WAITING" });
        return true;
    } catch (error) {
        // Si el trabajador deja de aceptar mensajes, no bloqueamos futuros
        // intentos de actualización: el siguiente ciclo podrá reintentarlo.
        recargaPorActualizacionPendiente = false;
        console.warn(
            "No fue posible solicitar la activación de la actualización PWA:",
            error
        );
        return false;
    }
}

function leerUltimaComprobacionPWA() {
    try {
        const valor = localStorage.getItem(CLAVE_ULTIMA_COMPROBACION_PWA);
        const timestamp = Number(valor);
        return Number.isFinite(timestamp) && timestamp > 0 ? timestamp : null;
    } catch {
        return null;
    }
}

function guardarUltimaComprobacionPWA(timestamp) {
    ultimaComprobacionActualizacionPWA = timestamp;
    try {
        localStorage.setItem(CLAVE_ULTIMA_COMPROBACION_PWA, String(timestamp));
    } catch {
        // El estado visual sigue funcionando aunque el navegador restrinja el almacenamiento.
    }
}

function formatearFechaEstadoPWA(timestamp) {
    if (!timestamp) return "Todavía no se ha comprobado";
    try {
        return new Intl.DateTimeFormat("es-CO", {
            dateStyle: "medium",
            timeStyle: "short"
        }).format(new Date(timestamp));
    } catch {
        return new Date(timestamp).toLocaleString("es-CO");
    }
}

function actualizarPanelEstadoPWA() {
    const conexion = document.getElementById("pwa-connection-status");
    const worker = document.getElementById("pwa-worker-status");
    const ultima = document.getElementById("pwa-last-check");
    const estado = document.getElementById("pwa-update-status");
    const boton = document.getElementById("pwa-check-updates");

    if (!conexion && !worker && !ultima && !estado && !boton) return;

    ultimaComprobacionActualizacionPWA =
        ultimaComprobacionActualizacionPWA || leerUltimaComprobacionPWA();

    if (conexion) {
        conexion.textContent = navigator.onLine ? "Con conexión" : "Sin conexión";
        conexion.dataset.state = navigator.onLine ? "online" : "offline";
    }

    if (worker) {
        const soportado = "serviceWorker" in navigator;
        worker.textContent = !soportado
            ? "No compatible con este navegador"
            : navigator.serviceWorker.controller
                ? "Activo y controlando la aplicación"
                : "En inicialización";
    }

    if (ultima) {
        ultima.textContent = formatearFechaEstadoPWA(ultimaComprobacionActualizacionPWA);
    }

    if (estado) estado.textContent = estadoActualizacionPWA;
    if (boton) {
        boton.disabled = comprobacionActualizacionEnCurso || !("serviceWorker" in navigator);
        boton.textContent = comprobacionActualizacionEnCurso
            ? "Comprobando…"
            : "Comprobar actualizaciones";
    }
}

async function comprobarActualizacionPWA({ manual = false } = {}) {
    if (comprobacionActualizacionEnCurso) return;

    if (!("serviceWorker" in navigator) || !registroServiceWorkerActual) {
        if (manual) {
            estadoActualizacionPWA = "El servicio de actualizaciones todavía no está disponible en este navegador.";
            actualizarPanelEstadoPWA();
        }
        return;
    }

    if (!navigator.onLine) {
        if (manual) {
            estadoActualizacionPWA = "No hay conexión. Conéctate a Internet para buscar actualizaciones.";
            actualizarPanelEstadoPWA();
        }
        return;
    }

    comprobacionActualizacionEnCurso = true;
    if (manual) {
        estadoActualizacionPWA = "Buscando una versión nueva…";
        actualizarPanelEstadoPWA();
    }

    try {
        await registroServiceWorkerActual.update();
        guardarUltimaComprobacionPWA(Date.now());

        const hayVersionEnPreparacion =
            Boolean(registroServiceWorkerActual.waiting) ||
            Boolean(registroServiceWorkerActual.installing);

        if (registroServiceWorkerActual.waiting) {
            estadoActualizacionPWA = "Hay una actualización lista. Se aplicará cuando sea seguro.";
            activarActualizacionPendientePWA();
        } else if (registroServiceWorkerActual.installing) {
            estadoActualizacionPWA = "Se encontró una versión nueva. Se está descargando y preparando.";
        } else {
            estadoActualizacionPWA = "Estás utilizando la versión más reciente.";
        }

        if (!hayVersionEnPreparacion && !registroServiceWorkerActual.waiting) {
            // No se detectó una versión distinta durante esta comprobación.
            estadoActualizacionPWA = "Estás utilizando la versión más reciente.";
        }
    } catch (error) {
        estadoActualizacionPWA = "No fue posible comprobar actualizaciones. Se volverá a intentar más tarde.";
        console.warn(
            "No fue posible comprobar una actualización del Service Worker:",
            error
        );
    } finally {
        comprobacionActualizacionEnCurso = false;
        actualizarPanelEstadoPWA();
    }
}

function observarNuevaVersionPWA(registro) {
    registro.addEventListener("updatefound", () => {
        const nuevoTrabajador = registro.installing;
        if (!nuevoTrabajador) return;

        nuevoTrabajador.addEventListener("statechange", () => {
            if (nuevoTrabajador.state === "installed") {
                estadoActualizacionPWA = "La nueva versión está lista y se aplicará en un momento seguro.";
                actualizarPanelEstadoPWA();
                activarActualizacionPendientePWA();
                return;
            }

            // Si la activación falla y el navegador descarta el trabajador,
            // liberamos el bloqueo para que una versión posterior pueda intentarlo.
            if (
                nuevoTrabajador.state === "redundant" &&
                recargaPorActualizacionPendiente
            ) {
                recargaPorActualizacionPendiente = false;
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    ultimaComprobacionActualizacionPWA = leerUltimaComprobacionPWA();
    actualizarPanelEstadoPWA();

    window.addEventListener("online", () => {
        actualizarPanelEstadoPWA();
        comprobarActualizacionPWA();
    });
    window.addEventListener("offline", () => {
        estadoActualizacionPWA = "Sin conexión. Las funciones y los datos guardados siguen disponibles según la caché del dispositivo.";
        actualizarPanelEstadoPWA();
    });

    if (!("serviceWorker" in navigator)) {
        estadoActualizacionPWA = "Este navegador no permite actualizaciones PWA automáticas.";
        actualizarPanelEstadoPWA();
        return;
    }

    // Escuchar siempre: una página que empezó sin controlador también
    // debe detectar cuando una actualización solicitada toma el control.
    // La primera activación no recarga porque la bandera sigue en false.
    navigator.serviceWorker.addEventListener("controllerchange", () => {
        actualizarPanelEstadoPWA();
        // La activación solicitada por esta pestaña ya marcó la recarga como segura.
        if (recargaPorActualizacionPendiente) {
            window.location.reload();
            return;
        }

        // La primera toma de control no requiere recarga: la página ya cargó
        // con el App Shell compatible con ese primer Service Worker.
        if (!controladorInicialEstablecido) {
            controladorInicialEstablecido = true;
            return;
        }

        // Otra pestaña puede activar el trabajador mientras esta sigue leyendo.
        // Conservamos el cambio y recargamos solo cuando esta pestaña esté segura.
        cambioControladorPendientePWA = true;
        recargarTrasCambioControladorSiEsSeguroPWA();
    });

    navigator.serviceWorker
        .register("./service-worker.js", { updateViaCache: "none" })
        .then(registro => {
            registroServiceWorkerActual = registro;
            observarNuevaVersionPWA(registro);
            actualizarPanelEstadoPWA();

            // Una versión anterior en espera se activa solo en un momento seguro.
            activarActualizacionPendientePWA();
            comprobarActualizacionPWA();

            document.addEventListener("visibilitychange", () => {
                if (document.visibilityState === "visible") {
                    comprobarActualizacionPWA();
                    activarActualizacionPendientePWA();
                }
            });

            window.addEventListener("pageshow", () => {
                comprobarActualizacionPWA();
                activarActualizacionPendientePWA();
            });

            // Reintenta aplicar cambios cuando termina cualquier estado que
            // bloqueaba la actualización: navegación, cierre de modal o pérdida
            // de foco de un campo editable.
            const procesarActualizacionPendientePWA = () => {
                if (!puedeAplicarActualizacionPWA()) return;
                recargarTrasCambioControladorSiEsSeguroPWA();
                activarActualizacionPendientePWA();
            };

            document.addEventListener("focusout", procesarActualizacionPendientePWA);

            // Observar el documento completo: los modales y menús pueden vivir
            // fuera de #view y su cierre no siempre provoca una navegación.
            if ("MutationObserver" in window) {
                const observadorDeEstadosPWA = new MutationObserver(() => {
                    procesarActualizacionPendientePWA();
                });
                observadorDeEstadosPWA.observe(document.body, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                    attributeFilter: ["class", "hidden", "aria-hidden"]
                });
            }

            // Comprobación complementaria mientras la aplicación permanece abierta.
            window.setInterval(() => {
                if (document.visibilityState === "visible") {
                    comprobarActualizacionPWA();
                    procesarActualizacionPendientePWA();
                }
            }, INTERVALO_COMPROBACION_PWA);
        })
        .catch(error => console.error("Service Worker:", error));
});


/* ==========================================
   PERSISTENCIA DEL ALMACENAMIENTO
========================================== */

async function solicitarPersistenciaStorage() {

    if (
        !navigator.storage ||
        !navigator.storage.persist
    ) {
        return false;
    }

    try {
        return await navigator.storage.persist();
    } catch (error) {
        console.warn(
            "No fue posible solicitar almacenamiento persistente:",
            error
        );

        return false;
    }
}


window.addEventListener("message", evento => {

    if (
        evento.data?.type !== "open-novena" ||
        !evento.data?.novenaId
    ) {
        return;
    }

    if (
        buscarNovenaPorId(
            state.catalogo,
            evento.data.novenaId
        )
    ) {
        abrirNovena(
            evento.data.novenaId
        );
    }
});


/* ==========================================
   APARIENCIA Y TAMAÑO DEL TEXTO
========================================== */

function obtenerEscalaTexto(tamano) {
    const escalas = {
        pequeno: "0.94",
        normal: "1.04",
        grande: "1.12"
    };

    return escalas[tamano] || escalas.normal;
}

function aplicarPreferenciasVisuales() {
    const tamano =
        state.configuracion?.tamanoTexto || "normal";

    document.documentElement.style.setProperty(
        "--text-scale",
        obtenerEscalaTexto(tamano)
    );

    document.documentElement.dataset.textSize = tamano;

    aplicarTema();
}

function obtenerTemaEfectivo() {
    const tema =
        state.configuracion?.tema || "claro";

    if (tema === "automatico") {
        return window.matchMedia?.("(prefers-color-scheme: dark)").matches
            ? "oscuro"
            : "claro";
    }

    return tema === "oscuro" ? "oscuro" : "claro";
}

function aplicarTema() {
    const oscuro = obtenerTemaEfectivo() === "oscuro";

    document.body.classList.toggle("dark", oscuro);
    document.documentElement.dataset.theme =
        oscuro ? "oscuro" : "claro";
    document.documentElement.style.colorScheme =
        oscuro ? "dark" : "light";

    // La clase solo evita el destello inicial; nunca debe imponerse
    // sobre un cambio de tema realizado después de iniciar la aplicación.
    document.documentElement.classList.remove("dark-preload");

    const metaThemeColor =
        document.querySelector('meta[name="theme-color"]');

    if (metaThemeColor) {
        metaThemeColor.setAttribute(
            "content",
            oscuro ? "#111827" : "#2C4A6B"
        );
    }
}

function actualizarConfiguracionConPersistencia(cambios, aplicar) {
    const configuracionAnterior = state.configuracion;

    state.configuracion = {
        ...configuracionAnterior,
        ...cambios
    };

    if (!guardarConfiguracion()) {
        state.configuracion = configuracionAnterior;
        aplicar();
        mostrarConfirmacionAccion(
            "No se pudo guardar la configuración. Tu preferencia anterior se ha conservado."
        );
        return false;
    }

    aplicar();
    return true;
}

function cambiarTema(tema) {
    if (!["claro", "oscuro", "automatico"].includes(tema)) {
        return;
    }

    if (!actualizarConfiguracionConPersistencia({ tema }, aplicarTema)) {
        mostrarConfiguracion();
        return;
    }

    mostrarConfiguracion();
}

function cambiarTamanoTexto(tamano) {
    if (!["pequeno", "normal", "grande"].includes(tamano)) {
        return;
    }

    if (!actualizarConfiguracionConPersistencia({ tamanoTexto: tamano }, aplicarPreferenciasVisuales)) {
        mostrarConfiguracion();
        return;
    }

    mostrarConfiguracion();
}

function cambiarRegion(region) {
    const codigo = String(region || "").trim().toUpperCase();
    const pais = (state.catalogosV2?.paises || []).find(item => item.id === codigo);
    if (!pais) {
        mostrarConfiguracion();
        return;
    }

    if (!actualizarConfiguracionConPersistencia({ region: codigo }, () => {})) {
        mostrarConfiguracion();
        return;
    }

    mostrarConfiguracion();
    mostrarConfirmacionAccion(`País de referencia actualizado: ${pais.name}.`);
}

function escucharPreferenciaSistema() {
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");

    if (!media) {
        return;
    }

    const actualizar = () => {
        if (state.configuracion?.tema === "automatico") {
            aplicarTema();
        }
    };

    if (typeof media.addEventListener === "function") {
        media.addEventListener("change", actualizar);
    } else if (typeof media.addListener === "function") {
        media.addListener(actualizar);
    }
}


/* ==========================================
   HISTORIA EXTENDIDA
========================================== */

function alternarHistoriaExtendida(boton) {

    if (!boton) {
        return;
    }

    const contenidoId =
        boton.getAttribute("aria-controls");

    const contenido =
        contenidoId
            ? document.getElementById(contenidoId)
            : null;

    if (!contenido) {
        return;
    }

    const expandida =
        boton.getAttribute("aria-expanded") === "true";

    boton.setAttribute(
        "aria-expanded",
        String(!expandida)
    );

    contenido.hidden = expandida;

    boton.classList.toggle(
        "is-open",
        !expandida
    );

    const icono =
        boton.querySelector(".history-extended-icon");

    if (icono) {
        icono.textContent =
            expandida ? "▾" : "▴";
    }

}
