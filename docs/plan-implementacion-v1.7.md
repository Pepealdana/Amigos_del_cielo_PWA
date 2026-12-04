# Plan de implementación — Amigos del Cielo V1.7 y siguientes

**Base:** auditoría funcional y técnica de 4 de diciembre de 2026  
**Rama de trabajo:** `main`  
**Arquitectura objetivo:** PWA estática, sin backend obligatorio  
**Principio de producto:** CONOCE → ORA → CAMINA

Este documento prepara los diez frentes de mejora. No significa que las diez funciones deban publicarse juntas. Cada frente tiene alcance, archivos probables, dependencias y criterios de aceptación.

## Estado de ejecución — 4 de diciembre de 2026

- **Etapa 0: cerrada.** Corregida la semántica de inicio desde deep link; E2E, validación, seguridad, Lighthouse, CodeQL y Pages aprobaron en el commit `74fecbba`.
- **V1.7 — copias de seguridad: implementadas y verificadas.** Exportación, validación, combinación y reemplazo con pruebas E2E. Exportación JSON, validación de esquema, combinación y reemplazo; publicada en `1.7.0`, Service Worker `v348`.
- **V1.7 — gestión de novenas: implementada.** «Mi progreso» separa activas, pausadas e historial; pausa/reanudación conservan los días rezados. Separar activas/completadas y completar pausa/reanudación sin pérdida de días.
- Las pruebas de exportación/importación y de pausa de novenas se ejecutaron en GitHub Actions; la validación de pausa requirió ajustar el selector de prueba al contenedor de sección.



## 1. Gestión inteligente de novenas

**Prioridad:** P0/P1 — primera implementación.

**Base existente:** `progressService.js`, `storage.js`, `inicio.js`, `progreso.js`, `camino.js`.

**Implementar:**
- Inicio: solo novenas iniciadas y no completadas.
- Mi progreso: secciones separadas «En curso» e «Historial completado».
- Historial: fecha de finalización y cantidad de veces completada.
- Pausar/reanudar: conservar días rezados, fecha de pausa y estado.
- Reiniciar: crear una nueva sesión sin borrar el historial previo.
- Abandonar: acción diferenciada de pausar; explicar qué datos se conservan.
- Progreso: calcular total de días desde la novena cargada/metadatos, no asumir siempre nueve.
- Resolver la semántica de inicio desde calendario, portada, deep link y reanudación.

**Archivos probables:** `js/services/progressService.js`, `js/services/storage.js`, `js/render/home/inicio.js`, `js/render/home/progreso.js`, `js/render/home/camino.js`, `js/app.js`, `tests/pwa.spec.js`.

**Aceptación:**
- Una novena completada nunca aparece en «Continuar».
- Una novena activa mantiene el siguiente día pendiente correcto.
- Marcar el mismo día dos veces no duplica el registro.
- Pausar y reanudar conserva el progreso.
- Reiniciar añade una nueva completación al historial cuando corresponda y no destruye las anteriores.
- Migraciones antiguas no pierden datos.
- Pruebas de calendario, deep link, offline y varias novenas pasan en escritorio y Android emulado.

## 2. Recordatorios de oración

**Prioridad:** P2.

**Primera entrega sin servidor:**
- Preferencia de hora de oración.
- Recordatorio visual dentro de la aplicación.
- Exportación de eventos `.ics` al calendario del dispositivo para una novena o una fecha.
- Configuración para activar/desactivar y elegir zona horaria local.

**Fase posterior opcional:**
- Notificaciones Web Push. Requieren servidor/proveedor para guardar suscripciones y enviar mensajes; no forman parte del alcance estático inicial.

**Archivos probables:** nuevo `js/services/reminderService.js`, ajustes en `storage.js`, `state.js`, `configuracion.js`, `app.js`, y recursos de iconos/manifest si aplica.

**Aceptación:**
- El usuario puede generar y descargar un calendario válido.
- Las fechas y horas se expresan en hora local correctamente.
- No se solicitan permisos de notificación sin una acción explícita.
- La interfaz explica limitaciones cuando la app está cerrada.
- La función no requiere cuenta ni backend para la primera entrega.

## 3. Evolución de «Mi Camino»

**Prioridad:** P1.

**Implementar:**
- Panel de novenas activas.
- Historial de novenas completadas.
- Colecciones actuales (santos/beatos, María, devociones) con fechas y detalle.
- Actividad personal por fecha/mes, sin puntuación.
- Favoritos separados de completaciones.
- Estados vacíos y accesos contextuales.
- Filtros simples para colecciones largas.

**Archivos probables:** `camino.js`, `progreso.js`, `progressService.js`, estilos de camino y pruebas E2E.

**Aceptación:**
- Abrir un perfil no lo registra como conocido/completado.
- Completar una novena agrega el elemento a la colección correcta.
- Rezar otra vez no duplica ni borra la historia.
- Actividad y estadísticas son descriptivas, no competitivas.

