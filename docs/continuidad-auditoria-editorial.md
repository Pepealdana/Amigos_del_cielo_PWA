# Continuidad de la auditoría editorial — Amigos del Cielo

**Documento de control para todos los chats y agentes.** Leer antes de continuar el trabajo.

## Fuente de verdad

1. Criterio editorial vigente: [Matriz v2](./matriz-editorial-novenas-v2.md).
2. Estado por jornada: [Registro CSV v2](./registro-cotejo-novenas-v2.csv).
3. Antecedentes históricos: [Matriz anterior](./matriz-editorial-lecturas-119.md). No usar sus cifras como avance de la nueva auditoría.

## Directriz vigente

La sección diaria debe usar este orden: «Lectura y reflexión del día» (la cita breve y su atribución aparecen directamente debajo, sin subtítulo adicional); «Para meditar» (una sola pregunta); «Intención del día»; «Compromiso del día»; «Oración del día». No agregar otros títulos visibles. Después siguen las oraciones comunes existentes sin modificación. Eliminar transiciones y encabezados repetitivos. No modificar JSON, servicios ni contenido visible hasta completar auditoría y obtener autorización.

## Alcance y cautelas

Navidad/Aguinaldos y Divina Misericordia quedan excluidas y preservadas. Santo Niño de Atocha forma parte del universo estándar de 119 novenas. El inventario contiene 121 fichas: 119 novenas estándar más las dos excluidas. El registro operativo tiene exactamente 1.071 jornadas y no contiene filas provisionales.

## Cómo continuar en un chat nuevo

1. Leer este documento, la matriz v2 y el CSV v2 desde la rama de trabajo.
2. Consultar el último commit de la rama y verificar que los documentos coinciden con el repositorio.
3. Buscar la primera novena con estado distinto de aprobada/implementada; si está en revisión, continuar desde la primera jornada incompleta.
4. Leer el JSON de esa novena y reconstruir el contenido visible, incluidos servicios dinámicos.
5. Auditar las nueve jornadas con los criterios de la matriz.
6. Actualizar primero el CSV y después el resumen de la matriz/este documento, con evidencia y fecha.
7. Verificar mediante una nueva lectura de GitHub el contenido guardado y el SHA.
8. No fusionar PR ni modificar código de la PWA como parte de la auditoría documental, salvo instrucción expresa.

## Reglas anti-confusión

- Nunca reportar 104/119 como novenas editorialmente cotejadas: era inspección estructural histórica.
- Nunca reportar 8/119 como cierres: fueron revisiones estáticas parciales bajo criterios anteriores.
- El contador vigente de aprobaciones bajo v2 empieza en 0.
- No inferir texto visible a partir de JSON cuando intervienen servicios dinámicos.
- No considerar una cita válida sin fuente localizable y verificación de fidelidad.
- No marcar como aprobada una jornada con campos pendientes.
- Registrar cambios con commit SHA, fecha, novena/días afectados y siguiente paso.
- Si hay discrepancias de inventario o datos, detener el conteo y documentar la discrepancia; no rellenar por inferencia.

## Avance de auditoría v2 — 29 de diciembre de 2026

**Primer grupo:** San José, San Antonio de Padua, San Agustín de Hipona y San Benito Abad. Se completa una novena de nueve jornadas antes de pasar a la siguiente.

**San José:** nueve propuestas de jornada documentadas en el CSV v2 con citas, fuentes, preguntas, intenciones, compromisos, oraciones y reflexiones. Estado de las nueve filas: `PROPUESTA_PREPARADA`, pendientes de aprobación editorial, cotejo transversal y verificación final de edición/derechos bíblicos. No se modificó el JSON ni el contenido visible de la PWA.

**Criterio ampliado:** priorizar escritos auténticos del propio santo/beato cuando existan y sean pertinentes; si no existen, utilizar pasajes bíblicos relacionados con la intención, documentos pontificios específicos y fuentes históricas/litúrgicas propias de la devoción o advocación. Las citas serán breves, fieles, atribuidas y localizables. No inventar ni forzar textos de autoría.

**Siguiente paso:** revisar San Antonio de Padua. Su ficha y sus fuentes oficiales deben cotejarse, prestando atención a sus sermones y escritos auténticos. Después continuar con San Agustín de Hipona y San Benito Abad, revisando respectivamente sus obras y la Regla de san Benito cuando sean pertinentes.

El universo sigue siendo 119 novenas estándar, incluida Santo Niño de Atocha, y 1.071 jornadas. Ninguna novena está todavía aprobada editorialmente bajo v2; las nueve propuestas de San José no se contabilizan como aprobaciones.

**San Antonio de Padua:** nueve propuestas preparadas en el CSV v2. Se identificaron sus escritos auténticos (*Sermones Dominicales* y *Sermones Festivos*); cuatro fragmentos muy breves se documentaron con volumen/página mediante la audiencia de Benedicto XVI de 10-02-2010. Las traducciones castellanas requieren cotejo y verificación de derechos antes de implementar. También se registró que `data/escritos.json` no tiene todavía ficha de San Antonio y que el servicio dinámico no selecciona sus sermones. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas.

**San Agustín de Hipona:** nueve propuestas preparadas en el CSV v2, conservando los temas e intenciones originales. Se priorizó *Confesiones* para la búsqueda, los deseos, la conversión, la vida interior y la gracia; se añadió el *Sermón* 339, §4 para el servicio pastoral y la audiencia de Benedicto XVI del 27-02-2008 para contextualizar el camino de conversión. Se verificó que `data/escritos.json` ya contiene una ficha de *Confesiones* y el fragmento X, 27, 38. Se registró riesgo de duplicación de esa cita entre cabecera y jornada 8. La edición Gredos 2010 (traducción Alfredo Encuentra Ortega) está protegida; se requiere resolver derechos/traducción antes de implementar. Día 2 requiere confirmar localización exacta; día 9 usa *Confesiones* X, 29, 40, cuya referencia se verificó, pero falta seleccionar una edición/traducción definitiva. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas.

**San Benito Abad:** nueve propuestas preparadas en el CSV v2, conservando los temas e intenciones originales. Se priorizó la *Regla de los monjes* (Prólogo y capítulos 3, 4, 48, 64 y 72) y se separó su contenido normativo de la tradición biográfica de los *Diálogos* de Gregorio Magno. Se documentó que «ora et labora» es un lema posterior y no una cita literal de la Regla; también se registró que la cita general de la ficha («No anteponer nada al amor de Cristo», 4,21) debe evitar duplicarse en la jornada 3. Las traducciones castellanas consultadas en páginas monásticas requieren identificación de traductor, edición y licencia antes de implementar. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.

**Primer grupo completado en fase de propuestas:** San José, San Antonio de Padua, San Agustín de Hipona y San Benito Abad: 36 jornadas propuestas en total. Ninguna está aprobada editorialmente bajo v2. Antes de avanzar al siguiente grupo corresponde cotejo transversal de citas repetidas, revisión de traducciones/derechos y aprobación editorial del usuario.

## Cotejo transversal del primer grupo — 30 de diciembre de 2026

Se revisaron las 36 propuestas del primer grupo (San José, San Antonio de Padua, San Agustín de Hipona y San Benito Abad), comprobando repeticiones literales, atribución, obra/localización, URL y notas de derechos. Las 36 permanecen en `PROPUESTA_PREPARADA`; no hay aprobaciones editoriales v2.

**Correcciones registradas:** San Antonio D1 dejó de repetir la cita de D5 y ahora utiliza Jn 1,38-39; San Benito D2 dejó de repetir la misma línea del Prólogo 1 usada en D1 y ahora utiliza Mc 1,35; San José D1 se atribuye a Mt 1,19 y se corrigieron las URL de Mt 1,24, Mt 2,14 y Lc 2,52 para que remitan a la fuente bíblica RVR1909, no a `Patris corde`; San Agustín D5 dejó de atribuir como cita literal del santo la expresión «el amor al nombre del Señor», que en la audiencia española es formulación de Benedicto XVI al resumir *Confesiones* III,4,8.

