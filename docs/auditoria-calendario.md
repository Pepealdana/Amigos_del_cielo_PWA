# Auditoría de fechas y calendario — Bloque B

**Rama de integración:** main  
**Service Worker:** amigos-del-cielo-v487  
**Última revisión técnica:** 21 de diciembre de 2026

## Criterio de verificación

Se distinguen tres tipos de datos que no deben mezclarse:

1. **Celebración litúrgica universal o propia:** fecha y grado conforme al Calendario Romano General o al calendario particular aprobado.
2. **Celebración regional o diocesana:** fecha y grado según el calendario regional, nacional o local que corresponda.
3. **Fecha devocional o de romería:** fecha tradicional de una advocación o celebración popular. No se debe asignar automáticamente un grado litúrgico.

La Conferencia Episcopal de Colombia explica que los calendarios particulares contienen celebraciones propias armonizadas con el calendario general y publica los cambios del Propio de los Santos de Colombia, confirmado por la Santa Sede el 9 de noviembre de 2023 (Prot. n. 190/23).

## Correcciones respaldadas por la Conferencia Episcopal de Colombia

| Registro | Fecha | Dato anterior | Dato verificado |
|---|---|---|---|
| San Pedro Claver | 9 de septiembre | Memoria | Memoria obligatoria |
| Santa Laura Montoya | 21 de octubre | Fiesta en Colombia | Memoria obligatoria |
| Nuestra Señora del Rosario de Chiquinquirá | 9 de julio | Memoria | Fiesta |

Se actualizaron tanto los catálogos maestros como los datos de contenido correspondientes para mantener consistencia entre las fuentes que consume la aplicación.

La CEC también aclara que:
- La fiesta de Nuestra Señora del Rosario de Chiquinquirá se celebra el 9 de julio en Colombia.
- San Pedro Claver se celebra el 9 de septiembre.
- Santa Laura Montoya se celebra el 21 de octubre como memoria obligatoria.
- Santa Rosa de Lima, Santo Toribio de Mogrovejo y Nuestra Señora de Guadalupe pertenecen al calendario regional de América Latina y no al Propio nacional colombiano.
- San Felipe y Santiago se celebran el 4 de mayo en Colombia, por concurrir con la Exaltación de la Santa Cruz el 3 de mayo.

## Nuestra Señora del Rocío

La Romería de Nuestra Señora del Rocío tiene su momento central en torno a Pentecostés y la procesión de la imagen se realiza en la madrugada del Lunes de Pentecostés. El Decreto 105/2023 de la Junta de Andalucía documenta esa fecha y su relación con el calendario litúrgico.

Regla de cálculo incorporada:
- Domingo de Pascua: fecha calculada mediante el algoritmo gregoriano.
- Pentecostés: Domingo de Pascua + 49 días.
- Lunes de Pentecostés: Domingo de Pascua + 50 días.
- Inicio de la novena de nueve días: festividad − 8 días.

El catálogo de Nuestra Señora del Rocío declara ahora `type: "lunes-pentecostes"` y `movable: true`. El motor de fechas resuelve esta regla explícitamente.

**Ejemplo 2026:** Pentecostés cae el 24 de mayo; el Lunes de Pentecostés es el 25 de mayo; la novena comienza el 17 de mayo.

No debe confundirse la celebración devocional del Rocío con la memoria litúrgica universal de la Bienaventurada Virgen María, Madre de la Iglesia, que también se celebra el lunes después de Pentecostés.

## Comportamiento incorporado en Inicio

- La tarjeta principal identifica la celebración correspondiente al día actual entre las categorías publicadas.
- Si coinciden varias celebraciones, se ordenan por el rango litúrgico disponible; no se elimina ninguna.
- Se presenta una lista de las demás celebraciones del día.
- Se presenta una agenda de novenas en curso y de aquellas cuyo inicio está dentro de los próximos ocho días.
- El cálculo de una novena de nueve días que termina en la festividad usa ocho días de diferencia entre inicio y final.
- La agenda muestra «Comienza hoy», «Comienza en N días» o «En curso · Día N de 9».
- Se usa diferencia de días de calendario en UTC para evitar errores por cambios de horario estacional.
- La apertura de una novena se vincula al identificador del registro del catálogo.

