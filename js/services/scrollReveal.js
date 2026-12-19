/* ==========================================================
   AMIGOS DEL CIELO — REVELADO PROGRESIVO
   Animación escalonada al entrar en el área visible.
========================================================== */

(function () {
    "use strict";

    let observador = null;
    let interaccionesRegistradas = false;

    function revelarDesdeInteraccion(evento) {
        const objetivo = evento.target instanceof Element
            ? evento.target.closest('[data-reveal="stagger"]')
            : null;

        if (objetivo) revelar(objetivo, false);
    }

    function registrarInteracciones() {
        if (interaccionesRegistradas) return;
        interaccionesRegistradas = true;

        // La animación nunca debe bloquear una acción real ni el foco por teclado.
        document.addEventListener("pointerdown", revelarDesdeInteraccion, true);
        document.addEventListener("focusin", revelarDesdeInteraccion, true);
        document.addEventListener("click", revelarDesdeInteraccion, true);
    }

    function movimientoReducido() {
        return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;
    }

    function revelar(elemento, animar = true) {
        elemento.inert = false;
        elemento.classList.toggle("adc-reveal-interacted", !animar);
        elemento.classList.remove("adc-reveal-pending");
        elemento.classList.add("adc-reveal-visible");
        elemento.removeAttribute("data-reveal-index");
    }

    function crearObservador() {
        if (observador || !("IntersectionObserver" in window)) return observador;

        observador = new IntersectionObserver((entradas, instancia) => {
            entradas.forEach(entrada => {
                if (!entrada.isIntersecting) return;
                revelar(entrada.target);
                instancia.unobserve(entrada.target);
            });
        }, {
            root: null,
            rootMargin: "0px 0px -28px 0px",
            threshold: 0.08
        });

        return observador;
    }

    window.inicializarReveladoScroll = function (contenedor) {
        if (!contenedor) return;

        if (observador) {
            observador.disconnect();
            observador = null;
        }

        const elementos = contenedor.querySelectorAll('[data-reveal="stagger"]');
        if (!elementos.length) return;

        registrarInteracciones();

        if (movimientoReducido() || !("IntersectionObserver" in window)) {
            elementos.forEach(revelar);
            return;
        }

        const instancia = crearObservador();
        if (!instancia) {
            elementos.forEach(revelar);
            return;
        }

        elementos.forEach(elemento => {
            elemento.classList.remove("adc-reveal-visible", "adc-reveal-pending", "adc-reveal-interacted");
            const indice = Number(elemento.getAttribute("data-reveal-index")) || 0;
            // Repite una secuencia corta para que las listas largas no acumulen esperas.
            const retraso = (indice % 6) * 85;
            elemento.style.setProperty("--adc-reveal-delay", retraso + "ms");
            // No usar inert: una animación pendiente no debe retirar
            // controles del árbol interactivo ni bloquear clics/foco.
            elemento.inert = false;
            elemento.classList.add("adc-reveal-pending");
            instancia.observe(elemento);
        });
    };
}());