**Bloqueos:** San Agustín D2 no tiene cita/localización castellana verificada; D9 necesita fijar traducción y edición. San Benito D5 presenta una referencia bíblica embebida en la Regla con numeración que mezcla dos posibles referencias y debe cotejarse en latín antes de aprobar. Las traducciones castellanas de Antonio, Agustín y Benito requieren edición/licencia identificable. San José D3, D5 y D6 requieren cotejo literal final con RVR1909. San Agustín D8 debe evitar duplicarse con la cita general de la ficha. San Benito D3/D9 requieren resolver repetición conceptual con la cita general 4,21.

**Hallazgo técnico:** el renderizador de `acompanamientoEspiritualService.js` añade títulos, fuente, notas, guía y pregunta opcional que pueden duplicar la nueva estructura; no garantiza consumir pregunta, intención, compromiso y oración específicos. `lecturasBiblicasService.js` usa la lectura específica del santo solo el día 1; los demás días se asignan por palabras clave o fallback. Debe existir una fase técnica posterior para hacer explícita la lectura de cada jornada y respetar exactamente la estructura aprobada. No se modificaron servicios ni JSON en esta auditoría.

**Resultado:** dos repeticiones corregidas en las propuestas, una atribución corregida y cuatro URL/atribuciones bíblicas de San José corregidas en el registro. No se modificó `main`; el PR #243 permanece en Draft y sin fusionar. El siguiente paso no es comenzar otro grupo, sino resolver los bloqueos señalados y obtener aprobación editorial del primer grupo.


## Seguimiento por bloques — 29 de diciembre de 2026

Se estableció un método de trabajo en bloques de cuatro novenas. Al terminar cada novena se hará el cotejo transversal inmediato contra todas las ya trabajadas, antes de pasar a la siguiente; no se dejará una auditoría acumulada para el final. La verificación definitiva de traducciones aceptadas, edición, permisos y derechos se realizará una vez que todos los textos estén aprobados. La implementación de JSON/servicios/código se reserva para cuando la matriz completa esté terminada y aprobada.

Se creó `docs/seguimiento-auditoria-editorial-v2.md` como registro de avance. Corte actual: 4 de 119 novenas con propuestas preparadas (36 de 1.071 jornadas; 3,36 %), cero aprobaciones editoriales v2. Bloque 1: San José, San Antonio de Padua, San Agustín de Hipona y San Benito Abad, 9/9 jornadas cada uno. Bloque 2: San Francisco de Asís, San Ignacio de Loyola, San Juan Bautista y San Juan Bosco, aún sin iniciar.


## San Francisco de Asís — propuestas preparadas (29 de diciembre de 2026)

Se completaron las nueve jornadas respetando los temas e intenciones de la ficha original. Se priorizaron escritos auténticos: *Testamento*, *Regla bulada*, *Admoniciones*, *Testamento de Siena*, *Cántico del Hermano Sol* y *Oración ante el Crucifijo de San Damián*, junto con Lc 12,34 para la jornada inicial. Las nueve filas del CSV v2 están en `PROPUESTA_PREPARADA`, no aprobadas. Se cotejaron las citas con las 36 propuestas del primer grupo y no se detectaron repeticiones literales. Las traducciones castellanas modernas requieren identificación de edición, traductor y licencia; la cita RVR1909 requiere cotejo literal final. No se modificaron JSON, servicios ni `main`.

El registro de avance se actualizó a 5/119 novenas (45/1.071 jornadas; 4,20 %), con cero aprobaciones editoriales v2. San Francisco queda completado como primera novena del bloque 2. La siguiente es San Ignacio de Loyola.


## San Ignacio de Loyola — propuestas preparadas (29 de diciembre de 2026)

Se completaron las nueve jornadas conservando los temas e intenciones de la ficha original. Se priorizaron los *Ejercicios Espirituales* (números 1, 22, 23, 230, 233 y 235) y la *Autobiografía* (n.º 5 y el nombre «el peregrino»). Las nueve filas del CSV v2 están en `PROPUESTA_PREPARADA`, no aprobadas. El cotejo literal frente a las 45 propuestas previas no detectó repeticiones. Se registró que «En todo amar y servir» ya aparece en la ficha general y no debe duplicarse en la jornada 7. Traducciones, edición y licencia siguen pendientes de identificación. No se modificaron JSON, servicios ni `main`.

El registro queda en 6/119 novenas (54/1.071 jornadas; 5,04 %), con cero aprobaciones editoriales v2. San Ignacio queda completado como segunda novena del bloque 2. La siguiente es San Juan Bautista.


## San Juan Bautista — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando los temas e intenciones originales. Todas las citas proceden de los Evangelios; se distingue entre palabras del ángel a Zacarías, palabras de Juan y narración evangélica. No se atribuyeron escritos propios a Juan Bautista. Las nueve filas del CSV v2 están en `PROPUESTA_PREPARADA`, no aprobadas. El cotejo literal frente a las 54 propuestas anteriores no detectó repeticiones. La ficha general ya contiene Jn 3,30 en otra traducción; se normalizó la propuesta del día 8 a RVR1909 y se anotó evitar duplicación en interfaz. La literalidad RVR1909 requiere cotejo final. No se modificaron JSON, servicios ni `main`.

El registro queda en 7/119 novenas (63/1.071 jornadas; 5,88 %), con cero aprobaciones editoriales v2. San Juan Bautista queda completado como tercera novena del bloque 2. La siguiente es San Juan Bosco.


## San Juan Bosco — propuestas preparadas (30 de diciembre de 2026)

Se completaron las nueve jornadas conservando los temas e intenciones originales. Se priorizaron *El sistema preventivo en la educación de la juventud*, la *Carta de Roma* y pasajes bíblicos. Se documentó que la versión extensa de la Carta de Roma fue materialmente redactada por Juan Bautista Lemoyne a partir de un esquema dictado por Don Bosco; los diálogos de Valfré no se presentarán como transcripciones autógrafas literales. Las nueve filas del CSV v2 están en `PROPUESTA_PREPARADA`, no aprobadas. El cotejo literal frente a las 63 propuestas previas no detectó repeticiones. Se registró no duplicar «Da mihi animas, cetera tolle» si se mantiene en la ficha general. Traducciones, ediciones y licencias castellanas pendientes de identificación; RVR1909 requiere cotejo literal final. No se modificaron JSON, servicios ni `main`.

El registro queda en 8/119 novenas (72/1.071 jornadas; 6,72 %), con cero aprobaciones editoriales v2. El bloque 2 (San Francisco, San Ignacio, San Juan Bautista y San Juan Bosco) está completo. El siguiente bloque corresponde a las próximas cuatro novenas del orden del catálogo; se determinarán tras leer sus fichas originales, sin anticipar nombres.


## San Martín de Porres — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando temas e intenciones originales. No se atribuyeron escritos propios ni frases populares sin fuente primaria verificable; se emplearon pasajes bíblicos y la homilía de canonización de Juan XXIII (6-05-1962) como fuente de contraste eclesial. El cotejo literal frente a las 72 propuestas anteriores no detectó repeticiones. Se distinguió la tradición iconográfica de los datos históricos y se evitó confundir humildad con aceptación de discriminación. La RVR1909 requiere cotejo literal final. Las nueve filas del CSV v2 están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni `main`.

El registro queda en 9/119 novenas (81/1.071 jornadas; 7,56 %), con cero aprobaciones editoriales v2. San Martín de Porres inicia el bloque 3. La siguiente novena según el orden real de `data/novenas.json` es San Pío de Pietrelcina.


## San Pío de Pietrelcina — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando temas e intenciones originales. Se priorizaron cartas del *Epistolario* y documentos pontificios, distinguiendo las palabras propias de Pío de las de Juan Pablo II y de las citas bíblicas. Se evitó repetir Mt 25,36, ya utilizado en San Martín, sustituyéndolo por Lc 10,33. El cotejo literal frente a las 81 propuestas anteriores no detectó repeticiones. Las traducciones de cartas y documentos modernos, y la literalidad de RVR1909, requieren cotejo final. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni `main`.

