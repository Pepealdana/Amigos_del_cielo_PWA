# Clasificación inicial de advertencias del calendario — B2.3

**Base de auditoría:** ejecución de validación del PR #128, commit `544e7fc21b97127be213de6b9a10d206f31aa23b`.
**Total observado:** 67 advertencias; 0 errores bloqueantes.
**Propósito:** ordenar la revisión editorial. Esta clasificación no certifica fechas ni rangos y no autoriza cambios automáticos.

## 1. Resumen por tipo

Las categorías pueden solaparse; un mismo registro puede generar varias advertencias.

| Tipo | Casos | Tratamiento |
|---|---:|---|
| Rango litúrgico ausente | 17 | No inferir; determinar si corresponde un rango y su ámbito. |
| Rango/etiqueta no normalizada | 3 | Separar grado, jurisdicción y naturaleza devocional. |
| Nombre distinto | 7 | Definir nombre de presentación y alias sin cambiar IDs. |
| ID distinto | 7 | Revisar referencias antes de renombrar. |
| Rango presente solo en un archivo | 29 | Revisar omisión o diferencia funcional intencional. |
| Rango distinto entre archivos | 1 | Revisión prioritaria con fuente y ámbito. |
| Día/mes presente solo en un archivo | 2 | Confirmar representación móvil frente a fija. |
| Objeto feast presente solo en un archivo | 1 | Revisar la estructura de la celebración móvil. |

**Conciliación:** los ocho conteos suman exactamente 67 advertencias (17 + 3 + 7 + 7 + 29 + 1 + 2 + 1). Un mismo registro puede generar más de una advertencia; aquí se cuentan mensajes de advertencia, no registros únicos.

## 2. Prioridad alta: rango distinto

**Nuestra Señora de Guadalupe** (`virgen-de-guadalupe`): catálogo `Memoria`, contenido `Fiesta`.

No elegir un valor por intuición. Verificar qué celebración se representa, el calendario y la jurisdicción. Distinguir la fiesta propia de la advocación de otras celebraciones marianas del mismo día. Mantener ambos valores hasta contar con evidencia.

## 3. Prioridad alta: fechas móviles

- **Nuestra Señora de los Desamparados:** el contenido incluye `feast.day/month` y el catálogo no; el evento se describe como segundo domingo de mayo. No convertirlo en fecha fija.
- **Virgen del Rocío:** el catálogo tiene `feast` y el contenido no; se expresa como lunes de Pentecostés. Revisar si debe modelarse como regla tipada y si la omisión del contenido es intencional.

Ambos casos deben resolverse mediante `calendarEvents`, sin rellenar números arbitrarios.

## 4. Nombres e IDs históricos

Nombres distintos entre catálogo y contenido:
- Santa Teresa de Jesús de los Andes / Santa Teresa de Jesús de Los Andes (capitalización).
- Nuestra Señora de Guadalupe / Virgen de Guadalupe.
- Nuestra Señora del Carmen / Virgen del Carmen.
- Nuestra Señora de Fátima / Virgen de Fátima.
- Nuestra Señora de Lourdes / Virgen de Lourdes.
- Nuestra Señora de Las Lajas / Nuestra Señora del Rosario de Las Lajas.
- Nuestra Señora de Andacollo / Nuestra Señora del Rosario de Andacollo.

IDs diferentes:

| Catálogo | Contenido |
|---|---|
| `nuestra-senora-de-las-lajas` | `nuestra-senora-del-rosario-de-las-lajas` |
| `virgen-del-valle` | `nuestra-senora-del-valle` |
| `virgen-de-chiquinquira-de-maracaibo` | `nuestra-senora-del-rosario-de-chiquinquira-de-maracaibo` |
| `virgen-del-cisne` | `nuestra-senora-de-el-cisne` |
| `virgen-de-andacollo` | `nuestra-senora-del-rosario-de-andacollo` |
| `virgen-de-montserrat` | `nuestra-senora-de-montserrat` |
| `virgen-del-rocio` | `nuestra-senora-del-rocio` |

No renombrar archivos ni IDs todavía. Buscar primero usos en navegación, favoritos, progreso local, enlaces, pruebas y datos persistidos. El nombre visible puede normalizarse independientemente del identificador estable.

## 5. Registros sin rango

- San Expedito.
- Beata Clara Fey.
- Beata Chiara Luce Badano.
- Beato Michael McGivney.
- Beato Padre Marianito.
- Beato Ceferino Namuncurá.
- Beata Ana de los Ángeles Monteagudo.
- Beata Laura Vicuña.
- Beata Guadalupe Ortiz de Landázuri.
- Beato Fulton J. Sheen.
- Nuestra Señora de los Desamparados.
- Virgen del Rocío.
- Divina Misericordia.
- Espíritu Santo.
- Sagrado Corazón de Jesús.
- Divino Niño Jesús.
- Señor de los Milagros de Buga.

La ausencia puede ser correcta para devociones y advocaciones cuya celebración pública no equivale a un grado litúrgico. Para santos y beatos hay que investigar calendario y jurisdicción. No rellenar rangos para silenciar advertencias.

## 6. Etiquetas no normalizadas

- Santa Bernardita Soubirous: `Memoria (Francia)`.
- San Roque: `Memoria libre según calendario local`.
- La Purísima: `Devoción popular`.

La jurisdicción debe representarse en `scope`; el rango debe usar un valor controlado solo si hay evidencia; una devoción popular debe modelarse como evento devocional, no como grado litúrgico.

## 7. Rango presente solo en un lado

La ejecución identificó el rango presente solo en catálogo para Santa Filomena y estas advocaciones: Luján, Coromoto, Suyapa, Caridad del Cobre, El Quinche, Caacupé, La Merced, Altagracia, Copacabana, Santa María la Antigua, Reina de la Paz, Nuestra Señora de los Ángeles, La Purísima, Inmaculada Concepción, Divina Providencia, Virgen de los Treinta y Tres, El Pilar, Almudena, Candelaria, Las Lajas, Valle, Chiquinquirá de Maracaibo, Cisne, Andacollo, Covadonga, Montserrat, Perpetuo Socorro y Dulce Espera.

La advertencia no demuestra que el rango del catálogo sea correcto ni que el contenido deba duplicarlo. Comprobar la semántica y la fuente de cada registro.

## 8. Plan de resolución

1. Mapear usos de los siete IDs distintos; decidir si son alias permanentes o deuda de nomenclatura.
2. Documentar regla, fuente, ámbito y años de prueba de Desamparados y Rocío.
3. Investigar primero Guadalupe y luego rangos presentes solo en catálogo.
4. Acordar nombres de presentación sin alterar automáticamente IDs.
5. Resolver cada advertencia con evidencia enlazada y pruebas de regresión.

## 9. Límites

- No se consultaron fuentes externas para adjudicar rangos o fechas.
- No se modificaron los 119 registros, sus IDs ni archivos de contenido.
- No se alteró programación de novenas, UI ni Service Worker.
- Las 67 advertencias son diferencias técnicas, no 67 errores confirmados.