## Pruebas añadidas

- Resolución del Lunes de Pentecostés de 2026: 25 de mayo.
- Inicio de la novena del Rocío de 2026: 17 de mayo.
- Día 9 de la novena: 25 de mayo.
- Renderizado de la agenda de novenas en Inicio.

## Fuentes consultadas

- Conferencia Episcopal de Colombia, «Nueva edición del Calendario Litúrgico Propio de Colombia» (30 de noviembre de 2023): https://www.cec.org.co/index.php/sistema-informativo/mar-adentro-blog/nueva-edicion-del-calendario-liturgico-propio-de-colombia
- Junta de Andalucía, Decreto 105/2023, de 9 de mayo, inscripción de la Romería de Nuestra Señora del Rocío en el Catálogo General del Patrimonio Histórico Andaluz: https://www.juntadeandalucia.es/boja/2023/89/53
- Santa Sede, Decreto sobre la celebración de la Bienaventurada Virgen María, Madre de la Iglesia en el Calendario Romano General (11 de febrero de 2018): https://press.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20180211_decreto-mater-ecclesiae_sp.html

## Alcance pendiente

Esta revisión no equivale a una certificación individual de los 119 registros del catálogo. Las fechas devocionales, fiestas patronales y calendarios de otros países deben contrastarse con fuentes oficiales propias antes de normalizar sus grados o mover celebraciones. La aplicación debe conservar el ámbito territorial y la fuente de cada dato.


## Verificación complementaria de fechas — 21 de diciembre de 2026

Esta pasada contrasta fechas de celebración con fuentes de las Iglesias locales, órdenes religiosas y entidades eclesiales correspondientes. Una fecha documentada en un calendario particular no se convierte automáticamente en fecha universal ni autoriza a asignar un rango litúrgico fuera de ese ámbito.

| Registro | Fecha contrastada | Alcance de la fuente | Resultado |
|---|---|---|---|
| Beata Guadalupe Ortiz de Landázuri | 18 de mayo | Opus Dei: memoria litúrgica propia, aniversario de su primera comunión | **Corregido el catálogo maestro:** estaba en 16 de mayo, mientras que su ficha de novena y la fuente eclesial indican 18 de mayo. |
| Beata Chiara Luce Badano | 29 de octubre | Movimiento de los Focolares: fecha litúrgica establecida para su memoria | Fecha confirmada; no se asigna rango en el catálogo. |
| Beata Laura Vicuña | 22 de enero | Iglesia de Chile: celebración de la beata y fiesta litúrgica local | Fecha confirmada; no se asigna rango universal. |
| Beato Michael J. McGivney | 13 de agosto | USCCB: calendario de santos y beatos de Estados Unidos | Fecha confirmada para el calendario estadounidense; no se extrapola a Colombia. |
| Beato Fulton J. Sheen | 9 de diciembre | USCCB: calendario de santos y beatos de Estados Unidos | Fecha confirmada para el calendario estadounidense; no se extrapola a Colombia. |
| Beata Clara Fey | 8 de mayo | Congregación de las Hermanas del Niño Jesús Pobre: propio litúrgico de la congregación | Fecha confirmada en su ámbito congregacional; no se asigna rango universal. |
| Beata Ana de los Ángeles Monteagudo | 10 de enero | Orden de Predicadores: propio dominicano | Fecha confirmada en el calendario dominicano; no se asigna rango universal. |

### Corrección aplicada

El registro `beata-guadalupe-ortiz-de-landazuri` en `data/catalog/beatos.json` queda con `day: 18`, `month: 5` y `text: "18 de mayo"`, en concordancia con `data/beata-guadalupe-ortiz-de-landazuri.json`. La fuente del Opus Dei identifica el 18 de mayo como su memoria litúrgica.

