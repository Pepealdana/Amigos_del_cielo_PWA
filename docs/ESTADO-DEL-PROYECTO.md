# Estado del proyecto — Amigos del Cielo

**Corte:** 29 de diciembre de 2026  
**Repositorio:** [Pepealdana/Amigos_del_cielo_PWA](https://github.com/Pepealdana/Amigos_del_cielo_PWA)

Este documento es la referencia de continuidad del proyecto. Debe actualizarse después de cada cierre importante y contrastarse con GitHub; no sustituye la validación de la rama principal ni el estado real de GitHub Actions.

## Línea base de la versión candidata

- **Versión funcional preparada:** 1.9.6.
- **Service Worker:** `amigos-del-cielo-v509`, con migración desde v508.
- **Formato:** PWA instalable, con funcionamiento offline mediante Service Worker y caché.
- **Novenas publicadas:** 121.
- **Imágenes:** 124 imágenes generadas con IA de ChatGPT; su procedencia y datos de licencia están documentados.
- **Alcance de esta entrega:** estabilización técnica, calendario mariano, datos editoriales, caché y pruebas. Las nuevas funcionalidades se difieren.

## Estado de Pull Requests

- **PR #238:** sincronización de referencias de caché v507 — fusionado.
- **PR #240:** recordatorios locales de oración — fusionado en `main` mediante `fc95293e4cd9088497c2d652d32a6a030464c328`.
- **PR #241:** documentación de procedencia de las 124 imágenes generadas con IA — fusionado.
- **PR #239:** correcciones editoriales y territoriales marianas, preparación de la versión 1.9.6 y caché v509 — candidato de cierre. No fusionar hasta que los tres checks obligatorios del ruleset activo de `main` —`E2E — escritorio y Android emulado`, `Controles estáticos de seguridad` y `validate`— pasen sobre el último SHA, y todas las demás ejecuciones CI previstas terminen correctamente.

En el último corte conocido, el único PR abierto era el #239. Confirmar siempre este dato en GitHub antes de continuar.

## Resultado de la auditoría mariana

- 35 registros marianos en el catálogo.
- 35 eventos de calendario concordantes entre catálogo y fichas.
- 39 referencias a fuentes en los eventos, correspondientes a 38 fuentes distintas (la fuente de Las Lajas se reutiliza en sus dos eventos).
- 58 fuentes en el registro central: 57 verificadas y una marcada `needs-review` por una discrepancia histórica, sin vinculación a eventos activos.
- Cero referencias de fuente huérfanas.
- Siete alias históricos de identificadores conservados y documentados.
- Se añadieron eventos territoriales para Santa María la Antigua, Reina de la Paz, Divina Providencia, Almudena, Nuestra Señora del Valle, Chiquinquirá de Maracaibo, Covadonga y Montserrat.
- Se retiró el campo heredado raíz `liturgicalRank` de los 24 archivos marianos que lo conservaban.
- El Quinche conserva un evento devocional sin rango técnico; Andacollo conserva la Solemnidad en su evento diocesano.
- Las 13 fichas intervenidas en el PR #239 tienen revisión humana de sus nueve jornadas y oraciones completada.

### Fechas territoriales incorporadas

| Advocación | Fecha | Rango y ámbito |
|---|---|---|
| Santa María la Antigua | 9 de septiembre | Solemnidad propia nacional de Panamá |
| Reina de la Paz | 21 de noviembre | Solemnidad propia de El Salvador |
| Divina Providencia | 19 de noviembre | Solemnidad propia de Puerto Rico |
| Almudena | 9 de noviembre | Solemnidad propia de la Archidiócesis de Madrid |
| Nuestra Señora del Valle | 8 de septiembre | Fiesta propia del Oriente venezolano / antigua Diócesis de Guayana |
| Chiquinquirá de Maracaibo | 18 de noviembre | Solemnidad propia de la Archidiócesis de Maracaibo |
| Covadonga | 8 de septiembre | Solemnidad propia en Asturias |
| Montserrat | 27 de abril | Solemnidad propia de las diócesis catalanas |

Estos rangos son particulares o diocesanos, no universales.

## Estado de la auditoría editorial global

El inventario completo contiene 121 novenas. El corte del CSV es:

| Estado | Cantidad |
|---|---:|
| Revisión humana completada | 13 |
| Pendientes de revisión | 84 |
| Hallazgos automáticos por revisar | 20 |
| Corrección aplicada, revisión parcial | 1 |
| Excepciones de estructura protegida | 2 |
| Ficha nueva pendiente de revisión editorial | 1 |

La revisión de 13/13 fichas intervenidas en el PR #239 no significa que las 121 novenas estén auditadas. La auditoría global queda como trabajo editorial posterior.

## Estado de imágenes

Las 124 imágenes tienen su procedencia IA y datos de licencia documentados en `docs/asset-licensing-audit.csv`. La revisión iconográfica humana individual sigue pendiente. No declarar que todas las imágenes tienen aprobación iconográfica.

## Condiciones para declarar la PWA estable y compartible

1. Los tres checks obligatorios del ruleset activo de `main` —`E2E — escritorio y Android emulado`, `Controles estáticos de seguridad` y `validate`— deben estar en `success` en el último SHA del PR. Además, todas las ejecuciones CI previstas deben terminar correctamente; no se aceptan estados pendientes, cancelados, fallidos o ausentes.
2. Fusionar el PR #239 mediante squash, después de verificar que la rama está actualizada con `main`.
3. Comprobar los workflows posteriores a la fusión en `main`.
4. Confirmar el despliegue de GitHub Pages y abrir la aplicación publicada.
5. Verificar instalación, navegación, novenas, calendario y modo offline.
6. Verificar que una instalación existente migra de caché v508 a v509 sin perder datos.
7. Registrar una prueba física final en Android antes de anunciar que la versión fue verificada en dispositivo.
8. Crear la etiqueta de versión `v1.9.6` y publicar notas de lanzamiento después de superar los controles anteriores.

La revisión iconográfica de 124 imágenes y la auditoría editorial de las 121 novenas son pendientes de contenido, diferenciados de la estabilización técnica de esta versión.

## Mejoras diferidas

No forman parte de la versión 1.9.6: Push fiable con servidor, integración Android/TWA, internacionalización, nuevas colecciones y nuevas funcionalidades de calendario. Deben planificarse como etapas posteriores, sin ampliar el alcance de esta entrega.

## Regla de continuidad

Al retomar el proyecto desde otro chat:

1. Leer este documento.
2. Consultar en GitHub la rama `main`, los PR abiertos, el último commit y los checks.
3. Confirmar si el PR #239 fue fusionado y si la versión 1.9.6 fue publicada.
4. Actualizar este documento con el nuevo estado verificado antes de iniciar otra etapa.

No asumir que un estado descrito aquí sigue vigente sin contrastarlo con GitHub.


## Seguimiento del cierre 1.9.6 — 29-12-2026

- El PR #239 quedó fusionado en `main` mediante el commit `3bfe64b7543d335b05751b306bdd5a9088700456`.
- La ejecución E2E posterior a la fusión detectó una lectura intermitente de estilos CSS antiguos en la vista Inspiración. El trace mostró que instalaciones con caché previa podían reutilizar CSS37 v13 y CSS39 v2 aunque las reglas corregidas ya estuvieran en el código.
- El PR #242 actualiza esas URLs a CSS37 v14 y CSS39 v3 en HTML y App Shell. La versión funcional permanece en 1.9.6 y el Service Worker en v509.
- No declarar el cierre estable hasta que el PR #242 pase todos los checks y se complete la comprobación física en Android prevista para el 02-01-2027.