**No implementar:** rachas, puntos, XP, niveles, insignias, rankings ni retos. Esto respeta la matriz UX existente.

## 4. Copias de seguridad y recuperación

**Prioridad:** P1 — antes de funciones que aumenten el valor de los datos personales.

**Formato propuesto:**
```json
{
  "app": "Amigos del Cielo",
  "backupSchema": 1,
  "createdAt": "ISO-8601",
  "appVersion": "1.7.0",
  "data": {
    "progress": {},
    "favorites": [],
    "settings": {},
    "intentions": {},
    "annualPatron": {}
  }
}
```

**Implementar:**
- Exportar JSON.
- Validar estructura, tamaño, tipos, claves, fechas, IDs y rangos.
- Vista previa de fecha/versión y cantidad de registros.
- Restaurar combinando o reemplazando con confirmación clara.
- Aplicar migraciones por versión de esquema.
- Hacer la escritura atómica a nivel lógico: validar todo antes de modificar el almacenamiento.
- Rechazar propiedades inesperadas peligrosas y no insertar datos importados como HTML.

**Archivos probables:** nuevo `js/services/backupService.js`, `storage.js`, `configuracion.js`, `app.js`, pruebas unitarias/E2E y documentación de formato.

**Aceptación:**
- Exportar e importar recupera progreso, favoritos y preferencias.
- Un archivo inválido no modifica los datos actuales.
- La restauración combinada y la sustitución se distinguen claramente.
- Se mantiene compatibilidad con claves actuales de LocalStorage.
- La prueba de restauración se ejecuta con datos de versiones anteriores.

## 5. Búsqueda y exploración inteligente

**Prioridad:** P2.

**Implementar:**
- Un único servicio de búsqueda para resultados síncronos y asíncronos.
- Índice que incluya oraciones sin duplicar datos.
- Filtros por categoría; añadir país, virtud, patronazgo o festividad solo cuando los metadatos estén normalizados.
- Orden de relevancia explicable.
- Estados de carga, error y cero resultados.
- Acciones correctas por tipo de resultado.
- Debounce y límite de resultados para mantener rendimiento en móvil.

**Archivos probables:** `searchService.js`, `inicio.js`, `biblioteca.js`, `catalogo.js`, estilos y pruebas.

**Aceptación:**
- Buscar con/sin acentos produce los mismos resultados esperados.
- Se encuentran nombres compuestos y fragmentos.
- Las oraciones aparecen en todos los puntos de entrada de búsqueda.
- No hay duplicados de un mismo elemento/tipo.
- Los filtros no ocultan accidentalmente contenidos publicados.

## 6. Experiencia de oración y lectura

**Prioridad:** P1/P2.

**Implementar:**
- Modo oración de baja distracción.
- Ancho de lectura y espaciado ajustables.
- Recordar posición por novena y día.
- Mantener tema y tamaño de letra existentes.
- Controles accesibles para día anterior/siguiente.
- Copiar y compartir una oración concreta con atribución/contexto.
- Revisar contraste, foco, etiquetas y tamaño táctil.
- Audio/lectura por voz como fase independiente después de evaluar accesibilidad y funcionamiento offline.

**Archivos probables:** `js/render/novena/dia.js`, `oraciones.js`, `componentes.js`, `shared/oracion.js`, `storage.js`, `configuracion.js`, CSS y pruebas.

**Aceptación:**
- La lectura se puede usar con teclado y lector de pantalla.
- El tamaño y tema elegidos se conservan.
- La posición de lectura nunca marca automáticamente un día como rezado.
- Los controles no bloquean la navegación normal ni el modo offline.

## 7. PWA y funcionamiento offline avanzado

**Prioridad:** P1.

**Implementar:**
- Medir tamaño y tiempo de instalación del App Shell.
- Separar recursos esenciales de contenido descargable.
- Añadir descarga selectiva de novenas/perfiles favoritos para offline.
- Mostrar estado de descarga y errores.
- Probar lectura y guardado de progreso sin conexión.
- Mejorar la política de actualización para no recargar en mitad de una oración.
- Revisar instalación del SW cuando falle un recurso de precarga.
- Añadir pruebas de caché, actualización y recuperación.

**Archivos probables:** `service-worker.js`, `js/app.js`, `dataService.js`, un servicio de descargas offline y `tests/pwa.spec.js`.

**Aceptación:**
- Un usuario puede preparar una novena para uso offline.
- El contenido preparado abre sin conexión.
- Los cambios de progreso offline se conservan.
- Una actualización no elimina datos de usuario ni interrumpe una lectura activa.
- El SW nuevo se instala aun si un recurso opcional falla, con estrategia de recuperación explícita.
- Prueba física en Android documentada.

## 8. Calidad y trazabilidad del contenido

