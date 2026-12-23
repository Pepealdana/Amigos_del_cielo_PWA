# Registro central de fuentes del calendario — B2.4

## Objetivo
Crear una referencia documental única para las fuentes que sustentan fechas, reglas móviles, ámbitos y rangos de los eventos de calendario. El registro separa la evidencia de los datos que consume la interfaz.

## Modelo propuesto
El esquema `docs/schemas/calendar-source.schema.json` define cada fuente con:
- **Identidad estable:** `id` independiente del título de la página.
- **Descripción:** título y entidad editora/publicadora.
- **Autoridad:** Santa Sede, conferencia episcopal, diócesis, orden religiosa, autoridad civil u otras.
- **Ámbito:** universal, nacional, particular, diocesano, local, devocional, civil o desconocido, con jurisdicción explícita.
- **Localización:** URL, idioma, fecha de publicación cuando esté disponible y fecha de consulta.
- **Evidencia:** tipo de documento y qué respalda (fecha, regla, rango, ámbito, nombre o práctica devocional).
- **Estado:** verificada, requiere revisión, sustituida o no disponible.
- **Trazabilidad:** `supersedes` permite registrar reemplazos sin borrar historial.

## Reglas editoriales
1. Una fuente no es universal solo por ser una página de una institución católica.
2. Autoridad y ámbito se describen por separado: una diócesis puede publicar una fuente local, no universal.
3. Una fuente puede respaldar una fecha sin respaldar el rango.
4. No asignar estado `verified` sin indicar qué afirmación concreta respalda.
5. Fecha de consulta no equivale a fecha de publicación.
6. Fuentes inaccesibles se conservan como `unavailable`; no se reemplazan silenciosamente.
7. Los IDs de fuentes son estables aunque cambie la URL o el título.
8. No convertir automáticamente textos libres `sources` en evidencia verificada.

## Relación futura con calendarEvents
Los `sourceIds` de un evento deben apuntar a IDs existentes. La validación futura debe comprobar existencia, atributo respaldado, compatibilidad de ámbito y que un rango solo se acepte cuando la fuente respalde explícitamente `liturgical-rank`. Fuentes devocionales no prueban por sí solas un grado litúrgico.

Una fuente puede respaldar varios eventos y un evento puede tener varias fuentes.

## Migración gradual
1. Crear el registro y validar estructura.
2. Incorporar solo fuentes identificadas y revisadas.
3. Resolver primero Guadalupe y las reglas móviles de Desamparados y Rocío.
4. Añadir `sourceIds` a eventos piloto sin eliminar `sources` heredado.
5. Validar referencias y compatibilidad de ámbito.
6. Retirar textos libres solo tras migrar consumidores y registros.

## Límites
Este PR incorpora tres fuentes con estado `verified` limitado a los atributos enumerados en `supports`. No adjudica rangos adicionales ni modifica fechas del catálogo o novenas, y no altera runtime ni Service Worker.


## Registro piloto incorporado

El archivo `data/calendar-sources.json` contiene tres fuentes iniciales:
- Decreto de la Santa Sede para Guadalupe en América (12 de diciembre y grado de fiesta, con excepciones particulares).
- Publicación oficial de la Archidiócesis de Valencia para la fecha litúrgica de Desamparados.
- Referencia histórica publicada por la Diócesis de Huelva para el lunes de Pentecostés en la tradición del Rocío.

El estado `verified` acredita el documento y los atributos enumerados en `supports`; no certifica afirmaciones que la fuente no contiene ni amplía automáticamente su jurisdicción. En particular, la fuente del Rocío se clasifica como referencia devocional/histórica y no como prueba de rango litúrgico universal.


La unicidad de `sources[].id` se comprueba en el validador de datos de la aplicación. JSON Schema Draft 2020-12 `uniqueItems` compara objetos completos y no garantiza unicidad de una propiedad concreta; por eso no se usa como sustituto de esa comprobación.


## Primeras referencias desde eventos de calendario

La primera vinculación de fuentes se limita a dos casos:

- **Guadalupe:** el evento litúrgico del 12 de diciembre referencia el decreto de la Santa Sede. El rango del catálogo se alinea con el valor `Fiesta` que ya contiene el archivo de novena y que respalda el decreto. Se conserva el alcance particular continental y no se extrapolan concesiones de solemnidad.
- **Rocío:** el evento devocional del lunes de Pentecostés referencia la fuente histórica de la Diócesis de Huelva. No se atribuye rango litúrgico (`rank: null`).

