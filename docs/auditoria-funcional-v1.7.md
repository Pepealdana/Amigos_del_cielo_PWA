# Auditoría funcional y técnica — Amigos del Cielo

**Fecha de revisión:** 4 de diciembre de 2026  
**Rama revisada:** `main`  
**Commit base:** `16025b15e281ff9fefd4d83c13466896b7334fca`  
**Versión declarada en runtime:** `APP_CONFIG.version = 1.6.0`  
**Service Worker:** `amigos-del-cielo-v345`

## 1. Alcance y criterio

La revisión se realizó sobre el código fuente de `main`, los documentos técnicos, el manifiesto PWA, el Service Worker, los servicios de datos/progreso/almacenamiento, los renderizadores y las pruebas automatizadas disponibles.

Estados usados:

- **Implementado:** existe código funcional identificable.
- **Parcial:** existe una base, pero faltan casos de uso, interfaz, validación o pruebas.
- **Pendiente:** no se encontró implementación funcional en el repositorio revisado.
- **Riesgo:** comportamiento que requiere corrección o validación antes de ampliar la función.

Esta auditoría es una revisión estática del repositorio y de los resultados de CI disponibles. No equivale a una prueba física completa en Android/iOS ni a una revisión pastoral/editorial de cada texto.

## 2. Resumen ejecutivo

La aplicación tiene una arquitectura PWA modular y una base reutilizable. No se recomienda reescribirla ni incorporar un framework o backend para las funciones actuales.

Fortalezas verificadas:

- Separación entre estado, servicios, renderizado, datos y router.
- Catálogos V2 por categoría y carga de contenido detallado bajo demanda.
- Servicio central de progreso de novenas.
- Historial de completaciones y colecciones de «Mi Camino».
- Preferencias de tema, tamaño de texto y región.
- Búsqueda que contempla las categorías principales y el banco común de oraciones.
- Compartir mediante Web Share API con alternativa de portapapeles.
- Manifest, Service Worker, App Shell y recuperación offline.
- Validaciones de integridad, CodeQL, Lighthouse y Playwright en GitHub Actions.

Debilidades principales:

1. El flujo de progreso necesita pruebas de extremo a extremo más sólidas; la última ejecución E2E no pasó.
2. «Mi progreso» mezcla registros activos y completados en una sola lista; debe diferenciarse claramente del bloque «Continuar» de Inicio.
3. No se encontró exportación/importación de copias de seguridad.
4. No se encontró un sistema implementado de recordatorios de oración.
5. La búsqueda ya existe, pero no hay evidencia de filtros avanzados y una experiencia de resultados unificada completa en todas las vistas.
6. El modo de lectura dedicado, la posición de lectura y la preparación selectiva offline no están cerrados como una experiencia integral.
7. La documentación de estado y versiones está desactualizada y presenta contradicciones.

## 3. Hallazgos por área

### 3.1 Novenas y progreso

**Estado: Parcial — prioridad P0/P1**

Archivos revisados:
- `js/services/progressService.js`
- `js/services/storage.js`
- `js/render/home/inicio.js`
- `js/render/home/progreso.js`
- `js/render/home/camino.js`
- `js/app.js`

Ya existe:
- Distinción entre novena iniciada y completada.
- Registro de días realmente rezados; abrir un día no equivale a rezarlo.
- Cálculo del siguiente día pendiente con orden circular según `diaInicio`.
- Historial de completaciones.
- Funciones para iniciar, marcar, abandonar, reiniciar y consultar novenas activas/terminadas.
- Migración de registros antiguos.
- Inicio filtra las novenas completadas mediante `obtenerNovenasEnCurso()` después del último cambio.

Pendiente:
- Separar visualmente en «Mi progreso» las novenas activas del historial completado.
- Definir e implementar pausa/reanudación sin borrar los días rezados.
- Confirmar reinicio como nueva sesión conservando todas las completaciones anteriores.
- Probar simultaneidad de varias novenas, duplicación de marcas, datos antiguos, restauración y cambio de dispositivo.
- Unificar la fuente de verdad del estado y evitar cálculos basados en una cantidad fija de nueve días cuando los datos del contenido ya indiquen el total.
- Revisar el acceso por deep link y el inicio normal para que no produzcan semánticas distintas de progreso.

**Incidencia E2E observada:** el workflow `Pruebas E2E PWA` del commit actual terminó con fallo: 10 pruebas pasaron y 2 fallaron (Chromium escritorio y Android emulado). Ambas fallas corresponden a la prueba que abre directamente `?ruta=dia&novena=san-jose&dia=6`, marca el día como rezado y espera que el siguiente sea el 7. El resultado real fue «Siguiente: día 1 de 9». El caso no inicia explícitamente el progreso con el flujo normal de calendario; por tanto, antes de cambiar lógica debe determinarse si el defecto está en la ruta de deep link, en el escenario de prueba o en ambos. No se debe relajar la prueba sin resolver la semántica esperada.

### 3.2 Recordatorios