**Prioridad:** P1/P2 — línea editorial independiente de la programación.

**Implementar:**
- Inventario de perfiles, fechas, citas, oraciones y fuentes.
- Campo estructurado para fuentes y referencias.
- Estado de revisión: pendiente, verificado, requiere corrección.
- Tipo de atribución: cita textual, traducción, paráfrasis, tradición o texto editorial.
- Verificación de condición canónica y categoría.
- Verificación de calendario y región.
- Informe de contenidos sin fuente o con atribución incierta.

**Archivos probables:** catálogos y JSON de contenido, `scripts/validate-data.js`, documentación editorial nueva.

**Aceptación:**
- Toda cita presentada como textual tiene fuente identificable.
- Las traducciones/paráfrasis están señaladas.
- No se infiere santidad o beatificación por la presencia en el catálogo.
- Los datos inciertos se etiquetan para revisión, no se convierten silenciosamente en hechos.

## 9. Versionado, documentación y entregas

**Prioridad:** P1.

**Implementar:**
- Sincronizar README, roadmap, arquitectura y changelog con la versión real.
- Separar versión funcional (`APP_CONFIG.version`) y versión de caché del SW.
- Registrar cambios y migraciones de almacenamiento.
- Definir checklist de release: validación, E2E, seguridad, Lighthouse, despliegue y prueba física.
- No declarar release estable con E2E fallido.
- Mantener `main` como rama de trabajo según la decisión del proyecto.

**Archivos probables:** `README.md`, `docs/roadmap.md`, `docs/arquitectura.md`, `CHANGELOG.md`, `docs/RELEASE.md`.

**Aceptación:**
- Todas las referencias de versión coinciden con el estado publicado.
- Cada release registra el commit, versión y caché SW.
- CI requerido está verde o la excepción está explicada.
- La guía de prueba física no confunde emulación con dispositivo real.

## 10. Arquitectura, seguridad y pruebas

**Prioridad:** transversal P0/P1.

**Implementar:**
- Mantener servicios de dominio independientes del HTML.
- Mantener renderizadores sin escritura directa de persistencia.
- Validar y escapar todo contenido dinámico.
- Revisar rutas de deep link y compatibilidad Atrás/Adelante.
- Añadir pruebas para cada nuevo caso de uso.
- Añadir cobertura de migraciones, restauración, offline, accesibilidad y actualización SW.
- Medir rendimiento real en móvil.
- Mantener PWA estática; no incorporar backend/framework sin requerimiento y decisión documentada.

**Aceptación global:**
- Validación de aplicación y datos correcta.
- E2E verde en escritorio y Android emulado.
- CodeQL y controles de seguridad correctos.
- Lighthouse sin regresiones críticas.
- Prueba manual física registrada para cambios PWA/offline.
- Datos del usuario preservados entre versiones.

## 11. Orden recomendado de implementación

| Etapa | Entrega | Dependencias |
|---|---|---|
| 0 | Estabilizar E2E de progreso y revisar la ruta deep link | **Completada** |
| 1 | V1.7: gestión de novenas e historial | **Pendiente** |
| 2 | V1.7: copias de seguridad JSON | **Implementada; pruebas E2E finales** |
| 3 | V1.8: modo oración y lectura | Componentes de oración |
| 4 | V1.8: evolución de Mi Camino | Progreso e historial estables |
| 5 | V1.9: offline selectivo y robustez SW | App Shell medido |
| 6 | V1.9: búsqueda avanzada | Metadatos normalizados |
| 7 | V2.0: recordatorios y calendario | UX/permisos definidos |
| 8 | Continuo: trazabilidad editorial | Inventario de contenido |
| 9 | Continuo: versionado, seguridad, accesibilidad y pruebas | Todas las etapas |

## 12. Reglas de implementación

- Trabajar directamente en `main`; no crear ramas adicionales para tareas ordinarias.
- Antes de editar, inspeccionar el estado actual y los archivos exactos.
- Hacer cambios pequeños, coherentes y reversibles.
- No cambiar claves LocalStorage sin migración.
- No borrar historial de usuario para resolver un problema visual.
- Actualizar el Service Worker en cada cambio que deba publicarse a clientes PWA.
- Ejecutar validadores y pruebas relevantes antes de integrar.
- No anunciar como terminada una función que solo tenga interfaz o documentación.
- No introducir servicios externos pagos cuando una alternativa abierta/local cubra el caso.
- Registrar las limitaciones reales del navegador y de GitHub Pages.

## 13. Primera tarea autorizada por este plan

Comenzar por **Etapa 0**: reproducir el fallo E2E del siguiente día pendiente, comprobar el flujo normal de inicio desde calendario y el flujo de deep link, decidir la semántica correcta y corregir código o prueba según evidencia. No avanzar a cambios estructurales de progreso hasta cerrar esta discrepancia.