Cada evento mantiene `schedulesNovena: true` para conservar la programación existente. Los metadatos se duplican en catálogo y contenido para que los consumidores que leen cualquiera de las dos representaciones mantengan la misma información.


## Caso piloto B2.6: Nuestra Señora de los Desamparados

Se separan dos eventos que no deben confundirse:

- **Fiesta litúrgica propia:** sábado anterior al segundo domingo de mayo, en el ámbito de la Archidiócesis de Valencia. Se vincula a la publicación oficial diocesana `archdiocese-valencia-desamparados-liturgical-date`. No se asigna rango en este registro porque la fuente incorporada documenta la regla y el ámbito, pero no se usa aquí como prueba suficiente de rango.
- **Celebración pública:** segundo domingo de mayo en el municipio de València. Se vincula a la página municipal `valencia-city-desamparados-second-sunday-may`, que respalda la fecha pública local.

La novena sigue programándose con el evento público dominical (`schedulesNovena: true`); la fiesta litúrgica del sábado se muestra en el calendario, pero no desplaza la fecha de programación existente. Se elimina el valor heredado `liturgicalRank: "Solemnidad"` del contenido porque no estaba respaldado por la fuente asociada en este caso.

La regla técnica usa `nth-weekday` con domingo = 0, segunda ocurrencia de mayo y desplazamiento de -1 día para el sábado litúrgico. El evento público usa la misma ocurrencia sin desplazamiento.


## Auditoría B2.7

La revisión de cinco advocaciones marianas se documenta en `docs/auditoria-mariana-b27.md`. Se incorporan las fuentes en `data/calendar-sources.json`, manteniendo explícitos sus ámbitos y los límites de lo que respaldan.


## Normalización B2.9.4 — rango, ámbito y devoción (2026-12-23)

- **Santa Bernardita Soubirous:** se elimina `Memoria (Francia)` de `liturgicalRank`. La página institucional de la Iglesia en Francia respalda la conmemoración del 18 de febrero, pero no declara el grado litúrgico. Se registra como evento devocional de ámbito particular francés, con rango nulo. El Santuario de Lourdes documenta además el 16 de abril como aniversario de su muerte; esa fecha no sustituye la programación de la novena.
- **San Roque:** se elimina `Memoria libre según calendario local` de `liturgicalRank`. La etiqueta mezclaba un grado con un ámbito indeterminado y no se dispone aquí de una fuente que permita adjudicar un rango concreto. Se conserva el 16 de agosto y la información territorial existente; la ausencia de rango queda deliberadamente explícita.
- **La Purísima:** se elimina `Devoción popular` de `liturgicalRank` y se registra la celebración nicaragüense del 8 de diciembre como evento `devotional`, con rango nulo. El Ángelus de la Santa Sede del 8 de diciembre de 2024 respalda la práctica devocional y su contexto nicaragüense, no un grado litúrgico independiente. La solemnidad universal de la Inmaculada Concepción permanece en su ficha propia.

Los eventos y sus `sourceIds` se replican en catálogo y contenido para conservar la paridad. Se mantiene exactamente un evento programador de novena por contenido publicado. No se asignan rangos a los 17 registros que carecen de ellos.


## Auditoría territorial B2.9.5 — Señor de los Milagros del Perú (2026-12-23)

- Se separa la conmemoración devocional del 28 de octubre, documentada por la Conferencia Episcopal Peruana en el ámbito nacional, del rango litúrgico utilizado por la Arquidiócesis de Lima.
- La fuente del Arzobispado de Lima denomina solemnidad a la celebración en su jurisdicción. El rango `Solemnidad` queda asociado únicamente al evento diocesano de Lima; no se conserva como rango global del registro nacional.
- El evento devocional nacional conserva `schedulesNovena: true`. El evento litúrgico de Lima se muestra en calendario, pero no programa una segunda novena.
- Se replica exactamente el mismo arreglo `calendarEvents` en catálogo y contenido.

La evidencia consultada no permite inferir que el rango de Lima rija automáticamente en todas las diócesis del Perú. Las celebraciones de otras jurisdicciones quedan pendientes de documentación particular.


## Auditoría territorial B2.9.5 — Colombia (grupo 1, 2026-12-23)

