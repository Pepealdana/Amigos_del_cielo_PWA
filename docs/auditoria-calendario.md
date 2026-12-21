# Auditoría de fechas y calendario — Bloque B

**Rama de integración:** main  
**Service Worker:** amigos-del-cielo-v362  
**Última revisión técnica:** 4 de diciembre de 2026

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