**Estado: Pendiente — prioridad P2**

No se encontró implementación de notificaciones locales, push ni exportación de recordatorios a calendario.

Diseño recomendado:
- Primera entrega sin backend: exportar eventos `.ics` para el calendario del teléfono.
- Recordatorios visibles dentro de la aplicación.
- Notificación del navegador solo cuando las capacidades y permisos lo permitan; no prometer ejecución puntual con la PWA cerrada.
- Push real requeriría un proveedor/servidor que gestione suscripciones y envío. Debe tratarse como decisión arquitectónica posterior, no como requisito de la primera entrega.

### 3.3 «Mi Camino»

**Estado: Parcial avanzado — prioridad P1**

Archivo principal: `js/render/home/camino.js`.

Ya existe:
- Amigo del cielo del año e historial anual.
- Círculo de amigos para santos/beatos con novenas completadas.
- Jardín de María.
- Colección de devociones.
- Resumen de novenas en curso y completadas.
- Favoritos y exploración de virtudes/intenciones en la experiencia de Mi Camino.

Pendiente:
- Hacer más clara la separación entre activas, completadas y favoritas.
- Presentar una actividad histórica legible por fecha.
- Mostrar fechas de inicio/finalización y número de veces completada.
- Mejorar estados vacíos y navegación desde cada colección.
- Validar que las colecciones se alimenten de la categoría correcta y no confundan abrir un perfil con completar una novena.

**Restricción de producto:** la matriz UX V1.5 define «Mi Camino» como acompañamiento, no como habit tracker. No introducir puntos, XP, rachas, niveles, insignias, rankings ni porcentajes globales de espiritualidad. Las métricas deben ser descriptivas y no competitivas.

### 3.4 Copias de seguridad

**Estado: Pendiente — prioridad P1**

El almacenamiento se realiza localmente mediante claves administradas en `js/services/storage.js`. No se encontró una función de exportación/importación.

Diseño recomendado:
- Exportar únicamente datos de usuario: progreso, favoritos, configuración, intenciones y patrono anual.
- Archivo JSON versionado, con fecha de creación y versión de esquema.
- Validar tipos, tamaños, IDs y rangos antes de restaurar.
- Vista previa del contenido y confirmación explícita.
- Ofrecer restauración combinada y reemplazo, explicando las diferencias.
- Mantener compatibilidad con claves antiguas y aplicar migraciones controladas.
- Nunca importar HTML ejecutable ni confiar en datos del archivo.
- No borrar ni sobrescribir datos hasta que toda la validación haya terminado.

### 3.5 Búsqueda y exploración

**Estado: Parcial — prioridad P2**

Archivo principal: `js/services/searchService.js`.

Ya existe:
- Normalización de texto y búsqueda insensible a mayúsculas/acentos.
- Búsqueda de santos, beatos, advocaciones, devociones y novenas.
- Búsqueda asíncrona en el banco común de oraciones.
- Resultados normalizados con tipo y acción.

Pendiente:
- Unificar resultados síncronos/asíncronos; la función síncrona no incluye el banco de oraciones.
- Añadir filtros por categoría y, si los metadatos lo permiten, país, festividad, virtud y patronazgo.
- Definir orden de relevancia estable.
- Mostrar estados de carga, error y sin resultados.
- Evitar duplicados entre perfiles y novenas asociadas.
- Añadir pruebas para acentos, nombres compuestos, términos parciales y oraciones.

### 3.6 Experiencia de oración y lectura

**Estado: Parcial — prioridad P1/P2**

Ya existe:
- Ajuste global de tamaño de texto.
- Tema claro, oscuro y automático.
- Navegación entre días.
- Acción explícita para marcar el día como rezado.
- Componentes compartidos de oración.
- Compartir/copiar contenido.

Pendiente:
- Modo de lectura sin distracciones.
- Ajuste de interlineado y ancho de lectura.
- Recordar posición de lectura por novena/día, sin marcar automáticamente el día como rezado.
- Mejorar navegación continua y accesibilidad de controles.
- Revisar contraste, foco, lectores de pantalla y objetivos táctiles.
- Evaluar lectura por voz/audio como función opcional, no como dependencia de la primera entrega.

### 3.7 Funcionamiento offline y PWA

**Estado: Implementado en base; parcial en experiencia — prioridad P1**

Archivos:
- `service-worker.js`
- `manifest.json`
- `js/app.js`
- `js/services/dataService.js`

Ya existe:
- App Shell precargado.
- Cache versionada.
- `skipWaiting()` y `clients.claim()`.
- Limpieza de cachés anteriores.
- Comprobación de actualización al iniciar mediante `registration.update()`.
- Recursos JSON con respuesta de caché y actualización de red en segundo plano.
- HTML/CSS/JS con estrategia network-first y fallback a caché.
- Imágenes y recursos binarios cache-first.
- Indicador de conexión y persistencia de almacenamiento solicitada.

