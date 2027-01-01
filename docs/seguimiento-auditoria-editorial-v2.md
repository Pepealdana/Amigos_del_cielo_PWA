# Seguimiento de auditoría editorial v2

**Proyecto:** Amigos del Cielo PWA  
**Rama documental:** `editorial/auditoria-lecturas-espirituales-119`  
**PR:** [#243](https://github.com/Pepealdana/Amigos_del_cielo_PWA/pull/243)  
**Corte de seguimiento:** 30 de diciembre de 2026

## Método de trabajo

- Trabajar en bloques de **cuatro novenas**. Cada novena se desarrolla completa (nueve jornadas) y, al terminar, se hace inmediatamente el cotejo transversal contra todas las novenas ya trabajadas antes de comenzar la siguiente.
- No acumular una auditoría transversal general para el final: detectar y corregir repeticiones, duplicados, atribuciones y problemas de pertinencia al cierre de cada santo/devoción.
- Registrar cada jornada como `PROPUESTA_PREPARADA` hasta que el usuario la apruebe expresamente. Preparada no significa aprobada.
- La verificación definitiva de traducciones aceptadas, edición, permisos y derechos de reproducción se realizará cuando todos los textos estén aprobados. Si aparece una duda textual que impida verificar la autenticidad de la cita, se documenta como pendiente de cotejo, sin anticipar la auditoría jurídica final.
- No modificar JSON, servicios ni contenido visible de `main` durante la fase editorial. La implementación técnica se hará cuando la matriz completa esté terminada y aprobada, seguida de pruebas funcionales y de regresión.

## Resumen de avance

| Indicador | Estado |
|---|---:|
| Novenas en el universo de auditoría | 119 |
| Novenas con propuestas preparadas | 36 |
| Novenas restantes | 83 |
| Jornadas previstas | 1.071 |
| Jornadas con propuestas preparadas | 324 |
| Avance de novenas | 30,25 % |
| Aprobaciones editoriales v2 | 0 |
| Bloques completados | 5 |

El porcentaje mide propuestas documentadas, no textos aprobados ni implementados. El conteo se verifica directamente contra las filas del CSV: 36 novenas con nueve jornadas en estado `PROPUESTA_PREPARADA`.

## Registro de bloques

**Nota de integridad:** la tabla histórica que sigue conserva filas de los primeros ocho santos y no refleja por sí sola los 20 registros preparados. El total vigente se obtiene del CSV de 1.071 jornadas y de las actualizaciones individuales documentadas debajo. No utilizar la tabla parcial como resumen cuantitativo. San Juan Bosco ya estaba preparado en el CSV antes del inicio de esta continuación; por eso el siguiente elemento real del catálogo es Santa Rita de Casia.

| Bloque | Novena | Jornadas | Propuesta | Cotejo transversal | Aprobación editorial |
|---:|---|---:|---|---|---|
| 1 | San José | 9/9 | Preparada | Realizado; correcciones registradas | Pendiente |
| 1 | San Antonio de Padua | 9/9 | Preparada | Realizado; repetición D1/D5 corregida | Pendiente |
| 1 | San Agustín de Hipona | 9/9 | Preparada | Realizado; atribución D5 corregida y pendientes documentados | Pendiente |
| 1 | San Benito Abad | 9/9 | Preparada | Realizado; repetición D1/D2 corregida y pendientes documentados | Pendiente |
| 2 | San Francisco de Asís | 9/9 | Preparada | Realizado; sin citas literales repetidas frente a las 36 anteriores | Pendiente |
| 2 | San Ignacio de Loyola | 9/9 | Preparada | Realizado; sin citas literales repetidas frente a las 45 anteriores | Pendiente |
| 2 | San Juan Bautista | 9/9 | Preparada | Realizado; sin citas literales repetidas frente a las 54 anteriores | Pendiente |
| 2 | San Juan Bosco | 9/9 | Preparada | Realizado; sin citas literales repetidas frente a las 63 anteriores | Pendiente |

## Próximas novenas del bloque 6



## Regla para avanzar

Al cerrar cada novena: (1) completar nueve jornadas; (2) comparar citas y temas con las novenas ya preparadas; (3) corregir repeticiones y atribuciones; (4) registrar hallazgos y estado; (5) solo entonces pasar a la siguiente novena. Al cerrar las cuatro del bloque, actualizar el resumen de avance.


### Actualización de avance — San Francisco de Asís

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. Las citas se basan en Lucas 12,34; el *Testamento*; la *Regla bulada*; las *Admoniciones*; el *Testamento de Siena*; el *Cántico del Hermano Sol* y la *Oración ante el Crucifijo de San Damián*. Se realizó cotejo literal frente a las 36 propuestas del primer grupo: no se detectaron citas repetidas. Las traducciones castellanas de escritos franciscanos y sus derechos/licencias siguen pendientes de identificación; la cita bíblica RVR1909 requiere cotejo final. No se modificaron JSON, servicios ni `main`.


### Actualización de avance — San Ignacio de Loyola

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. Se priorizaron los *Ejercicios Espirituales* (nn. 1, 22, 23, 230, 233 y 235) y la *Autobiografía* (n.º 5 y autodenominación «el peregrino»). El cotejo literal frente a las 45 propuestas previas no detectó citas repetidas. Se registró que «En todo amar y servir» ya aparece en la ficha general y no debe duplicarse en la jornada 7. Traducciones, edición y licencia pendientes de verificación. No se modificaron JSON, servicios ni `main`.


### Actualización de avance — San Juan Bautista

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. Todas las citas proceden de los Evangelios y se identifican como palabras del ángel o de Juan dentro del relato bíblico, según corresponda. No se atribuyeron escritos propios a Juan Bautista. El cotejo literal frente a las 54 propuestas anteriores no detectó repeticiones. Se registró que Jn 3,30 ya aparece en la ficha general en otra traducción; evitar mostrar ambas versiones. La literalidad de RVR1909 queda pendiente de cotejo final. No se modificaron JSON, servicios ni `main`.


### Actualización de avance — San Juan Bosco

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. Se priorizaron el *Sistema Preventivo*, la *Carta de Roma* y la Escritura. Se documentó que la versión extensa de la Carta de Roma fue materialmente redactada por Juan Bautista Lemoyne a partir de un esquema dictado por Don Bosco; sus diálogos no se presentarán como transcripciones autógrafas. El cotejo literal frente a las 63 propuestas anteriores no detectó repeticiones. Se registró no duplicar el lema «Da mihi animas, cetera tolle» si se conserva en la ficha general. Ediciones, traducciones y licencias castellanas pendientes de identificación; RVR1909 requiere cotejo literal final. No se modificaron JSON, servicios ni `main`.


### Actualización de avance — San Martín de Porres

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. No se atribuyeron escritos ni frases populares no verificadas a Martín; se usaron pasajes bíblicos y la homilía de canonización de Juan XXIII (6-05-1962) como fuente de contraste eclesial. El cotejo literal frente a las 72 propuestas anteriores no detectó repeticiones. La RVR1909 queda pendiente de cotejo literal final. No se modificaron JSON, servicios ni `main`.


### Actualización de avance — San Pío de Pietrelcina

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. Se priorizaron cartas del *Epistolario* y documentos pontificios; se distinguieron las palabras propias de Pío de las de Juan Pablo II y de las citas bíblicas. Se evitó repetir Mt 25,36, ya usado en San Martín, sustituyéndolo por Lc 10,33. El cotejo literal frente a las 81 propuestas anteriores no detectó duplicados. Las traducciones de cartas y documentos modernos, así como la literalidad de RVR1909, siguen pendientes de verificación. No se modificaron JSON, servicios ni `main`.


### Actualización de avance — San Pedro Claver

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. Se utilizó una carta a su superior del 31-05-1627, citada en el Oficio de Lectura a partir de la edición castellana de Ángel Valtierra (1964), pp. 140–141, y ocho pasajes bíblicos. Se evitó repetir Hch 10,34, ya usado en San Martín, y el lema de la ficha general. El cotejo frente a las 90 propuestas anteriores no detectó duplicados. Se incorporó una lectura histórica crítica: Claver no se presenta sin matices como abolicionista moderno y la esclavitud se nombra como estructura de violencia. Pendientes: cotejar la carta con el ejemplar impreso y confirmar derechos de traducción; cotejo literal RVR1909. No se modificaron JSON, servicios ni `main`.


### Actualización de avance — San Camilo de Lelis

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. Se priorizó el mensaje de Juan Pablo II a los Camilos del 15-05-2000, que documenta la conversión de 1575, el hospital San Giacomo, las Reglas de 1584 y el servicio con competencia y humanidad. Se incluyó una cita de las Reglas transmitida por el Papa, distinguiéndola de la formulación pontificia. El cotejo frente a las 99 propuestas anteriores no detectó duplicados literales. Pendientes edición crítica de las Reglas, derechos de traducciones modernas y cotejo literal RVR1909. No se modificaron JSON, servicios ni `main`.

**Corrección de secuencia:** el catálogo `data/novenas.json` sitúa después de San Pedro Claver a San Camilo de Lelis y luego a San Carlo Acutis. La referencia anterior a Santo Domingo de Guzmán no corresponde al orden de este catálogo; no se abrió esa novena.


### Actualización de avance — San Carlo Acutis

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. Se priorizaron la biografía del Dicasterio para las Causas de los Santos, la homilía de canonización de León XIV (7-09-2025) y el mensaje de Francisco para la XXXIX Jornada Mundial de la Juventud (2024). Se emplean dos citas breves atribuidas a Carlo y transmitidas por documentos pontificios; las demás son citas bíblicas. El cotejo frente a las 108 propuestas anteriores no detectó duplicados literales. Pendientes cotejo literal RVR1909 —especialmente Dt 15,11— y revisión de derechos de traducciones castellanas modernas. No se modificaron JSON, servicios ni `main`.

Según `data/novenas.json`, la siguiente novena es San Cayetano.


### Actualización de avance — San Cayetano de Thiene

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. La fuente eclesial principal es la carta de Juan Pablo II del 7-08-1980; se añadió una carta de Cayetano a sus primos, fechada el 22-08-1524, transmitida en transcripción castellana teatina. Se incluyó también una frase atribuida a Cayetano por Juan Pablo II, pendiente de localizar en los escritos originales. El cotejo frente a las 117 propuestas anteriores no detectó duplicados literales. Se evitó repetir Mt 6,33, ya presente como lema en la ficha de la novena. Pendientes cotejo de cartas, derechos de traducciones y literalidad RVR1909. No se modificaron JSON, servicios ni `main`.

Según `data/novenas.json`, la siguiente novena es San Expedito.


### Actualización de avance — San Expedito

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. Se consultó una investigación académica de la Universidad Nacional de San Martín sobre la formación y expansión del culto, junto con material de la Arquidiócesis de Bogotá. Se distingue la escasa documentación hagiográfica de la leyenda del cuervo y de la iconografía Hodie/Cras. No se atribuyen frases o escritos no verificados al santo. El cotejo frente a las 126 propuestas anteriores no detectó duplicados literales. Pendiente cotejo literal RVR1909. No se modificaron JSON, servicios ni `main`.

El bloque 4 queda completo (4/4 novenas; 36 jornadas preparadas). Consultar `data/novenas.json` para determinar la primera novena del siguiente bloque.


### Actualización de avance — San José Gregorio Hernández

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. La fuente principal fue la audiencia general de Francisco del 13-09-2023; se verificó también la celebración oficial de canonización presidida por León XIV el 19-10-2025. Las nueve citas son bíblicas y no se atribuyen al santo. El cotejo frente a las 135 jornadas anteriores no detectó duplicados literales. Pendiente cotejo literal de RVR1909, especialmente Mc 1,35 y Heb 10,36. No se modificaron JSON, servicios ni `main`.

Según `data/novenas.json`, la siguiente novena es San Josemaría Escrivá.


### Actualización de avance — San Josemaría Escrivá

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. Se priorizaron escritos identificables en escriva.org: `Camino`, `Forja`, `Surco` y `Cartas I`; la homilía de canonización de Juan Pablo II se usó para contextualizar la frase sobre la cruz. La jornada 2 utiliza una síntesis editorial expresamente identificada como no textual, para no fabricar una cita. El cotejo frente a las 144 jornadas anteriores no detectó duplicados literales. Pendiente verificar permisos de reproducción de obras modernas y derechos de traducciones. No se modificaron JSON, servicios ni `main`.

Según `data/novenas.json`, la siguiente novena es San Judas Tadeo.


### Actualización de avance — San Judas Tadeo

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. La fuente principal fue la audiencia general de Benedicto XVI del 11-10-2006. Se distingue la evidencia neotestamentaria de las tradiciones posteriores sobre predicación y martirio; la atribución de la Carta de Judas al apóstol no se presenta como certeza. La devoción por causas difíciles se identifica como desarrollo de la piedad popular. El cotejo frente a las 153 jornadas anteriores no detectó duplicados literales. Pendiente cotejo literal RVR1909. No se modificaron JSON, servicios ni `main`.

Según `data/novenas.json`, la siguiente novena es San Pier Giorgio Frassati.


### Actualización de avance — San Pier Giorgio Frassati

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. Se utilizaron el expediente del Dicasterio para las Causas de los Santos, el librito oficial y la homilía de canonización de León XIV (7-09-2025), además del portal oficial de la causa. Se documentó la inscripción «Hacia lo alto» en una fotografía de una ascensión. Se cotejaron las nueve citas frente a las 162 jornadas anteriores; no se detectaron duplicados literales. Se descartó 1 Jn 3,18 por repetición y se sustituyó por 1 Jn 4,11. Pendiente cotejo literal RVR1909. No se modificaron JSON, servicios ni `main`.

**Cierre del bloque 5:** cuatro novenas completadas (San José Gregorio Hernández, San Josemaría Escrivá, San Judas Tadeo y San Pier Giorgio Frassati): 36 jornadas propuestas. El bloque queda completo, sin aprobaciones editoriales aún. Según `data/novenas.json`, el bloque 6 continúa con Santa Rita de Casia; San Juan Bosco ya figura como propuesta preparada en el CSV.


### Actualización de avance — Santa Rita de Casia

Se completaron 9/9 jornadas en estado `PROPUESTA_PREPARADA`. La fuente eclesial principal fue la audiencia de Juan Pablo II a los devotos de Santa Rita (20-05-2000), complementada con Vatican News y el portal del Estado de la Ciudad del Vaticano. Se distinguieron los datos históricos de las tradiciones hagiográficas sobre su familia, el estigma y la rosa. Se cotejaron las nueve citas frente a las 171 jornadas anteriores: no se detectaron duplicados literales ni internos. Se evitó Mt 5,9, ya usado en San Martín de Porres. Se aclaró que el perdón no obliga a permanecer en situaciones de violencia y que la devoción a las causas difíciles no garantiza resultados. Pendiente cotejo literal RVR1909. No se modificaron JSON, servicios ni `main`.

El catálogo y el CSV confirman que San Juan Bosco ya estaba preparado (9/9) antes de esta actualización. Por tanto, el bloque 6 lleva 1/4 novenas completadas con Santa Rita; la siguiente es Santa Rosa de Lima.


### Actualización de avance — Santa Rosa de Lima

Se completaron 9/9 propuestas y se registraron las nueve filas en el CSV con estado `PROPUESTA_PREPARADA`. Fuentes: Dominicos, Universidad Ricardo Palma, Arzobispado de Lima y UNAM. Se utilizó un fragmento del manuscrito autógrafo *Mercedes o heridas del alma* para la jornada 7, pendiente cotejo paleográfico y editorial; las otras ocho citas son bíblicas (RVR1909). Cotejo transversal contra 180 jornadas anteriores: sin duplicados literales exactos ni internos. Se distinguió su condición de laica terciaria dominica y se evitó romantizar las penitencias físicas. No se modificaron JSON, servicios ni `main`.

**Conciliación obligatoria:** la matriz/continuidad anterior indicaba Santa Rita como preparada, pero las nueve filas de Santa Rita en el CSV siguen vacías. No se debe contabilizar esa novena hasta reconstruir y verificar sus nueve filas. Conteo comprobado del CSV tras Santa Rosa: 20/119 novenas (180/1.071 jornadas; 16,81 %), cero aprobaciones editoriales v2. Bloque 6: 1/4 novenas registradas. Próximo trabajo: regularizar Santa Rita antes de pasar a Santa Teresa de Ávila.


### Corrección de conciliación del CSV — 30 de diciembre de 2026

La comprobación posterior detectó que el CSV sí contiene las nueve filas de Santa Rita en estado `PROPUESTA_PREPARADA`; la consulta anterior había interpretado mal el resultado y la nota de discrepancia era incorrecta. Se elimina esa advertencia. También se retiraron nueve filas vacías antiguas de Santa Rosa que quedaron duplicadas al incorporar las propuestas; el CSV vuelve a tener exactamente nueve filas para Santa Rosa.

Conteo verificado tras la limpieza: **21/119 novenas preparadas (189/1.071 jornadas; 17,65 %)**, cero aprobaciones editoriales v2. Bloque 6: **2/4** (Santa Rita y Santa Rosa). La siguiente novena es Santa Teresa de Ávila.


### Actualización de avance — Santa Teresa de Ávila

Se completaron 9/9 propuestas en el CSV con estado `PROPUESTA_PREPARADA`, respetando las nueve intenciones originales. Se priorizaron *Libro de la vida*, *Camino de perfección*, *Las moradas*, *Fundaciones* y el poema «Nada te turbe», consultados en la edición digital de Cervantes Virtual basada en Madrid, 1851. Cotejo transversal frente a 189 jornadas: sin duplicados literales exactos. Se anotó proximidad de fuente entre días 1 y 5 (mismo capítulo, fragmentos distintos) y días 8 y 9 (mismo poema, versos distintos). La frase «la obediencia da fuerzas» del día 6 queda pendiente de localización exacta en *Fundaciones*; el poema requiere verificar atribución y variantes en edición crítica. No se modificaron JSON, servicios ni `main`.

**Conteo CSV verificado:** 22/119 novenas preparadas (198/1.071 jornadas; 18,49 %), cero aprobaciones editoriales v2. Bloque 6: 3/4. Siguiente según `data/novenas.json`: Santa Teresita de Lisieux.


### Santa Teresita de Lisieux y cierre transversal del bloque 6 — 30-12-2026

Se prepararon 9/9 jornadas, respetando las nueve intenciones originales. Fuentes: Manuscritos A, B y C, carta 197, carta 244, *Novissima verba*, *Divini Amoris Scientia*, Carmel en France y Santuario de Alençon. Se distingue la cita bíblica de Mc 3,13 leída por Teresa, las citas propias y las expresiones del documento pontificio. La frase del día 4 es síntesis editorial y no debe publicarse como cita literal. Traducciones y localizaciones exactas pendientes de cotejo con edición crítica/facsímil y revisión de derechos.

Cierre transversal del bloque 6 (Santa Rita, Santa Rosa, Santa Teresa de Ávila y Santa Teresita): 36 jornadas cotejadas; sin duplicados literales exactos dentro del bloque ni contra las 207 jornadas preparadas del registro. No se modificaron JSON, servicios ni main.

**Avance absoluto verificado:** 23/119 novenas propuestas (207/1.071 jornadas; 19,33 %), cero aprobaciones. Bloque 6: 4/4. **Control pendiente:** `data/novenas.json` en main contiene 120 registros, aunque el alcance acordado sigue siendo 119 novenas estándar. Conciliar el registro extra antes de fijar el denominador definitivo del porcentaje. Siguiente: bloque 7, según orden del catálogo después de Santa Teresita.


### Actualización de avance — Santa Catalina de Siena y corrección del universo

9/9 propuestas preparadas, conservando las ocho intenciones originales; la octava se reutiliza como intención de cierre del día noveno. Fuentes: *Diálogo de la Divina Providencia*, *Epistolario*, audiencia general de Benedicto XVI (24-11-2010) y carta 206 a Gregorio XI. La traducción española del fragmento del *Diálogo* en el día 4 queda pendiente de identificar edición/traductor y verificar derechos. Las demás citas son bíblicas RVR1909. Cotejo transversal frente a 207 jornadas: sin duplicados literales exactos. No se modificaron JSON, servicios ni main.

**Universo corregido por confirmación del usuario:** 121 novenas totales; 2 excepciones no editables (Navidad y Divina Misericordia); 119 novenas estándar auditables = 1.071 jornadas. La nota previa de 120 registros se anula: fue una lectura equivocada de `data/novenas.json` y no redefine el universo. Conteo CSV: 24/119 (216/1.071; 20.17 %), cero aprobaciones. Bloque 7: 1/4. Siguiente: Santa Eduviges de Silesia.


### Actualización — Santa Eduviges de Silesia

9/9 propuestas preparadas, respetando las ocho intenciones originales; la octava se reutiliza como intención personal de cierre del día noveno. No se conocen escritos propios de Eduviges: las nueve citas son bíblicas RVR1909 y no se le atribuyen. Fuentes biográficas: homilía de Juan Pablo II del 5-06-1979 y biografía litúrgica de Vatican News. Cotejo transversal frente a 216 jornadas: sin duplicados literales exactos. No se modificaron JSON, servicios ni main.

**Universo oficial:** 121 novenas totales; 2 excepciones no editables (Navidad y Divina Misericordia); 119 auditables (1.071 jornadas). La referencia anterior a 120 queda anulada por error de interpretación del catálogo. Avance CSV: 25/119 (225/1.071; 21.01 %), cero aprobaciones. Bloque 7: 2/4. Siguiente: Santa Faustina Kowalska.


### Actualización — Santa Faustina Kowalska

9/9 propuestas preparadas, conservando las nueve intenciones originales. Importante: esta es la novena de la santa, distinta de la Novena de la Divina Misericordia, que sigue siendo excepción no editable. Las citas visibles son bíblicas RVR1909; no se atribuyen a Faustina. El *Diario* se usa como fuente primaria contextual (nn. 1107, 1242, 1577–1578, 1588 y 1693), sin copiar traducciones modernas. Fuentes eclesiales: biografía oficial de la Santa Sede, homilía de canonización y decreto de 2020. Cotejo frente a 225 jornadas: sin duplicados literales exactos. No se modificaron JSON, servicios ni main.

Universo: 121 novenas totales, 2 excepciones (Navidad y Divina Misericordia), 119 auditables = 1.071 jornadas. Avance CSV: 26/119 (234/1.071; 21.85 %), cero aprobaciones. Bloque 7: 3/4. Siguiente: Santa Filomena.


### Santa Filomena y cierre del bloque 7

9/9 propuestas preparadas. Se mantiene la distinción histórica entre el hallazgo de restos en 1802 y el culto posterior, frente a la identificación de Filomena y su biografía detallada, que no están históricamente demostradas. Las nueve citas son bíblicas RVR1909. Cotejo transversal bloque 7 (Santa Catalina, Santa Eduviges, Santa Faustina, Santa Filomena): 36 jornadas entre sí y frente a 234 anteriores, sin duplicados literales exactos. Se registra discrepancia de fecha: JSON 11 de agosto, Vatican News 13 de agosto; revisar metadatos en fase posterior. Sin cambios a JSON, servicios o main.

Universo oficial: 121 totales, 2 excepciones, 119 auditables = 1.071 jornadas. Avance CSV 27/119 (243/1.071; 22.69 %), cero aprobaciones. Bloque 7: 4/4. Siguiente: Santa Gemma Galgani.


### Actualización — Santa Gemma Galgani

9/9 propuestas preparadas, conservando las nueve intenciones. Se distinguen biografía y fenómenos místicos; no se presentan estos últimos como condición de santidad. Gemma dejó diario, autobiografía y cartas; las traducciones modernas requieren cotejo de edición y derechos. Nueve citas bíblicas RVR1909. La cita del JSON («No quiero de Jesús otra cosa que a Jesús») queda pendiente de cotejo. Cotejo frente a 243 jornadas: sin duplicados literales exactos. No se modificaron JSON, servicios ni main.

Universo: 121 totales, 2 excepciones, 119 auditables = 1.071 jornadas. Avance CSV 28/119 (252/1.071; 23.53 %), cero aprobaciones. Bloque 8: 1/4. Siguiente: Santa Laura Montoya.


### Corrección de Santa Gemma y auditoría retrospectiva

Se incorporan dos citas directas de la *Autobiografía* de Gemma: «Todas mis aspiraciones, todos mis afectos han de ser vuestros» (propósitos de 1896) y «Visitaré a menudo a Jesús Sacramentado, en especial cuando esté afligida» (propósitos de Primera Comunión, punto 2). Fuente castellana consultada: stgemmagalgani.com; derechos/edición/traductor para PWA pendientes. Se detecta segundo caso prioritario: Santa Faustina (nueve citas bíblicas pese a existir el *Diario*). Santa Catalina requiere revisión complementaria por posible subutilización del *Diálogo* y *Epistolario*. Otros casos ya usan escritos propios: Antonio, Agustín, Benito, Francisco, Ignacio, Juan Bosco y Teresa del Niño Jesús. San José, Eduviges y Filomena no tienen corpus propio comparable. Seguir barriendo los 28 casos.

Regla permanente: priorizar escritos auténticos y pertinentes de santos/beatos, con localización precisa; Biblia cuando no haya texto propio pertinente. Derechos de traducción se verifican después de aprobación. Sin cambios a JSON/código.



### Corrección de escritos propios y cotejo transversal — 30-12-2026

- Santa Faustina: 9/9 revisadas; cuatro fragmentos de Diario nn. 1242, 1107, 1588, 1693 y cinco citas bíblicas pertinentes. Se distingue la voz de Faustina de las palabras que registra atribuidas a Jesús. Traducción castellana del Diario (Padres Marianos, 4.ª ed., 2001) y derechos digitales pendientes de verificación final.
- Santa Catalina: 9/9 revisadas; nueve fragmentos de *Diálogo de la Divina Providencia*, traducción castellana de 1797 (facsímil digital), con localización por capítulos y tratados. Explicar el género de diálogo espiritual dictado, no transcripción literal.
- Santa Gemma: CSV corregido con dos citas de su Autobiografía (propósitos de 1896 y propósitos de Primera Comunión). Edición/traductor castellanos y derechos pendientes.
- Cotejo literal de 252 jornadas: cinco duplicados exactos corregidos: San Martín D2/San Judas D6; San Martín D4/San Pier Giorgio D4; San Martín D8/San Carlo D3; San José Gregorio D9/Santa Faustina D5; Santa Eduviges D4/Santa Faustina D7. Después de correcciones no hay duplicados literales exactos.
- No se modificaron JSON, servicios ni main. Todas las filas continúan en estado PROPUESTA_PREPARADA, sin aprobaciones.


### Actualización de avance — Santa Laura Montoya (30-12-2026)

Se revisó la ficha publicada `data/santa-laura-montoya.json`: contiene 9/9 jornadas completas en su estructura biográfica y devocional, pero no incorpora citas/lecturas diarias. Se diligenciaron las nueve filas que ya existían vacías en el CSV de la matriz v2. La propuesta prioriza cinco fragmentos breves de la *Autobiografía* (días 1, 2, 3, 4 y 6) y utiliza cuatro pasajes bíblicos pertinentes (días 5, 7, 8 y 9), sin atribuir a Laura textos ajenos ni forzar escritos.

El cotejo literal contra las 252 jornadas previamente preparadas no detectó duplicados exactos. La revisión semántica transversal queda pendiente. Las páginas exactas de la *Autobiografía* en los días 2, 4 y 6 requieren cotejo con ejemplar; la edición de 2017 y la reproducción digital de los fragmentos requieren revisión de derechos. *Voces místicas de la naturaleza* queda identificada como obra propia pertinente, pero la edición anotada de 2023 prohíbe reproducir fragmentos sin autorización escrita de la Congregación y la Universidad Católica de Oriente.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas quedan en `PROPUESTA_PREPARADA`, no aprobadas.

**Avance CSV verificado:** 29/119 novenas preparadas (261/1.071 jornadas; **24,37 %**), cero aprobaciones editoriales v2. Restan 90 novenas (810 jornadas) por preparar. Próxima novena según el orden de `data/novenas.json`: **Santa Margarita María de Alacoque**.


### Actualización de avance — Santa Margarita María de Alacoque (30-12-2026)

Se cotejó `data/santa-margarita-maria-alacoque.json`: la novena contiene 9/9 jornadas estructuralmente completas, pero no asignaba lecturas/citas diarias de sus escritos. La matriz v2 tenía nueve filas vacías; se diligenciaron todas con nueve fragmentos de la voz propia de Margarita, tomados de la Memoria autobiográfica, resoluciones y ejercicios espirituales. Se evitó atribuirle las palabras que el relato presenta como locuciones de Jesucristo.

Se verificaron localizaciones en la edición digital de *Vida y Obras completas*: pp. 4, 131, 136, 137, 170 y 171. La página exacta del día 9 debe confirmarse en ejemplar impreso. El catálogo bibliográfico registra una edición de la *Autobiografía* de 1890, traducción de Ángel Sánchez Teruel. No se presume que la traducción ni la edición digital consultada estén libres de derechos: la reproducción en la PWA queda pendiente de verificación jurídica/editorial. Los días 6 y 7 comparten bloque de resoluciones y requieren un último control de redundancia semántica.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas quedan en `PROPUESTA_PREPARADA`, no aprobadas.

**Avance CSV verificado:** 30/119 novenas preparadas (270/1.071 jornadas; **25,21 %**), cero aprobaciones editoriales v2. Restan 89 novenas (801 jornadas) por preparar. Próxima novena: **Santo Tomás de Aquino**, según el orden de `data/novenas.json`.


### Actualización de avance — Santo Tomás de Aquino (30-12-2026)

Se cotejó `data/santo-tomas-de-aquino.json`: contiene 9/9 jornadas completas en su estructura biográfica y devocional. Se prepararon las nueve lecturas con fragmentos breves de la *Suma de Teología*, todos localizados por parte, cuestión y artículo: estudiosidad (II-II, q.166, a.1), libertad de elección (I-II, q.13, a.6), verdad (I, q.16, a.1), relación entre gracia y naturaleza (I, q.1, a.8, ad 2), humildad (II-II, q.161, a.2), oración (II-II, q.83, a.3), perseverancia (II-II, q.137, a.4), caridad (II-II, q.23, a.6) y bienaventuranza (I-II, q.3, a.8).

Las nueve propuestas aprovechan escritos propios; no se usaron atribuciones dudosas de oraciones populares. Se registran matices para evitar lecturas incorrectas: libertad referida a bienes particulares; humildad sin autodesprecio; perseverancia sin obstinación; y distinción entre la explicación de Tomás y las autoridades que cita. La edición castellana consultada corresponde a la *Suma de Teología* de la Biblioteca de Autores Cristianos, difundida digitalmente por Dominicos. Los derechos de traducción, notas, edición y digitalización quedan pendientes para la revisión global al terminar las 119 novenas, sin bloquear esta fase de cotejo ni la preparación editorial de la aplicación.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas quedan en `PROPUESTA_PREPARADA`, no aprobadas.

**Avance CSV verificado:** 31/119 novenas preparadas (279/1.071 jornadas; **26.05 %**), cero aprobaciones editoriales v2. Restan 88 novenas (792 jornadas) por preparar. Próxima novena según el orden de `data/novenas.json` en `main`: **Beata Clara Fey**.


### Actualización de avance — Beata Clara Fey (30-12-2026)

Se cotejó `data/beata-clara-fey.json`: contiene 9/9 jornadas completas en su estructura biográfica y devocional. Clara Fey dejó enseñanzas espirituales comunicadas a sus hermanas mediante meditaciones, conferencias y cartas, aunque la Congregación indica que no redactó un tratado sistemático. Se aprovecharon dos fragmentos breves de escritos atribuidos a ella: una meditación fechada el 30-08-1846 sobre los niños pobres (transcripción castellana publicada por el Colegio Santa María de la Esperanza, pendiente cotejo con manuscrito alemán) y una imagen de las dos manos en *Die «Übung» der Mutter Klara Fey* (edición Herder 1931; traducción de trabajo y página impresa pendientes). Las otras siete jornadas usan citas bíblicas RVR09, sin atribuirlas a Clara.

Se distingue «Manete in me», que procede de Jn 15,4, de las palabras propias de Clara; el lema «Todo por Jesús, por Jesús solo» se registra como tradición congregacional, no como cita autógrafa confirmada. Se evita reproducir textos largos. Los derechos de traducción, edición y digitalización quedan para la revisión global al terminar las 119 novenas, sin bloquear la preparación ni la carga editorial posterior en esta fase.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas quedan en `PROPUESTA_PREPARADA`, no aprobadas.

**Avance CSV verificado:** 32/119 novenas preparadas (288/1.071 jornadas; **26.89 %**), cero aprobaciones editoriales v2. Restan 87 novenas (783 jornadas) por preparar. La siguiente entrada del catálogo es Divina Misericordia, una de las dos excepciones excluidas del universo de 119 novenas estándar; se omite sin auditar ni modificar. La siguiente novena estándar es **Espíritu Santo**.


### Cotejo complementario — Beata Clara Fey y archivo de frases de COLSME (30-12-2026)

Se localizó el conjunto de 21 frases dentro de `madreclara.html` del repositorio `Pepealdana/WEB_Responsive_School_SME`, no en un archivo separado. Dos imágenes espirituales tienen respaldo textual identificable en alemán en una reproducción secundaria que cita *Die «Übung» der Mutter Klara Fey*, Herder 1931: la comparación de los dos ojos y la de las dos manos. Se revisaron las traducciones de trabajo y se actualizaron las propuestas de los días 4 y 8 del CSV. La página impresa y el cotejo con ejemplar físico siguen pendientes.

La meditación del 30-08-1846 publicada por COLSME se conserva como propuesta del día 1, pero se separa Mt 18,5 (cita bíblica) de la reflexión atribuida a Clara sobre los niños pobres. «Permaneced en mí» se identifica como Jn 15,4; «Miren, yo estoy con ustedes…» como Mt 28,20. «Todo por Jesús, por Jesús solo» queda clasificado como lema tradicional, no cita autógrafa verificada. Las restantes frases de la lista no tienen localización primaria suficiente y no se incorporan como citas literales.

Las jornadas 4 y 8 usan fragmentos contiguos del mismo pasaje, con matices distintos (atención interior y unión entre oración/servicio); revisar redundancia semántica en la aprobación final. Se mantienen nueve filas `PROPUESTA_PREPARADA`, sin aprobación. No se modificaron JSON, servicios ni `main`. Los derechos de edición, traducción y digitalización quedan para la revisión global y no bloquean esta fase.

**Avance sin cambios:** 32/119 novenas (288/1.071 jornadas; 26,89 %), cero aprobaciones. Se corrige la referencia de siguiente novena: tras omitir Divina Misericordia, corresponde **Espíritu Santo**.


### Actualización — Espíritu Santo (30-12-2026)

Se cotejó `data/espiritu-santo.json` en `main`: nueve jornadas completas, con la promesa del Espíritu, los siete dones y el envío misionero. Al no tratarse de un santo individual ni existir escritos personales que deban atribuirse, se prepararon nueve lecturas bíblicas pertinentes (Hch 1,14; Is 11,2; Jn 16,13; 1 Co 2,10; Rm 8,14; Hch 4,31; Rm 8,15; Pr 8,13; 1 Co 12,4), contextualizadas con el Catecismo de la Iglesia Católica. No se atribuyeron frases humanas al Espíritu Santo.

Se diligenciaron las nueve filas existentes del CSV como `PROPUESTA_PREPARADA`, con fuentes, localizaciones, preguntas, intenciones, compromisos, oraciones y cautelas. No se detectaron duplicados literales exactos internos ni frente a las 286 citas no vacías que constaban al iniciar el cotejo; el análisis semántico transversal y la literalidad final de RVR1909 siguen pendientes. Se aclaró que temor de Dios no significa terror, y que fortaleza no exige soportar abusos ni negar el sufrimiento.

No se modificaron JSON, servicios ni contenido visible de `main`. Los derechos de transcripción/edición quedan para la revisión global, sin bloquear esta fase. Las nueve propuestas no están aprobadas.

**Conteo CSV verificado tras actualizar:** 33/119 novenas con nueve jornadas preparadas (297/1.071 jornadas; **27.73 %**), cero aprobaciones editoriales v2. Restan 86 novenas (774 jornadas) por preparar. La siguiente novena estándar, siguiendo el orden del catálogo y omitiendo las dos excepciones, es **Sagrado Corazón de Jesús**.


### Actualización — Sagrado Corazón de Jesús (30-12-2026)

Se cotejó `data/sagrado-corazon-de-jesus.json` en `main` (9/9 jornadas completas). La devoción se fundamentó en pasajes bíblicos y en la encíclica *Haurietis aquas* de Pío XII, documento magisterial dedicado al Sagrado Corazón. Se prepararon nueve propuestas vinculadas con amor, confianza, conversión, humildad, reparación, misericordia, Eucaristía, caridad y misión. No se atribuyeron escritos personales a Jesús fuera de los Evangelios ni se presentó a santa Margarita María como origen único de la devoción.

Se diligenciaron las nueve filas existentes del CSV con fuente, autoría, localización, pregunta, intención, compromiso, oración, reflexión y cautelas. El cotejo literal frente a las 295 citas no vacías previas no detectó duplicados exactos. La revisión semántica transversal queda pendiente. Se documentó que reparación no significa completar la redención ni soportar abusos; perdonar no equivale a renunciar a la justicia ni a restablecer relaciones inseguras; la devoción eucarística conduce a la caridad y permanece unida a la liturgia.

Los derechos de la traducción/digitalización de *Haurietis aquas* y las condiciones de publicación de las transcripciones quedan para la revisión global; no bloquean la preparación. No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve propuestas quedan en `PROPUESTA_PREPARADA`, no aprobadas.

**Conteo CSV verificado:** 34/119 novenas con nueve jornadas preparadas (306/1.071 jornadas; **28.57 %**), cero aprobaciones editoriales v2. Restan 85 novenas (765 jornadas) por preparar. La siguiente novena estándar según el catálogo es **Divino Niño Jesús**.


### Divino Niño Jesús — 9/9 propuestas preparadas (30-12-2026)

Se prepararon las nueve jornadas de la devoción al Divino Niño Jesús, conservando literalmente los temas e intenciones originales de la ficha. Las citas se escogieron por su relación directa con la infancia, la vida oculta, la protección de los niños y el misterio de la Encarnación: Lc 2,11; Mt 18,4; Lc 2,40; Lc 2,51; CIC 531; Mc 10,14; Mt 2,14; Lc 2,19 y Ga 4,4. Se diferenciaron las palabras de Jesús, el anuncio del ángel, la narración evangélica, la actitud de María, la afirmación de san Pablo y la enseñanza del Catecismo. No se atribuyeron todas las citas al Niño Jesús.

Se documentaron cautelas para que humildad y obediencia no justifiquen abuso o desprotección; la huida a Egipto se relacionó con la situación de familias desplazadas sin romantizarla. No hay duplicados literales internos ni coincidencias exactas con las citas previas del CSV; el análisis semántico sigue pendiente. Nueve filas en `PROPUESTA_PREPARADA`, sin aprobación. La revisión de edición, traducción y derechos queda para la auditoría global, sin bloquear la preparación.

La ficha está en modo inline; se inspeccionaron los servicios de lecturas bíblicas y acompañamiento. La selección dinámica por palabras clave puede mostrar una lectura genérica y deberá verificarse en la fase de implementación. No se modificaron JSON, servicios ni contenido visible de `main`.

**Conteo CSV verificado:** 35/119 novenas con nueve jornadas preparadas (315/1.071 jornadas; **29,41 %**), cero aprobaciones editoriales v2. Restan 84 novenas (756 jornadas) por preparar. La siguiente novena estándar según `data/novenas.json` es **Santos Arcángeles Miguel, Gabriel y Rafael**.


### Santos Arcángeles Miguel, Gabriel y Rafael — 9/9 propuestas preparadas (30-12-2026)

Se completaron las nueve jornadas inline conservando temas e intenciones originales. Se eligieron pasajes de Ap 12,7; Dn 10,13; Lc 1,30; Lc 1,19; Tb 5,6; Tb 12,15; Hb 1,14; Sal 91,11 y Jn 1,51. Se diferenciaron cuidadosamente las voces: Juan como narrador de Apocalipsis; el mensajero celestial que menciona a Miguel en Daniel; Gabriel en Lucas; Rafael en Tobías; el autor de Hebreos; el salmista y Jesús en Juan. No se atribuyeron a Miguel las palabras de Daniel ni a los arcángeles las frases de los narradores.

Se precisó que Tobías es deuterocanónico y no pertenece al canon de RV1909; sus dos citas se registran desde traducción católica CEE. Edición, traducción y derechos quedan pendientes de la revisión global. Se incluyeron cautelas para no convertir la lucha apocalíptica en violencia, no leer Sal 91 como inmunidad al daño y no prometer curaciones ni sustituir atención médica por devoción.

No se detectaron duplicados literales internos ni coincidencias exactas normalizadas frente a 313 citas previas. El análisis semántico queda pendiente. Nueve filas en `PROPUESTA_PREPARADA`, sin aprobación. No se modificaron JSON, servicios ni contenido visible de `main`.


### Actualización — Santos Cosme y Damián (30-12-2026)

Se cotejó `data/santos-cosme-y-damian.json` en `main` (9/9 jornadas inline) y se conservaron literalmente las nueve intenciones originales. Al no existir un corpus de escritos propios verificable, se prepararon nueve pasajes bíblicos, sin atribuir citas apócrifas a los santos: Lc 10,34; 1 Co 12,7; Mt 10,8; Rm 12,15; Sal 34,18; Eclo 38,1; 1 Co 15,58; Jn 13,35 y Sab 3,1. Eclo 38,1 reconoce expresamente el valor del oficio médico y su contexto recomienda recurrir al médico; Sab 3,1 forma parte de la lectura litúrgica de la memoria.

Se documentó la diferencia entre la memoria litúrgica de los mártires y los detalles variables/legendarios de las narraciones de su pasión. Se advirtió que Mt 10,8 no debe utilizarse para exigir trabajo sanitario gratuito; Eclo 38 no sustituye atención clínica; la perseverancia no justifica agotamiento y Sab 3 no promete curación física. El primer cotejo detectó cuatro coincidencias literales con citas ya asignadas a San Camilo de Lelis, San Cayetano, San Expedito y San Carlo Acutis; se sustituyeron por pasajes distintos. Tras el reemplazo no se detectan duplicados literales normalizados internos ni frente a 322 citas previas. El cotejo semántico sigue pendiente.

Nueve filas en `PROPUESTA_PREPARADA`, no aprobadas. Los derechos de traducciones CEE/USCCB quedan para revisión global, sin bloquear esta fase. No se modificaron JSON, servicios ni contenido visible de `main`.

**Avance CSV verificado:** 37/119 novenas con nueve jornadas preparadas (333/1.071 jornadas; **31.09 %**), cero aprobaciones editoriales v2. Restan 82 novenas (738 jornadas) por preparar. La siguiente entrada del catálogo después de Cosme y Damián es **Señor de los Milagros de Buga**.


### Actualización — Señor de los Milagros de Buga (30-12-2026)

Se cotejó `data/senor-de-los-milagros-de-buga.json` en `main` (9/9 jornadas inline), conservando temas, intenciones diarias y nueve intenciones generales. Se prepararon nueve lecturas RV1909: Jn 19,30; Mc 1,15; Lc 15,24; Mt 18,22; Is 53,4; Rm 8,38-39; Mt 25,35; Hb 12,2 y Ga 2,20. Se atribuyeron correctamente los diálogos: Lc 15,24 corresponde al padre de la parábola; Hb es de autor anónimo; Is 53 se registró como texto del libro profético.

**Derechos:** la página de la Basílica declara ©2024 y “Todos los Derechos Reservados”. El PDF temático institucional 2024 y la novena Redentorista 2021 no exhiben licencia abierta localizada. La Ley colombiana 23 de 1982 protege obras escritas y reserva reproducción/adaptación. Se consultaron los materiales para contexto, temas y fuentes bíblicas, sin copiar plegarias, gozos ni reflexiones. Para reproducirlos o adaptar de cerca se requerirá autorización escrita de titulares; la mera publicación gratuita no concede ese permiso. Los temas e ideas generales se pueden estudiar y desarrollar con redacción original. Las citas RV1909 se registran aparte como texto bíblico de edición histórica de dominio público.

La novena temática PDF 2024 se centra en la oración y tiene una secuencia que no coincide punto por punto con la ficha de Amigos del Cielo; se utiliza como contexto pastoral, no como plantilla textual. No se detectaron duplicados literales normalizados internos ni frente a 331 citas previas; similitud semántica pendiente. Nueve filas en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.

**Avance CSV verificado:** 38/119 novenas con nueve jornadas preparadas (342/1.071 jornadas; **31.93 %**), cero aprobaciones editoriales v2. Restan 81 novenas (729 jornadas). Siguiente según `data/novenas.json`: **Virgen de Guadalupe**.


### Actualización — Nuestra Señora de Guadalupe (30-12-2026)

Se cotejó data/virgen-de-guadalupe.json en main (9/9 jornadas inline), conservando los nueve temas e intenciones originales. Al tratarse de una advocación mariana y no de una autora individual con escritos propios verificables, no se atribuyeron a la Virgen frases del Nican Mopohua ni fórmulas devocionales posteriores. Se prepararon nueve lecturas bíblicas RV1909: Lc 1,38; Lc 1,48; Is 41,10; Jn 2,5; Jos 24,15; Ef 2,14; Hb 12,1; Mt 28,19 y Jn 19,27. Se identificaron las voces: María en la Anunciación, el Magníficat y Caná; el oráculo transmitido por Isaías; Josué; san Pablo referido a Cristo; el autor anónimo de Hebreos; y Jesús en Mateo y Juan.

Se matizó la historia del Nican Mopohua: es un texto fundamental de la tradición guadalupana, pero su datación y autoría no deben presentarse como consenso cerrado. La investigación de Rodrigo Martínez Baracs (UNAM) sitúa su publicación en náhuatl en 1649 dentro del Huei tlamahuiçoltica de Luis Lasso de la Vega y recuerda que la narración impresa de Miguel Sánchez apareció en castellano en 1648. Estudios académicos debaten la atribución a Antonio Valeriano y la transmisión textual. La Basílica sostiene la atribución tradicional; se registra como posición institucional, no como resolución de todo el debate.

Se completaron las nueve filas vacías del CSV en estado PROPUESTA_PREPARADA. No se detectaron duplicados literales normalizados internos ni frente a las citas previas no vacías; la similitud semántica transversal queda pendiente. Se documentaron cautelas sobre libertad religiosa, reconciliación con justicia, perseverancia sin abuso y orientación cristológica de la devoción. RV1909 se identifica como traducción histórica; la reutilización de materiales digitales modernos, traducciones contemporáneas y ediciones del Nican Mopohua requiere revisión específica de derechos. Esta revisión no bloquea la preparación.

No se modificaron JSON, servicios ni contenido visible de main. Las nueve propuestas no están aprobadas.

Avance CSV verificado: 39/119 novenas con nueve jornadas preparadas (351/1.071 jornadas; 32,77 %), cero aprobaciones editoriales v2. Restan 80 novenas (720 jornadas) por preparar. La siguiente novena estándar según el orden de data/novenas.json es Virgen del Carmen.


### Corrección de duplicado literal — Nuestra Señora de Guadalupe (30-12-2026)

El cotejo transversal inicial detectó que Mt 28,19 propuesto para el día 8 repetía literalmente una cita ya registrada en otra novena. Para evitar la repetición se sustituyó por 1 Pe 3,15: «estad siempre aparejados para responder con mansedumbre y reverencia», pasaje pertinente al tema de compartir la fe con respeto. Se actualizó la fila del CSV y la tabla de la matriz. Tras la sustitución, no hay duplicados literales normalizados internos ni frente a las 340 citas no vacías que había antes de preparar Guadalupe. La revisión semántica sigue pendiente. El avance permanece en 39/119 novenas (351/1.071 jornadas; 32,77 %), con cero aprobaciones.


### Hallazgos de duplicación heredados en el CSV — 30-12-2026

Al ampliar la comparación literal normalizada sobre todo el CSV después del cotejo de Guadalupe, aparecieron dos pares duplicados en propuestas anteriores, no introducidos por esta novena: (1) San José, día 5 / Divino Niño Jesús, día 7 («tomó al niño y á su madre de noche, y se fue á Egipto»); (2) Beata Clara Fey, día 3 / Divino Niño Jesús, día 6 («Dejad los niños venir, y no se lo estorbéis…»). Estos pares contradicen las afirmaciones históricas de ausencia total de duplicados en algunos cortes anteriores. Quedan registrados para corrección transversal antes de aprobar el corpus; no se modificaron sus filas en esta actualización porque el cotejo en curso corresponde a Guadalupe. Las nueve citas de Guadalupe no coinciden literalmente con ninguna cita anterior ni entre sí. El CSV global conserva 351 filas PROPUESTA_PREPARADA; 39 novenas completas.


### Revisión complementaria — Nuestra Señora de Guadalupe y criterio transversal mariano (30-12-2026)

Al revisar el CSV y la matriz se confirmó que Guadalupe ya contaba con nueve propuestas preparadas, pero su selección era casi enteramente bíblica. Para evitar que las advocaciones marianas repitan mecánicamente los mismos pasajes, se enriqueció esta novena con seis fragmentos breves de fuentes pontificias dedicadas expresamente a Guadalupe: Juan Pablo II (homilía de beatificación de Juan Diego, 6-05-1990, §§1–2; oración a Guadalupe, 25-01-1979; *Ecclesia in America*, 22-01-1999, §§11 y 70) y Francisco (homilía por la fiesta de Guadalupe, 12-12-2019). Los fragmentos tratan de Juan Diego, la esperanza del Tepeyac, las familias, la inculturación, la evangelización de América y el discipulado mariano. Se conservaron tres pasajes bíblicos específicos (Lc 1,38; Jn 2,5; Hb 12,1) junto con el contenido evangélico ya seleccionado, sin atribuir palabras pontificias a María.

Las seis nuevas citas pontificias se compararon literalmente, con normalización, frente a las propuestas no guadalupanas del CSV y no se encontraron coincidencias exactas. La revisión semántica transversal queda pendiente. Se actualizaron las nueve filas de Guadalupe, conservando temas e intenciones originales; todas permanecen en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.

**Criterio transversal incorporado para las advocaciones marianas siguientes:** investigar primero homilías, exhortaciones, cartas, mensajes y catequesis pontificias que traten expresamente la advocación; seleccionar fragmentos breves ligados a su historia, espiritualidad o recepción pastoral; usar Biblia como complemento y evitar repeticiones innecesarias; distinguir siempre al pontífice, la voz bíblica, la tradición devocional y cualquier atribución histórica discutida. Cada propuesta debe incluir documento, fecha y párrafo/sección localizable.

**Conteo CSV verificado:** 39/119 novenas con nueve jornadas preparadas (351/1.071 jornadas; 32,77 %), cero aprobaciones editoriales v2. Restan 80 novenas (720 jornadas). Siguiente entrada del catálogo: **Virgen del Carmen**.


### Nuestra Señora del Carmen — nueve jornadas preparadas (30-12-2026)

Se prepararon nueve jornadas conservando los temas e intenciones originales. La selección combina la Regla de san Alberto de Jerusalén (caps. 2 y 15), una cita de santa Teresa de Jesús (*Castillo interior* III, 1, 3), un fragmento del beato Tito Brandsma transmitido por Juan Pablo II, documentos pontificios, el Directorio sobre la piedad popular y la liturgia, *Lumen gentium* y una fuente de la Conferencia Episcopal de Colombia sobre la relación de la advocación con marineros y pescadores.

Se aplicó la cautela histórica sobre san Simón Stock: la visión del escapulario se describe como tradición venerable y no como hecho documental indiscutido. No se atribuye el *Flos Carmeli* como autógrafo seguro suyo, pues el estudio histórico de Richard Copsey sitúa testimonios manuscritos del himno a fines del siglo XIV, anteriores a su atribución a Simón. San Juan de la Cruz se reconoce como figura central de la tradición carmelitana, sin forzar una cita suya no localizada expresamente sobre la advocación.

El cotejo literal normalizado frente a las 351 propuestas anteriores no detectó duplicados exactos; tampoco se detectaron repeticiones internas. La revisión semántica transversal queda pendiente. Derechos de traducciones y ediciones modernas pendientes de revisión global. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.

**Criterio mariano ampliado aplicado:** además de documentos pontificios y fuentes oficiales eclesiales, investigar escritos y testimonios de santos/beatos que hayan difundido la advocación o formado parte de su tradición espiritual. Distinguir autoría directa, cita transmitida por un tercero y atribución tradicional discutida. No usar la pertenencia a una orden como justificación para atribuir a un santo frases genéricas o no verificadas.

**Conteo CSV verificado:** 40/119 novenas con nueve jornadas preparadas (360/1.071 jornadas; 33,61 %), cero aprobaciones editoriales v2. Restan 79 novenas (711 jornadas). Siguiente entrada del catálogo: **Virgen de Fátima**.


### Nuestra Señora de Fátima — nueve jornadas preparadas (30-12-2026)

Se completaron nueve propuestas respetando temas e intenciones originales. La selección combina el testimonio escrito de sor Lucía (relatos de las apariciones y carta a Pío XII de 2-12-1940), recuerdos de san Francisco y santa Jacinta transmitidos por sor Lucía y por Juan Pablo II, una oración y homilía del papa Francisco, la audiencia de Benedicto XVI del 19-05-2010, la homilía de Juan Pablo II del 13-05-2000 y la presentación de la Congregación para la Doctrina de la Fe en *El mensaje de Fátima* (26-06-2000).

Se distinguió entre: texto escrito por sor Lucía; palabras que las memorias atribuyen al Ángel o a Nuestra Señora; recuerdos atribuidos a Francisco y Jacinta; y reflexión magisterial de los papas y de la Congregación. No se presentaron como autógrafas las palabras de la aparición ni como escritos personales de los pastorcitos las frases transmitidas por terceros.

Cautelas: penitencia no equivale a autolesión ni aceptación de abuso; la pregunta de Jacinta sobre el infierno se trata sin alarmismo ni escrupulosidad; la reparación se orienta a conversión y caridad; los secretos no se usan para predicciones apocalípticas o políticas. La presentación de la Congregación para la Doctrina de la Fe orienta la lectura hacia el corazón del Evangelio y la centralidad de Cristo.

No se detectaron duplicados literales normalizados internos ni frente a las 360 propuestas anteriores. El cotejo semántico transversal queda pendiente. Derechos de ediciones modernas, traducciones y cartas pendientes de revisión global. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.

**Conteo CSV verificado:** 41/119 novenas con nueve jornadas preparadas (369/1.071 jornadas; 34,45 %), cero aprobaciones editoriales v2. Restan 78 novenas (702 jornadas). Siguiente entrada del catálogo: **Virgen de Lourdes**.

**Criterio mariano ampliado:** junto a documentos pontificios y oficiales, buscar escritos, cartas, testimonios y fuentes primarias de santos y beatos vinculados a la advocación. Registrar siempre si la frase es autógrafa, un recuerdo biográfico, una cita transmitida por un tercero o palabras atribuidas a una aparición según un testigo. No confundir estas categorías.


### Nuestra Señora de Lourdes — nueve jornadas preparadas (30-12-2026)

Se prepararon nueve jornadas conservando los temas e intenciones originales. Se priorizaron testimonios de santa Bernardita (interrogatorios, vida religiosa en Nevers, carta al Papa citada por el Santuario y *Carnet de notes intimes*), palabras atribuidas a la Señora según el testimonio de Bernardita y dos documentos de san Juan Pablo II sobre Lourdes y la Jornada Mundial del Enfermo.

Se distingue entre las frases propias de Bernardita y los relatos de palabras de la aparición. La frase «Yo soy la Inmaculada Concepción» se registra como testimonio de Bernardita de la decimosexta aparición del 25-03-1858; el dogma fue definido por Pío IX en 1854. Se documenta como contexto la Archicofradía de la Inmaculada Concepción en Lourdes y la participación histórica de Pío IX, León XIII y san Pío X, sin forzar citas no localizadas de esos pontífices.

Cautelas: penitencia se interpreta como conversión, no autoflagelación; no romantizar enfermedad ni sufrimiento; no prometer curación física; respetar autonomía y atención sanitaria; no usar la esperanza escatológica para justificar violencia o desprotección. La frase de Bernardita sobre su carta al Papa carece de fecha y signatura en la fuente institucional, por lo que queda pendiente cotejo del original. El *Carnet de notes intimes* se cita mediante Juan Pablo II, pendiente de cotejar edición francesa.

No se detectaron duplicados literales normalizados internos ni frente a las 369 propuestas anteriores. El análisis semántico transversal queda pendiente. Derechos de traducciones y ediciones modernas pendientes de revisión global. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.

**Conteo CSV verificado:** 42/119 novenas con nueve jornadas preparadas (378/1.071 jornadas; 35,29 %), cero aprobaciones editoriales v2. Restan 77 novenas (693 jornadas). Siguiente entrada del catálogo: **Santo Domingo Savio**.

**Criterio mariano ampliado:** además de documentos pontificios y fuentes oficiales, investigar escritos y testimonios de santos vinculados a la advocación, con especial atención a fuentes primarias. Separar citas autógrafas, testimonios biográficos y palabras atribuidas a apariciones. No forzar citas de santos que no tengan vínculo documental específico.


### Santo Domingo Savio — nueve jornadas preparadas (30-12-2026)

Se completaron las nueve jornadas conservando los temas e intenciones originales. La fuente principal es la biografía de Domingo escrita por san Juan Bosco, publicada por primera vez en 1859 y revisada en varias ediciones por su autor hasta la quinta de 1878. Se consultó la edición digital italiana salesiana, cotejada con las ediciones anteriores, y la transcripción española del mismo texto.

Se estableció una distinción esencial de autoría:
- Los recuerdos de primera comunión del día 1 son presentados por Don Bosco como notas escritas por Domingo en 1849 y conservadas en su libro de devoción.
- Los días 2, 3, 4, 6, 7, 8 y 9 contienen diálogos o frases atribuidos a Domingo por Don Bosco en su biografía; se identifican como discurso transmitido por el biógrafo, no como textos autógrafos.
- El día 5 recoge una frase de Giovanni Battista Zucca, capellán de Morialdo, en su carta a Don Bosco del 6-05-1857, conservada en ASC A4920130; no se atribuye a Domingo.

La biografía es una fuente temprana importante, pero también una obra hagiográfica y pedagógica. Se registró el estudio de Arthur J. Lenti (2001) sobre el carácter, la selección de fuentes y el propósito formativo del libro. Las traducciones españolas propuestas son editoriales provisionales desde el italiano; la versión española institucional tiene errores de traducción automática y requiere revisión lingüística antes de publicarse.

Cautelas: alegría no es euforia obligatoria; la ascética no se traduce en autolesión, falta de descanso ni prácticas perjudiciales; servicio no justifica explotación; la vocación sacerdotal no se presenta como superior a otras vocaciones; amistad espiritual no es control ni dependencia.

No se detectaron duplicados literales normalizados internos ni frente a las 378 propuestas anteriores. La revisión semántica queda pendiente. Derechos del texto histórico original, transcripción digital, notas críticas y traducciones quedan diferenciados para la auditoría global. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.

**Conteo CSV verificado:** 43/119 novenas con nueve jornadas preparadas (387/1.071 jornadas; 36,13 %), cero aprobaciones editoriales v2. Restan 76 novenas (684 jornadas). Siguiente entrada del catálogo: **San Juan Pablo II**.


### San Juan Pablo II — nueve jornadas preparadas (30-12-2026)

Se completaron nueve propuestas respetando los temas e intenciones originales de la ficha. Se priorizaron documentos escritos por Juan Pablo II y publicados oficialmente en español por la Santa Sede: homilía del comienzo del pontificado (1978), *Familiaris consortio* (1981), carta a la familia monfortana (2004), mensaje para la XVI Jornada Mundial de la Juventud (2001), *Gratissimam sane* (1994), *Dives in misericordia* (1980), *Salvifici doloris* (1984), *Redemptoris missio* (1990) y *Redemptor hominis* (1979).

La selección mantiene una progresión temática: confianza en Cristo, vocación al amor, espiritualidad mariana, juventud, familia, misericordia y justicia, solidaridad con quien sufre, misión y dignidad humana. En el día 3 se distingue la frase de Juan Pablo II de la fórmula de san Luis María Grignion de Montfort que el Papa comenta como inspiración de Totus Tuus.

Cautelas: no usar «no tengáis miedo» para minimizar peligros; el perdón no cancela justicia ni protección; el sufrimiento no se romantiza ni sustituye atención profesional; la evangelización respeta la libertad de conciencia; la familia no se idealiza ni se usa para justificar violencia.

No se detectaron duplicados literales normalizados internos ni frente a las 387 propuestas anteriores. El análisis semántico transversal queda pendiente. Documentos consultados en traducción oficial española; condiciones de reutilización digital pendientes de auditoría global. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.

**Conteo CSV verificado:** 44/119 novenas con nueve jornadas preparadas (396/1.071 jornadas; 36,97 %), cero aprobaciones editoriales v2. Restan 75 novenas (675 jornadas). Siguiente entrada del catálogo: **San Maximiliano María Kolbe**.


### San Maximiliano María Kolbe — nueve jornadas preparadas (30-12-2026)

Se prepararon nueve jornadas conservando temas e intenciones originales. Se priorizaron cartas, estatutos y conferencias relacionadas con su vida y misión, además de dos documentos pontificios para contextualizar su testimonio.

Se identificaron:
- Carta manuscrita al hermano Juliusz Grzybowski, Mugenzai no Sono, 04-02-1935 (documento 544): dos fragmentos breves sobre entrega generosa y espiritualidad mariana.
- Estatutos originales de la Milicia de la Inmaculada: apostolado mediante ejemplo, palabra y medios de comunicación.
- Carta manuscrita a miembros de la MI, Cracovia, 27–29-03-1920 (documento 28d): trabajo misionero y oración ante el Santísimo.
- Última carta conservada a su madre, Auschwitz, 15-06-1941 (documento 839): manuscrito alemán, con transcripción de archivo y traducción polaca.
- Conferencia n.º 195, 24-11-1938: notas tomadas por el hermano Caesarius Koperski; no es autógrafo.
- Frase sobre el odio y el amor: Benedicto XVI la presenta como palabras que «se le atribuyen», por lo que no se certifica como cita literal de Kolbe.
- Frase sobre la santidad: Juan Pablo II reproduce una referencia bibliográfica concreta a *Escritos de Maximiliano Kolbe*, t. II, p. 715; falta cotejo físico.
- Día 9: se utiliza una expresión de Juan Pablo II sobre el testimonio de Kolbe, explícitamente identificada como voz del Papa.

Cautelas: la consagración mariana conduce a Cristo; el lenguaje de combate es espiritual, nunca violento; la misión respeta libertad de conciencia; no usar la confianza en Dios para justificar violencia ni resignación ante abusos; no presentar el sacrificio como obligación de buscar la muerte ni minimizar el crimen de Auschwitz.

No se detectaron duplicados literales normalizados internos ni frente a las 396 propuestas anteriores. Análisis semántico pendiente. **Derechos:** el sitio de Pisma Niepokalanowa limita expresamente el uso de sus transcripciones digitales al ámbito privado y prohíbe copiar o duplicar sin permiso del editor. Esta advertencia se registra como bloqueo de publicación de cualquier transcripción tomada de ese sitio hasta obtener autorización o establecer una fuente y transcripción lícitas. Las traducciones propuestas son editoriales provisionales. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.

**Conteo CSV verificado:** 45/119 novenas con nueve jornadas preparadas (405/1.071 jornadas; 37,82 %), cero aprobaciones editoriales v2. Restan 74 novenas (666 jornadas). Siguiente entrada del catálogo: **Santa Mónica**.


### Santa Mónica — nueve jornadas preparadas (30-12-2026)

Se prepararon nueve jornadas conservando temas e intenciones originales. La fuente principal es *Confesiones* de san Agustín, libros III y IX. La selección distingue claramente entre:
- Narración y reflexión de Agustín sobre su madre (días 1 y 6, además de 8 y 9).
- Palabras que Agustín recuerda que Mónica pronunció (días 2, 3, 4, 5 y 7), sin presentarlas como escritos autógrafos.
- Síntesis de Benedicto XVI sobre la expresión agustiniana de que Mónica lo engendró dos veces (día 8).

Se incluyeron el recuerdo de la oración de Mónica por Agustín (III, 11, 19), su respuesta sobre el sueño (III, 11, 20), la petición de recordarla ante el altar (IX, 11, 27), su confianza en que nada está lejos de Dios (IX, 11, 28), su alegría al verlo cristiano católico (IX, 10, 26), la descripción de su testimonio conyugal (IX, 9, 19), su disposición sobre la sepultura (IX, 11, 27) y la conversación contemplativa de Ostia (IX, 10, 23).

Cautelas: *Confesiones* es una obra autobiográfica y teológica escrita por Agustín, no un diario de Mónica; sus palabras son recuerdos mediados. La oración materna no convierte a las madres en responsables de la conversión de sus hijos ni garantiza un resultado. El relato conyugal antiguo no justifica violencia ni sumisión ante abusos. La confianza ante la muerte no desprecia el cuerpo, el duelo ni los ritos funerarios.

No se detectaron duplicados literales normalizados internos ni frente a las 405 propuestas anteriores. El análisis semántico queda pendiente. Derechos: obra antigua, pero traducciones españolas modernas y transcripciones digitales pueden tener derechos propios. Identificar traductor, edición y licencia o conseguir autorización antes de publicar. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.

**Conteo CSV verificado:** 46/119 novenas con nueve jornadas preparadas (414/1.071 jornadas; 38,66 %), cero aprobaciones editoriales v2. Restan 73 novenas (657 jornadas). Siguiente entrada del catálogo: **Santa Bernardita Soubirous**.


### Santa Bernardita Soubirous — nueve jornadas preparadas (30-12-2026)

Se cotejó explícitamente la novena de Santa Bernardita con la novena de Nuestra Señora de Lourdes. La segunda ya trabaja oración, conversión, penitencia, confianza, enfermos, Inmaculada Concepción, esperanza, servicio y perseverancia desde la advocación. Para Bernardita se evitó repetir frases de Lourdes y se centró la selección en su historia personal: primera comunión, discernimiento vocacional, servicio a pobres y enfermos, correspondencia con monseñor Laurence, llegada y vida en Nevers, profesión religiosa, interioridad y amor cotidiano.

Fuentes seleccionadas:
- *Cuaderno de notas íntimas*, especialmente la reflexión sobre la primera comunión, reproducida por el Santuario de Lourdes.
- Material pastoral del Santuario «Bernadette, un chemin de vie», que incluye cartas de Bernardita a monseñor Laurence (26-06-1866, 21-08-1866 y 13-02-1868) y una frase de discernimiento vocacional.
- Página institucional «Sus palabras» de la Congregación de las Hermanas de la Caridad de Nevers, que recopila expresiones sobre su elección de vida, vida interior, servicio y últimos días.
- Referencia archivística Nevers Museo © Archivio, 6J1/CNI, para una oración de Bernardita reproducida en boletín CUI 515 (2019), pendiente de cotejo directo con el manuscrito.

Se distingue la autenticidad de cada propuesta: las cartas de 1866 y 1868 tienen fecha y destinatario; el apunte sobre la Eucaristía procede de una transcripción del cuaderno; otras frases son atribuciones institucionales sin folio ni fecha primaria. No se presentan todas como citas autógrafas verificadas.

Cautelas: no confundir la vida de Bernardita con la advocación de Lourdes; no romantizar su enfermedad ni el sufrimiento; la obediencia religiosa no justifica abusos; discernir una vocación implica libertad y acompañamiento. La expresión «No olvidaré a nadie» no se rotula como últimas palabras literales, pues la fuente solo dice «algunos días antes de su muerte».

No se detectaron duplicados literales normalizados internos ni frente a las 414 propuestas anteriores. También se cotejó con la novena de Lourdes para evitar reutilizar sus frases. Análisis semántico global pendiente. Derechos: las páginas y transcripciones institucionales no son automáticamente de licencia abierta; las traducciones son de trabajo y deben revisarse. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.

**Conteo CSV verificado:** 47/119 novenas con nueve jornadas preparadas (423/1.071 jornadas; 39,50 %), cero aprobaciones editoriales v2. Restan 72 novenas (648 jornadas). Siguiente entrada del catálogo: **Santa Clara de Asís**.


### Santa Clara de Asís — nueve jornadas preparadas (30-12-2026)

Se prepararon nueve jornadas a partir de escritos propios de Clara: *Testamento*, *Regla*, cartas I, II y III a santa Inés de Praga y *Bendición*. Se evitó atribuirle frases de san Francisco que Clara cita o incorpora en sus documentos.

Las lecturas se centran en:
1. Cristo como camino (*Testamento* §5).
2. Pobreza evangélica (1.ª carta a Inés §15).
3. Perseverancia en el propósito (2.ª carta §11).
4. Contemplación de Cristo como espejo (3.ª carta §12).
5. Relación con María desde la centralidad de Cristo (3.ª carta §18).
6. Autoridad como servicio (Regla X, §5).
7. Discernimiento de límites corporales y rechazo de austeridad indiscreta (3.ª carta §38; con eco de Job 6,12).
8. Caridad visible en obras (Testamento §59).
9. Amor a Dios, al alma y a las hermanas (Bendición §14).

Fuentes de texto: Directorio Franciscano, traducción de Joaquín M. Beltrán, O.F.M.; edición CapDox de los escritos en inglés, traducida del latín y con aparato crítico adaptado de Claudio Leonardi (2004); Columbia University Epistolae para metadatos de cartas; Benedicto XVI y Juan Pablo II para contexto eclesial.

Cautelas: pobreza evangélica no es precariedad impuesta; perseverancia no obliga a permanecer en relaciones dañinas; contemplación no es evasión; autoridad como servicio no justifica abuso; el día 7 se entiende en su contexto, donde Clara aconseja a Inés moderar una austeridad indiscreta. No promover ayunos extremos ni daño corporal. La referencia mariana del día 5 conduce a Cristo, no atribuye palabras a María.

No se detectaron duplicados literales normalizados internos ni frente a las 421 citas anteriores. Análisis semántico pendiente. Derechos: traducción moderna y transcripción digital del Directorio Franciscano no son automáticamente de dominio público ni de licencia abierta. Verificar permisos antes de reproducir en la PWA. Las nueve filas quedan en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.

**Conteo CSV verificado:** 48/119 novenas con nueve jornadas preparadas (432/1.071 jornadas; 40,34 %), cero aprobaciones editoriales v2. Restan 71 novenas (639 jornadas). Siguiente entrada del catálogo: **San Chárbel Makhlouf**.



### San Chárbel Makhlouf — nueve jornadas preparadas (30-12-2026)

Se completaron 9/9 propuestas conservando temas e intenciones originales. La carta apostólica de canonización de Pablo VI, *Quamvis Libanus* (09-10-1977), declara que Chárbel no dejó escritos ni cartas; no se le atribuyen frases devocionales sin fuente. Las nueve citas son bíblicas RVR1909: Mc 10,28-30; 1 R 19,11-13; Lc 22,19-20; 1 Ts 4,11-12; 2 Co 8,9; 2 Co 1,3-4; 1 Pe 2,21-23; Jn 14,27; Jn 12,24. Se cotejaron contra las 432 jornadas anteriores: no se detectaron referencias repetidas; análisis semántico pendiente. Se distingue la oración siríaca «O Padre de la Verdad» como oración litúrgica y no como escrito del santo. Se registra discrepancia de precisión en la fecha del ataque durante la liturgia: JSON indica 16-12-1898; la cronología oficial de la Orden solo dice la semana anterior a Navidad. No se modificaron JSON, servicios ni contenido visible de main. Las nueve filas están en PROPUESTA_PREPARADA, no aprobadas.

**Conteo CSV verificado:** 49/119 novenas con nueve jornadas preparadas (441/1.071 jornadas; 41,18 %), cero aprobaciones editoriales v2. Restan 70 novenas (630 jornadas). Siguiente entrada del catálogo: **Santa Marta de Betania**.



### Santa Marta de Betania — nueve jornadas preparadas (30-12-2026)

Se completaron 9/9 propuestas conservando temas, intenciones, oraciones y acciones originales. Al ser Marta una figura bíblica, no se inventa un corpus de escritos personales: se priorizan sus palabras evangélicas cuando son pertinentes. Jn 11,27 recoge su profesión de fe en RVR1909; se evita repetir Jn 11,21 ya usado en el campo quote general del JSON. Lecturas: Rom 12,9-13; 1 Pe 4,8-11; Lc 10,38-42; Jn 11,17-27; Col 3,12-17; Flp 4,6-7; Jn 12,1-8; Jn 11,28-44; Jn 15,9-17. Ninguna referencia aparece en las 441 jornadas anteriores; cotejo semántico pendiente. El decreto vaticano de 26-01-2021 establece memoria conjunta de Marta, María y Lázaro el 29 de julio. No se identificó advocación mariana particular que justifique cruce de citas. Se evita confundir a María de Betania con María Magdalena o con la mujer pecadora de Lc 7. No se modificaron JSON, servicios ni contenido visible de main. Nueve filas en PROPUESTA_PREPARADA, no aprobadas.

**Conteo CSV verificado:** 50/119 novenas con nueve jornadas preparadas (450/1.071 jornadas; 42,02 %), cero aprobaciones editoriales v2. Restan 69 novenas (621 jornadas). Siguiente entrada del catálogo: **Santa Mónica**.


---

## Estado de continuidad autoritativo — 30-12-2026

Esta actualización sustituye los resúmenes cuantitativos históricos anteriores cuando exista discrepancia. El CSV `docs/registro-cotejo-novenas-v2.csv` de la rama `editorial/auditoria-lecturas-espirituales-119` es la fuente de verdad por jornada.

- Universo: 121 novenas totales; Navidad y Divina Misericordia excluidas; 119 auditables = 1.071 jornadas.
- Comprobación directa del CSV: 50 novenas con nueve filas (días 1–9) en estado `PROPUESTA_PREPARADA`; 450 jornadas; 42,02 %.
- Restantes: 69 novenas / 621 jornadas.
- Aprobaciones editoriales definitivas: 0.
- Última novena preparada: Santa Marta de Betania (`santa-marta-de-betania`).
- Próxima pendiente según orden de `data/novenas.json`: **Santa Teresa de Calcuta** (`santa-teresa-de-calcuta`).
- Santa Mónica (`santa-monica`) ya está preparada 9/9. Sus citas proceden principalmente de *Confesiones* de san Agustín, libros III y IX; son palabras de Mónica transmitidas por Agustín, no escritos de autoría de Mónica. Quedan pendientes cotejo de edición/traducción, literalidad y derechos. No rehacer.
- Al abrir un chat nuevo, comprobar primero CSV, después catálogo y luego este seguimiento. Nunca inferir la siguiente novena a partir de notas históricas sin cotejar el identificador en el CSV.
- PR #243 continúa abierto, sin fusionar. No modificar JSON/servicios/main durante la auditoría editorial.

### Trabajo que sigue: Santa Teresa de Calcuta

Leer `data/santa-teresa-de-calcuta.json` y conservar exactamente sus nueve temas e intenciones originales. Investigar escritos auténticos, cartas, discursos y documentos de la congregación; verificar que cada cita sea textual, su autoría y localización. Evitar frases populares atribuidas sin fuente primaria. Registrar nueve propuestas en el CSV, cotejar duplicados internos y transversales frente a las 450 jornadas previas y actualizar el avance solo después de comprobar las nueve filas.

---

## Santa Teresa de Calcuta — 9/9 propuestas preparadas (30-12-2026)

- Se completaron las nueve filas reservadas de Santa Teresa de Calcuta en el CSV, conservando los temas e intenciones originales del JSON.
- Se priorizaron palabras documentadas de Teresa: carta a Mons. Périer (25-01-1947), entrevista de 1974, mensaje a la IV Conferencia Mundial sobre la Mujer (1995), carta general MGL 207 (09-12-1988), discurso de Thomas Aquinas College (1982), carta al P. Joseph Neuner (c.1961), Conferencia Nobel (11-12-1979) y última carta general (05-09-1997).
- No se detectaron duplicados literales exactos frente a las 450 jornadas anteriores ni dentro de las nueve propuestas. Los días 5 y 8 usan la misma intervención de 1982, pero fragmentos diferentes y no repetidos.
- La frase del JSON «No podemos hacer grandes cosas; sólo pequeñas cosas con un gran amor» continúa sin localización primaria exacta. El Mother Teresa Center advierte que una formulación popular similar es una paráfrasis y no una cita auténtica. No considerarla verificada.
- Las palabras de Teresa están protegidas según la política de derechos del Mother Teresa Center, que solicita permiso escrito previo. Traducciones castellanas, ediciones y permisos pendientes; no implementar las citas hasta resolverlos.
- La carta a Neuner sobre «amar la oscuridad» debe presentarse como experiencia espiritual particular acompañada, nunca como elogio del sufrimiento ni como indicación de permanecer en situaciones dañinas.
- La última carta general del 05-09-1997 quedó sin firma por la muerte de Teresa; distinguir el texto de la nota de envío de la hermana Nirmala.
- No se modificaron JSON, servicios ni main.

**Nuevo estado autoritativo comprobado en CSV:** 51/119 novenas preparadas; 459/1.071 jornadas; 42,86 %; 68 novenas / 612 jornadas pendientes; cero aprobaciones definitivas. Última preparada: Santa Teresa de Calcuta. **Siguiente novena: San Francisco Javier** (san-francisco-javier). PR #243 sigue abierto y en borrador; no fusionar sin autorización expresa.


---

## San Francisco Javier — 9/9 propuestas preparadas (30-12-2026)

- Se completaron las nueve filas reservadas en el CSV, sin duplicar registros y conservando exactamente los nueve temas e intenciones originales de la ficha.
- Se priorizaron cartas propias: carta 15 (Goa, 20-09-1542), carta 96 (Cochín, 29-01-1552), carta 90 (Kagoshima, 05-11-1549), carta 129 (Singapur, 22-07-1552) y carta 125 (Singapur, 21-07-1552).
- Se prepararon fragmentos para llamada, oración, misión, servicio, encuentro intercultural, perseverancia, valentía prudente, universalidad y entrega/esperanza.
- No se detectaron duplicados literales normalizados dentro de las nueve citas ni frente a las 459 jornadas preparadas. Cotejo semántico pendiente.
- Bloqueo de derechos: la transcripción consultada de Fundación GRATIS DATE indica copyright © 2026 y se basa en selecciones/ediciones modernas. No publicar los fragmentos hasta identificar edición, traductor, titularidad y permiso. Cotejar cada pasaje con la edición crítica de Zubillaga (BAC, 1980).
- Cautelas: no atribuir como oración personal aislada una fórmula que Javier propone a universitarios; no romantizar el peligro de la misión a China; tratar la historia de evangelización del siglo XVI con contexto crítico y respeto actual a la libertad religiosa y cultural.
- No se modificaron JSON, servicios ni main. Las propuestas siguen sin aprobación.

Conteo comprobado: 52/119 novenas; 468/1.071 jornadas (43,70 %); 0 aprobaciones definitivas. Restan 67 novenas (603 jornadas). Siguiente según el catálogo: San Luis Gonzaga (san-luis-gonzaga).


Identificadores del corte San Francisco Javier: CSV SHA `9362a8488e6e863805489f9dfd9daf9c0a9c25ac`; ficha JSON sin cambios SHA `d9a45ba350dac380f75a8ea36f7443a078e684b9`; PR #243 head tras la corrección de intenciones `abee8ed178f23d75630ccc70942416da0a89ce2e`.

### San Luis Gonzaga — 9/9 propuestas preparadas (30-12-2026)

Se completaron las nueve filas reservadas para San Luis Gonzaga (san-luis-gonzaga), conservando exactamente los nueve temas, intenciones, preguntas de reflexión, oraciones diarias y acciones originales de data/san-luis-gonzaga.json. No se modificó la ficha JSON, servicios ni main.

Se priorizaron dos fragmentos de escritos propios: la carta a su madre del 11-12-1587, en la que pide oración para perseverar en sus votos y avanzar en la vocación recibida; y la carta a su madre del 10-06-1591, de la que se toma la petición del don del Espíritu Santo y consuelo. Las otras siete jornadas emplean referencias bíblicas RVR1909: 1 Tim 4,12; 1 Cor 6,19-20; 2 Tim 2,15; 1 Jn 3,18; Mt 6,21; Rom 5,3-5; 1 Pe 4,10. No se usó como cita verificada la oración mariana ni los fragmentos de «Reglas para sí mismo» divulgados en páginas devocionales, porque falta localizar su procedencia exacta en una edición crítica.

Las traducciones castellanas de las cartas son provisionales. La edición histórica de O'Connor (1891) y el Santuario de San Luis Gonzaga ofrecen transcripciones útiles para localizar los textos, pero todavía falta cotejar el original y la edición crítica de *Luigi Gonzaga, lettere e scritti* (ed. G. Giachi). No se reutilizan literalmente las traducciones modernas de la Arquidiócesis de Bogotá ni del Santuario. Las dos citas propias quedan con bloqueo de publicación hasta confirmar edición, traducción, titularidad y permisos. El RVR1909 también queda pendiente de cotejo literal final.

Cautelas editoriales: la jornada 4 presenta el cuidado del cuerpo desde su dignidad, sin vergüenza ni control moralizante; la jornada 8 no debe glorificar la enfermedad o el sufrimiento ni recomendar abandonar tratamientos o soportar daños. No se detectaron duplicados literales normalizados dentro de las nueve propuestas ni frente a las 468 jornadas anteriores; cotejo semántico transversal pendiente. Las nueve filas quedan en PROPUESTA_PREPARADA, no aprobadas.

Conteo CSV verificado: 53/119 novenas preparadas (477/1.071 jornadas; 44,54 %), cero aprobaciones editoriales definitivas. Restan 66 novenas / 594 jornadas. Última preparada: San Luis Gonzaga (san-luis-gonzaga). Siguiente según data/novenas.json: Santa Lucía de Siracusa (santa-lucia-de-siracusa). PR #243 sigue abierto y en borrador; no fusionar sin autorización expresa.

Identificadores del corte San Luis Gonzaga: CSV SHA `24f0f1dd8b68be2e1c37b074a78cf652d38254ec`; ficha JSON sin cambios SHA `6a62fe9a3b7d558b65f90d8f172bc95b432cbd16`; commit CSV `2ae694cdde8398c3b711651db8321f4dea6b0caa`.

### Cotejo de control — San Francisco Javier (30-12-2026)

A petición del usuario se revisaron de nuevo las nueve citas de San Francisco Javier contra la transcripción digital de Fundación GRATIS DATE y sus cartas identificadas. Las nueve están efectivamente incorporadas en las nueve filas del CSV y se localizaron en el texto consultado: carta 15, §§7, 8 y 12 (Goa, 20-09-1542); carta 96 (Cochín, 29-01-1552); carta 90, §§28, 41 y 58 (Kagoshima, 05-11-1549); carta 129, §8 (Estrecho de Singapur, 22-07-1552); carta 125, §10 (Estrecho de Singapur, 21-07-1552). La cita del día 8 estaba descrita como «inmediatamente antes del §59»; se corrigió su localización exacta a §58. El día 9 corresponde al §10 de la carta 125. No se sustituyeron citas ni se alteraron los temas, intenciones o contenido de la novena.

La revisión confirma la correspondencia textual en la transcripción, pero no equivale todavía a un cotejo crítico con los manuscritos u originales ni con la edición crítica de Zubillaga (BAC, 1980). La propia introducción de Fundación GRATIS DATE indica que la selección de Sempere (1956) sigue el texto y numeración de Zubillaga (1953), y la página lleva aviso de copyright © 2026. Se mantiene el bloqueo de publicación hasta verificar traducción, edición, titularidad y permisos. Las citas del día 1 y del día 8 requieren especial cuidado contextual: la primera es una fórmula que Javier propone a universitarios, no una oración autógrafa individual; la segunda refleja el lenguaje misionero del siglo XVI y no debe usarse para justificar coacción o desprecio cultural.

CSV actualizado tras corrección de localización: SHA `3f3982cc51d84cbac2a83e706007bee5577db091`; commit `2802394cd0576440e48234551c9027f6002349a9`. Las nueve filas siguen en PROPUESTA_PREPARADA, no aprobadas.


### Santa Lucía de Siracusa — 9/9 propuestas preparadas (30-12-2026)

Se completaron las nueve filas reservadas para Santa Lucía de Siracusa (santa-lucia-de-siracusa), conservando exactamente los temas, intenciones, preguntas de reflexión, oraciones diarias y acciones de data/santa-lucia-de-siracusa.json. No se modificó la ficha JSON, servicios ni main. No se conocen escritos propios conservados de Santa Lucía; por ello no se le atribuyen frases. Las nueve lecturas propuestas son bíblicas RVR1909, no citas de la mártir.

Referencias seleccionadas, sin repetición literal de localización entre sí ni frente a las 475 citas textuales previas: 1 Jn 1,5; 1 Cor 4,2; 2 Tim 1,7; Jn 9,3; 1 Cor 6,19; Heb 13,3; Is 58,10; Jn 12,36; Flp 2,15. Los fragmentos fueron cotejados con las transcripciones RVR1909 enlazadas en el CSV. Para la primera jornada se tuvo en cuenta además que el papa Francisco retoma 1 Jn 1,5-7 en su carta a la Iglesia de Siracusa del 13-12-2024; esa referencia pontificia es contextual, no una cita de Lucía.

La evidencia histórica se trata con cautela: el epitafio griego de Euskia, datado a comienzos del siglo V, documenta que la fiesta de Lucía ya se celebraba en Siracusa; el proyecto epigráfico I.Sicily lo cataloga como la evidencia más antigua conocida de su culto. Esto respalda la antigüedad de la veneración, pero no demuestra los detalles narrativos de las actas posteriores. No se presentan como hechos comprobados los episodios legendarios sobre los ojos, el pretendiente o los interrogatorios. La tradición del martirio se distingue de los datos arqueológicos.

Cautelas pastorales: día 3 no glorificar el sufrimiento ni alentar riesgos; día 4 rechazar explícitamente que la discapacidad visual sea culpa o castigo, y no reducir a la persona a su discapacidad; día 5 abordar la pureza desde la dignidad integral, sin vergüenza ni control del cuerpo; día 6 acompañar a personas vulnerables con acciones concretas. La referencia a la carta pontificia de 2024 se utiliza para contextualizar compasión y fraternidad, no como palabras de Santa Lucía.

Las nueve citas nuevas no repiten literalmente ninguna de las 475 citas textuales previas ni entre sí. Sin embargo, el barrido de integridad del CSV completo detectó cuatro grupos de duplicados textuales preexistentes en otras novenas: Mt 2,14 (San José / Divino Niño Jesús); 1 Pe 4,10 (San Cayetano / Santa Marta); Flp 4,6 (San Expedito / Santa Marta); y Mc 10,14 (Beata Clara Fey / Divino Niño Jesús). También aparecen 12 coincidencias adicionales de localización con fragmentos distintos, que no deben confundirse automáticamente con duplicados. Estas incidencias no se corrigieron en el trabajo de Santa Lucía y quedan pendientes de conciliación retroactiva. El cotejo semántico global sigue pendiente. RVR1909 es una traducción de dominio público; mantener el enlace como localizador y no copiar elementos editoriales de las páginas consultadas. Las nueve filas quedan en PROPUESTA_PREPARADA, no aprobadas. No se modificaron JSON, servicios ni main.

Conteo CSV verificado: 54/119 novenas preparadas (486/1.071 jornadas; 45,38 %), cero aprobaciones editoriales definitivas. Restan 65 novenas / 585 jornadas. Última preparada: Santa Lucía de Siracusa (santa-lucia-de-siracusa). Siguiente según el orden vigente de data/novenas.json: Santa Cecilia (santa-cecilia). PR #243 sigue abierto y en borrador; no fusionar sin autorización expresa.

Identificadores del corte Santa Lucía: CSV SHA `19aa5246c0cda91a57eb0ed9a9bd6870919089c8`; commit CSV `e8c4be8570040d437d4b12305a25e77143cb5a7d`; ficha JSON sin cambios SHA `ebefc425855dc358b58e6e7d9ebb155b98db5fa5`; PR #243 continúa abierto y en borrador; consultar su head vigente directamente en GitHub, pues cada actualización documental genera un nuevo commit.


### Corrección transversal de citas repetidas y Santa Cecilia — 30-12-2026

Se corrigieron cuatro grupos de citas textuales duplicadas detectadas en el cotejo transversal del catálogo:
- Mt 2,14: se conserva en San José (día 5); se sustituye en Divino Niño Jesús (día 7) por Deut 10,18-19, sobre justicia hacia personas vulnerables y acogida del extranjero.
- 1 Pe 4,10: se conserva en Santa Marta (día 2); se sustituye en San Cayetano (día 1) por Rom 12,6, sobre los dones recibidos y la vocación.
- Flp 4,6: se conserva en Santa Marta (día 6); se sustituye en San Expedito (día 9) por 2 Tes 3,13, sobre perseverar en el bien.
- Mc 10,14: se conserva en Divino Niño Jesús (día 6); se sustituye en Beata Clara Fey (día 3) por Deut 6,7, sobre la transmisión cotidiana de la fe a los hijos.

Al validar las nuevas propuestas apareció una coincidencia adicional: 1 Cor 12,4 ya estaba en Espíritu Santo (día 9). Se reemplazó en Santa Cecilia (día 1) por Stg 1,17. Se ejecutó de nuevo la normalización de las 493 citas registradas: **cero grupos de duplicado literal exacto** en el CSV.

Criterio de control: comparar texto de cita normalizado (acentos, mayúsculas, signos y espacios) entre todas las novenas, no solo dentro de la ficha en curso. Las coincidencias de referencia bíblica con fragmentos distintos deben analizarse semánticamente y no declararse duplicados literales de forma automática; quedan sujetas al cotejo de pertinencia y similitud temática. No se alteraron JSON, oraciones, servicios ni main.

### Santa Cecilia — 9/9 propuestas preparadas (30-12-2026)

Se completaron las nueve filas reservadas de Santa Cecilia (santa-cecilia), conservando exactamente temas, intenciones, preguntas de reflexión, oraciones y acciones de data/santa-cecilia.json. No se modificó la ficha JSON ni el código. Como no se conocen escritos propios conservados de Cecilia, ninguna frase se le atribuye; las nueve lecturas son bíblicas RVR1909.

Lecturas: día 1 Stg 1,17 (dones como dádiva de Dios); día 2 Sal 150,6 (alabanza); día 3 Jn 14,21 (fidelidad a Cristo); día 4 Hch 5,29 (conciencia y obediencia a Dios); día 5 Flp 4,8 (integridad y pureza interior); día 6 1 Cor 10,31 (orientar la creatividad y las acciones a la gloria de Dios); día 7 Ef 5,19 (canto y oración comunitaria); día 8 Is 40,31 (esperanza); día 9 1 Tes 5,18 (gratitud y entrega).

Cautela histórica importante: la asociación de Cecilia con la música no debe presentarse como un dato biográfico probado. El estudio de John A. Rice, *Saint Cecilia in the Renaissance: The Emergence of a Musical Icon* (University of Chicago Press, 2022), explica que la asociación se desarrolló mediante liturgia, arte y tradiciones posteriores; hasta el siglo XV no aparece como figura vinculada a la música. Por ello se presenta como patronazgo y tradición, no como evidencia de que tocara instrumentos o cantara históricamente. Los relatos detallados de su pasión también se distinguen de los datos firmes sobre su culto.

Cautelas pastorales: Hch 5,29 se contextualiza como testimonio de conciencia y libertad religiosa, sin justificar coacción o violencia; Flp 4,8 se interpreta sin moralismo ni vergüenza corporal; Is 40,31 no se utiliza para glorificar el sufrimiento; 1 Tes 5,18 no obliga a agradecer abusos o injusticias. Las nueve filas quedan en PROPUESTA_PREPARADA, no aprobadas. RVR1909 es texto de dominio público; los enlaces son localizadores.

Conteo CSV verificado: 55/119 novenas preparadas (495/1.071 jornadas; 46,22 %), cero aprobaciones editoriales definitivas. Restan 64 novenas / 576 jornadas. Última preparada: Santa Cecilia (santa-cecilia). Siguiente según data/novenas.json: Santa Bárbara (santa-barbara). PR #243 sigue abierto y en borrador; no fusionar sin autorización expresa.

Identificadores del corte Santa Cecilia: CSV SHA `3056d834b2150aa452c9c73b58a82bd06b6da020`; commit de preparación `ca31dae409747a6e18f22b5a4bb9f31e3df67294`; commit de corrección adicional de la jornada 1 `58181df61843795f78459f36bcc5b285cf0a6eca`; ficha JSON sin cambios SHA `2b6b3a9a9dcad52d74e98d0da2e20225e1e3ff8b`.


### Santa Bárbara — 9/9 propuestas preparadas (30-12-2026)

Se completaron las nueve filas reservadas de Santa Bárbara (santa-barbara), conservando exactamente temas, intenciones, preguntas de reflexión, oraciones y compromisos de `data/santa-barbara.json`. No se modificó la ficha JSON, el catálogo ni el código. No se conocen escritos propios verificables de Santa Bárbara; no se le atribuyen frases. Las nueve lecturas son bíblicas RVR1909.

Lecturas: día 1 Mt 7,24-25 (fe que escucha y practica); día 2 1 Pe 3,14 (valentía sin dejarse dominar por el temor); día 3 Pr 14,15 (discernimiento); día 4 Lc 10,7 (dignidad del trabajo y sustento del obrero, en el contexto de la misión de los setenta); día 5 1 Re 19,5-8 (descanso, alimento y cuidado de Elías agotado); día 6 Dt 22,8 (prevención de accidentes y responsabilidad por la seguridad ajena); día 7 Pr 15,1 (palabras que desescalan conflictos); día 8 Miq 7,7 (esperanza en medio de la injusticia); día 9 2 Pe 3,18 (crecimiento continuo en la gracia y el conocimiento de Cristo).

Cotejo transversal: las nueve referencias propuestas no aparecen en las 493 citas textuales que había registradas antes de Santa Bárbara. Tras incorporarlas, el CSV contiene 502 citas textuales. La normalización de acentos, mayúsculas, puntuación, comillas y espacios dio **cero grupos de duplicado literal exacto** en las 502 citas. También se comprobó que ninguna de las nueve referencias bíblicas se repite en el registro previo. Se revisó la proximidad temática para evitar repeticiones evidentes; esto no significa que desaparezcan afinidades generales entre virtudes como fe, esperanza, prudencia y fortaleza.

Cautelas históricas y pastorales: el estudio de Fernando Gutiérrez Baños, Universidad de Valladolid, en *IKON* 14 (2021), documenta la difusión del culto en Occidente a través de Roma desde el siglo VII y la presencia de un fresco de Santa Bárbara en Santa Maria Antiqua; sitúa las versiones latinas de la *passio* en la transmisión altomedieval. La biografía concreta —Dióscoro, la torre y los detalles del martirio— no cuenta con confirmación histórica independiente. Se presenta la tradición como tradición, sin convertirla en biografía demostrada. En las lecturas, 1 Pe 3,14 no glorifica la persecución; Lc 10,7 se mantiene en su contexto de los enviados y su sustento; 1 Re 19 no glorifica el agotamiento; Dt 22,8 aporta un principio histórico de prevención, no una norma técnica moderna; Pr 15,1 no exige tolerar violencia; Miq 7,7 se lee sin fomentar desconfianza familiar.

Conteo CSV verificado: **56/119 novenas preparadas (504/1.071 jornadas; 47,06 %)**, cero aprobaciones editoriales definitivas. Restan 63 novenas / 567 jornadas. Última preparada: Santa Bárbara (santa-barbara). Siguiente según `data/novenas.json`: San Roque (san-roque).

Conciliación del universo: `data/novenas.json` contiene 120 entradas (119 novenas estándar auditables y Divina Misericordia, excepción no editable). La Novena de Navidad es la segunda excepción y se mantiene fuera de ese catálogo; por ello el inventario acordado es de 121 novenas en total, 119 auditables.

PR #243 continúa abierto y en borrador; no fusionar sin autorización expresa. No se modificaron JSON, servicios ni `main`.

Identificadores del corte Santa Bárbara: CSV SHA `73f5b908c98415efaf97639b6407e610596352cb`; commit de actualización del CSV `bab742222e3941f7525c63332490aa0d0cfe7d44`; ficha JSON sin cambios SHA `b36d8d61149b9492b6409c74d41cb664517d9725`; catálogo sin cambios SHA `3479f70ed8689a23f594a29cd0ae7cd0471b5694`.


### San Roque — 9/9 propuestas preparadas (30-12-2026)

Se completaron las nueve filas reservadas de San Roque (san-roque), conservando exactamente temas, intenciones, preguntas de reflexión, oraciones y compromisos de `data/san-roque.json`. No se modificó la ficha JSON, el catálogo ni el código. No se conocen escritos propios verificables de San Roque; no se le atribuyen frases. Las nueve lecturas son bíblicas RVR1909.

Lecturas: día 1 Is 58,7 (caridad que comparte y acoge); día 2 Gál 6,10 (hacer el bien a todos); día 3 Mc 1,41 (Jesús se acerca con misericordia al hombre con una afección cutánea); día 4 Sal 121,8 (confianza durante la peregrinación y los desplazamientos); día 5 Stg 5,14 (oración comunitaria por el enfermo); día 6 1 Tes 5,11 (consuelo y apoyo mutuo); día 7 1 Pe 4,9 (hospitalidad); día 8 Rom 12,10 (honrar a los demás y servir sin buscar prestigio); día 9 Hch 20,35 (generosidad; enseñanza de Jesús transmitida por Pablo).

Cotejo transversal: las nueve referencias no aparecen entre las 504 referencias registradas antes de San Roque. Tras incorporarlas, el CSV contiene 513 jornadas preparadas y 511 citas textuales (dos jornadas de San Ignacio están registradas como síntesis editoriales, no como citas literales). La normalización de acentos, mayúsculas, puntuación, comillas y espacios dio **cero grupos de duplicado literal exacto** en las 511 citas. Las nueve referencias son distintas entre sí y no se repiten en el registro previo. Se revisó proximidad temática: los pasajes se distribuyen entre justicia social, servicio, compasión, peregrinación, oración, consuelo, hospitalidad, humildad y generosidad.

Cautela histórica: la Biblioteca Nacional de Francia indica que la cronología biográfica no puede establecerse y que las primeras vidas latinas conservadas son tardías (Acta breviora, después de 1430; vida de Francesco Diedo, 1478). La BnF sitúa el culto en Montpellier hacia 1420; sin embargo, el historiador Pierre Bolle, en *Études Héraultaises* (2009), cuestiona que exista una mención inequívoca del culto en Montpellier antes de 1505 y documenta una referencia en Pamiers en 1407. Por tanto, la relación tradicional con Montpellier debe distinguirse de la cronología biográfica y de los debates sobre los primeros testimonios locales del culto. No se presenta como comprobada la secuencia biográfica detallada, el episodio del perro ni la curación milagrosa. No se conocen escritos propios del santo.

Cautelas pastorales: Mc 1,41 no permite equiparar automáticamente la afección bíblica llamada lepra con la enfermedad de Hansen actual; el contacto físico debe respetar la voluntad y las medidas sanitarias. Stg 5,14 no sustituye atención médica ni promete curación automática. Sal 121,8 no garantiza ausencia de accidentes ni reemplaza prevención. La caridad incluye justicia y solidaridad; el servicio no exige descuidar límites personales ni dar más allá de las propias posibilidades.

Conteo CSV verificado: **57/119 novenas preparadas (513/1.071 jornadas; 47,90 %)**, cero aprobaciones editoriales definitivas. Restan 62 novenas / 558 jornadas. Última preparada: San Roque (san-roque). Siguiente según `data/novenas.json`: San Pancracio (san-pancracio).

El universo acordado se mantiene: 121 novenas totales, dos excepciones no editables (Navidad y Divina Misericordia) y 119 novenas estándar auditables. `data/novenas.json` contiene 120 entradas porque Navidad se gestiona fuera de ese catálogo.

PR #243 continúa abierto y en borrador; no fusionar sin autorización expresa. No se modificaron JSON, servicios ni `main`.

Identificadores del corte San Roque: CSV SHA `870197500da997f3f75f80ab833259fc70dc4713`; commit de preparación del CSV `d9e369b64e8d133a0c024e2ba6a963ff937b90cc`; ficha JSON sin cambios SHA `659fe3769b7a59bcf89b231bfc90ceaed6b4ac97`; catálogo sin cambios SHA `3479f70ed8689a23f594a29cd0ae7cd0471b5694`.


### San Pancracio — 9/9 propuestas preparadas (30-12-2026)

Se completaron las nueve filas reservadas de San Pancracio (san-pancracio), conservando exactamente temas, intenciones, preguntas de reflexión, oraciones y compromisos de `data/san-pancracio.json`. No se modificó la ficha JSON, el catálogo ni el código. No se conocen escritos propios verificables de San Pancracio; no se le atribuyen frases. Las nueve lecturas son bíblicas RVR1909.

Lecturas: día 1 Heb 11,1 (fe como confianza en lo que se espera); día 2 Rom 12,21 (responder al mal con el bien, sin reproducir violencia); día 3 Ecl 11,9-10 (alegría juvenil y responsabilidad); día 4 Ef 4,28 (trabajo honrado unido a compartir con quien necesita); día 5 Mt 6,32-33 (Dios conoce las necesidades y Jesús llama a buscar primero el Reino y su justicia); día 6 Sal 128,1-3 (trabajo, gratitud y cuidado familiar); día 7 Dt 15,7-8 (no cerrar el corazón ni la mano ante la pobreza); día 8 Sal 62,5-8 (descansar en Dios y derramar ante Él el corazón); día 9 Heb 10,23-25 (mantener la esperanza y sostenerse mutuamente en el amor y las buenas obras).

Cotejo transversal: las nueve referencias no aparecen entre las 513 jornadas preparadas antes de San Pancracio. Las nueve son distintas entre sí. Tras incorporarlas, el CSV contiene 522 jornadas preparadas y 520 citas textuales (se mantienen dos jornadas de San Ignacio registradas como síntesis editoriales, no como citas literales). La normalización de acentos, mayúsculas, puntuación, comillas y espacios no detectó coincidencias literales exactas entre las nueve nuevas citas y las 511 citas textuales previas, ni duplicados internos. El registro previo tenía cero grupos de duplicados literales exactos; al añadir estas nueve citas, el control sigue sin grupos duplicados exactos. Se revisó también la proximidad temática: los pasajes se distribuyen entre fe, valentía no violenta, discernimiento juvenil, trabajo y solidaridad, confianza ante las necesidades, cuidado familiar, generosidad, esperanza y perseverancia comunitaria.

Cautela histórica: el Martirologio Romano publicado por la Santa Sede conmemora a Pancracio como mártir adolescente sepultado en la vía Aurelia y refiere la basílica levantada por el papa Símaco y la exhortación de Gregorio Magno a imitar su amor a Cristo. Estos datos sustentan la antigüedad del culto romano, pero no confirman los detalles biográficos de las passiones posteriores. La documentación arqueológica de la zona acredita el uso antiguo de la necrópolis; no debe confundirse ese dato con prueba independiente de cada episodio de la narración. La historia detallada sobre sus padres, su tío Dionisio, el bautismo y el diálogo con Diocleciano se presenta como tradición hagiográfica, no como biografía demostrada. No se afirma una edad exacta ni un año preciso del martirio. La asociación popular de San Pancracio con empleo y necesidades económicas pertenece al desarrollo de la devoción y no constituye una promesa de prosperidad ni un patronazgo histórico documentado. No se conocen escritos propios del santo.

Cautelas pastorales: Heb 11,1 no convierte la fe en garantía de éxito económico; Rom 12,21 no pide a víctimas de abuso permanecer en peligro; Ecl 11,9-10 no debe usarse para avergonzar o controlar a los jóvenes; Ef 4,28 no culpabiliza a las personas desempleadas ni ignora barreras estructurales; Mt 6,32-33 no promete dinero o empleo inmediato; Sal 128 se lee sin imponer un único modelo familiar; Dt 15,7-8 aporta un principio de solidaridad dentro del marco social del antiguo Israel, no sustituye políticas públicas ni exige dar más allá de las posibilidades; Sal 62 no niega el sufrimiento; Heb 10,23-25 no obliga a permanecer en comunidades dañinas.

Fuentes históricas: Martirologio Romano, Santa Sede (12 de mayo): https://www.vatican.va/roman_curia/pontifical_academies/cult-martyrum/martiri/009.html ; Catacumbas de Italia, folleto oficial sobre San Pancracio: https://www.catacombeditalia.va/content/dam/archeologiasacra/Documenti/brochure_catacombe_Spancrazio_v4_.pdf ; Turismo Roma, Basílica y Catacumbas de San Pancracio: https://www.turismoroma.it/es/node/894 ; Conferencia Episcopal Francesa, Nominis: https://nominis.cef.fr/contenus/saint/1145/Saints-Pancrace-et-Denis.html . Fuentes bíblicas RVR1909: https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Hebreos/11 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Romanos/12 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Eclesiast%C3%A9s/11 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Efesios/4 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Mateo/6 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Salmos/128 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Deuteronomio/15 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Salmos/62 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Hebreos/10 .

Conteo CSV verificado: **58/119 novenas preparadas (522/1.071 jornadas; 48,74 %)**, cero aprobaciones editoriales definitivas. Restan 61 novenas / 549 jornadas. Última preparada: San Pancracio (san-pancracio). Siguiente según `data/novenas.json`: San Patricio (san-patricio).

El universo acordado se mantiene: 121 novenas totales, dos excepciones no editables (Navidad y Divina Misericordia) y 119 novenas estándar auditables. `data/novenas.json` contiene 120 entradas porque Navidad se gestiona fuera de ese catálogo.

PR #243 continúa abierto y en borrador; no fusionar sin autorización expresa. No se modificaron JSON, servicios ni `main`.

Identificadores del corte San Pancracio: CSV SHA `c1cc4e6b4d3ccf195483f2e52496ba64de6e817a`; commit de preparación del CSV `ab27b97fd3bfaf4362532d3910cd31b082fe07cc`; ficha JSON sin cambios SHA `4d32be32c036969058f3e20e8793616e9ba5237f`; catálogo sin cambios SHA `3479f70ed8689a23f594a29cd0ae7cd0471b5694`.


### San Patricio — 9/9 propuestas preparadas (30-12-2026)

Se completaron las nueve filas reservadas de San Patricio (san-patricio), conservando exactamente los temas, intenciones, preguntas de reflexión, oraciones y compromisos de `data/san-patricio.json`. No se modificó la ficha JSON, el catálogo ni el código. A diferencia de muchos santos anteriores, Patricio sí dejó dos escritos auténticos conservados: la `Confessio` y la `Epistola ad milites Corotici`. Para las nueve jornadas se priorizaron fragmentos de la `Confessio`, no citas bíblicas ni frases devocionales de atribución dudosa.

Lecturas propias de Patricio: día 1 `Confessio` §3 (gratitud por los beneficios y la gracia recibidos); día 2 §16 (crecimiento del amor de Dios, reverencia y fe durante su cautiverio); día 3 §26 (oración para que la falta de quienes lo sometieron a una prueba no les fuera imputada como pecado); día 4 §14 (dar a conocer el don de Dios y anunciar su nombre fielmente y sin temor); día 5 §37 (Dios obrando en él para que acudiera a los pueblos de Irlanda a predicar el Evangelio); día 6 §34 (gratitud porque Dios lo mantuvo fiel durante la prueba); día 7 §2 (misericordia de Dios hacia su juventud e ignorancia); día 8 §41 (crecimiento de la comunidad cristiana en Irlanda); día 9 §62 (atribución a Dios del bien pequeño que Patricio pudo realizar).

Cotejo transversal: las nueve citas se tradujeron provisionalmente desde el texto latino de la `Confessio`, edición crítica de Ludwig Bieler (1950/1966), cotejándolas con la traducción inglesa de McCarthy. Las nueve localizaciones son secciones diferentes y no aparecen previamente en el registro. La normalización de acentos, mayúsculas, signos, comillas y espacios no detectó coincidencias literales exactas entre las nueve nuevas citas y las 520 citas textuales preparadas antes de San Patricio, ni duplicados internos. El registro actualizado contiene 531 jornadas preparadas y 529 citas textuales (dos jornadas de San Ignacio siguen siendo síntesis editoriales, no citas literales). El barrido global de 529 citas literales normalizadas no detecta grupos duplicados exactos. Esto no sustituye el análisis de similitud semántica ni el estudio de referencias repetidas con fragmentos diferentes.

Cautela textual y de manuscritos: las secciones 26–29, 32–34, 35–37, 40 y 42–62 no están plenamente atestiguadas en el manuscrito del Libro de Armagh (TCD MS 52); se conservan mediante otros testigos manuscritos y se consultan a través de la edición crítica de Bieler. Esto no invalida las citas, pero debe explicarse cuando se evalúe su transmisión. Las traducciones castellanas son provisionales, de elaboración propia desde el latín, y requieren revisión especializada antes de publicación. No se reutiliza la traducción moderna inglesa de McCarthy ni se declara resuelto el derecho de una futura traducción castellana.

Advertencia de atribución en la ficha JSON: el texto destacado «Cristo conmigo, Cristo delante de mí, Cristo detrás de mí» no procede de `Confessio` §34. Corresponde a la llamada `Lorica` o `Breastplate of St Patrick`, un himno de oración en irlandés antiguo fechado por los estudios en el siglo VIII y atribuido tradicionalmente a Patricio, pero cuya autoría personal no está demostrada. Por tanto, no debe presentarse como cita autobiográfica auténtica de Patricio ni como fragmento de la `Confessio`. Se deja constancia de la discrepancia sin modificar el JSON en esta fase.

Cautelas históricas: la `Confessio` y la `Epistola` son las dos fuentes principales escritas por el propio Patricio y permiten reconocerlo como figura histórica del siglo V. En la `Confessio` afirma que fue llevado cautivo a Irlanda cuando tenía cerca de dieciséis años, que vivió allí seis años y que más tarde regresó como misionero. La cronología exacta de su misión y muerte sigue discutida; no se debe afirmar como hecho seguro que murió en 461. La tradición de que expulsó las serpientes de Irlanda no aparece en sus escritos y pertenece a relatos hagiográficos posteriores. La misión de Patricio se desarrolló en una isla donde ya había presencia cristiana anterior; no presentarlo como único introductor del cristianismo en Irlanda. La asociación de su fiesta con el 17 de marzo es tradicional, no prueba de una fecha de muerte documentada contemporáneamente.

Cautelas pastorales: §16 no glorifica el cautiverio ni recomienda privación o prácticas ascéticas perjudiciales; §26 invita a orar por quienes hicieron daño, pero el perdón no exige tolerar abusos ni renunciar a justicia y protección; §§14 y 37 deben leerse desde el respeto a la libertad religiosa y sin glorificar persecución o riesgos; §41 se refiere a quienes abrazaron la fe cristiana, no autoriza a borrar la pluralidad religiosa de Irlanda; §2 no presenta el sufrimiento como condición para madurar; §62 no debe convertirse en falsa modestia ni negar el esfuerzo humano.

Fuentes primarias y académicas: St Patrick's Confessio HyperStack, texto latino y traducción inglesa de McCarthy: https://www.confessio.ie/etexts/confessio_latin y https://www.confessio.ie/etexts/confessio_english ; edición crítica Ludwig Bieler (1950/1966), identificada en la bibliografía del HyperStack; Trinity College Dublin, Book of Armagh MS 52: https://www.confessio.ie/manuscripts/dublin ; Dictionary of Irish Biography, Cormac Bourke: https://www.dib.ie/node/23061 ; Roman Bleier, `St Patrick's epistles`, transcripción de siete testigos manuscritos (Universidad de Graz, 2019): https://gams.uni-graz.at/context:epistles ; Oxford Dictionary of National Biography, Clare Stancliffe: https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article-abstract/581634298 ; Philip Freeman, “Saint Patrick’s Breastplate”, Oxford Scholarship Online (2014): https://doi.org/10.1093/acprof:oso/9780199372584.003.0005 .

Conteo CSV verificado: **59/119 novenas preparadas (531/1.071 jornadas; 49,58 %)**, cero aprobaciones editoriales definitivas. Restan 60 novenas / 540 jornadas. Última preparada: San Patricio (san-patricio). Siguiente según `data/novenas.json`: San Pedro Apóstol (san-pedro-apostol).

El universo acordado se mantiene: 121 novenas totales, dos excepciones no editables (Navidad y Divina Misericordia) y 119 novenas estándar auditables. `data/novenas.json` contiene 120 entradas porque Navidad se gestiona fuera de ese catálogo.

PR #243 continúa abierto y en borrador; no fusionar sin autorización expresa. No se modificaron JSON, servicios ni `main`.

Identificadores del corte San Patricio: CSV SHA `da4119b188d8114eecdf302a18d537bd8ad9682c`; commit de preparación del CSV `3c86e33389661bf4eaf7353f3ad7cf26d112f7e2`; ficha JSON sin cambios SHA `15d89a79d78f26ef45746c956a54b16bee175bcb`; catálogo sin cambios SHA `3479f70ed8689a23f594a29cd0ae7cd0471b5694`.


### San Pedro Apóstol — 9/9 propuestas preparadas (30-12-2026)

Se completaron las nueve filas reservadas de San Pedro Apóstol (san-pedro-apostol), conservando exactamente temas, intenciones, preguntas de reflexión, oraciones y compromisos de `data/san-pedro-apostol.json`. No se modificó la ficha JSON, el catálogo ni el código.

Criterio de fuentes: San Pedro no dejó una colección de escritos autógrafos indiscutidos. La Primera carta de Pedro se presenta bajo su nombre y fue recibida tradicionalmente como suya, pero la autoría directa es debatida en la investigación moderna. Cambridge University Press recoge argumentos críticos relacionados con el griego literario, el contexto histórico de las comunidades destinatarias y la posible datación posterior a la muerte de Pedro; otros especialistas consideran posible una composición mediada por Silvano, mencionado en 1 Pe 5,12. Por honestidad editorial, las citas se atribuyen al autor de la Primera carta de Pedro, tradicionalmente identificada con el apóstol, sin afirmar autoría autógrafa como certeza. No se usó 2 Pedro, cuya autoría es aún más discutida. Los discursos de Pedro en Evangelios y Hechos son palabras puestas en escena por sus respectivos autores, no escritos personales de Pedro.

Nueve lecturas de la Primera carta de Pedro, RVR1909: día 1 1 Pe 1,3 (esperanza viva por la resurrección); día 2 1 Pe 1,8 (amor y fe en Cristo no visto); día 3 1 Pe 5,5 (humildad recíproca); día 4 1 Pe 2,1 (abandonar malicia, engaño, fingimiento, envidia y detracción); día 5 1 Pe 5,2-3 (cuidado pastoral voluntario, sin provecho deshonesto ni dominio); día 6 1 Pe 3,8 (compasión y fraternidad); día 7 1 Pe 3,15-16 (dar razón de la esperanza con mansedumbre y buena conciencia); día 8 1 Pe 2,9-10 (identidad comunitaria y anuncio de las obras de Dios); día 9 1 Pe 5,10 (oración para que Dios fortalezca y establezca a la comunidad).

Cotejo transversal: ninguna de las nueve referencias estaba registrada entre las 522 jornadas preparadas antes de esta novena. Se evitaron expresamente referencias ya usadas en otras novenas: 1 Pe 5,7 (Santa Faustina), 1 Pe 4,8 (Santa Gemma), 1 Pe 4,10 (San Luis Gonzaga y Santa Marta), 1 Pe 3,14 (Santa Bárbara), 1 Pe 4,9 (San Roque) y 1 Pe 2,21-23 (San Chárbel). Las nueve citas nuevas no repiten literalmente ninguna de las 520 citas textuales previas ni entre sí. El CSV actualizado contiene 540 jornadas preparadas y 538 citas textuales (dos jornadas de San Ignacio siguen registradas como síntesis editoriales, no como citas literales). El barrido global normalizado de 538 citas textuales no detecta grupos de duplicados literales exactos. Esto no sustituye el análisis de similitud semántica ni el examen de referencias compartidas con fragmentos distintos.

Cautelas históricas y pastorales: la Primera carta de Pedro no debe atribuirse sin matiz al apóstol como autor material; conservar en las referencias editoriales la nota sobre atribución tradicional y debate académico. 1 Pe 1,3 y 1,8 fundamentan esperanza y fe, no promesas de resultados inmediatos; 1 Pe 5,5 habla de humildad recíproca y no justifica sumisión unilateral o abuso; 1 Pe 2,1 llama a abandonar conductas dañinas sin reducir la conversión a culpa paralizante; 1 Pe 5,2-3 condena el dominio y la búsqueda de provecho en el liderazgo pastoral; 1 Pe 3,8 exige compasión y fraternidad, no uniformidad; 1 Pe 3,15-16 exige respeto y mansedumbre al dar testimonio, no coerción; 1 Pe 2,9-10 no legitima desprecio hacia otras religiones o pueblos; 1 Pe 5,10 no glorifica sufrimiento ni pide permanecer en peligro o abuso.

Cautela sobre el martirio y Roma: la tradición de la presencia y martirio de Pedro en Roma cuenta con testimonios cristianos antiguos, especialmente 1 Clemente 5 (finales del siglo I), y con la referencia al trofeo de Pedro en el Vaticano transmitida por Gayo y Eusebio a finales del siglo II/comienzos del III. La tradición romana es antigua y ampliamente recibida, pero no permite afirmar con igual certeza todos los detalles de la cronología, el lugar exacto de la muerte o la forma de ejecución. La crucifixión cabeza abajo aparece en los Hechos apócrifos de Pedro, obra de finales del siglo II, no en una fuente contemporánea ni en los escritos canónicos; presentarla como tradición posterior, no como hecho demostrado. La arqueología documenta un lugar de veneración y un memorial antiguo bajo la basílica; no es una prueba aislada que resuelva todos los debates sobre restos y sepultura.

Fuentes históricas y críticas: Cambridge University Press, A. E. Harvey, “1 Peter”, *A Companion to the New Testament*: https://www.cambridge.org/core/books/abs/companion-to-the-new-testament/1-peter/A000691717338A26B7DE91F4F829C742 ; Cambridge University Press, “General Letters”: https://www.cambridge.org/core/books/abs/from-jesus-christ-to-christianity/general-letters/F82B6FAFAA829DE555B5FEEFDB825368 ; Britannica, “St. Peter — Tradition of Peter in Rome”: https://www.britannica.com/biography/Saint-Peter-the-Apostle/Tradition-of-Peter-in-Rome ; Fabbrica di San Pietro, “The Tomb of Saint Peter”: https://www.basilicasanpietro.va/en/san-pietro/the-tomb-of-saint-peter ; Markus Bockmuehl, “Peter's death in Rome? Back to front and upside down”, *Scottish Journal of Theology* (2007): https://doi.org/10.1017/S0036930606002638 ; Oxford Bibliographies, “Acts of Peter”: https://academic.oup.com/reference/62341/reference-article-abstract/554101551 . Fuentes bíblicas RVR1909: https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/1_Pedro/1 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/1_Pedro/2 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/1_Pedro/3 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/1_Pedro/5 .

Conteo CSV verificado: **60/119 novenas preparadas (540/1.071 jornadas; 50,42 %)**, cero aprobaciones editoriales definitivas. Restan 59 novenas / 531 jornadas. Última preparada: San Pedro Apóstol (san-pedro-apostol). Siguiente según `data/novenas.json`: San Pablo Apóstol (san-pablo-apostol).

El universo acordado se mantiene: 121 novenas totales, dos excepciones no editables (Navidad y Divina Misericordia) y 119 novenas estándar auditables. `data/novenas.json` contiene 120 entradas porque Navidad se gestiona fuera de ese catálogo.

PR #243 continúa abierto y en borrador; no fusionar sin autorización expresa. No se modificaron JSON, servicios ni `main`.

Identificadores del corte San Pedro: CSV SHA `186ac151cb9beddae47988c5bbacc9db4c6c6070`; commit de preparación del CSV `5e298929b560402cdedbbbb1e59659f9b5945565`; ficha JSON sin cambios SHA `db42dfc8f9cb11d40130ea9b2b0c41531dc8562e`; catálogo sin cambios SHA `3479f70ed8689a23f594a29cd0ae7cd0471b5694`.


### San Pablo Apóstol — 9/9 propuestas preparadas (30-12-2026)

Se completaron las nueve filas reservadas de San Pablo Apóstol (san-pablo-apostol), conservando exactamente temas, intenciones, preguntas de reflexión, oraciones y compromisos de `data/san-pablo-apostol.json`. No se modificó la ficha JSON, el catálogo ni el código.

Criterio de fuentes: se priorizaron palabras de Pablo en cartas cuya autoría personal cuenta con amplio consenso académico: Romanos, 1 y 2 Corintios, Gálatas, Filipenses, 1 Tesalonicenses y Filemón. Se excluyeron las cartas discutidas (Efesios, Colosenses, 2 Tesalonicenses y las Pastorales) para no presentar como indiscutiblemente paulinas palabras cuya autoría está debatida. Tampoco se usaron discursos de Pablo en Hechos como si fueran transcripciones literales de sus palabras.

Nueve lecturas RVR1909: día 1 Gál 1,15-16 (llamada por gracia y conversión); día 2 Rom 1,16-17 (fe y fuerza salvadora del Evangelio); día 3 1 Cor 9,16-18 (responsabilidad de anunciar el Evangelio sin convertirlo en ocasión de lucro o prestigio); día 4 1 Cor 2,1-5 (comunicación humilde centrada en Cristo); día 5 1 Cor 13,4-7 (caridad que rechaza la injusticia y busca la verdad); día 6 2 Cor 4,7-10 (fragilidad humana y perseverancia sostenida por Dios); día 7 Flm 1,15-17 (Onésimo recibido como hermano amado); día 8 Flp 3,12-14 (esperanza activa y crecimiento continuo); día 9 1 Tes 2,4-8 (ministerio sin adulación, avaricia ni búsqueda de gloria, con afecto y entrega).

Cotejo transversal y correcciones: en el primer borrador se detectaron dos repeticiones literales y se corrigieron antes de registrar la novena: Gálatas 2,20 coincidía con una cita del Señor de los Milagros de Buga día 9; Gálatas 5,13-14 reutilizaba el fragmento «servíos por amor los unos á los otros» usado en San Martín de Porres día 2. Se sustituyeron por Romanos 1,16-17 y 1 Corintios 13,4-7. La selección final de nueve referencias no aparece entre las 540 jornadas preparadas anteriormente. No hay coincidencias literales normalizadas entre las nueve nuevas citas y las 538 citas textuales previas ni duplicados internos. El CSV actualizado contiene 549 jornadas preparadas y 547 citas textuales (dos jornadas de San Ignacio siguen registradas como síntesis editoriales, no como citas literales). El barrido global normalizado de 547 citas textuales no detecta grupos de duplicados literales exactos. Esto no sustituye el análisis de similitud semántica ni el examen de referencias compartidas con fragmentos diferentes.

Cautelas pastorales: Gál 1,15-16 presenta la vocación de Pablo desde su experiencia personal y no implica que toda persona deba reproducir su itinerario; Rom 1,16-17 no debe utilizarse para justificar superioridad religiosa ni prometer éxito; 1 Cor 9,16-18 no obliga a evangelizadores a trabajar gratuitamente ni elimina el derecho al sustento (el propio capítulo reconoce el derecho a vivir del Evangelio); 1 Cor 2,1-5 no desprecia el estudio, la formación ni el pensamiento crítico; 1 Cor 13,4-7 no pide tolerar abusos ni callar ante injusticias; 2 Cor 4,7-10 no glorifica sufrimiento ni agotamiento; Flm 1,15-17 no puede usarse para justificar la esclavitud, sino que debe leerse como llamado a recibir a Onésimo como hermano, en el contexto histórico de una sociedad esclavista; Flp 3,12-14 no exige perfeccionismo ni niega el descanso; 1 Tes 2,4-8 no justifica la autoexplotación de ministros ni descuidar límites personales.

Cautela histórica: Pablo es una figura del siglo I conocida principalmente por sus propias cartas y por la narración de Hechos, que es una fuente posterior y no debe confundirse con autobiografía. En Gálatas 1–2 y 2 Corintios ofrece testimonios personales sobre su pasado, vocación, relaciones apostólicas y dificultades. La conversión en el camino de Damasco se conoce por las narraciones de Hechos y las alusiones autobiográficas en sus cartas; los detalles escénicos de Hechos no deben atribuirse como descripción escrita por Pablo. La tradición antigua sitúa su muerte martirial en Roma, pero el Nuevo Testamento no narra su ejecución. La decapitación y detalles topográficos proceden de tradiciones posteriores; distinguir la antigua memoria del martirio de los pormenores no demostrables.

Fuentes académicas sobre autoría: Magnus Zetterholm, Oxford Bibliographies, “Pauline Letters” (2011): https://doi.org/10.1093/obo/9780195393361-0082 ; Mark Allan Powell, *Introducing the New Testament*, Baker Academic (2018), cuadro sobre las siete cartas indiscutidas: https://cdn.bakerpublishinggroup.com/processed/esource-assets/files/2767/original/Powell_Box_12-01.pdf ; “Putting Paul in His Place”, Anselm Academic, cap. 1: https://anselmacademic.org/wp-content/uploads/2016/05/7060-Paul_chapter-1.pdf . Fuentes bíblicas RVR1909: https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/G%C3%A1latas/1 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Romanos/1 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/1_Corintios/9 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/1_Corintios/2 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/1_Corintios/13 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/2_Corintios/4 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Filem%C3%B3n/1 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Filipenses/3 ; https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/1_Tesalonicenses/2 .

Conteo CSV verificado: **61/119 novenas preparadas (549/1.071 jornadas; 51,26 %)**, cero aprobaciones editoriales definitivas. Restan 58 novenas / 522 jornadas. Última preparada: San Pablo Apóstol (san-pablo-apostol). Siguiente según `data/novenas.json`: Santiago Apóstol (santiago-apostol).

El universo acordado se mantiene: 121 novenas totales, dos excepciones no editables (Navidad y Divina Misericordia) y 119 novenas estándar auditables. `data/novenas.json` contiene 120 entradas porque Navidad se gestiona fuera de ese catálogo.

PR #243 continúa abierto y en borrador; no fusionar sin autorización expresa. No se modificaron JSON, servicios ni `main`.

Identificadores del corte San Pablo: CSV SHA `eb15511070e934210963d2886f03708f012c0966`; commit de preparación del CSV `8c14bcad49d729e55f7d79152037b7e88f442ad4`; ficha JSON sin cambios SHA `b288f828ad06fb9b1a0bce1c6e592519a0d80bb5`; catálogo sin cambios SHA `3479f70ed8689a23f594a29cd0ae7cd0471b5694`.


### Santiago Apóstol — 9/9 propuestas preparadas (30-12-2026)

Se completaron las nueve filas reservadas de Santiago Apóstol (santiago-apostol), conservando exactamente temas, intenciones, preguntas de reflexión, oraciones y compromisos de `data/santiago-apostol.json`. No se modificó la ficha JSON, el catálogo ni el código.

Criterio de atribución: Santiago el Mayor no dejó escritos propios conservados que permitan seleccionar citas autógrafas verificables. Por ello no se le atribuyen frases devocionales ni textos bíblicos escritos por otros. Se seleccionaron lecturas bíblicas RVR1909 relacionadas con episodios evangélicos de su vida y con los temas de la novena. Cada fila identifica el libro bíblico y no presenta el pasaje como palabras personales de Santiago.

Nueve lecturas: día 1 Mc 1,19-20 (llamada de Santiago y Juan); día 2 Lc 9,28-36 (Santiago entre los tres discípulos presentes en la Transfiguración); día 3 Mt 20,25-28 (Jesús corrige la búsqueda de honores de los hijos de Zebedeo y enseña el servicio); día 4 Lc 9,1-6 (envío misionero de los Doce); día 5 Hch 12,1-2 (muerte de Jacobo, hermano de Juan, por orden de Herodes Agripa I); día 6 Heb 11,13-16 (peregrinación como imagen de la vida de fe); día 7 Is 40,29-30 (Dios fortalece al cansado); día 8 Ecl 4,9-10 (compañía y ayuda mutua); día 9 Ap 14,13 (esperanza en el Señor y sentido de las obras realizadas).

Cotejo transversal y correcciones: se probaron primero Mt 20,25-28 con el versículo 28 incluido y Is 40,29-31. Se detectaron coincidencias literales con Señor de los Milagros de Buga día 9 («El Hijo del hombre no vino para ser servido, sino para servir») y Santa Cecilia día 8 («Mas los que esperan á Jehová tendrán nuevas fuerzas»). Se corrigieron antes de registrar: Mt 20,25-28 conserva solo los versículos 26-27; Isaías se limita a Is 40,29-30. La selección final de nueve referencias no aparece entre las 549 jornadas preparadas antes de esta novena. No hay coincidencias literales normalizadas entre las nueve citas finales y las 547 citas textuales previas ni duplicados internos. El CSV actualizado contiene 558 jornadas preparadas y 556 citas textuales (dos jornadas de San Ignacio siguen registradas como síntesis editoriales, no como citas literales). El barrido global normalizado de 556 citas textuales no detecta grupos de duplicados literales exactos. Esto no sustituye el análisis de similitud semántica ni el examen de referencias compartidas con fragmentos diferentes.

Cautelas históricas: Hch 12,1-2 es el dato neotestamentario explícito sobre la muerte de Santiago. La tradición de su predicación en Hispania y el traslado de sus restos a Galicia aparece en fuentes posteriores y no tiene el mismo nivel de documentación que el martirio narrado en Hechos. El Museo das Peregrinacións e de Santiago (Xunta de Galicia) explica que las tradiciones de evangelización hispana y localización de la tumba se desarrollan en textos desde los siglos VI-VIII y que el descubrimiento del sepulcro se sitúa en el siglo IX; advierte que algunas dataciones tradicionales no son históricamente aceptables. La atribución del sepulcro a Santiago es una tradición fundamental para la historia del culto compostelano, pero no debe presentarse como demostración histórica concluyente de su viaje a Hispania. La historiografía también sitúa el desarrollo del santuario y peregrinaciones en contexto medieval, con fuentes como la Concordia de Antealtares (1077) y el Códice Calixtino (siglo XII).

Cautelas pastorales: Mc 1,19-20 no justifica abandonar irresponsablemente obligaciones familiares o laborales; Lc 9,28-36 no reduce la oración a experiencias extraordinarias; Mt 20,25-28 rechaza el abuso de autoridad y entiende el liderazgo como servicio; Lc 9,1-6 no permite presionar a otros en nombre de la misión; Hch 12,1-2 no glorifica la violencia ni anima a buscar el martirio; Heb 11,13-16 usa la peregrinación como imagen espiritual y no prueba que Santiago viajara a Hispania; Is 40,29-30 no pide negar el agotamiento, y permite hablar de descanso y apoyo; Ecl 4,9-10 no exige permanecer en relaciones dañinas; Ap 14,13 no glorifica la muerte violenta ni invita a buscarla.

Fuentes históricas: Benedicto XVI, audiencia general del 21-06-2006 sobre Santiago el Mayor, que comenta Hch 12,1-2 y distingue la noticia escueta del martirio: https://www.vatican.va/content/benedict-xvi/es/audiences/2006/documents/hf_ben-xvi_aud_20060621.html ; Museo das Peregrinacións e de Santiago, Xunta de Galicia, “Descubrimiento e identificación del cuerpo apostólico”: https://museoperegrinacions.xunta.gal/es/visita/que-ver-en-tu-visita/descubrimiento-e-identificacion-del-cuerpo-apostolico ; “Un lugar para el culto. La evolución del santuario”: https://museoperegrinacions.xunta.gal/es/visita/que-ver-en-tu-visita/un-lugar-para-el-culto-la-evolucion-del-santuario ; Universidad Complutense de Madrid, *Santiago peregrino*, Revista Digital de Iconografía Medieval, vol. VII, n.º 14 (2015), pp. 63-75: https://www.ucm.es/data/cont/docs/621-2015-12-22-Santiago%20peregrino71.pdf .

Fuentes bíblicas RVR1909: Marcos 1 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Marcos/1 ; Lucas 9 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Lucas/9 ; Mateo 20 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Mateo/20 ; Hechos 12 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Hechos/12 ; Hebreos 11 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Hebreos/11 ; Isaías 40 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Isa%C3%ADas/40 ; Eclesiastés 4 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Eclesiast%C3%A9s/4 ; Apocalipsis 14 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Apocalipsis/14 .

Conteo CSV verificado: **62/119 novenas preparadas (558/1.071 jornadas; 52,10 %)**, cero aprobaciones editoriales definitivas. Restan 57 novenas / 513 jornadas. Última preparada: Santiago Apóstol (santiago-apostol). Siguiente según `data/novenas.json`: San Juan Diego (san-juan-diego).

El universo acordado se mantiene: 121 novenas totales, dos excepciones no editables (Navidad y Divina Misericordia) y 119 novenas estándar auditables. `data/novenas.json` contiene 120 entradas porque Navidad se gestiona fuera de ese catálogo.

PR #243 continúa abierto y en borrador; no fusionar sin autorización expresa. No se modificaron JSON, servicios ni `main`.

Identificadores del corte Santiago: CSV SHA `9dcac47d0963d75d7fe25b709137895759d04a8e`; commit de preparación del CSV `269edfcdc44cae2992223c2a54ab4aab605184fe`; ficha JSON sin cambios SHA `1b7b6335225204957cd9232ba9adf80254722c82`; catálogo sin cambios SHA `3479f70ed8689a23f594a29cd0ae7cd0471b5694`.



### Bloque 65–67 — San Jerónimo, San John Henry Newman y San Juan María Vianney (31-12-2026)

- Se completaron 9/9 propuestas para cada novena: 27 jornadas en total.
- Orden de trabajo conservado según indicación del catálogo maestro: 65 San Jerónimo; 66 San John Henry Newman; 67 San Juan María Vianney.
- Se completaron preguntas para meditar, intenciones, compromisos y oraciones editoriales diferenciadas. Se propusieron 27 referencias bíblicas distintas, sin duplicados internos.
- El barrido literal de referencias contra el CSV previo no encontró coincidencias exactas. No equivale a un cotejo semántico exhaustivo.
- Las referencias se proponen para cotejo en Biblia Latinoamericana o Libro del Pueblo de Dios. No se copiaron transcripciones bíblicas: la edición concreta, literalidad y derechos siguen pendientes. Por ello, las 27 filas están en PROPUESTA_PREPARADA, no aprobadas para publicación.
- Se mantienen como fuentes eclesiales principales *Scripturae Sacrae affectus* (Jerónimo), los documentos de la Santa Sede sobre Newman y la audiencia de Benedicto XVI sobre el Cura de Ars.
- No se modificaron JSON, servicios, catálogo de la aplicación ni main. El trabajo queda limitado a CSV, matriz y seguimiento documental.

**Conciliación de avance:** la nota anterior del seguimiento indicaba 62/119 propuestas preparadas, pero el CSV disponible en la rama no respalda ese total: al contar registros con estado PROPUESTA_PREPARADA aparecen 249 jornadas distribuidas en 41 novenas; solo 20 novenas tienen sus nueve filas completas y 21 conservan filas parciales. Tras este bloque, las tres novenas 65–67 quedan completas en el CSV. No se debe presentar 65/119 como cifra verificada hasta reconciliar las restantes notas históricas con las filas efectivas del CSV. La cifra histórica de 62/119 queda en observación, no se borra ni se da por válida.

**Estado del bloque 65–67:** propuestas editoriales completas y listas para revisión/aprobación humana; no son todavía contenido publicable. El PR #243 permanece abierto y en Draft. No fusionar sin autorización expresa.



### Advertencia de integridad del PR #243 — 31-12-2026

La comparación actual de la rama con `main` indica que la rama está 388 commits por delante y 2 por detrás; el estado es `diverged`. Además de los documentos de auditoría, el PR incluye un cambio preexistente en `data/san-judas-tadeo.json` que introduce una cita identificada como Félix Torres Amat (Jn 14,23). Ese cambio no pertenece al bloque 65–67 y no fue realizado en esta intervención. Debe revisarse por separado porque la política editorial vigente prioriza traducciones católicas de español actual y exige cotejo y derechos antes de publicar. No fusionar el PR ni declarar el alcance estrictamente documental hasta resolver este cambio y actualizar la rama con `main`.