El registro queda en 10/119 novenas (90/1.071 jornadas; 8,40 %), con cero aprobaciones editoriales v2. San Pío completa el bloque 3. La siguiente novena según el orden real de `data/novenas.json` es San Pedro Claver.


## San Pedro Claver — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando temas e intenciones originales. Se utilizó una carta a su superior del 31-05-1627, citada en el Oficio de Lectura a partir de la edición castellana de Ángel Valtierra (1964), pp. 140–141, y ocho pasajes bíblicos. Se evitó repetir Hch 10,34, ya usado en San Martín, y el lema de la ficha general. El cotejo frente a las 90 propuestas anteriores no detectó duplicados. Se incorporó una lectura histórica crítica: no presentar a Claver sin matices como abolicionista moderno y nombrar la esclavitud como estructura de violencia. Pendientes el cotejo de la carta con el ejemplar impreso, los derechos de traducción y la literalidad de RVR1909. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni `main`.

El registro queda en 11/119 novenas (99/1.071 jornadas; 9,24 %), con cero aprobaciones editoriales v2. San Pedro Claver completa el bloque 3. La siguiente novena según el orden real de `data/novenas.json` es Santo Domingo de Guzmán.


## San Camilo de Lelis — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando temas e intenciones originales. Se priorizó el mensaje de Juan Pablo II a los Camilos del 15-05-2000, que documenta la conversión de 1575, el hospital San Giacomo, las Reglas de 1584 y el servicio con competencia y humanidad. Se incluyó una cita de las Reglas transmitida por el Papa, distinguiéndola de la formulación pontificia. El cotejo frente a las 99 propuestas anteriores no detectó duplicados literales. Pendientes edición crítica de las Reglas, derechos de traducciones modernas y cotejo literal RVR1909. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni `main`.

El registro queda en 12/119 novenas (108/1.071 jornadas; 10,08 %), con cero aprobaciones editoriales v2. **Corrección de secuencia:** el catálogo `data/novenas.json` sitúa después de San Pedro Claver a San Camilo de Lelis y luego a San Carlo Acutis. La referencia previa a Santo Domingo de Guzmán no correspondía al orden del catálogo. Siguiente: San Carlo Acutis.


## San Carlo Acutis — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando los temas e intenciones originales. Se priorizaron la biografía del Dicasterio para las Causas de los Santos, la homilía de canonización de León XIV (7-09-2025) y el mensaje de Francisco para la XXXIX Jornada Mundial de la Juventud (2024). Se emplean dos citas breves atribuidas a Carlo y transmitidas por documentos pontificios; las demás son citas bíblicas. El cotejo frente a las 108 propuestas anteriores no detectó duplicados literales. Pendientes cotejo literal RVR1909 —especialmente Dt 15,11— y revisión de derechos de traducciones castellanas modernas. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni `main`.

El registro queda en 13/119 novenas (117/1.071 jornadas; 10,92 %), con cero aprobaciones editoriales v2. Según `data/novenas.json`, la siguiente novena es San Cayetano.


## San Cayetano de Thiene — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando temas e intenciones originales. La fuente eclesial principal es la carta de Juan Pablo II del 7-08-1980; se añadió una carta de Cayetano a sus primos, fechada el 22-08-1524, transmitida en transcripción castellana teatina. Se incluyó también una frase atribuida a Cayetano por Juan Pablo II, pendiente de localizar en los escritos originales. El cotejo frente a las 117 propuestas anteriores no detectó duplicados literales. Se evitó repetir Mt 6,33, ya presente como lema en la ficha de la novena. Pendientes cotejo de cartas, derechos de traducciones y literalidad RVR1909. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni `main`.

El registro queda en 14/119 novenas (126/1.071 jornadas; 11,76 %), con cero aprobaciones editoriales v2. Según `data/novenas.json`, la siguiente novena es San Expedito.


## San Expedito — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando los temas e intenciones originales. Se consultó una investigación académica de la Universidad Nacional de San Martín sobre la formación y expansión del culto, junto con material de la Arquidiócesis de Bogotá. Se distingue la escasa documentación hagiográfica de la leyenda del cuervo y de la iconografía Hodie/Cras. No se atribuyen frases o escritos no verificados al santo. El cotejo frente a las 126 propuestas anteriores no detectó duplicados literales. Pendiente cotejo literal RVR1909. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni `main`.

El registro queda en 15/119 novenas (135/1.071 jornadas; 12,61 %), con cero aprobaciones editoriales v2. El bloque 4 queda completo (4/4). La lectura directa de `data/novenas.json` sitúa a San José Gregorio Hernández como la siguiente novena. El catálogo contiene 120 entradas, aunque el alcance editorial acordado sigue siendo 119 novenas; revisar y documentar cuál entrada queda fuera del universo antes de cerrar la matriz.


## San José Gregorio Hernández — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando los temas e intenciones originales. La fuente principal fue la audiencia general de Francisco del 13-09-2023; se verificó también la celebración oficial de canonización presidida por León XIV el 19-10-2025. Las nueve citas son bíblicas y no se atribuyen al santo. El cotejo frente a las 135 jornadas anteriores no detectó duplicados literales. Pendiente cotejo literal RVR1909, especialmente Mc 1,35 y Heb 10,36. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni `main`.

El registro queda en 16/119 novenas (144/1.071 jornadas; 13,45 %), con cero aprobaciones editoriales v2. Según `data/novenas.json`, la siguiente novena es San Josemaría Escrivá. El catálogo contiene 120 entradas, aunque el alcance editorial acordado sigue siendo 119; la entrada excluida debe identificarse antes del cierre de la matriz.


## San Josemaría Escrivá — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando temas e intenciones originales. Se priorizaron escritos identificables en escriva.org: `Camino`, `Forja`, `Surco` y `Cartas I`; la homilía de canonización de Juan Pablo II se usó para contextualizar la frase sobre la cruz. La jornada 2 utiliza una síntesis editorial expresamente identificada como no textual, para no fabricar una cita. El cotejo frente a las 144 jornadas anteriores no detectó duplicados literales. Pendiente verificar permisos de reproducción de obras modernas y derechos de traducciones. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni `main`.

El registro queda en 17/119 novenas (153/1.071 jornadas; 14,29 %), con cero aprobaciones editoriales v2. Según `data/novenas.json`, la siguiente novena es San Judas Tadeo. El catálogo contiene 120 entradas, aunque el alcance editorial acordado sigue siendo 119; la entrada excluida debe identificarse antes del cierre de la matriz.


## San Judas Tadeo — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando los temas e intenciones originales. La fuente principal fue la audiencia general de Benedicto XVI del 11-10-2006. Se distingue la evidencia neotestamentaria de las tradiciones posteriores sobre predicación y martirio; la atribución de la Carta de Judas al apóstol no se presenta como certeza. La devoción por causas difíciles se identifica como desarrollo de la piedad popular. El cotejo frente a las 153 jornadas anteriores no detectó duplicados literales. Pendiente cotejo literal RVR1909. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni `main`.

El registro queda en 18/119 novenas (162/1.071 jornadas; 15,13 %), con cero aprobaciones editoriales v2. Según `data/novenas.json`, la siguiente novena es San Pier Giorgio Frassati. El catálogo contiene 120 entradas, aunque el alcance editorial acordado sigue siendo 119; la entrada excluida debe identificarse antes del cierre de la matriz.


## San Pier Giorgio Frassati — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando los temas e intenciones originales. Se utilizaron el expediente del Dicasterio para las Causas de los Santos, el librito oficial y la homilía de canonización de León XIV (7-09-2025), además del portal oficial de la causa. Se documentó la inscripción «Hacia lo alto» en una fotografía de una ascensión. Se cotejaron las nueve citas frente a las 162 jornadas anteriores; no se detectaron duplicados literales. Se descartó 1 Jn 3,18 por repetición y se sustituyó por 1 Jn 4,11. Pendiente cotejo literal RVR1909. Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni `main`.

