# Cierre de estabilización y publicación — Amigos del Cielo 1.9.6

**Fecha de planificación:** 29 de diciembre de 2026  
**Rama de trabajo:** `editorial/reina-de-la-paz-correction-1692`  
**Pull request de cierre:** [#239](https://github.com/Pepealdana/Amigos_del_cielo_PWA/pull/239)  
**Objetivo:** cerrar la etapa actual y publicar una PWA estable y compartible. Las mejoras funcionales futuras quedan fuera de este cierre.

## Línea base del producto

- Versión funcional declarada: **1.9.6**.
- Inventario declarado: **121 novenas**.
- Service Worker: **amigos-del-cielo-v509**.
- Plataforma de publicación: GitHub Pages.
- Arquitectura: PWA estática, sin backend propio para las funciones principales.
- Los datos personales de progreso y preferencias se mantienen localmente en el dispositivo.

La versión funcional y la versión de caché son identificadores distintos. No incrementar la versión de caché sin un cambio real en recursos precargados o estrategia de actualización.

## Diagnóstico técnico conocido

La ejecución E2E #52609214907, asociada a una versión anterior del merge ref del PR #239, registró **579 pruebas aprobadas y 2 fallidas**. Ambas correspondían a la misma prueba de migración de eventos de Andacollo y Las Lajas, ejecutada en Chromium de escritorio y Android emulado.

La diferencia era una expectativa antigua: esperaba que el evento central de Las Lajas fuese de tipo `liturgical` y tuviera rango `Solemnidad`. La ficha y la documentación actuales lo clasifican prudentemente como evento `pastoral` local, con rango nulo, porque la fuente disponible documenta una programación patronal y no acredita por sí sola un grado litúrgico técnico.

La prueba de `tests/pwa.spec.js` en la rama de trabajo ya expresa la expectativa correcta:
- dos eventos locales pastorales;
- fechas del 15 y 16 de septiembre;
- rangos nulos;
- solo el evento de vísperas programa la novena;
- se conserva la fecha heredada para compatibilidad.

**Importante:** el ajuste de la expectativa está presente en la rama consultada, pero debe confirmarse mediante una nueva ejecución E2E sobre el último commit del PR. La ejecución histórica fallida no debe confundirse con el resultado de la versión actual.

## Fechas y criterios de cierre

Las fechas son objetivos de trabajo, no autorizaciones para saltarse controles. Si una condición falla, la etapa se desplaza hasta corregirla.

| Fecha objetivo | Actividad | Criterio de salida |
|---|---|---|
| **29 dic 2026** | Diagnóstico del PR #239, revisión de la falla E2E y definición del alcance de cierre. | Causa de la expectativa obsoleta identificada; corrección comprobada en el archivo de pruebas de la rama. |
| **30 dic 2026** | Ejecutar CI completo sobre el último commit del PR; revisar cambios editoriales, calendario, Service Worker y diff completo. | Todos los checks requeridos terminan en `success`; no hay fallos, checks ausentes ni ejecuciones pendientes. |
| **31 dic 2026** | Fusionar PR #239 si cumple todos los criterios y verificar las ejecuciones posteriores sobre `main`. | GitHub confirma la fusión; los workflows de `main` terminan correctamente y no aparecen regresiones. |
| **2 ene 2027** | Verificar la publicación de GitHub Pages y realizar una comprobación funcional final en navegador móvil/Android. | URL publicada responde; instalación, navegación, lectura, progreso, calendario, recordatorios locales y modo offline se comportan como se espera. Registrar el resultado de la comprobación física. |

## Puertas obligatorias antes de fusionar

1. Confirmar que el PR sigue abierto y que su rama está actualizada respecto a `main`.
2. Revisar todos los archivos modificados que muestra GitHub y confirmar que pertenecen al alcance de la versión 1.9.6; no fijar un conteo manual que quede desactualizado al añadir documentación de cierre.
3. Ejecutar de nuevo la suite E2E completa en escritorio y Android emulado; no basta con que la prueba puntual pase.
4. Verificar los tres estados requeridos por el ruleset activo de `main`: `E2E — escritorio y Android emulado`, `Controles estáticos de seguridad` y `validate`. Los tres deben estar presentes y en estado `success`. Además, todas las ejecuciones CI previstas para el último SHA deben terminar correctamente.
5. Confirmar que no quedan comentarios de revisión relevantes sin resolver ni conflictos.
6. No desactivar reglas, no omitir checks y no fusionar con estados `pending`, `queued`, `cancelled` o `failure`.

## Alcance funcional de la versión compartible

Se considera dentro del cierre la estabilidad de las funciones ya incorporadas: catálogo y búsqueda, lectura de novenas, progreso y recuperación, favoritos, Rosario, calendario, preferencias, copias locales, instalación PWA, actualización de caché y funcionamiento offline.

Los recordatorios actuales son locales. No deben anunciarse como notificaciones push fiables cuando la aplicación está cerrada; esa capacidad requiere una infraestructura adicional y queda para una etapa futura.

## Asuntos documentados que no deben confundirse con fallos de funcionamiento

- Las 124 imágenes del proyecto tienen procedencia ChatGPT documentada y el inventario de licencias/condiciones está registrado en `docs/asset-licensing-audit.csv`. La procedencia generativa no garantiza exclusividad ni descarta derechos de terceros aportados como entrada.
- El estado `pendiente-revision-iconografica` del inventario identifica una revisión humana de fidelidad iconográfica aún no concluida. No se debe presentar esa revisión como terminada. Debe permanecer visible como tarea editorial posterior, separada de los checks técnicos de la PWA.
- La validación automatizada en Android emulado no sustituye la comprobación en un dispositivo físico.
- Las futuras mejoras (Push, TWA/Android, nuevos idiomas y nuevas funciones) quedan fuera de la versión 1.9.6 y deben gestionarse en PR independientes.

## Criterio final de cierre

La etapa se cierra únicamente cuando:
- PR #239 esté fusionado con todos los checks requeridos aprobados;
- los workflows posteriores a la fusión en `main` hayan terminado correctamente;
- GitHub Pages publique la versión esperada;
- la comprobación final de la PWA publicada quede registrada;
- el README, CHANGELOG y checklist reflejen el estado real.

No se declarará la versión estable solo por fusionar el PR. Si una condición no se cumple, se documentará el bloqueo, se corregirá y se repetirá la validación.