### Fuentes de esta pasada

- Opus Dei, dossier informativo de Guadalupe Ortiz de Landázuri: https://opusdei.org/es-sv/article/dossier-informativo-prensa-guadalupe-ortiz-landazuri
- Opus Dei, categoría de Guadalupe Ortiz de Landázuri (menciona expresamente el 18 de mayo como memoria litúrgica): https://opusdei.org/es-es/category/causas-de-canonizacion/guadalupe-ortiz-de-landazuri/
- Movimiento de los Focolares, «29 de octubre: fiesta litúrgica de la Beata Chiara Badano»: https://www.focolare.org/es/29-de-octubre-fiesta-liturgica-de-la-beata-chiara-badano/
- Conferencia Episcopal de Chile, «Causas de los Santos — Beata Laura Vicuña»: https://www.iglesia.cl/santidad/beata_laura_vicuna.php
- Conferencia Episcopal de Chile, «Laura Vicuña es ejemplo de misericordia» (menciona expresamente su fiesta litúrgica el 22 de enero): https://www.iglesia.cl/30026-laura-vicuna-es-ejemplo-de-misericordia.html
- Conferencia Episcopal de Estados Unidos (USCCB), «U.S. Saints and Blesseds»: https://www.usccb.org/committees/evangelization-catechesis/us-saints-and-blesseds
- Hermanas del Niño Jesús Pobre, propio litúrgico de la Beata Clara Fey: https://clara-fey.de/export/sites/clara-fey/.galleries/downloads/Clara-vom-Armen-Kinde-Jesus.pdf
- Orden de Predicadores, «Beata Ana de los Ángeles Monteagudo»: https://www.dominicos.org/predicacion/evangelio-del-dia/10-1-2018/beata-ana-de-los-angeles-monteagudo/

### Pendiente de esta auditoría

- Los 17 registros que carecen de `liturgicalRank` siguen sin rango asignado. Las fuentes consultadas aquí confirman fechas y ámbitos, no una clasificación universal para todos ellos.
- La verificación documental de San Expedito, Beato Padre Marianito, Beato Ceferino Namuncurá y Nuestra Señora de los Desamparados se completó en las secciones siguientes. Beata Guadalupe Ortiz tiene la fecha corregida; queda pendiente determinar si se debe modelar su calendario propio. Siguen pendientes Nuestra Señora del Rocío, Divina Misericordia, Espíritu Santo, Sagrado Corazón de Jesús, Divino Niño Jesús y Señor de los Milagros de Buga.
- No se cambia el rango litúrgico ni se universaliza una celebración propia sin aprobación o fuente competente.

## Verificación complementaria — San Expedito, Padre Marianito y Ceferino Namuncurá

**Fecha de revisión:** 21 de diciembre de 2026.

| Registro | Fecha del catálogo | Evidencia consultada | Dictamen |
|---|---|---|---|
| San Expedito | 19 de abril | La Parroquia San Bartolomé Apóstol, de la Arquidiócesis de Bogotá, lo presenta el 19 de abril, pero advierte expresamente que no aparece en el calendario litúrgico actual. | Se conserva el 19 de abril únicamente como fecha tradicional/devocional asociada a su veneración. No se registra como memoria, fiesta ni solemnidad del calendario litúrgico vigente; no se asigna rango. |
| Beato Padre Marianito (Mariano de Jesús Euse Hoyos) | 13 de julio | Las Ayudas Litúrgicas 2026 de la Arquidiócesis de Medellín incluyen expresamente la «Memoria del Beato Mariano de Jesús Eusse Hoyos» el lunes 13 de julio de 2026. La Diócesis de Santa Rosa de Osos también identifica el 13 de julio como día festivo en su página institucional. | Fecha de 13 de julio confirmada para el ámbito eclesial colombiano/local documentado. No se infiere un rango universal ni se cambia el dato del catálogo. |
| Beato Ceferino Namuncurá | 26 de agosto | La Congregación Salesiana (SDB) indica expresamente «Celebración litúrgica el 26 de agosto»; la Familia Salesiana también publica su festividad en esa fecha. | Fecha confirmada en el ámbito salesiano. No se asigna rango universal sin fuente del calendario particular competente. |

