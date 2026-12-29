# CI/CD y seguridad

## Línea base de la aplicación

La versión funcional vigente es **1.9.5**, con **121 novenas** y caché del Service Worker **amigos-del-cielo-v501**. Estos datos deben contrastarse con `js/config/appConfig.js`, los catálogos y `service-worker.js` cuando se actualice esta documentación. La etapa de estabilización incluyó validación de E2E, seguridad, CodeQL y Lighthouse; los resultados de cada ejecución deben consultarse directamente en GitHub Actions y no inferirse de este documento.


## Objetivo

Describir los controles automatizados que existen en el repositorio y los límites de lo que verifican. La configuración efectiva está en `.github/workflows/`; si este documento y un workflow difieren, inspeccionar el workflow y actualizar esta documentación.

## Workflows actuales

| Archivo | Función | Ejecución configurada |
| --- | --- | --- |
| `actionlint.yml` | Validar sintaxis y expresiones de GitHub Actions | PR a main, push a main cuando cambian workflows y ejecución manual |
| `codeql.yml` | Análisis CodeQL de JavaScript/TypeScript | PR, push de rutas seleccionadas y semanal |
| `dependency-security.yml` | `npm audit --audit-level=high` y `npm audit signatures` | PR, cambios de dependencias en main, semanal y manual |
| `e2e.yml` | Pruebas Playwright en escritorio y Android emulado | PR, cambios funcionales seleccionados en main y manual |
| `generate-splash-icon.yml` | Generación automatizada del PNG de splash y apertura de PR | Push a ramas configuradas y manual |
| `lighthouse.yml` | Auditoría de rendimiento, accesibilidad, buenas prácticas y SEO | PR, cambios de rutas seleccionadas en main y manual |
| `sbom.yml` | Generar y validar SBOM npm en formato CycloneDX; publicar artefacto | PR, cambios de dependencias en main, semanal y manual |
| `security.yml` | Controles estáticos del proyecto | PR, push a main y semanal |
| `validate-data.yml` | Validar datos e integridad de la aplicación; ejecutar check `build` | PR y push de rutas configuradas |

Los horarios de cron están definidos en UTC en cada workflow. Consultar los archivos para conocer la hora exacta vigente.

## Checks requeridos en main

El ruleset activo documentado para la rama predeterminada exige que la rama esté actualizada y que los siguientes nueve checks finalicen correctamente:

- `E2E — escritorio y Android emulado`
- `Controles estáticos de seguridad`
- `Analizar JavaScript`
- `Auditoría Lighthouse`
- `validate`
- `Audit and verify npm dependencies`
- `build`
- `Lint workflow definitions`
- `Generate and validate npm SBOM`

El ruleset también requiere Pull Request, bloquea eliminación y force push y no configura actores de bypass. No exige aprobación adicional. La configuración puede consultarse en GitHub: [Protección de main](https://github.com/Pepealdana/Amigos_del_cielo_PWA/rules/29993396).

Los nombres de checks son contratos con el ruleset. No renombrar jobs requeridos sin actualizar y validar primero la protección de rama.

## Permisos y endurecimiento

- Los workflows declaran permisos mínimos a nivel global cuando es posible.
- Los jobs que necesitan escritura deben declarar esos permisos localmente.
- Las acciones de terceros se fijan a SHA completo, con comentario de versión para facilitar revisión.
- Los pasos de checkout usan `persist-credentials: false` cuando no necesitan credenciales persistentes.
- Los workflows principales usan `concurrency` para cancelar ejecuciones obsoletas del mismo grupo.
- Los workflows de PR no dependen de filtros `paths`, evitando que un PR omita un check obligatorio por modificar archivos fuera de una lista. Los filtros de push se conservan cuando son apropiados.

## Qué verifican y qué no

- CodeQL busca patrones de vulnerabilidad en el código analizado; no demuestra ausencia total de vulnerabilidades.
- Los controles estáticos del proyecto buscan patrones de alto riesgo definidos en `scripts/security-check.js`; no sustituyen revisión manual.
- `npm audit` revisa vulnerabilidades conocidas reportadas para dependencias npm y usa el umbral configurado; no garantiza que el software esté libre de riesgos.
- `npm audit signatures` verifica firmas/procedencia del registro npm según el soporte disponible.
- El SBOM registra componentes npm detectados; no es por sí mismo una auditoría de seguridad.
- E2E valida flujos automatizados cubiertos por los tests; no reemplaza pruebas exploratorias en dispositivos reales.
- Lighthouse aporta mediciones automatizadas; sus resultados dependen del entorno y de las páginas auditadas.

## Controles externos no confirmados

No afirmar que Secret Scanning, Push Protection, alertas de Dependabot, alertas de Code Scanning u otras funciones de seguridad de cuenta están activas basándose únicamente en este documento. Su estado debe comprobarse directamente en la configuración de seguridad del repositorio. La integración automatizada utilizada en revisiones anteriores no tuvo permisos suficientes para consultar todos esos endpoints.

## Respuesta ante fallos

1. Identificar el workflow, job y paso fallido.
2. Leer logs completos y distinguir fallo de código, infraestructura, cuota o dependencia externa.
3. Reproducir localmente cuando sea posible, sin presentar una ejecución no realizada como evidencia.
4. Corregir en una rama y abrir PR.
5. Esperar los nueve checks requeridos y revisar el diff.
6. Fusionar solo con todos los checks requeridos en éxito.
7. Verificar también los workflows posteriores al merge en main.

Para vulnerabilidades, seguir el canal privado descrito en `SECURITY.md`; no publicar detalles explotables en una issue pública.