**Cierre del bloque 5:** cuatro novenas completadas (San José Gregorio Hernández, San Josemaría Escrivá, San Judas Tadeo y San Pier Giorgio Frassati), 36 jornadas propuestas. El registro queda en 19/119 novenas (171/1.071 jornadas; 15,97 %), con cero aprobaciones editoriales v2. Según `data/novenas.json`, el bloque 6 comienza con San Juan Bosco. El catálogo contiene 120 entradas, aunque el alcance editorial acordado sigue siendo 119; la entrada excluida debe identificarse antes del cierre de la matriz.


## Santa Rita de Casia — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas en estado `PROPUESTA_PREPARADA`. La fuente eclesial principal fue la audiencia de Juan Pablo II a los devotos de Santa Rita (20-05-2000), complementada con Vatican News y el portal del Estado de la Ciudad del Vaticano. Se distinguieron los datos históricos de las tradiciones hagiográficas sobre su familia, el estigma y la rosa. Se cotejaron las nueve citas frente a las 171 jornadas anteriores: no se detectaron duplicados literales ni internos. Se evitó Mt 5,9, ya usado en San Martín de Porres. Se aclaró que el perdón no obliga a permanecer en situaciones de violencia y que la devoción a las causas difíciles no garantiza resultados. Pendiente cotejo literal RVR1909. No se modificaron JSON, servicios ni `main`.

**Corrección de secuencia:** San Juan Bosco ya figuraba con nueve propuestas preparadas en el CSV (y fue documentado anteriormente); no era la siguiente novena pendiente. Según el catálogo, Santa Rita de Casia es la número 20. El avance queda en 20/119 novenas (180/1.071 jornadas; 16,81 %), con cero aprobaciones editoriales v2. El bloque 6 lleva 1/4; la siguiente novena es Santa Rosa de Lima.


## Santa Rosa de Lima — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve propuestas en estado `PROPUESTA_PREPARADA`. Se mantuvieron las nueve intenciones originales. Se consultaron fuentes dominicanas, la Universidad Ricardo Palma y la UNAM. Se identificó un manuscrito autógrafo de Santa Rosa (*Mercedes o heridas del alma*) y se propuso un fragmento breve para la jornada 7 («para consuelo de muchas almas»), pendiente de cotejo paleográfico con el facsímil y de identificación de la edición/transcripción. Las otras ocho citas proceden de RVR1909 y se atribuyen a sus autores bíblicos, no a la santa. Cotejo transversal frente a las 180 jornadas anteriores: sin duplicados literales exactos; no hay repeticiones internas. Se evitó Mt 25,36, ya usado en San Martín de Porres, y se eligió Mt 25,40. Se distinguió a Rosa como laica terciaria dominica y se evitó romantizar las penitencias físicas. No se modificaron JSON, servicios ni `main`.

**Hallazgo de integridad:** el CSV no contenía las nueve filas de Santa Rita, pese a que matriz/continuidad la marcaban como preparada. No se la contabiliza hasta reconstruir y verificar esas filas. Tras incorporar Santa Rosa, el CSV contiene 20 novenas preparadas (180/1.071 jornadas), cero aprobaciones editoriales v2. El bloque 6 registra 1/4 novenas en el CSV; antes de pasar a Santa Teresa se debe regularizar Santa Rita.


### Corrección de conciliación del CSV — 30 de diciembre de 2026

La comprobación posterior detectó que el CSV sí contiene las nueve filas de Santa Rita en estado `PROPUESTA_PREPARADA`; la consulta anterior había interpretado mal el resultado y la nota de discrepancia era incorrecta. Se elimina esa advertencia. También se retiraron nueve filas vacías antiguas de Santa Rosa que quedaron duplicadas al incorporar las propuestas; el CSV vuelve a tener exactamente nueve filas para Santa Rosa.

Conteo verificado tras la limpieza: **21/119 novenas preparadas (189/1.071 jornadas; 17,65 %)**, cero aprobaciones editoriales v2. Bloque 6: **2/4** (Santa Rita y Santa Rosa). La siguiente novena es Santa Teresa de Ávila.


## Santa Teresa de Ávila — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve propuestas en estado `PROPUESTA_PREPARADA`, respetando las nueve intenciones originales. Se priorizaron escritos propios: *Libro de la vida*, *Camino de perfección*, *Las moradas*, *Fundaciones* y el poema «Nada te turbe». Fuente de consulta: Biblioteca Virtual Miguel de Cervantes, edición digital basada en Madrid, 1851. Cotejo transversal frente a 189 jornadas: sin duplicados literales exactos. Se registró proximidad de fuente entre días 1 y 5 (mismo capítulo, fragmentos distintos) y días 8 y 9 (mismo poema, versos distintos). La frase «la obediencia da fuerzas» del día 6 queda pendiente de localización exacta en *Fundaciones*; el poema requiere confirmar atribución/variantes en edición crítica. No se modificaron JSON, servicios ni `main`.

El CSV queda en 22/119 novenas preparadas (198/1.071 jornadas; 18,49 %), cero aprobaciones editoriales v2. El bloque 6 lleva 3/4 novenas (Santa Rita, Santa Rosa y Santa Teresa). Según `data/novenas.json`, la siguiente es Santa Teresita de Lisieux.


## Santa Teresita de Lisieux — propuestas preparadas y cierre de bloque 6 (30-12-2026)

Se completaron 9/9 propuestas en el CSV, respetando las nueve intenciones originales. Se consultaron los Manuscritos A, B y C, la carta 197, la carta 244 y *Novissima verba*, junto con *Divini Amoris Scientia* de Juan Pablo II, Carmel en France y el Santuario de Alençon. Se distinguió la cita bíblica de Mc 3,13 leída por Teresa, las citas propias y las formulaciones del documento pontificio. El día 4 es una síntesis editorial, no una cita literal y no debe presentarse entre comillas en la app. Las traducciones españolas y las referencias exactas requieren cotejo con edición crítica/facsímil y revisión de derechos.

### Cierre transversal del bloque 6

Grupo: Santa Rita de Casia, Santa Rosa de Lima, Santa Teresa de Ávila y Santa Teresita de Lisieux. Se hizo conciliación transversal de las 36 jornadas del bloque y cotejo de citas frente a las 207 jornadas preparadas del registro. No se detectaron duplicados literales exactos dentro del bloque. Los temas comunes de oración, confianza, caridad, perseverancia y misión se tratan desde fuentes y episodios propios. Las propuestas quedan pendientes de aprobación del usuario; no se modificó código, JSON ni `main`.

Conteo CSV: 23/119 novenas preparadas (207/1.071 jornadas; 19,33 %), cero aprobaciones editoriales v2. Bloque 6: 4/4 completado. Próximo bloque: iniciar bloque 7 según el orden vigente del catálogo, comenzando por la siguiente novena posterior a Santa Teresita de Lisieux.

**Nota de control del catálogo:** la lectura actual de `data/novenas.json` en `main` devolvió 120 registros, mientras el alcance documental acordado sigue siendo 119 novenas estándar. Antes de fijar el denominador definitivo del porcentaje, conciliar esa diferencia y confirmar qué registro queda fuera del universo auditado. El avance absoluto de 23 novenas / 207 jornadas sí se mantiene.


## Santa Catalina de Siena — propuestas preparadas (30-12-2026)

Se completaron 9/9 propuestas conservando las ocho intenciones originales; la octava se utiliza como intención de cierre del día noveno. Se consultaron el *Diálogo de la Divina Providencia*, el *Epistolario*, la audiencia general de Benedicto XVI del 24-11-2010 y fuentes sobre la carta 206 a Gregorio XI. El fragmento del *Diálogo* del día 4 se toma de la traducción española citada por la Santa Sede (cap. 30, pp. 79–80); queda pendiente identificar edición/traductor y verificar derechos. Las otras ocho citas son bíblicas RVR1909. Cotejo transversal contra 207 jornadas: sin duplicados literales exactos; referencias bíblicas nuevas para el registro. No se modificaron JSON, servicios ni `main`.

### Corrección definitiva del universo de auditoría

Confirmación expresa del usuario: **121 novenas totales**, con **2 excepciones no editables** (Navidad y Divina Misericordia), por tanto **119 novenas auditables y 1.071 jornadas**. La nota previa que mencionaba 120 registros por una lectura de `data/novenas.json` era un error de interpretación y queda anulada. El denominador oficial no se infiere del conteo de ese archivo; se mantiene el universo confirmado de 119 estándar.