### Discrepancia que debe permanecer visible: Padre Marianito

La página institucional de la Diócesis de Santa Rosa de Osos presenta en su encabezado biográfico las fechas «14 OCT 1845 — 27 ENE 1926» y más abajo señala expresamente «Fiesta litúrgica: 27 de enero»; sin embargo, también identifica el 13 de julio como día festivo. Por tanto, la fuente diocesana contiene una discrepancia tanto biográfica como litúrgica. Las Ayudas Litúrgicas 2026 de la Arquidiócesis de Medellín sitúan la memoria del Beato Mariano de Jesús Eusse Hoyos el 13 de julio. Se conserva esa fecha en el catálogo por el respaldo del material litúrgico de 2026, pero se deja constancia explícita de que la página diocesana también afirma el 27 de enero como fiesta litúrgica. Esta contradicción requiere aclaración de la autoridad eclesiástica competente; no debe ocultarse ni resolverse por inferencia.

### Criterio aplicado a San Expedito

La fuente parroquial de la Arquidiócesis de Bogotá sirve para documentar la veneración y la fecha tradicional del 19 de abril, pero también advierte que no figura en el calendario litúrgico actual. Por ello, la aplicación no debe presentar esa fecha como celebración litúrgica oficial ni asignarle un rango. La fecha se conserva como referencia devocional mientras se completa la normalización del modelo de eventos.

### Fuentes consultadas

- Arquidiócesis de Bogotá, Parroquia San Bartolomé Apóstol, «Santo 19 de abril de 2021 — San Expedito Mártir»: https://pmadreadmirable.arquibogota.org.co/centro-de-informacion/articulos/santo-19-de-abril-de-2021
- Arquidiócesis de Medellín, «Ayudas Litúrgicas — Ciclo A 2026», sección «Memoria del Beato Mariano de Jesús Eusse Hoyos», lunes 13 de julio de 2026: https://arqmedellin.co/wp-content/uploads/2025/11/Ayudas-Liturgicas-2026.pdf
- Diócesis de Santa Rosa de Osos, «Beato Padre Marianito»: https://dsro.org/beato-padre-marianito/
- Congregación Salesiana (SDB), «C. Namuncurà»: https://www.sdb.org/es/Santidad_Salesiana/Beatos/C__Namuncur%C3%A0
- Salesianos SMX, «La Familia Salesiana celebra la festividad del Beato Ceferino Namuncurá»: https://www.salesianos.edu/la-familia-salesiana-celebra-la-festividad-del-beato-ceferino-namuncur/

### Resultado de esta pasada

- Las tres fechas del catálogo se conservan: no se detectó motivo suficiente para modificar día o mes.
- San Expedito queda expresamente diferenciado como fecha devocional, no como celebración del calendario litúrgico vigente.
- La fecha de Padre Marianito queda respaldada para el ámbito local documentado, pero se registra la inconsistencia biográfica de la página diocesana.
- Ceferino Namuncurá queda confirmado en el calendario salesiano.
- No se asignan rangos litúrgicos nuevos.



## Verificación complementaria — Nuestra Señora de los Desamparados

**Fecha de revisión:** 21 de diciembre de 2026.

