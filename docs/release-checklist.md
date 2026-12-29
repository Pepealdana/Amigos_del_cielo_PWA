# Lista de verificación para cambios y publicaciones

## Línea base vigente

La aplicación se documenta actualmente como versión **1.9.6**, con **121 novenas** y caché **amigos-del-cielo-v509**. Antes de modificar estos valores, confirmar los datos en `js/config/appConfig.js`, los catálogos y `service-worker.js`. La versión funcional y la versión de caché no son equivalentes.


## Condiciones específicas para declarar una versión compartible

- [ ] El inventario coincide con los cuatro catálogos maestros y contempla los contenidos especiales.
- [ ] El diagnóstico separa errores estructurales, repeticiones exactas y señales de longitud; no declara aprobado el contenido por una métrica automática.
- [x] Las 13 fichas con intervención editorial de jornadas y oraciones en la versión 1.9.6 tienen revisión humana completa de sus nueve jornadas y oraciones; los cambios de calendario en las demás fichas se validaron por metadatos y fuentes.
- [x] Las 40 referencias de fuentes de los eventos marianos de esta entrega están vinculadas a registros con URL directa; no quedan referencias huérfanas. Una fuente histórica marcada `needs-review` permanece en el registro central, sin vinculación a eventos activos.
- [ ] Las advertencias de identificadores, nombres y campos de celebración están reconciliadas o documentadas como alias/excepciones intencionales.
- [ ] Las vistas principales superan la comprobación de contraste WCAG AA en tema claro y oscuro.
- [ ] Se verifican actualización, persistencia y funcionamiento offline en una instalación existente.
- [ ] Se comprueba la URL publicada y se completa una prueba en dispositivo físico.
- [ ] Se revisan las licencias y la procedencia de textos, imágenes y recursos.
- [x] Se documentó la procedencia y las condiciones de uso de las 124 imágenes en `docs/asset-licensing-audit.csv` (124/124 con origen y condiciones registrados; no se identifica atribución obligatoria en el inventario). Esto no garantiza exclusividad ni descarta derechos de terceros aportados como entrada.

## Alcance de la auditoría editorial global

La revisión de las 13 fichas intervenidas en jornadas y oraciones durante la versión 1.9.6 está completada. Esto no equivale a una auditoría integral de las 121 novenas: el corte de `docs/registro-auditoria-novenas.csv` registra 13 revisiones humanas completas, 84 pendientes, 20 hallazgos automáticos por revisar, 1 revisión parcial, 2 excepciones de estructura protegida y 1 ficha nueva pendiente. La auditoría global continúa como trabajo editorial independiente y no se declara terminada con este lanzamiento técnico. Cualquier error grave conocido en contenido publicado sí debe corregirse antes de compartir la versión.

## Pendiente editorial de imágenes (seguimiento separado)

- [ ] Completar la revisión humana de fidelidad iconográfica de las 124 imágenes. El inventario de procedencia y condiciones de uso está documentado, pero las 124 filas siguen marcadas `pendiente-revision-iconografica`. No presentar esta revisión visual como terminada ni confundirla con el control de licencias. Este pendiente no sustituye ni altera los controles técnicos de publicación.

## Antes de abrir un Pull Request

- [ ] Confirmar que la rama parte del `main` actualizado.
- [ ] Revisar arquitectura, dependencias y efectos secundarios de los archivos afectados.
- [ ] Definir qué pruebas cubren el cambio y qué regresiones pueden aparecer.
- [ ] Ejecutar las pruebas locales disponibles y registrar con precisión sus resultados.
- [ ] Revisar accesibilidad, responsive y funcionamiento offline si el cambio afecta interfaz o PWA.
- [ ] Si cambian recursos cacheados, revisar y actualizar la versión del Service Worker según corresponda.
- [ ] Si cambian datos, validar JSON, identificadores, referencias, imágenes y estructuras de oración.
- [ ] Revisar el diff para detectar archivos accidentales, secretos, duplicación o cambios fuera de alcance.
- [ ] Actualizar documentación y CHANGELOG cuando el cambio altere comportamiento, arquitectura u operación.

## Validación del Pull Request

No fusionar hasta que:

- [ ] Los tres estados requeridos por el ruleset activo de `main` estén presentes y en estado `success`: `E2E — escritorio y Android emulado`, `Controles estáticos de seguridad` y `validate`.
- [ ] Todas las ejecuciones CI previstas para el último SHA hayan terminado correctamente; no haya checks pendientes, en cola, cancelados, fallidos o ausentes.
- [ ] El PR esté actualizado con la rama base.
- [ ] El diff y los archivos modificados hayan sido revisados.
- [ ] Los cambios de seguridad y permisos sean coherentes con mínimo privilegio.
- [ ] Se hayan resuelto conflictos y comentarios relevantes.

Un check ausente no equivale a éxito. Si un workflow no se ejecuta, investigar por qué antes de fusionar.

## Después de fusionar

- [ ] Confirmar que GitHub reporta el PR como merged y registrar el SHA de merge.
- [ ] Consultar los workflows disparados por el push a main.
- [ ] Esperar a que terminen y verificar que no haya fallos.
- [ ] Comprobar el despliegue de GitHub Pages cuando aplique.
- [ ] Revisar la PWA publicada en navegador y, cuando el cambio lo amerite, en Android.
- [ ] Verificar instalación, navegación, actualización y modo offline si se tocaron manifest, Service Worker o recursos cacheados.
- [ ] Si se detecta regresión, detener la siguiente etapa y corregir mediante un nuevo PR.

## Recuperación ante una publicación defectuosa

1. Identificar el commit o PR que introdujo la regresión.
2. Evaluar si procede revertir el commit mediante un PR de reversión o preparar una corrección hacia adelante.
3. No editar directamente main ni desactivar las protecciones.
4. Repetir los checks requeridos antes de fusionar la reversión o corrección.
5. Verificar el despliegue y el comportamiento de la PWA después de la recuperación.
6. Si el problema involucra caché, comprobar la estrategia y versión del Service Worker; no borrar o cambiar cachés indiscriminadamente sin entender el impacto.

## Criterio de cierre

Un cambio no se considera terminado solo porque el PR se haya fusionado. Se considera cerrado cuando la validación posterior al merge y el despliegue aplicable han finalizado correctamente y la documentación quedó actualizada.