Conteo CSV tras Santa Catalina: **24/119 novenas preparadas (216/1.071 jornadas; 20.17 %)**, cero aprobaciones. Bloque 7: 1/4. Siguiente novena según el orden de catálogo: Santa Eduviges de Silesia.


## Santa Eduviges de Silesia — propuestas preparadas (30-12-2026)

Se completaron 9/9 propuestas, conservando las ocho intenciones originales; la octava se reutiliza como intención personal de cierre del día noveno. No se conocen escritos propios de Eduviges que permitan citarla directamente; las nueve citas son bíblicas RVR1909, claramente identificadas. Se consultó la homilía de Juan Pablo II del 5-06-1979, que confirma los principales hitos biográficos, y la biografía litúrgica de Vatican News. Cotejo transversal frente a 216 jornadas: sin duplicados literales exactos. No se modificaron JSON, servicios ni `main`.

Universo oficial confirmado: 121 novenas totales; 2 excepciones no editables (Navidad y Divina Misericordia); 119 auditables = 1.071 jornadas. El dato de 120 fue una lectura errónea del catálogo y queda anulado.

Conteo CSV: 25/119 novenas preparadas (225/1.071 jornadas; 21.01 %), cero aprobaciones. Bloque 7: 2/4. Siguiente novena en el orden del catálogo: Santa Faustina Kowalska.


## Santa Faustina Kowalska — propuestas preparadas (30-12-2026)

Se completaron 9/9 propuestas conservando las nueve intenciones originales. Esta novena de Santa Faustina es distinta de la Novena de la Divina Misericordia, que permanece como excepción no editable; no se modifica esa novena. Las nueve citas propuestas son bíblicas RVR1909 y no se atribuyen a Faustina. El *Diario* se usa como fuente primaria contextual con referencias 1107, 1242, 1577–1578, 1588 y 1693; no se reproducen traducciones modernas. Fuentes eclesiales: biografía oficial de la Santa Sede, homilía de canonización de Juan Pablo II y decreto de 2020 de inscripción en el Calendario Romano General. Cotejo transversal frente a 225 jornadas: sin duplicados literales exactos. No se modificaron JSON, servicios ni `main`.

Universo oficial: 121 novenas totales; 2 excepciones no editables (Navidad y Divina Misericordia); 119 auditables = 1.071 jornadas. Avance CSV: 26/119 (234/1.071; 21.85 %), cero aprobaciones. Bloque 7: 3/4. Siguiente novena en el orden del catálogo: Santa Filomena.


## Santa Filomena y cierre transversal del bloque 7 (30-12-2026)

Se completaron 9/9 propuestas respetando las nueve intenciones originales. La ficha distingue los datos documentados (hallazgo de restos en 1802 y desarrollo posterior del culto) de las afirmaciones no demostradas (identificación definitiva como Filomena y biografía detallada de martirio). Las nueve citas son bíblicas RVR1909 y no se atribuyen a la santa. Cotejo transversal del bloque 7 (Santa Catalina, Santa Eduviges, Santa Faustina y Santa Filomena): 36 jornadas comparadas entre sí y frente a 234 anteriores; no se encontraron duplicados literales exactos. La revisión se realizó antes de iniciar el siguiente bloque.

Fuentes: Santuario de Ars (estudio histórico del culto), Vatican News (retiro del calendario y continuidad de la devoción popular) y Delehaye/Fordham (crítica de leyendas hagiográficas). La ficha JSON da 11 de agosto como fiesta mientras Vatican News publica 13 de agosto: registrar discrepancia para revisión de metadatos, sin cambiar ahora JSON/código.

Universo oficial: 121 novenas totales; 2 excepciones no editables; 119 auditables = 1.071 jornadas. Avance CSV: 27/119 (243/1.071; 22.69 %), cero aprobaciones. Bloque 7: 4/4. Siguiente novena según orden de catálogo: Santa Gemma Galgani.


## Santa Gemma Galgani — propuestas preparadas (30-12-2026)

9/9 propuestas conservando las nueve intenciones originales. Se documentan su vida laical, orfandad, enfermedad, acogida por los Giannini, deseo no realizado de ingresar en las pasionistas, escritos personales y centralidad de Cristo crucificado. Se distingue la biografía de los fenómenos místicos y se evita presentarlos como condición de santidad. Gemma dejó diario (1900), autobiografía (1901) y cartas; las traducciones modernas requieren cotejo de edición, traductor y derechos. Las nueve citas propuestas son bíblicas RVR1909. La cita ya presente en JSON («No quiero de Jesús otra cosa que a Jesús») queda pendiente de cotejo de edición/derechos. Cotejo frente a 243 jornadas: sin duplicados literales exactos. Fuentes: Familia Pasionista, Santa Sede, Vatican News y edición crítica de los escritos personales. No se modificaron JSON, servicios ni main.

Universo: 121 novenas totales, 2 excepciones no editables, 119 auditables = 1.071 jornadas. Avance CSV: 28/119 (252/1.071; 23.53 %), cero aprobaciones. Bloque 8: 1/4. Siguiente novena en el catálogo: Santa Laura Montoya.


## Revisión correctiva de Santa Gemma y auditoría retrospectiva (30-12-2026)

Santa Gemma: se sustituyó la selección exclusivamente bíblica por dos fragmentos directos de su *Autobiografía*: «Todas mis aspiraciones, todos mis afectos han de ser vuestros» (sección «Propósitos para el año nuevo», pasaje de 1896) y «Visitaré a menudo a Jesús Sacramentado, en especial cuando esté afligida» (sección «Los propósitos de la Primera Comunión», punto 2). La fuente castellana declara permiso del Postulador para su publicación en ese sitio; edición, traductor y licencia para la PWA quedan pendientes. No marcar como legalmente aprobadas.

Auditoría retrospectiva: Santa Faustina también requiere revisión prioritaria: nueve citas bíblicas pese a contar con el *Diario* y citas directas del mismo recogidas en la biografía oficial del Vaticano (nn. 1107, 1242, 1588, 1693). Santa Catalina requiere cotejo complementario: usa una cita del *Diálogo*, pero el corpus de *Diálogo*, *Epistolario* y oraciones parece infrautilizado. San Antonio, Agustín, Benito, Francisco, Ignacio, Juan Bosco y Teresa del Niño Jesús ya incluyen escritos propios. San José, Eduviges y Filomena no tienen corpus personal comparable. Continuar el barrido de los 28 casos para descartar otros.

Regla permanente: priorizar escritos auténticos y pertinentes del santo/beato, con localización precisa; usar la Biblia cuando no haya fragmento propio pertinente. Derechos de traducción se verifican tras aprobación editorial. No se modificó JSON ni código.



## Revisión correctiva — Faustina, Catalina y Gemma (30-12-2026)

**Santa Faustina:** 9/9 jornadas revisadas. Se integraron cuatro fragmentos de su Diario (nn. 1242, 1107, 1588 y 1693) y se conservaron citas bíblicas en las jornadas restantes cuando no era pertinente forzar otro fragmento. Se diferencia la voz de Faustina de las palabras que ella registra como atribuidas a Jesús. Los cuatro fragmentos del perfil oficial del Vaticano suman 20 palabras; edición castellana del Diario (Padres Marianos, 4.ª ed., 2001) y derechos de reproducción digital pendientes de verificación final.

**Santa Catalina:** 9/9 jornadas revisadas. Se integraron nueve fragmentos del *Diálogo de la Divina Providencia*, con localización por capítulo/tratado. Fuente de consulta: traducción castellana de 1797, facsímil digital. Se registra que el *Diálogo* es dictado por Catalina en forma de conversación espiritual, no transcripción histórica literal.

**Santa Gemma:** se rectifica CSV: D1 «Todas mis aspiraciones, todos mis afectos han de ser vuestros» (Autobiografía, propósitos para el año nuevo de 1896); D5 «Visitaré a menudo a Jesús Sacramentado, en especial cuando esté afligida» (propósitos de Primera Comunión, punto 2). Transcripción web castellana; edición/traductor y derechos pendientes.

