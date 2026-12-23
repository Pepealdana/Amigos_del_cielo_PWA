# Auditoría estructural del calendario — Bloque B2

**Base revisada:** `main` en `6eace327a7e2240d4279164106119d1593f3395a` (PR #126).
**Alcance:** integridad estructural de los cuatro catálogos maestros; no es una certificación litúrgica individual.
**Criterio:** detectar inconsistencias y preparar una migración gradual. No inferir grados litúrgicos ni cambiar fechas por similitud textual.

## 1. Inventario reproducible

| Catálogo | Registros |
|---|---:|
| Santos | 68 |
| Beatos | 9 |
| Advocaciones marianas | 35 |
| Devociones | 7 |
| **Total** | **119** |

En la instantánea revisada:
- Los 119 registros tienen `feast` como objeto.
- Los 119 tienen `sourceFile` y una ruta de imagen declarada.
- No se encontraron IDs duplicados ni nombres exactamente duplicados entre los cuatro catálogos.
- Los 119 siguen usando el modelo heredado `feast`; ninguno declara todavía `calendarEvents`.
- 113 celebraciones tienen día y mes numéricos; seis son móviles y se expresan mediante texto/regla heredada.

Estos datos describen la estructura del catálogo maestro, no garantizan por sí solos que el contenido de cada archivo fuente coincida editorialmente con su ficha.

## 2. Distribución de rangos declarados

| Valor actual en `feast.liturgicalRank` | Registros |
|---|---:|
| Solemnidad | 6 |
| Fiesta | 5 |
| Memoria | 76 |
| Memoria obligatoria | 3 |
| Memoria opcional | 3 |
| Memoria facultativa | 6 |
| Memoria (Francia) | 1 |
| Memoria libre según calendario local | 1 |
| Devoción popular | 1 |
| Sin rango declarado | 17 |
| **Total** | **119** |

### Hallazgos editoriales

1. **17 registros no declaran rango.** No es un error técnico por sí mismo. Deben permanecer sin rango hasta que una fuente competente permita documentarlo para el ámbito correcto.
2. Hay tres valores que requieren normalización editorial, no una sustitución automática:
   - `Memoria (Francia)`: incorpora el país dentro del valor del rango.
   - `Memoria libre según calendario local`: combina grado y condición jurisdiccional.
   - `Devoción popular`: describe una forma de devoción, no un grado litúrgico.
3. `Memoria opcional` y `Memoria facultativa` se conservan como valores existentes. Antes de unificarlos se debe acordar una terminología de presentación y comprobar la fuente de cada caso.

No se modifica ningún rango en esta etapa.

## 3. Seis celebraciones móviles

| Registro | Expresión del catálogo | Resolución actual |
|---|---|---|
| Nuestra Señora de los Desamparados | Segundo domingo de mayo | Regla textual de domingo ordinal |
| Nuestra Señora del Rocío | Lunes de Pentecostés | Tipo explícito `lunes-pentecostes` |
| Divina Misericordia | II Domingo de Pascua | Pascua + 7 días |
| Espíritu Santo | Domingo de Pentecostés | Pascua + 49 días |
| Sagrado Corazón de Jesús | Viernes después de Corpus Christi | Pascua + 68 días |
| Divino Niño Jesús | Primer domingo de septiembre | Primer domingo del mes |

Las seis carecen de pareja numérica día/mes, de forma intencional por su movilidad. La lógica heredada reconoce las seis expresiones actuales. La siguiente migración debe convertirlas a reglas tipadas y probar varios años antes de retirar cualquier interpretación textual. En particular, la regla del Sagrado Corazón debe seguir contrastándose con la fecha de Corpus Christi del calendario aplicable.

## 4. Reglas de validación incorporadas

Se amplió `scripts/validate-data.js` para comprobar:

- existencia y tipo de `feast`;
- `feast.movable` booleano;
- día y mes válidos para celebraciones fijas;
- texto descriptivo y componentes numéricos opcionales válidos para celebraciones móviles;
- estructura de `calendarEvents` cuando se incorpore: IDs únicos, tipos, etiquetas, reglas, ámbito, visibilidad y selector de programación;
- como máximo un evento programador y exactamente uno para un contenido publicado que ya tiene novena;
- presencia de referencias `sourceIds` en eventos litúrgicos.

Los rangos ausentes o con etiquetas no normalizadas se notifican como **advertencias editoriales**, no como fallos de integridad. El validador no inventa ni corrige el rango. La existencia de un `sourceId` se valida como estructura; la resolución contra un registro documental central queda pendiente porque el repositorio todavía no tiene un registro de fuentes con IDs estables.

## 5. Riesgos y decisiones que siguen abiertas

1. **Fuentes estructuradas:** los archivos de contenido tienen listas `sources` en texto libre, pero no hay un registro central de fuentes con identificadores estables, URL, autoridad, ámbito y fecha de consulta.
2. **Concordancia catálogo/contenido:** falta una comprobación automática que compare `feast` del catálogo maestro con los metadatos de cada `sourceFile`, incluidos los seis casos móviles y campos de rango separados.
3. **Reglas móviles:** convertir los seis casos a `calendarEvents.dateRule` exige pruebas de años consecutivos y revisión de las reglas eclesiásticas/diocesanas correspondientes.
4. **Ámbito:** no se debe deducir que una fecha aplica a Colombia por estar en una PWA colombiana, ni que una fecha local es universal.
5. **Rango:** no se debe trasladar un rango de un archivo de contenido al catálogo maestro sin verificar el calendario particular y la jurisdicción.
6. **Compatibilidad:** `feast` se mantiene intacto. No se inicia todavía una migración masiva a `calendarEvents`.

## 6. Orden de trabajo propuesto

- **B2.1 — Integridad estructural:** validación de fechas fijas/móviles y del esquema futuro de eventos (este PR).
- **B2.2 — Concordancia:** comparar los metadatos de catálogo y contenido para los 119 registros y documentar discrepancias sin corregirlas por inferencia.
- **B2.3 — Fuentes:** diseñar un registro central de fuentes verificables y relacionar eventos con jurisdicción, autoridad y evidencia.
- **B2.4 — Piloto móvil:** migrar un caso móvil bien documentado, con prueba de varios años y compatibilidad de programación.
- **B2.5 — Migración progresiva:** solo entonces migrar otros registros revisados individualmente.

## 7. Criterio de aceptación

La validación técnica debe impedir fechas fijas imposibles y eventos explícitos mal formados, pero no convertir incertidumbres editoriales en errores de ejecución ni asignar rangos automáticamente. La migración editorial debe ser auditable, reversible y respaldada por fuentes competentes.

**Resultado de esta pasada:** inventario de 119 registros y reglas de integridad añadidas. No se han cambiado fechas, rangos, contenidos de novenas ni el Service Worker.


## Ampliación B2.9

La línea base de consistencia del catálogo completo de 119 registros, con los hallazgos prioritarios de Andacollo, Las Lajas, Guadalupe y Rocío, se documenta en `docs/auditoria-consistencia-catalogo-b29.md`.
