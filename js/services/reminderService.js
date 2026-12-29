/* ==========================================
   RECORDATORIOS WEB — Amigos del Cielo
   Los avisos programados se ejecutan mientras
   la aplicación permanece abierta. Push API
   queda preparada para conectar un emisor VAPID.
========================================== */

(() => {
    "use strict";

    const CLAVE_ULTIMO_AVISO = "adc-reminder-last-fired";
    const INTERVALO_COMPROBACION = 15 * 1000;
    let temporizadorRecordatorios = null;

    function obtenerPreferenciasRecordatorio() {
        const preferencias = state.configuracion?.recordatorios || {};
        return {
            habilitados: preferencias.habilitados === true,
            hora: /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(preferencias.hora || "")
                ? preferencias.hora
                : "19:00"
        };
    }

    function guardarPreferenciasRecordatorio(cambios) {
        const anteriores = obtenerPreferenciasRecordatorio();
        const nuevas = { ...anteriores, ...cambios };
        if (typeof cambios.habilitados === "boolean") {
            nuevas.habilitados = cambios.habilitados;
        }
        if (typeof cambios.hora === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(cambios.hora)) {
            nuevas.hora = cambios.hora;
        }
        state.configuracion = {
            ...state.configuracion,
            recordatorios: nuevas
        };
        if (!guardarConfiguracion()) {
            state.configuracion = {
                ...state.configuracion,
                recordatorios: anteriores
            };
            mostrarConfirmacionAccion?.("No se pudo guardar la configuración del recordatorio.");
            return false;
        }
        actualizarInterfazRecordatorios();
        comprobarRecordatorioProgramado();
        return true;
    }

    function obtenerPermisoNotificaciones() {
        return "Notification" in window ? Notification.permission : "unsupported";
    }

    function obtenerNovenasActivas() {
        if (typeof obtenerNovenasEnCurso !== "function") return [];
        try {
            return obtenerNovenasEnCurso(state.catalogo || []).filter(item => item?.id);
        } catch (error) {
            console.warn("No fue posible consultar las novenas en curso:", error);
            return [];
        }
    }

    function obtenerNombreNovena(item) {
        return item?.nombre || item?.name || item?.title || item?.id || "tu novena";
    }

    function obtenerFechaLocalClave(fecha) {
        const anio = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1).padStart(2, "0");
        const dia = String(fecha.getDate()).padStart(2, "0");
        return `${anio}-${mes}-${dia}`;
    }

    function actualizarInterfazRecordatorios() {
        const panel = document.querySelector(".reminder-settings");
        if (!panel) return;

        const permiso = obtenerPermisoNotificaciones();
        const preferencias = obtenerPreferenciasRecordatorio();
        const estado = document.getElementById("reminder-permission-status");
        const botonPermiso = document.getElementById("reminder-permission-button");
        const controlActivo = document.getElementById("reminder-enabled");
        const controlHora = document.getElementById("reminder-time");
        const siguiente = document.getElementById("reminder-next-status");
        const compatible = permiso !== "unsupported";
        const concedido = permiso === "granted";

        if (estado) {
            const mensajeEstado = permiso === "unsupported"
                ? "Este navegador no admite notificaciones web."
                : permiso === "denied"
                    ? "El permiso está bloqueado. Puedes cambiarlo desde los ajustes del navegador."
                    : concedido
                        ? "Permiso concedido en este dispositivo."
                        : "Todavía no has concedido permiso para recibir notificaciones.";
            if (estado.textContent !== mensajeEstado) estado.textContent = mensajeEstado;
        }

        if (botonPermiso) {
            botonPermiso.hidden = concedido || !compatible;
            botonPermiso.disabled = !compatible || permiso === "denied";
            const textoBoton = permiso === "denied"
                ? "Permiso bloqueado"
                : "Activar notificaciones";
            if (botonPermiso.textContent !== textoBoton) botonPermiso.textContent = textoBoton;
        }

        if (controlActivo) {
            controlActivo.checked = preferencias.habilitados;
            controlActivo.disabled = !concedido;
        }

        if (controlHora) {
            controlHora.value = preferencias.hora;
            controlHora.disabled = !concedido || !preferencias.habilitados;
        }

        if (siguiente) {
            const activas = obtenerNovenasActivas();
            const textoSiguiente = !concedido
                ? "Concede el permiso para configurar los avisos."
                : !preferencias.habilitados
                    ? "Los recordatorios están desactivados."
                    : activas.length
                        ? `Aviso previsto a las ${preferencias.hora} mientras la aplicación permanezca abierta.`
                        : "El aviso se enviará cuando tengas una novena en curso.";
            if (siguiente.textContent !== textoSiguiente) siguiente.textContent = textoSiguiente;
        }
    }

    async function solicitarPermisoNotificaciones() {
        if (!("Notification" in window)) {
            mostrarConfirmacionAccion?.("Este navegador no admite notificaciones web.");
            actualizarInterfazRecordatorios();
            return;
        }
        if (Notification.permission === "denied") {
            mostrarConfirmacionAccion?.("El permiso está bloqueado. Actívalo desde los ajustes del navegador.");
            actualizarInterfazRecordatorios();
            return;
        }
        try {
            const permiso = await Notification.requestPermission();
            if (permiso === "granted") {
                mostrarConfirmacionAccion?.("Permiso concedido. Ya puedes configurar tu recordatorio.");
            } else {
                mostrarConfirmacionAccion?.("No se concedió el permiso para notificaciones.");
            }
        } catch (error) {
            console.warn("No fue posible solicitar permiso para notificaciones:", error);
            mostrarConfirmacionAccion?.("No fue posible solicitar el permiso en este navegador.");
        }
        actualizarInterfazRecordatorios();
    }

    async function mostrarNotificacionRecordatorio(item, fecha) {
        const estado = typeof obtenerEstadoProgresoNovena === "function"
            ? obtenerEstadoProgresoNovena(item.id)
            : null;
        const dia = estado?.siguienteDia || 1;
        const total = estado?.totalDias || 9;
        const opciones = {
            body: `Es momento de continuar ${obtenerNombreNovena(item)}. Día ${dia} de ${total}.`,
            icon: "./assets/branding/isotipo-amigos-del-cielo.webp",
            badge: "./assets/branding/isotipo-amigos-del-cielo.webp",
            tag: `adc-recordatorio-${obtenerFechaLocalClave(fecha)}`,
            renotify: false,
            data: { url: "./" }
        };

        try {
            const registro = await navigator.serviceWorker?.getRegistration?.();
            if (registro?.showNotification) {
                await registro.showNotification("Tu momento de oración", opciones);
            } else {
                new Notification("Tu momento de oración", opciones);
            }
            return true;
        } catch (error) {
            console.warn("No fue posible mostrar el recordatorio:", error);
            return false;
        }
    }

    async function comprobarRecordatorioProgramado(fecha = new Date()) {
        const preferencias = obtenerPreferenciasRecordatorio();
        if (!preferencias.habilitados || obtenerPermisoNotificaciones() !== "granted") return false;

        const [horaProgramada, minutoProgramado] = preferencias.hora.split(":").map(Number);
        const minutosTranscurridos =
            (fecha.getHours() * 60 + fecha.getMinutes()) -
            (horaProgramada * 60 + minutoProgramado);
        // Una ventana de 60 minutos tolera la limitación de temporizadores
        // en segundo plano sin convertir el aviso en una notificación tardía.
        if (minutosTranscurridos < 0 || minutosTranscurridos > 60) return false;

        const fechaClave = obtenerFechaLocalClave(fecha);
        try {
            if (localStorage.getItem(CLAVE_ULTIMO_AVISO) === fechaClave) return false;
        } catch {
            return false;
        }

        const novenasActivas = obtenerNovenasActivas();
        if (!novenasActivas.length) return false;

        const mostrado = await mostrarNotificacionRecordatorio(novenasActivas[0], fecha);
        if (!mostrado) return false;

        try {
            localStorage.setItem(CLAVE_ULTIMO_AVISO, fechaClave);
        } catch {
            // Si el navegador bloquea el almacenamiento, el tag de la notificación
            // evita duplicados visuales en los navegadores compatibles.
        }
        actualizarInterfazRecordatorios();
        return true;
    }

    function iniciarComprobacionRecordatorios() {
        if (temporizadorRecordatorios !== null) {
            window.clearInterval(temporizadorRecordatorios);
        }
        temporizadorRecordatorios = window.setInterval(
            () => void comprobarRecordatorioProgramado(),
            INTERVALO_COMPROBACION
        );
        document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "visible") {
                void comprobarRecordatorioProgramado();
                actualizarInterfazRecordatorios();
            }
        });
        actualizarInterfazRecordatorios();
        void comprobarRecordatorioProgramado();
    }

    async function suscribirNotificacionesPush(clavePublicaVapid) {
        if (!clavePublicaVapid || !("serviceWorker" in navigator) || !("PushManager" in window)) {
            throw new Error("Push API no disponible o falta la clave pública VAPID.");
        }
        if (obtenerPermisoNotificaciones() !== "granted") {
            throw new Error("Se necesita permiso de notificaciones antes de suscribirse.");
        }
        const registro = await navigator.serviceWorker.ready;
        const existente = await registro.pushManager.getSubscription();
        if (existente) return existente;
        const claveBase64 = clavePublicaVapid.replace(/-/g, "+").replace(/_/g, "/");
        const claveConRelleno = claveBase64 + "=".repeat((4 - claveBase64.length % 4) % 4);
        const clave = Uint8Array.from(
            atob(claveConRelleno),
            caracter => caracter.charCodeAt(0)
        );
        return registro.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: clave
        });
    }

    document.addEventListener("click", evento => {
        const boton = evento.target.closest("[data-reminder-action]");
        if (!boton || boton.dataset.reminderAction !== "request-permission") return;
        void solicitarPermisoNotificaciones();
    });

    document.addEventListener("change", evento => {
        const control = evento.target.closest("[data-reminder-setting]");
        if (!control) return;
        if (control.dataset.reminderSetting === "enabled") {
            guardarPreferenciasRecordatorio({ habilitados: control.checked });
        } else if (control.dataset.reminderSetting === "time") {
            guardarPreferenciasRecordatorio({ hora: control.value });
        }
    });

    if ("MutationObserver" in window) {
        const observador = new MutationObserver(() => actualizarInterfazRecordatorios());
        const iniciarObservador = () => {
            const vista = document.getElementById("view");
            if (vista) observador.observe(vista, { childList: true, subtree: true });
            actualizarInterfazRecordatorios();
        };
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", iniciarObservador, { once: true });
        } else {
            iniciarObservador();
        }
    }

    window.addEventListener("load", iniciarComprobacionRecordatorios, { once: true });
    window.ADCRecordatorios = {
        obtenerPreferencias: obtenerPreferenciasRecordatorio,
        comprobar: comprobarRecordatorioProgramado,
        suscribirPush: suscribirNotificacionesPush,
        actualizarInterfaz: actualizarInterfazRecordatorios
    };
})();