Riesgos y pendientes:
- `cache.addAll(APP_SHELL)` hace que un recurso faltante o no disponible pueda impedir instalar el nuevo Service Worker; probar y documentar ese fallo.
- El App Shell contiene una lista extensa de JSON e imágenes; medir tamaño, tiempo de instalación y consumo de almacenamiento.
- La prueba offline actual cubre una ruta de novena, no todos los tipos de contenido ni los cambios de progreso offline.
- Añadir diagnóstico de recursos no disponibles y una descarga selectiva explícita.
- Probar actualización mientras una novena está abierta y evitar recargas inesperadas durante la lectura.
- Realizar prueba física en Android; emulación no sustituye dispositivo real.

### 3.8 Calidad y trazabilidad del contenido

**Estado: Parcial / requiere auditoría editorial independiente — prioridad P1/P2**

La estructura de datos separa metadatos de contenido y tiene campos de categorías, festividad, virtudes, patronazgos, términos de búsqueda y archivos fuente. La documentación establece que las citas deben distinguirse de la información histórica, la tradición y el contenido editorial.

No se verificó en esta auditoría la atribución individual de cada cita ni la exactitud histórica/teológica de todos los perfiles. Eso requiere una matriz editorial separada, con fuentes comprobables.

Preparación:
- Inventario de perfiles, oraciones, citas y fechas litúrgicas.
- Campo editorial de fuente/referencia y estado de verificación.
- Diferenciar cita textual, traducción, paráfrasis y atribución no confirmada.
- Revisión de categorías canónicas (santo/beato), advocaciones y devociones.
- No publicar automáticamente afirmaciones sin fuente por el mero hecho de superar la validación JSON.

### 3.9 Roadmap y control de versiones

**Estado: Requiere actualización documental — prioridad P1**

Se encontraron discrepancias:
- `js/config/appConfig.js` declara versión `1.6.0`.
- `service-worker.js` declara caché `amigos-del-cielo-v345`.
- `README.md` y `docs/roadmap.md` aún describen versión `1.5.0` y cache v336.
- `docs/arquitectura.md` conserva referencias a versión 1.4.1 y SW v269.

Consecuencia: los documentos ya no representan el estado real de `main`. La versión funcional y el identificador de caché son conceptos distintos y deben documentarse por separado.

### 3.10 Arquitectura, calidad y automatización

**Estado: Base implementada; cobertura incompleta — prioridad P0/P1**

Fortalezas:
- No requiere backend para las funciones actuales.
- Estructura modular sin framework.
- Validación de datos, sintaxis y referencias locales.
- CodeQL, Security Checks, Lighthouse CI y Playwright.
- Repositorio con `main` como rama de trabajo solicitada.

Hallazgos:
- La última ejecución E2E falla en dos entornos por el caso de continuidad descrito en 3.1.
- Las pruebas cubren navegación, deep link, catálogo, progreso y una ruta offline, pero no cubren aún importación/exportación, pausa, recordatorios, filtros de búsqueda ni lectura accesible.
- El script `validate-app.js` valida estructura y referencias, pero no reemplaza pruebas funcionales de las acciones ni auditoría WCAG.
- La documentación de arquitectura y roadmap no está sincronizada con la versión actual.
- Mantener la PWA como fuente única y evitar introducir backend o framework sin necesidad demostrada.

## 4. Estado de CI observado en el commit auditado

Commit: `16025b15e281ff9fefd4d83c13466896b7334fca`.

| Workflow | Resultado observado |
|---|---|
| Validar aplicación Amigos del Cielo | Correcto |
| Security Checks | Correcto |
| Generate PWA splash icon | Correcto |
| Lighthouse CI | Correcto |
| Code Scanning / CodeQL | Correcto |
| GitHub Pages build and deployment | Correcto |
| Pruebas E2E PWA | **Fallido: 10 pasaron, 2 fallaron** |

El despliegue de Pages terminó correctamente, pero eso no convierte en verde el conjunto de pruebas. El E2E debe corregirse antes de declarar cerrada la estabilización.

## 5. Decisiones de arquitectura recomendadas

1. Mantener HTML/CSS/JavaScript y GitHub Pages.
2. Mantener `main` como única rama activa de trabajo ordinario.
3. Mantener `localStorage` en esta etapa, con exportación/importación robusta.
4. No incorporar cuentas, backend ni sincronización remota todavía.
5. Separar claramente estado de novena, historial y preferencias.
6. Usar servicios para la lógica de dominio y renderizadores para la presentación.
7. Mantener URLs y deep links compatibles.
8. Mantener el Service Worker como responsable de caché, no de lógica de progreso.
9. No introducir gamificación competitiva.
10. Añadir pruebas automatizadas por cada función nueva y una prueba física antes de cierres importantes.

## 6. Criterio de cierre de auditoría

La auditoría está completada como diagnóstico del repositorio. La implementación de nuevas funciones debe comenzar por estabilizar el fallo E2E, cerrar la semántica del progreso y sincronizar la documentación. Después se pueden abordar los paquetes descritos en `plan-implementacion-v1.7.md`.
