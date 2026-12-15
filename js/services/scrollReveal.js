/* ==========================================================
   AMIGOS DEL CIELO — REVELADO PROGRESIVO AL DESPLAZARSE
   Observador compartido, activación única por elemento y
   compatibilidad con movimiento reducido.
========================================================== */

(function () {
    "use strict";

    let observador = null;

    function movimientoReducido() {
        return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;
    }

    function revelar(elemento) {
        elemento.inert = false;
        elemento.classList.remove("adc-reveal-pending");
        elemento.classList.add("adc-reveal-visible");
        elemento.removeAttribute("data-reveal-index");
    }

    function crearObservador() {
        if (observador || !("IntersectionObserver" in window)) {
            return observador;
        }

        observador = new IntersectionObserver((entradas, instancia) => {
            entradas.forEach(entrada => {
                if (!entrada.isIntersecting) return;

                revelar(entrada.target);
                instancia.unobserve(entrada.target);
            });
        }, {
            root: null,
            rootMargin: "0px 0px -36px 0px",
            threshold: 0.12
        });

        return observador;
    }

    window.inicializarReveladoScroll = function (contenedor) {
        if (observador) {
            observador.disconnect();
            observador = null;
        }
        if (!contenedor) return;

        const elementos = contenedor.querySelectorAll('[data-reveal="stagger"]');
        if (!elementos.length) return;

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
            if (elemento.classList.contains("adc-reveal-visible") ||
                elemento.classList.contains("adc-reveal-pending")) {
                return;
            }

            const indice = Number(elemento.getAttribute("data-reveal-index")) || 0;
            const retraso = Math.min(indice, 4) * 70;
            elemento.style.setProperty("--adc-reveal-delay", retraso + "ms");
            elemento.inert = true;
            elemento.classList.add("adc-reveal-pending");
            instancia.observe(elemento);
        });
    };
}());
