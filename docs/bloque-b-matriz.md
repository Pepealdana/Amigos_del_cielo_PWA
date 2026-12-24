# Bloque B — Matriz de trabajo y auditoría inicial

**Proyecto:** Amigos del Cielo PWA  
**Rama de integración:** `main` (los cambios se proponen mediante Pull Request)  
**Punto de partida:** commit `6059c2ca84921cb8ef3bd1da64036a8786fac450`  
**Service Worker de partida:** `amigos-del-cielo-v359`

## Propósito

Fortalecer el calendario de celebraciones y enriquecer el contenido espiritual de las novenas, manteniendo la PWA, el funcionamiento offline y una sola fuente de verdad en el repositorio.

## B1 — Auditoría estructural del calendario

### Inventario comprobado en los catálogos de main

| Catálogo | Registros |
|---|---:|
| Santos | 68 |
| Beatos | 9 |
| Advocaciones marianas | 35 |
| Devociones | 7 |
| **Total** | **119** |

### Hallazgos

1. Los 119 registros tienen un objeto `feast`; no se encontraron registros sin fecha o regla de celebración.
2. Seis celebraciones están marcadas como móviles: Nuestra Señora de los Desamparados, Nuestra Señora del Rocío, Divina Misericordia, Espíritu Santo, Sagrado Corazón de Jesús y Divino Niño Jesús.
3. El resolver de fechas de `js/utils/dateUtils.js` reconoce:
   - Domingo de la Divina Misericordia.
   - Lunes de Pentecostés (Nuestra Señora del Rocío).
   - Pentecostés.
   - Sagrado Corazón de Jesús.
   - Divino Niño Jesús (primer domingo de septiembre).
   - Fechas expresadas como primer, segundo, tercer o cuarto domingo de un mes.
4. **Hallazgo corregido:** Nuestra Señora del Rocío está definida como «Lunes de Pentecostés» y `js/utils/dateUtils.js` ya resuelve esa regla mediante `type: "lunes-pentecostes"`. La fecha se calcula como Pascua + 50 días; la prueba de 2026 espera el 25 de mayo.
5. Diecisiete registros no declaran `liturgicalRank`. Esto no significa que deban recibir automáticamente una categoría; requiere verificación según el calendario aplicable.
6. Se detectaron coincidencias de fecha entre dos o más registros en trece fechas. No se consideran errores automáticamente: algunas pueden ser celebraciones concurrentes, memorias, advocaciones o celebraciones propias de un territorio. Deben revisarse con fuentes y contexto territorial antes de cambiar datos.
7. La aplicación ya presenta un «Santo del día» en Inicio, pero la selección actual considera la categoría santos y la fecha exacta. No constituye todavía un calendario completo de celebraciones por país ni una vista de próximas celebraciones.

### Limitaciones de esta auditoría

Esta primera revisión es estructural y de comportamiento del código. No certifica la exactitud histórica o litúrgica de los 119 registros, rangos ni precedencias. Esos datos se contrastarán con fuentes eclesiales oficiales y calendarios particulares antes de corregirlos. No se deben inferir rangos litúrgicos ausentes.

## Matriz de ejecución del Bloque B

### B1. Auditoría del calendario — en curso
- [x] Inventariar los cuatro catálogos.
- [x] Comprobar presencia y estructura de los campos `feast`.
- [x] Identificar reglas móviles y revisar el resolver actual.
- [x] Identificar coincidencias de fechas.
- [ ] Contrastar fechas, rangos y celebraciones con fuentes oficiales.
- [ ] Documentar el alcance territorial de cada celebración.

### B2. Normalización de datos
- [ ] Definir un esquema común para celebraciones fijas y móviles.
- [ ] Separar fecha, regla de cálculo, tipo de celebración y ámbito territorial.
- [ ] Normalizar rangos sin inventar los que falten.
- [ ] Resolver las fechas móviles y agregar pruebas automatizadas.
- [ ] Validar fechas duplicadas sin eliminar celebraciones legítimas.

### B3. Calendario en la aplicación
- [x] Mejorar «Santo del día».
- [x] Incorporar próximas celebraciones.
- [x] Permitir abrir la ficha del santo, beato, advocación o devoción.
- [x] Considerar el país configurado por el usuario cuando existan datos fiables.
- [x] Mantener funcionamiento offline y adaptación móvil.

### B4. Auditoría de novenas
- [ ] Inventariar todas las novenas publicadas y sus nueve días (o duración declarada).
- [ ] Revisar estructura, coherencia, repetición y calidad editorial.
- [ ] Identificar días sin contenido complementario.
- [ ] Registrar fuentes de historia, citas y referencias bíblicas.

