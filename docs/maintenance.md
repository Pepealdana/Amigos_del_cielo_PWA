# Mantenimiento de Amigos del Cielo

## Línea base vigente

- Versión de aplicación: **1.9.6** (consultar `js/config/appConfig.js`).
- Novenas publicadas: **121**.
- Caché del Service Worker: **amigos-del-cielo-v509**.
- La versión funcional y la caché son identificadores independientes.
- La etapa de estabilización 1.9.6 se cierra mediante el PR #239; las mejoras posteriores deben entrar mediante una nueva rama y Pull Request.


## Propósito

Este documento conserva los acuerdos operativos necesarios para mantener el proyecto aunque haya periodos de inactividad o cambie el equipo de trabajo. El repositorio es la fuente de verdad: las decisiones importantes deben quedar reflejadas aquí y en los documentos técnicos correspondientes.

## Corte de auditoría — 29-12-2026

- **121 novenas:** 13 con revisión humana completada; 84 pendientes; 20 con hallazgos automáticos por revisar; 1 con corrección aplicada y revisión parcial; 2 excepciones de estructura protegida; 1 ficha nueva pendiente de revisión editorial.
- **124 imágenes:** procedencia y datos de licencia documentados; la revisión iconográfica humana sigue pendiente y no se declara aprobada.
- **PWA:** versión candidata 1.9.6, Service Worker v509. La validación automatizada y la comprobación física final en Android deben quedar registradas antes de anunciar el lanzamiento como verificado en dispositivo.

## Estado de auditoría de preparación para compartir

La revisión de los cinco bloques está en curso. El inventario de referencia es `docs/registro-auditoria-novenas.csv` y se genera a partir de los cuatro catálogos. La comprobación automática separa errores estructurales de señales editoriales: la longitud breve no se considera defecto por sí sola. No declarar la auditoría editorial cerrada hasta completar la verificación humana de contenido y fuentes. La publicación requiere además pruebas de accesibilidad, actualización/offline, licencias y dispositivo físico. El inventario de 124 imágenes está en `docs/asset-licensing-audit.csv` y no debe considerarse aprobado hasta verificar cada recurso.

## Principios que no se deben romper

1. La PWA es el producto principal y la fuente de verdad.
2. No duplicar lógica de negocio para una futura distribución Android mediante TWA.
3. Mantener la aplicación estática mientras cubra las necesidades; no introducir backend ni servicios externos sin una necesidad justificada.
4. Preferir dependencias pequeñas, mantenidas y con licencia compatible.
5. Mantener permisos mínimos en GitHub Actions y fijar las Actions a SHA completo.
6. No fusionar PR con pruebas requeridas fallidas, pendientes, ausentes o canceladas.
7. No desactivar controles para conseguir una fusión. Corregir la causa y volver a validar.

## Rutina de mantenimiento

| Frecuencia | Actividad | Mecanismo conocido |
| --- | --- | --- |
| Semanal | Revisar actualizaciones de npm y GitHub Actions | Dependabot |
| Semanal | Analizar JavaScript con CodeQL | Workflow programado |
| Semanal | Revisar vulnerabilidades npm y firmas del registro | Dependency Security |
| Semanal | Generar y validar SBOM CycloneDX | Software Bill of Materials |
| En cada PR a main | Ejecutar E2E, controles estáticos, CodeQL, Lighthouse, validaciones, auditoría npm, SBOM y lint de workflows | GitHub Actions |
| En cambios relevantes de main | Ejecutar los workflows configurados para push; algunos están limitados por rutas | GitHub Actions |
| Trimestral (recomendado) | Revisión manual de workflows, permisos, dependencias, documentación y reglas de rama | Responsable del repositorio |

La revisión trimestral es una recomendación operativa, no una tarea automatizada configurada.

## Cuando el proyecto ha estado inactivo

Antes de reanudar cambios:

1. Leer este documento, `docs/ci-cd-security.md`, `docs/release-checklist.md`, `SECURITY.md` y el README.
2. Consultar el estado real de `main`, PR abiertos y workflows recientes.
3. Revisar Dependabot y cambios pendientes de dependencias.
4. Confirmar que los checks requeridos siguen configurados y se ejecutan.
5. Ejecutar una PR pequeña de mantenimiento si hace falta comprobar el flujo completo.
6. Revisar el Service Worker y su versión de caché cuando cambien recursos que se precargan o almacenan.

No asumir que un control sigue activo solo porque aparece mencionado en documentación antigua: verificar su configuración y su última ejecución.

## Gestión de actualizaciones

- Evaluar cada PR de Dependabot por compatibilidad, cambios mayores y estado de mantenimiento de la dependencia.
- No fusionar actualizaciones mayores automáticamente sin revisar notas de versión y regresiones.
- Ejecutar la batería completa de checks requerida.
- Evitar añadir una dependencia si una API nativa o una solución ya presente resuelve el problema de forma mantenible.

## Datos y contenido

Los cambios en catálogos, novenas, biografías, imágenes y referencias deben respetar las convenciones de `docs/convenciones.md`, `docs/json.md` y `docs/guia-nueva-novena.md` según corresponda. Validar referencias, rutas de imágenes y estructuras de oración antes de publicar.

## Continuidad y decisiones

Toda decisión arquitectónica que afecte al futuro debe registrarse en documentación del repositorio y, cuando corresponda, en el historial de cambios. No depender de conversaciones o memoria personal como único registro de decisiones.