**Cotejo transversal 252 jornadas:** cinco coincidencias literales corregidas: San Martín D2/San Judas D6 (Gál 5,13 → Mc 10,45); San Martín D4/San Pier Giorgio D4 (Lc 16,10 → Pr 16,3); San Martín D8/San Carlo D3 (1 Tes 5,17 → Mt 6,6); San José Gregorio D9/Santa Faustina D5 (2 Co 5,17 → Is 43,19); Santa Eduviges D4/Santa Faustina D7 (Mt 5,7 → Lc 10,37). Tras la corrección, cotejo literal automatizado sin duplicados exactos. No sustituye cotejo semántico.

No se modificaron JSON, servicios ni main. Estados PROPUESTA_PREPARADA, no aprobados. La verificación jurídica final se hará cuando todos los textos estén aprobados.


## San Chárbel Makhlouf — continuidad (30-12-2026)

Se completaron 9/9 propuestas de lectura. Se conserva el tema, la intención, la acción y la oración original de cada jornada; las propuestas de acompañamiento se documentan por separado. La carta apostólica *Quamvis Libanus* de Pablo VI (09-10-1977) declara que Chárbel no dejó escritos ni cartas; se evita por tanto atribuirle frases apócrifas. Las nueve citas propuestas son bíblicas RVR1909: Mc 10,28-30; 1 R 19,11-13; Lc 22,19-20; 1 Ts 4,11-12; 2 Co 8,9; 2 Co 1,3-4; 1 Pe 2,21-23; Jn 14,27; Jn 12,24. No se detectaron referencias duplicadas frente a las 432 jornadas previas; análisis semántico pendiente. La oración siríaca «O Padre de la Verdad» se identifica como litúrgica, no como texto escrito por Chárbel. Se registra para verificación la fecha exacta del ataque durante la liturgia: el JSON indica 16-12-1898, mientras la cronología oficial de la Orden lo sitúa en la semana previa a Navidad sin precisar el día. No se modificaron JSON, servicios ni main. Estado: PROPUESTA_PREPARADA, pendiente de aprobación.


## Santa Marta de Betania — continuidad (30-12-2026)

Se prepararon nueve propuestas respetando tema, intención, oración y acción de cada día del JSON. Marta es una figura bíblica, no se dispone de un corpus independiente de escritos personales; se priorizan sus palabras en el Evangelio cuando son pertinentes. Jn 11,27 contiene su profesión de fe en RVR1909, sin repetir Jn 11,21 que ya está en el campo quote general. Las otras lecturas se atribuyen a sus autores reales: Rom 12,9-13; 1 Pe 4,8-11; Lc 10,38-42; Col 3,12-17; Flp 4,6-7; Jn 12,1-8; Jn 11,28-44; Jn 15,9-17. No aparecen en las 441 jornadas previas; cotejo semántico pendiente. El decreto de 26-01-2021 establece la memoria conjunta de Marta, María y Lázaro el 29 de julio. No se identificó advocación mariana particular que justifique cruces devocionales. No confundir a María de Betania con María Magdalena ni con la mujer pecadora de Lc 7. No se modificó JSON, servicios ni main. Las nueve filas quedan PROPUESTA_PREPARADA, no aprobadas.


---

## CONTINUIDAD OPERATIVA OBLIGATORIA — CORTE 30-12-2026

**Esta sección prevalece sobre cualquier cifra, “siguiente novena” o estado histórico anterior dentro de este documento.** Al abrir un chat nuevo, leer primero esta sección y después comprobar el CSV en la rama indicada.

### Fuente de verdad y reglas de recuperación

1. Rama de trabajo: `editorial/auditoria-lecturas-espirituales-119`.
2. Registro jornada por jornada: `docs/registro-cotejo-novenas-v2.csv`. Es la fuente de verdad para decidir si una novena está preparada: debe tener exactamente nueve filas, días 1–9, todas en `PROPUESTA_PREPARADA`.
3. Orden de catálogo: `data/novenas.json`. Recorrerlo en orden y saltar las dos excepciones (Navidad y Divina Misericordia) y todas las novenas que ya tengan nueve filas preparadas.
4. Resumen de avance: este documento y `docs/seguimiento-auditoria-editorial-v2.md`; si discrepan del CSV, prevalece el CSV y se corrigen los resúmenes antes de avanzar.
5. No comenzar una novena solo porque figure como “siguiente” en un resumen antiguo. Verificar siempre el identificador `novena_id` en el CSV.
6. “Preparada” no significa aprobada, implementada ni jurídicamente despejada. Las aprobaciones definitivas se cuentan por separado.
7. No modificar JSON, servicios ni contenido visible de `main` durante esta fase. No fusionar PR sin petición expresa del usuario y validación completa.

### Corte comprobado

- Universo editorial confirmado por el usuario: 121 novenas totales, menos Navidad y Divina Misericordia = **119 novenas auditables**, 1.071 jornadas.
- CSV: **51 novenas completas**, 459/1.071 jornadas; **42,86 %** de propuestas preparadas.
- Novenas restantes: **68**, 612 jornadas.
- Aprobaciones editoriales definitivas: **0**.
- Última novena preparada según el recorrido: **Santa Teresa de Calcuta** (`santa-teresa-de-calcuta`).
- **Siguiente novena pendiente: San Francisco Javier** (`san-francisco-javier`), según el orden de `data/novenas.json`. No volver a Santa Mónica ni a Santa Teresa de Calcuta.

### Conciliación explícita de Santa Mónica

Santa Mónica (`santa-monica`) ya tiene nueve jornadas en el CSV, todas `PROPUESTA_PREPARADA`. Las citas se seleccionaron principalmente de san Agustín, *Confesiones*, libros III y IX, donde Agustín transmite palabras y episodios de su madre. No atribuir a Mónica la autoría de las *Confesiones*: identificar esos fragmentos como palabras de Mónica **recogidas por Agustín**. El día 8 remite al Ángelus de Benedicto XVI (27-08-2006). Pendientes de la propuesta: cotejar edición y traducción castellana exactas, literalidad de los fragmentos y derechos de reproducción. No rehacer ni reemplazar las citas sin una razón textual documentada.

### Secuencia inmediata y protocolo

Retomar Santa Teresa de Calcuta leyendo primero `data/santa-teresa-de-calcuta.json`; conservar los nueve temas, intenciones, preguntas, acciones y oraciones originales. Investigar fuentes primarias auténticas y pertinentes (cartas, discursos, textos de la fundadora y documentos de las Misioneras de la Caridad); no asumir que una frase popular atribuida a Teresa es una cita literal. Registrar autoría, obra, fecha, localización, edición/traducción y derechos. Si una traducción moderna no puede verificarse, documentar la limitación y usar una cita bíblica o eclesial pertinente, sin fabricar citas.

Al terminar cada novena: nueve filas completas, cotejo interno y transversal frente a todas las jornadas previas, comprobación de atribuciones y fuentes, actualización del CSV y de ambos documentos de continuidad, y verificación del siguiente identificador en el catálogo. Mantener estado `PROPUESTA_PREPARADA` hasta aprobación expresa del usuario.

### Identificadores técnicos comprobados en este corte

- CSV SHA: `0bc397b26ffc1538dd1c98f24f6ec90693b85429`.
- JSON Santa Teresa de Calcuta SHA cotejado: `8db8ff0efa47a6cf8bd1f3ed1c8d1ec7d4ccedb8` (sin modificaciones).
- PR #243: https://github.com/Pepealdana/Amigos_del_cielo_PWA/pull/243
- Head SHA tras registrar Santa Teresa de Calcuta: `4fa444964c872f67337b304f3b80677e448e819a`.
- El PR sigue abierto; no fusionar en esta fase.

### Santa Teresa de Calcuta — propuestas preparadas (30-12-2026)