- **San Pedro Claver:** 9 de septiembre, memoria obligatoria en el Calendario Litúrgico Propio de Colombia.
- **Santa Laura Montoya:** 21 de octubre, memoria obligatoria en Colombia. No se eleva a fiesta nacional: la fuente explica que la solicitud de ese grado no fue aprobada.
- **Nuestra Señora del Rosario de Chiquinquirá:** 9 de julio, fiesta y patrona de Colombia.
- Se registra una fuente primaria de la Conferencia Episcopal de Colombia, cuyo artículo explica la aprobación del calendario propio por el Episcopado y su confirmación por la Santa Sede.
- Los rangos se retiran de `feast` global y quedan asociados exclusivamente a eventos `particular` de Colombia. Catálogo y contenido replican los mismos eventos; cada uno conserva un único evento programador de novena.

## Auditoría territorial B2.9.5 — Colombia (devociones, grupo 2, 2026-12-23)

- **Divino Niño Jesús:** se tipifica la fiesta patronal del Santuario del 20 de Julio como evento devocional local, el primer domingo de septiembre. Se usa la regla `nth-weekday` (primer domingo); no se le atribuye rango litúrgico ni se convierte el 20 de julio en fecha de la fiesta patronal.
- **Señor de los Milagros de Buga:** se registra el evento devocional local del 14 de septiembre, sin rango litúrgico propio. La fecha coincide con la Exaltación de la Santa Cruz, celebración universal distinta; no se duplica ni se atribuye su rango a la devoción de Buga.
- La documentación de las rogativas extraordinarias que se realizan cada siete años no se modela como recurrencia anual. La devoción mensual del día 14 tampoco se incorpora en esta fase porque el modelo actual no tiene una regla de recurrencia mensual.
- Ambos eventos conservan exactamente un selector `schedulesNovena: true` y se replican sin diferencias entre catálogo y contenido.

## Auditoría territorial B2.9.5 — Chile (grupo 1, 2026-12-23)

- **Beata Laura Vicuña:** 22 de enero, memoria libre en el Calendario Litúrgico propio de Chile.
- **Santa Teresa de Jesús de los Andes:** 13 de julio, fiesta propia de Chile.
- **San Alberto Hurtado:** 18 de agosto, memoria obligatoria en Chile. Se elimina el rango global del campo heredado y se conserva en el evento de ámbito particular chileno.
- **Nuestra Señora del Carmen:** 16 de julio, solemnidad en todo Chile, respaldada por el decreto de la Santa Sede Prot. 454/08/L, de 6 de mayo de 2008, y por la edición 2024 del Calendario Litúrgico propio de Chile.
- Se detectó una ficha institucional de iglesia.cl consultada que todavía presenta el 16 de julio como memoria y traslada la solemnidad al último domingo de septiembre. Se registra como fuente en revisión, no se vincula al calendario activo y no prevalece frente al decreto de 2008 y la edición 2024 aprobada por la CECh y confirmada por la Santa Sede.
- Los cuatro nuevos eventos se limitan a Chile mediante scope particular y no propagan sus rangos al calendario universal. Además, se conserva el evento diocesano ya existente de Nuestra Señora de Andacollo. Catálogo y contenido replican los mismos eventos y cada novena conserva un único selector programador.


## Auditoría territorial B2.9.5 — México (grupo 1, 2026-12-23)

- **Nuestra Señora de Guadalupe:** 12 de diciembre, solemnidad de precepto en México según las normas complementarias de la CEM sobre el canon 1246 §2. Se conserva el evento americano de rango Fiesta, pero se desactiva su selector de novena para que el evento nacional mexicano sea el único que programe la novena.
- **San Juan Diego:** 9 de diciembre, Memoria en el Calendario Litúrgico-Pastoral 2023-2024 elaborado, revisado y aprobado por la Comisión Episcopal para la Pastoral Litúrgica de México.
- Los rangos se retiran de los campos globales heredados y se asocian a eventos particulares de México (MX), sin propagarlos al calendario universal.
- Catálogo y contenido replican exactamente los eventos; cada novena conserva un único selector `schedulesNovena: true`.
- No se modifica todavía el rango de San José Sánchez del Río: la edición nacional consultada no contiene una entrada para él y la evidencia encontrada no basta para adjudicar un rango nacional.