| Elemento | Dato encontrado | Fuente / alcance | Dictamen |
|---|---|---|---|
| Fecha litúrgica propia de Valencia | Sábado anterior al segundo domingo de mayo | Síntesis histórica publicada por el Arzobispado de Valencia. La misma fuente identifica a la Virgen de los Desamparados como patrona principal de la ciudad y de la región valenciana, e indica que los textos litúrgicos propios fueron aprobados por la Santa Sede el 4 de mayo de 1983. | Esta es la fecha descrita expresamente como fiesta litúrgica en la fuente eclesiástica consultada. |
| Fiesta pública / celebración diocesana | Segundo domingo de mayo | El Boletín Oficial del Arzobispado de Valencia del 12 de mayo de 2024 indica que la Archidiócesis celebró ese domingo la fiesta de su patrona, coincidiendo con la Solemnidad de la Ascensión. El programa oficial de actos de 2024 también distribuye celebraciones entre el sábado 11 y el domingo 12 de mayo. | El segundo domingo corresponde a la celebración pública y pastoral documentada. En 2024, el boletín diocesano confirma que se celebró el domingo 12 de mayo, coincidiendo con la Solemnidad de la Ascensión; no se afirma aquí que la fecha pública se traslade o varíe por esa coincidencia. |
| Rango litúrgico | La ficha JSON declara `liturgicalRank: "Solemnidad"`; el catálogo maestro no declara rango. | La síntesis diocesana consultada confirma la existencia de una fiesta litúrgica propia, pero no identifica explícitamente su grado como solemnidad. | No queda acreditado el grado «Solemnidad» con las fuentes reunidas en esta pasada. No universalizar ni replicar ese rango hasta verificar el calendario particular aprobado y sus normas. |

### Impacto en los datos actuales

- `data/nuestra-senora-de-los-desamparados.json` registra `text: "Segundo domingo de mayo"`, `movable: true` y `liturgicalRank: "Solemnidad"`.
- `data/catalog/maria.json` conserva «Segundo domingo de mayo» como fecha móvil, pero no declara un rango litúrgico.
- El motor de fechas resuelve reglas como «segundo domingo de [mes]», por lo que el cálculo actual es técnicamente consistente con el texto almacenado. El problema detectado es de cobertura del modelo: la propiedad `feast` contiene únicamente la fecha dominical de la celebración pública; la fecha litúrgica propia del sábado no está representada ni puede programarse como evento separado mediante el modelo actual.
- No se modifica la fecha ni el rango en esta pasada. Antes de cambiar el comportamiento de la agenda debe definirse cómo añadir un evento separado para la fecha litúrgica propia, conservando la celebración pública dominical que actualmente programa `feast`.

### Fuentes consultadas

- Arzobispado de Valencia, *La Iglesia en Valencia. Síntesis histórica*, sección de calendario propio: https://www.archivalencia.org/wp-content/uploads/2021/09/Libro-LaIglesiaenValencia.pdf
- Boletín Oficial del Arzobispado de Valencia, mayo de 2024, carta del arzobispo con motivo de la fiesta de la Virgen de los Desamparados (12 de mayo de 2024): https://www.archivalencia.org/wp-content/uploads/2024/07/05-MAYO-2024-_-BOA-_-3495-_-CONSULTA_compressed.pdf
- Arzobispado de Valencia, programa oficial de actos de la fiesta de la Virgen de los Desamparados 2024: https://www.archivalencia.org/wp-content/uploads/2024/05/PROGRAMA-ACTOS-FIESTA-VIRGEN-2024.pdf

### Resultado de esta pasada

- Se identifica una diferencia entre la fecha litúrgica propia publicada por la Archidiócesis (sábado anterior al segundo domingo de mayo) y la celebración pública documentada en domingo. El boletín de 2024 confirma que la celebración pública tuvo lugar el domingo pese a coincidir con la Ascensión; no documenta una regla general de traslado.
- No se cambia el dato actual por inferencia, porque el modelo de datos no separa todavía ambos eventos.
- El rango «Solemnidad» de la ficha requiere una fuente explícita del calendario particular antes de considerarse validado.
- La próxima etapa debe revisar el esquema de eventos y la representación de celebraciones con más de una fecha, sin romper el cálculo de novenas ni el calendario offline.