Se completaron las nueve filas reservadas en el CSV, conservando exactamente los nueve temas y las nueve intenciones originales de data/santa-teresa-de-calcuta.json. Las nueve citas se basan en palabras de Teresa documentadas en fuentes primarias o transcripciones identificadas: carta a Mons. Périer (25-01-1947), entrevista de 1974, mensaje a la IV Conferencia Mundial sobre la Mujer (1995), carta general MGL 207 (09-12-1988), discurso de Thomas Aquinas College (1982), carta al P. Joseph Neuner (c.1961), Conferencia Nobel (11-12-1979) y última carta general (05-09-1997). Algunas traducciones castellanas son provisionales y deben cotejarse con edición autorizada.

**Cautelas editoriales:** el Mother Teresa Center declara que sus palabras están protegidas y requiere permiso previo por escrito para reproducirlas; por tanto, ninguna de estas citas queda jurídicamente aprobada para la PWA. La frase general que aparece en el campo quote del JSON («No podemos hacer grandes cosas; sólo pequeñas cosas con un gran amor») no se encontró con localización primaria exacta. El MTC incluye una formulación popular relacionada entre las versiones significativamente parafraseadas y no auténticas; mantener la frase actual como atribución no documental y no usarla como cita verificada hasta resolver su procedencia. La cita sobre «amar la oscuridad» se contextualiza como experiencia espiritual personal acompañada por el P. Neuner; no romantizar el sufrimiento ni recomendar permanecer en situaciones dañinas. La última carta general quedó sin firmar por el fallecimiento de Teresa; distinguirla de la nota posterior de la hermana Nirmala.

Cotejo literal frente a las 450 jornadas anteriores: no se detectaron duplicados exactos entre las nueve citas. Se registraron fuentes compartidas entre los días 5 y 8 (mismo discurso de 1982, fragmentos distintos), sin repetir el fragmento textual. El cotejo semántico de todo el catálogo y la verificación final de ediciones, traducciones y permisos siguen pendientes. No se modificó JSON, servicios ni main.

Conteo CSV verificado: **51/119 novenas preparadas (459/1.071 jornadas; 42,86 %)**, 0 aprobaciones editoriales definitivas. Quedan 68 novenas / 612 jornadas. La siguiente según el catálogo es **San Francisco Javier** (san-francisco-javier).


### San Francisco Javier — 9/9 propuestas preparadas (30-12-2026)

Se completaron las nueve filas reservadas para San Francisco Javier (san-francisco-javier), conservando exactamente los nueve temas y las nueve intenciones originales de data/san-francisco-javier.json. No se modificó la ficha JSON, las oraciones originales ni los servicios.

Se priorizó correspondencia del propio Javier: carta 15 a sus compañeros en Roma (Goa, 20-09-1542); carta 96 a sus compañeros de Europa (Cochín, 29-01-1552); carta 90 a sus compañeros en Goa (Kagoshima, 05-11-1549); carta 129 a Diego Pereira (Singapur, 22-07-1552); y carta 125 al P. Gaspar Barzeo (Singapur, 21-07-1552). Los fragmentos seleccionados se vinculan con discernimiento, oración, organización comunitaria, atención a enfermos, aprendizaje lingüístico, perseverancia, valentía prudente, difusión intercultural y esperanza cristiana.

La selección digital de Fundación GRATIS DATE declara que su texto y numeración siguen la edición de José Luis Sempere, S.I. (1956), basada en la publicación de Félix Zubillaga, S.I. (1953). Se debe cotejar con la edición crítica de Zubillaga (BAC, 1980), confirmar traductor y localizar la fuente textual precisa de cada pasaje antes de aprobar. La web consultada muestra copyright © 2026: no se asume que la transcripción ni su traducción sean de dominio público. Las nueve filas registran bloqueo de publicación hasta resolver edición, titularidad y permisos.

Cautelas: el día 1 contiene una fórmula de disponibilidad que Javier propone a universitarios, no una oración autógrafa aislada. Los días 5 y 8 contextualizan la misión en el Japón del siglo XVI, pero la aplicación contemporánea debe promover escucha, diálogo y libertad de conciencia, sin coerción ni desvalorización de otras culturas. El día 7 expresa una esperanza de entrar en China que no llegó a realizarse; no glorificar el riesgo ni la imprudencia. El servicio a enfermos no sustituye la atención sanitaria ni el respeto a la autonomía.

No se detectaron duplicados literales normalizados internos ni frente a las 459 jornadas previamente preparadas. El cotejo semántico transversal queda pendiente. Las nueve filas permanecen en PROPUESTA_PREPARADA, no aprobadas. No se modificaron JSON, servicios ni main.

Conteo CSV verificado: 52/119 novenas preparadas (468/1.071 jornadas; 43,70 %), cero aprobaciones editoriales definitivas. Restan 67 novenas / 603 jornadas. Última preparada: San Francisco Javier (san-francisco-javier). Siguiente según el catálogo: San Luis Gonzaga (san-luis-gonzaga). PR #243 continúa abierto y en borrador; no fusionar sin autorización expresa.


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

## Actualización de continuidad — San Juan Diego (30-12-2026)

**Orden validado:** `data/novenas.json` contiene 120 entradas; Santiago Apóstol ocupa la posición 63 y San Juan Diego la posición 64. La siguiente ficha es `san-juan-diego`, archivo `data/san-juan-diego.json`.

**Fuentes inspeccionadas:** ficha San Juan Diego SHA `e831cf6de482daa98b682365cc968e43c06bd389`; servicio genérico de acompañamiento SHA `6e9215f236598ec4ae3093c8866e0db67dff6d64`. La ficha usa `content.mode: inline`; no se encontró una sustitución específica del servicio para este santo.

**Cotejo documental:** se completaron las nueve filas reservadas en `docs/registro-cotejo-novenas-v2.csv` como `PROPUESTA_PREPARADA`. No se marcó ninguna como aprobada ni implementada. La selección combina Biblia RVR1909, dos fragmentos breves de la catequesis de Francisco del 23-08-2023 y un fragmento del Nican Mopohua. Este último se atribuye a Juan Diego solo como diálogo que el relato pone en su boca; el Nican Mopohua se atribuye tradicionalmente a Antonio Valeriano y la traducción castellana consultada es de Mario Rojas Sánchez. Los derechos de esta traducción quedan pendientes de verificación.

**Hallazgo de fidelidad:** el campo `quote` de la ficha actual contiene «Te doy gracias, Padre, Señor del cielo y de la tierra» para Mt 11,25, pero esa redacción no coincide con RVR1909. Si se fija esa edición, la forma literal es «Te alabo, Padre, Señor del cielo y de la tierra». No modificar el JSON durante esta fase documental.

**Duplicados:** las nueve citas propuestas no presentan duplicados literales internos ni coincidencias literales con las 556 citas anteriores. Este resultado no sustituye el análisis semántico. Dos candidatas iniciales (Hch 10,34 y Mt 5,16) se descartaron al detectar que sus fragmentos exactos ya estaban registrados; se reemplazaron por Sant 2,9 y 2 Co 5,20.

**Conteo tras preparar San Juan Diego:** 63/119 novenas preparadas (567/1.071 jornadas); 565 citas textuales registradas; cero grupos de duplicados literales exactos; cero aprobaciones editoriales definitivas. Restan 56 novenas y 504 jornadas. Siguiente novena según el orden del catálogo: verificar San José Sánchez del Río en `data/novenas.json` antes del siguiente lote.

**Alcance del cambio:** solo se actualizó el CSV y este documento de continuidad. No se modificaron JSON, servicios, catálogo ni `main`. PR #243 debe permanecer abierto y en Draft; no fusionar sin autorización expresa.

**CSV actualizado:** blob SHA `bc4913ea4d8a978f59c373f772e239089a42e78c`; commit de actualización `258216b80ca48c124b671eee2b114c259f9b15f7`.

## Corrección de criterio bíblico — auditoría transversal obligatoria (30-12-2026)

**Directriz editorial ratificada:** todas las citas bíblicas de Amigos del Cielo deben proceder de una traducción católica identificada por edición. No usar Reina-Valera 1909 ni otra revisión Reina-Valera como texto de referencia de las novenas. Las traducciones candidatas aprobadas para evaluación son *La Biblia Latinoamérica* (Bernardo Hurault y equipo; edición identificada) y *La Biblia. Libro del Pueblo de Dios* (Armando J. Levoratti y Alfredo B. Trusso; edición identificada). No mezclar variantes ni reconstruir citas de memoria. Cada pasaje debe cotejarse literalmente en el ejemplar/edición elegida, con referencia exacta y atribución. La aprobación de la traducción no concede automáticamente derechos de reproducción: verificar permiso/licencia para el uso digital de cada texto.