## Auditoría territorial B2.9.5 — Ecuador (grupo 1, 2026-12-23)

- **Santa Mariana de Jesús:** 26 de mayo, Fiesta según comunicado oficial de la Arquidiócesis de Quito. El evento se limita al ámbito diocesano de Quito; no se atribuye rango nacional sin calendario propio ecuatoriano oficial que lo confirme.
- Se retira el rango heredado de `feast.liturgicalRank` y se conserva como rango del evento particular diocesano, respaldado por la fuente registrada.
- Catálogo y contenido replican el mismo evento y conservan un único selector `schedulesNovena: true`.
- **Nuestra Señora de El Quinche:** se conserva en revisión. La fecha del 21 de noviembre aparece en fuentes devocionales, pero falta una fuente eclesiástica primaria consultada que determine el rango y el alcance litúrgico; no se crea evento tipado todavía.
- **Nuestra Señora de El Cisne:** se conserva en revisión. La Diócesis de Loja documenta la devoción y la romería de agosto, pero no se atribuye un rango litúrgico ni se confunde la fecha devocional con la solemnidad universal de la Asunción.

## Auditoría territorial B2.9.5 — México (grupo 2, 2026-12-23)

- **San José Sánchez del Río:** 10 de febrero, Memoria según la Agenda Litúrgica 2023-2024 de la Arquidiócesis de Guadalajara, con celebración alternativa de Santa Escolástica.
- El rango se limita al ámbito particular de la Arquidiócesis de Guadalajara (MX); no se generaliza como rango nacional mexicano.
- Se retira el rango heredado del campo global `feast.liturgicalRank` y se asocia exclusivamente al evento diocesano.
- Catálogo y contenido replican exactamente el evento y mantienen un único selector `schedulesNovena: true`.


### Nota de alcance — San José Sánchez del Río

La revisión comparada de las agendas de Guadalajara detectó una precisión histórica que se conserva para evitar extrapolaciones: la edición 2021-2022 indicaba que la Memoria se celebraba únicamente donde se conservaban reliquias de su cuerpo; las ediciones 2023-2024 y 2025-2026 incluyen el 10 de febrero como Memoria alternativa a Santa Escolástica. Por ello, el registro de esta auditoría se basa en las ediciones posteriores y queda limitado al calendario particular de la Arquidiócesis de Guadalajara. No se presenta como rango nacional mexicano ni como celebración universal.

### Registro revisado sin nuevo evento — Beata Guadalupe Ortiz de Landázuri

La ficha mantiene el 18 de mayo como fecha de celebración y documenta su vínculo histórico y devocional con México. No se crea un evento litúrgico territorial mexicano: las fuentes de la Santa Sede disponibles documentan la beatificación celebrada el 18 de mayo de 2019, pero no acreditan un rango propio nacional o diocesano mexicano. El vínculo biográfico con México, por sí solo, no justifica alterar el calendario.


## Revisión documental — Nuestra Señora de El Quinche y Nuestra Señora de El Cisne (2026-12-23)

- **Nuestra Señora de la Presentación de El Quinche:** se registra el 21 de noviembre como celebración devocional del ámbito de la Arquidiócesis de Quito, respaldada por publicaciones oficiales de 2021 y 2023. No se asigna rango litúrgico técnico porque las fuentes documentan la fiesta y su fecha, pero no un grado del calendario.
- **Nuestra Señora de El Cisne:** se elimina el rango global heredado `Memoria`. El 15 de agosto se conserva como fecha actual de la ficha de novena, limitada a la práctica devocional que menciona la fuente diocesana; no se presenta como fiesta litúrgica general.
- Se añaden dos conmemoraciones devocionales diocesanas de El Cisne: inicio de la romería el 17 de agosto y aniversario de la aparición el 12 de octubre. Ninguna recibe rango litúrgico.
- El evento del 15 de agosto conserva `schedulesNovena: true` para no desplazar la programación existente. Los eventos del 17 de agosto y 12 de octubre son informativos y no programan una segunda novena.
- Catálogo y contenido replican exactamente los mismos arreglos `calendarEvents`; cada advocación mantiene un único selector `schedulesNovena: true`.
- Las fuentes de Quito se limitan a la Arquidiócesis de Quito; las fuentes de El Cisne se limitan a la práctica devocional de Loja o a la Diócesis de Loja. No se extrapolan rangos al calendario nacional de Ecuador.