### B5. Enriquecimiento editorial
- [ ] Contexto espiritual.
- [ ] Episodio biográfico, cuando corresponda.
- [ ] Citas verificadas y correctamente atribuidas.
- [ ] Reflexión y propósito diario.
- [ ] Fuentes documentales o bibliográficas.
- [ ] Implementar por etapas, manteniendo un estándar común para todas las novenas.

### B6. Validación integral
- [ ] Pruebas unitarias o automatizadas de fechas fijas y móviles.
- [ ] Pruebas E2E de calendario, navegación y contenido.
- [ ] Validación offline.
- [ ] CodeQL, controles de seguridad, Lighthouse y validación de aplicación.
- [ ] Verificación de versión y caché del Service Worker.

## Principios técnicos obligatorios

- Todo cambio se desarrolla en una rama de trabajo y se integra mediante Pull Request a `main`, respetando los checks requeridos y la revisión del diff.
- Cada modificación de recursos de la aplicación actualiza el identificador de caché del Service Worker.
- El App Shell debe incluir los nuevos archivos que deban estar disponibles offline.
- La versión funcional de la aplicación y la versión de caché son identificadores distintos.
- Mantener HTML/CSS/JavaScript y datos locales; no introducir backend salvo decisión técnica posterior.
- No modificar datos litúrgicos sin fuente y registro de justificación.
- Mantener accesibilidad, tema oscuro, responsive y compatibilidad PWA.

## Horizonte posterior

### V2.0 — Internacionalización
- Interfaz y contenido preparados para varios idiomas.
- Separación de textos traducibles y datos.
- Selección de idioma y estrategia de fallback.
- Revisión editorial de traducciones.

### V2.1 — Calendario litúrgico regional avanzado
- Calendarios particulares por país o territorio.
- Celebraciones móviles y precedencias litúrgicas completas.
- Fuentes oficiales y mantenimiento de datos.

### V2.2 — Evolución de Mi Camino
- Continuidad diaria y recuperación sin culpa.
- Detalle del camino por santo y virtudes aprendidas.
- Evolución de reconocimientos personales, sin convertir la oración en una competición.

### V2.3 — Notificaciones y recordatorios
- Recordatorios locales y evaluación de notificaciones push.
- Consentimiento explícito, control y privacidad.

### V2.4 — Biblioteca espiritual
- Recursos de formación, documentos y lecturas organizadas.

### V2.5 — Audio y lectura por voz
- Audio donde existan derechos y fuentes apropiadas.
- Lectura por voz accesible y configurable.

### V2.6 — Sincronización entre dispositivos
- Evaluar arquitectura y privacidad antes de implementar cuentas o sincronización.
- Preservar uso local y offline.

### V3.0 — Evolución arquitectónica y distribución
- Consolidar arquitectura mantenible.
- Preparar la PWA para TWA y distribución en Google Play.
- Mantener una sola base de código y la PWA como canal independiente.
- Validar seguridad, rendimiento, accesibilidad y operación a largo plazo.

Este horizonte es una propuesta de planificación; las versiones posteriores se definirán con auditorías y criterios de aceptación propios. No se deben adelantar funcionalidades fuera del alcance aprobado de cada etapa.


### Avance B3 — agenda de próximas celebraciones
- La agenda de Biblioteca incluye eventos litúrgicos y devocionales aunque no programen una novena.
- Se conserva el ámbito territorial o universal y el rango únicamente cuando el evento lo declara.
- La ventana inicial es de 30 días; las fechas móviles se resuelven mediante el adaptador común de eventos.
- La implementación de agenda, celebración diaria y ámbito territorial está integrada y validada en `main`.

### Avance B3 — contexto territorial (5/5 entregables, 100%)
- Biblioteca resuelve la celebración del día sobre los cuatro catálogos, no solo sobre santos.
- La prioridad litúrgica utiliza el rango del evento normalizado cuando existe.
- La ficha muestra tipo de celebración, rango documentado y ámbito disponible.
- Los eventos sin novena abren la ficha del contenido y no una ruta de oración inexistente.
- La caché del Service Worker se actualiza a v491 y la cobertura E2E incluye eventos de distintas categorías.
- El país de referencia se elige en Configuración y se guarda localmente.
- Los eventos con país documentado se filtran por el código configurado; los universales y los de ámbito no especificado se conservan.
- La selección puede cambiarse sin conexión y no modifica fechas ni rangos litúrgicos.