**Resultado de inspección del CSV v2 en la rama de trabajo:** 1.071 filas de jornadas; 565 contienen una cita textual registrada. De esas, 310 filas identifican explícitamente Reina-Valera en el campo de edición/traducción, distribuidas en 43 novenas. Esas citas bíblicas quedan señaladas como pendientes de sustitución/cotejo en una traducción católica. San Juan Diego tiene seis jornadas con Reina-Valera (días 1, 2, 5, 7, 8 y 9); día 3 corresponde al Nican Mopohua y días 4 y 6 a una catequesis pontificia. Las propuestas de San Juan Diego no se pueden considerar listas para aprobación hasta corregir esos seis textos.

**Otras traducciones identificadas en el CSV:** aparecen dos registros de Sagrada Biblia de la Conferencia Episcopal Española (CEE), además de un registro de leccionario en español de USCCB. Deben cotejarse por edición y autorización de uso. Hay también filas bíblicas cuya edición no está identificada con suficiente precisión; no asumir que son católicas por estar en español ni por aparecer en una web eclesial.

**Criterio de selección de traducción:** *La Biblia Latinoamérica* es una traducción católica pastoral concebida para comunidades latinoamericanas y traducida desde los textos originales; *La Biblia. Libro del Pueblo de Dios* tiene identificación expresa de traductores y consta en la edición consultada con Nihil obstat e Imprimatur de la Conferencia Episcopal Argentina. Ambas son candidatas católicas válidas para el trabajo editorial. Antes de sustituir en bloque las 310 citas, el responsable editorial debe fijar una edición principal (y, si lo desea, una secundaria claramente identificada); no copiar textos de páginas no autorizadas ni asumir dominio público. Para el uso digital de *Libro del Pueblo de Dios*, el editor advierte expresamente que la reproducción requiere autorización de los titulares.

**Bloqueo de avance:** no iniciar San José Sánchez del Río ni nuevas novenas hasta fijar la edición católica de referencia y ejecutar la auditoría de sustitución de las 310 citas Reina-Valera, además de revisar las citas bíblicas sin edición declarada. El trabajo ya documentado se conserva, pero los textos bíblicos afectados quedan pendientes de corrección y no deben pasar a aprobación ni implementación. PR #243 continúa abierto y en Draft; no fusionar.

**Fuentes consultadas para esta decisión:** Editorial Verbo Divino, fichas oficiales de *La Biblia Latinoamérica* y *La Biblia. Libro del Pueblo de Dios*; edición de *Libro del Pueblo de Dios* con Nihil obstat/Imprimatur y aviso de derechos; fuente eclesial sobre el carácter católico de la Biblia Latinoamericana.

## Política obligatoria de citas bíblicas — 30-12-2026

- Traducción principal: **Biblia Latinoamericana** (edición concreta identificada en cada registro).
- Traducción alternativa autorizada: **Biblia. Libro del Pueblo de Dios** (Levoratti–Trusso; edición concreta identificada).
- Quedan excluidas las traducciones de tradición no católica, incluida Reina-Valera, como fuente de citas bíblicas.
- No basta con cambiar la etiqueta de versión: cada fragmento debe cotejarse literalmente contra la traducción católica indicada, con referencia, edición y enlace verificables.
- Toda cita con traducción desconocida, pendiente de cotejo o derechos sin aclarar queda sin aprobación y no se publica.
- Tras cada sustitución se ejecuta nuevamente el control de duplicados textuales y semánticos entre todas las novenas.

## Inventario de incompatibilidades detectadas — 30-12-2026

El barrido del CSV detectó **310 registros** cuya edición, localización o URL identifica Reina-Valera, distribuidos en **43 novenas**. Todos fueron marcados CORRECCION_BIBLICA_PENDIENTE y con decisión de no aprobación, para impedir que se interpreten como citas listas para publicar. Esta marca es una cuarentena editorial, **no una corrección textual**.

Además, hay citas bíblicas con traducción/edición sin identificar o pendiente de cotejo; deben pasar por la misma verificación antes de aprobarse. No se avanzará a nuevas novenas hasta completar el cotejo y la sustitución del corpus bíblico afectado.

## Inicio de sustitución de citas bíblicas — 30-12-2026

Se inicia la corrección por lotes, manteniendo suspendido el avance a San José Sánchez del Río. Primera sustitución realizada en San José, día 1, Mt 1,19: el fragmento Reina-Valera se reemplazó por el texto cotejado en Biblia Latinoamericana (traducción de Bernardo Hurault). Estado: `TEXTO_SUSTITUIDO_DERECHOS_PENDIENTES`; no se considera aprobado para publicación hasta confirmar edición exacta y permiso/condiciones de reproducción digital. Fuente de cotejo: https://www.biblialatinoamericana.com/versiculo/47/1/19. La editorial Verbo Divino confirma que Bernardo Hurault es el traductor de Biblia Latinoamérica y describe su traducción desde los textos originales. La primera sustitución es un piloto del procedimiento, no una aprobación global ni una corrección completa de la novena.

Siguiente paso: continuar con las tres citas bíblicas restantes de San José (Mt 1,24; Mt 2,14; Lc 2,52), una por una, con el mismo protocolo y sin alterar reflexiones salvo que el nuevo texto lo exija.

## Cierre de San Agustín y San Benito — 30 de diciembre de 2026

**San Agustín de Hipona:** se corrigió D2 con *Confesiones* II, 2, 2 («¿Qué me deleitaba, sino amar y ser amado?»), eliminando la localización errónea y evitando repetir X, 27, 38 en D8. Se fijó una traducción editorial propia del latín para los fragmentos de *Confesiones*. Se corrigió D6: la expresión anterior no estaba localizada en el *Sermón* 339, §4; se eligió *Confesiones* X, 6, 9. D5 y D7 permanecen como formulaciones de Benedicto XVI, expresamente atribuidas al Papa. Las nueve jornadas quedaron en estado CITA_COTEJADA. Se debe evitar mostrar simultáneamente en cabecera y D8 la cita «Tarde te amé».

**San Benito Abad:** se cotejaron las nueve jornadas con el texto latino de la *Regula Benedicti* (Regula Benedicti Trust, versión 1.2; texto latino histórico en dominio público) y se adoptó traducción editorial propia para las citas de la Regla. D2 se sustituyó por Mc 1,35 en Félix Torres Amat, transcripción Emendatio CC0-1.0. D3 evita repetir el lema general de la ficha (Regla 4,21); D5 se corrigió para no atribuir a Benito la cita bíblica incorporada en Regla 3,13; D8 se corrigió a Regla 64,19; D9 utiliza la bendición final de Regla 72,12 para evitar repetir la idea de 4,21. El cotejo literal transversal no detectó duplicados exactos en las nueve citas. Las nueve jornadas quedaron en estado CITA_COTEJADA.

**Criterio de traducción actualizado:** para las citas bíblicas ya fijadas en la auditoría se utiliza la edición histórica Félix Torres Amat, Barcelona, Montaner y Simón, 1883–1884 (reimpresión de la segunda edición de Madrid, 1832–1835), mediante la transcripción Emendatio CC0-1.0. No confundir esta edición con la primera edición de 1823–1825. Para obras históricas de santos, cuando no se cuenta con una traducción moderna reutilizable, se permite preparar traducción editorial propia desde el original en dominio público, indicando obra, localización y texto base. Las citas de documentos pontificios conservan atribución y fuente oficial, con revisión de condiciones de reproducción diferenciada.

**CSV:** San Agustín y San Benito, 18 jornadas en estado CITA_COTEJADA. San Benito es el siguiente cierre de la secuencia del primer grupo; la novena siguiente en el orden del CSV es San Francisco de Asís. No se modificaron JSON, servicios, catálogo ni interfaz. PR #243 continúa sin fusionar.

