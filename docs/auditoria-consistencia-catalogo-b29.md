# B2.9 — Auditoría de consistencia del catálogo de 119 novenas

**Base:** `main` en `05a619b6a3a38d96b596a81876b49e0800f216d5`  
**Corte:** 22 de diciembre de 2026  
**Objetivo:** establecer una línea base reproducible para revisar la concordancia entre catálogos maestros, archivos de contenido, eventos de calendario y fuentes. Esta etapa identifica discrepancias; no corrige fechas ni rangos por inferencia.

## 1. Inventario actual

| Catálogo | Registros |
|---|---:|
| Santos | 68 |
| Beatos | 9 |
| Advocaciones marianas | 35 |
| Devociones | 7 |
| **Total** | **119** |

Comprobaciones directas sobre los cuatro catálogos:
- 119 IDs y nombres sin duplicados exactos.
- Los 119 registros declaran `sourceFile` y `feast`.
- No se encontraron fechas fijas imposibles en los campos numéricos del catálogo.
- Seis registros usan una fecha móvil.
- Tres registros declaran `calendarEvents`, con cuatro eventos en total.
- Los rangos declarados se distribuyen así: Solemnidad 6; Fiesta 6; Memoria 75; Memoria obligatoria 3; Memoria opcional 3; Memoria facultativa 6; sin rango 17; y cuatro etiquetas que no son grados normalizados (`Memoria (Francia)`, `Memoria libre según calendario local`, `Devoción popular` y otra etiqueta contextual si se documenta en el registro).

La integridad de la fecha no certifica su exactitud litúrgica. La ausencia de rango tampoco es un error técnico.

## 2. Cobertura de eventos tipados

Actualmente hay cuatro eventos tipados distribuidos en tres registros:

| Registro | Eventos | Observación |
|---|---:|---|
| Nuestra Señora de Guadalupe | 1 | Evento litúrgico con fuente de la Santa Sede. |
| Nuestra Señora de los Desamparados | 2 | Fiesta litúrgica diocesana el sábado y celebración pública municipal el domingo. |
| Nuestra Señora del Rocío | 1 | Evento devocional móvil, lunes de Pentecostés. |

La mayoría del catálogo continúa usando `feast` heredado. El adaptador garantiza compatibilidad, pero no convierte automáticamente los otros 116 registros en eventos tipados.

## 3. Hallazgos prioritarios que requieren decisión editorial

### P1 — Andacollo: rango de catálogo no refleja la evidencia particular ya documentada

- El catálogo maestro declara 26 de diciembre y `Memoria`.
- El archivo de contenido declara la misma fecha, pero no declara rango.
- La auditoría B2.8 registró una publicación de Comunicaciones de la Arquidiócesis de La Serena que denomina el 26 de diciembre «Solemnidad Nuestra Señora del Rosario» y la describe como fiesta patronal arquidiocesana.
- La ficha no diferencia actualmente rango local de rango universal.

**Acción propuesta:** añadir un evento tipado con ámbito diocesano y rango respaldado, conservando el `feast` heredado por compatibilidad. Requiere revisar cómo presentar el rango local sin etiquetar la celebración como universal y comprobar paridad catálogo/contenido.

### P1 — Las Lajas: fecha de catálogo y semántica de celebración requieren separar vísperas y solemnidad

- Catálogo y contenido declaran 15 de septiembre como fecha fija.
- La fuente local de programación patronal de 2026 documenta el 15 como vísperas y el 16 como día central y solemnidad, atribuyendo la información al rector del Santuario.
- La ficha no representa actualmente el evento del 16.

**Acción propuesta:** no sustituir sin más el 15 por el 16. Modelar, si la evidencia y la autoridad lo permiten, dos eventos diferenciados: vísperas/celebración popular y solemnidad patronal. Confirmar la autoridad y el alcance antes de establecer rango en el catálogo.

### P2 — Guadalupe: nombre de contenido y nombre de catálogo

- El catálogo usa «Nuestra Señora de Guadalupe».
- El contenido usa «Virgen de Guadalupe».
- Ambos comparten ID y evento de 12 de diciembre.

**Acción propuesta:** decidir una forma editorial común, preservando alias y referencias; no es una discrepancia de fecha.

### P2 — Rocío: `feast` heredado y evento tipado

- El catálogo conserva `feast` con «Lunes de Pentecostés».
- El contenido declara el evento tipado con regla Pascua + 50 días, pero no contiene objeto `feast`.
- La diferencia debe documentarse como migración parcial intencional, no corregirse copiando un campo sin revisar consumidores.

**Acción propuesta:** mantener compatibilidad mientras se verifica el uso de `feast` en vistas y filtros; después definir una transición controlada.

## 4. Normalización pendiente de rangos

Los valores contextuales no deben transformarse en grados litúrgicos:
- `Memoria (Francia)`: separar rango y jurisdicción.
- `Memoria libre según calendario local`: separar grado, calendario y ámbito.
- `Devoción popular`: mover a una clasificación devocional; no es rango litúrgico.

Los 17 registros sin rango deben permanecer sin rango hasta contar con fuente competente. No se asignará «Memoria» como valor por defecto.

## 5. Riesgos técnicos observados

1. El adaptador usa `calendarEvents` si el array existe; por ello, una ficha con array incompleto podría ocultar el `feast` heredado en consumidores que solo lean eventos tipados.
2. El validador actual compara `calendarEvents` entre catálogo y contenido y advierte diferencias de `feast`, pero las advertencias no bloquean CI.
3. La validación de `sourceIds` cubre eventos tipados, no obliga a cada `feast` heredado a enlazar una fuente estructurada.
4. El esquema de migración debe conservar exactamente un evento `schedulesNovena: true` por contenido publicado.
5. Las reglas móviles deben probarse con años múltiples y con las reglas litúrgicas particulares aplicables.

## 6. Orden de corrección propuesto

- **B2.9.1:** resolver Andacollo y Las Lajas como piloto de eventos particulares/locales, con paridad entre catálogo y contenido.
- **B2.9.2:** resolver aliases/nombres de contenido sin romper IDs ni rutas.
- **B2.9.3:** revisar los seis eventos móviles y añadir pruebas de varios años.
- **B2.9.4:** clasificar las etiquetas de rango no normalizadas y separar jurisdicción/ámbito.
- **B2.9.5:** completar revisión por lotes de los 119 registros, priorizando fechas particulares de Colombia, Chile, México, Perú, Ecuador, Argentina y España.
- **B2.9.6:** fortalecer el validador para que las discrepancias ya clasificadas como defectos bloqueen CI, mientras las incertidumbres editoriales sigan como advertencias.

## 7. Límites de esta entrega

Este documento es una línea base de auditoría. No cambia `feast`, `liturgicalRank`, `calendarEvents`, archivos de contenido, fechas de novena, Service Worker ni comportamiento de la aplicación. Los hallazgos requieren corrección respaldada y revisión por PR independiente.
