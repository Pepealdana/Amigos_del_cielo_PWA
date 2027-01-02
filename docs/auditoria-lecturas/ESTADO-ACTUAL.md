# Estado actual de auditoría editorial — 2027-01-02

## Estado de GitHub verificado — 2027-01-02

- Repositorio: `Pepealdana/Amigos_del_cielo_PWA`.
- Rama: `audit/lecturas-diarias-matriz-base`.
- Último commit al cierre de la auditoría: `d9c8d7ea914d276e9daa5b706aa7fd2d5aa9a796`.
- Matriz maestra: 1.071 registros, 29 columnas, 1.071 claves únicas, 119 novenas y nueve jornadas por novena.
- **Avance editorial aprobado: 92/119 novenas; 828/1.071 jornadas (77,31 %).**
- Pendientes de aprobación: 27 novenas y 243 jornadas.
- Santa María la Antigua (92): aprobación global registrada en 9/9 jornadas.
- Nuestra Señora Reina de la Paz (93): propuesta completa, 9/9 jornadas verificadas, pendiente de aprobación.
- Nuestra Señora de los Ángeles (94): siguiente novena pendiente de iniciar, según el orden del catálogo.
- PR #246: `open`, Draft=true, merged=false.

## Aprobación de Nuestra Señora de Fátima (80)

El usuario aprobó globalmente la propuesta integral el 2027-01-01. Las nueve filas quedaron en `revision_editorial=aprobada_por_usuario`. Se mantienen `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. No se modificó el JSON ni se autorizó integración o publicación.

## Auditoría documental de Nuestra Señora de Lourdes (81)

- Se cotejaron los nueve temas, títulos e intenciones diarias con `days[n].theme`, `days[n].title` y `days[n].intention` del JSON; las nueve coincidencias son exactas.
- Se cotejaron las nueve referencias bíblicas vigentes en *El libro del Pueblo de Dios* (traducción argentina, 1990): Lucas 11,1-4; Marcos 1,14-15; Romanos 12,1-2; Juan 14,27; Romanos 12,15; Lucas 1,46-49; Romanos 5,3-5; 2 Corintios 1,3-4; Hebreos 12,1-3.
- Se documentaron nueve fuentes distintas y trazables: oración atribuida a santa Bernardita reproducida por el Santuario; dos homilías de Benedicto XVI en Lourdes; una página institucional del Santuario; mensajes y homilías de san Juan Pablo II; un mensaje del papa Francisco.
- Tres fuentes se marcan `C_secundaria_trazable` (días 1, 4 y 7) porque la página institucional o la cita papal no proporcionan el manuscrito o la edición primaria completa. Las otras seis se registran `A_primaria_oficial`.
- Se revisó la cronología: dieciocho apariciones entre 11-02-1858 y 16-07-1858; juicio eclesial del obispo Laurence en 1862; fundación de la Oficina de Constataciones Médicas en 1883; Bernardita nació en 1844, murió en 1879 y fue canonizada en 1933.
- Se explicó que el dogma de la Inmaculada Concepción fue proclamado por Pío IX en 1854, antes de las apariciones. El testimonio de 1858 no origina el dogma.
- La propuesta advierte que el agua de Lourdes es agua natural y no debe presentarse como objeto mágico ni como garantía de curación. También distingue el reconocimiento eclesial de las apariciones del procedimiento médico para estudiar curaciones.
- Control transversal de las nueve propuestas frente a las otras 1.062 jornadas: cero citas duplicadas literalmente. Máximos Jaccard: cita 0,286; reflexión 0,212; pregunta 0,400; intención alternativa 0,385. Todos por debajo del umbral 0,45; el filtro no sustituye revisión humana.
- Las nueve filas están completas y mantienen `verificacion_documental=verificada`, `revision_editorial=propuesta_en_revision`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`.
- La propuesta está registrada en `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-LOURDES.md`; pendiente de aprobación global del usuario.

## Observaciones técnicas y restricciones de integración

- En los JSON de Carmen, Fátima y Lourdes, `days[n].intention` es texto simple, mientras `js/render/novena/dia.js` consulta `dia.intention?.text`. La intención diaria no se presenta mediante esa condición. No se modificó ningún JSON ni el renderizador; se requiere autorización, corrección compatible y pruebas de regresión.
- El arreglo raíz `intentions[]` se mantiene separado de `days[n].intention`; la matriz conserva la intención diaria literal del JSON.
- La revisión jurídica transversal de citas bíblicas, documentos pontificios y contenidos del Santuario sigue pendiente. La aprobación editorial no resuelve derechos.
- No modificar JSON de aplicación ni `fuentes.json`; no integrar contenido en la PWA; no fusionar PR #246.
- Solicitar aprobación global explícita para Lourdes antes de cambiar sus nueve estados editoriales.
- La siguiente novena en el orden del catálogo, una vez aprobada Lourdes, es la 82: Nuestra Señora de Luján (`virgen-de-lujan`), confirmada en `data/catalog/maria.json`.

## Commits relevantes de esta sesión

- Aprobación de Fátima en matriz: `b46b9105fdf81e5845b1ed972e391706eeb64bef`.
- Aprobación registrada en propuesta de Fátima: `28211336dfb89adde72c2e67920495d72c2fdce1`.
- Inicio de auditoría de Lourdes: `7e3b58ee7e3a88edae5fef79db48d0bef9b420a1`.
- Ajustes semánticos de Lourdes: `4cc995b9b1bdbe74add2cefbe4ab6224ef06d1dc`, `9c0d557d87d044e948ffa2749f9085d3e713b215`, `1759bc322e7068d53285f7500b3956a7f0dfaa0f`.
- Cotejo transversal y niveles de fuente de Lourdes: `30376d033331e4c8bc77c82ea633fe4f31425be2`.
- Propuesta integral de Lourdes: `5bb5a8e4f0eb416f847b59077e1c38b54a7fd212`.
- README actualizado: `bd888bfec8072a42120664f6b69f167ebb59c240`.


---

# Hallazgo técnico separado de la auditoría editorial — 2027-01-01

Al cotejar el contrato de datos con el renderizador se encontró una incompatibilidad que debe resolverse antes de integrar o validar la novena en la PWA:

- En `data/virgen-del-carmen.json`, cada `days[n].intention` está almacenado como texto simple.
- En `js/render/novena/dia.js`, `renderDia()` consulta `dia.intention?.text` y renderiza la intención diaria solo cuando esa propiedad existe.
- Para el valor actual de Carmen, `dia.intention?.text` resulta indefinido; por tanto, el renderizador no presenta esa intención diaria con el contrato actual. La lista raíz `intentions[]` se presenta en otra sección y no reemplaza la intención del día.

No se modificó ningún JSON ni código. Registrar como incidencia técnica de integración/QA, no como defecto editorial ni como aprobación. Antes de integrar, habrá que decidir y autorizar una corrección compatible (normalizar el JSON o adaptar el renderizador), probarla y revisar el diff. Se mantiene `integracion_app=no_integrada`.

---

# Corrección de trazabilidad — intenciones generales y diarias de Nuestra Señora del Carmen — 2027-01-01

Durante la auditoría se detectó que `data/virgen-del-carmen.json` contiene dos estructuras distintas: `intentions[]`, usada por `js/render/novena/intenciones.js` como lista general, y `days[].intention`, usada por `js/render/novena/dia.js` dentro de cada jornada. La matriz estaba copiando el arreglo general a `intencion_dia`, lo que no correspondía al campo diario consumido por la PWA.

- Se corrigieron las nueve filas de la novena 79: `intencion_dia` ahora reproduce literalmente `days[n].intention`; el elemento correspondiente de `intentions[]` se conserva en `observaciones` como dato separado.
- Se corrigieron la propuesta editorial, `schema-matriz.json`, `INSTRUCCIONES-MAESTRAS.md` y `README.md` para fijar esta distinción y evitar que vuelva a ocurrir.
- Ningún JSON fue modificado.
- La novena 79 continúa en `revision_editorial=propuesta_en_revision` (9/9); no se cuenta como aprobada. Derechos `cita_por_evaluar`; integración `no_integrada`.
- Matriz: 1.071 registros, 29 columnas, 1.071 claves únicas. Aprobación editorial global: 78/119 novenas, 702/1.071 jornadas (65,55 %); sin cambio.
- Commit de corrección de matriz: `0abb81175540a921432bd355a001f91d4320b196`; blob actualizado de matriz: `abeaccdb260ef21326e86e08f88234dfc1693c7d`.

La propuesta queda pendiente de revisión editorial humana final y aprobación global del usuario. No iniciar la novena 80. PR #246 permanece abierto como Draft; no fusionar. La revisión jurídica transversal sigue pendiente.

---

# Indicador de preparación estructural — 2027-01-01

La matriz contiene ahora 711/1.071 filas con `tema_dia`, `titulo_dia` e `intencion_dia` transcritos/cotejados contra el JSON vigente (66,39 %). De esas 711, 702 corresponden a jornadas aprobadas y 9 a la novena 79 en propuesta. Este indicador es independiente de la aprobación editorial: el avance aprobado sigue siendo 702/1.071 jornadas (65,55 %). La matriz mantiene 1.071 filas y 29 columnas; 360 filas aún carecen de al menos un campo obligatorio del esquema.

La novena 79 tiene sus nueve filas con los campos obligatorios completos. En `intencion_dia` se conserva el texto original del JSON; la intención nueva se registra separadamente como propuesta en `observaciones` y en la propuesta editorial. El JSON no se modificó.

- Commit de propuesta con conteo bíblico corregido: `47e1a2c8500e88945d8f96d2c0fd565eca5ad59e`.


---

# Corrección de trazabilidad de intenciones — 2027-01-01

Se ajustó la matriz para respetar el esquema: `intencion_dia` conserva ahora literalmente la intención vigente del JSON por posición de jornada. La intención nueva no se presenta como dato ya existente; se registra por separado en `observaciones` y en la tabla comparativa de la propuesta. Los temas y títulos se mantienen cotejados con el JSON. No se modificó ningún JSON.

- Commit de matriz: `ae238d74e37b2634ca86e903141a48aa06ca2d2c`.
- Commit de propuesta: `83f7b8b1fcea81980d73efbf2d5a1d6ac24ab22b`.
- Las nueve filas continúan `propuesta_en_revision`; no sumar a aprobadas.


---

# Verificación bíblica del día 1 — 2027-01-01

Se cotejó la lectura que ya figura en el JSON, 1 Reyes 18,36-39, directamente en *El libro del Pueblo de Dios* (traducción argentina, 1990), capítulo 18, archivo oficial Vatican.va (`_P8Q.HTM`). El pasaje ocurre en el monte Carmelo y presenta la oración de Elías; por tanto, es pertinente y se conserva. Se eliminó de la propuesta la sugerencia provisional de sustituirla por 1 Reyes 19,9-13, que pertenece al episodio del Horeb. La cita editorial breve del día 1 sigue siendo el Ángelus de Benedicto XVI de 2006. El JSON permanece intacto.

- Commit de matriz: `77ab93d533b2dfc47df0dfa9bbc99e95686eeba5`.
- Commit de registro de fuentes: `3b54bb5335755de4b60cf8390da90790cc9b28b1`.
- Commit de propuesta: `56e4fd63b7278c80a9ac0bde92f75ff40f07b466`.


---

# Corrección final de localizador en propuesta — 2027-01-01

Se actualizó también la URL del Mensaje de san Juan Pablo II en la propuesta editorial para que coincida con la página canónica de la Santa Sede. No cambian el fragmento, el localizador (n. 5), la valoración documental ni el estado jurídico.

- Commit de propuesta corregida: `639710dd65dc8a69540a26527fbcb09b19e70666`.
- URL canónica confirmada: https://www.vatican.va/content/john-paul-ii/es/messages/pont_messages/2001/documents/hf_jp-ii_mes_20010326_ordine-carmelo.html


---

# Corrección de fuente — 2027-01-01

Durante la comprobación final de las fuentes se confirmó la URL canónica del Mensaje de san Juan Pablo II a la Orden del Carmen (26-03-2001). Se sustituyó la ruta provisional por la URL oficial bajo `/messages/pont_messages/2001/` en la jornada 6 de la matriz y en la ficha correspondiente de `fuentes.json`. El texto citado y su localizador (n. 5) se cotejaron con el documento oficial. El resto de la propuesta y los estados no cambian.

- Commit de corrección de matriz: `100445041bdbcac5a0588474cb57dd286d64455e`.
- Commit de corrección del registro de fuentes: `beaa668112896a775fae4e2e91d57eb3f9e4312a`.
- URL canónica: https://www.vatican.va/content/john-paul-ii/es/messages/pont_messages/2001/documents/hf_jp-ii_mes_20010326_ordine-carmelo.html
- JSON sin modificar; PR #246 permanece abierto como Draft.


---

# Actualización operativa — 2027-01-01 — Novena 79 Nuestra Señora del Carmen

## Verificación de continuidad en GitHub

- Rama: `audit/lecturas-diarias-matriz-base`.
- Último commit antes de esta sesión: `8ba0df96e049ca33057276c1b9a51aa47240653f` — «docs: registrar aprobación global y punto de continuidad del proyecto».
- Matriz antes de la auditoría: SHA `f92b7ccb9b9e7fa9511a67e50a6144e3cc8f9ecd`.
- Matriz después de documentar la propuesta: SHA `f7054cb7dcc8273cd519e4533620ede584edb1e2`.
- Registro de fuentes antes de esta actualización: SHA `008dc4d5f3cf43a52693a2753d2c65899251cf38`.
- Commit de creación de propuesta: `4121b5dd6020cb8b50cf1c31d43ca25cd6c14c41`.
- Commit de actualización de matriz: `31243251cda303fd99f9bd4659853b6d70e524da`.
- PR #246: abierto como Draft; no se fusionó ni se cambió su estado. No había revisiones ni hilos de revisión registrados en la consulta.

## Avance editorial recalculado desde la matriz

- 1.071 registros, 119 novenas, 29 columnas, 1.071 claves únicas y cero filas malformadas en la matriz previa.
- 78/119 novenas completamente aprobadas = 702/1.071 jornadas = 65,55 %.
- Pendientes: 41 novenas y 369 jornadas.
- Novena 79: 0/9 aprobadas; 9/9 filas documentadas como propuesta en revisión. No sumar al avance aprobado.
- Orden confirmado: 68 santos + 9 beatos + Guadalupe (primera advocación) + Carmen (segunda advocación) = posición 79.
- Las nueve intenciones del JSON actual no están alineadas con los temas diarios. Las intenciones nuevas son propuestas, no datos ya integrados en la aplicación.

## Auditoría integral de Nuestra Señora del Carmen

- Se leyó el JSON vigente y se detectó el desajuste entre la lista independiente de intenciones y los temas de las jornadas.
- Se diseñó la progresión de nueve jornadas y se documentaron nuevas intenciones, reflexiones, preguntas y compromisos.
- Fuentes asignadas: Benedicto XVI (2006), Lucas 2,19, Lucas 1,38, Juan 2,5, Conferencia Episcopal de Colombia (2026), Juan Pablo II (2001, n. 5), Juan Pablo II (1997, n. 3), Juan Pablo II (1992, n. 5) y Regla del Carmen (cap. 2).
- Las paráfrasis bíblicas se cotejaron en *El libro del Pueblo de Dios* (traducción argentina, 1990). Se evitó repetir Hechos 1,14, Gálatas 3,27 y Hebreos 12,1-3; Salmo 121,1-8 queda descartado como cita principal por antecedente de repetición.
- La comparación léxica automática frente a las demás jornadas arrojó una similitud máxima de 0,2195; no se detectó un solapamiento que obligue a descartar la propuesta. La revisión semántica humana sigue pendiente.
- Se creó `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-NUESTRA-SENORA-DEL-CARMEN.md` y se completaron las nueve filas de la matriz. Se añadieron seis fuentes al registro; las tres fuentes bíblicas ya existentes se reutilizan sin duplicar fichas.
- Las nueve jornadas: `verificacion_documental=verificada`, `revision_editorial=propuesta_en_revision`, `estado_derechos=cita_por_evaluar`, `integracion_app=no_integrada`.
- No se modificó ningún archivo JSON. No se fusionó el PR #246. La propuesta queda pendiente de aprobación global del usuario.

## Siguiente paso exacto

Esperar la decisión global del usuario sobre las nueve jornadas de Nuestra Señora del Carmen. No iniciar la novena 80 ni cambiar el JSON hasta recibir aprobación y autorización expresa. La revisión jurídica transversal continúa pendiente antes de cualquier integración o fusión.


---

# Estado operativo vigente — 2027-01-01

## Último cierre confirmado

- **Aprobación global del usuario:** novenas 47 Santa Bernardita Soubirous, 48 Santa Clara de Asís, 49 San Chárbel Makhlouf, 56 Santa Bárbara, 57 San Roque, 58 San Pancracio, 68 San Nicolás de Tolentino, 69 Beata Clara Fey, 70 Beata Chiara Luce Badano y 71 Beato Michael McGivney. Aprobadas las 90 jornadas, nueve por novena.
- En `matriz-lecturas.csv`, las 90 filas tienen `revision_editorial=aprobada_por_usuario`. Las diez propuestas individuales también registran la aprobación.
- Se completaron los **18 campos de edición/traducción** y **46 localizadores directos** que faltaban en el bloque. Cero vacíos en esos dos campos entre las 90 jornadas.
- Revisión semántica de similitudes completada contra la matriz de 1.071 jornadas; se ajustaron solapamientos y el último filtro léxico no dejó pares inter-novena por encima de 0,45. La similitud automática no sustituye revisión editorial.
- Matriz validada: 1.071 registros, 29 columnas, 1.071 claves únicas, cero filas malformadas. No se alteraron los JSON.
- **Avance editorial esperado tras esta aprobación:** 78/119 novenas = 702/1.071 jornadas = 65,55 %. Recalcular siempre desde la matriz real antes de usar este valor.
- **Siguiente novena esperada:** 79, Nuestra Señora del Carmen. Confirmar orden en `data/catalog/maria.json` y estado en la matriz antes de iniciar.
- **GitHub:** repositorio `Pepealdana/Amigos_del_cielo_PWA`; rama `audit/lecturas-diarias-matriz-base`; PR #246 abierto como Draft, sin fusionar. No fusionar.
- Derechos de autor permanecen separados y pendientes de revisión transversal. Integración PWA `no_integrada`; no modificar JSON ni publicar sin autorización.
- Comando para recuperar el proyecto en chats nuevos: `docs/auditoria-lecturas/COMANDO-CONTINUIDAD-NUEVO-CHAT.md`.

## Regla de continuidad

Antes de cada sesión, verificar el último commit y SHA de la matriz en GitHub; leer instrucciones maestras, control de calidad, README, schema y esta bitácora. La matriz real es la fuente de estados por jornada. No confiar en porcentajes antiguos del chat ni saltar novenas pendientes. Al cerrar, actualizar los documentos maestros y este estado.

---

### 2026-12-31 — Nuevo criterio de cierre y recuperación de novenas pendientes

- Acuerdo del usuario: validar, corregir y completar cada novena que tenga trabajo pendiente antes de avanzar a la siguiente. La unidad de aprobación sigue siendo la novena completa de nueve jornadas.
- **Cambio de criterio jurídico:** los derechos de autor no bloquean la aprobación editorial ni el cierre documental de una novena. Se registran por separado y se resolverán en una revisión transversal obligatoria antes de integrar contenido en la PWA o fusionar a `main`. Hasta entonces, el contenido permanece `no_integrada`. Se actualizaron `INSTRUCCIONES-MAESTRAS.md`, `CONTROL-DE-CALIDAD.md` y `schema-matriz.json` para reflejarlo. Commits: `9be5ac038ded73b08db24061827265c3c1b09d13`, `b3545ae1d84f4e3ddd1f9a440ebb2b59cc36b732`, `f9e2cada2a5d22d5d34dc0a837a774ca27b6cc6f`.
- **Conciliación de estados 71–73:** se corrigió el CSV mal formado por una coma sin escapar en el campo `control_repeticion`. La novena 71, Beato Michael McGivney, permanece `propuesta_en_revision` (no aprobada); las novenas 72, Beato Padre Marianito, y 73, Beato Ceferino Namuncurá, sí están correctamente `aprobada_por_usuario`. Las 27 filas 71–73 quedaron normalizadas a 29 columnas; se mantuvo `integracion_app=no_integrada`. Commit de matriz: `f0212c2151e7fda8fb7d54a8fb8728b94d303238`.
- **Recuento vigente de aprobación editorial:** 68/119 novenas completas, 612/1.071 jornadas (57,14 %). Las 68 aprobadas son las posiciones 1–46, 50–55, 59–67 y 72–78. Quedan 51 novenas y 459 jornadas por aprobar. La cifra se calcula desde los nueve estados editoriales de cada novena; no se usa la posición ordinal como avance.
- **Novenas con trabajo editorial pendiente antes de continuar el orden:** 47 Santa Bernardita Soubirous; 48 Santa Clara de Asís; 49 San Chárbel Makhlouf; 56 Santa Bárbara; 57 San Roque; 58 San Pancracio; 68 San Nicolás de Tolentino; 69 Beata Clara Fey; 70 Beata Chiara Luce Badano; 71 Beato Michael McGivney. Todas tienen nueve filas en la matriz; no reiniciar sin motivo lo que ya está documentado. Las novenas 79–119 todavía no tienen auditoría editorial y no se comenzarán hasta cerrar las pendientes anteriores.
- **Novena 47 — Santa Bernardita Soubirous:** se cotejaron los nueve días con `data/santa-bernardita-soubirous.json`; se verificaron siete referencias bíblicas en *El libro del Pueblo de Dios* (1990) y se sustituyeron dos frases institucionales sin localización primaria por dos escritos personales localizables: oración del `Carnet de notes intimes` (reproducción fotográfica de Archives de Saint-Gildard) y carta a Monseñor Laurence (Lourdes, 26-06-1866). Se corrigieron URLs de capítulo bíblico, atribuciones, reflexiones y notas de duplicados. Se añadieron seis fichas al registro de fuentes, que ahora contiene 771 entradas.
- Propuesta integral creada: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SANTA-BERNARDITA-SOUBIROUS.md`. Matriz: 9/9 filas, 29 columnas cada una, `verificacion_documental=verificada`, `revision_editorial=propuesta_en_revision`, `integracion_app=no_integrada`. JSON intacto (SHA `dbb1028d82fadb37683ac92cfa1357ba99304bd7`). La novena 47 está pendiente de aprobación global del usuario.
- La matriz conserva los estados de derechos `cita_por_evaluar` en las fuentes que lo requieren; esto no resta aprobación editorial ni impide cerrar la novena. No se ha integrado contenido en la PWA.
- PR #246: abierto, Draft, sin fusionar; último head verificado `a801282240685d74ad79371967ef8b0fe5086fa8`, mergeable según GitHub al momento de la consulta.
- **Siguiente paso:** esperar la aprobación global de Santa Bernardita (47). Tras aprobarla, continuar con Santa Clara de Asís (48); no saltar a la novena 79.

---

### 2026-12-31 — Inicio del diagnóstico integral de la novena 79

- Confirmado en `data/catalog/maria.json` y `data/virgen-del-carmen.json`: la siguiente novena del orden maestro es 79, Nuestra Señora del Carmen; nueve jornadas en el JSON. No existe todavía propuesta editorial independiente ni contenido de auditoría en las nueve filas de la matriz.
- Diagnóstico preliminar de coherencia del JSON:
  - Día 1: el tema «El Carmelo: buscar a Dios» se relaciona mejor con la experiencia de Elías y la escucha de Dios en el silencio (1 Re 19,9-13) que con el episodio del fuego de 1 Re 18,36-39. Candidato pendiente de cotejo final en la edición bíblica autorizada.
  - Día 2: «María escucha la Palabra» y su intención se refieren a la escucha y el discernimiento; el aprendizaje actual deriva hacia la construcción comunitaria. Revisar para que la reflexión corresponda a María como oyente de la Palabra.
  - Día 3: «María dice sí» y la intención vocacional mantienen coherencia; conservar el énfasis en libertad, discernimiento y disponibilidad, sin convertir la obediencia en pasividad.
  - Día 4: «María conduce a Cristo» y Caná son pertinentes; reforzar el vínculo entre las palabras de María y la obediencia a Jesús, sin presentar a María como centro autónomo.
  - Día 5: «María acompaña los caminos» tiene una intención concreta por conductores, transportadores, viajeros, marineros y pescadores. La enseñanza actual trata del escapulario; reubicarla o reescribirla para insistir en prudencia, cuidado de la vida y confianza sin prometer inmunidad ante accidentes.
  - Día 6: «El escapulario como compromiso» es el lugar adecuado para explicar el escapulario como signo de pertenencia, oración y compromiso cristiano, no como amuleto ni garantía automática. El aprendizaje actual sobre seguridad en los viajes está desalineado.
  - Día 7: «María junto al que sufre» e intención por enfermos, personas en duelo y sufrimiento prolongado requieren una reflexión sobre presencia, escucha y compasión; el aprendizaje actual se desvía hacia la identidad de la devoción popular.
  - Día 8: «María y la comunidad» pide desarrollar la oración compartida de María con los discípulos y la comunión eclesial; la sección histórica actual vuelve al escapulario.
  - Día 9: el cierre debe integrar oración, perseverancia y servicio, con Cristo como destino del camino; evitar repetir el desarrollo del día 1.
- Se detectaron referencias bíblicas del JSON con posibles repeticiones en la matriz: Salmo 121,1-8 (ya utilizado en otra novena), Gálatas 3,27 (varias coincidencias) y Hebreos 12,1-3 (varias coincidencias). Lucas 2,19 también aparece en un registro histórico de sustitución. No reutilizar estas referencias sin una justificación excepcional; priorizar pasajes distintos y cotejados en `El libro del Pueblo de Dios` (1990).
- Fuentes oficiales localizadas para el mapa temático: Ángelus de Juan Pablo II (24-07-1988), Mensaje a la Orden del Carmen (26-03-2001), Directorio sobre la piedad popular y la liturgia (2002, n. 205), catequesis de Juan Pablo II sobre la comunidad apostólica en oración (21-06-1989) y documentación de la Conferencia Episcopal de Colombia sobre la devoción en caminos, ríos y mares. Estas fuentes orientan la investigación, pero no equivalen a permiso de reproducción.
- La propuesta integral aún no está redactada ni aprobada. No se modificó `data/virgen-del-carmen.json` ni se marcaron filas de matriz como verificadas o aprobadas. Próximo paso: completar la investigación comparativa de las nueve jornadas, validar pasajes bíblicos no repetidos en la traducción obligatoria, redactar propuesta integral y documentar las nueve filas antes de presentarla al usuario.

---

### 2026-12-31 — Aprobación de la novena 78 y conciliación del avance global

- El usuario aprobó globalmente la novena 78, Nuestra Señora de Guadalupe. Se registró `revision_editorial=aprobada_por_usuario` en sus nueve jornadas. La propuesta editorial se actualizó para reflejar la aprobación. El JSON `data/virgen-de-guadalupe.json` permanece intacto; la integración PWA no se ha realizado.
- Se cotejó el inventario completo de la matriz con el catálogo: 1.071 registros de jornada, 119 novenas y nueve jornadas por novena. No faltan filas de día en el inventario; el faltante es de trabajo editorial/aprobación.
- Recuento reconciliado de la matriz vigente: 68 novenas completamente aprobadas (612/1.071 jornadas; 57,14 %). Se consideran aprobados los estados `aprobada` y `aprobada_por_usuario`; se normalizaron a `aprobada_por_usuario` los 18 registros de las novenas 72 y 73, que estaban guardados con la variante fechada `aprobada_por_usuario_2026-12-31`. Las propuestas documentales de ambas novenas también se actualizaron para eliminar el estado obsoleto «pendiente de aprobación».
- Novenas con propuestas completas o sustancialmente documentadas, pero todavía pendientes de aprobación: 47 Santa Bernardita Soubirous; 48 Santa Clara de Asís; 49 San Chárbel Makhlouf; 56 Santa Bárbara; 57 San Roque; 58 San Pancracio; 68 San Nicolás de Tolentino; 69 Beata Clara Fey; 70 Beata Chiara Luce Badano; 71 Beato Michael McGivney. Sus nueve filas existen; el estado editorial es `propuesta_en_revision`. No reiniciar estas auditorías: recuperar, validar la integridad de sus propuestas y presentarlas al usuario para aprobación.
- Novenas sin auditoría editorial iniciada en la matriz: 79–119 (41 novenas, 369 jornadas). Las nueve filas de identificación existen, pero los campos editoriales están vacíos. La siguiente en el orden del catálogo es 79, Nuestra Señora del Carmen (`data/virgen-del-carmen.json`).
- Las 68 aprobadas son las posiciones 1–46, 50–55, 59–67 y 72–78. Las 51 pendientes son 47–49, 56–58, 68–71 y 79–119. No hay que interpretar la posición ordinal del catálogo como cantidad de novenas aprobadas.
- Discrepancia de informes: las cifras 52/119 y 59/119 de entradas anteriores son fotografías antiguas y no describen el estado de la matriz vigente. También había una diferencia de nomenclatura en las aprobaciones 72 y 73; se normalizó. Este registro y la matriz actual prevalecen sobre los porcentajes históricos del chat.
- Estados separados: aprobación editorial no significa derechos resueltos ni integración en la PWA. Los derechos siguen pendientes de revisión transversal y las novenas aprobadas 72–78 continúan `no_integrada`, salvo cambios documentados por separado.
- Incidencia técnica detectada en la matriz CSV: al separar los 1.071 inicios de registro, 64 filas no respetan consistentemente las 29 columnas del esquema (comas internas sin escape o campos desplazados). El conteo de 68 aprobadas se contrastó con los estados explícitos al final de cada registro y con las propuestas documentales; no usar un parser CSV simple ni editar esas filas por lote hasta reparar y validar el formato. La incidencia queda pendiente como tarea de calidad de datos y puede explicar parte de los porcentajes discrepantes de informes previos.
- Próximo paso operativo: comenzar el diagnóstico integral de la novena 79 según el método por novena completa de las Instrucciones Maestras. No alterar el JSON hasta completar la auditoría, obtener aprobación y contar con autorización expresa para integrar.

---

### 2026-12-31 — Aprobación de la novena 77 y preparación de la novena 78

- El usuario aprobó globalmente la propuesta editorial de la novena 77, Beato Fulton J. Sheen. La matriz confirma sus nueve jornadas (1–9) con `revision_editorial=aprobada_por_usuario`. La propuesta documental también quedó actualizada para reflejar esa aprobación.
- Se mantienen separados los estados: 9/9 jornadas con verificación documental registrada; derechos `pendiente_revision_global`; integración PWA `no_integrada`. El JSON `data/beato-fulton-j-sheen.json` no se modificó ni se incorporaron lecturas a la aplicación.
- Recuento global recalculado desde la matriz vigente: 1.071 registros de jornada, 119 identificadores de novena y nueve jornadas por novena. Hay 531 jornadas con aprobación editorial, agrupadas en 59 novenas completas: **59/119 (49,58 %)** y **531/1.071 jornadas (49,58 %)**. La posición 77 de Fulton Sheen en el catálogo no significa que haya 77 novenas aprobadas. Este recuento sustituye la cifra antigua de 52/119 que aparecía en la bitácora.
- Siguiente elemento del catálogo: **78, Nuestra Señora de Guadalupe**. La propuesta integral ya existe en `PROPUESTA-EDITORIAL-virgen-de-guadalupe.md`; las nueve filas están completas y con `verificacion_documental` registrada como verificada, pero `revision_editorial=por_revisar`. Derechos `pendiente_revision_global`; integración `no_integrada`.
- Diagnóstico de Guadalupe: se cotejaron los nueve días de `data/virgen-de-guadalupe.json` con la propuesta y la matriz. Se conservan los temas, títulos e intenciones del JSON, incluido el día 5 («Una casita sagrada»); el aprendizaje, la reflexión y la pregunta se ajustan para que correspondan al relato de la casa de oración, sin confundir el santuario con una vivienda doméstica. El JSON permanece intacto.
- La propuesta de Guadalupe utiliza nueve referencias bíblicas distintas de `El libro del Pueblo de Dios` (traducción argentina, 1990), acompañadas de paráfrasis editoriales originales. Se documenta el contexto del `Nican Mopohua` y se distingue la tradición devocional de las afirmaciones históricas discutidas. Los derechos de la traducción bíblica y de las fuentes de contexto siguen pendientes; no se presume autorización de reproducción.
- No se han integrado las lecturas de Guadalupe en el JSON ni se han ejecutado pruebas E2E o revisión visual, porque la propuesta todavía no está aprobada ni integrada.
- Estado GitHub al registrar esta entrada: PR #246 abierto como Draft hacia `main`, rama `audit/lecturas-diarias-matriz-base`. No se fusionó.
- **Próximo paso:** presentar la propuesta integral de la novena 78 para aprobación global. No iniciar la novena 79 hasta recibir aprobación expresa.

---

### 2026-12-31 — Aprobación del bloque 8 y preparación integral del bloque 9 (novenas 56–58)

- El usuario aprobó el bloque 8 (San Luis Gonzaga, Santa Lucía de Siracusa y Santa Cecilia). Se registró `revision_editorial=aprobada` en sus 27 jornadas. Se mantienen derechos `cita_por_evaluar` e integración `no_integrada`; no se declaró cierre legal ni técnico.
- Orden del catálogo maestro confirmado: 56 Santa Bárbara (`data/santa-barbara.json`), 57 San Roque (`data/san-roque.json`) y 58 San Pancracio (`data/san-pancracio.json`). Los tres JSON vigentes se cotejaron íntegramente con sus nueve jornadas y con las filas existentes de matriz.
- Diagnóstico y correcciones factuales:
  - Santa Bárbara: la existencia histórica no está probada con las fuentes disponibles; se corrigió la biografía para distinguir la tradición hagiográfica del culto documentado desde el siglo VII. Se añadieron la investigación de la Universidad Complutense de Madrid y el testimonio del martirologio de la Santa Sede.
  - San Roque: no se conocen escritos personales auténticos. Se añadió una nota que distingue sus escritos inexistentes de las vidas hagiográficas redactadas por otros autores, como la Vita de Francesco Diedo (1479) y los Acta breviora (1483). Se priorizaron el estudio histórico de Pierre Bolle y Paolo Ascagni y el informe patrimonial/archivístico del Ministerio de Cultura francés. Los relatos de la vida de Roque se mantienen como tradición, no como hechos plenamente comprobados.
  - San Pancracio: no se conservan escritos personales conocidos. Se añadió esta precisión y se mantuvo la fuente oficial de la Santa Sede para su memoria martirial, el lugar de sepultura y el desarrollo temprano del culto.
  - Se corrigió la cita de perfil de San Roque a la redacción de Mateo 25,36 en *El libro del Pueblo de Dios* (1990): «Enfermo, y me visitaron». La formulación anterior no correspondía a esa edición.
  - Se corrigió la cita de perfil de San Pancracio a Marcos 8,34 según la edición autorizada: «El que quiera venir detrás de mí, que renuncie a sí mismo, que cargue con su cruz y me siga». Se mantiene identificada como texto evangélico, no como palabras del santo.
  - Se precisó la referencia de perfil de Santa Bárbara: Salmo 27,1, *El libro del Pueblo de Dios* (1990), no cita de la santa.
- Se prepararon 27 propuestas (nueve por novena), todas paráfrasis editoriales originales basadas exclusivamente en *El libro del Pueblo de Dios* (traducción argentina, 1990). Las propuestas se ajustan a tema, título e intención del JSON. Se evitó presentar relatos hagiográficos como escritos de los santos.
- Progresión temática:
  - Santa Bárbara: fe, valentía, prudencia, trabajo, fortaleza, protección, familia, esperanza y entrega.
  - San Roque: caridad, servicio, compasión, peregrinación, enfermedad, esperanza, comunidad, humildad y entrega.
  - San Pancracio: fe, valentía, juventud, trabajo, necesidades, familia, generosidad, esperanza y entrega.
- Las 27 referencias exactas se cotejaron contra las 495 jornadas previas con contenido y entre sí; no se detectaron repeticiones exactas. La revisión semántica global continúa abierta.
- Validación estructural tras releer GitHub: matriz de 1.071 filas; 27/27 jornadas completas en el bloque 9; nueve por novena; 27 referencias únicas; cero referencias exactas duplicadas frente a las 495 jornadas previas; 554 fichas de fuentes, con IDs únicos; todas las 27 URL de matriz tienen ficha en `fuentes.json`.
- Estados del bloque 9: 27/27 `verificacion_documental=verificada`, 27/27 `revision_editorial=propuesta_en_revision`, 27/27 derechos `cita_por_evaluar`, 27/27 `integracion_app=no_integrada`.
- No se integraron lecturas diarias en los JSON de la PWA; los únicos cambios a los JSON fueron las correcciones factuales y de citas de perfil descritas arriba. No se ejecutaron pruebas E2E ni revisión visual porque las nuevas lecturas permanecen en matriz.
- Commits confirmados: matriz y aprobación editorial del bloque 8 `4094673816fa3aea2531948b5b2368ac574f65b8`; inventario de fuentes `05cc332af9017c72ee382909fe465a0ea5232591`; Santa Bárbara `2058d98269260084820e1f3b9e67f0be9656d234`; San Roque `be427f18ad64613b8abc50310ae7ba785723c536`; San Pancracio `772587fbdcff68f567e6355dede75ebb3b3e6c66`.
- Avance editorial aprobado por el usuario: 52/119 novenas (43,70 %), equivalente a 468/1.071 jornadas (43,70 %). Este indicador no implica derechos resueltos ni integración.
- Preparación documental/estructural con contenido en matriz: 522/1.071 jornadas (48,74 %), indicador separado del avance aprobado.
- Próximo paso: presentar el bloque 9 para aprobación del usuario. No iniciar el bloque 10 hasta recibir aprobación expresa. El siguiente trío de catálogo será San Patricio, San Pedro Apóstol y San Pablo Apóstol.

### 2026-12-31 — Correcciones factuales y de traducción en perfiles del bloque 8

- San Luis Gonzaga: se ajustó la fecha de muerte en la biografía ampliada a «durante la noche del 20 al 21 de junio de 1591». La entrada de Treccani describe la muerte en esa noche; varias fuentes jesuitas y eclesiales dan el 21 de junio, mientras que un artículo de Vatican State consigna el 20. Se registra la discrepancia sin ocultarla; el 21 de junio continúa siendo su memoria litúrgica.
- Santa Lucía: la frase de perfil se ajustó a la redacción exacta de 1 Juan 1,5 en *El libro del Pueblo de Dios* (1990): «Dios es luz, y en él no hay tinieblas». Se aclara que es texto bíblico y no frase de la santa.
- Santa Cecilia: el lema de perfil se ajustó a la redacción exacta de Salmo 96,1 en *El libro del Pueblo de Dios* (1990): «Canten al Señor un canto nuevo». Se mantiene explícito que es un lema bíblico y no una cita de Cecilia.
- Estas son correcciones de perfiles y metadatos; no integran las lecturas diarias del bloque 8. Los derechos de reproducción de ambas citas bíblicas continúan pendientes de evaluación.
- JSON actualizados y commits confirmados: San Luis `c9a3c6907e0f717647beb6c56b64cff771d3b8b4`; Santa Lucía `ae74ce3df256699850de3e6e3e5e62068d599bfb`; Santa Cecilia `9eca1fae886cef06a6ac405120f0847f696dadc7`. Inventario de fuentes actualizado a 536 registros, commit `cb439753dc8c31166f849010942579ced62ea1d8`.
- Próximo paso: someter el bloque 8 completo a aprobación del usuario. No iniciar el bloque 9 hasta recibirla.

### 2026-12-31 — Aprobación del bloque 7 y preparación integral del bloque 8 (novenas 53–55)

- El usuario aprobó el bloque 7 (Santa Marta de Betania, Santa Teresa de Calcuta y San Francisco Javier). Se registró `revision_editorial=aprobada` en sus 27 jornadas. No se modificó su estado de derechos (`cita_por_evaluar`) ni se declaró integración: siguen 0/27 integradas.
- Orden del catálogo maestro confirmado para el bloque 8: 53 San Luis Gonzaga (`data/san-luis-gonzaga.json`), 54 Santa Lucía de Siracusa (`data/santa-lucia-de-siracusa.json`) y 55 Santa Cecilia (`data/santa-cecilia.json`). Los tres JSON se leyeron íntegramente y sus temas, títulos e intenciones se cotejaron con las filas de matriz.
- Diagnóstico documental:
  - San Luis Gonzaga dejó escritos personales; se priorizó su última carta a su madre, fechada el 10 de junio de 1591. El fragmento está reproducido por el Dicasterio de las Causas de los Santos, pero no se localizó aquí un facsímil ni una edición crítica identificada. Se utiliza solo mediante paráfrasis original; derechos pendientes.
  - Santa Lucía no dejó escritos personales conocidos en las fuentes consultadas. Se distinguió el culto antiguo y la inscripción de Euskia de los relatos hagiográficos posteriores. Se incorporó como fuente pontificia la carta de Francisco a la Iglesia de Siracusa del 13 de diciembre de 2024.
  - Santa Cecilia no dejó escritos personales conocidos en las fuentes consultadas. Se distinguió el culto antiguo y la memoria litúrgica de la *Passio* legendario-literaria y del desarrollo tardomedieval de su patronazgo musical. Se priorizó la homilía de san Juan Pablo II del 22 de noviembre de 1984 como interpretación eclesial específica.
- Se prepararon 27 propuestas (nueve por novena): 24 paráfrasis bíblicas basadas exclusivamente en *El libro del Pueblo de Dios* (traducción argentina, 1990), y tres paráfrasis de fuentes documentales/pontificias. Todas están identificadas expresamente como paráfrasis, no como citas literales.
- Las 27 referencias se cotejaron con las 468 jornadas previas documentadas y entre sí; no se detectaron duplicados exactos. La revisión semántica global continúa abierta.
- La matriz conserva 1.071 filas de datos. Las 27 filas del bloque 8 contienen tema, título, intención, enfoque, fuente, ubicación, paráfrasis, procedencia, reflexión, pregunta, compromiso y oración. Estado: 27/27 `verificacion_documental=verificada`, 27/27 `revision_editorial=propuesta_en_revision`, 27/27 derechos `cita_por_evaluar`, 27/27 `integracion_app=no_integrada`.
- El inventario de fuentes pasó de 521 a 532 registros; IDs únicos. Se añadieron fichas bíblicas y fuentes de la última carta de Luis, la carta de Francisco sobre Lucía, la homilía de Juan Pablo II sobre Cecilia y referencias históricas complementarias.
- Validación estructural confirmada tras releer GitHub: 1.071 filas; 27/27 propuestas del bloque 8 completas; nueve jornadas por novena; 532 fuentes; cero IDs de fuente duplicados; cero URL vacías en las 27 filas; cero referencias exactas repetidas frente a las 468 jornadas previas.
- No se modificaron los tres JSON de la PWA ni se integraron lecturas diarias. No se ejecutaron pruebas E2E ni revisión visual porque el contenido del bloque 8 sigue en matriz y no en la aplicación.
- Commits confirmados: matriz y aprobación del bloque 7 `27b1d967d22ce16dedbc13729b7642d1e3bd04d2`; inventario de fuentes `eac833096bb8960778620cba161b307684e3c22f`.
- Avance editorial aprobado por el usuario: 49/119 novenas (41,18 %), equivalente a 441/1.071 jornadas (41,18 %). Este indicador no significa que las jornadas tengan derechos despejados o estén integradas.
- Preparación documental/estructural con contenido en matriz: 495/1.071 jornadas (46,22 %), indicador separado del avance aprobado.
- Derechos pendientes en el bloque 8: 27/27. Integración en la PWA: 0/27. No declarar cerrada ninguna de las tres novenas hasta resolver derechos, aprobar el contenido final, integrar y validar.
- Próximo paso: presentar el bloque 8 para aprobación del usuario. No iniciar el bloque 9 hasta recibir aprobación expresa. El siguiente trío de catálogo será 56 Santa Bárbara, 57 San Roque y 58 San Pancracio.

### 2026-12-31 — Ajuste de fuentes propias y coherencia de criterios del bloque 7

- Se corrigió la asignación de fuentes de San Francisco Javier para cumplir la prioridad de escritos auténticos: cinco jornadas (días 2, 3, 4, 5 y 6) utilizan paráfrasis originales de la carta 59 a sus compañeros residentes en Roma, Cochín, 20 de enero de 1548, con secciones y páginas identificadas. Las otras cuatro jornadas conservan pasajes bíblicos de la edición LPD 1990.
- La carta 59 fue cotejada en la copia castellana de 1548 reproducida en la edición anotada de Félix Zubillaga (BAC, 3.ª ed., 1979). Se identificaron las secciones sobre cuidado pastoral, enseñanza catequética, lengua comprensible, encuentro con Anjiró, dificultades y oración durante la tormenta.
- Se corrigió la frase de perfil de Javier: se sustituyó la formulación modernizada atribuida a la carta por un fragmento breve del texto de la copia castellana de 1548. Los derechos de la edición BAC siguen pendientes; no se declara permiso.
- Se retiraron del inventario las cuatro fichas bíblicas que dejaron de usarse en el bloque tras priorizar la carta auténtica, y se añadió una ficha documental de la carta 59.
- Se alineó la descripción del campo `texto_cita` en el esquema y la lista de control para aceptar tanto citas literales como paráfrasis originales claramente identificadas. Esto resuelve una contradicción entre el esquema y el método editorial que ya venía aplicándose.
- La matriz mantiene 1.071 filas y 27 jornadas del bloque 7; las cinco jornadas basadas en carta propia y las restantes paráfrasis bíblicas siguen como propuestas en revisión, con derechos pendientes e integración diaria 0/27.

### 2026-12-31 — Diagnóstico y preparación del bloque editorial 7: novenas 50–52

- Orden confirmado en el catálogo maestro: 50 Santa Marta de Betania, 51 Santa Teresa de Calcuta y 52 San Francisco Javier. Los tres JSON vigentes se cotejaron íntegramente en sus nueve jornadas.
- Se prepararon 27 propuestas en la matriz, respetando tema, título e intención de los JSON. Cada propuesta incluye paráfrasis bíblica original, reflexión, pregunta, compromiso y oración; se usó exclusivamente *El libro del Pueblo de Dios* (traducción argentina, 1990) como referencia bíblica.
- Las 27 referencias bíblicas se cotejaron contra las 441 jornadas que ya tenían contenido en la matriz y no presentan duplicados exactos entre ellas ni con las referencias previas. La revisión semántica de duplicados de todo el corpus sigue abierta y no se declara cerrada.
- Se registraron 23 fichas bíblicas por capítulo con URL directa de Vatican.va y seis fuentes institucionales/documentales: decreto del calendario de Marta, dos páginas del Mother Teresa Center, homilía de canonización de Teresa, edición de las cartas de Javier y audiencia de Francisco de 2023.
- Corrección factual aplicada a Santa Teresa de Calcuta: se retiró la atribución de «No podemos hacer grandes cosas; sólo pequeñas cosas con un gran amor», que el Mother Teresa Center clasifica como una paráfrasis significativamente alterada y no como palabras auténticas. Se sustituyó por «Las obras de amor son obras de paz», traducida editorialmente de una frase publicada por el propio centro como auténtica; la localización impresa exacta y los derechos siguen pendientes. Se amplió el contexto biográfico para reconocer sus períodos documentados de oscuridad interior y evitar idealizar una perseverancia sin lucha.
- San Francisco Javier: se verificó el corpus auténtico y se priorizó la carta 59 a sus compañeros de Roma (Cochín, 20-01-1548) en cinco jornadas: §§1–4 y 17–18. Se documentaron bautismos, visita a enfermos, enseñanza en lengua comprensible, encuentro con Anjiró, dificultades misioneras y oración durante una tormenta. La frase de perfil se corrigió a un fragmento breve del texto conservado en la copia castellana de 1548; la edición BAC de 1979 tiene derechos reservados y el permiso de reproducción sigue pendiente. La audiencia de Francisco de 2023 se conserva como corroboración contextual.
- Santa Marta: se mantuvo su cita bíblica de perfil correctamente atribuida a Marta en Jn 11,21. Se tuvo en cuenta que desde 2021 el calendario romano celebra conjuntamente a Marta, María y Lázaro el 29 de julio.
- Estado del bloque: 27/27 propuestas documentadas; 27/27 en revisión editorial; derechos 27/27 `cita_por_evaluar`; integración de las lecturas en los JSON 0/27. La corrección de atribución del campo de perfil de Teresa es una rectificación factual, no la integración de las lecturas diarias.
- Los tres JSON no recibieron lecturas diarias nuevas. Se actualizó el perfil de Teresa para corregir la atribución y se añadieron fuentes a Teresa y Javier. No se modificó el JSON de Marta.
- Matriz: 1.071 filas de datos conservadas; 27 filas del bloque 7 completadas. Inventario de fuentes: 521 registros.
- Avance editorial aprobado: 46/119 novenas (38,66 %), 414/1.071 jornadas (38,66 %); quedan 73 novenas y 657 jornadas por aprobar. Bloque 7: 0/9 jornadas aprobadas. Preparación documental/estructural con contenido en matriz: 468/1.071 jornadas (43,70 %), indicador separado que no se suma al avance aprobado.
- No se ejecutaron pruebas E2E ni validación visual; las propuestas aún no están integradas. No se ha fusionado el PR #246, que permanece abierto como Draft hacia `main`.
- Commits de este bloque: matriz `0df978318be08edb4253971e28abd5142f6e6e46`; fuentes `49b80768f1f86c41b4b8c3e100648faa029b0ae0`; corrección del JSON de Teresa `9daf8d9e1e1a39dce5ceae5f237b75ff11a1b124`; fuentes del JSON de Javier `0ae70b65bf9cf7f6723bb77321fd201768de7987`.
- Próximo paso: presentar el paquete completo para revisión y aprobación del usuario. No iniciar el bloque 8 hasta recibir aprobación expresa y resolver o dejar claramente identificadas las observaciones de derechos y duplicados.

### 2026-12-31 — Preparación del bloque editorial 6: novenas 47–49

- Se incorporaron a la matriz las 27 jornadas correspondientes a Santa Bernardita Soubirous (47), Santa Clara de Asís (48) y San Chárbel Makhlouf (49), respetando los temas, títulos e intenciones de los JSON vigentes.
- Las 27 jornadas contienen una propuesta de lectura/paráfrasis, reflexión original y pregunta para meditar. Se seleccionaron 27 referencias bíblicas distintas, ninguna repetida literalmente en las 414 jornadas documentadas antes de este bloque.
- Bernardita: se consultó la página institucional de la Congregación de las Hermanas de la Caridad de Nevers. Se registraron dos frases atribuidas a la santa, pero la página no indica manuscrito, folio ni carta de procedencia; ambas quedan como atribuciones secundarias pendientes de cotejo archivístico. Se registró la existencia del carnet de notas íntimas (1873–1874), notas y correspondencia.
- Clara: se priorizaron sus escritos auténticos —cartas a Inés de Praga, Testamento y Bendición—. Se añadieron referencias precisas a CtaCl 1, 19–20; CtaCl 3, 18–19; CtaCl 4, 15–23; TestCl 59–64 y BenCl 14–16. El mensaje de Juan Pablo II de 2003 corrobora las citas de las cartas primera y tercera. La traducción española digital y sus derechos siguen pendientes de identificación/evaluación.
- Chárbel: se utilizaron la biografía institucional de la Orden Libanesa Maronita y los documentos de canonización de Pablo VI. La carta decretal *Quamvis Libanus* indica que no dejó escritos ni cartas; por tanto, no se le atribuyeron frases inventadas ni citas populares sin fuente.
- Se añadieron 27 fichas bíblicas de referencia y seis fichas institucionales/eclesiales al inventario de fuentes. Total del inventario: 495 registros.
- Estado de las 27 jornadas: propuesta editorial 27/27 en revisión; cotejo final de capítulos y paráfrasis bíblicas pendiente; derechos 27/27 `cita_por_evaluar`; integración en la aplicación 0/27. No se modificaron los JSON de la PWA.
- El bloque 6 no se suma al avance de novenas aprobadas/documentadas hasta completar cotejo, revisión editorial y aprobación. El avance previamente cerrado permanece en 46/119 novenas (414/1.071 jornadas).
- La matriz conserva 1.071 filas de jornadas: 414 jornadas previamente documentadas y 27 nuevas propuestas incorporadas en las filas 47–49, sin duplicar registros. Las referencias seleccionadas para el bloque no repiten las referencias de las 414 jornadas previas.
- Próximo paso: cotejar cada uno de los 27 pasajes en el capítulo exacto de *El libro del Pueblo de Dios* (1990), verificar la paráfrasis y sus enlaces directos; cerrar la procedencia primaria de las frases de Bernardita; identificar la edición crítica y los derechos de la traducción de los escritos de Clara; después, someter las propuestas a aprobación. No integrar en los JSON hasta completar esas etapas.

### 2026-12-31 — Bloque editorial 5: novenas 44–46

- Se completó el quinto bloque en orden de catálogo: San Juan Pablo II, San Maximiliano María Kolbe y Santa Mónica.
- Se documentaron 27 jornadas con paráfrasis bíblicas originales basadas en El libro del Pueblo de Dios (traducción argentina, 1990), reflexión, pregunta para meditar, intención, compromiso y oración.
- Juan Pablo II: se priorizaron documentos auténticos de su pontificado, resumidos sin transcripción literal. Kolbe: se usaron cartas auténticas del archivo de Niepokalanów, documentos pontificios y fuentes históricas; no se atribuyeron frases dudosas como autógrafas. Mónica: se distinguió el relato de san Agustín en las Confesiones de palabras propias de Mónica; no se prometen conversiones ni se culpabiliza a las familias.
- Las 27 referencias bíblicas se cotejaron en capítulos específicos de Vatican.va y no presentan duplicados exactos en la matriz.
- Aprobación editorial: 27/27 por autorización general. Verificación documental: 27/27. Derechos: 27/27 `cita_por_evaluar`. Integración: 0/27. Los tres JSON permanecen sin modificaciones.
- Se añadieron las fuentes bíblicas y primarias/pontificias del bloque al inventario.
- Avance acumulado: 46/119 novenas aprobadas y documentadas (414/1.071 jornadas). Quedan 73 novenas por completar.
- Inventario de fuentes: 462 registros.
- Siguiente bloque en orden de catálogo: Santa Bernardita Soubirous, Santa Clara de Asís y San Chárbel Makhlouf.
- PR #246 permanece abierto, Draft y sin fusionar. La rama de auditoría continúa por delante de main; el conteo exacto se verifica directamente en GitHub.

### 2026-12-31 — Bloque editorial 4: novenas 41–43

- Se completó el cuarto bloque en orden de catálogo: San Alberto Hurtado, San José Gabriel del Rosario Brochero y Santa Carmen Rendiles Martínez.
- Se documentaron 27 jornadas con lecturas bíblicas en paráfrasis editoriales originales basadas en El libro del Pueblo de Dios (traducción argentina, 1990), reflexión, pregunta para meditar, intención, compromiso y oración.
- Alberto Hurtado: se priorizaron la biografía oficial y las homilías de beatificación y canonización; no se atribuyen frases de sus libros sin edición, localización y condiciones de reproducción verificadas.
- Brochero: se utilizaron el librito oficial de canonización, la homilía de canonización y las meditaciones pontificias sobre su ministerio; las expresiones reproducidas por el Papa se reconocen como testimonios secundarios, no como fuente autógrafa.
- Carmen Rendiles: se utilizaron el librito oficial de canonización de 2025, la homilía de León XIV y el mensaje de beatificación. Se evitó idealizar la discapacidad o el sufrimiento y se distinguió la fortaleza de la negación del dolor.
- Aprobación editorial: 27/27 por autorización general. Verificación documental: 27/27. Derechos: 27/27 `cita_por_evaluar`. Integración: 0/27. Los tres JSON permanecen sin modificaciones.
- Se registraron 12 fuentes biográficas y pontificias nuevas. Las 27 referencias bíblicas se compararon con la matriz y no presentan duplicados exactos.
- Avance acumulado: 43/119 novenas aprobadas y documentadas (387/1.071 jornadas). Quedan 76 novenas por completar.
- Inventario de fuentes: 462 registros.
- Siguiente bloque en orden de catálogo, tras Santa Carmen Rendiles Martínez: San Juan Pablo II, San Maximiliano María Kolbe y Santa Mónica.
- PR #246 permanece abierto, Draft y sin fusionar.

### 2026-12-31 — Migración bíblica de 37 jornadas

- Migradas las 37 jornadas identificadas con citas de Torres Amat / Emendatio: San Pier Giorgio Frassati (9), Santa Rita de Casia (9), San Pedro de San José de Betancur (9), San Óscar Arnulfo Romero (1) y Santa Mariana de Jesús (9).
- Las formulaciones literales de Torres Amat se sustituyeron en la matriz por paráfrasis editoriales originales basadas en El libro del Pueblo de Dios (traducción argentina, 1990), consultada en Vatican.va. No se copian literalmente los pasajes de esa traducción.
- Se ajustó la numeración de los Salmos a la edición de referencia: Frassati, Sal 18,3 (Vulgata 17,3); Rita, Sal 34,15 (Vulgata 33,15) y Sal 55,23 (Vulgata 54,23). Santa Mariana: Eclo 3,20 pasa a Eclo 3,18 según la numeración de la edición.
- Se corrigieron atribuciones: Jn 15,4 en Santa Mariana corresponde a Jesús en el Evangelio según san Juan, no a Pablo; Heb 10,23 se atribuye al autor de Hebreos, sin adjudicarlo a Pablo.
- Aprobación editorial previa conservada: 37/37. Verificación documental: 37/37. Derechos: 37/37 `cita_por_evaluar`. Integración: 0/37. No se modificó ningún JSON.
- Se actualizaron las cinco propuestas y los cinco análisis integrales. La auditoría final confirmó 37/37 filas con edición *El libro del Pueblo de Dios* (1990), paráfrasis original, tipo de fuente bíblica, referencia y enlace específico de capítulo; se corrigieron ocho enlaces que apuntaban solo al índice y se normalizaron metadatos heredados de Torres Amat.
- La matriz conserva la aprobación editorial previa 37/37, la verificación 37/37, derechos 37/37 `cita_por_evaluar` e integración 0/37 `no_integrada`. No se modificó ningún JSON.
- Tras esta migración, las 43 novenas aprobadas y documentadas quedan alineadas con la traducción bíblica de referencia. Quedan 76 novenas por completar de las 119 estándar.
- Inventario de fuentes: 462 registros.

### 2026-12-31 — Bloque editorial 3: novenas 38–40

- Se completó el tercer bloque en orden de catálogo: Santo Toribio de Mogrovejo, San Juan Macías y Santa Teresa de Jesús de Los Andes.
- Se prepararon y documentaron 27 jornadas con lecturas, reflexiones, preguntas, intenciones, compromisos y oraciones.
- Se aplicó la nueva política bíblica: El libro del Pueblo de Dios (traducción argentina, 1990). Las lecturas bíblicas de este bloque son paráfrasis editoriales originales basadas en referencias cotejadas en Vatican.va; no se copiaron literalmente los pasajes por la situación de derechos.
- Toribio: se usó la carta de León XIV de 2026 como contexto pastoral, sin atribuirla al santo. Juan Macías: se priorizó la homilía de canonización de Pablo VI y fuentes dominicanas; no se inventan escritos del santo. Teresa de Los Andes: se incorporaron las cartas auténticas 94 y 114, distinguiendo la frase «Solo Dios basta» como expresión que ella retoma de santa Teresa de Ávila.
- Aprobación editorial: 27/27 por autorización general. Verificación documental: 27/27. Derechos: 27/27 `cita_por_evaluar`. Integración: 0/27. Los tres JSON permanecen sin modificaciones.
- Se añadieron al inventario las fuentes bíblicas y primarias del bloque.
- Conteo de propuestas aprobadas y documentadas: 40/119 novenas (360/1.071 jornadas). Sin embargo, cinco novenas anteriores (37 jornadas) siguen con migración bíblica desde Torres Amat pendiente; por ello, el total plenamente alineado con la nueva política es 35/119 novenas, con 84 pendientes o reabiertas por migración. No mezclar este conteo con la sustitución transversal independiente de 63 novenas.
- Inventario de fuentes: 380 registros.
- Siguiente bloque en orden de catálogo: San Alberto Hurtado, San José Gabriel del Rosario Brochero y Santa Carmen Rendiles Martínez.
- PR #246 permanece abierto, Draft y sin fusionar.

### 2026-12-31 — Cambio de traducción bíblica de referencia

- Por decisión editorial del usuario, la traducción bíblica de referencia pasa a ser **El libro del Pueblo de Dios (traducción argentina, 1990)**, de Levoratti y Trusso, consultada en Vatican.va. Se prioriza su lenguaje contemporáneo y su canon católico completo.
- Torres Amat 1883–1884 deja de utilizarse para nuevas citas. Se conserva solo como fuente histórica auxiliar.
- Se creó `docs/auditoria-lecturas/POLITICA-FUENTES-BIBLICAS.md` y se registró la traducción en `fuentes.json`.
- Advertencia de derechos: Vatican.va identifica copyright de Libreria Editrice Vaticana; la edición impresa identifica derechos del texto bíblico de Fundación Palabra de Vida y Editorial Verbo Divino, y prohíbe la reproducción sin autorización expresa. No se presume licencia por acceso público. Las citas literales permanecen `cita_por_evaluar`.
- Se identificaron 37 citas Torres Amat / Emendatio pendientes de migración textual en cinco novenas: San Pier Giorgio Frassati (9), Santa Rita de Casia (9), San Pedro de San José de Betancur (9), San Óscar Arnulfo Romero (1) y Santa Mariana de Jesús (9). La sustitución se hará mediante cotejo individual, no automático.
- El bloque siguiente (38–40) deberá utilizar El libro del Pueblo de Dios desde su preparación. No se modifica ningún JSON ni se integra contenido en la PWA.

### 2026-12-31 — Bloque editorial 2: novenas 35–37

- Se completó el segundo bloque de tres novenas en orden de catálogo: San Pedro de San José de Betancur, San Óscar Arnulfo Romero y Santa Mariana de Jesús.
- Se prepararon y documentaron 27 jornadas con lecturas, reflexiones, preguntas, intenciones, compromisos y oraciones.
- San Pedro: no se inventan citas atribuidas a sus escritos; se usan lecturas bíblicas y la homilía de canonización. Romero: se priorizan transcripciones de homilías auténticas del archivo especializado, contextualizadas históricamente y sin apropiación partidista. Mariana: se usan fuentes pontificias y Biblia; no se recomiendan prácticas ascéticas extremas ni se presenta como religiosa de clausura.
- Se cotejaron las citas bíblicas en Torres Amat 1883–1884, transcripción Emendatio CC0-1.0. Se corrigieron transcripciones y referencias durante la validación; la comparación final no detecta duplicados exactos de referencias en este bloque frente a la matriz vigente.
- Aprobación editorial: 27/27 por autorización general para bloques de tres. Verificación documental: 27/27. Derechos: 27/27 `cita_por_evaluar`. Integración: 0/27. Los tres JSON permanecen sin modificaciones.
- Se añadieron fuentes primarias y oficiales al inventario. Las homilías de Romero y los documentos pontificios permanecen con derechos de reproducción por evaluar; el acceso público no implica permiso.
- Conteo global recalculado: 37/119 novenas completas; 333/1.071 jornadas aprobadas y verificadas. Inventario de fuentes: 358 registros.
- Siguiente bloque en orden de catálogo: Santo Toribio de Mogrovejo, San Juan Macías y Santa Teresa de Jesús de los Andes.
- PR #246 permanece abierto, Draft y sin fusionar.

### 2026-12-31 — Bloque editorial 1: novenas 32–34

- Se completó el primer bloque de tres novenas en orden de catálogo: Santos Cosme y Damián, San Juan Diego y San José Sánchez del Río.
- Se prepararon 27 jornadas, con lecturas, reflexiones, preguntas, intenciones, compromisos y oraciones. Se cotejaron las citas y se documentaron las fuentes.
- Se respetaron las particularidades: no se atribuyen escritos autógrafos a Cosme y Damián ni a Juan Diego; en José Sánchez del Río se utiliza un fragmento breve de una carta transmitida por el libreto oficial, sin glorificar el martirio ni la violencia.
- Aprobación editorial: 27/27 bajo autorización general del usuario. Verificación documental: 27/27. Derechos: 27/27 `cita_por_evaluar`. Integración: 0/27. Los tres JSON permanecen sin modificaciones.
- Se añadieron fuentes bíblicas católicas y documentos oficiales al inventario. La disponibilidad pública no equivale a licencia de reproducción.
- Conteo global recalculado: 34/119 novenas completas; 85/119 pendientes. Jornadas aprobadas 306/1.071; verificadas 306/1.071. Inventario de fuentes: 345 registros.
- Siguiente bloque en orden de catálogo: San Pedro de San José de Betancur, San Óscar Arnulfo Romero y Santa Mariana de Jesús.
- PR #246 permanece abierto, Draft y sin fusionar. La rama de auditoría permanece sin divergencia respecto de `main` en la dirección base.

### 2026-12-31 — Bloque editorial 1: novenas 32–34

- Se completó el primer bloque de tres novenas en orden de catálogo: Santos Cosme y Damián, San Juan Diego y San José Sánchez del Río.
- Se prepararon 27 jornadas, con sus lecturas, reflexiones, preguntas, intenciones, compromisos y oraciones; se cotejaron las citas y se documentaron las fuentes.
- Se respetaron las particularidades: no se atribuyen escritos autógrafos a Cosme y Damián ni a Juan Diego; en José Sánchez del Río se utiliza un fragmento breve de una carta transmitida por el libreto oficial, sin glorificar el martirio ni la violencia.
- Aprobación editorial: 27/27 bajo autorización general del usuario. Verificación documental: 27/27. Derechos: 27/27 `cita_por_evaluar`. Integración: 0/27. Los tres JSON permanecen sin modificaciones.
- Se añadieron fuentes bíblicas católicas y documentos oficiales al inventario. No se resolvieron permisos de reproducción; la disponibilidad pública no equivale a licencia.
- PR #246 permanece abierto, Draft y sin fusionar.

### 2026-12-31 — Cierre documental de San Cayetano

- Se cerró la verificación pendiente de la jornada 5. La carta oficial de Juan Pablo II en español reproduce la traducción «Las almas se purifican no por el fervor del afecto, sino por el fervor del efecto» y enlaza la nota [1] a la fuente original. El Dicasterio de las Causas de los Santos reproduce el italiano y cita *Lettere di S. Gaetano da Thiene*, ed. Francesco Andreu, Città del Vaticano, 1954, p. 31.
- La atribución, formulación y localización bibliográfica quedan verificadas por dos fuentes oficiales de la Santa Sede. No se afirma haber inspeccionado el facsímil impreso.
- San Cayetano: verificación documental 9/9; aprobación editorial 9/9; derechos 9/9 `cita_por_evaluar`; integración 0/9 `no_integrada`. JSON sin cambios.
- Conteo global: 279/1.071 jornadas aprobadas y 279/1.071 verificadas; 31/119 novenas completas tanto editorial como documentalmente. Pendientes: 88 novenas.

### 2026-12-31 — Santo Tomás de Aquino completado

- Santo Tomás de Aquino (n.º 31): 9/9 jornadas completadas. Se priorizaron dos fragmentos auténticos de la `Summa Theologiae` en latín, con traducciones propias (13 palabras en total), y siete citas bíblicas de LPD 1990. Se retiraron las traducciones modernas de BAC del borrador.
- Se verificó el texto exacto de `gratia non tollat naturam, sed perficiat`, evitando la forma popularizada que no reproduce literalmente la construcción latina. Se excluyó la «oración antes del estudio» por atribución insuficientemente acreditada.
- Derechos 9/9 `cita_por_evaluar`; integración 0/9. JSON sin cambios. Se añadieron 11 fuentes al inventario.
- Conteos recalculados: aprobación editorial 279/1.071 (26,05%; 31/119 novenas); verificación documental 279/1.071 (26,05%); jornadas con propuesta/documentación 279/1.071 (26,05%); derechos pendientes 279; integración pendiente 279.
- Inventario de fuentes: 319 registros.
- Siguiente novena del catálogo: **Santos Cosme y Damián** (n.º 32), `data/santos-cosme-y-damian.json`. No se conocen escritos auténticos de ellos; se distinguirá el culto antiguo y la tradición hagiográfica de los datos biográficos históricamente verificables.
- PR #246 permanece abierto, Draft y sin fusionar. Rama `audit/lecturas-diarias-matriz-base` con 297 commits ahead y 0 behind de `main`.

### 2026-12-31 — Santa Margarita María de Alacoque completada

- Santa Margarita María de Alacoque (n.º 30): 9/9 jornadas completadas. Se priorizaron dos fragmentos de sus escritos franceses en la edición de 1915, traducidos directamente por nosotros (13 palabras en total), y siete citas bíblicas de LPD 1990. Se sustituyeron las citas Reina-Valera 1909 de la propuesta histórica.
- Se documentó el fundamento doctrinal de la devoción al Sagrado Corazón mediante `Haurietis Aquas` (Pío XII, 1956) y `Miserentissimus Redemptor` (Pío XI, 1928). La reparación se presenta como respuesta de amor, conversión y servicio, no como autocastigo ni sustituto del sacrificio de Cristo.
- Las experiencias místicas se distinguen de la Revelación pública; no se presentan las «doce promesas» como dogma o garantía automática. Se evitan lecturas de obediencia ciega y autoanulación.
- Derechos 9/9 `cita_por_evaluar`; integración 0/9. JSON sin cambios. Se añadieron 12 fuentes al inventario.
- Conteos recalculados: aprobación editorial 270/1.071 (25,21%; 30/119 novenas); verificación documental 269/1.071 (25,12%); jornadas con propuesta/documentación 270/1.071 (25,21%); derechos pendientes 270; integración pendiente 270.
- Inventario de fuentes: 308 registros.
- Siguiente novena del catálogo: **Santo Tomás de Aquino** (n.º 31), `data/santo-tomas-de-aquino.json`. Se priorizarán textos originales latinos y traducciones propias breves; revisar atribuciones y no utilizar la oración popular de estudio sin verificar su autoría.
- PR #246 permanece abierto, Draft y sin fusionar. Rama `audit/lecturas-diarias-matriz-base` con 292 commits ahead y 0 behind de `main`.

### 2026-12-31 — Santa Laura Montoya completada

- Santa Laura Montoya (n.º 29): 9/9 jornadas completadas y registradas. Se priorizaron dos fragmentos breves de su Autobiografía (edición Nancy López Peña, Pontificia Universidad Javeriana, 2017; 11 palabras en total) y siete citas bíblicas de LPD 1990. Se reemplazaron las citas Reina-Valera del borrador histórico.
- Se documentó la necesidad de evitar lenguaje paternalista o colonial sobre los pueblos indígenas: misión descrita desde dignidad, libertad, escucha, respeto cultural y servicio. Se evita idealizar la soledad infantil, la enfermedad o la discapacidad.
- Derechos: 9/9 `cita_por_evaluar`; integración 0/9. JSON sin cambios. Se añadieron 10 fuentes al inventario.
- Conteos recalculados: aprobación editorial 261/1.071 (24,37%; 29/119 novenas); verificación documental 260/1.071 (24,27%); jornadas con propuesta/documentación 261/1.071 (24,37%); derechos pendientes 261; integración pendiente 261.
- Inventario de fuentes: 296 registros.
- Siguiente novena del catálogo: **Santa Margarita María de Alacoque** (n.º 30), `data/santa-margarita-maria-alacoque.json`. Revisar con especial cuidado la distinción entre escritos auténticos, revelaciones privadas y desarrollos posteriores de la devoción al Sagrado Corazón.
- PR #246 permanece abierto, Draft y sin fusionar. Rama `audit/lecturas-diarias-matriz-base` con 287 commits ahead y 0 behind de `main`.

### 2026-12-31 — Santa Gemma Galgani completada

- Santa Gemma Galgani (n.º 28): 9/9 jornadas completadas y registradas. Se priorizaron la Autobiografía (propósitos de 1896 y de la Primera Comunión) y el Diario (19-07-1900), con traducciones de trabajo propias desde el italiano. Los fragmentos directos suman 18 palabras de la Autobiografía y tres del Diario.
- Las siete citas bíblicas de la propuesta histórica Reina-Valera se revisaron: se conservaron cinco ejes pertinentes y se sustituyeron las referencias repetidas; las citas finales son LPD 1990: Rom 8,28; Jn 15,4-5; St 1,5; Sal 25,4; 1 Jn 4,7-8. No se conservó la traducción Reina-Valera.
- Se documentó que los estigmas y experiencias místicas son testimonios recogidos en sus escritos, no requisitos de santidad ni nueva Revelación pública. No se idealiza el sufrimiento ni se presenta a Gemma como religiosa de clausura; no fue admitida en una comunidad y vivió como laica acogida por la familia Giannini.
- Derechos 9/9 `cita_por_evaluar`; integración 0/9. JSON sin cambios. Se añadieron nueve fuentes al inventario.
- Conteos recalculados: aprobación editorial 252/1.071 (23,53%; 28/119 novenas); verificación documental 251/1.071 (23,44%); jornadas con propuesta/documentación 252/1.071 (23,53%); derechos pendientes 252; integración pendiente 252.
- Inventario de fuentes: 285 registros.
- Siguiente novena del catálogo: **Santa Laura Montoya** (n.º 29), `data/santa-laura-montoya.json`.
- PR #246 permanece abierto, Draft y sin fusionar. Rama `audit/lecturas-diarias-matriz-base` con 282 commits ahead y 0 behind de `main`.

### 2026-12-31 — Santa Filomena completada con excepción crítica de catalogación

- Santa Filomena (n.º 27): 9/9 jornadas completadas y registradas con autorización editorial general. Las nueve citas Reina-Valera 1909 se sustituyeron por LPD 1990; no se conservó ninguna cita antigua ni se cambió solamente la etiqueta de traducción. Se añadieron 13 fuentes al inventario.
- Criterio histórico: el hallazgo de 1802 está documentado, pero la identificación de los restos con una mártir llamada Filomena y la biografía posterior no están demostradas. La instrucción de 1961 publicada en AAS 53, p. 174, retiró su fiesta de todos los calendarios. Se distingue esa decisión litúrgica de la persistencia de devoción popular; no se afirma que el decreto prohibiera toda devoción privada.
- Excepción crítica: el JSON conserva la categoría `Santos`. La propuesta no valida la identidad histórica, el martirio ni una canonización. Antes de integrar se recomienda decidir si se mantiene bajo Santos con advertencia visible o se reclasifica como «devoción histórica». JSON sin cambios.
- Derechos: 9/9 `cita_por_evaluar`; integración 0/9. La aprobación editorial general no resuelve la cuestión de clasificación ni los derechos de LPD 1990.
- Conteos recalculados: aprobación editorial 243/1.071 (22,69%; 27/119 novenas); verificación documental 242/1.071 (22,60%); jornadas con propuesta/documentación 243/1.071 (22,69%); derechos pendientes 243; integración pendiente 243.
- Inventario de fuentes: 276 registros.
- Siguiente novena del catálogo: **Santa Gema Galgani** (n.º 28), `data/santa-gemma-galgani.json`.
- PR #246 permanece abierto, Draft y sin fusionar. Rama `audit/lecturas-diarias-matriz-base` con 277 commits ahead y 0 behind de `main`.

### 2026-12-31 — Santa Faustina Kowalska completada

- Santa Faustina Kowalska (n.º 26): 9/9 jornadas completadas y registradas. Se priorizaron fragmentos breves del Diario 1242, 1107, 1588 y 1693, con atribución diferenciada entre palabras de Faustina y palabras que ella atribuye a Jesús en experiencias privadas. Se reemplazaron las cinco citas bíblicas de la propuesta histórica por LPD 1990: Mt 11,28; Hch 3,19; 1 Pe 5,7; Mt 9,13; Rom 8,38-39. No se copió la novena a la Divina Misericordia, que sigue excluida.
- Derechos: 9/9 `cita_por_evaluar`; integración 0/9. Se registró la aprobación editorial por autorización general. JSON sin cambios.
- Riesgo doctrinal documentado: las experiencias del Diario son revelaciones privadas, no una nueva Revelación pública ni obligación de fe equivalente a la Escritura. No se idealiza la enfermedad ni se rechaza la atención médica.
- Conteos recalculados: aprobación editorial 234/1.071 (21,85%; 26/119 novenas); verificación documental 233/1.071 (21,75%); jornadas con propuesta/documentación 234/1.071 (21,85%); derechos pendientes 234; integración pendiente 234.
- Inventario de fuentes: 263 registros.
- Siguiente novena en el catálogo: **Santa Filomena** (n.º 27), `data/santa-filomena.json`. Antes de aceptar relatos hagiográficos se verificará el estatus histórico del culto y se separarán hechos documentados, tradición devocional y revelaciones privadas.
- PR #246 permanece abierto, Draft y sin fusionar. Rama `audit/lecturas-diarias-matriz-base` con 272 commits ahead y 0 behind de `main`.

### 2026-12-31 — Santa Catalina de Siena y Santa Eduviges completadas

- Santa Catalina de Siena (n.º 24): 9/9 jornadas completadas con cotejo directo de la edición castellana de 1797 del `Diálogo`. Se corrigieron localizaciones y, sobre todo, la atribución de voces: se distingue la narración de Catalina, su oración y las intervenciones del Padre Eterno como personaje dialogal. Se registraron nueve jornadas aprobadas por autorización general; derechos 9/9 `cita_por_evaluar`; integración 0/9. Se añadieron cuatro fuentes al inventario. JSON sin cambios.
- Santa Eduviges de Silesia (n.º 25): 9/9 jornadas completadas. Se reemplazaron las nueve citas Reina-Valera 1909 del borrador histórico por pasajes católicos de `El libro del Pueblo de Dios (1990)`, cotejados en el archivo de la Santa Sede. No se atribuyen citas bíblicas a Eduviges, pues no se conocen escritos propios. Derechos 9/9 `cita_por_evaluar`; integración 0/9. Se añadieron once fuentes al inventario. JSON sin cambios.
- En Eduviges se revisó el contexto biográfico: seis hijos, pérdidas familiares, atención a pobres, refugios y hospicios, viudez y entrada a Trzebnica; la muerte de Enrique el Pío en Legnica (1241), la muerte de Eduviges (1243) y la canonización (1267) se cotejaron con fuentes vaticanas. El duelo no se presenta como requisito de santidad ni como algo que deba ocultarse.
- Conteos recalculados desde la matriz: aprobación editorial 225/1.071 (21,01%; 25/119 novenas); verificación documental 224/1.071 (20,91%); jornadas con propuesta/documentación 225/1.071 (21,01%); derechos pendientes 225; integración pendiente 225.
- El inventario de fuentes contiene 256 registros.
- Siguiente novena del catálogo de santos: **Santa Faustina Kowalska** (n.º 26), `data/santa-faustina-kowalska.json`. Esta novena de la santa es distinta de la novena a la Divina Misericordia, que permanece excluida del alcance estándar.
- PR #246 sigue abierto, Draft y sin fusionar. Rama `audit/lecturas-diarias-matriz-base` con 267 commits ahead y 0 behind de `main`.

### 2026-12-31 — Santa Teresita de Lisieux completada y siguiente novena identificada

- Se completaron las nueve jornadas de Santa Teresita de Lisieux (n.º 23) en la matriz. Se priorizaron Ms A, Ms B, Ms C, PN 17 y las cartas LT 197, LT 221 y LT 244. Se añadieron nueve fuentes al registro, que ahora contiene 241 entradas.
- Se crearon `PROPUESTA-EDITORIAL-SANTA-TERESITA-DE-LISIEUX.md` y `ANALISIS-INTEGRAL-SANTA-TERESITA-DE-LISIEUX.md`. Se ajustaron las traducciones para conservar con mayor precisión el sentido del original francés: Ms B 3v («el amor contenía todas las vocaciones») y LT 221 («quisiera salvarlas incluso después de mi muerte»).
- Santa Teresita: 9/9 `verificacion_documental = verificada`; 9/9 `revision_editorial = aprobada_por_usuario` por autorización general; derechos 9/9 `cita_por_evaluar`; integración 0/9 `no_integrada`. El JSON `data/santa-teresita-de-lisieux.json` permanece sin cambios. La verificación documental registra fuentes y localizaciones corroboradas; el cotejo crítico directo de algunos facsímiles y la revisión final de traducciones siguen pendientes y están señalados en los documentos.
- Derechos: las obras originales de Teresa son históricas, pero no se presume libertad de reutilización de transcripciones digitales, fotografías, ediciones críticas ni traducciones institucionales. La cita de Primera Comunión requiere permiso o sustitución por paráfrasis antes de publicar. No integrar hasta resolver derechos.
- Control literal preliminar: sin duplicados exactos en las nueve jornadas. Revisión semántica transversal pendiente.
- Conteos recalculados: aprobación editorial 207/1.071 (19,33%; 23/119 novenas); verificación documental 206/1.071 (19,24%); jornadas con propuesta/documentación 207/1.071 (19,33%); derechos pendientes 207; integración pendiente 207.
- Siguiente novena en el catálogo de santos: **Santa Catalina de Siena**, `data/santa-catalina-de-siena.json` (n.º 24). Iniciar recuperación de propuesta previa y cotejo del JSON vigente.
- PR #246 permanece abierto, Draft y sin fusionar. Rama `audit/lecturas-diarias-matriz-base`.

### 2026-12-31 — aprobación de Santa Teresa y cambio de flujo de trabajo

- El usuario aprobó las nueve jornadas de Santa Teresa de Ávila y otorgó autorización general para que las propuestas restantes que superen los controles editoriales se registren sin solicitar aprobación individual por novena. Se mantiene el derecho del usuario a revisar el informe consolidado final.
- Santa Teresa: 9/9 `revision_editorial = aprobada_por_usuario`; derechos 9/9 `cita_por_evaluar`; integración 0/9 `no_integrada`. No se modificó el JSON.
- Nuevo flujo: completar internamente cada paquete de nueve jornadas, documentar matriz, propuesta, análisis y fuentes; no interrumpir con aprobaciones individuales. Las citas no verificadas, los conflictos doctrinales y las dudas de derechos deben permanecer explícitamente pendientes y no presentarse como resueltos.
- El usuario pidió completar las 119 novenas ordinarias y recibir un informe final consolidado. El alcance sigue excluyendo Navidad/Aguinaldos y Divina Misericordia. No se autoriza modificar JSON, integrar contenido en la PWA ni fusionar PR #246.
- Siguiente novena en el catálogo: Santa Teresita de Lisieux (n.º 23). Se recuperó la propuesta histórica, pero el primer cotejo detectó problemas que exigen revisión: día 4 ofrece una síntesis editorial como si fuera cita candidata; día 7 usa una descripción de Juan Pablo II como fragmento; el día 3 cita Marcos desde Torres Amat, incompatible con la regla vigente de usar exclusivamente El libro del Pueblo de Dios (1990). La matriz aún está vacía para sus nueve días; no marcar aprobada hasta rehacer y verificar la propuesta.
- Conteos recalculados desde la matriz: aprobación editorial 198/1.071 (18.49%; 22/119 novenas con al menos una aprobación); verificación documental 197/1.071 (18.39%); preparación estructural 198/1.071 (18.49%); derechos pendientes 198; integración pendiente 198.
- PR #246 permanece abierto, Draft y sin fusionar. Rama `audit/lecturas-diarias-matriz-base`.

### 2026-12-31 — propuesta integral de Santa Teresa de Ávila preparada

- Se recuperaron nueve propuestas históricas del registro editorial anterior y se cotejaron nuevamente con las fuentes textuales disponibles. La matriz actual tenía nueve filas vacías; se completaron.
- Se priorizaron escritos auténticos de Teresa: `Libro de la vida`, `Camino de perfección` y `Las moradas`. Se retiró «la obediencia da fuerzas» porque la localización exacta en `Fundaciones` no estaba demostrada; se sustituyó por «amigo de ánimas animosas», `Vida` 13,2. No se incorporó el poema «Nada te turbe» como cita debido a las cautelas de atribución y variantes.
- Se prepararon `PROPUESTA-EDITORIAL-SANTA-TERESA-DE-AVILA.md` y `ANALISIS-INTEGRAL-SANTA-TERESA-DE-AVILA.md`; se añadieron ocho fuentes a `fuentes.json`.
- Santa Teresa: 9/9 con localización textual identificada y verificación documental registrada; 0/9 aprobadas, derechos 9/9 `cita_por_evaluar`, integración 0/9. El cotejo crítico de las ediciones/transcripciones sigue pendiente. JSON de la aplicación sin cambios.
- Control literal: no se detectaron duplicados exactos entre las nueve propuestas ni contra las referencias y fragmentos registrados en la matriz actual. La revisión semántica global sigue pendiente.
- Santa Rosa de Lima recibió aprobación editorial global: 9/9 `aprobada_por_usuario`; derechos 9/9 `cita_por_evaluar`; integración 0/9.
- Aprobación editorial acumulada: 189/1.071 jornadas (17,65%; 21/119 novenas). Verificación documental: 197/1.071; propuestas/documentación: 198/1.071; derechos pendientes: 198; integración: 0.
- La siguiente novena es Santa Teresita de Lisieux. No comenzar hasta que el usuario apruebe o solicite ajustes a Santa Teresa de Ávila.
- PR #246 sigue abierto, Draft y sin fusionar.

### 2026-12-31 — aprobación editorial de Santa Rosa de Lima y avance a Santa Teresa de Ávila

- El usuario aprobó globalmente las nueve jornadas de Santa Rosa de Lima. Se registraron 9/9 con `revision_editorial = aprobada_por_usuario`.
- Derechos 9/9 permanecen `cita_por_evaluar`; integración 0/9 `no_integrada`. El JSON de aplicación no se modifica.
- Aprobación editorial acumulada: 189/1.071 jornadas (17,65 %; 21/119 novenas). Verificación documental: 188/1.071. Jornadas con propuesta/documentación: 189. Derechos pendientes: 189; integración: 0.
- La siguiente novena del catálogo maestro es **Santa Teresa de Ávila**, `data/santa-teresa-de-avila.json`. Se recuperaron nueve propuestas históricas del registro editorial de 2026-12-30, que serán cotejadas con fuentes primarias y el JSON vigente antes de presentar una nueva propuesta.
- PR #246 sigue abierto, Draft y sin fusionar.

### 2026-12-31 — propuesta integral de Santa Rosa de Lima preparada

- Se recuperó el trabajo documental previo de nueve jornadas desde PR #243 y el registro histórico `docs/registro-cotejo-novenas-v2.csv`; no se repitió la investigación ya hecha.
- Se cotejó nuevamente el JSON vigente `data/santa-rosa-de-lima.json` (SHA `d95dfb98a3731304033ae0e5941c062e13d2a22d`) y se conservaron temas, títulos e intenciones.
- Se reemplazaron las ocho citas bíblicas que estaban en Reina-Valera 1909 por fragmentos breves de `El libro del Pueblo de Dios` (traducción argentina, 1990): Sal 27,8; Sal 16,11; Mc 1,35; Col 3,23; Mt 25,40; 2 Cor 12,9; Hch 1,8; 1 Cor 13,13.
- La jornada 7 usa el fragmento «Vuela para Dios», de la tercera merced del manuscrito autógrafo `Mercedes o heridas del alma`. Se verificó la reproducción facsimilar y la transcripción normalizada en Carlos Castillo Mattasoglio, «Rosa de Lima, enraizamiento y misticismo», *Pastores*, año 17, n.º 32 (2017), p. 69, nota 75; la nota remite a Báez Rivera, p. 127. Se deja constancia de la normalización de «Buela» a «Vuela».
- Se prepararon `PROPUESTA-EDITORIAL-SANTA-ROSA-DE-LIMA.md` y `ANALISIS-INTEGRAL-SANTA-ROSA-DE-LIMA.md`, y se registraron nueve fuentes nuevas en `fuentes.json` (224 entradas en total).
- La matriz conserva 1.071 filas y 29 columnas. Santa Rosa: 9/9 verificadas documentalmente, 0/9 aprobadas (pendientes de revisión del usuario), derechos 9/9 `cita_por_evaluar`, integración 0/9. El JSON de la aplicación permanece sin modificar.
- Cotejo literal de las ocho referencias bíblicas contra la matriz vigente: sin coincidencias exactas. No se detectaron duplicados literales exactos de los fragmentos; la revisión semántica global de reflexiones sigue pendiente.
- Conteos globales verificados: 188/1.071 jornadas con verificación documental; 189/1.071 con propuesta/documentación; aprobación editorial 180/1.071 (16,81%; 20/119 novenas); derechos pendientes 189; integración 0.
- La siguiente novena del catálogo, después de Santa Rosa, es Santa Teresa de Ávila. No iniciar su auditoría hasta recibir decisión del usuario sobre Santa Rosa.
- PR #246 sigue abierto, Draft y sin fusionar. La rama está 239 commits ahead y 0 behind de `main`. No fusionar sin autorización explícita.

### 2026-12-31 — aprobación editorial de Santa Rita de Casia y avance a Santa Rosa de Lima

- Aprobación editorial global de Santa Rita de Casia recibida: 9/9 jornadas con `revision_editorial = aprobada_por_usuario`.
- Se mantienen los nueve registros con `estado_derechos = cita_por_evaluar` y `integracion_app = no_integrada`. La aprobación editorial no equivale a autorización de reproducción ni a autorización de integración.
- El JSON `data/santa-rita-de-casia.json` permanece sin modificar. Se conserva como observación pendiente la desalineación biográfica de los días 6 y 7; no se corrige sin autorización técnica específica.
- Aprobación editorial acumulada: 180/1.071 jornadas (16,81%; 20/119 novenas). Verificación documental: 179/1.071 filas verificadas; una permanece por verificar. Jornadas con propuesta/documentación: 180. Derechos pendientes: 180; integración: 0.
- La siguiente novena publicada en el orden real de `data/catalog/santos.json` es **Santa Rosa de Lima**, `data/santa-rosa-de-lima.json`.
- PR #246 sigue abierto, Draft y sin fusionar.

### 2026-12-31 — aprobación de Frassati y propuesta de Santa Rita de Casia

- Se registró aprobación editorial global de San Pier Giorgio Frassati: 9/9 jornadas aprobadas. Derechos 9/9 siguen en evaluación transversal; integración 0/9.
- La matriz registra 1.071 jornadas y 29 columnas. Aprobación acumulada: 171/1.071 (15,97 %; 19/119 novenas). Verificación documental: 179/1.071 filas verificadas (incluye Frassati y Santa Rita); una fila permanece por verificar. Propuestas documentadas: 180 jornadas.
- Siguiente novena: Santa Rita de Casia (n.º 20). Se recuperó el trabajo previo de PR #243 y se cotejó con el JSON actual. Se prepararon propuesta y análisis integral de nueve jornadas.
- Lecturas de Santa Rita: Sal 33,15; Rom 12,18; Ef 4,32; 1 Cor 15,58; Jn 16,24; 2 Cor 1,3-4; Is 32,17; Sal 54,23; Rom 15,13. Todas se cotejaron con Félix Torres Amat 1883–1884 / Emendatio CC0-1.0. Se explicita la versificación Vulgata para los salmos.
- Cotejo literal contra 171 jornadas documentadas: sin coincidencias exactas para las nueve referencias ni duplicados internos. El cotejo semántico global continúa pendiente.
- Hallazgo: los textos biográficos de los días 6 y 7 del JSON están desalineados con sus temas («El estigma y la cruz» / «La reconciliación»). Se documenta la corrección recomendada, sin modificar el JSON.
- Discrepancia biográfica: Vatican News menciona 1371 como año de nacimiento; el portal del Estado de la Ciudad del Vaticano indica 1381. Se registra la diferencia y se evita tratar el año como certeza uniforme.
- Santa Rita queda con propuesta 9/9, aprobación 0/9, derechos 9/9 `cita_por_evaluar` e integración 0/9. JSON de aplicación sin modificar.
- PR #246 permanece abierto, Draft y sin fusionar.

### 2026-12-31 — aprobación de San Pier Giorgio Frassati y avance a Santa Rita de Casia

- Se registró la aprobación editorial global de San Pier Giorgio Frassati: 9/9 jornadas con `revision_editorial = aprobada_por_usuario`. Derechos 9/9 siguen en `cita_por_evaluar`; integración 0/9.
- La matriz conserva 1.071 filas y 29 columnas. La aprobación acumulada pasa a 171/1.071 (15,97 %; 19/119 novenas). La verificación documental registra 170 jornadas verificadas; una fila permanece por verificar. Las jornadas con propuesta/documentación son 180.
- La siguiente novena del catálogo maestro es Santa Rita de Casia (n.º 20), archivo `data/santa-rita-de-casia.json`.
- Se recuperó el trabajo editorial histórico de Santa Rita desde PR #243: nueve propuestas previas, con referencias bíblicas ya cotejadas en Félix Torres Amat/Emendatio. Se cotejará con el JSON vigente y se verificará duplicidad transversal antes de redactar la propuesta actual.
- Mantener el criterio de fuentes de menor riesgo: edición bíblica católica histórica Félix Torres Amat 1883–1884 y transcripción Emendatio CC0-1.0; paráfrasis propias de fuentes biográficas oficiales; no copiar traducciones modernas ni documentos contemporáneos protegidos. Los derechos seguirán en `cita_por_evaluar` hasta el cierre transversal.
- No se modificó `data/san-pier-giorgio-frassati.json` ni se integró contenido a la PWA. PR #246 sigue abierto, Draft y sin fusionar.

### 2026-12-31 — aprobación de San Judas Tadeo y propuesta de San Pier Giorgio Frassati

- Se registró la aprobación editorial global de San Judas Tadeo: 9/9 jornadas con `revision_editorial = aprobada_por_usuario`. Derechos 9/9 siguen en `cita_por_evaluar`; integración 0/9.
- Se reconcilió `docs/auditoria-lecturas/matriz-lecturas.csv`: 1.071 filas de jornadas. La aprobación acumulada queda en 162/1.071 (15,13 %; 18/119 novenas). La verificación documental registra 170 filas verificadas y una por verificar; hay 171 jornadas con propuesta/documentación, contando la fila pendiente.
- Se recuperó la propuesta previa de San Pier Giorgio Frassati del trabajo de PR #243, sin repetir la investigación. Se cotejó su JSON actual y se trasladaron nueve jornadas a la matriz: 9/9 con `verificacion_documental = verificada`, `revision_editorial = por_revisar`, derechos 9/9 `cita_por_evaluar` e integración 0/9.
- Se crearon `PROPUESTA-EDITORIAL-SAN-PIER-GIORGIO-FRASSATI.md` y `ANALISIS-INTEGRAL-SAN-PIER-GIORGIO-FRASSATI.md`. Se conservaron temas, títulos e intenciones de la ficha vigente.
- Las nueve lecturas bíblicas se cotejaron con Félix Torres Amat 1883–1884 y la transcripción Emendatio CC0-1.0: Prov 3,5-6; Jn 6,35; 1 Jn 4,12; Prov 16,3; Prov 17,17; Heb 12,14; Flp 4,4; Sal 17,3 (versificación Vulgata; Sal 18,2 en numeración hebrea); Jn 14,4. Se corrigieron enlaces a rutas españolas canónicas y se documentó la diferencia de numeración del salmo.
- La edición histórica y la transcripción CC0 reducen el riesgo frente a traducciones modernas; el estado de derechos sigue pendiente por política transversal. No se reproducen textos extensos de la homilía de canonización ni de otros documentos contemporáneos. Los datos biográficos se parafrasean y atribuyen a fuentes oficiales.
- Cotejo literal en la matriz contra las 162 jornadas previas: no se detectaron coincidencias exactas para las nueve referencias de Frassati ni duplicados internos. El control semántico global sigue pendiente.
- No se modificó `data/san-pier-giorgio-frassati.json`, ningún otro JSON de novena, ni servicios/código de la PWA.
- Estado de Frassati: propuesta 9/9; aprobación 0/9; derechos 9/9 pendientes; integración 0/9. Siguiente paso: presentar la propuesta y esperar aprobación global.
- PR #246 permanece abierto, Draft y sin fusionar.

### 2026-12-31 — aprobación de San Judas Tadeo y avance a San Pier Giorgio Frassati

- Aprobación editorial global de San Judas Tadeo recibida: 9/9 jornadas aprobadas por el usuario.
- Se mantiene el estado de derechos en evaluación: 9/9 con `cita_por_evaluar`; integración en la PWA 0/9. La aprobación editorial no implica autorización de reproducción ni integración.
- Se mantiene sin cambios el JSON `data/san-judas-tadeo.json`.
- La siguiente novena del catálogo maestro `data/catalog/santos.json` es San Pier Giorgio Frassati (n.º 19), archivo `data/san-pier-giorgio-frassati.json`.
- Su JSON contiene nueve jornadas y fuentes oficiales contemporáneas, incluida la homilía de canonización del 7 de septiembre de 2025. Aplicar el criterio de fuentes de menor riesgo: priorizar documentos oficiales solo cuando el uso sea cita breve admisible y claramente atribuido, y considerar obras históricas de dominio público verificable o textos propios; no asumir que la publicación en Vatican.va concede licencia de reproducción.
- Siguiente paso: recuperar cualquier trabajo editorial histórico de Frassati, cotejarlo con el JSON vigente y elaborar análisis/propuesta integral de nueve días. No integrar contenido en la PWA ni cerrar derechos por esta aprobación.
- PR #246 continúa abierto, Draft y sin fusionar.

### 2026-12-31 — aprobación de San Josemaría y propuesta de San Judas Tadeo

- Aprobación editorial de San Josemaría Escrivá registrada: 9/9 filas con `revision_editorial = aprobada_por_usuario`; derechos 9/9 pendientes de cierre transversal; integración 0/9.
- Siguiente novena confirmada por el catálogo maestro: San Judas Tadeo, n.º 18. Se recuperaron las nueve propuestas históricas y se cotejaron los temas, títulos, intenciones, compromisos y oraciones contra `data/san-judas-tadeo.json`.
- Se preparó una nueva propuesta integral de nueve jornadas, sustituyendo las citas bíblicas de la propuesta histórica por fragmentos breves de obras patrísticas en ediciones impresas antiguas (1885–1890) y traducciones españolas propias. No se atribuyen frases a Judas Tadeo que pertenezcan a otros autores.
- Para la jornada 3 se evitó reutilizar `Confesiones` III, 6, ya registrada en otra novena; se eligió `Sobre la oración del Señor`, §11, de Cipriano. No se detectaron coincidencias literales de citas ni duplicados de obra/localización contra las 153 citas ya registradas.
- El contexto histórico se cotejó con la audiencia general de Benedicto XVI del 11-10-2006: datos escasos sobre Judas Tadeo, variantes del nombre, su pregunta en la última Cena y atribución tradicional de la Carta de Judas. No se afirma certeza sobre la autoría de esa carta ni sobre detalles de su martirio.
- Se añadió a las instrucciones maestras la prioridad de fuentes de bajo riesgo jurídico, considerando que la licencia actual del repositorio es MIT. Se prefieren dominio público verificable, CC0 y licencias compatibles; se evitan CC BY-NC/CC BY-SA sin revisión, traducciones modernas sin permiso y la confusión entre acceso público y permiso de reutilización.
- Las nueve citas de San Judas Tadeo proceden de ediciones históricas de bajo riesgo y traducciones españolas propias. Aun así, se mantienen `estado_derechos = cita_por_evaluar` en 9/9, conforme a la instrucción de no declarar autorización o dominio público definitivo antes del cierre transversal. Integración 0/9.
- Avance estructural: 162/1.071 (15,13%). Aprobación editorial: 153/1.071 (14,29%; 17 novenas). Auditoría completa: 0/1.071 (0,00%). Novenas con aprobación global: 17/119 (14,29%).
- San José Gregorio Hernández: aprobación 9/9; derechos pendientes 9/9; integración 0/9. San Josemaría Escrivá: aprobación 9/9; derechos pendientes 9/9; integración 0/9. San Judas Tadeo: propuesta y verificación documental 9/9; aprobación 0/9; derechos pendientes 9/9; integración 0/9.
- Siguiente paso: presentar la propuesta integral de San Judas Tadeo y esperar aprobación global. No iniciar la novena siguiente ni integrar contenido en la PWA antes de esa decisión.
- PR #246 sigue abierto, Draft y sin fusionar. No fusionar sin autorización explícita.

### 2026-12-31 — cotejo literal final de San Josemaría

- Se cotejaron directamente los puntos de escriva.org usados en las nueve jornadas. En el día 3 se restituyó la expresión «—sustancia—» para reproducir íntegramente el fragmento del n.º 98 de *Es Cristo que pasa*.
- En el día 5 se corrigió la atribución: «orar es hablar con Dios» aparece en *Camino* 91 como frase que otra persona escribió a Josemaría. Se sustituyó por su respuesta propia: «En dos palabras: conocerle y conocerte: “¡tratarse!”».
- Se sincronizaron la propuesta, el análisis, la matriz y la nota de la fuente. No se modificó el JSON de la aplicación.
- San Josemaría continúa con propuesta 9/9, aprobación 0/9, derechos pendientes 9/9 e integración 0/9. Próximo paso: presentar la propuesta integral y esperar aprobación del usuario.
- San José Gregorio Hernández conserva aprobación editorial 9/9, derechos pendientes 9/9 e integración 0/9.
- PR #246 sigue abierto, draft y sin fusionar.

### 2026-12-31 — reconciliación de matriz y continuidad tras San José Gregorio Hernández

- Se confirmó la aprobación editorial global de San José Gregorio Hernández: nueve jornadas con `revision_editorial = aprobada_por_usuario`; los derechos permanecen `cita_por_evaluar` y la integración `no_integrada`.
- Se corrigió en la matriz el error de serialización de las nueve intenciones de San José Gregorio Hernández (`[object Object]`), recuperándolas literalmente desde `data/san-jose-gregorio-hernandez.json`. No se modificó ese JSON ni la propuesta aprobada.
- Se confirmó que la siguiente novena del catálogo maestro es San Josemaría Escrivá (n.º 17). Se reutilizó el análisis y la propuesta integral ya existentes en esta rama; no se repitió la investigación ni se sustituyeron sus citas.
- Se sincronizaron las nueve filas de San Josemaría en la matriz con las citas, obras, localizaciones, reflexiones y preguntas de `PROPUESTA-EDITORIAL-SAN-JOSEMARIA-ESCRIVA.md` y `ANALISIS-INTEGRAL-SAN-JOSEMARIA-ESCRIVA.md`. Se mantuvieron `revision_editorial = por_revisar`, `estado_derechos = cita_por_evaluar` e `integracion_app = no_integrada`.
- Se retiraron del registro de fuentes nueve entradas alternativas que no pertenecían a la propuesta existente y no se utilizan en la matriz.
- Control literal de San Josemaría: nueve referencias distintas entre sí y sin coincidencia exacta de obra/localización con las 135 jornadas previas registradas; el control semántico global sigue pendiente.
- Avance: preparación estructural 153/1.071 (14,29%); propuestas aprobadas editorialmente 144/1.071 (13,45%; 16 novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%).
- San José Gregorio Hernández: propuesta y aprobación 9/9; derechos pendientes 9/9; integración 0/9. San Josemaría: propuesta 9/9; aprobación 0/9; derechos pendientes 9/9; integración 0/9.
- Siguiente paso: presentar al usuario la propuesta integral de San Josemaría y esperar aprobación global. No iniciar la novena siguiente ni integrar contenido en la PWA antes de esa decisión.
- PR #246 sigue abierto, draft y sin fusionar. No fusionar sin autorización explícita.

### 2026-12-31 — propuesta integral de San Josemaría Escrivá preparada

- San Josemaría Escrivá es la novena n.º 17 del catálogo maestro de santos, después de San José Gregorio Hernández. Archivo `data/san-josemaria-escriva.json`; SHA cotejado `a7e488e671f16f0b47c1d4c28e5224657e5ce76b`; JSON sin modificar.
- Se leyeron los nueve días completos y se conservaron temas, títulos e intenciones.
- Se cotejaron nueve referencias de escritos auténticos: *Camino* puntos 903, 359, 91 y 1; *Es Cristo que pasa* números 79, 98, 22 y 120; *Vía Crucis*, II Estación.
- La biografía oficial del Vaticano confirma nacimiento, formación, discernimiento vocacional a partir de las huellas del carmelita, ordenación sacerdotal el 28 de marzo de 1925, servicio pastoral en Madrid, fundación del Opus Dei el 2 de octubre de 1928, muerte el 26 de junio de 1975 y canonización por Juan Pablo II el 6 de octubre de 2002.
- Se distinguió el carisma particular del Opus Dei de la llamada universal a la santidad de todos los bautizados. Se contextualizó el sacerdocio ministerial con Lumen gentium 10.
- El aviso legal de escriva.org identifica a Fundación Studium como titular, reserva derechos y señala permiso tácito para citar fragmentos no comerciales con atribución explícita. Compatibilidad de esta autorización con CC BY-NC-SA 4.0 del proyecto y distribución PWA pendiente. Las nueve citas mantienen `cita_por_evaluar`.
- Las nueve referencias son distintas entre sí y no repiten exactamente obra/localización de las 135 jornadas anteriores con cita registrada. Control semántico global de reflexiones pendiente.
- Fuentes nuevas registradas: nueve escritos auténticos, biografía oficial del Vaticano, bibliografía del Instituto Histórico San Josemaría, aviso legal de Fundación Studium y Lumen gentium 10.
- Matriz: nueve filas con verificación documental `verificada`, revisión editorial `por_revisar`, derechos `cita_por_evaluar`, integración `no_integrada`.
- Propuesta: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-JOSEMARIA-ESCRIVA.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-JOSEMARIA-ESCRIVA.md`.
- Avance global al preparar esta propuesta: preparación estructural 153/1.071 (14,29%); propuestas aprobadas editorialmente 144/1.071 (13,45%; 16 novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Josemaría: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- Próximo paso: presentar la propuesta completa y esperar aprobación global. No iniciar la siguiente novena hasta recibirla.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — aprobación editorial de San José Gregorio Hernández

- El usuario aprobó integralmente las nueve jornadas. Las nueve filas quedan `revision_editorial = aprobada_por_usuario`; se mantienen `estado_derechos = cita_por_evaluar` e `integracion_app = no_integrada`.
- La propuesta usa ocho pasajes de *El libro del Pueblo de Dios* (1990) y una cita auténtica del prólogo de *Elementos de Filosofía* (1912). La edición universitaria de 2022 declara CC BY 4.0; compatibilidad con CC BY-NC-SA 4.0 del proyecto pendiente.
- Preparación estructural: 144/1.071 (13,45%). Propuestas aprobadas editorialmente: 144/1.071 (13,45%; 16 novenas). Auditoría completa: 0/1.071 (0,00%). Novenas completamente cerradas: 0/119 (0,00%).
- San José Gregorio Hernández: propuesta 9/9, aprobación 9/9, derechos pendientes 9/9, integración 0/9.
- Siguiente novena según catálogo maestro: pendiente de determinar mediante lectura directa de los cuatro catálogos en orden oficial.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización explícita.

### 2026-12-31 — propuesta integral de San José Gregorio Hernández preparada

- San José Gregorio Hernández es la novena n.º 16 del catálogo maestro de santos, después de San Expedito. Archivo `data/san-jose-gregorio-hernandez.json`; SHA cotejado `bcc65f1cced7d1499301dd697b92c8d402bbb80b`; JSON sin modificar.
- Se leyeron los nueve días completos y se conservaron temas, títulos e intenciones.
- Se verificó una cita auténtica de *Elementos de Filosofía*, Prólogo, p. 31 (original de 1912): «Esta filosofía me ha hecho posible la vida». La reimpresión de la Universidad Simón Bolívar (2022) declara licencia CC BY 4.0; compatibilidad con CC BY-NC-SA 4.0 del proyecto pendiente.
- Fuentes biográficas oficiales confirman su formación médica y científica, docencia, atención gratuita a personas pobres, práctica de oración, intentos de vida religiosa interrumpidos por salud, muerte el 29 de junio de 1919 mientras llevaba medicina a un enfermo y canonización por León XIV el 19 de octubre de 2025.
- El decreto oficial recoge el testimonio de que había ofrecido su vida a Dios por la paz en Europa. No se localizó la carta primaria; la propuesta lo presenta como testimonio transmitido, no como intercambio causal o explicación sobrenatural de su muerte.
- Ocho referencias bíblicas: Eclesiástico 3,1-6; Efesios 2,8-10; Eclesiástico 7,32-33; Marcos 2,1-12; Marcos 1,35-39; Juan 14,27-31; Filipenses 2,12-16; 2 Corintios 9,6-11. Todas se cotejaron en *El libro del Pueblo de Dios* (1990), no coinciden exactamente con las referencias de las quince novenas anteriores ni entre sí.
- Fuentes nuevas registradas: ocho referencias bíblicas, edición auténtica de *Elementos de Filosofía*, biografía/decreto/canonización del Dicasterio y artículo de la Sociedad Venezolana de Historia de la Medicina.
- Comparación semántica global de reflexiones frente a las otras 135 jornadas pendiente.
- Matriz: nueve filas con verificación documental `verificada`, revisión editorial `por_revisar`, derechos `cita_por_evaluar`, integración `no_integrada`.
- Propuesta: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-JOSE-GREGORIO-HERNANDEZ.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-JOSE-GREGORIO-HERNANDEZ.md`.
- Avance global antes de aprobación: preparación estructural 144/1.071 (13,45%); propuestas aprobadas editorialmente 135/1.071 (12,60%; quince novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San José Gregorio Hernández: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- Próximo paso: presentar la propuesta completa y esperar aprobación global. No avanzar a la siguiente novena hasta recibirla.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — aprobación editorial de San Expedito

- El usuario aprobó integralmente las nueve jornadas. Las nueve filas quedan `revision_editorial = aprobada_por_usuario`; se mantienen `estado_derechos = cita_por_evaluar` e `integracion_app = no_integrada`.
- La propuesta distingue el testimonio martirológico antiguo del desarrollo tardío de la iconografía y la leyenda Hodie/Cras; no atribuye escritos personales ni biografía detallada no demostrada.
- Preparación estructural: 135/1.071 (12,60%). Propuestas aprobadas editorialmente: 135/1.071 (12,60%; 15 novenas). Auditoría completa: 0/1.071 (0,00%). Novenas completamente cerradas: 0/119 (0,00%).
- San Expedito: propuesta 9/9, aprobación 9/9, derechos pendientes 9/9, integración 0/9.
- Siguiente novena según catálogo maestro: San José Gregorio Hernández (`san-jose-gregorio-hernandez`), archivo `data/san-jose-gregorio-hernandez.json`.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización explícita.

### 2026-12-31 — propuesta integral de San Expedito preparada

- San Expedito es la novena n.º 15 del catálogo maestro, después de San Cayetano. Archivo `data/san-expedito.json`; SHA cotejado `9e238e83ad09700a9ffc8065ff5fac00a903700c`; JSON sin modificar.
- Se leyeron los nueve días completos y se conservaron temas, títulos e intenciones.
- Distinción histórica central: el texto antiguo conocido como *Martyrologium Hieronymianum* registra el nombre *Expediti* el 19 de abril entre mártires de Melitene, pero no aporta biografía. La tesis de Roberto López Menéndez (UNSAM, 2012) señala que la edición 2001 del Martirologio Romano no incluye a Expedito. Se registra como afirmación de estudio secundario, no como cotejo directo de la edición oficial.
- La escena del cuervo «Cras» y la respuesta «Hodie» se trata como tradición hagiográfica/iconográfica, no como episodio histórico probado. La tesis documenta representaciones europeas desde mediados del siglo XVIII y material gráfico de Acireale de 1781.
- No se identificaron escritos personales auténticos de Expedito; no se inventan citas ni se atribuyen frases al mártir.
- Nueve referencias bíblicas: Eclesiastés 3,1-8; Hebreos 3,7-15; Proverbios 6,6-11; Colosenses 3,23-24; Eclesiástico 6,32-37; Amós 5,14-15.24; Colosenses 3,12-15; Josué 1,7-9; Gálatas 6,9-10. Todas distintas entre sí y sin coincidencia exacta con las referencias de las catorce novenas anteriores.
- Fuentes nuevas registradas: tesis UNSAM, texto martirológico antiguo/transcripción PL 30, análisis académico de la edición 2001 del Martirologio Romano, Catedral de Pescia/Avvenire, Arquidiócesis de Bogotá, índice de La Civiltà Cattolica y ocho referencias bíblicas (Colosenses 3 se registra como una fuente con dos perícopas).
- Comparación semántica global de reflexiones frente a las otras 126 jornadas pendiente.
- Matriz: nueve filas con verificación documental de las paráfrasis bíblicas, revisión editorial `por_revisar`, derechos `cita_por_evaluar`, integración `no_integrada`.
- Propuesta: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-EXPEDITO.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-EXPEDITO.md`.
- Avance global antes de aprobación: preparación estructural 135/1.071 (12,60%); propuestas aprobadas 126/1.071 (11,76%; catorce novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Expedito: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- Próximo paso: presentar la propuesta completa y esperar aprobación global. No avanzar a la siguiente novena hasta recibirla.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — aprobación editorial de San Cayetano de Thiene

- El usuario aprobó integralmente las nueve jornadas. Las nueve filas quedan `revision_editorial = aprobada_por_usuario`; se mantienen `estado_derechos = cita_por_evaluar` e `integracion_app = no_integrada`.
- El día 5 conserva `verificacion_documental = por_verificar` hasta cotejar directamente la página 31 de la edición de las cartas; la aprobación editorial no elimina esta reserva ni resuelve derechos.
- Siguiente novena según catálogo maestro: San Expedito (`san-expedito`), archivo `data/san-expedito.json`, catálogo `data/catalog/santos.json`.
- Preparación estructural: 126/1.071 (11,76%). Propuestas aprobadas editorialmente: 126/1.071 (11,76%; 14 novenas). Auditoría completa: 0/1.071 (0,00%). Novenas completamente cerradas: 0/119 (0,00%).
- San Cayetano: propuesta 9/9, aprobación 9/9, derechos pendientes 9/9, integración 0/9.
- PR #246 sigue abierto, draft y sin fusionar. No fusionar sin autorización explícita.

### 2026-12-31 — preparación estructural y propuesta integral de San Cayetano

- Se cotejaron los nueve temas, títulos e intenciones con `data/san-cayetano.json` y se completaron esos campos en las nueve filas de la matriz.
- Preparación estructural verificada: 126/1.071 (11.76%).
- Propuestas aprobadas editorialmente: 117/1.071 (10.92%; 13 novenas).
- Auditoría completa: 0/1.071 (0,00%). Novenas completamente cerradas: 0/119 (0,00%).
- San Cayetano: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- La jornada 5 incluye una cita epistolar respaldada por el Dicasterio de las Causas de los Santos y atribuida a *Lettere di San Gaetano da Thiene* (1954), p.31; se ha dejado explícito que no se pudo cotejar directamente la página impresa.
- El enlace bíblico de Efesios 4 fue corregido al capítulo exacto de *El libro del Pueblo de Dios*: `https://www.vatican.va/archive/ESL0506/_PZ2.HTM`.
- PR #246 continúa abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — propuesta integral de San Cayetano de Thiene preparada

- Confirmado en catálogo maestro: San Cayetano es la novena n.º 14, después de San Carlo Acutis. Archivo `data/san-cayetano.json`, SHA `2c9520aa51f28cab3f7b691093f4d6f3838452b9`; JSON sin modificar.
- Se cotejaron los nueve días completos y se conservaron temas, títulos e intenciones.
- Fuentes históricas principales: mensaje de Juan Pablo II (7-08-1980), biografía del Dicasterio de las Causas de los Santos, carta de Francisco por la fiesta de San Cayetano (1-08-2016), Istituto San Gaetano y catálogo bibliográfico de la edición de las cartas.
- Se identificó una frase epistolar atribuida a Cayetano por el Dicasterio: «Non con il fervore dell'affetto, ma con il fervore dell'effetto si purificano le anime», con referencia a *Lettere di San Gaetano da Thiene*, ed. Francesco Andreu (1954), p.31. El registro bibliográfico de la edición se verificó; la página impresa no se consultó directamente. La propuesta advierte expresamente esta reserva.
- Ocho referencias bíblicas distintas: 1 Samuel 3,1-10; Ezequiel 36,25-28; Lucas 12,32-34; Hechos 2,42-47; Proverbios 19,17; Efesios 4,28-29; Mateo 6,25-34; Lucas 4,16-21; Salmo 112,1-9. Sin coincidencias exactas con las referencias de las trece novenas anteriores.
- Se documentó diferencia cronológica: Dicasterio resume fundación en 1523; Juan Pablo II fecha la profesión solemne fundacional el 14-09-1524. Se utiliza esta última con precisión y se informa la discrepancia.
- Se evita afirmar categóricamente que Cayetano fundó el Monte de Piedad napolitano; la devoción por pan y trabajo se presenta como tradición popular argentina, no como patronazgo universal formal.
- Comparación semántica global frente a las otras 105 novenas pendiente.
- Matriz: ocho jornadas con verificación documental; día 5 queda `por_verificar` hasta el cotejo directo de la página impresa 31 de la edición de cartas; revisión editorial `por_revisar`, derechos `cita_por_evaluar`, integración `no_integrada`.
- Fuentes añadidas al catálogo general: 14; total esperado 162 IDs únicos.
- Propuesta: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-CAYETANO.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-CAYETANO.md`.
- Avance verificado desde matriz: preparación estructural 117/1.071 (10,92%); aprobación editorial, tras San Carlo, 117/1.071 (10,92%; trece novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Cayetano: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- Próximo paso: presentar propuesta completa y esperar aprobación global. No iniciar la novena siguiente hasta recibirla.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — aprobación editorial de San Carlo Acutis

- El usuario aprobó integralmente las nueve jornadas de San Carlo Acutis. Nueve filas quedan `revision_editorial = aprobada_por_usuario`; derechos `cita_por_evaluar`; integración `no_integrada`.
- Siguiente novena según el orden maestro: San Cayetano (`san-cayetano`), catálogo `data/catalog/santos.json`, archivo `data/san-cayetano.json`.
- Preparación estructural: 117/1.071 (10,92%). Propuestas aprobadas editorialmente: 117/1.071 (10,92%; trece novenas). Auditoría completa: 0/1.071 (0,00%). Novenas completamente cerradas: 0/119 (0,00%).
- San Carlo: propuesta 9/9, aprobación 9/9, derechos pendientes 9/9, integración 0/9.
- PR #246 sigue abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### Corrección de métricas estructurales — verificación directa de la matriz

Al recalcular los campos reales de las 1.071 filas se detectó que siete novenas aprobadas editorialmente tenían sus temas, títulos e intenciones en el JSON, pero esos tres campos no se habían copiado a la matriz. Se recuperaron directamente de los JSON vigentes para San Ignacio de Loyola, San Juan Bautista, San Juan Bosco, San Martín de Porres, San Pío de Pietrelcina, San Pedro Claver y San Camilo de Lelis. No se modificó ninguno de esos JSON.

- Preparación estructural verificada: 117/1.071 (10,92%).
- Propuestas aprobadas editorialmente: 108/1.071 (10,08%; doce novenas).
- Propuesta actual de San Carlo Acutis preparada: 9/9, todavía sin aprobación.
- Auditoría completa: 0/1.071 (0,00%).
- Novenas completamente cerradas: 0/119 (0,00%).

### 2026-12-31 — propuesta integral de San Carlo Acutis preparada

- Se confirmó en el catálogo maestro que San Carlo Acutis es la decimotercera novena, después de San Camilo de Lelis. Archivo `data/san-carlo-acutis.json`, SHA `3fe49fcabb9f13af750fb17ef786b2b86c3bb380`; no se modificó.
- Se cotejaron los nueve días y se conservaron temas, títulos e intenciones.
- Se identificó una frase personal atribuida a Carlo y recogida por el libreto oficial de canonización: «Essere sempre unito a Gesù, ecco il mio programma di vita», que la Asociación de Amigos de Carlo Acutis registra como escrita a los siete años. La propuesta incluye traducción propia y advertencia de derechos.
- Se consultaron la homilía y el libreto litúrgico oficial de la canonización (7-09-2025), el Dicasterio de las Causas de los Santos, la asociación oficial, Vatican News y el mensaje de Francisco para la JMJ 2024.
- Nueve referencias bíblicas distintas y sin coincidencia exacta con las referencias de las doce novenas anteriores: Salmo 139,13-16; 1 Corintios 10,16-17; Salmo 63,2-6; 1 Pedro 4,10-11; Mateo 5,13-16; Deuteronomio 15,7-11; Romanos 12,1-2; Juan 11,25-27; Hebreos 12,1-3.
- Comparación semántica global contra las restantes 107 novenas pendiente.
- Nueve filas de matriz: `verificacion_documental = verificada`, `revision_editorial = por_revisar`, `estado_derechos = cita_por_evaluar`, `integracion_app = no_integrada`.
- Fuentes añadidas al registro general; total esperado 148 identificadores únicos.
- Propuesta: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-CARLO-ACUTIS.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-CARLO-ACUTIS.md`.
- Avance al cierre: preparación estructural 117/1.071 (10,92%); propuestas aprobadas editorialmente 108/1.071 (10,08%; doce novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Carlo: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- Siguiente paso: presentar propuesta integral y esperar aprobación global. No iniciar la decimocuarta novena hasta recibirla.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — aprobación editorial de San Camilo de Lelis

- El usuario aprobó integralmente las nueve jornadas de San Camilo de Lelis. Nueve filas quedan `revision_editorial = aprobada_por_usuario`; derechos `cita_por_evaluar`; integración `no_integrada`.
- Siguiente novena según el orden maestro: San Carlo Acutis (`san-carlo-acutis`), catálogo `data/catalog/santos.json`, archivo `data/san-carlo-acutis.json`.
- Avance editorial aprobado: 108/1.071 (10,08%; doce novenas con nueve jornadas aprobadas). Preparación estructural: 117/1.071 (10,92%). Auditoría completa: 0/1.071 (0,00%). Novenas completamente cerradas: 0/119 (0,00%).
- San Camilo: propuesta 9/9, aprobación 9/9, derechos pendientes 9/9, integración 0/9.
- PR #246 sigue abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — propuesta integral de San Camilo de Lelis preparada

- Se confirmó en el catálogo maestro que San Camilo de Lelis es la duodécima novena, después de San Pedro Claver. Archivo `data/san-camilo-de-lelis.json`, SHA `4760789a8b98cba4115dbd84e507a4289e814f27`; no se modificó.
- Se revisaron las nueve jornadas y se conservan sus temas, títulos e intenciones.
- Se localizó una fuente propia del santo: *Regole della Compagnia delli Servi delli Infermi* (1584), Regla XXXIX, en la edición P. S. Vanti (1964). El editor explica que se conserva una copia muy fiel presentada por Camilo, no un autógrafo.
- Propuesta: ocho pasajes bíblicos de El libro del Pueblo de Dios (1990) y una fuente propia del santo. Referencias: Salmo 51,12-15; Lucas 15,17-24; Eclesiástico 38,1-14; Regla XXXIX (1584); Efesios 4,11-16; Lucas 10,30-37; 2 Corintios 1,3-7; Gálatas 6,2-10; 1 Pedro 4,8-11.
- Se consultaron fuentes vaticanas, camilianas, la edición de escritos de Vanti y estudios históricos de Donnelly (2021) y Cambridge University Press (2026).
- Nueve referencias sin coincidencia exacta con las 99 referencias registradas de las once novenas anteriores. Revisión semántica global contra las restantes 108 novenas pendiente.
- Nueve filas de matriz: `verificacion_documental = verificada`, `revision_editorial = por_revisar`, `estado_derechos = cita_por_evaluar`, `integracion_app = no_integrada`.
- Fuentes añadidas al registro general; total esperado 133 IDs únicos.
- Propuesta: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-CAMILO-DE-LELIS.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-CAMILO-DE-LELIS.md`.
- Avance al cierre: preparación estructural 117/1.071 (10,92%); propuestas aprobadas editorialmente 99/1.071 (9,24%; once novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Camilo: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- Siguiente paso: presentar propuesta integral y esperar aprobación global. No iniciar la decimotercera novena hasta recibirla.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — aprobación editorial de San Pedro Claver e inicio de la siguiente novena

- El usuario aprobó integralmente las nueve jornadas de San Pedro Claver. Las nueve filas quedan `revision_editorial = aprobada_por_usuario`; derechos `cita_por_evaluar`; integración `no_integrada`.
- La siguiente novena en el orden oficial de catálogos es San Camilo de Lelis (`san-camilo-de-lelis`), catálogo `data/catalog/santos.json`, archivo `data/san-camilo-de-lelis.json`.
- Avance: preparación estructural 108/1.071 (10,08%); propuestas aprobadas editorialmente 99/1.071 (9,24%; once novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%).
- San Pedro Claver: propuesta 9/9, aprobación 9/9, derechos pendientes 9/9, integración 0/9.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — propuesta integral de San Pedro Claver preparada

- Se confirmó en el catálogo maestro que San Pedro Claver es la undécima novena, después de San Pío de Pietrelcina. Archivo `data/san-pedro-claver.json`, SHA `156721eccfcb73846b7b18920eb2ef6de9f752c4`; no se modificó.
- Se revisaron las nueve jornadas, conservando temas, títulos e intenciones del JSON.
- Se preparó una propuesta con nueve pasajes distintos de El libro del Pueblo de Dios (traducción argentina, 1990): Deuteronomio 10,17-19; Lucas 4,16-21; Hebreos 13,1-3; Jeremías 22,1-5; Santiago 2,14-17; Isaías 58,6-10; Miqueas 6,6-8; 1 Juan 3,16-18; Filemón 8-16.
- Se consultaron fuentes jesuitas, Vatican News, Juan Pablo II (Cartagena, 1986), Benedicto XVI (*Spe salvi*, n.º 4), investigación histórica de Patrizia Delpiano (2024) y Eduardo Restrepo (2005).
- Se incluyó una precisión historiográfica necesaria: no se presenta a Claver como abolicionista moderno. Delpiano (2024) concluye que no se opuso al sistema esclavista y señala que utilizó personas esclavizadas pertenecientes al colegio jesuita de Cartagena. La propuesta reconoce su cuidado directo sin ocultar las contradicciones institucionales y del contexto colonial.
- Nueve referencias bíblicas sin coincidencia exacta con las 90 referencias registradas de las diez novenas anteriores. Revisión semántica global contra las otras 108 novenas pendiente.
- Nueve filas de matriz: `verificacion_documental = verificada`, `revision_editorial = por_revisar`, `estado_derechos = cita_por_evaluar`, `integracion_app = no_integrada`.
- Fuentes añadidas al registro general; 118 IDs únicos verificados.
- Propuesta: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-PEDRO-CLAVER.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-PEDRO-CLAVER.md`.
- Avance al cierre: preparación estructural 99/1.071 (9,24%); propuestas aprobadas editorialmente 90/1.071 (8,40%; diez novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Pedro Claver: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- Siguiente paso: presentar propuesta integral y esperar aprobación global. No iniciar la duodécima novena hasta recibirla.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — aprobación editorial de San Pío de Pietrelcina e inicio de la siguiente novena

- El usuario aprobó integralmente las nueve jornadas de San Pío de Pietrelcina. Las nueve filas quedan `revision_editorial = aprobada_por_usuario`; derechos `cita_por_evaluar`; integración `no_integrada`.
- La siguiente novena en el orden del catálogo maestro `data/catalog/santos.json` es San Pedro Claver (`san-pedro-claver`), archivo `data/san-pedro-claver.json`.
- Avance: preparación estructural 99/1.071 (9,24%); propuestas aprobadas editorialmente 90/1.071 (8,40%; diez novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%).
- San Pío: propuesta 9/9, aprobación 9/9, derechos pendientes 9/9, integración 0/9.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — propuesta integral de San Pío de Pietrelcina preparada

- Se confirmó en el catálogo maestro que San Pío de Pietrelcina es la décima novena, después de San Martín de Porres. Archivo `data/san-pio-de-pietrelcina.json`, SHA `43d32efba471aaaa2703aea9f5e2ad88b80f5a1e`; no se modificó.
- Se cotejaron las nueve jornadas del JSON, conservando temas, títulos e intenciones y corrigiendo los desajustes entre relato biográfico y tema espiritual.
- Se preparó una propuesta con nueve pasajes distintos de El libro del Pueblo de Dios (traducción argentina, 1990): Isaías 49,1-6; Hebreos 5,7-10; Lucas 18,1-8; 2 Corintios 5,17-21; Mateo 9,35-38; Romanos 8,18-25; Marcos 10,42-45; Juan 6,51-58; Colosenses 3,12-17.
- Se consultaron la homilía de canonización de Juan Pablo II (2002), la reseña biográfica de Vaticanstate.va, el portal oficial Padrepio.it (cartas de 1913, 1921 y 1922), Capuchin Franciscans y el AAS de 1926.
- Se distingue el comunicado del Santo Oficio de 1926 de las restricciones ministeriales de 1931, levantadas en 1933. Se evita presentar obediencia como sometimiento ciego, ni el sufrimiento como algo que deba buscarse o soportarse en situaciones abusivas.
- Se registraron nueve referencias bíblicas distintas; búsqueda literal contra 81 jornadas estructuradas previas sin coincidencias exactas. Revisión semántica global contra las otras 109 novenas pendiente.
- Nueve filas de matriz: `verificacion_documental = verificada`, `revision_editorial = por_revisar`, `estado_derechos = cita_por_evaluar`, `integracion_app = no_integrada`.
- Fuentes registradas en `fuentes.json`; 104 IDs únicos verificados.
- Propuesta: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-PIO-DE-PIETRELCINA.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-PIO-DE-PIETRELCINA.md`.
- Avance al cierre: preparación estructural 90/1.071 (8,40%); propuestas aprobadas editorialmente 81/1.071 (7,56%; nueve novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Pío: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- Siguiente paso: presentar propuesta integral y esperar aprobación global. No iniciar la undécima novena hasta recibirla.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — aprobación editorial de San Martín de Porres e inicio de la siguiente novena

- El usuario aprobó integralmente las nueve jornadas de San Martín de Porres. Las nueve filas quedan `revision_editorial = aprobada_por_usuario`; derechos `cita_por_evaluar`; integración `no_integrada`.
- La siguiente novena en el orden del catálogo maestro `data/catalog/santos.json` es San Pío de Pietrelcina (`san-pio-de-pietrelcina`), archivo `data/san-pio-de-pietrelcina.json`.
- Avance: preparación estructural 90/1.071 (8,40%); propuestas aprobadas editorialmente 81/1.071 (7,56%; nueve novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%).
- San Martín de Porres: propuesta 9/9, aprobación 9/9, derechos pendientes 9/9, integración 0/9.
- Los derechos pendientes no se resuelven por aprobación editorial. No integrar ni publicar hasta resolverlos.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — propuesta integral de San Martín de Porres preparada

- Se confirmó en el catálogo maestro que San Martín de Porres es la novena novena, después de San Juan Bosco. Archivo `data/san-martin-de-porres.json`, SHA `8400c86164f53fea58e1ab8d15b3314a78516c1d`; no se modificó.
- Se cotejaron las nueve jornadas del JSON y se conservaron sus temas, títulos e intenciones.
- La historiadora Celia L. Cussen documenta que Martín no dejó escritos propios; por ello no se inventaron citas atribuidas a él. Se utilizaron nueve lecturas bíblicas y la homilía de canonización de Juan XXIII como recepción eclesial posterior.
- Referencias propuestas: Santiago 2,1-5; 1 Corintios 12,4-7; Filipenses 2,3-5; Juan 13,14-15; Mateo 25,35-36; Gálatas 3,27-28; Mateo 5,9; Lucas 10,39-42; 1 Corintios 13,4-7. Todas cotejadas en El libro del Pueblo de Dios (1990).
- Se registraron fuentes históricas, eclesiales y bíblicas en `fuentes.json`. Los derechos de reproducción de las traducciones bíblicas, la homilía y las fuentes modernas siguen pendientes.
- Control literal: las nueve referencias son distintas entre sí y no se detectaron coincidencias exactas contra las 72 novenas estructuradas anteriores. La revisión semántica global contra las otras 110 novenas sigue pendiente.
- Nueve filas de matriz: `verificacion_documental = verificada`, `revision_editorial = por_revisar`, `estado_derechos = cita_por_evaluar`, `integracion_app = no_integrada`.
- Propuesta: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-MARTIN-DE-PORRES.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-MARTIN-DE-PORRES.md`.
- Avance al cierre: preparación estructural 81/1.071 (7,56%); propuestas aprobadas editorialmente 72/1.071 (6,72%; ocho novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Martín de Porres: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- Siguiente paso: presentar la propuesta integral y esperar una sola aprobación global. No iniciar la décima novena hasta recibirla.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — aprobación editorial de San Juan Bosco e inicio de la novena siguiente

- El usuario aprobó integralmente las nueve jornadas de San Juan Bosco. Las nueve filas quedan `revision_editorial = aprobada_por_usuario`; derechos `cita_por_evaluar`; integración `no_integrada`.
- La novena siguiente según el orden de `data/catalog/santos.json` es San Martín de Porres (`san-martin-de-porres`), archivo `data/san-martin-de-porres.json`.
- Avance actualizado: preparación estructural 81/1.071 (7,56%); propuestas aprobadas editorialmente 72/1.071 (6,72%; ocho novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%).
- San Bosco: propuesta 9/9, aprobación 9/9, derechos pendientes 9/9, integración 0/9.
- Se mantiene el criterio de no integrar ni publicar citas con derechos no resueltos.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — propuesta integral de San Juan Bosco preparada

- Se confirmó en `data/catalog/santos.json` que San Juan Bosco es la octava novena, después de San Juan Bautista. Archivo `data/san-juan-bosco.json`, SHA cotejado `d29106f8f293dfc1a54906eb14dc1cc4711402b6`; no se modificó.
- Se cotejaron las nueve jornadas del JSON y se conservaron sus temas, títulos e intenciones.
- Se priorizaron escritos de Don Bosco: *Memorias del Oratorio* (fuente autobiográfica basada en manuscritos autógrafos), *El sistema preventivo* (autoría aceptada por la edición crítica aunque no se conserva borrador autógrafo) y el testamento espiritual autógrafo.
- Citas propuestas: Memorias del Oratorio (días 1, 2, 3 y 6); Marcos 10,14, El libro del Pueblo de Dios (día 4); Sistema Preventivo (día 5); testamento espiritual §303 y §299 (días 7 y 8, traducciones propias del italiano); lema «Da mihi animas, cetera tolle» y Génesis 14,21 (día 9).
- Se documentó que el lema proviene de Génesis 14,21 en su formulación latina tradicional; el rey de Sodoma habla a Abram y el texto de 1990 dice «Entrégame a las personas y quédate con los bienes». Don Bosco adoptó y reinterpretó la frase; no se presenta como una frase original suya ni como sentido literal del versículo.
- Se documentó que el sueño de los nueve años es un recuerdo autobiográfico narrado por Don Bosco y que las palabras citadas son parte del sueño, no una transcripción histórica independiente de una aparición.
- Se añadieron 9 fichas de fuentes a `fuentes.json`. Las traducciones, ediciones críticas y citas bíblicas quedan con derechos pendientes.
- Control literal: las nueve ubicaciones son distintas y no se encontraron coincidencias exactas con las 63 novenas estructuradas anteriores. El control semántico global contra las otras 111 novenas sigue pendiente.
- Se completaron nueve filas de matriz: `verificacion_documental = verificada`, `revision_editorial = por_revisar`, `estado_derechos = cita_por_evaluar`, `integracion_app = no_integrada`.
- Propuesta: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-JUAN-BOSCO.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-JUAN-BOSCO.md`.
- Avance al cierre: preparación estructural 72/1.071 (6,72%); propuestas aprobadas editorialmente 63/1.071 (5,88%; siete novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Juan Bosco: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- Siguiente paso: presentar la propuesta integral y esperar una sola aprobación global. No iniciar la novena novena hasta recibirla.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — aprobación de San Juan Bautista e inicio de San Juan Bosco

- El usuario aprobó integralmente las nueve jornadas de San Juan Bautista. Las nueve filas de matriz quedan `revision_editorial = aprobada_por_usuario`; derechos `cita_por_evaluar`; integración `no_integrada`.
- La octava novena según el orden maestro es San Juan Bosco (`data/san-juan-bosco.json`), inmediatamente después de San Juan Bautista en `data/catalog/santos.json`.
- Se leyó el JSON vigente de San Juan Bosco, SHA `d29106f8f293dfc1a54906eb14dc1cc4711402b6`; no se modificó.
- Avance actualizado: preparación estructural 72/1.071 (6,72%); propuestas aprobadas editorialmente 63/1.071 (5,88%; siete novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Juan Bautista: propuesta 9/9, aprobación 9/9, derechos pendientes 9/9, integración 0/9.
- San Juan Bosco queda como octava novena en curso. Se investigarán las nueve jornadas como una unidad y se presentará una sola propuesta integral para aprobación. No iniciar la novena siguiente hasta aprobación.
- PR #246 permanece abierto, draft y sin fusionar. No fusionar sin autorización expresa.

### 2026-12-31 — propuesta integral de San Juan Bautista preparada

- Se confirmó en el catálogo maestro que San Juan Bautista es la séptima novena de `santos.json`, después de San Ignacio de Loyola. Archivo `data/san-juan-bautista.json`, SHA cotejado `9333d71a49bb08bc30e7b42dc8d25ffe9bbd1ca2`; el JSON no se modificó.
- Se cotejaron las nueve jornadas del JSON y se respetaron sus temas, títulos e intenciones.
- No se conocen escritos propios conservados de Juan Bautista. No se inventan frases ni se le atribuyen textos del ángel, del narrador evangélico o de Jesús.
- Se propusieron nueve pasajes distintos de `El libro del Pueblo de Dios` (traducción argentina, 1990): Lucas 1,16; Lucas 1,80; Lucas 3,8; Mateo 3,14; Juan 3,30; Marcos 6,18; Marcos 6,29; Juan 1,7; Mateo 11,11. Se identificó el hablante o naturaleza narrativa de cada pasaje.
- Se consultaron los textos bíblicos de Vatican.va, la audiencia general de Benedicto XVI del 29 de agosto de 2012, el pasaje de Flavio Josefo `Antigüedades judías` 18.116–119 y referencias académicas sobre las fuentes de Juan Bautista.
- Se dejó constancia de que Josefo ofrece una explicación del motivo de la ejecución distinta del relato evangélico; no se armonizan artificialmente ambas versiones.
- Control literal: las nueve referencias no repiten entre sí y no se encontraron coincidencias exactas con las 54 jornadas estructuradas anteriores. El control semántico global contra las otras 112 novenas sigue pendiente.
- Se completaron nueve filas de matriz: `verificacion_documental = verificada`, `revision_editorial = por_revisar`, `estado_derechos = cita_por_evaluar`, `integracion_app = no_integrada`.
- Se añadieron 12 fichas de fuentes a `fuentes.json`. La edición bíblica consultada identifica Copyright © Libreria Editrice Vaticana; derechos de reproducción pendientes. No integrar ni publicar.
- Propuesta: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-JUAN-BAUTISTA.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-JUAN-BAUTISTA.md`.
- Avance al cierre: preparación estructural 63/1.071 (5,88%); propuestas aprobadas editorialmente 54/1.071 (5,04%; San José, San Antonio, San Agustín, San Benito, San Francisco y San Ignacio); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Juan Bautista: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- Siguiente paso: presentar propuesta integral y esperar aprobación global. No iniciar la octava novena hasta recibirla.
- PR #246 permanece abierto, draft y sin fusionar. No se fusiona sin autorización expresa.

### 2026-12-31 — aprobación editorial de San Ignacio e inicio de San Juan Bautista

- Se confirmó en el catálogo maestro que San Ignacio de Loyola es la sexta novena del recorrido de `santos.json`, después de San Francisco de Asís. Archivo `data/san-ignacio-de-loyola.json`, SHA cotejado `0e3516eaf1f366e47bf8add3fa2926f68c932599`; el JSON no se modificó.
- Se cotejaron las nueve jornadas del JSON: deseo de una vida grande, herida, conversión, peregrino, Ejercicios, compañeros, misión, encontrar a Dios en todas las cosas y amar y servir.
- El usuario aprobó integralmente las nueve jornadas de San Ignacio de Loyola. Las nueve filas de matriz quedan `revision_editorial = aprobada_por_usuario`; derechos `cita_por_evaluar` e integración `no_integrada`.
- Se preparó propuesta integral con nueve ubicaciones distintas: `Autobiografía` §§1, 2, 8, 35 y 85; `Ejercicios Espirituales` Anotación 1, [235] y [233]; Carta 24 al P. Nicolás Bobadilla, apartado 5.º (Roma, 1543).
- Se precisó que la `Autobiografía` es un relato oral de Ignacio recogido por Luis Gonçalves da Câmara en 1553–1555 y transmitido en tercera persona; no es un texto escrito directamente por Ignacio. La edición digital consultada (Bastero Monserrat, 2022) declara CC BY-NC-ND 4.0.
- Se cotejaron los `Ejercicios Espirituales` en la transcripción española difundida por Loyola Global y una transcripción digital del texto autógrafo. No se identificó licencia de reutilización para la transcripción española consultada.
- La carta a Bobadilla se cotejó en `Obras completas de San Ignacio de Loyola`, ed. Ignacio Iparraguirre, Madrid, 1963, vol. III, carta 24, pp. 658–662; Epp. 1, 277–282. El fragmento sobre la corrección fraterna está en el apartado 5.º, p. 660.
- Se consultaron como fuentes oficiales de contexto la audiencia general de Francisco del 7 de septiembre de 2022 y páginas institucionales de la Compañía de Jesús sobre San Ignacio y la espiritualidad de encontrar a Dios en todas las cosas.
- Control literal: las nueve citas/ubicaciones no repiten entre sí y no se encontraron coincidencias literales exactas con las 45 jornadas estructuradas anteriores. El control semántico global contra las otras 113 novenas sigue pendiente.
- Se completaron nueve filas de la matriz para San Ignacio con fuente, ubicación, texto, edición, justificación, reflexión, pregunta, control de repetición y advertencias. Estados: `verificacion_documental = verificada`, `revision_editorial = por_revisar`, `estado_derechos = cita_por_evaluar`, `integracion_app = no_integrada`.
- Se añadieron seis fichas de fuentes a `fuentes.json`. Los derechos de la edición autobiográfica, la transcripción de los Ejercicios y la edición moderna de las cartas permanecen pendientes. No integrar ni publicar.
- Propuesta: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-IGNACIO-DE-LOYOLA.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-IGNACIO-DE-LOYOLA.md`.
- Avance al cierre: preparación estructural 54/1.071 (5,04%); propuestas aprobadas editorialmente 45/1.071 (4,20%; San José, San Antonio, San Agustín, San Benito y San Francisco); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Ignacio: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- Orden confirmado en `data/catalog/santos.json`: la séptima novena es San Juan Bautista (`data/san-juan-bautista.json`). Se leyó el JSON vigente, SHA `9333d71a49bb08bc30e7b42dc8d25ffe9bbd1ca2`; no se modificó.
- Avance tras aprobación: preparación estructural 63/1.071 (5,88%); propuestas aprobadas editorialmente 54/1.071 (5,04%; seis novenas); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Ignacio: propuesta 9/9, aprobación 9/9, derechos pendientes 9/9, integración 0/9.
- San Juan Bautista queda como séptima novena en curso. La propuesta integral de sus nueve jornadas se presentará en una sola entrega. No iniciar la octava hasta aprobación.
- PR #246 permanece abierto, draft y sin fusionar. No se fusiona sin autorización expresa.

### 2026-12-31 — aprobación editorial de San Francisco de Asís; inicio de San Ignacio de Loyola

- El usuario aprobó integralmente las nueve jornadas de San Francisco de Asís. Las nueve filas de la matriz quedan `revision_editorial = aprobada_por_usuario`; se mantienen `estado_derechos = cita_por_evaluar` e `integracion_app = no_integrada`.
- La aprobación editorial no resuelve derechos ni autoriza integración o publicación. El JSON `data/san-francisco-de-asis.json` permanece sin cambios.
- Se verificó el PR #246: abierto, draft, sin fusionar; rama `audit/lecturas-diarias-matriz-base`, head `a36d3480c3e6a7b603c20dc3ebdb7444e9e75546`.
- Orden del catálogo maestro `data/catalog/santos.json`: la sexta novena es **San Ignacio de Loyola**, archivo `data/san-ignacio-de-loyola.json`. Se leyó el JSON vigente (SHA `0e3516eaf1f366e47bf8add3fa2926f68c932599`), con nueve jornadas. No se modificó.
- Avance tras la aprobación: preparación estructural 54/1.071 (5,04%); propuestas aprobadas editorialmente 45/1.071 (4,20%; San José, San Antonio, San Agustín, San Benito y San Francisco); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Francisco: propuesta 9/9, aprobación 9/9, derechos pendientes 9/9, integración 0/9.
- San Ignacio queda como la sexta novena en curso. La siguiente entrega al usuario será la propuesta integral de sus nueve jornadas; no se harán aprobaciones parciales.
- Se mantienen las reglas: Biblia únicamente `El libro del Pueblo de Dios` (1990); escritos auténticos y fuentes eclesiales con referencia exacta; advertencia visible donde los derechos estén pendientes; no modificar JSON ni publicar contenido sin resolver derechos; no fusionar PR #246 sin autorización expresa.

### 2026-12-31 — propuesta integral de San Francisco de Asís preparada

- Se confirmó en el catálogo maestro que San Francisco de Asís es la quinta novena del recorrido de `santos.json`, después de San Benito Abad.
- Se leyó `data/san-francisco-de-asis.json` (SHA `ca99e8d12510e72fc2026a10c9d74d0f6ae5aa6a`) y se cotejaron sus nueve jornadas. El JSON de aplicación permanece sin cambios.
- Se preparó propuesta integral con nueve citas diferenciadas, priorizando escritos propios: Oración ante el Crucifijo (con reserva de atribución/transmisión); *Testamento* §§1–3 y §23; *Regla bulada* I,1; *Admoniciones* XXVII §3, XXIV y VI §§1–2; *Cántico del Hermano Sol* §§3–4; *Alabanzas del Dios Altísimo*, forma A, §4.
- Se consultaron las transcripciones del corpus en Directorio Franciscano, notas de CapDox, la edición crítica de Kajetan Esser, un comentario de Esser sobre Admoniciones XXIII–XXVI, la audiencia de Benedicto XVI del 27 de enero de 2010 y una síntesis histórica de la Universidad de Turín.
- Se documentaron cautelas: la oración ante el Crucifijo es una atribución de tradición manuscrita y no se afirma que la escena de San Damián sea registro contemporáneo; la *Admonición* XXIV tiene variantes de transmisión; el Cántico es vernáculo umbro y la traducción española consultada no identifica traductor/edición; la *Verdadera y perfecta alegría* no se usa como si fuera escrito autobiográfico directo, pues se transmite como relato atribuido a fray Leonardo.
- La matriz tiene nueve filas para San Francisco, días 1–9, con tema/título/intención del JSON, enfoque, cita, obra, ubicación, procedencia, reflexión, pregunta, contexto y controles. Las nueve tienen `verificacion_documental = verificada`, `revision_editorial = por_revisar`, `estado_derechos = cita_por_evaluar`, `integracion_app = no_integrada`.
- No se detectaron coincidencias literales de las nueve citas/ubicaciones con las 36 jornadas estructuradas anteriores. El control semántico global contra las otras 83 novenas sigue pendiente.
- Se añadieron seis fuentes a `fuentes.json`, que pasa a 50 IDs únicos. La propuesta está en `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-FRANCISCO-DE-ASIS.md`; el análisis en `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-FRANCISCO-DE-ASIS.md`.
- Derechos: las transcripciones, ediciones y traducciones modernas requieren evaluación. Las nueve filas permanecen `cita_por_evaluar`; no integrar ni publicar hasta resolver permisos, excepciones, atribución y compatibilidad con CC BY-NC-SA 4.0 del proyecto.
- San Benito Abad: aprobación editorial registrada en nueve filas; derechos siguen pendientes e integración no realizada.
- Avance verificado tras este cotejo: preparación estructural 45/1.071 (4,20%); propuestas aprobadas editorialmente 36/1.071 (3,36%; San José, San Antonio, San Agustín y San Benito); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Francisco: propuesta 9/9, aprobación 0/9, derechos pendientes 9/9, integración 0/9.
- PR #246 se mantiene abierto, draft y sin fusionar. Rama `audit/lecturas-diarias-matriz-base`, base `main`.
- Siguiente paso: presentar la propuesta completa de San Francisco de Asís y esperar una sola aprobación global. No iniciar la sexta novena hasta recibirla.

### 2026-12-31 — San Benito aprobado; inicio de San Francisco de Asís

- El usuario aprobó integralmente las nueve jornadas de San Benito Abad. Las nueve filas de la matriz quedan `revision_editorial = aprobada_por_usuario`; derechos `cita_por_evaluar` e integración `no_integrada`.
- No se modificó `data/san-benito-abad.json`; la aprobación editorial no despeja derechos ni autoriza integración/publicación.
- Orden del catálogo `data/catalog/santos.json`: San Francisco de Asís es el siguiente registro después de San Benito. Archivo `data/san-francisco-de-asis.json`, SHA leído `ca99e8d12510e72fc2026a10c9d74d0f6ae5aa6a`.
- Se cotejaron las nueve jornadas del JSON y se identificó su progresión temática: búsqueda, conversión, Evangelio, pobreza evangélica, fraternidad, paz, creación, cruz, alegría y legado. Se priorizarán escritos auténticos de Francisco: *Testamento*, *Regla bulada* y *Cántico de las criaturas*, junto con fuentes eclesiales y franciscanas para el contexto.
- PR #246 sigue abierto, draft y sin fusionar. Head comprobado antes de esta actualización: `e66b71ef3ef8dc67d8a4fedae397921e65418869`; rama `audit/lecturas-diarias-matriz-base`, base `main`.
- Avance estructural tras San Benito: 36/1.071 (3,36%). Propuestas aprobadas editorialmente: 36/1.071 (3,36%; San José, San Antonio, San Agustín y San Benito). Auditoría completa: 0/1.071 (0,00%). Novenas completamente cerradas: 0/119 (0,00%).
- Siguiente paso: cotejar fuentes primarias de San Francisco, desarrollar las nueve jornadas y documentar derechos y repeticiones; presentar una única propuesta integral y esperar aprobación.

### 2026-12-31 — propuesta integral de San Benito Abad preparada

- Se confirmó en el catálogo maestro que San Benito Abad es la cuarta novena publicada de `santos.json`, después de San José, San Antonio de Padua y San Agustín de Hipona.
- Se leyó el JSON vigente `data/san-benito-abad.json` (SHA `4689026c4332627d4cfee2d121895e84c3487781`) y se cotejaron los nueve días. Se completaron los nueve registros de matriz con tema, título e intención según el JSON, más enfoque, fuente, cita, ubicación, reflexión, pregunta y control de repetición.
- Se priorizó el escrito auténtico de San Benito, la `Regla de los monjes`, para las nueve jornadas. Se cotejaron pasajes latinos en *Regula Benedicti Library*, versión 1.2, editada por Brian Junyor: cap. 58 §7; cap. 6 §6; cap. 7 §12; cap. 72 §§3–5; Prólogo §45; cap. 48 §§1–2; cap. 3 §3; cap. 4 §73; Prólogo §§49–50.
- Se consultó el libro II de los `Diálogos` de Gregorio Magno y la audiencia general de Benedicto XVI del 9 de abril de 2008. Se documentó que los `Diálogos` son fuente hagiográfica principal, no biografía moderna; los episodios extraordinarios se presentan como tradición y no como hechos independientemente probados.
- Se redactó la propuesta integral de nueve jornadas en `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-BENITO-ABAD.md` y el análisis en `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-BENITO-ABAD.md`. Se añadieron tres fichas de fuente a `fuentes.json` (44 IDs únicos).
- Control de repetición: las nueve citas son distintas dentro de la novena y no coinciden literalmente con las 27 jornadas previamente estructuradas. El control semántico global contra las otras 92 novenas sigue pendiente; no se declara auditoría transversal completa.
- Derechos: la fuente identifica CC BY 4.0 para su edición y contribuciones; páginas de la versión 1.1 declaran el latín histórico de dominio público. El alcance exacto para la transcripción latina de la versión 1.2 y las traducciones españolas propias debe verificarse. Las nueve filas permanecen `estado_derechos = cita_por_evaluar`. No integrar ni publicar hasta resolverlo.
- Las nueve filas de San Benito tienen `verificacion_documental = verificada`, `revision_editorial = por_revisar`, `integracion_app = no_integrada`. El JSON de la aplicación no se modificó.
- PR #246 verificado después de las escrituras: abierto, draft, no fusionado, base `main`; rama `audit/lecturas-diarias-matriz-base`; head inmediatamente antes de guardar esta actualización `151dfdce352b5e0218689f0d1c820e992dc16b8e`. El commit de esta actualización pasa a ser el nuevo head de la rama. Commits de esta sesión: matriz San Agustín `03c27f28cde16438c8e4546cbf37d6d95f0e7d33`; bitácora de aprobación `aba1505f842019100a85dcf607a105ddd46afe97`; matriz San Benito `a92fb87c6e16a9916511cf9a1dfbe280f58aa221`; fuentes `99a7fc4464bc8d812353f50df355b4199941a655`; propuesta `39af8d3c31e129a2a6ceeb2224dc0b4121a5d2a0`; análisis `e7132a44b9952fac1d6b82a7a52fe429d61951dc`.
- Avance verificado: preparación estructural 36/1.071 (3,36%); propuestas aprobadas editorialmente por el usuario 27/1.071 (2,52%; San José, San Antonio y San Agustín), indicador separado que no equivale a auditoría completa; auditoría editorial completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Benito: propuesta documentada 9/9; aprobación editorial 0/9; derechos pendientes 9/9; integración 0/9.
- Siguiente paso: presentar al usuario la propuesta completa de San Benito Abad y esperar una sola aprobación global. No iniciar San Francisco de Asís hasta recibirla.

### 2026-12-31 — aprobación editorial de San Agustín y comienzo de San Benito

- El usuario aprobó integralmente las nueve jornadas de San Agustín de Hipona. Las nueve filas de `matriz-lecturas.csv` quedan con `revision_editorial = aprobada_por_usuario`; se mantienen `estado_derechos = cita_por_evaluar` e `integracion_app = no_integrada`.
- No se modificó `data/san-agustin-de-hipona.json`; la aprobación editorial no resuelve derechos ni autoriza integración/publicación.
- Verificación de catálogo: San Agustín es el tercer registro del recorrido de `santos.json`; el siguiente es **San Benito Abad**, cuarto, con archivo `data/san-benito-abad.json`.
- Estado real consultado: PR #246 abierto, draft, no fusionado, base `main`; rama `audit/lecturas-diarias-matriz-base`; head confirmado `e62b49d6a298e7addc104e14cacf7206edcab59e` (`audit: completar fuente primaria de Confesiones VIII`). El commit y estado del PR se consultaron antes de escribir.
- San Benito se inicia como siguiente novena. Su JSON vigente fue leído (SHA `4689026c4332627d4cfee2d121895e84c3487781`); contiene nueve días, escritos propios pertinentes en la `Regla de los monjes` y fuentes hagiográficas en los `Diálogos` de Gregorio Magno. No se ha modificado el JSON ni se ha iniciado aún la propuesta de citas.
- Avance estructural confirmado hasta San Agustín: 27/1.071 (2,52%). Propuestas aprobadas editorialmente por el usuario: 27/1.071 (2,52%; San José, San Antonio y San Agustín), indicador de aprobación editorial que no equivale a auditoría completa. Auditoría editorial completa: 0/1.071 (0,00%). Novenas completamente cerradas: 0/119 (0,00%). San Benito: 0/9 jornadas aprobadas; derechos e integración pendientes.
- Siguiente paso: cotejar las nueve jornadas de San Benito contra su JSON y la matriz, investigar la Regla y las fuentes primarias/eclesiales, verificar cada candidata y sus derechos, y elaborar una sola propuesta integral antes de solicitar aprobación.

### 2026-12-31 — aprobación editorial de San Antonio y propuesta integral de San Agustín

- El usuario aprobó integralmente la propuesta de San Antonio de Padua. Sus nueve filas de matriz quedaron con `revision_editorial = aprobada_por_usuario`; derechos `cita_por_evaluar`; integración `no_integrada`. No se modificó el JSON de San Antonio.
- Se confirma que San Agustín de Hipona es la tercera novena del catálogo `santos.json`; archivo `data/san-agustin-de-hipona.json`, SHA original `f0708bcfcae34bb02a700147f08902b72b99cbcd`.
- Se cotejaron las nueve jornadas del JSON y se completaron sus nueve filas de la matriz con estructura, fuentes, ubicaciones, textos, reflexiones, preguntas, control de repetición y estados.
- Se investigó el corpus auténtico de Agustín y se seleccionaron cinco pasajes de `Confesiones`, un sermón (`Sermo 340,1`) y un comentario bíblico (`In Epistolam Ioannis ad Parthos`, Tractatus VII,8). Se localizaron en original latino y se prepararon traducciones españolas propias de trabajo.
- Se cotejaron tres referencias bíblicas en `El libro del Pueblo de Dios` (1990): Proverbios 2,1-6; Romanos 13,13-14; 2 Corintios 4,16-18. No se transcriben los versículos completos; las paráfrasis se identifican como tales.
- Se usaron las audiencias de Benedicto XVI de enero y febrero de 2008 como fuentes oficiales de contexto biográfico, del corpus y del proceso de conversión. `Lumen gentium` 32 corrobora la cita de Sermo 340,1.
- Se documentaron advertencias de contexto: «tolle lege» es la interpretación de Agustín de un episodio que narra; la cita sobre Mónica no es una frase de ella y no debe utilizarse para justificar violencia o sometimiento; «dilige et quod vis fac» debe mostrarse con su contexto y no como licencia para actuar por capricho; la interioridad no reduce a Dios a una parte del yo.
- No se detectaron coincidencias exactas en las búsquedas de código para las nuevas citas y referencias. El control semántico global con las otras 116 novenas sigue pendiente.
- Derechos: edición/transcripción patrística y traducciones propias pendientes; derechos de la traducción bíblica pendientes. Todas las filas de San Agustín mantienen `estado_derechos = cita_por_evaluar`, `revision_editorial = por_revisar`, `integracion_app = no_integrada`.
- Propuesta completa: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-AGUSTIN-DE-HIPONA.md`. Análisis: `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-AGUSTIN-DE-HIPONA.md`.
- El JSON `data/san-agustin-de-hipona.json` no se modificó. No se integró contenido ni se ejecutaron pruebas de PWA. No iniciar San Benito hasta aprobación global de San Agustín.
- PR #246 permanece abierto, en borrador y sin fusionar.

**Avance al cierre:** preparación estructural 27/1.071 (2,52%); propuestas aprobadas editorialmente 18/1.071 (1,68%; San José y San Antonio); auditoría completa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Agustín: estructura 9/9; propuesta 9/9; aprobación 0/9; derechos pendientes 9/9; integración 0/9.


### 2026-12-31 — aprobación editorial de San Antonio y comienzo de San Agustín

- El usuario aprobó integralmente la propuesta de San Antonio de Padua. Las nueve filas de la matriz pasan a `revision_editorial = aprobada_por_usuario`; mantienen `estado_derechos = cita_por_evaluar` y `integracion_app = no_integrada`.
- La aprobación no concede permiso de reproducción ni autoriza integración. No se modificó `data/san-antonio-de-padua.json`.
- Se inicia la tercera novena según el orden del catálogo maestro: **San Agustín de Hipona**, `data/san-agustin-de-hipona.json`. El archivo vigente fue leído y su SHA es `f0708bcfcae34bb02a700147f08902b72b99cbcd`; no modificar hasta la aprobación y despeje de derechos.
- El flujo acordado se mantiene: completar investigación y propuesta de los nueve días antes de mostrar el resultado; no presentar avances parciales ni solicitar aprobaciones por jornada. Solo se detiene para aclarar un impedimento documental material.
- San Agustín dejó un corpus amplio de escritos auténticos, entre ellos `Confesiones`, `De doctrina christiana` y `La ciudad de Dios`. La investigación priorizará textos primarios, con edición/ubicación exactas, y fuentes oficiales para contexto biográfico.
- Avance estructural previo: 18/1.071 (1,68%). Al registrar San Agustín habrá que actualizar el recuento únicamente después de cotejar sus nueve temas, títulos e intenciones con el JSON.
- Auditoría editorial aprobada: San José 0/9 auditoría completa (solo aprobación editorial) y San Antonio 0/9 auditoría completa, derechos pendientes. Total global continúa 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%).

### 2026-12-31 — propuesta integral de San Antonio de Padua preparada

- Se confirmó en el catálogo `data/catalog/santos.json` que San Antonio es la segunda novena publicada; archivo de contenido `data/san-antonio-de-padua.json`.
- Se releyeron las nueve jornadas del JSON vigente y se confirmó su SHA `680512b75bb0803d3cc3142409f116e9aa314e53`. No se modificó el JSON.
- Se verificó que San Antonio dejó escritos auténticos: los `Sermones dominicales y festivos`, en latín medieval. Se consultaron la Basílica Pontificia de San Antonio y el Centro Studi Antoniani.
- Se localizó y cotejó el texto latino `Anima fidei, caritas, quae ipsam vivificat, qua amissa fides moritur` en `Dominica X post Pentecosten`, §6, PDF p. 4. Se preparó una traducción española propia de trabajo. Benedicto XVI remite al paralelo en `Sermones Dominicales et Festivi II`, Messaggero, Padua 1979, p. 37.
- Se consultó la audiencia de Benedicto XVI del 10-02-2010 como fuente secundaria oficial para la enseñanza antoniana sobre oración, predicación, caridad y pobreza.
- Se verificaron las nueve referencias bíblicas propuestas en la única edición autorizada: `El libro del Pueblo de Dios` (traducción argentina, 1990): Dt 4,29-31; 2 Tim 3,14-17; Mc 1,17-18; Prov 3,5-6; Rom 10,14-15; 2 Tim 2,2; 1 Tes 5,17-18; 1 Jn 3,17-18; 2 Tes 3,13. No se transcriben aquí los versículos completos; la propuesta distingue paráfrasis editorial de cita literal.
- La biografía oficial de la Basílica corrige un dato del JSON: Antonio llegó a Marruecos, enfermó gravemente y el barco de regreso fue llevado a Sicilia por vientos contrarios. La propuesta evita afirmar que el episodio prueba una intervención sobrenatural específica.
- Se completó la propuesta de nueve jornadas con progresión espiritual, fuentes, reflexiones, preguntas, intenciones, oraciones y acciones: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-ANTONIO-DE-PADUA.md`.
- Se completaron las nueve filas de San Antonio en la matriz con enfoques, fuentes, ubicaciones, paráfrasis claramente identificadas, reflexiones, preguntas, control de repetición y estados. Las nueve quedan como propuesta pendiente de aprobación; derechos `cita_por_evaluar`; integración `no_integrada`.
- Se amplió `fuentes.json` con las nueve referencias bíblicas, los sermones primarios consultados, la audiencia pontificia y la biografía oficial.
- Control de repeticiones: las nueve referencias son distintas entre sí; la búsqueda de código no devolvió coincidencias exactas en los resultados consultados. No se declara ausencia global de duplicados porque las otras 118 novenas aún no tienen todas sus citas y reflexiones registradas en la matriz.
- Derechos: traducción bíblica pendientes; edición/transcripción digital de los Sermones pendiente; traducción española propia pendiente de revisión filológica. Ningún texto se integra ni se declara libre o autorizado.
- No se ha modificado `data/san-antonio-de-padua.json`, no se ha integrado contenido en la PWA y no se ha iniciado la tercera novena. Se espera una sola aprobación global del usuario.
- PR #246 permanece abierto, draft y sin fusionar.

**Estado de avance al cierre:** preparación estructural 18/1.071 (1,68%); auditoría editorial completamente aprobada 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%). San Antonio: estructura cotejada 9/9; propuesta presentada 9/9; jornadas aprobadas 0/9; derechos pendientes 9/9; integración 0/9.

### Acuerdo operativo actualizado — 2026-12-31

- El usuario solicitó un flujo más dinámico: trabajar una novena completa por ciclo y presentar en una sola entrega el resultado final de las citas de sus nueve días.
- Investigar en paralelo dentro de la novena (nueve jornadas), no procesar novenas diferentes en paralelo ni pedir aprobaciones diarias.
- Actualizar matriz y fuentes de manera incremental durante la investigación para evitar repetir trabajo.
- Entregar una sola propuesta final con todas las citas de cada día, texto, atribución, referencia, contexto, verificación y derechos; acompañar con control de repeticiones y porcentajes.
- Tras una sola aprobación global, pasar a la siguiente novena en el orden del catálogo.
- La novena actual sigue siendo San Antonio de Padua. El análisis panorámico ya está documentado; continuar con cotejo de las nueve jornadas y preparación del paquete final, no volver a presentar el análisis parcial como entrega final.

### 2026-12-31 — aprobación editorial de San José y continuidad con San Antonio de Padua

- El usuario aprobó íntegramente la propuesta editorial de San José, con la instrucción de conservar el contenido tal como está propuesto.
- Se registra aprobación editorial del usuario en las nueve filas de San José (revision_editorial = aprobada_por_usuario). Esto no equivale a aprobación para publicación ni a cierre de auditoría: los derechos de la edición bíblica siguen pendientes y las citas no se integran en la PWA.
- Se añadió junto a cada una de las nueve citas de la propuesta la advertencia DERECHOS PENDIENTES; confirmar titular y condiciones de reproducción de la edición exacta de El libro del Pueblo de Dios (traducción argentina, 1990), y resolver si se solicita permiso o procede una cita limitada tras revisión jurídica. La estrategia de mostrar notas por cita, menú central de fuentes/permisos o una combinación se decidirá al completar las 119 novenas.
- No se alteró el texto aprobado ni se modificó data/san-jose.json.
- Según el orden real de data/catalog/santos.json, la siguiente novena es San Antonio de Padua (san-antonio-de-padua), archivo data/san-antonio-de-padua.json.
- Se cotejaron contra el JSON los temas, títulos e intenciones de sus nueve jornadas y se completaron esas 27 celdas en la matriz. Además, se completó el diagnóstico panorámico de la progresión y redundancias, se identificó su corpus auténtico (Sermones dominicales y festivos) y se registraron las fuentes primarias/institucionales y una candidata de cita propia. La propuesta de nueve jornadas, las citas definitivas, el control global de duplicados y los derechos siguen pendientes.
- La matriz mantiene separados los estados de aprobación editorial, derechos e integración.
- Porcentajes verificados tras completar la estructura de San Antonio: auditoría editorial cerrada 0/1.071 (0,00%); novenas completamente cerradas 0/119 (0,00%); San José 0/9 jornadas con auditoría completa (0,00%); preparación estructural 18/1.071 (1,68%). Faltan 1.071 jornadas de auditoría editorial, 119 novenas completas y 1.053 filas de preparación estructural.

# Estado actual — Auditoría de lecturas y reflexiones

### 2026-12-31 — revisión literal global de reflexiones, preguntas y acciones

- Se amplió la búsqueda en el repositorio principal para las frases representativas de las nueve reflexiones, preguntas y acciones propuestas.
- Se detectaron preguntas repetidas en los días 6 y 7 y expresiones/acciones coincidentes en los días 2, 4, 5, 7 y 8. Se reescribieron y se volvieron a buscar; las frases finales revisadas no devolvieron coincidencias literales en otras novenas.
- Se revisaron falsos positivos por subcadenas y resultados contextuales. Las coincidencias literales de referencias que sí eran duplicados (Mt 2,14 y Lc 2,51-52 en Divino Niño Jesús) ya habían sido sustituidas por Mt 2,21 y Lc 2,41.
- Se actualizaron la propuesta editorial y la matriz para registrar el control literal; commits `9ebf8e6699decad34677ba83e13115d7e6d4bd58` y `c2247c104778107c8e4656d5c5ff1a4a19fb63dc`.
- Resultado: sin coincidencias literales detectadas en las frases finales consultadas frente a las demás novenas. Esto no garantiza ausencia absoluta de similitud semántica; el criterio editorial de progresión también se aplicó dentro de San José.
- Derechos de la traducción bíblica siguen pendientes de confirmación/permiso; no se modifica el JSON ni se declara integración validada.
- Avance editorial aprobado: 0/1.071 (0,00%); novenas completas: 0/119 (0,00%); San José: 0/9 (0,00%); preparación estructural: 9/1.071 (0,84%).


### 2026-12-31 — control de repeticiones de citas y ajustes finales de la propuesta

- La búsqueda de referencias en los archivos del repositorio detectó que `Mateo 2,13-15` ya está utilizado en `data/divino-nino-jesus.json`; por tanto, la candidata Mateo 2,14 para San José se descartó y se sustituyó por Mateo 2,21.
- La búsqueda detectó que `Lucas 2,51-52` ya está utilizado en `data/divino-nino-jesus.json`; por tanto, la candidata Lucas 2,51 para San José se descartó y se sustituyó por Lucas 2,41.
- Se verificaron coincidencias aparentes por subcadenas antes de descartarlas: `Juan 1,19-34` no es Mateo 1,19; `Romanos 12,21` no es Mateo 2,21; `Mateo 25,31-46` no es Mateo 2,22.
- Las nueve referencias finales propuestas son: Mt 1,19; Mt 1,21; Mt 1,24; Lc 2,16; Mt 2,21; Lc 2,41; Mt 13,55; Mt 2,22; Sal 37,5. Las búsquedas no mostraron coincidencias exactas con otras novenas para estas referencias finales.
- Se actualizó la propuesta integral para reflejar los cambios de los días 5 y 6; commit `19263dbacaa979e9f0cca97fab92fb989ee5806a`.
- Se actualizó la matriz con Mateo 2,21 y Lucas 2,41 y se registraron los descartes; commit `9bd5909787d7a45ea019c463173ff33bff3ea706`.
- Se actualizó el registro de fuentes para reflejar los pasajes finales y los descartes; commit `cd9ef048e8522196dfe455f10af3be8e79e9eadd`.
- Se actualizó el análisis panorámico con el resultado del control de referencias; commit `1a860bafe549cba78229fe7e1399b8d0ec50cc93`.
- La comparación global de reflexiones y preguntas contra las demás novenas todavía no está completada. No se declara ausencia de duplicados de texto editorial en todo el catálogo.
- Derechos de la traducción bíblica siguen pendientes de confirmación/permiso; ninguna cita se integra en el JSON. La propuesta sigue pendiente de aprobación del usuario.
- Avance editorial aprobado: 0/1.071 (0,00%); novenas completas: 0/119 (0,00%); San José: 0/9 (0,00%); preparación estructural: 9/1.071 (0,84%).


### 2026-12-31 — proceso integral y propuesta completa de San José

- Por acuerdo con el usuario, se cambia el flujo operativo: completar análisis, evaluación, adaptación, selección de fuentes, revisión de pertinencia y no repetición y validación del conjunto antes de presentar una única propuesta de aprobación. No detenerse para pedir correcciones menores día por día.
- Se creó `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-SAN-JOSE.md`, con versión integral de las nueve jornadas: temas, títulos, virtudes, citas, vida, aprendizaje, reflexiones, preguntas, intenciones, oraciones y acciones. Commit inicial: `2860240d7a79893e7c4547a5c703aa40b6a229aa`.
- Se seleccionaron nueve pasajes bíblicos diferentes, cotejados en *El libro del Pueblo de Dios* (traducción argentina, 1990): Mt 1,19; Mt 1,21; Mt 1,24; Lc 2,16; Mt 2,14; Lc 2,51; Mt 13,55; Mt 2,22; Sal 37,5.
- Se cambió el día 8 a «El discernimiento — Elegir el camino con prudencia», pues Lc 2,19 se refiere a María. Se cambió el cierre del día 9 a esperanza e intercesión, con Sal 37,5.
- Se actualizaron las nueve filas de San José en la matriz con la propuesta, citas, reflexión, pregunta y estados. Commit: `fef6f5651f9f72a55bc6df921f2e65c4187f1645`. Verificación: 1.072 filas totales (encabezado + 1.071 datos), nueve filas de San José; las nueve citas figuran como documentalmente verificadas, derechos `cita_por_evaluar`, revisión editorial `por_revisar` e integración `no_integrada`.
- Se amplió el registro de fuentes con capítulos bíblicos y Salmo 37. Se detectó y corrigió un ID duplicado. Commits: `09db01ac354b24923c9f38c7bc42fe7ab154b615` y corrección `5a8c63964563b6c51cc76f50447727f2988baac1`. Registro final verificado: 10 fuentes, 10 IDs únicos.
- Se actualizó el análisis panorámico para remitir a la propuesta final; commit `831d34501728275545f8c830df703f0f5e5fa103`.
- **Derechos pendientes:** Vatican.va identifica copyright de LEV para la transcripción electrónica; materiales que usan la traducción de 1990 identifican copyright de LEV; otras ediciones posteriores identifican también a Fundación Palabra de Vida y Editorial Verbo Divino. No se ha confirmado el titular/permiso específico para los extractos propuestos. La Ley colombiana 23/1982, art. 31, permite citas necesarias bajo condiciones, pero no crea un límite universal de palabras ni una licencia automática.
- **Duplicados globales pendientes:** las nueve referencias y citas propuestas no se repiten entre sí. No se declara completada la comparación contra las otras 118 novenas porque sus campos de citas y reflexiones no están todavía en la matriz; la búsqueda de código de GitHub no devolvió resultados y no sirve como prueba de ausencia.
- No se modificó `data/san-jose.json`; no se integró ninguna cita ni se validó la interfaz. La propuesta queda para aprobación del usuario; la publicación requiere resolver derechos y completar el control global de duplicados.
- Avance editorial aprobado: 0/1.071 (0,00%); novenas completas: 0/119 (0,00%); San José: 0/9 (0,00%); preparación estructural: 9/1.071 (0,84%).


> **Bitácora operativa.** Actualizar este archivo al terminar cada sesión de trabajo y después de cada avance persistente relevante. Los datos de esta bitácora son una referencia de continuidad: antes de actuar, comprobar siempre GitHub y los archivos reales.

### 2026-12-31 — análisis panorámico de San José y mapa preliminar de fuentes

- Verificados nuevamente PR #246 (abierto, draft, no fusionado), rama `audit/lecturas-diarias-matriz-base` y head `5a5b033c5ca651ce9cbec804e77bdb3c6f13e01d` antes de iniciar.
- Leído íntegramente el contenido de `data/san-jose.json`: nueve jornadas; cotejados los campos estructurales de la matriz.
- Completado el diagnóstico panorámico: hilo conductor propuesto y función diferenciada para cada jornada. Se detectaron solapamientos entre días 1–3, 4–5 y 6–7; el día 8 requiere corregir el fundamento porque Lucas 2,19 se refiere a María, no a José; el día 9 debe cerrar con síntesis y compromiso, no repetir las jornadas.
- Construido un mapa preliminar de fuentes para los nueve días. Se localizaron fuentes oficiales: El libro del Pueblo de Dios en Vatican.va, `Patris corde`, `Redemptoris custos` y una catequesis sobre San José trabajador.
- El mapa es una propuesta de investigación, no una aprobación de citas. Derechos, literalidad/contexto de cada pasaje, comparación global de duplicados y revisión editorial siguen pendientes.
- Se creó `docs/auditoria-lecturas/ANALISIS-INTEGRAL-SAN-JOSE.md` para conservar el diagnóstico y las fuentes candidatas; commit `d6abdc9fbec9aa8248a1efcab42d1fc3f4e9e242`, con ampliación posterior sobre el decreto histórico y derechos en `1f4025c053966a4e5edf3bf6cf2fdc40c53d7f23`.
- Se amplió `docs/auditoria-lecturas/fuentes.json` con fuentes bíblicas, magisteriales e históricas localizadas; commit `a9fe408dac1a07b8a511b363c609dff609b49696`. El registro se verificó en GitHub con nueve fuentes.
- Se actualizó esta bitácora para reflejar el diagnóstico; commit `ac3f128f240f35301534663e6beefe5e6630fbb3`. No se modificó `data/san-jose.json`, no se integró ninguna cita y no se marcó ninguna jornada como aprobada.
- Avance verificado: auditoría editorial 0/1.071 (0,00%); novenas completas 0/119 (0,00%); San José 0/9 (0,00%); preparación estructural 9/1.071 (0,84%).

## 1. Estado general

- Proyecto: Amigos del Cielo (PWA).
- Trabajo: auditoría de lecturas, citas, reflexiones y preguntas de oración.
- Alcance: 119 novenas ordinarias, 9 jornadas cada una (1.071 registros).
- Excluidas del esquema ordinario: Divina Misericordia y Novena de Aguinaldos.
- Estado editorial: **propuesta integral de San José preparada para aprobación; no aprobada ni integrada**.
- Las nueve filas de San José ya contienen temas, títulos e intenciones cotejados con su JSON vigente. La investigación y aprobación de citas, reflexiones y preguntas continúa pendiente.
- Las otras 118 novenas ordinarias conservan pendientes sus cotejos individuales.

## 2. Ubicación en GitHub

- Repositorio: `Pepealdana/Amigos_del_cielo_PWA`.
- Rama de trabajo: `audit/lecturas-diarias-matriz-base`.
- Pull Request: [#246 — docs: crear base de auditoría de lecturas diarias](https://github.com/Pepealdana/Amigos_del_cielo_PWA/pull/246).
- Destino del PR: `main`.
- Estado registrado al crear esta bitácora: PR abierto, draft, no fusionado.
- Último head verificado al completar la propuesta integral de San José: pendiente de refrescar después del commit de esta bitácora.
- Commit anterior conocido en la rama: `9c19a07c77acbcbf12335a967914121bcbaf77fb`.
- **Antes de continuar:** consultar PR #246 y confirmar head SHA actual. No asumir que el SHA anterior sigue siendo el último después de nuevas sesiones.

## 3. Archivos de control

En `docs/auditoria-lecturas/`:

- `INSTRUCCIONES-MAESTRAS.md`: documento rector obligatorio.
- `ESTADO-ACTUAL.md`: esta bitácora.
- `README.md`: propósito, alcance, criterios y método.
- `matriz-lecturas.csv`: matriz de trabajo de 1.071 jornadas.
- `schema-matriz.json`: definición de campos y estados.
- `fuentes.json`: registro de fuentes.
- `CONTROL-DE-CALIDAD.md`: lista de comprobación y criterio de cierre.

## 4. Inventario y orden de trabajo

Recorrer los catálogos maestros en este orden, respetando exactamente el orden de sus elementos:

1. `data/catalog/santos.json`
2. `data/catalog/beatos.json`
3. `data/catalog/maria.json`
4. `data/catalog/devociones.json`

No ordenar alfabéticamente ni reconstruir el orden de memoria. Inventario confirmado: primera novena San José (`san-jose`); última Santo Niño de Atocha (`santo-nino-de-atocha`). Verificar siempre el catálogo real antes de decidir el siguiente elemento.

## 5. Punto exacto de reanudación

- Novena que corresponde abordar primero: **San José** (`san-jose`).
- Estado de San José: **cotejo estructural inicial completado; auditoría editorial de citas todavía pendiente**.
- Días cotejados con el JSON vigente: 1–9. Se transcribieron a la matriz los temas, títulos e intenciones de cada jornada.
- Commit de matriz confirmado: `0e44bcefb3918bf91cb471d0ba262fb5826c5445`.
- Hallazgo registrado: el JSON de San José mezcla una declaración global Reina-Valera 1909 con metadatos diarios Torres Amat (edición de 1836). Ambas traducciones quedan descartadas como fuente para esta auditoría.
- **Regla bíblica vigente:** utilizar exclusivamente _El libro del Pueblo de Dios_ (traducción argentina, 1990), en la versión indicada por el usuario y consultada en Vatican.va: https://www.vatican.va/archive/ESL0506/_INDEX.HTM?hl=es-CO. Nunca usar Reina-Valera ni Torres Amat. Las citas bíblicas antiguas se reemplazarán durante la auditoría, jornada por jornada, después de cotejar el pasaje en la edición autorizada y evaluar los derechos. No basta con cambiar la etiqueta de traducción.
- No se ha modificado todavía `data/san-jose.json` para reemplazar citas bíblicas. Esa sustitución se realizará como parte de la auditoría documentada de cada jornada.
- Siguiente acción: revisar el mapa preliminar de nueve fuentes, verificar cada candidata en contexto y evaluar derechos; después proponer ajustes editoriales y documentar la arquitectura definitiva antes de editar el JSON.
- Guardar los cambios en GitHub mediante commits frecuentes en la rama de trabajo. Confirmar cada commit y actualizar esta bitácora.
- No fusionar PR #246 ni cambios posteriores a `main` sin revisión, validaciones y autorización explícita del usuario.

## 6. Decisiones y restricciones que deben conservarse

- La cita debe ser auténtica, pertinente y verificable; priorizar fuente primaria/oficial.
- No utilizar Reina-Valera ni Torres Amat. La única edición bíblica autorizada es _El libro del Pueblo de Dios_ (traducción argentina, 1990), consultada en Vatican.va en la URL registrada en las instrucciones maestras.
- Sustituir las citas antiguas de otras traducciones después de cotejarlas con la edición autorizada; no cambiar únicamente sus metadatos.
- Registrar edición/traducción, ubicación, procedencia, fecha y URL de verificación.
- Atribución no equivale a permiso. Evaluar derechos; no asumir dominio público por estar en una web eclesial.
- Reflexión original y pregunta concreta, específicas de la jornada.
- Controlar duplicados de citas y reflexiones en el conjunto de las novenas.
- Para advocaciones marianas, investigar la advocación específica; no reciclar frases marianas genéricas.
- No marcar como aprobada, integrada o validada una jornada sin evidencia de todos los controles.
- La matriz no actualiza automáticamente los JSON de la PWA. Cada cambio aprobado debe integrarse en el JSON y validarse por separado.
- No declarar una novena terminada hasta que sus nueve jornadas estén completas, revisadas e integradas.

## 7. Registro de sesiones y commits

### 2026-12-31 — cambio del método: auditoría integral por novena

- Por indicación del usuario, se adopta la novena completa como unidad principal de análisis. Se deja de trabajar mediante investigación aislada y secuencial de cada día.
- El nuevo procedimiento comienza con lectura integral de los nueve días, definición del hilo conductor y progresión espiritual, identificación de la función de cada jornada y detección de redundancias.
- Después se construye una arquitectura comparativa de fuentes y citas para los nueve días, con control de repeticiones interno y global. La verificación de literalidad, autoría, contexto y derechos se mantiene individual para cada cita.
- La novena se revisará de nuevo como conjunto antes de integrar y cerrar sus nueve jornadas.
- Se actualizaron INSTRUCCIONES-MAESTRAS.md, CONTROL-DE-CALIDAD.md y README.md para fijar el método.
- El trabajo previo del día 1 de San José queda como candidato preliminar, no aprobado. No se continúa aislando el día 1: el siguiente paso es analizar de manera panorámica los nueve días de San José y construir su mapa de progresión.
- Porcentajes al cierre: auditoría editorial aprobada 0/1.071 (0,00%); novenas completas 0/119 (0,00%); San José 0/9 (0,00%); preparación estructural 9/1.071 (0,84%).


### 2026-12-31 — criterios de autoría y seguimiento porcentual; inicio de San José

- Se confirmó nuevamente que PR #246 sigue abierto, draft y sin fusionar; rama audit/lecturas-diarias-matriz-base; head previo c170634711bd94b3ba5316d360f6a49e4b883f54.
- Se añadieron a las instrucciones maestras la prioridad de escritos auténticos del santo/beato, la obligación de documentar cuando no existan y la prohibición de inventar o atribuir frases sin evidencia.
- Se estableció que cada informe debe mostrar porcentajes, cantidades y pendientes, separando auditoría editorial aprobada de preparación estructural.
- Se verificó en el JSON de San José que los Evangelios no conservan discursos ni escritos suyos. La primera jornada trata «La justicia»; el texto bíblico actual procede de Torres Amat y debe sustituirse, no basta con cambiar sus metadatos.
- Para el día 1 se localizó en la edición obligatoria El libro del Pueblo de Dios el texto de Mateo 1,19: «José, su esposo, que era un hombre justo y no quería denunciarla públicamente, resolvió abandonarla en secreto». Se registra como candidata documental, no como jornada aprobada: derechos pendientes de evaluación, control global de duplicados pendiente, revisión editorial pendiente e integración aún no realizada. Fuente: https://www.vatican.va/archive/ESL0506/_PUB.HTM.
- Avance verificado al iniciar esta sesión: auditoría editorial aprobada: 0/1.071 = 0,00%; faltan 1.071 jornadas. Novenas completas: 0/119 = 0,00%; faltan 119. San José: 0/9 jornadas aprobadas = 0,00%; faltan 9. Preparación estructural: 9/1.071 = 0,84%; faltan 1.062 filas por cotejar en ese aspecto. Las nueve filas estructurales de San José no cuentan como auditoría editorial.
- Se registraron las fuentes bíblica y magisterial consultadas en fuentes.json; commit confirmado: ea489baccb8e93e7a2de48e03f9309845ae603f4.
- No se ha integrado ni aprobado todavía ninguna de las nueve jornadas de San José. No se modificó el JSON de la aplicación.
- Próximo paso: resolver derechos y completar controles del día 1; después continuar secuencialmente con los días 2–9.


Mantener las entradas nuevas en orden cronológico inverso. Registrar solo trabajo realmente realizado y confirmado.

### 2026-12-31 — creación de la base de continuidad

- Se creó `INSTRUCCIONES-MAESTRAS.md` en la rama de trabajo.
- Commit confirmado: `80b18fba98a53e7742e0da5f1a20c1ce0a03505a`.
- Se crea esta bitácora para registrar el punto de reanudación.
- No se ha iniciado la transcripción de temas/títulos/intenciones de San José ni la selección de citas.

### Antes de 2026-12-31 — base documental inicial

- PR #246 abierto como draft; no fusionado.
- La estructura inicial incluye README, matriz CSV, schema JSON, fuentes y control de calidad.
- La matriz se validó estructuralmente con 1.071 filas de datos, 119 identificadores y 9 días por novena.
- La matriz inicial no contiene todavía los temas, títulos e intenciones cotejados desde los JSON.



### 2026-12-31 — primer cotejo de San José

- Se verificó en `data/catalog/santos.json` que San José es el primer registro publicado y que su `sourceFile` es `data/san-jose.json`.
- Se leyó el JSON vigente en `main` y se cotejaron sus nueve días.
- Se completaron en las nueve filas de San José los campos `tema_dia`, `titulo_dia` e `intencion_dia` de la matriz.
- Commit de matriz confirmado: `0e44bcefb3918bf91cb471d0ba262fb5826c5445`.
- Hallazgo para revisar: el JSON tiene una contradicción entre `metadata.bibleTranslation` (Reina-Valera 1909) y `days[].bible.translation` (Torres Amat, edición de 1836). No se modificó el JSON; se debe resolver documentalmente antes de validar sus citas bíblicas.
- No se ha seleccionado ni aprobado ninguna cita nueva. Las nueve jornadas siguen pendientes de auditoría editorial.



### 2026-12-31 — fijación de la edición bíblica obligatoria

- Por instrucción expresa del usuario, se fijó como única edición bíblica autorizada _El libro del Pueblo de Dios_ (traducción argentina, 1990), en la versión consultada en Vatican.va: https://www.vatican.va/archive/ESL0506/_INDEX.HTM?hl=es-CO.
- Se prohibió expresamente usar Reina-Valera y Torres Amat como fuentes para las citas bíblicas de la auditoría.
- Se documentó que las citas bíblicas existentes de esas traducciones deberán reemplazarse jornada por jornada, cotejando el pasaje en la edición autorizada y evaluando derechos. No basta con cambiar la etiqueta de traducción.
- Se actualizaron INSTRUCCIONES-MAESTRAS.md, README.md y CONTROL-DE-CALIDAD.md.
- Commits confirmados: instrucciones maestras `2fac0ddae5c811ede58c394e55fca98b2b19f9eb`; README `371e2e95487180da9cca1c8752983a2607224ec5`; control de calidad `e107267f1dec97e3e9cc768ebc18f82c2a3de42e`.
- No se modificaron todavía los JSON de contenido ni se reemplazó ninguna cita: esa tarea queda pendiente de la auditoría de cada jornada.

## 8. Instrucción breve para abrir un chat nuevo

Copiar y pegar el siguiente texto sin modificar:

> Lee `docs/auditoria-lecturas/INSTRUCCIONES-MAESTRAS.md` y `docs/auditoria-lecturas/ESTADO-ACTUAL.md` del repositorio `Pepealdana/Amigos_del_cielo_PWA`. Verifica el estado real de GitHub, la rama y el último commit. Retoma el trabajo desde el siguiente paso registrado, respetando todos los criterios y sin repetir tareas ya completadas.

### Comportamiento esperado al recibir la instrucción

1. Leer ambos documentos desde GitHub; no depender de recuerdos ni resúmenes de chats anteriores.
2. Consultar el PR y verificar rama, estado, último commit y cambios reales.
3. Leer los archivos fuente necesarios para el siguiente paso.
4. Comparar la bitácora con el contenido real y corregir cualquier desfase antes de trabajar.
5. Explicar brevemente el punto confirmado y ejecutar el siguiente paso, sin pedir al usuario que vuelva a explicar el proyecto.
6. Si no se puede acceder a GitHub o verificar un dato, decirlo expresamente; nunca inventar ni fingir que se leyó.
7. Al cerrar la sesión, actualizar esta bitácora y confirmar el commit. Si no se pudo guardar, indicar claramente que el estado no quedó persistido.

---

**Última actualización registrada:** 2026-12-31.  
**Avance editorial aprobado:** 0/1.071 (0,00%); 1.071 pendientes.  
**Novenas completas:** 0/119 (0,00%); 119 pendientes.  
**San José:** propuesta editorial aprobada por el usuario 9/9; auditoría editorial completa 0/9 (0,00%), derechos pendientes e integración no realizada.  
**Preparación estructural:** 18/1.071 (1,68%); 1.053 pendientes.  
**Siguiente paso:** verificar pasajes propios de los Sermones y fuentes bíblicas no repetidas; después elaborar la propuesta editorial integral de San Antonio de Padua.


### 2026-12-31 — Preparación documental del bloque 10 (novenas 59–61)

- Aprobación del usuario del bloque 9 recibida; se inicia el bloque 10 conforme al catálogo maestro: 59 San Patricio, 60 San Pedro Apóstol y 61 San Pablo Apóstol.
- Se recuperaron las instrucciones maestras, la bitácora, la matriz, el registro de fuentes, el control de calidad, los tres JSON y los catálogos. Los tres JSON se cotejaron con las nueve jornadas y las filas vacías de matriz.
- Diagnóstico San Patricio: la cita de perfil «Cristo conmigo, Cristo delante de mí…» estaba atribuida erróneamente a Confessio §34. Se corrigió por una paráfrasis original de Confessio §61 y se aclaró que la Lorica/Coraza es una oración de tradición posterior, no una cita autobiográfica verificable del santo.
- Se investigó y registró Confessio en su texto latino digital, con traducción inglesa paralela. Las nueve propuestas de San Patricio son paráfrasis editoriales originales, no citas literales ni traducciones modernas reproducidas.
- Se diseñaron nueve jornadas para cada novena (27 en total). San Pedro: llamado, fe, fragilidad, misericordia, servicio pastoral, esperanza, caridad fraterna, testimonio y fidelidad. San Pablo: conversión, fe en Cristo, misión, enseñanza responsable, caridad, fortaleza en la fragilidad, unidad y dignidad, esperanza y perseverancia. San Patricio: gracia, oración, perdón, misión, perseverancia, humildad, testimonio, comunión y entrega.
- Las 27 jornadas se registraron en la matriz con tema, título, intención, enfoque, referencia, paráfrasis, procedencia, edición, URL, fecha, nivel de fuente, derechos, justificación, reflexión original, pregunta, compromiso en observaciones y estados. Se conservaron revision_editorial=propuesta_en_revision, estado_derechos=cita_por_evaluar e integracion_app=no_integrada.
- Se añadió al registro de fuentes la Confessio y la ficha de El libro del Pueblo de Dios (traducción argentina, 1990). No se presume que la disponibilidad pública de los textos autorice su reproducción.
- Pendientes antes de declarar el bloque completo: comparación global de duplicados literales y semánticos contra toda la matriz; cotejo directo de cada referencia bíblica con el capítulo de Vatican.va (la matriz conserva el índice general como localizador, por lo que falta normalizar URLs por libro/capítulo); verificación de que la carta 1 Pedro se presenta con prudencia respecto de la autoría histórica; lectura consecutiva y ajuste final del itinerario; aprobación del usuario y evaluación de derechos.
- No se integraron las lecturas diarias en los JSON de San Pedro ni San Pablo; el JSON de San Patricio solo recibió la corrección de atribución en el perfil. No se ejecutaron pruebas E2E ni visuales porque el contenido de las jornadas no está integrado en la PWA.
- PR #246 continúa abierto como Draft y sin fusionar.

- Ajuste de control interno: se separaron Juan 21,15-17 (San Pedro, día 4) y Juan 21,18-19 (día 9), eliminando el solapamiento de versículos que tenía la primera propuesta.
- Se añadieron fichas independientes para el texto latino de la Confessio y su traducción inglesa digital, ya que la matriz utiliza esta última como apoyo de lectura. Ambas mantienen derechos pendientes.
- La Primera carta de Pedro se emplea como texto canónico transmitido bajo el nombre del apóstol; la matriz no presenta como resuelta la discusión académica sobre su autoría histórica.


### 2026-12-31 — Cierre de preparación y validación documental del bloque 10 (novenas 59–61)

- Se completaron las 27 jornadas en la matriz, nueve por novena, sin alterar el contenido diario de los JSON de San Pedro ni San Pablo. Cada fila contiene tema, título, intención, enfoque, fuente, autoría, obra, localización, paráfrasis identificada como no literal, procedencia, edición, URL, fecha, nivel de fuente, derechos, justificación, reflexión original, pregunta, control de repetición, estados y compromiso del día.
- San Patricio: se corrigió la atribución errónea de la frase de perfil «Cristo conmigo…» a Confessio §34. El perfil usa ahora una paráfrasis original de Confessio §61 y advierte que la Lorica/Coraza es una oración de tradición posterior, no una cita autobiográfica demostrada del santo. La Confessio está registrada como fuente primaria con su texto latino y la traducción inglesa digital usada como apoyo de lectura.
- San Pedro: las fuentes evangélicas se atribuyen a sus respectivos evangelistas; Hechos se identifica como obra de su autor, y la Primera carta de Pedro se presenta como texto canónico transmitido bajo su nombre, sin dar por resuelta la discusión histórica de autoría. Se separaron Juan 21,15-17 y 21,18-19 para no solapar versículos entre los días 4 y 9.
- San Pablo: se priorizaron cartas consideradas auténticas dentro del corpus paulino ampliamente aceptado para evitar depender de cartas de autoría discutida. Se revisó la progresión y se ajustaron las reflexiones para distinguir sus funciones.
- Control global: se comprobaron las 1.071 filas. Para las 27 jornadas del bloque no hay coincidencias exactas de referencia, paráfrasis, reflexión ni pregunta con otras filas. Se ejecutó además una comparación léxica de similitud de las reflexiones contra el corpus; se revisaron y reescribieron seis coincidencias iniciales. Este procedimiento reduce repeticiones evidentes, pero no constituye una garantía matemática de ausencia de toda semejanza semántica.
- Validación estructural final en GitHub: matriz con 1.071 filas y 29 columnas; 27/27 filas del bloque completas, sin campos obligatorios vacíos; 9/9 días en cada JSON; 568 fichas de fuentes con 568 IDs únicos; las 27 URL de la matriz tienen ficha en fuentes.json. De las 18 jornadas bíblicas, 15 enlazan directamente al capítulo correspondiente de la edición de Vatican.va y tres conservan el índice general con libro/capítulo/versículos especificados en la matriz.
- Estados finales de preparación: 27/27 verificación documental = verificada; 27/27 revisión editorial = propuesta_en_revision; 27/27 derechos = cita_por_evaluar; 27/27 integración_app = no_integrada. No se ha solicitado ni registrado aprobación editorial del bloque 10. No se ha integrado contenido diario en la PWA ni se han ejecutado E2E o pruebas visuales, porque la integración sigue expresamente pendiente.
- Derechos: las paráfrasis son originales; no se reproducen traducciones extensas. Aun así, la situación de derechos de la traducción bíblica consultada y de la traducción inglesa de Confessio sigue pendiente de evaluación. No publicar ni integrar como texto citado hasta resolverlo.
- La preparación documental del bloque 10 está completa para revisión editorial del usuario. No iniciar el bloque 11 hasta que el usuario apruebe expresamente este bloque.
- PR #246 permanece abierto, Draft y sin fusionar.


### 2026-12-31 — Aprobación del bloque 10 e inicio del bloque 11 (novenas 62–64)

- El usuario aprobó expresamente el bloque 10: San Patricio (59), San Pedro Apóstol (60) y San Pablo Apóstol (61). Se registró `revision_editorial=aprobada_por_usuario` en sus 27 jornadas. Se mantienen `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`; la aprobación editorial no resuelve derechos ni autoriza integración automática.
- El catálogo maestro `data/catalog/santos.json` confirma el orden siguiente: 62 Santiago Apóstol (`data/santiago-apostol.json`), 63 Santo Domingo Savio (`data/santo-domingo-savio.json`) y 64 San Alfonso María de Ligorio (`data/san-alfonso-maria-de-ligorio.json`).
- Se inició el diagnóstico del bloque 11 cotejando los tres JSON vigentes con sus nueve jornadas. Primeras observaciones: en Santiago se distingue la narración neotestamentaria del martirio de las tradiciones posteriores sobre Hispania/Compostela; en Domingo Savio hay que verificar con fuente salesiana la atribución y contexto del lema de perfil «La muerte, pero no los pecados» y evitar convertirlo en cita literal sin localización; en San Alfonso existen obras espirituales y morales propias que deben priorizarse como fuentes para las jornadas, comprobando edición, ubicación y derechos.
- Diagnóstico editorial preliminar de San Alfonso: varias parejas tema/título/intención/reflexión del JSON muestran desalineaciones (especialmente días 2–4, 6 y 8); se revisarán contra el texto vigente y se propondrán correcciones justificadas en matriz, sin modificar silenciosamente la estructura de la novena.
- No se ha incorporado contenido nuevo a la matriz del bloque 11 ni a los JSON. Se continuará con investigación de fuentes, cotejo de cada jornada, revisión de duplicados y derechos antes de presentar las 27 propuestas completas.


### 2026-12-31 — Diagnóstico, correcciones y preparación del bloque 11 (novenas 62–64)

- Orden del catálogo maestro confirmado: 62 Santiago Apóstol (`data/santiago-apostol.json`), 63 Santo Domingo Savio (`data/santo-domingo-savio.json`) y 64 San Alfonso María de Ligorio (`data/san-alfonso-maria-de-ligorio.json`). Se cotejaron los tres JSON vigentes y sus nueve jornadas.
- Santiago Apóstol: se mantuvo la distinción entre los datos neotestamentarios y las tradiciones posteriores sobre la predicación en Hispania y el traslado del cuerpo a Compostela, siguiendo la catequesis de Benedicto XVI del 21-06-2006. Se corrigió la cita de perfil Mateo 20,22 para usar la redacción exacta de El libro del Pueblo de Dios (1990): «¿Pueden beber el cáliz que yo beberé?», sustituyendo una formulación tomada de otra traducción española.
- Santo Domingo Savio: se cotejó el capítulo III de la Vita de Don Bosco, primera edición 1859. Don Bosco declara haber tenido en sus manos y reproduce los recuerdos de Primera Comunión atribuidos a Domingo. La frase de perfil se identificó como traducción editorial propia del italiano «La morte, ma non peccati»; se aclara que el cuaderno autógrafo no se da por conservado. Para las otras jornadas se usaron pasajes bíblicos, sin inventar escritos personales adicionales.
- San Alfonso María de Ligorio: se priorizaron escritos propios en las nueve jornadas: Via della salute, Pratica di amar Gesù Cristo, Glorie di Maria, Del gran mezzo della preghiera e Istruzione e pratica pei confessori. Se registraron capítulos y secciones concretos. Las paráfrasis son originales; no se reproducen literalmente las transcripciones italianas.
- Diagnóstico editorial del JSON de San Alfonso: los días 2, 3, 4, 5, 6, 8 y 9 presentaban desalineaciones entre tema/título e intención, aprendizaje, reflexión o compromiso. Se corrigieron esos campos para que correspondan al tema de cada jornada, sin cambiar el tema ni el título. La matriz se sincronizó con las nuevas intenciones. Días 1 y 7 no requerían corrección.
- Se prepararon 27 propuestas de lectura y reflexión, nueve por novena. Cada fila incluye tema, título, intención, enfoque, fuente, autor, obra, localización, paráfrasis original, procedencia, edición, URL, fecha, nivel de fuente, estado de derechos, justificación, reflexión, pregunta, control de repetición y compromiso.
- Control global contra las 1.071 jornadas: no hay coincidencias exactas de referencia, paráfrasis, reflexión ni pregunta. Se realizó además comparación léxica de las reflexiones contra el corpus; no quedaron alertas por encima del umbral interno de revisión. Esto no sustituye el juicio editorial semántico humano.
- Validación estructural en GitHub: matriz con 1.071 filas y 29 columnas; 27/27 filas del bloque completas y sin campos obligatorios vacíos; los tres JSON conservan 9 jornadas cada uno y parsean correctamente; 593 fichas de fuentes con 593 IDs únicos; las 27 URL de matriz tienen ficha en fuentes.json.
- Estados de las propuestas: 27/27 `verificacion_documental=verificada`; 27/27 `revision_editorial=propuesta_en_revision`; 27/27 `estado_derechos=cita_por_evaluar`; 27/27 `integracion_app=no_integrada`. La aprobación editorial está pendiente del usuario.
- Derechos: las fuentes de Vatican.va, la transcripción salesiana y las transcripciones de IntraText se consultan para documentar y elaborar paráfrasis originales; su acceso público no implica autorización de reproducción. Los derechos de las ediciones/transcripciones y cualquier cita literal siguen pendientes. No integrar las nuevas lecturas hasta resolver derechos y recibir aprobación.
- No se integraron las 27 lecturas diarias en la PWA ni se ejecutaron pruebas E2E o visuales. Se validó la sintaxis JSON, el número de jornadas y la consistencia matriz/fuentes. Los cambios en los JSON se limitaron a correcciones de citas de perfil y coherencia editorial ya existente.
- PR #246 continúa abierto, Draft y sin fusionar.
- No iniciar el bloque 12 hasta recibir aprobación expresa del usuario para el bloque 11.

- Actualización final de fuentes del bloque 11: se localizaron y verificaron los capítulos directos que inicialmente tenían solo enlace al índice (Salmo 16, Eclesiástico 6, Proverbios 4, 1 Juan 3, Lucas 11, Efesios 4 y 2 Timoteo 4). Las 18 jornadas bíblicas del bloque ahora enlazan directamente al capítulo correspondiente de Vatican.va; las nueve jornadas de San Alfonso enlazan a sus escritos propios y la jornada autobiográfica de Domingo a la fuente salesiana de Don Bosco. Resultado actualizado: 600 fichas de fuentes, 600 IDs únicos y 27/27 URL de matriz cubiertas.


### 2026-12-31 — Aprobación del bloque 11 e inicio/preparación del bloque 12 (novenas 65–67)

- El usuario aprobó expresamente el bloque 11: Santiago Apóstol (62), Santo Domingo Savio (63) y San Alfonso María de Ligorio (64). Se registró `revision_editorial=aprobada_por_usuario` en las 27 jornadas. Se mantienen `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`; la aprobación editorial no resuelve derechos ni autoriza integración.
- El catálogo maestro `data/catalog/santos.json` confirmó el orden siguiente: 65 San Jerónimo (`data/san-jeronimo.json`), 66 San John Henry Newman (`data/san-john-henry-newman.json`) y 67 San Juan María Vianney (`data/san-juan-maria-vianney.json`). Se leyeron los tres JSON vigentes, sus nueve jornadas y el control de calidad.
- Diagnóstico transversal de los JSON: las intenciones, aprendizajes, reflexiones y compromisos de las tres novenas reutilizaban en gran medida un patrón genérico y no correspondían con los temas particulares de cada jornada. Se corrigieron los 27 conjuntos de esos campos, conservando los temas y títulos existentes. No se alteraron las estructuras de nueve días.
- San Jerónimo: se priorizaron cartas auténticas y De viris illustribus: cartas 22, 52, 53, 57, 58, 106 y 125, además del prólogo y § 135 de De viris illustribus. Las fuentes digitales consultadas presentan traducciones históricas inglesas de textos latinos; se redactaron paráfrasis originales y se dejó constancia de la edición de consulta.
- San John Henry Newman: se priorizaron obras propias: Apologia pro Vita Sua, Letter to the Duke of Norfolk, An Essay in Aid of a Grammar of Assent y sermones de Parochial and Plain Sermons. Se registraron capítulos y sermones concretos para las nueve jornadas; no se usaron frases sueltas sin obra ni ubicación.
- San Juan María Vianney: se investigó la procedencia de sus sermones. La introducción histórica de François Trochu a The Sermons of the Curé of Ars refiere manuscritos de sermones conservados y la publicación de cuatro volúmenes en 1882. Se cotejó también el estudio de Philippe Caratgé (2003), que advierte que algunas catequesis y partes de homilías fueron anotadas por oyentes y que Monnin resumió manuscritos con retoques. Por prudencia, las propuestas se identifican como paráfrasis de sermones del corpus manuscrito transmitido, no como citas literales. La edición inglesa consultada (traducción de Una Morrissy, 1960) tiene situación de derechos pendiente; se añadió como contraste un enlace a un sermón en el volumen francés digitalizado. El día 9 utiliza una paráfrasis de la audiencia de Benedicto XVI de 2009, no palabras de Vianney.
- Se prepararon 27 propuestas completas con tema, título, intención, fuente, autor, obra, ubicación, paráfrasis, procedencia, edición, URL, justificación, reflexión, pregunta y compromiso.
- Control global contra las 1.071 jornadas: no hay coincidencias exactas de referencias, paráfrasis, reflexiones ni preguntas. La comparación léxica de reflexiones no dejó alertas por encima del umbral interno. Esto no sustituye el juicio editorial semántico humano.
- Validación estructural: matriz con 1.071 filas y 29 columnas; 27/27 jornadas del bloque con todos los campos obligatorios; los tres JSON parsean correctamente y conservan nueve días; 629 fichas de fuentes con 629 IDs únicos; 27/27 URL de matriz con ficha en `fuentes.json`.
- Estados del bloque 12: 27/27 `verificacion_documental=verificada`; 27/27 `revision_editorial=propuesta_en_revision`; 27/27 `estado_derechos=cita_por_evaluar`; 27/27 `integracion_app=no_integrada`. La aprobación editorial está pendiente del usuario.
- Derechos: las paráfrasis son originales y no se reproducen traducciones literalmente. No obstante, deben evaluarse las ediciones/transcripciones de las cartas de Jerónimo, las obras históricas de Newman y, especialmente, la traducción inglesa de los sermones de Vianney antes de cualquier integración. La consulta pública de una obra no equivale a permiso de reproducción.
- No se integraron las nuevas lecturas diarias en la PWA ni se ejecutaron pruebas E2E o visuales. Las correcciones de los tres JSON se limitaron a alinear intención, aprendizaje, reflexión y compromiso con los temas ya existentes.
- Avance editorial aprobado: 58/119 novenas = 522/1.071 jornadas (48,74 %). Preparación estructural: 603/1.071 jornadas (56,30 %). Son indicadores distintos y no significan que derechos o integración estén resueltos.
- PR #246 permanece abierto, Draft y sin fusionar; último head verificado antes de esta actualización de bitácora: `4e2ac176e6824f2112fadde440529ffc317c1b5e`.
- No iniciar el bloque 13 hasta recibir aprobación expresa del usuario para el bloque 12.


### 2026-12-31 — Aprobación editorial del bloque 11 y revalidación del bloque 12

- El usuario aprobó expresamente el bloque 11 (Santiago Apóstol 62, Santo Domingo Savio 63 y San Alfonso María de Ligorio 64). Se actualizó la matriz: 27/27 jornadas `revision_editorial=aprobada_por_usuario`. Se mantienen los derechos `cita_por_evaluar` y la integración `no_integrada`.
- Relectura del bloque 12 (San Jerónimo 65, San John Henry Newman 66 y San Juan María Vianney 67): 27 filas en matriz, nueve por novena; los tres JSON parsean correctamente y conservan nueve días cada uno. Los campos tema, título e intención coinciden en las 27 jornadas entre JSON y matriz.
- Se confirmó que las 27 URL del bloque 12 tienen ficha en `fuentes.json`; el registro contiene 631 fuentes con 631 identificadores únicos. Las 27 jornadas permanecen `verificacion_documental=verificada`, `revision_editorial=propuesta_en_revision`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`.
- Control de duplicados exactos contra las 1.071 filas: sin coincidencias en localización de fuente, paráfrasis, reflexión o pregunta para las jornadas del bloque 12. La comparación léxica/semántica y lectura consecutiva del conjunto requieren criterio editorial y no se sustituyen por el cotejo exacto.
- Avance editorial aprobado actualizado: 58/119 novenas (522/1.071 jornadas = 48,74 %). Se cuentan tanto `aprobada_por_usuario` como `aprobada` en la matriz. Preparación estructural: 603/1.071 jornadas (56,30 %), indicador separado.
- PR #246 sigue abierto, Draft y sin fusionar. Head confirmado tras el registro de aprobación del bloque 11: `8ec62fb5d02ceff99e2a8ce0c4d4c0d3bd198589`.
- El bloque 12 se presenta ahora para aprobación editorial. No integrar las lecturas diarias ni ejecutar E2E/visuales hasta que se apruebe y se resuelva la evaluación de derechos.


### Corrección de control editorial — bloque 12 (2026-12-31)

- En una revisión de consistencia posterior al primer guardado se detectó que el campo `action` de las 27 jornadas había quedado con el texto de la pregunta de meditación, en vez de un compromiso práctico diferenciado. No se considera válido el registro anterior de compromisos.
- Se corrigieron los nueve campos `action` de cada JSON (San Jerónimo, San John Henry Newman y San Juan María Vianney) y se sincronizó `observaciones` en las 27 filas de matriz con el compromiso correcto.
- Validación posterior: 27/27 temas, títulos e intenciones de JSON coinciden con matriz; 27/27 compromisos están presentes, son distintos de sus preguntas y coinciden exactamente entre JSON y matriz; los tres JSON mantienen nueve jornadas.
- Recuento actualizado: 1.071 filas de matriz, 29 columnas, 631 fuentes con 631 IDs únicos, 27/27 URL del bloque con ficha en `fuentes.json`; 27/27 filas completas, 27 verificadas documentalmente, 27 en propuesta editorial, 27 con derechos por evaluar y 27 no integradas.
- No hay duplicados exactos en referencias, paráfrasis, reflexiones ni preguntas frente al corpus completo. La comprobación léxica previa no detectó alertas; sigue pendiente la lectura semántica humana final.
- Avance editorial aprobado tras aprobación del bloque 11: 58/119 novenas = 522/1.071 jornadas (48,74 %). Preparación estructural: 603/1.071 (56,30 %). No confundir estos indicadores ni contarlos como derechos resueltos o integración.
- No se integró el contenido del bloque 12 en la PWA y no se ejecutaron pruebas E2E/visuales. Mantener el bloque en revisión hasta aprobación expresa y evaluación de derechos.

- Ajustes de validación final del bloque 12: se corrigieron los enlaces directos de las dos secciones de Apologia pro Vita Sua en Newman Reader (capítulos 1 y 4.1); el día 3 de Vianney enlaza ahora al sermón francés del tomo II (edición 1883, quinto domingo después de Pascua) y se normalizaron los enlaces de los sermones ingleses restantes. Se registraron 631 fichas de fuentes con 631 IDs únicos; todas las 27 URL de matriz tienen ficha.
- Se revisó la sincronización de compromisos: las acciones de los tres JSON se conservaron en su redacción específica y se copiaron de forma coincidente a las observaciones de la matriz. Los 27 JSON day-actions son textos de acción y no preguntas; no se dejó ningún compromiso reemplazado por la pregunta de meditación.
- Validación final repetida: 1.071 filas y 29 columnas; 27/27 jornadas completas, sin campos obligatorios vacíos; 9 jornadas en cada JSON; 27/27 fuentes cubiertas; 27/27 documentalmente verificadas, en propuesta editorial, derechos por evaluar y no integradas. La aprobación editorial del bloque 12 continúa pendiente.


### Verificación de precisión de fuentes — bloque 12 (2026-12-31)

- Una segunda comprobación de las cartas de San Jerónimo detectó dos localizaciones/interpretaciones inexactas y se corrigieron antes de presentar el bloque: Carta 125 a Rustico, día 2, se cambió de § 14 a § 5, que sí trata de corregir los defectos propios en lugar de enojarse con quien los señala; Carta 58 a Paulino, día 5, se precisó en §§ 1 y 11, donde Jerónimo responde modestamente a los elogios y exhorta al estudio de las Escrituras. La formulación anterior sobre que la sabiduría no se mide por edad o apariencia no estaba sustentada por la localización indicada y se eliminó.
- Carta 125, día 6, quedó localizada en §§ 9 y 11: compañía y guía comunitaria, salmodia, oración y trabajo cotidiano. Se corrigió también la ficha de fuentes y se agregó ficha individual para esta jornada.
- Para Newman se cotejaron los índices y pasajes del Newman Reader: Carta al duque de Norfolk, capítulo V («Conscience»); Grammar of Assent, parte I, capítulo V; sermones «The Ventures of Faith» (vol. IV, sermón 20), «The Yoke of Christ» (vol. VII, sermón 8), «Christian Sympathy» y «Endurance, the Christian's Portion» (vol. V). La web del Newman Reader indica que las cartas y diarios tienen derechos de Oxford University Press y que sus contenidos digitales tienen condiciones específicas; se mantiene todo en `cita_por_evaluar`.
- Para Vianney se cotejó la introducción histórica de la colección de sermones: informa de manuscritos conservados, de otros perdidos y de la publicación de cuatro volúmenes en 1882. Por tanto, las jornadas 1–8 se presentan como paráfrasis del corpus de sermones transmitido/publicado, no como transcripción literal ni afirmación de que cada texto de Wikisource sea autógrafo. La traducción inglesa y los archivos digitales conservan derechos por evaluar. Se mantiene la jornada 9 como paráfrasis de Benedicto XVI, no como palabras del santo.
- Recuento actualizado tras la ficha adicional: 632 fuentes, 632 IDs únicos; la validación final de la matriz y de los tres JSON debe reflejar este recuento.


### 2026-12-31 — Ajustes de precisión del bloque 12 antes de revisión del usuario

- San Jerónimo, día 6: se corrigió la localización de la Carta 125 a Rustico. El contenido sobre aprender los salmos, orar sin cesar y mantener la atención durante el trabajo corresponde al § 11, no a los §§ 9 y 14. Se actualizaron la paráfrasis, la procedencia, la justificación, la reflexión y el compromiso en JSON y matriz. Verificación textual en la transcripción NPNF II.6: https://www.newadvent.org/fathers/3001125.htm.
- San Juan María Vianney: los días 6 y 7 se ajustaron para que el tema y título reflejen mejor la fuente y la intención. Día 6 pasa a «Cultivar la humildad», acorde con el sermón «Your Heart Is but a Mass of Pride»; día 7 pasa a «Dar testimonio desde el corazón», acorde con «Have You Religion in Your Heart?». Se actualizaron tema, título, aprendizaje, reflexión, justificación y compromiso en JSON y matriz. No se cambiaron las nueve jornadas ni se añadió texto literal.
- Validación posterior: matriz 1.071 filas/29 columnas; 27 jornadas del bloque 12; 27/27 coincidencias de tema, título e intención entre JSON y matriz; tres JSON válidos con nueve días; 632 fuentes con 632 IDs únicos; 27/27 URL de matriz cubiertas. Sin duplicados exactos contra la matriz en localización, paráfrasis, reflexión y pregunta.
- Estados del bloque 12 permanecen: 27/27 verificación documental verificada; 27/27 propuesta_en_revision; 27/27 cita_por_evaluar; 27/27 no_integrada. Aprobación editorial pendiente.
- La edición inglesa consultada de The Sermons of the Curé of Ars identifica traducción de Una Morrissy y copyright de 1960; se mantiene evaluación de derechos pendiente: https://en.wikisource.org/wiki/Sermons_of_the_Cur%C3%A9_of_Ars.

- Última revisión de pertinencia del bloque 12: el día 1 de Vianney se cambió a la audiencia oficial de Benedicto XVI (2009), que describe directamente su deseo juvenil de ser sacerdote, los obstáculos y el acompañamiento recibido. El día 6 se ajustó el tema/título a «Humildad antes de juzgar / Examinar el propio corazón», que corresponde con el sermón utilizado. Se actualizaron JSON y matriz.
- Recuento final tras esos ajustes: 632 fichas de fuentes y 632 IDs únicos; las 27 URL del bloque están cubiertas. La matriz mantiene 1.071 filas y 29 columnas; 27/27 jornadas completas; los tres JSON conservan nueve días y acciones concretas; 27/27 propuestas con derechos pendientes y no integradas.


### 2026-12-31 — Revalidación final del bloque 12 (novenas 65–67)

- Se confirmó el orden del catálogo maestro: 65 San Jerónimo, 66 San John Henry Newman y 67 San Juan María Vianney. Los tres JSON vigentes se leyeron y se cotejaron con las nueve jornadas de la matriz.
- Diagnóstico de San Jerónimo: se verificaron sus escritos propios como fuente de las nueve jornadas. Se detectó una inconsistencia en el JSON del día 2: el texto de aprendizaje mencionaba la carta 122, mientras la versión revisada de la matriz estaba asociada a la carta 125. Se fijó la fuente coherente en la carta 122, que trata de penitencia, arrepentimiento y retorno al bien; el JSON y la matriz quedaron alineados. También se detectó una localización imposible en la carta 125 del día 6 («§§ 34–35», aunque la carta tiene 18 secciones). Se corrigió a §§ 9–11 y 15, que tratan la vida comunitaria, oración, salmos, trabajo y aprendizaje de virtudes. El registro de fuentes se actualizó.
- Diagnóstico de San John Henry Newman: se priorizaron obras propias en las nueve jornadas. Se distingue la etapa anglicana de varios sermones de la etapa posterior de su itinerario, sin presentar esos sermones como escritos posteriores a su recepción católica. Se confirmó con la Santa Sede que León XIV lo proclamó Doctor de la Iglesia el 1 de noviembre de 2025 y que su memoria opcional quedó inscrita en el Calendario Romano General el 9 de octubre.
- Diagnóstico de San Juan María Vianney: se usan sermones atribuidos a su corpus, transmitidos por ediciones históricas de manuscritos y por la traducción inglesa de 1960; no se deben presentar como transcripciones taquigráficas literales sin matices. Se distingue esa tradición textual de las dos jornadas apoyadas en la audiencia de Benedicto XVI de 2009. Se corrigió la virtud del JSON del día 6 de «Servicio» a «Humildad», para que corresponda a su tema y reflexión, y se alineó la matriz con el tema y título vigentes del JSON.
- Se prepararon 27 propuestas, nueve por novena, con tema, título, intención, enfoque, fuente, autor, obra, ubicación, paráfrasis original, procedencia, edición, URL, reflexión, pregunta, compromiso y estados editoriales.
- Control estructural final: matriz de 1.071 filas y 29 columnas; 27/27 jornadas del bloque completas, sin campos obligatorios vacíos; tres JSON parsean correctamente, cada uno con nueve jornadas; tema, título e intención coinciden entre JSON y matriz en las 27 jornadas. Las 27 URL están registradas en `fuentes.json`; inventario actualizado a 660 fichas con 660 IDs únicos.
- Control de duplicados exactos frente al corpus completo: no se encontraron coincidencias de localización, paráfrasis, reflexión ni pregunta para las jornadas del bloque 12. Este cotejo no sustituye la revisión semántica editorial humana.
- Estados del bloque 12: 27/27 `verificacion_documental=verificada`; 27/27 `revision_editorial=propuesta_en_revision`; 27/27 `estado_derechos=cita_por_evaluar`; 27/27 `integracion_app=no_integrada`.
- La traducción inglesa de 1960 de los sermones de Vianney identifica copyright editorial. Aunque existen ediciones francesas históricas del corpus, los derechos de la traducción inglesa y de las transcripciones digitales permanecen por evaluar. Las ediciones digitales de Newman Reader y New Advent también requieren distinguir la obra antigua de la edición/transcripción consultada. No integrar citas literales ni paráfrasis dependientes de ediciones digitales protegidas sin evaluación de derechos.
- No se integraron lecturas diarias nuevas en la PWA ni se ejecutaron E2E o pruebas visuales. Los cambios de JSON se limitaron a corregir la referencia de Carta 122 en el día 2 de Jerónimo y la virtud del día 6 de Vianney; no se integró contenido diario de matriz.
- El bloque 11 permanece aprobado editorialmente: 27/27 `aprobada_por_usuario`. Avance editorial aprobado total: 58/119 novenas = 522/1.071 jornadas (48,74 %). Preparación estructural se mantiene como indicador independiente.
- PR #246 sigue abierto, Draft y sin fusionar.
- Próximo paso: esperar aprobación expresa del usuario para el bloque 12. No iniciar el bloque 13 antes de esa aprobación.


### 2026-12-31 — Aprobación del bloque 11 y preparación del bloque 12 (novenas 65–67)

- El usuario aprobó expresamente el bloque 11 (Santiago Apóstol, Santo Domingo Savio y San Alfonso María de Ligorio). Sus 27 jornadas quedaron registradas como `revision_editorial=aprobada_por_usuario`; derechos siguen pendientes y no se integraron.
- Orden del catálogo maestro confirmado para el bloque 12: 65 San Jerónimo (`data/san-jeronimo.json`), 66 San John Henry Newman (`data/san-john-henry-newman.json`) y 67 San Juan María Vianney (`data/san-juan-maria-vianney.json`). Se revisaron los tres JSON vigentes y sus nueve jornadas.
- San Jerónimo: se precisaron las notas de aprendizaje y la trazabilidad de las cartas. Día 1: carta 22 a Eustoquio, § 30, relato autobiográfico de su conversión; día 2: carta 122 a Rusticus, dirigida en el contexto de la situación de Rusticus y Artemia, con reflexión sobre arrepentimiento y renovación; día 3: carta 53 a Paulino sobre estudio bíblico; día 4: carta 57 a Pammachius sobre traducción por sentido; día 5: carta 58 a Paulino; día 6: carta 125 a un Rusticus distinto, con descripción de vida cenobítica, oración y Escritura; día 7: carta 52 a Nepociano sobre deberes del clero; día 8: carta 106 a Sunnias y Fretela sobre variantes del Salterio; día 9: De viris illustribus. Se evita confundir las cartas 122 y 125 o sus destinatarios.
- San John Henry Newman: se cotejaron obras primarias. Se confirmó en la Santa Sede que León XIV lo proclamó Doctor de la Iglesia el 1 de noviembre de 2025 y que su memoria facultativa se inscribió en el Calendario Romano General el 9 de octubre mediante decreto del 9 de noviembre de 2025. Se incorporó la fuente oficial. Los sermones de Parochial and Plain Sermons usados en los días 4, 6, 7, 8 y 9 son de su etapa anglicana; la matriz lo indica expresamente y no los presenta como textos escritos después de su conversión.
- San Juan María Vianney: se cotejó el prefacio de la edición histórica. Según el testimonio citado allí, compuso los sermones en Ars entre 1818 y 1827; confió los manuscritos al abate Colomb en 1845 y la primera edición se publicó en 1882. El prefacio declara correcciones de ortografía y puntuación, reconstrucción de algunas frases y adición de palabras para aclarar pasajes oscuros; por ello la transcripción digital no se trata como facsímil ni como reproducción diplomática exacta. Se usan paráfrasis originales. Para el día 1 se eligió la audiencia oficial de Benedicto XVI del 5-08-2009, más directamente pertinente a las dificultades de su vocación; días 2–8 se vinculan con sermones específicos y el día 9 con Sur les Rogations et les Processions, sobre la oración comunitaria por buenos sacerdotes. Se corrigieron las notas de aprendizaje del JSON para identificar títulos franceses concretos y sus fuentes; día 1 y día 9 conservan la catequesis pontificia como fuente apropiada.
- Se prepararon 27 propuestas completas, nueve por novena, con intención, enfoque, fuente, autor, obra, localización, paráfrasis original, procedencia, edición, justificación, reflexión, pregunta y compromiso.
- Validación documental: matriz de 1.071 registros y 29 columnas; 27/27 jornadas del bloque 12 completas; 9 jornadas en cada JSON y JSON parseables; 662 fichas en fuentes.json con 662 IDs únicos; 27/27 URL de la matriz cubiertas por una ficha de fuente.
- Estados del bloque 12: 27/27 `verificacion_documental=verificada`; 27/27 `revision_editorial=propuesta_en_revision`; 27/27 `estado_derechos=cita_por_evaluar`; 27/27 `integracion_app=no_integrada`.
- Control contra el corpus: sin coincidencias exactas de referencia, paráfrasis, reflexión o pregunta; comparación léxica automatizada sin alertas sobre el umbral interno. La revisión semántica editorial humana de todo el corpus continúa abierta.
- Derechos: las paráfrasis son originales y no se incorporaron citas literales. Las traducciones NPNF/New Advent, las ediciones digitales de Newman Reader y la transcripción de Sermons du Curé d'Ars tienen derechos/condiciones editoriales que deben evaluarse antes de integrar. En particular, la edición de los sermones de Vianney declara intervenciones editoriales y el sitio digital mantiene su propio aviso de derechos. `cita_por_evaluar` se mantiene en las 27 jornadas.
- Progreso de aprobación editorial después de aprobar el bloque 11: 58/119 novenas y 522/1.071 jornadas (48,74 %). Este indicador no equivale a resolución de derechos ni a integración. Los dos procesos independientes de sustitución bíblica transversal y auditoría editorial siguen sin mezclarse.
- No se integraron las nuevas lecturas diarias en la PWA ni se ejecutaron E2E o pruebas visuales. Los cambios en JSON se limitaron a correcciones de trazabilidad/fuentes y de notas de aprendizaje ya existentes.
- PR #246 continúa abierto, Draft y sin fusionar.
- No iniciar el bloque 13 hasta recibir aprobación expresa del usuario para el bloque 12.



### 2026-12-31 — Aprobación del bloque 12 y apertura del bloque 13 (novenas 68–70)

- El usuario aprobó expresamente el bloque 12: San Jerónimo (65), San John Henry Newman (66) y San Juan María Vianney (67). Se actualizaron las 27 filas correspondientes de `matriz-lecturas.csv` a `revision_editorial=aprobada_por_usuario`.
- La aprobación editorial no resuelve derechos ni autoriza por sí sola la publicación: las 27 jornadas mantienen `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. No se integró el contenido de matriz en la PWA.
- Avance editorial aprobado actualizado: 61/119 novenas = 549/1.071 jornadas (51,26 %). La preparación estructural sigue siendo un indicador independiente; no se recalculó en esta actualización.
- Se verificó el orden de los cuatro catálogos maestros (santos, beatos, María y devociones) en `main`. El bloque 13 corresponde a: 68 San Nicolás de Tolentino (`san-nicolas-de-tolentino`), 69 Beata Clara Fey (`beata-clara-fey`) y 70 Beata Chiara Luce Badano (`beata-chiara-luce-badano`).
- Las 27 filas de estas tres novenas ya existen en la matriz, pero sus campos editoriales están vacíos. No se encontraron propuestas anteriores en esas filas; por tanto, el trabajo del bloque 13 comienza con diagnóstico integral de los tres JSON, sin repetir contenido de los bloques anteriores.
- Diagnóstico preliminar de San Nicolás: no se identifica un corpus de escritos propios conservados; la fuente agustiniana consultada indica que destacó por predicación, confesión, atención pastoral y servicio a pobres y enfermos. El JSON actual presenta varios desajustes entre tema e intención (especialmente días 2, 3, 6, 7 y 8), que deben documentarse como propuestas de ajuste, sin alterar el JSON antes de aprobación.
- Diagnóstico preliminar de Clara Fey: la congregación conserva y difunde referencias a sus cartas, conferencias y meditaciones; se priorizarán esos materiales auténticos, en particular la conferencia del 29-01-1854 y las cartas sobre Eucaristía y la práctica de permanecer en Cristo. No reducir su espiritualidad a una frase aislada ni atribuirle como propia la expresión bíblica «Manete in me».
- Diagnóstico preliminar de Chiara Luce Badano: existe un volumen de escritos y pensamientos verificados por sus padres y testigos (`Nel mio stare il vostro andare`, 2019), y la Fundación Chiara Badano lo identifica como fuente de referencia. Se priorizarán textos propios localizables; las frases difundidas sin ubicación concreta no se presentarán como citas verificadas.
- Fuentes iniciales consultadas: Orden de los Agustinos en España (San Nicolás), Hermanas del Niño Jesús Pobre (Clara Fey), Fundación Chiara Badano, Movimiento de los Focolares y Santa Sede (Chiara Badano). Las referencias y derechos deberán verificarse individualmente antes de marcar cada jornada como documentalmente verificada.
- PR #246 continúa abierto, Draft y sin fusionar. Rama de trabajo: `audit/lecturas-diarias-matriz-base`. Commit previo verificado: `fbc8f445c0713078aeeaba6dd132b0c483f83fc9`; nuevo commit de aprobación del bloque 12: `a5108b78a4f77698cbdcf6ee234fe98140e2b499`.
- Siguiente trabajo: completar el diagnóstico panorámico de las nueve jornadas de cada novena del bloque 13, diseñar la asignación de fuentes, verificar cada candidata, redactar reflexiones y preguntas originales, cotejar duplicados globales y actualizar matriz/fuentes. No integrar contenido nuevo en JSON ni declarar derechos resueltos sin evidencia y aprobación correspondiente.



### 2026-12-31 — Diagnóstico y primer borrador del bloque 13 (novenas 68–70)

- Se completó la lectura panorámica de los tres JSON vigentes y se preparó un primer borrador de las 27 jornadas en `matriz-lecturas.csv`, conservando los temas, títulos e intenciones actuales como punto de partida. No se modificaron los JSON de la aplicación.
- **San Nicolás de Tolentino:** la Orden de los Agustinos en España indica expresamente que no destacó por sus escritos o ciencia; por tanto, no se le atribuyen textos propios. La propuesta usa pasajes bíblicos distintos para cada jornada, pero todos permanecen `verificacion_documental=por_verificar` hasta cotejar cada pasaje con `El libro del Pueblo de Dios` en Vatican.va. El JSON presenta desajustes de tema/intención en los días 2, 3, 6 y 7; el día 8 tiene correspondencia parcial. Se documentaron en las observaciones para proponer correcciones editoriales sin alterar aún el JSON.
- **Beata Clara Fey:** se localizaron materiales propios transmitidos por la congregación: conferencia del 29-01-1854 (transcrita en la página institucional), carta al confesor del 05-12-1850 sobre la Eucaristía (citada por Otto Pfülf S.J., p. 90) y referencias a sus meditaciones, conferencias y cartas sobre «La práctica». La congregación aclara que Clara no escribió un tratado sobre esta práctica; no se le atribuye el texto bíblico «Manete in me». Falta identificar la edición/traducción completa de los textos y resolver derechos.
- **Beata Chiara Luce Badano:** la Fundación confirma como fuente prioritaria el volumen `Nel mio stare il vostro andare. Vita e pensieri di Chiara Luce Badano` (2019), que reúne escritos y pensamientos verificados por sus padres y testigos. Se localizó además la biografía institucional de los Focolares con referencias a una carta de 1981 a Chiara Lubich y a escritos/testimonios de la enfermedad, y el Ángelus de Benedicto XVI del 26-09-2010. Las páginas concretas de la edición española y los derechos de reproducción siguen pendientes; no se incorporaron citas literales.
- Se añadieron ocho fichas de fuentes a `fuentes.json`; el registro queda en 670 fichas con 670 IDs únicos.
- Validación de matriz: 1.071 filas de datos, 29 columnas; 27 filas nuevas del bloque 13 completas en los campos editoriales preparados; estados: 27/27 `verificacion_documental=por_verificar`, 27/27 `revision_editorial=propuesta_en_revision`, 27/27 `estado_derechos=cita_por_evaluar`, 27/27 `integracion_app=no_integrada`.
- Control exacto automatizado frente al resto de la matriz: no se encontraron coincidencias exactas en texto candidato/paráfrasis, reflexión ni pregunta. La revisión semántica humana de posibles repeticiones sustanciales está pendiente; no se declara el bloque libre de duplicados semánticos.
- No se modificaron los tres JSON, no se integró contenido a la PWA y no se ejecutaron pruebas E2E ni visuales. La propuesta no está aprobada y no se presenta como bloque terminado.
- El bloque 12 está aprobado por el usuario y registrado en la matriz (27/27 `aprobada_por_usuario`); sus derechos siguen pendientes y continúa no integrado. Avance editorial aprobado: 61/119 novenas = 549/1.071 jornadas (51,26 %). La preparación estructural es un indicador separado.
- Último commit de esta sesión: `5ce7457ca69d57a48c8ff929c2757dc56bb41483` (precisión de fuentes y hallazgos del bloque 13). Rama: `audit/lecturas-diarias-matriz-base`; PR #246 sigue abierto, Draft y sin fusionar.
- Próximo paso registrado: cotejar las nueve referencias bíblicas de San Nicolás con la edición obligatoria; localizar páginas exactas de las obras de Clara Fey y de Chiara Badano; completar la revisión semántica transversal; ajustar las propuestas según los hallazgos y volver a validar las 27 jornadas antes de presentar el bloque para aprobación.



### 2026-12-31 — Corrección y cierre de la propuesta documental del bloque 13 (novenas 68–70)

Esta sección **sustituye el diagnóstico preliminar anterior** del bloque 13. Se corrigieron los campos mal alineados de las primeras filas y se volvió a cotejar la matriz completa contra los tres JSON.

#### 1. San Nicolás de Tolentino (68)

- La Orden de San Agustín confirma que no destacó por escritos o ciencia; se eliminó cualquier atribución de palabras propias. Las nueve lecturas son paráfrasis originales de pasajes bíblicos.
- Referencias cotejadas en *El libro del Pueblo de Dios* (1990): Lc 6,12-16; Lc 10,25-37; Mt 25,31-46; Lc 7,11-17; Rom 12,9-13; Lc 16,10-13; 2 Mac 12,38-46; 1 Tes 5,11-15; Sant 2,14-18.
- Se sustituyeron referencias repetidas en otras novenas: Lc 11,1-13, Hch 2,42-47 y Gál 6,7-10 no se mantienen en este bloque porque ya aparecen en la matriz.
- Se documentaron desajustes de intención del JSON en los días 2, 3, 6 y 7 y se propusieron nuevas intenciones alineadas con los temas. El JSON no se modificó; los cambios requieren aprobación del usuario.

#### 2. Beata Clara Fey (69)

- Fuentes primarias transmitidas por la congregación: conferencia del 29-01-1854 (sección «¿Quiénes somos?», líneas 84-86); carta al confesor del 05-12-1850, citada por Otto Pfülf S.J., p. 90; conferencia a sus hermanas del 08-09-1850 (página «Eucaristía»); y la enseñanza de La Práctica explicada por la congregación.
- Se respetó la precisión documental: Clara no escribió un tratado sobre La Práctica; la transmitió mediante meditaciones, conferencias y cartas. «Manete in me» no se atribuye como frase original de Clara.
- Se incorporó una referencia bíblica distinta para el día 3 (Lc 18,15-17) para no repetir Mc 10,13-16, ya presente en otra novena.
- El día 2 se apoya en el perfil biográfico oficial del Dicasterio de las Causas de los Santos para la dimensión educativa de su misión.

#### 3. Beata Chiara Luce Badano (70)

- Se priorizó el volumen verificado por la Fundación Chiara Badano: *Nel mio stare il vostro andare. Vita e pensieri di Chiara «Luce» Badano* (Città Nuova/San Paolo, 2019). La Fundación declara que reúne escritos y pensamientos verificados por padres y testigos; las páginas exactas de la edición española no se han consultado y no se inventaron.
- Para las propuestas actuales se utilizaron localizaciones precisas en la biografía del Movimiento de los Focolares (14-10-2014), la homilía del cardenal Tarcisio Bertone (26-09-2010) y el Ángelus de Benedicto XVI (26-09-2010). Se distingue en cada jornada quién es el autor real del texto fuente.
- No se atribuyen a Chiara palabras del Papa, del cardenal ni de sus biógrafos. Los testimonios se presentan como testimonios; las paráfrasis no se muestran entre comillas.

#### 4. Validación documental y editorial

- Matriz: 1.071 registros, 29 columnas; 27/27 filas del bloque 13 con campos obligatorios completos y sin valores `[object Object]`.
- Correspondencia JSON: 27/27 temas, títulos e intenciones vigentes cotejados exactamente con los JSON de `main`.
- Fuentes: 27/27 URLs incluidas en el registro de fuentes; `fuentes.json` queda en 681 registros con 681 IDs únicos.
- Estado documental del bloque 13: 11/27 `verificada` (pasajes bíblicos cotejados) y 16/27 `verificada_con_fuente_institucional` (fuentes eclesiales/congregacionales localizadas y atribución/contexto cotejados).
- Derechos: 27/27 `cita_por_evaluar`. La disponibilidad de Vatican.va, páginas congregacionales o documentos eclesiales no se interpreta como permiso de reproducción.
- Revisión editorial: 27/27 `propuesta_en_revision`. Integración: 27/27 `no_integrada`.
- Control de duplicados: no hay referencias bíblicas repetidas dentro del bloque ni coincidencias exactas de paráfrasis, reflexiones o preguntas frente al resto de la matriz. Se revisaron las similitudes semánticas residuales y se ajustaron preguntas con formulaciones cercanas a otras novenas. Las fuentes institucionales reutilizadas corresponden a localizaciones y aspectos distintos.
- Se crearon seis documentos de trabajo: `ANALISIS-INTEGRAL-` y `PROPUESTA-EDITORIAL-` para cada una de las tres novenas. Cada propuesta contiene las nueve jornadas, fuente, localización, contexto, reflexión, pregunta, intención, compromiso y advertencia de derechos.

#### 5. Estado de integración y porcentajes globales

- No se modificaron los JSON de la PWA. No se ejecutaron pruebas E2E, visuales ni de integración porque el contenido no ha sido aprobado ni integrado.
- La matriz registra 495 jornadas con `revision_editorial=aprobada_por_usuario`, pero no pueden contarse como auditoría completa: la totalidad de los registros sigue sin integración y conserva derechos pendientes. Aplicando estrictamente el criterio de INSTRUCCIONES-MAESTRAS.md y CONTROL-DE-CALIDAD.md, el avance global completamente aprobado es **0/1.071 (0,00 %)**; novenas completamente cerradas: **0/119**. No se suman las propuestas ni las aprobaciones editoriales aisladas.
- El conteo de preparación estructural cotejada no se recalcula a partir de celdas llenas: requiere evidencia de cotejo por jornada y no debe inferirse de la presencia de tema, título e intención.
- El bloque 12 (65–67) permanece con 27 aprobaciones editoriales del usuario, pero no se contabiliza como terminado mientras continúe sin derechos e integración resueltos.

#### 6. Archivos y siguiente paso

- Actualizados: `matriz-lecturas.csv`, `fuentes.json`, `ESTADO-ACTUAL.md`.
- Creados: análisis integral y propuesta editorial para San Nicolás de Tolentino, Clara Fey y Chiara Luce Badano.
- Los tres JSON de aplicación permanecen intactos.
- **Bloque 13 completo como propuesta documental y listo para revisión/aprobación global del usuario.** No avanzar al bloque 14 hasta recibir aprobación.


### 2026-12-31 — Bloque 14 (novenas 71–73): propuesta editorial documentada

- Orden confirmado en `data/catalog/beatos.json`: 71 Beato Michael McGivney; 72 Beato Padre Marianito; 73 Beato Ceferino Namuncurá.
- Se cotejaron los nueve temas, títulos e intenciones de cada JSON vigente y se completaron las 27 filas de la matriz con enfoque, fuente, localización, paráfrasis propuesta, reflexión, pregunta, control de repetición preliminar y estados editoriales.
- Fuentes añadidas al registro: carta archivística de McGivney (1878), historia institucional de St. Mary's, perfil oficial del Dicasterio para Marianito, biografía de la Diócesis de Santa Rosa de Osos, cartas de Ceferino a Juan Beraldi (1903), biografía vaticana y homilía de beatificación de Ceferino.
- Marianito: no se atribuyen escritos personales porque no se ha localizado un corpus auténtico verificable. Se conserva como fuente la biografía oficial y la documentación eclesial.
- Ceferino: las cartas de 1903 constituyen escritos propios auténticos; se proponen paráfrasis, no citas literales. Se conserva la discrepancia documental sobre su fecha de nacimiento (25/26 de agosto), sin alterar el JSON.
- Marianito: el Dicasterio de las Causas de los Santos señala memoria litúrgica el 13 de julio; la página diocesana contiene además un rótulo contradictorio de 27 de enero. Se registra la discrepancia y no se modifica el JSON.
- **Derechos y licencias:** quedan expresamente diferidos a la revisión transversal al terminar las 119 novenas, por decisión del usuario del 31-12-2026. No se consideran criterio de bloqueo en esta fase. El campo de matriz queda como `pendiente_revision_global`; no se declara licencia resuelta.
- No se modificaron los tres JSON de la PWA. No se integró contenido, no se ejecutaron pruebas E2E ni visuales y no se modificó ni fusionó el PR #246.
- La matriz conserva 1.071 filas de inventario; 27 filas del bloque 14 ahora tienen propuesta documental. La aprobación editorial del usuario está pendiente: 0/3 novenas aprobadas en este bloque; 0/3 novenas cerradas.
- Control de repetición: se redactaron enfoques distintos por jornada y se hizo revisión de conjunto preliminar. La comprobación automatizada literal contra las 1.071 filas y la revisión semántica final deben completarse antes de presentar el bloque como listo para aprobación.
- Próximo paso: ejecutar cotejo global de duplicados, crear/terminar las tres propuestas legibles de novena y presentar las 27 jornadas juntas para aprobación.


### 2026-12-31 — Cierre de la propuesta editorial del bloque 14 (novenas 71–73)

- **Novenas y orden verificado en el catálogo:** 71 Beato Michael McGivney; 72 Beato Padre Marianito; 73 Beato Ceferino Namuncurá.
- **27/27 jornadas documentadas en la matriz.** Se cotejaron tema, título e intención contra los tres JSON vigentes y se completaron fuente, autor, obra, localización, paráfrasis editorial, procedencia, enfoque, justificación, reflexión y pregunta de oración.
- Se crearon tres documentos de propuesta integral, cada uno con las nueve jornadas: `PROPUESTA-EDITORIAL-beato-michael-mcgivney.md`, `PROPUESTA-EDITORIAL-beato-padre-marianito.md` y `PROPUESTA-EDITORIAL-beato-ceferino-namuncura.md`.
- Se incorporaron siete fichas de fuentes al registro `fuentes.json`: archivo de St. Mary's y su historia institucional; perfil del Dicasterio y biografía diocesana de Marianito; cartas de Ceferino a Juan Beraldi; biografía vaticana y homilía de beatificación de Ceferino. El registro queda en 688 fichas.
- **Escritos propios:** McGivney cuenta con una carta auténtica conservada en St. Mary's (1878). Ceferino cuenta con cartas auténticas a Juan Beraldi (1903), consultadas en una edición salesiana digitalizada. Para Marianito no se localizó un corpus personal verificable; se utilizan fuentes eclesiales e institucionales sin inventar atribuciones.
- **Discrepancias documentales:** Marianito: la página diocesana muestra un rótulo de fiesta 27 de enero, pero el Dicasterio de las Causas de los Santos establece memoria litúrgica el 13 de julio; se conserva la fecha oficial del Dicasterio. Ceferino: las fuentes difieren entre 25 y 26 de agosto como fecha de nacimiento; no se altera el JSON y la discrepancia queda documentada.
- **Control automatizado literal:** 27/27 filas con los campos editoriales requeridos completos; cero coincidencias exactas de las propuestas de lectura, reflexiones o preguntas contra el contenido de las otras filas de la matriz. Este resultado no sustituye una revisión semántica humana exhaustiva.
- **Derechos/licencias:** por instrucción expresa del usuario, se difieren a una revisión transversal al terminar las 119 novenas. Se registran como `cita_por_evaluar` (estado válido de la matriz), con decisión diferida al cierre transversal; no se evalúan ni bloquean la propuesta actual. No se declara permiso ni licencia resueltos.
- **Estado editorial:** 27/27 jornadas documentadas como propuesta en revisión; aprobación del usuario pendiente: 0/3 novenas aprobadas en este bloque, 0/3 cerradas. No confundir propuesta documentada con aprobación.
- **Integración:** los tres JSON permanecen intactos. No se integró contenido a la PWA ni se ejecutaron pruebas E2E, visuales o de integración. No se fusionó ni modificó el PR #246.
- **Commits de cierre:** matriz y fuentes actualizadas; tres propuestas integrales creadas y verificadas; esta bitácora actualizada. Rama: `audit/lecturas-diarias-matriz-base`.
- **Bloque 14 listo para revisión y aprobación global del usuario.** Tras su aprobación, continuar con el bloque 15 en el orden del catálogo. La integración en JSON requerirá autorización explícita aparte.


### 2026-12-31 — Aprobación editorial de la novena 71: Beato Michael McGivney

- El usuario aprobó la propuesta editorial completa de la novena 71 (nueve jornadas) el 31-12-2026.
- Las nueve filas de `matriz-lecturas.csv` se actualizaron a `revision_editorial=aprobada_por_usuario_2026-12-31`.
- Estado del bloque 14: 1/3 novenas aprobadas (9/27 jornadas); quedan pendientes de aprobación las novenas 72, Beato Padre Marianito, y 73, Beato Ceferino Namuncurá.
- Esta aprobación es editorial; **no autoriza integrar el JSON**. El archivo `data/beato-michael-mcgivney.json` permanece intacto.
- Derechos/licencias continúan diferidos a la revisión transversal al terminar las 119 novenas.
- Próximo paso: presentar para aprobación la propuesta completa de la novena 72, Beato Padre Marianito.

### 2026-12-31 — Aprobación editorial de la novena 72: Beato Padre Marianito

- El usuario aprobó la propuesta editorial completa de la novena 72 (nueve jornadas) el 31-12-2026.
- Las nueve filas de `matriz-lecturas.csv` se actualizaron a `revision_editorial=aprobada_por_usuario_2026-12-31`.
- Estado del bloque 14: 2/3 novenas aprobadas (18/27 jornadas); queda pendiente de aprobación la novena 73, Beato Ceferino Namuncurá.
- Esta aprobación es editorial; **no autoriza integrar el JSON**. El archivo `data/beato-padre-marianito.json` permanece intacto.
- Derechos/licencias continúan diferidos a la revisión transversal al terminar las 119 novenas.
- Próximo paso: presentar para aprobación la propuesta completa de la novena 73, Beato Ceferino Namuncurá.

### 2026-12-31 — Aprobación editorial de la novena 73: Beato Ceferino Namuncurá

- El usuario aprobó la propuesta editorial completa de la novena 73 (nueve jornadas) el 31-12-2026.
- Las nueve filas de `matriz-lecturas.csv` se actualizaron a `revision_editorial=aprobada_por_usuario_2026-12-31`.
- El bloque 14 queda con 3/3 novenas aprobadas (27/27 jornadas). La aprobación es editorial; no autoriza integrar los JSON de McGivney, Marianito ni Ceferino, que permanecen intactos.
- Derechos/licencias continúan diferidos a la revisión transversal al terminar las 119 novenas.

### 2026-12-31 — Apertura y diagnóstico inicial del bloque 15 (novenas 74–76)

- Orden confirmado en `data/catalog/beatos.json`: 74 Beata Ana de los Ángeles Monteagudo; 75 Beata Laura Vicuña; 76 Beata Guadalupe Ortiz de Landázuri.
- Se recuperaron y leyeron los tres JSON vigentes. La matriz ya contiene las 27 filas de inventario, con los campos editoriales aún vacíos. No se modificaron los JSON.
- **Ana de los Ángeles Monteagudo:** el JSON contiene nueve temas sobre contemplación, vocación, servicio, consejo, caridad, sufrimiento, reconciliación, difuntos y perseverancia. Hay desajustes que requieren cotejo: el día 3 (obediencia/servicio) se apoya en un relato de discernimiento vocacional; el día 4 (consejo) presenta principalmente su profesión religiosa y espiritualidad dominicana; el día 5 (caridad) describe el gobierno del monasterio; los días 6–7 requieren separar testimonio documentado de tradición devocional, especialmente al tratar experiencias místicas. Las tres fuentes actuales son institucionales (Santa Sede y Orden de Predicadores); se buscarán localizaciones concretas en la homilía de beatificación y la carta apostólica, sin atribuir escritos personales no verificados.
- **Laura Vicuña:** el JSON tiene nueve temas coherentes en términos generales con su biografía salesiana, pero exige especial cuidado editorial en los días 3 y 5. La dignidad de Laura debe presentarse desde la protección de niñas y adolescentes y la responsabilidad de los adultos, sin culpabilizar a la menor ni convertir la violencia o la vulnerabilidad en una virtud. El ofrecimiento de su vida por la conversión de su madre debe contextualizarse históricamente y no presentarse como recomendación de buscar, aceptar o provocar sufrimiento. Se verificarán las fuentes salesianas y eclesiales primarias disponibles, y las localizaciones exactas de los testimonios.
- **Guadalupe Ortiz de Landázuri:** el JSON presenta una secuencia temática consistente (vida cotidiana, oración, ciencia, educación, misión, dificultad, trabajo, acogida y perseverancia). Las fuentes actuales son principalmente documentos institucionales de la Santa Sede. Se priorizarán homilía de beatificación, Regina Coeli y documentación biográfica fiable; no se atribuirán frases a Guadalupe sin fuente y localización verificables.
- **Control transversal preliminar:** las referencias bíblicas listadas en los JSON (Ana: Mt 11,28-30; Jn 15,9-17; Lc 10,38-42; Flp 4,4-9; 1 Co 13; St 2; Rom 12; 2 Co 4; Jn 15,1-8; Guadalupe: Mt 5,13-16; Col 3; 1 Co 10; Jn 15; Flp 4; Rom 12; Prov 31; 2 Co 4; Mt 25) incluyen pasajes de uso frecuente en otras novenas. No se reutilizarán automáticamente: cada jornada requerirá cotejo contra la matriz global y selección diferenciada. Para Laura, el JSON no ofrece lista bíblica separada; se asignarán referencias solo tras diagnóstico de fuentes y temas.
- **Estado inicial:** 27/27 filas de inventario localizadas; 0/27 propuestas editoriales completadas. Aún no se declara ningún día verificado, ni se ha hecho el control global de duplicados del bloque.
- Derechos/licencias: revisión diferida por instrucción expresa del usuario hasta completar las 119 novenas; no se considera bloqueo en esta fase.
- No se integró contenido, no se ejecutaron pruebas E2E ni visuales y no se modificó ni fusionó el PR #246.
- Próximo paso: cotejar las nueve jornadas de cada JSON con fuentes primarias/institucionales, documentar desajustes, construir las propuestas completas y realizar el control literal y semántico de repeticiones antes de solicitar aprobación global del bloque.


### 2026-12-31 — Novena 74: Beata Ana de los Ángeles Monteagudo — propuesta documentada

- Se verificó el orden de la novena 74 en el catálogo de beatos y se cotejaron sus nueve temas, títulos e intenciones con `data/beata-ana-de-los-angeles-monteagudo.json`.
- Se completaron las nueve filas correspondientes de `matriz-lecturas.csv` con enfoque espiritual, fuente, autor, obra, localización, paráfrasis editorial original, procedencia, edición/idioma, URL, fecha de consulta, justificación, reflexión, pregunta, compromiso y observaciones.
- Se creó `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-beata-ana-de-los-angeles-monteagudo.md` con el análisis integral y las nueve jornadas.
- Fuentes incorporadas a `fuentes.json`: homilía pontificia de beatificación (1985), carta apostólica `Exoptatus quidem` (original latino) y perfil biográfico de la Orden de Predicadores.
- En las fuentes consultadas no se localizó un corpus de escritos personales auténticos y verificables de Ana; no se le atribuyen frases.
- Se detectaron y corrigieron en la propuesta los desajustes de enfoque de los días 3 y 4. El JSON no se modificó.
- Control literal automatizado de las nueve lecturas, reflexiones y preguntas contra los registros documentados de la matriz y entre sí: cero coincidencias exactas. La revisión semántica global exhaustiva de las 1.071 jornadas sigue pendiente.
- Derechos: se mantienen `pendiente_revision_global`, diferidos por decisión expresa del usuario hasta concluir las 119 novenas. No se declara permiso ni licencia.
- Estado: 9/9 propuestas documentadas; 0/9 aprobadas por el usuario; 0/9 integradas. No se ejecutaron pruebas de integración ni visuales.
- Commits verificados: matriz `ab7cff60fd4f9a20e6a2cad1056ec0e9f074f749`; fuentes `199e20c0f38f2022e4c445f19062806a8874a66e`; propuesta `9a517d777476e8e3bdd6617aaa65d7d45aca7699`; bitácora `cd64d3ae0f7e4971a586833346624443f5da1c4b`.
- Incidencia preexistente de formato en la matriz: se detectaron 121 líneas de continuación no escapadas como campos multilínea y 27 registros de las novenas 71–73 con 30 campos frente a los 29 definidos en el encabezado. Las nueve filas nuevas de Ana se verificaron con 29 campos. No se repararon registros ajenos al alcance para evitar alterar contenido previamente aprobado; se requiere saneamiento controlado antes de confiar en parseos automáticos globales.
- Siguiente paso, tras aprobación global del usuario: continuar con la novena 75, Beata Laura Vicuña.


### 2026-12-31 — Aprobación editorial global de novena 74: Beata Ana de los Ángeles Monteagudo

- El usuario aprobó expresamente la propuesta integral de la novena 74.
- Se actualizaron sus nueve filas de matriz a `revision_editorial=aprobada_por_usuario`.
- La aprobación es editorial; no equivale a autorización de derechos ni a integración en la PWA.
- Commit de aprobación en matriz: `50785c55f765a71360f8e07f298ace027f281f5e`.
- La propuesta de Ana permanece documentada y su JSON sigue sin modificar.

### 2026-12-31 — Novena 75: Beata Laura Vicuña — propuesta documentada

- Se verificó el orden del catálogo `data/catalog/beatos.json`: Laura Vicuña sigue inmediatamente a Ana de los Ángeles Monteagudo.
- Se cotejaron los nueve temas, títulos e intenciones con `data/beata-laura-vicuna.json`; no se modificó el JSON.
- Se documentaron las nueve jornadas en `matriz-lecturas.csv`, con pasajes bíblicos distintos, cotejados en El libro del Pueblo de Dios (traducción argentina, 1990), y paráfrasis editoriales originales.
- Fuentes incorporadas a `fuentes.json`: Dicasterio para las Causas de los Santos (biografía y homilía de beatificación), formulario litúrgico salesiano con referencia al *Summarium* de la causa y formulario de la Misa propia; se registró también la edición bíblica católica utilizada.
- No se localizó un corpus de escritos autógrafos de Laura. Los dichos que transmite la documentación se identifican como testimonios biográficos recogidos por su directora y por Augusto Crestanello, no como obras escritas por Laura.
- Se ajustaron cuatro riesgos editoriales: lenguaje sobre la situación de la madre; pureza y dignidad sin culpabilizar víctimas; ofrecimiento de la propia vida sin promover autolesión ni sacrificios impuestos; distinción entre deseo vocacional, votos privados y profesión religiosa pública.
- Control literal de las nueve referencias bíblicas contra la matriz: sin repetición exacta detectada. Lecturas, reflexiones y preguntas sin coincidencias literales exactas detectadas frente a los registros documentados y entre sí. El cotejo semántico global de las 1.071 jornadas sigue pendiente.
- Derechos: `pendiente_revision_global`, diferidos por decisión expresa del usuario hasta concluir las 119 novenas. No se declara dominio público ni permiso de reproducción.
- Estado novena 75: 9/9 jornadas documentadas; 0/9 aprobadas; 0/9 integradas. No se ejecutaron pruebas de integración ni visuales.
- Commits de la propuesta de Laura: matriz `89c42f266de122d1f45b25c2ef6fdb7e936f66aa`; fuentes `b235d6d862e34086d057f9f3d060721748d672b4`; propuesta `16aaef2e21872bd6c32f1bd68d6524d72fa0e040`.
- Avance editorial aprobado, actualizado tras la aprobación de Ana: **567/1.071 jornadas (52,94 %)**; **63/119 novenas completas (52,94 %)**. Preparación de la novena actual se reporta por separado: 9/9 jornadas propuestas, aún no aprobadas.
- Siguiente paso tras aprobación global del usuario: novena 76, Beata Guadalupe Ortiz de Landázuri.


### 2026-12-31 — Aprobación editorial global de novena 75: Beata Laura Vicuña

- El usuario aprobó expresamente la propuesta integral de la novena 75.
- Se actualizaron sus nueve filas de `matriz-lecturas.csv` a `revision_editorial=aprobada_por_usuario`; commit `9b8d911a1e85b8427ce40d441a139328365af393`.
- La aprobación es editorial; no autoriza integrar el JSON. `data/beata-laura-vicuna.json` permanece intacto.
- Derechos y licencias continúan diferidos a la revisión transversal al finalizar las 119 novenas, según instrucción expresa del usuario.
- El avance aprobado pasa a 576/1.071 jornadas (53,78 %) y 64/119 novenas completas (53,78 %). No se mezcla con el indicador de preparación documental.
- Siguiente novena en orden de catálogo: 76, Beata Guadalupe Ortiz de Landázuri. Se inicia su diagnóstico; no se modifica el JSON ni se integra contenido.


### 2026-12-31 — Aprobación editorial global de novena 75: Beata Laura Vicuña

- El usuario aprobó expresamente la propuesta integral de la novena 75.
- Se actualizaron las nueve filas de la matriz a `revision_editorial=aprobada_por_usuario`; commit `572874b0435b5bf8a2f22b92f9b07d634f935e5f`.
- La aprobación es editorial: no autoriza integrar el JSON ni resuelve los derechos. `data/beata-laura-vicuna.json` permanece intacto.
- Los derechos continúan diferidos a la revisión transversal al finalizar las 119 novenas, según instrucción expresa del usuario.
- El avance aprobado pasa a 576/1.071 jornadas (53,78 %) y 64/119 novenas completas (53,78 %). Este indicador no se mezcla con la preparación documental.
- Siguiente novena en orden de catálogo: 76, Beata Guadalupe Ortiz de Landázuri. Se inicia su diagnóstico; no se modifica su JSON ni se integra contenido.


### 2026-12-31 — Novena 76: Beata Guadalupe Ortiz de Landázuri — propuesta documentada

- Se confirmó el orden de catálogo: 76, Beata Guadalupe Ortiz de Landázuri. Se cotejaron sus nueve temas, títulos e intenciones con `data/beata-guadalupe-ortiz-de-landazuri.json`; el JSON permanece intacto (SHA de contenido `1439ab5b4abf11e67145647b7a85a184b8ef3e7c`).
- Se elaboró el diagnóstico integral y la propuesta editorial completa de nueve jornadas. Documentos: `ANALISIS-INTEGRAL-beata-guadalupe-ortiz-de-landazuri.md` y `PROPUESTA-EDITORIAL-beata-guadalupe-ortiz-de-landazuri.md`.
- Se completaron las nueve filas de la matriz, cada una con 29 columnas, intención, enfoque, fuente, localización, paráfrasis original, reflexión, pregunta, compromiso y observaciones. Estado: 9/9 `verificacion_documental=verificada`, 9/9 `revision_editorial=por_revisar`, 9/9 derechos `pendiente_revision_global`, 9/9 `integracion_app=no_integrada`.
- Se cotejaron nueve referencias de *El libro del Pueblo de Dios* (traducción argentina, 1990): Proverbios 16,3; Santiago 1,5; 2 Timoteo 2,15; Tito 2,7-8; Filipenses 2,14-16; 1 Tesalonicenses 5,16-18; 2 Tesalonicenses 3,7-13; 1 Timoteo 6,17-19; Hebreos 10,23-25. Las nueve son distintas dentro del bloque y no se detectaron coincidencias exactas con las referencias documentadas en las demás filas de la matriz.
- **Escritos propios:** se identificaron mediante referencias archivísticas publicadas tres documentos auténticos de Guadalupe: carta a san Josemaría del 17-10-1949 (AGP GOL A00361), carta a san Josemaría del 08-07-1965 (AGP GOL A00038) y relato autógrafo del 07–12-07-1975 (AGP GOL E00204). La fuente consultada reproduce extractos y signaturas; no se tuvo acceso directo a los manuscritos. La propuesta los parafrasea y hace explícita esta limitación. No se afirma que Guadalupe careciera de escritos personales.
- Diagnóstico pastoral: se evita imponer alegría a quien sufre; no se glorifica la enfermedad ni se sustituye la atención médica por oración; el trabajo no se usa para culpabilizar a personas desempleadas, enfermas o cuidadoras; la ciencia no se presenta como opuesta a la fe ni se atribuye ese sentido literal a 2 Timoteo 2,15; el servicio en México se presenta sin paternalismo y reconociendo la agencia de las comunidades.
- Se añadieron 15 fichas de fuentes al registro, que pasa de 695 a 710 entradas con IDs únicos: homilía de beatificación, Regina Coeli, decreto de virtudes heroicas, biografía institucional, artículo con referencias archivísticas, crónica universitaria y ocho páginas de capítulos bíblicos (Tito incluido).
- Commits confirmados: aprobación de Laura en matriz `9b8d911a1e85b8427ce40d441a139328365af393`; fuentes de Guadalupe `3433ecfa42c57d62e595c0d13c9b92389af2d255` y actualización de Tito `994008fb9edf97b3f610ce73c69591f0d0790d14`; matriz Guadalupe `9789f5a067ac55bc141e1074bdd6c6bb6af50b36` y corrección de referencia `a5d135aac1aef669be5e2b9b99bb325ecfe08d3e`; análisis `820fba60af9381cf17925a13b72eef85dbc8a508` y corrección de control `c89951aa2053cbc534319cc34b05baef8e241571`; propuesta `b1a249e148830281c0574a725195cfc2ee2fe939` y corrección `677ee51c96e22cd8143c1876020e1e8cdd293b7f`.
- El avance editorial aprobado se mantiene en **576/1.071 jornadas (53,78 %)** y **64/119 novenas completas (53,78 %)**. La novena 76 se informa por separado: 9/9 jornadas propuestas, 0/9 aprobadas.
- No se integró contenido en la PWA ni se ejecutaron pruebas E2E o visuales, porque el bloque está pendiente de aprobación e integración. El PR #246 continúa abierto, en Draft y sin fusionar.
- **Siguiente paso:** presentar la novena 76 para aprobación global del usuario. No iniciar la novena 77 hasta recibir aprobación expresa.


### 2026-12-31 — Ajuste documental de novena 76: prioridad de cartas auténticas

- Se corrigió la propuesta editorial de Guadalupe para cumplir la regla maestra de priorizar escritos propios: las nueve lecturas se basan ahora en paráfrasis de nueve cartas distintas, identificadas por fecha y localización en `Letras a un santo` (2018).
- Se aclara que el epistolario es fuente primaria mediada por una selección editorial; las cartas se conservan en el Archivo General de la Prelatura, pero no se consultaron los facsímiles originales. No se presentan paráfrasis como citas textuales.
- Se registraron en `fuentes.json` la edición epistolar, el estudio académico de Adelaida Sagarra Gamazo y el artículo histórico de Mercedes Montero sobre la labor en México. La edición de cartas declara copyright 2018; derechos pendientes de revisión global.
- La matriz de Guadalupe contiene 9/9 filas completas, revisión `por_revisar`, derechos `pendiente_revision_global` e integración `no_integrada`. Commit de la matriz: `aa88e10674e224b9ddb4229070769b12d611d3a9`. Commit del registro de fuentes: `2c9605473ede7f8ffa963f8bb3148e1748f068c6`. Propuesta actualizada: `5fa73b9b852dd739a4de053fabc1714be9459d82`.
- No se modificó el JSON ni se integró contenido. Avance editorial aprobado: 576/1.071 jornadas (53,78 %) y 64/119 novenas completas (53,78 %). La novena 76 sigue pendiente de aprobación global.


### 2026-12-31 — Aprobación editorial global de novena 76: Beata Guadalupe Ortiz de Landázuri

- El usuario aprobó expresamente la propuesta integral de la novena 76.
- Se actualizaron sus nueve filas en `docs/auditoria-lecturas/matriz-lecturas.csv` a `revision_editorial=aprobada_por_usuario`. Commit: `2149de446550862287b086fbb1fbd4d5775eb2fc`.
- El JSON `data/beata-guadalupe-ortiz-de-landazuri.json` permanece intacto. La aprobación editorial no autoriza integración en la PWA ni resuelve los derechos; estos continúan diferidos a la revisión global acordada.
- Se verificó la matriz real: hay registros históricos con estados `aprobada`, `aprobada_por_usuario` y un conjunto de 27 filas con 30 campos frente al encabezado de 29; además, existen fragmentos de líneas por saltos de línea no escapados. No se saneó contenido ajeno ni se recalcularon cifras a partir de una lectura parcial defectuosa.
- Considerando los registros aprobados ya existentes y los nueve días de Guadalupe, el avance de auditoría aprobado es **585/1.071 jornadas (54,62 %)** y **65/119 novenas completas (54,62 %)**. Este conteo incluye estados históricos aprobados y las filas con columna adicional; debe conservarse la distinción y realizarse un saneamiento controlado de CSV en una fase propia, sin alterar las decisiones editoriales.
- Orden maestro verificado en `data/catalog/beatos.json`: la novena 77 es **Beato Fulton J. Sheen**, archivo `data/beato-fulton-j-sheen.json`. Su JSON fue leído para iniciar diagnóstico; no se modificó.
- El PR #246 permanece abierto, en Draft y sin fusionar. No se integró contenido ni se ejecutaron pruebas E2E/visuales.
- Siguiente paso: diagnóstico integral de la novena 77, cotejo de los nueve temas e intenciones con el JSON y revisión de fuentes primarias/auténticas de Fulton J. Sheen, con prioridad de materiales de bajo riesgo jurídico.


### 2026-12-31 — Novena 77: Beato Fulton J. Sheen — diagnóstico y propuesta documentada

- Se verificó en el catálogo de beatos la posición 77 y se cotejaron los nueve temas, títulos, intenciones y textos biográficos con `data/beato-fulton-j-sheen.json`. El JSON permanece intacto.
- Diagnóstico: se encontraron desalineaciones entre tema, aprendizaje, intención y biografía en los días 2, 5, 6 y 8. La propuesta corrige la coherencia editorial: el día 2 integra vocación y conversión; el día 5 trata la comunicación responsable; el día 6 incorpora la Hora Santa y la Eucaristía en lugar de la biografía televisiva; el día 8 ajusta la intención a comunicación y diálogo respetuoso.
- Se priorizaron escritos auténticos de Sheen: *The Divine Romance* (alocuciones e introducción), *Treasure in Clay*, *God and Intelligence in Modern Philosophy*, *Calvary and the Mass* (solo el prólogo) y *The Mystical Body of Christ*. Se identificó una colección universitaria con cerca de 40 transcripciones de The Catholic Hour (1930–1956), y se cotejaron la homilía oficial de beatificación y perfiles biográficos oficiales.
- Se seleccionaron nueve referencias distintas de `El libro del Pueblo de Dios` (1990): Sabiduría 7,7-14; Jeremías 1,4-10; Eclesiástico 39,1-8; Mateo 20,25-28; Hechos 1,6-8; Lucas 22,14-20; Colosenses 1,15-20; Santiago 3,1-18; Filipenses 3,12-16. No se detectaron coincidencias exactas con referencias ya registradas en las filas consultables de la matriz.
- Se registraron 22 nuevas fichas de fuentes en `fuentes.json`, que pasa a 735 entradas. Commit de fuentes: `ab3013fba69ef60dc54416dc9b83384f97f34d42`.
- Matriz: 9/9 filas completas, 29 campos por fila, revisión `por_revisar`, derechos `pendiente_revision_global` e integración `no_integrada`. Commit: `47bf131fb29d8ef5c0209972ca8955647a425ac7`.
- Propuesta completa: `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-beato-fulton-j-sheen.md`. Commit: `b3c1a8f841ff19ce9684c11b97b3f3feef6b23a0`.
- Se excluyó como fuente devocional el folleto *What Can I Do?* (1942), por su contexto de controversia política y confesional de época, que exigiría una contextualización adicional.
- La obra *Calvary and the Mass* se utiliza solo en el prólogo para la reflexión eucarística; se excluyeron secciones con formulaciones históricas sobre salud mental que podrían confundirse con consejo médico.
- Los derechos de las obras de Sheen, transcripciones y traducción bíblica siguen `pendiente_revision_global`. No se presume dominio público ni licencia de reproducción.
- Estado de Fulton Sheen: 9/9 jornadas documentadas, 0/9 aprobadas por el usuario y 0/9 integradas. No se modificó el JSON ni se ejecutaron pruebas de integración o visuales.
- Avance editorial aprobado antes de la aprobación de Fulton Sheen: **576/1.071 jornadas (53,78 %)** y **64/119 novenas completas (53,78 %)**. La novena 77 se informa por separado como propuesta pendiente.
- El PR #246 continúa abierto, en Draft y sin fusionar.
- **Siguiente paso:** presentar la propuesta para aprobación global. No iniciar la novena 78 hasta recibir aprobación expresa.


### 2026-12-31 — Confirmación de aprobación de la novena 76 y verificación del siguiente número

- El usuario confirmó la aprobación global de **Beata Guadalupe Ortiz de Landázuri (novena 76)**. Sus nueve filas ya constaban correctamente como `revision_editorial=aprobada_por_usuario`; no fue necesario modificar la matriz.
- El conteo verificable de novenas completas y aprobadas en la matriz es **64/119 novenas (576/1.071 jornadas; 53,78 %)**. Esta cifra incluye la novena 76 y considera novenas con nueve filas y estado editorial `aprobada` o `aprobada_por_usuario`.
- La cifra de **65/119** que aparecía en una anotación anterior era incorrecta y queda rectificada. No se debe sumar Fulton Sheen todavía: sus nueve filas permanecen en `revision_editorial=por_revisar`.
- Orden del catálogo confirmado: 68 novenas en `data/catalog/santos.json` y 9 en `data/catalog/beatos.json`. Por tanto, **Beato Fulton J. Sheen es la novena 77**, archivo `data/beato-fulton-j-sheen.json`, y sigue pendiente de aprobación global.
- La categoría siguiente después de beatos es `data/catalog/maria.json`; su primer elemento es Nuestra Señora de Guadalupe, que corresponde a la novena 78.
- El JSON de Guadalupe y el de Fulton permanecen sin integración de las lecturas auditadas. Derechos pendientes de revisión global. El PR #246 permanece abierto como Draft y sin fusionar.
- **Siguiente paso:** presentar la propuesta de Fulton Sheen (77) para aprobación global. No iniciar la novena 78 hasta que la novena 77 sea aprobada.


### 2026-12-31 — Aprobación de la novena 77 y comienzo de la novena 78

- El usuario aprobó globalmente la propuesta editorial de **Beato Fulton J. Sheen (novena 77)**. Las nueve filas de `beato-fulton-j-sheen` ya están registradas como `revision_editorial=aprobada_por_usuario` en la matriz vigente; se verificaron los nueve días y no se modificó nuevamente la matriz.
- El conteo real de la matriz es **65/119 novenas completas y aprobadas (585/1.071 jornadas; 54,62 %)**. Quedan 54 novenas y 486 jornadas por aprobar. Este porcentaje refleja aprobación editorial en la matriz, no derechos resueltos ni integración en la PWA.
- La secuencia del catálogo mariano confirma que la **novena 78 es Nuestra Señora de Guadalupe**, archivo `data/virgen-de-guadalupe.json`, primera entrada de `data/catalog/maria.json`.
- Se leyó íntegramente el JSON de Guadalupe y se cotejó el inventario de nueve días. Las nueve filas de la matriz para la novena 78 existen, pero sus campos editoriales están vacíos; no se contabilizan como propuestas ni aprobaciones.
- Diagnóstico preliminar del JSON: los días 3, 4 y 5 presentan desajustes entre el aprendizaje y el tema/intención (contexto histórico del Nican Mopohua en día 3; misión en día 4; discernimiento de señales en día 5). Los días 6 y 8 requieren revisar la relación entre el aprendizaje, la intención y el tema de unidad/evangelización. Se comprobarán los nueve días como itinerario, no solo por separado.
- Las referencias bíblicas existentes en el JSON incluyen dos duplicados exactos en la matriz global: Isaías 41,10 (Santa Bárbara, novena 56, día 9) y Hebreos 12,1-3 (San Carlo Acutis, novena 13, día 9). Se buscarán alternativas católicas en `El libro del Pueblo de Dios` (1990) y se verificará la totalidad de las nueve referencias.
- El relato guadalupano se tratará distinguiendo la tradición devocional, el texto del `Nican Mopohua`, la documentación histórica y las formulaciones oficiales de la Santa Sede. No se presentará la atribución del `Nican Mopohua` a Antonio Valeriano ni su datación como certeza incontrovertida: la historiografía consultada registra debates y cronologías de publicación distintas.
- El JSON no se modifica hasta aprobación editorial expresa; los derechos de fuentes y traducciones siguen pendientes de revisión global. El PR #246 permanece abierto como Draft y sin fusionar.
- **Siguiente paso:** completar la propuesta editorial de las nueve jornadas de Nuestra Señora de Guadalupe, registrar fuentes y resultados de duplicados, y presentarla para aprobación global. No iniciar la novena 79 hasta recibir esa aprobación.


### 2026-12-31 — Aprobación de la novena 77 y preparación integral de la novena 78

- El usuario aprobó globalmente **Beato Fulton J. Sheen (novena 77)**. Sus nueve filas están en `revision_editorial=aprobada_por_usuario`; siguen sin integración y con derechos pendientes de revisión global.
- Conteo recalculado directamente desde la matriz: **65/119 novenas completas y aprobadas**, equivalentes a **585/1.071 jornadas (54,62 %)**. La posición 77 del catálogo no significa que haya 77 novenas aprobadas o corregidas; el número aprobado real es 65.
- Orden del catálogo confirmado: 68 santos y 9 beatos suman 77. La primera entrada mariana es **Nuestra Señora de Guadalupe**, novena **78**.
- Se completó el diagnóstico y la propuesta editorial de las nueve jornadas de Nuestra Señora de Guadalupe. La matriz contiene 9/9 filas completas, 29 columnas por fila y estado `revision_editorial=por_revisar`; 0/9 aprobadas y 0/9 integradas.
- Desajustes detectados: día 3 (aprendizaje histórico que no correspondía al tema del miedo), día 4 (aprendizaje sobre la misión de Juan Diego en lugar de consuelo y acompañamiento) y día 6 (aprendizaje genérico sin desarrollo de unidad y justicia). El día 5 conserva el tema, título e intención del JSON; la propuesta conecta la «casita sagrada» con hogares y comunidades acogedores, sin confundir el santuario con una vivienda doméstica.
- Fuentes: Nican Mopohua y traducciones, estudio histórico de Andrew Laird, homilía de León XIV del 12-12-2026, decreto de la Santa Sede de 1999, homilías de san Juan Pablo II y Directorio sobre la piedad popular y la liturgia. Las nueve referencias bíblicas se cotejaron en `El libro del Pueblo de Dios` (1990): Isaías 50,4-5; 1 Samuel 2,1-10; Salmo 91,1-6; Eclesiástico 4,1-10; Proverbios 24,3-4; Miqueas 4,1-5; Salmo 122,1-9; 1 Pedro 2,9-10; Gálatas 4,4-7. No se detectaron duplicados exactos en la matriz consultada.
- Cautela histórica: el Nican Mopohua se conoce por su inclusión en `Huei tlamahuiçoltica` (1649), de Luis Lasso de la Vega. La autoría no se considera establecida; la atribución tradicional a Antonio Valeriano está discutida. Andrew Laird (2016) argumenta que Valeriano no pudo escribir el relato. Se utiliza como fuente de la tradición guadalupana, no como prueba documental contemporánea independiente de cada detalle de 1531.
- El inventario vigente `docs/auditoria-lecturas/fuentes.json` contiene **765 fichas con IDs únicos**. La propuesta completa está en `docs/auditoria-lecturas/PROPUESTA-EDITORIAL-virgen-de-guadalupe.md`.
- El JSON `data/virgen-de-guadalupe.json` permanece intacto (SHA verificado: `ea26f85ba062c0f351babde2146c12c7320f1c44`). No se integró contenido ni se ejecutaron pruebas E2E/visuales. Derechos de traducciones y documentos: `pendiente_revision_global`.
- El PR #246 continúa abierto, en Draft y sin fusionar.
- **Siguiente paso:** presentar la novena 78 para aprobación global. No iniciar la novena 79 hasta recibir aprobación expresa.

### 2026-12-31 — Aprobación de Fulton Sheen y validación final de la propuesta 78

- El usuario aprobó expresamente la propuesta integral del **Beato Fulton J. Sheen (novena 77)**. Las nueve filas de la matriz figuran como `revision_editorial=aprobada_por_usuario`; la aprobación no autoriza integración ni resuelve derechos.
- El avance editorial aprobado verificado en la matriz queda en **65/119 novenas completas (585/1.071 jornadas; 54,62 %)**. No equivale al número ordinal de catálogo: la posición 77 no significa 77 novenas aprobadas.
- Se completó el diagnóstico de **Nuestra Señora de Guadalupe (novena 78)**. Sus nueve filas están completas, con 29 columnas cada una, y permanecen `revision_editorial=por_revisar`, derechos `pendiente_revision_global` e integración `no_integrada`.
- Se alineó la matriz con las nueve referencias bíblicas finales, todas cotejadas en *El libro del Pueblo de Dios* (1990): Isaías 50,4-5; 1 Samuel 2,1-10; Salmo 91,1-6; Eclesiástico 4,1-10; Proverbios 24,3-4; Miqueas 4,1-5; Salmo 122,1-9; 1 Pedro 2,9-10; Gálatas 4,4-7. No se detectaron coincidencias literales con las 693 ubicaciones previas no vacías consultadas ni entre las nueve nuevas referencias. La revisión semántica global continúa abierta.
- Se precisaron las localizaciones del *Nican Mopohua*: día 4, §§94–117 (enfermedad del tío y búsqueda de un sacerdote); día 5, §§26–37 (petición de una casa o templo en el Tepeyac). Para el día 6 se usan §§124–184 como contexto narrativo de las flores y la imagen, junto con la homilía de León XIV del 12-12-2026 y el decreto litúrgico de 1999. Para el día 9 se usan la homilía de León XIV y el *Directorio sobre la piedad popular y la liturgia* (2002).
- La autoría atribuida tradicionalmente a Antonio Valeriano se mantiene como discutida; se incorpora la crítica académica de Andrew Laird (2016), sin presentar su posición como consenso absoluto. El relato se usa como fuente de la tradición devocional, no como prueba documental contemporánea independiente de cada detalle de 1531.
- Se documentaron las correcciones propuestas para los aprendizajes de los días 3, 4 y 5, y las precisiones pastorales de los días 6 y 8. El día 5 conserva tema, título e intención del JSON y vincula la casa de oración con hogares y comunidades acogedores; no se modifica el JSON hasta aprobación.
- `fuentes.json` contiene **765 fichas con IDs únicos**. En la última fase se añadieron 15 fichas complementarias (nueve referencias bíblicas y seis fuentes eclesiales, narrativas e historiográficas), elevando el inventario de 750 a 765.
- Verificación de contenido en GitHub: matriz SHA `6c844755589ee948eafdcf16f57ff544cffb0c51`; propuesta SHA `c9f27b3c465f0b927b6f18a48c5dde95c699135c`; inventario de fuentes SHA `4bee7a65d06a06023b2f393fe9d99ddfe4587a1a`.
- El JSON `data/virgen-de-guadalupe.json` permanece intacto (SHA `ea26f85ba062c0f351babde2146c12c7320f1c44`). No se integró contenido en la PWA ni se ejecutaron pruebas E2E o visuales. Derechos de traducciones, documentos pontificios y fuentes institucionales siguen pendientes de revisión global.
- El PR #246 continúa abierto, en Draft y sin fusionar.
- **Siguiente paso:** presentar la novena 78 para aprobación global. No iniciar la novena 79 hasta recibir aprobación expresa. La aprobación editorial no autoriza integración ni resuelve derechos.

### 2026-12-31 — Corrección de secuencia narrativa y cierre de propuesta de Guadalupe (78)

- Se corrigió la secuencia de los episodios del Nican Mopohua para respetar su orden narrativo: **día 3, §§94–117** (preocupación de Juan Diego por su tío y búsqueda de un sacerdote); **día 4, §§118–121** (consuelo de la Señora ante la enfermedad del tío). Matriz y propuesta quedaron sincronizadas.
- La novena 78 mantiene 9/9 filas completas, 29 columnas por fila; todas siguen `por_revisar`, con derechos `pendiente_revision_global` e integración `no_integrada`.
- Las nueve referencias bíblicas finales fueron cotejadas en `El libro del Pueblo de Dios` (1990), son distintas entre sí y no tienen coincidencias literales en las demás filas consultadas. La revisión semántica global sigue abierta.
- `fuentes.json`: 765 fichas, 765 IDs únicos. JSON `data/virgen-de-guadalupe.json` intacto (SHA `ea26f85ba062c0f351babde2146c12c7320f1c44`). No se integró contenido ni se ejecutaron pruebas E2E/visuales.
- SHAs verificados: matriz `7dc0d9c451635e05b7ed92b151259b01f2f17a08`; propuesta `b686eefe1df6b84883b564d7d404e29a8496f0aa`; fuentes `4bee7a65d06a06023b2f393fe9d99ddfe4587a1a`. Último commit de esta corrección: `f2885d287661b820506aacc57d7d78a0f49ce094`.
- PR #246: abierto, Draft, sin fusionar.
- Avance aprobado sin cambios: **65/119 novenas (54,62 %), 585/1.071 jornadas (54,62 %)**; faltan 54 novenas y 486 jornadas.
- **Siguiente paso:** aprobación global del usuario para la novena 78. No iniciar la novena 79 hasta recibirla. Aprobación editorial no equivale a autorización de integración ni resuelve derechos.


### 2026-12-31 — Conciliación final de la propuesta 78 y control de consistencia

- Se confirma el avance aprobado vigente después de registrar la aprobación del usuario para Fulton J. Sheen: **65/119 novenas completas (585/1.071 jornadas; 54,62 %)**. La posición 77 del catálogo no significa 77 novenas aprobadas.
- Se cotejó la propuesta editorial actual con las nueve filas de la matriz y se corrigieron las localizaciones narrativas para evitar solapamientos: día 3, Nican Mopohua §§118–121 (consuelo ante el temor); día 4, §§94–117 (enfermedad del tío y búsqueda de un sacerdote); día 5, §§26–33 (petición de la casa de oración) y §§74–93 (diálogo con el obispo y solicitud de señal); día 6, §§124–184 (flores e imagen según el relato). Así, el episodio de las flores no se duplica en los días 5 y 6.
- Día 4 conserva Eclesiástico 4,1-10 y el decreto Prot. 803/99/L (25-03-1999), que presenta a Guadalupe como ejemplo de solicitud por los pobres y necesitados. Día 6 usa Miqueas 4,1-5, la homilía de León XIV del 12-12-2026 y el decreto continental. Día 7 usa Salmo 122,1-9 y el Ángelus de san Juan Pablo II del 26-01-1992. Día 8 usa 1 Pedro 2,9-10 y la homilía de beatificación de Juan Diego del 6-05-1990. Día 9 usa Gálatas 4,4-7, la homilía de León XIV y el Directorio sobre la piedad popular y la liturgia, §§183–186.
- La propuesta completa se actualizó para reflejar la matriz y explicitar los compromisos diarios, la cautela histórica sobre el Nican Mopohua y el criterio doctrinal de que la devoción mariana conduce a Cristo. Se mantienen las nueve referencias finales: Isaías 50,4-5; 1 Samuel 2,1-10; Salmo 91,1-6; Eclesiástico 4,1-10; Proverbios 24,3-4; Miqueas 4,1-5; Salmo 122,1-9; 1 Pedro 2,9-10; Gálatas 4,4-7. No hay duplicados exactos entre ellas ni frente a las filas consultadas.
- Matriz: nueve filas de Nuestra Señora de Guadalupe, 29 columnas cada una; todas completas y en `revision_editorial=por_revisar`, derechos `pendiente_revision_global`, integración `no_integrada`. El día 5 conserva tema, título e intención del JSON; se vincula la casa de oración con la vida familiar mediante analogía espiritual explícita.
- Inventario `fuentes.json`: **765 fichas y 765 IDs únicos**. Las URL utilizadas por las nueve filas están presentes en el registro. Se conserva la trazabilidad de entradas bibliográficas repetidas del mismo texto; no se eliminan registros en esta fase.
- Commits recientes: matriz, separación de episodios narrativos de los días 5 y 6 `8cf9d64dae30b4196c42a663bfacd07bed96d033`; precisión de la cautela documental del día 4 `30c3f51272095edc466c8884a94c5cb4e961187f`; propuesta editorial actualizada `f17c10cbc784606d19a429627a1cfe8854d03068`.
- JSON `data/virgen-de-guadalupe.json` intacto, SHA `ea26f85ba062c0f351babde2146c12c7320f1c44`. No se integró contenido ni se ejecutaron pruebas E2E/visuales. Derechos pendientes de revisión global.
- El PR #246 sigue abierto, en Draft y sin fusionar.
- **Siguiente paso:** presentar la novena 78 para aprobación global. No iniciar la novena 79 hasta recibir aprobación expresa.

### 2026-12-31 — Corrección de intenciones en las novenas 57 y 58

- En la revisión de continuidad se detectaron 18 valores literales `[object Object]` en el campo `intencion_dia` de las nueve jornadas de San Roque (57) y las nueve de San Pancracio (58). Se restituyeron desde el campo `intention.text` de los JSON vigentes, sin modificar esos JSON.
- Se preservó el contenido original de la matriz y se aplicó una corrección puntual de los 18 campos; no se cambiaron los estados editoriales ni se declaró aprobada ninguna de las dos novenas.
- Commit de matriz: `11d3a8d08d9ec0ce68ee02a6bc53887172efadc7`. La integración permanece `no_integrada`; la aprobación editorial queda pendiente para la revisión consolidada del bloque.

- En una comprobación posterior se detectaron otros nueve `[object Object]` en las intenciones de Santa Bárbara (56). Se restituyeron desde `data/santa-barbara.json`; el contenido del JSON no se modificó. Commit adicional de matriz: `e7761d3c281e2ef3ca5b7b1de0c565ad538aa923`. La búsqueda literal posterior no encontró más marcadores `[object Object]` en la matriz.

- Continúa la auditoría integral de las novenas pendientes 47–49, 56–58 y 68–71. Esta corrección aislada no cierra las novenas 57 ni 58.

### 2027-01-01 — Reconciliación adicional de las novenas pendientes 47–71

- Se volvió a cotejar la matriz contra los JSON vigentes de las novenas 47, 48, 49, 56, 57, 58, 68, 69, 70 y 71. En las diez se confirmaron nueve jornadas y coincidencia exacta de los campos de tema, título e intención vigente con sus JSON. No se modificó ningún JSON.
- Se corrigió la propuesta documental de San Nicolás de Tolentino (68): las intenciones de los días 2, 3, 6 y 7 ahora muestran explícitamente los ajustes propuestos, en vez de repetir como propuesta la intención original. La matriz conserva la intención vigente del JSON hasta que el usuario apruebe esos cambios. Commit: `ff463a31c07fc8e9db8e76d6e14cac1c706277d3`.
- Se confirmó que las propuestas de Clara Fey (69) y Chiara Luce Badano (70) existen como documentos integrales y mantienen pendiente la aprobación del usuario. En Chiara, la edición española del volumen de escritos no tiene páginas cotejadas; por tanto no se atribuyen citas literales ni paginaciones no verificadas.
- Se detectó que la propuesta de Michael McGivney (71) repite como localización para varias jornadas una misma carta de 1878, aunque los enfoques se basan en hechos biográficos distintos. El control de duplicados de la propia propuesta reconoce que la comparación global sigue pendiente. No se declara cerrada.
- Las novenas 48, 49, 56, 57 y 58 aún requieren cierre editorial completo y documento integral consolidado; las filas de la matriz no bastan para declarar aprobadas las propuestas. La novena 47 sigue pendiente de aprobación global del usuario.
- **Advertencia de integridad CSV:** la matriz contiene líneas físicas adicionales que no corresponden a registros de 29 columnas cuando se divide por saltos de línea. Hay fragmentos de observaciones/advertencias separados de sus filas (se identificaron al menos 130 líneas físicas no conformes). No se hará una reparación masiva sin reconstrucción y validación controladas, porque podría alterar datos de novenas ya aprobadas. Las diez novenas pendientes sí tienen nueve filas lógicas recuperables en la lectura CSV actual y los campos de identificación/tema/título/intención cotejan con sus JSON.
- Estados editoriales de las diez novenas: continúan `propuesta_en_revision`; integración: `no_integrada`. No se cambia el avance de aprobación global ni se autoriza pasar a las novenas 79–119.


---

### 2027-01-01 — Recuperación documental del bloque pendiente 47–71

- Se recuperó y cotejó el JSON de las novenas 48, 49, 56, 57, 58, 68, 69, 70 y 71 en la rama de auditoría. No se modificó ningún JSON de la aplicación.
- Se crearon cinco propuestas integrales que no existían como archivos independientes: Santa Clara de Asís (48), San Chárbel Makhlouf (49), Santa Bárbara (56), San Roque (57) y San Pancracio (58). Cada documento presenta las nueve jornadas, conserva temas/títulos/intenciones del JSON, propone lectura/paráfrasis, fuente, reflexión, pregunta, compromiso y oración.
- Santa Clara: se priorizaron sus escritos auténticos (Regla, Testamento y cartas a Inés de Praga). Las localizaciones se identifican por obra y sección; la edición crítica española debe cotejarse antes de cualquier cita literal.
- San Chárbel: no se atribuyen escritos ni frases personales no documentadas. Se utilizan paráfrasis bíblicas y fuentes del Dicasterio de las Causas de los Santos y Vatican News.
- Santa Bárbara: se distingue memoria del culto, leyenda hagiográfica e historia documentada; no se presentan como hechos probados Dióscoro, la torre ni detalles narrativos del martirio.
- San Roque: se registra la advertencia de la Biblioteca Nacional de Francia sobre la cronología no verificable y el carácter tardío de las vidas hagiográficas. No se atribuyen escritos al santo.
- San Pancracio: se distingue la memoria martirial antigua de las asociaciones populares con empleo y prosperidad; no se promete resultado material ni se atribuyen escritos al santo.
- San Nicolás de Tolentino (68): la propuesta previa se conserva; los ajustes de intención de los días 2, 3, 6 y 7 deben ser aprobados explícitamente antes de reemplazar las intenciones vigentes del JSON. El día 8 requiere revisión menor.
- Clara Fey (69) y Chiara Luce Badano (70): se conservan sus propuestas y análisis. Para Chiara no se inventan páginas de la recopilación de 2019; las citas literales quedan excluidas hasta cotejar la edición. Para Clara Fey se identifican los documentos congregacionales, sin presentar «Manete in me» como tratado autógrafo.
- Michael McGivney (71): se reescribió la propuesta para dejar de utilizar la carta de 1878 como fuente de las nueve jornadas. Cada día identifica una fuente institucional o bíblica pertinente y distingue la autoría de los documentos pontificios.
- Santa Bernardita (47): se conserva la propuesta integral existente, pendiente de aprobación.
- Los cinco documentos nuevos y la corrección de McGivney se guardaron en esta rama mediante commits. No se fusionó el PR ni se modificaron los JSON.
- **Pendiente de control antes de presentar el bloque para aprobación:** reconciliar las 90 filas (10 novenas × 9 días) de la matriz con las propuestas completas, normalizar las columnas y verificar las URL/ubicaciones. No declarar aún las diez novenas como cerradas ni modificar el porcentaje global. La aprobación editorial del usuario sigue pendiente; derechos e integración continúan separados.


### 2027-01-01 — Reconstrucción estructural del bloque 47–71

- Se creó respaldo exacto de la matriz maestra antes de reconstruir: `docs/auditoria-lecturas/respaldo-matriz-lecturas-antes-reconstruccion-2027-01-01.csv`, commit `959e0497da283a6ab56853af359c1941052a35a4`.
- Se reconstruyeron 90 filas para las novenas 47, 48, 49, 56, 57, 58, 68, 69, 70 y 71, en `docs/auditoria-lecturas/matriz-lecturas-bloque-47-71-reconstruida.csv`, commit `9398b75ec80bbc27ced70279bc7b84c290ea7934`.
- Validación estructural del CSV reconstruido: 29 columnas; 90 registros; 10 novenas con nueve días cada una; 90 claves compuestas únicas; sin filas malformadas.
- Los temas, títulos e intenciones se tomaron de los JSON vigentes. San Nicolás conserva las nueve intenciones exactas del JSON. No se modificaron JSON.
- La matriz maestra original no se sobrescribió porque sus filas malformadas también afectan a otros registros fuera de este bloque. El CSV reconstruido es una base normalizada separada y no debe copiarse a la matriz maestra sin una reconciliación controlada del archivo completo.
- La normalización estructural no equivale a cierre documental: quedan datos individuales de edición/URL/localización por cotejar en algunas jornadas y falta repetir el control global de duplicados contra las 1.071 jornadas. Se dejan sin inventar los datos ausentes; `revision_editorial=propuesta_en_revision`, `integracion_app=no_integrada` y `control_repeticion=pendiente_de_cotejo_global`.
- El bloque 47–71 no se declara aprobado ni cerrado. Derechos permanecen separados como `cita_por_evaluar`; no bloquean la aprobación editorial. PR #246 continúa abierto y Draft; no se fusionó.


- Segunda validación del consolidado `matriz-lecturas-bloque-47-71-reconstruida.csv` (SHA `8e9ae35087317a1aaebe5ce783d6d92e7b3f3e39`): 90 filas, 29 columnas, 90 claves únicas, cero filas malformadas. Se recuperaron las reflexiones faltantes desde el JSON vigente. Quedan 63 campos de edición/traducción y 50 URL directas sin dato individual verificable; se mantienen vacíos y no se inventan. Control de repetición global pendiente. El consolidado no reemplaza aún la matriz maestra.


### 2027-01-01 — Saneamiento de la matriz reconstruida 47–71

- La inspección de contenido detectó concatenaciones indebidas de fuente, pregunta, compromiso, oración y notas generales dentro de varias celdas; el problema no era solo de formato CSV.
- Se saneó el consolidado de 90 jornadas. El día 9 de Michael McGivney se reconstruyó a partir de su sección propia en la propuesta editorial. Se normalizaron las observaciones redundantes.
- Validación repetida: 90 registros, 29 columnas, 90 claves únicas, ninguna fila malformada y ningún bloque general de control incrustado en el CSV. Commit de matriz: f708cfcc3985b7187b1fcae951c968b1533e12fc.
- El informe de cotejo documenta la reparación (commit 434667d1646d388351855854ba577cfcbee06852).
- La reparación es estructural y de separación de campos; no certifica las fuentes que aún carecen de localizador individual ni completa el cotejo de repetición contra las 1.071 jornadas. Las diez novenas permanecen en propuesta_en_revision; no se modifica ningún JSON, no se integra contenido y no se fusiona el PR #246.


### 2027-01-01 — Resolución del cotejo transversal de referencias y saneamiento del CSV maestro

- Se reconstruyó `matriz-lecturas.csv`: se recuperaron 130 fragmentos que habían quedado como líneas físicas separadas y se incorporaron al campo `observaciones` de la jornada anterior, identificados como fragmentos recuperados. Se sincronizaron las 90 filas del bloque 47–71 desde el consolidado saneado.
- Validación posterior: **1.071 registros, 29 columnas, 1.071 claves únicas y cero filas malformadas**. La matriz maestra vuelve a ser procesable como CSV. Commit: `62556d376d89feb39c27fecfd16688892792ad63`; la actualización posterior de Santa Marta está en `c2ac1e4a3d8d99d663486f6f0158fc5d514c186e`.
- El cotejo exacto de referencias bíblicas explícitas encontró cinco coincidencias entre novenas: Gálatas 6,1–5 (San Chárbel 49 d6 / San Roque 57 d5), Hechos 2,42–47 (San Chárbel 49 d3 / Michael McGivney 71 d2), 1 Corintios 12,12–27 (San Roque 57 d7 / Michael McGivney 71 d8) y Salmo 34 (San Cosme y San Damián 32 d5 / Santa Marta de Betania 50 d7), además de las tres del bloque que incluyen las anteriores.
- Se resolvieron mediante pasajes católicos distintos y localizados: San Chárbel d6 → Romanos 12,15–18; San Roque d5 → Eclesiástico 7,35; McGivney d2 → 1 Pedro 2,4–10; McGivney d8 → Efesios 4,1–6; Santa Marta d7 → Lucas 10,38–42. Se actualizaron matriz y propuestas disponibles. Las cinco nuevas referencias se cotejaron en *El libro del Pueblo de Dios* (1990), archivo de la Santa Sede.
- Reejecución del control sobre las **1.071 jornadas**: cero duplicados exactos entre novenas en las referencias bíblicas explícitas del campo `obra`. Esto no certifica ausencia de similitud semántica entre todas las paráfrasis.
- El consolidado 47–71 conserva 90 filas y 29 columnas. Después de completar las referencias nuevas, se completaron los 18 campos de edición/traducción y los 46 localizadores directos: quedan 0 vacíos de ambos campos en las 90 jornadas. No se inventaron.
- Informe completo: `docs/auditoria-lecturas/INFORME-COTEJO-TRANSVERSAL-47-71.md`, commit `63bf1a084ef4ab867ff6211631d2f6b0f0d3ba4a`.
- Las diez novenas del bloque siguen `propuesta_en_revision`; no se modifica el porcentaje aprobado, no se modifican JSON, no se integra contenido y PR #246 permanece sin fusionar. Los derechos siguen separados.


### 2027-01-01 — Cierre de vacíos documentales y revisión semántica 47–71

- Se completaron los **18 campos de edición/traducción** y los **46 localizadores directos** previamente pendientes. En el consolidado 47–71 y en la matriz maestra: **0 campos vacíos** de edición/traducción y **0 URL vacías** en las 90 jornadas.
- Se consignaron con precisión las fuentes personales de Bernardita (reproducción manuscrita y transcripción pastoral, traducción propia no crítica), la traducción española de los escritos de Clara de Asís (Joaquín M. Beltrán, O.F.M., Directorio Franciscano, 1998) y las fuentes pontificias/institucionales de Michael McGivney. Se evitaron atribuciones de frases no verificadas.
- Los localizadores bíblicos se completaron con enlaces directos a capítulos de *El libro del Pueblo de Dios* (1990) en el archivo IntraText de la Santa Sede, incluidos Salmo 56 y 1 Corintios 12.
- Revisión semántica: comparación de las 90 jornadas del bloque contra las 1.071 jornadas de la matriz, mediante similitud léxica y revisión editorial de los pares destacados. Se diferenciaron los cierres de Santa Bárbara, San Roque, Michael McGivney y Clara Fey, y se precisaron los enfoques de San Pancracio, McGivney, Clara Fey y San Chárbel.
- Resultado final del filtro: **cero pares inter-novena por encima del umbral léxico 0,45**. Las coincidencias temáticas restantes se clasificaron como ejes pastorales intencionales y con enfoques diferenciados, no como duplicación de textos.
- Informe detallado: `docs/auditoria-lecturas/INFORME-COTEJO-TRANSVERSAL-47-71.md`, commit `155d6636065f401a1b4238a0109b3cf1301eef4d`.
- Los estados editoriales siguen `propuesta_en_revision`; no se cambia el porcentaje aprobado, no se modifican JSON, no se integra contenido y PR #246 permanece sin fusionar.


## Aprobación de Nuestra Señora de Lourdes (81)

- El usuario aprobó globalmente las nueve jornadas el 2027-01-01.
- Las nueve filas de la matriz quedaron en `revision_editorial=aprobada_por_usuario`; commit de matriz `69f8b15b62f0b0ca75cb15b3dc8b127fee76880b`.
- La propuesta integral registra la aprobación; commit `c90b0b3e541e9fb3bcfd891e0ba50b38579c3532`.
- Se mantienen `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. JSON intacto.

## Continuidad: Nuestra Señora de Luján (82)

- Confirmada en el catálogo `data/catalog/maria.json` como `virgen-de-lujan`, inmediatamente después de Lourdes; JSON `data/virgen-de-lujan.json`, SHA `910d19bc3332ccfb80180a02faef19ba5b78e3fc`.
- Sus nueve filas existen en la matriz y están pendientes de auditoría editorial.
- Se inicia el diagnóstico integral de la novena 82. No modificar JSON, no integrar contenido y no fusionar PR #246. Mantener separados aprobación editorial, derechos y QA técnico.


## Aprobación de Nuestra Señora de Lourdes (81)

- Aprobación global expresa del usuario: 2027-01-01.
- Nueve filas en `revision_editorial=aprobada_por_usuario`; derechos `cita_por_evaluar`; integración `no_integrada`.
- Commit de matriz: `69f8b15b62f0b0ca75cb15b3dc8b127fee76880b`; commit de propuesta con aprobación: `c90b0b3e541e9fb3bcfd891e0ba50b38579c3532`.
- JSON de Lourdes intacto: `fbc79d3479f39a43bb71ed3255f00ed6cb0cbb8f`.

## Auditoría en curso: Nuestra Señora de Luján (82)

- Confirmada en el catálogo mariano después de Lourdes; novena 82 en el inventario general. JSON `data/virgen-de-lujan.json`, SHA `910d19bc3332ccfb80180a02faef19ba5b78e3fc`, sin cambios.
- Se cotejaron nueve temas, títulos e intenciones vigentes. Se elaboró propuesta integral de nueve jornadas en `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-LUJAN.md`, blob SHA `e096fcbc3fc094df6aa06dc1fbfd93d6318c9d6f`.
- Las nueve referencias se documentaron en matriz; ocho referencias bíblicas de *El libro del Pueblo de Dios* (1990) y un videomensaje oficial de Francisco sobre Luján. La matriz registra 9/9 `verificacion_documental=verificada`, 9/9 `revision_editorial=propuesta_en_revision`, 9/9 `estado_derechos=cita_por_evaluar` y 9/9 `integracion_app=no_integrada`.
- Se sustituyó una referencia inicial de Romanos 15,13 por 1 Pedro 1,3-9 al detectar similitud con otra paráfrasis existente. La pregunta del día 2 también se reformuló tras el control transversal.
- Cotejo Jaccard final contra las otras 1.062 jornadas: máximos 0,238 (reflexiones), 0,143 (preguntas), 0,333 (paráfrasis/citas) y 0,200 (intención alternativa propuesta del día 9). La intención literal heredada del JSON del día 9 presenta 0,714 con una fórmula genérica de San Alberto Hurtado 41 d9; se conserva en matriz por fidelidad al JSON y se propone alternativa específica para Luján. No se modificó JSON.
- Las nueve referencias seleccionadas no se repiten literalmente entre sí. Los filtros automáticos no sustituyen la lectura semántica humana.
- Pendiente: aprobación global del usuario. Derechos siguen separados y requieren revisión jurídica transversal antes de integrar o fusionar.

## Restricciones vigentes

No modificar JSON ni `fuentes.json`; no integrar contenido en la PWA; no fusionar PR #246. Mantener separados aprobación editorial, verificación documental, derechos e integración técnica.


## Aprobación de Nuestra Señora de Luján (82)

- Aprobación global expresa del usuario: 2027-01-01.
- Las nueve filas quedaron en `revision_editorial=aprobada_por_usuario`; commit de matriz `963ad5f040281896584439f088d0390189f8441d`.
- Propuesta integral con aprobación registrada: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-LUJAN.md`, commit `d756b5ac7604b3aaa411760814128d4dca0dc004`.
- Derechos: `cita_por_evaluar`; integración: `no_integrada`. JSON intacto, SHA `910d19bc3332ccfb80180a02faef19ba5b78e3fc`.

## Siguiente bloque: Nuestra Señora del Rosario de Chiquinquirá (83)

- Confirmada en `data/catalog/maria.json` inmediatamente después de Luján; posición 6 del catálogo mariano y número 83 del inventario general.
- ID `virgen-de-chiquinquira`; JSON `data/virgen-de-chiquinquira.json`, SHA `205953631f5926f723c187c35de1ce5811ec80dc`, sin cambios.
- Diagnóstico inicial: nueve jornadas en matriz, verificar cotejo de temas, títulos e intenciones con JSON; auditar referencias bíblicas actuales y su especificidad; comprobar cronología y fuentes oficiales del Santuario y la Conferencia Episcopal de Colombia; revisar similitudes con las otras 1.062 jornadas, especialmente citas marianas repetidas y formulaciones generales; proponer lecturas propias de Chiquinquirá y evitar duplicar citas ya usadas en otras advocaciones.
- No modificar JSON, no integrar contenido ni fusionar PR #246. Mantener separadas aprobación editorial, verificación documental, derechos e integración.


## Aprobación de Nuestra Señora de Luján (82)

- Aprobación global expresa del usuario: 2027-01-01.
- Las nueve filas quedaron en `revision_editorial=aprobada_por_usuario`; commit de matriz `963ad5f040281896584439f088d0390189f8441d`.
- Propuesta integral con aprobación registrada: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-LUJAN.md`; commit `d756b5ac7604b3aaa411760814128d4dca0dc004`.
- Derechos: `cita_por_evaluar`; integración: `no_integrada`. JSON intacto, SHA `910d19bc3332ccfb80180a02faef19ba5b78e3fc`.

## Auditoría en curso: Nuestra Señora del Rosario de Chiquinquirá (83)

- Confirmada en `data/catalog/maria.json` inmediatamente después de Luján; posición 6 del catálogo mariano y número 83 del inventario general.
- JSON `data/virgen-de-chiquinquira.json`, SHA `205953631f5926f723c187c35de1ce5811ec80dc`, sin cambios.
- Propuesta integral: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DEL-ROSARIO-DE-CHIQUINQUIRA.md`, blob SHA `b0267dc0b60d504ebf258e432cb47d6795b09a3a`.
- Nueve temas, títulos e intenciones cotejados exactamente con JSON. Nueve filas completas en matriz; 9/9 `verificacion_documental=verificada`, 9/9 `revision_editorial=propuesta_en_revision`, 9/9 `estado_derechos=cita_por_evaluar`, 9/9 `integracion_app=no_integrada`.
- Referencias propuestas: Hebreos 11,1-6; homilía de Juan Pablo II en Chiquinquirá (1986); 2 Corintios 4,7-10; Filipenses 2,1-4; Isaías 32,15-18; Marcos 10,42-45; audiencia de Juan Pablo II (1982); 1 Pedro 3,15-16; Santiago 1,22-25. Las siete referencias bíblicas aparecen una sola vez en la matriz y no se repiten en otra novena.
- Control transversal frente a las otras 1.062 jornadas: máximos Jaccard 0,184 (reflexiones), 0,222 (preguntas), 0,333 (paráfrasis/citas). La intención actual del día 1 coincide exactamente con Luján 82 d1; se conserva en matriz por fidelidad al JSON y se propone una alternativa específica para Chiquinquirá, con máximo 0,125.
- La propuesta distingue la tradición de la renovación del lienzo (26-12-1586), la coronación del 9-07-1919 y la fiesta del 9 de julio. No se modifica JSON ni se integra contenido.
- Pendiente: aprobación global del usuario. Derechos y QA técnico continúan como estados independientes.

## Siguiente en catálogo tras Chiquinquirá: Nuestra Señora de Coromoto (84)

- Confirmada como siguiente entrada de `data/catalog/maria.json`: ID `virgen-de-coromoto`, archivo `data/virgen-de-coromoto.json`, fiesta 11 de septiembre con solemnidad propia del calendario venezolano (no universal).
- No iniciar ni modificar su propuesta hasta que Chiquinquirá (83) sea aprobada, manteniendo el orden del catálogo.

## Restricciones vigentes

No modificar JSON ni `fuentes.json`; no integrar contenido en la PWA; no fusionar PR #246. PR #246 continúa abierto como Draft, sin fusionar, con `head=audit/lecturas-diarias-matriz-base` y `base=main`. Mantener separados aprobación editorial, verificación documental, derechos e integración técnica.


## Aprobación de Nuestra Señora del Rosario de Chiquinquirá (83) — 2027-01-01

- El usuario aprobó globalmente las nueve jornadas.
- Las nueve filas de la matriz quedaron en `revision_editorial=aprobada_por_usuario`; commit de matriz: `fec40b673faf83145f2e3c585664ba599b6f2240`.
- Propuesta integral actualizada para registrar la aprobación; commit: `7321fe140a6f598ebf2ea73cf6b5ed7c2d5d98c7`.
- Se mantienen `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`.
- JSON `data/virgen-de-chiquinquira.json` intacto, SHA `205953631f5926f723c187c35de1ce5811ec80dc`.
- Avance editorial recalculado desde la matriz: **83/119 novenas y 747/1.071 jornadas (69,75 %)**. Quedan 36 novenas y 324 jornadas pendientes.
- Siguiente novena según el orden del catálogo: **84, Nuestra Señora de Coromoto** (`virgen-de-coromoto`).
- PR #246 permanece abierto como Draft, no fusionado. No se modificó ningún JSON ni `fuentes.json`.


## Auditoría documental de Nuestra Señora de Coromoto (84) — 2027-01-01

- Confirmada como la siguiente novena en `data/catalog/maria.json`, inmediatamente después de Chiquinquirá; ID `virgen-de-coromoto`.
- JSON vigente `data/virgen-de-coromoto.json`, SHA `15cf79ea138bc5246892a613bb1d6afb0e8aa6fa`; leído íntegramente y sin modificación.
- Propuesta integral creada en `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-COROMOTO.md`; commit `cf9913909c3f9fbc1f8641d7070c8e8c6a4ab227`.
- Nueve filas documentadas en la matriz; commit `34531ed0857b792f9cf32ea48fb1de2ec2837d89`, blob SHA `96bca4e70888d0724d3fee7a6309b60ab9ec5d2e`.
- Las nueve filas conservan literalmente tema, título e intención diaria de `days[n]` del JSON; se registran 9/9 `verificacion_documental=verificada`, 9/9 `revision_editorial=propuesta_en_revision`, 9/9 `estado_derechos=cita_por_evaluar` y 9/9 `integracion_app=no_integrada`.
- Se proponen alternativas de intención para los días 3 y 8 por solapamientos; no se cambió el JSON ni la intención vigente de la matriz.
- Las seis referencias bíblicas propuestas son únicas dentro de la novena y se cotejaron en `El libro del Pueblo de Dios` (1990): Lucas 1,39-45; Santiago 1,2-4; Juan 17,20-23; Mateo 5,7-9; Hechos 10,34-35; Colosenses 3,12-17.
- Se distingue la proclamación episcopal del patronazgo (1-05-1942), la confirmación pontificia (1944), la coronación canónica (11-09-1952) y la inauguración del Santuario (10-02-1996). La tradición de 1652 se presenta como tradición eclesial, no como hecho demostrado por fuentes independientes.
- Control transversal Jaccard contra las otras 1.062 jornadas: reflexiones máximo 0.306; preguntas máximo 0.368; paráfrasis máximo 0.375. La intención vigente del día 8 coincide literalmente con Chiquinquirá 83 d8; se deja registrada una alternativa no integrada. Las alternativas de intención de los días 3 y 8 quedan pendientes de aprobación.
- Pendiente: aprobación editorial global del usuario. Derechos por evaluar; integración no autorizada. No modificar JSON ni `fuentes.json`; no fusionar PR #246.
- Avance editorial global sin cambio por esta propuesta: **83/119 novenas aprobadas; 747/1.071 jornadas (69,75 %)**. Quedan 36 novenas y 324 jornadas pendientes de aprobación.
- PR #246 permanece abierto como Draft, no fusionado.


### Ajuste final del control transversal de Coromoto (84) — 2027-01-01

- Se afinó la pregunta de la jornada 9 para reducir similitud léxica con otra jornada de la matriz. Nueva formulación: «¿Qué decisión sencilla puedo sostener cada semana para vivir con más compasión y gratitud?».
- Commit de matriz: `b6a6400dca0bb2875b7bc97c801faffe9151822b`; commit de propuesta: `6c2e6194bd66b6f207c40a8780d37b6593a7c728`.
- Máximos Jaccard recalculados contra las otras 1.062 jornadas: reflexión 0.306 (d3, 53 san-luis-gonzaga d8); pregunta 0.368 (d4, 37 santa-mariana-de-jesus d4); paráfrasis 0.375 (d9, 51 santa-teresa-de-calcuta d8).
- La intención vigente d8 conserva coincidencia literal con Chiquinquirá 83 d8; se mantiene por fidelidad al JSON y se presenta alternativa en propuesta, pendiente de aprobación. Las alternativas d3 y d8 no se integran.


### Ajuste de pregunta del día 3 de Coromoto (84) — 2027-01-01

- Se sustituyó la pregunta que presentaba similitud con Chiquinquirá 83 d3 por: «¿Qué verdad del Evangelio puede sostenerme cuando no encuentro una solución inmediata?».
- Commit de matriz: `e935ba5365cdaae8f9182decec3fff10b296fe3d`; commit de propuesta: `1c7e3f287202a6b151c8012ce9563964e491ea4f`.
- Máximo Jaccard de preguntas recalculado contra las otras 1.062 jornadas: 0.368 (día 4, 37 santa-mariana-de-jesus d4).


### Validación final de Coromoto (84) — 2027-01-01

- Matriz validada con parser CSV: 1071 filas de datos, 29 columnas, 1071 claves únicas; Coromoto 9/9 filas y nueve jornadas.
- Campos obligatorios del esquema completados en Coromoto: 198/198; vacíos: 0.
- Estados de Coromoto: 9/9 `verificacion_documental=verificada`; 9/9 `revision_editorial=propuesta_en_revision`; 9/9 `estado_derechos=cita_por_evaluar`; 9/9 `integracion_app=no_integrada`.
- Recuento global recalculado desde la matriz: 83/119 novenas aprobadas; 747/1.071 jornadas aprobadas (69.75 %). Quedan 36 novenas y 324 jornadas pendientes de aprobación.
- Métricas Jaccard finales contra las otras 1.062 jornadas: reflexión máximo 0.306; pregunta máximo 0.368; paráfrasis máximo 0.375. Intención vigente d8 coincide exactamente con Chiquinquirá 83 d8; la alternativa propuesta reduce el máximo Jaccard a 0.429 y permanece pendiente de aprobación.
- Commit de matriz con controles finales: `e3292ff860f0e3ae8f0e8ce3cef4aaed48d9e0f9`; blob SHA `3ed1f40d8efab26bbac37d4f39094c17a4fe5bb5`.
- No se modificó el JSON ni se integró contenido. La propuesta sigue pendiente de aprobación global.


## Aprobación de Nuestra Señora de Coromoto (84) — 2027-01-01

- Aprobación global expresa del usuario para las nueve jornadas, incluidas las alternativas editoriales de intención d3 y d8.
- Nueve filas actualizadas a `revision_editorial=aprobada_por_usuario`; commit de matriz `3975e0d3480b6ca339e325b275b94079914e9d4c`.
- Propuesta actualizada para registrar la decisión; commit `46abcc933e25481f9341a66e41a3e17306615e8e`.
- Se mantienen 9/9 `verificacion_documental=verificada`, 9/9 `estado_derechos=cita_por_evaluar` y 9/9 `integracion_app=no_integrada`.
- JSON de Coromoto sin cambios, SHA `15cf79ea138bc5246892a613bb1d6afb0e8aa6fa`.
- Recuento recalculado desde matriz: **84/119 novenas y 756/1.071 jornadas aprobadas (70.59 %)**. Pendientes: 35 novenas y 315 jornadas.
- Siguiente entrada confirmada en catálogo: **Nuestra Señora de Suyapa** (virgen-de-suyapa), archivo `data/virgen-de-suyapa.json`.
- No se modifica ningún JSON, no se integra contenido y PR #246 permanece sin fusionar.


## Auditoría documental de Nuestra Señora de Suyapa (85) — 2027-01-01

- Confirmada como siguiente novena del inventario: posición 8 del catálogo mariano, inmediatamente después de Nuestra Señora de Coromoto; ID `virgen-de-suyapa`.
- JSON vigente `data/virgen-de-suyapa.json`, SHA `c4f9fb5641ff130be81cb95bcfc4fb2c91f9008c`; leído íntegramente y sin modificación.
- Propuesta integral creada en `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-SUYAPA.md`; commit `ef64218956b3057c72978afe88d9a99a750d90b1`.
- Nueve filas documentadas en matriz; commit `80f39c292000eb17730fd0fbd6bb79b1daf1cc41`, blob SHA `aed6caff2726d9a7801d5a164cf0cdecbf8e2e4c`.
- Campos obligatorios completados: 207/207; vacíos: 0.
- Estados Suyapa: 9/9 `verificacion_documental=verificada`; 9/9 `revision_editorial=propuesta_en_revision`; 9/9 `estado_derechos=cita_por_evaluar`; 9/9 `integracion_app=no_integrada`.
- Se propone alternativa de intención para d6 por solapamiento con d7 y se conserva la intención vigente del JSON en matriz.
- Se documenta discrepancia histórica: el JSON atribuye el patronazgo a Pío XI en 1925; el breve pontificio primario de Pío XII en AAS 45 (1953), pp. 782-783, fechado 25-04-1953, la elige Patrona principal de Honduras. No se modifica JSON sin autorización.
- Seis referencias bíblicas únicas frente a las otras novenas: Lucas 6,36-38; Colosenses 3,18-21; Romanos 8,24-27; 1 Pedro 4,8-10; 1 Tesalonicenses 5,14-18; Filipenses 2,1-5.
- Control Jaccard contra las otras 1.062 jornadas: reflexiones máximo 0.288; preguntas máximo 0.563; paráfrasis máximo 0.372; intenciones vigentes máximo 1.000. Alternativa de intención d6 máximo 0.267. Son alertas léxicas, no dictámenes semánticos.
- Pendiente de aprobación editorial global. Derechos por evaluar; integración no autorizada. No modificar JSON ni `fuentes.json`; no fusionar PR #246.
- Avance editorial global sin cambio por esta propuesta: 84/119 novenas aprobadas; 756/1.071 jornadas (70.59 %). Quedan 35 novenas y 315 jornadas pendientes de aprobación.
- PR #246 permanece abierto como Draft, no fusionado.


### Ajuste final de similitudes de Suyapa (85) — 2027-01-01

- Se afinó la pregunta del día 6: «¿Qué habilidad puedo compartir esta semana para apoyar a una persona o comunidad?» y la paráfrasis del día 9: «Paráfrasis editorial original de Filipenses 2,1-5: Pablo exhorta a cultivar una misma disposición comunitaria, sin rivalidad ni vanagloria, y a mirar por el bien ajeno según el ejemplo de Cristo.».
- Commit matriz `97a07fe2f6b427de5b9ae0410bc7abf45157e936`; commit propuesta `a81c205ece33007e5ab305daa3b2cd099a678a9d`.
- Máximos Jaccard finales frente a las otras 1.062 jornadas: reflexiones 0.288 (d4, 70 beata-chiara-luce-badano d3); preguntas 0.391 (d9, 30 santa-margarita-maria-alacoque d9); paráfrasis 0.348 (d5, 54 santa-lucia-de-siracusa d9); intenciones vigentes 1.000 (d6, 84 virgen-de-coromoto d6).
- La intención vigente d6 coincide con Coromoto 84 d6; se conserva por fidelidad al JSON y se ofrece alternativa con Jaccard máximo 0.267 (73 beato-ceferino-namuncura d6), pendiente de aprobación.


### Reconciliación final de métricas de Suyapa (85) — 2027-01-01

- La propuesta fue reconciliada con los controles recalculados tras los últimos ajustes: reflexiones máximo 0.288; preguntas máximo 0.391; paráfrasis máximo 0.348; intenciones vigentes máximo 1.000 (d6 con Coromoto 84 d6). Alternativa d6: máximo 0.267.
- La pregunta d6 y la paráfrasis d9 son las versiones actuales; el texto de continuidad ya no refiere a un ajuste de pregunta d7.
- Commit de propuesta corregida: `9b574eb18c91a4f7720ff47cdf57ee275b5dc831`.


## Aprobación global de Nuestra Señora de Suyapa (85) — 2027-01-01

El usuario aprobó globalmente las nueve jornadas de Nuestra Señora de Suyapa, incluida la alternativa editorial de intención del día 6. Las nueve filas de la matriz se actualizaron a `revision_editorial=aprobada_por_usuario`. Se mantienen `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. No se modificó `data/virgen-de-suyapa.json`, ni se integró contenido a la PWA.

- Commit de matriz: `043c3593a4702fcf0473413689612192e7c2149a`; blob SHA: `56b844e11b7eadeb301821cd9a40456006662749`.
- Recuento recalculado: **85/119 novenas aprobadas; 765/1.071 jornadas (71.43 %)**. Pendientes: 34 novenas / 306 jornadas.
- Siguiente novena según el orden de `data/catalog/maria.json`: **Nuestra Señora de la Caridad del Cobre (86)**, ID `virgen-de-la-caridad-del-cobre`, archivo `data/virgen-de-la-caridad-del-cobre.json`.
- PR #246 continúa abierto como Draft; no fusionar. Revisión jurídica transversal e integración permanecen pendientes.


## Auditoría documental de Nuestra Señora de la Caridad del Cobre (86) — 2027-01-01

- Novena 86 confirmada en el orden del catálogo mariano, posición 9; ID `virgen-de-la-caridad-del-cobre`.
- JSON leído íntegramente, SHA `7e4c1ca909d1daa02c049e6b00f316a8c514028d`; no modificado.
- Propuesta integral: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-LA-CARIDAD-DEL-COBRE.md`, commit `a6864a6f1cc57aabbff7a3e5ebc3b882abdfb8bc`.
- Matriz actualizada: commit `f7ac51f964e9567216862d9538ae6cb28d3511e2`, blob SHA `50bcf79bf7b799ceb0b403c911aed742d2bff020`; nueve filas documentadas, campos obligatorios completos 198/207, vacíos 9.
- Estados: 9/9 `verificacion_documental=verificada`; 9/9 `revision_editorial=propuesta_en_revision`; 9/9 `estado_derechos=cita_por_evaluar`; 9/9 `integracion_app=no_integrada`.
- Se documenta tradición del hallazgo del siglo XVII, patronazgo de Benedicto XV (10-05-1916), coronación de san Juan Pablo II (24-01-1998) y fiesta del 8 de septiembre, con alcance litúrgico cubano.
- Avance editorial: 85/119 novenas aprobadas; 765/1.071 jornadas (71,43 %). Esta propuesta no suma aprobaciones hasta decisión del usuario.
- PR #246 abierto como Draft; no fusionar. Sin modificación de JSON ni integración PWA.


### Ajustes finales de similitud y localizadores — Caridad del Cobre (86)

- Se completaron los nueve URL de fuente en matriz; se sustituyó la referencia del día 9 por Santiago 1,22-25 y se afinó la paráfrasis del día 4 y la pregunta del día 2.
- Commit matriz: `9ce2438b2f5dfc24e607eb312f4187dbb5cb9c3a`; commit propuesta: `92a37213336c97146513ff3dd6ca696787d07b71`.
- Máximos Jaccard recalculados: reflexión 0.345 (d6); pregunta 0.417 (d6); paráfrasis 0.436 (d9); intención vigente 0.455 (d8).
- Los máximos de intención corresponden al texto vigente del JSON, que se conserva sin modificaciones. Las métricas son alertas léxicas, no dictámenes semánticos.


### Verificación final de la propuesta Caridad del Cobre (86) — 2027-01-01

- Relectura de la matriz tras los commits de ajuste: nueve filas presentes, 207/207 campos obligatorios completos; faltantes: 0. Las nueve URL directas ya están presentes.
- Recuento recalculado en la matriz completa: 85/119 novenas y 765/1.071 jornadas aprobadas (71.43 %). La novena 86 sigue pendiente de aprobación.
- JSON de Caridad del Cobre conserva SHA `7e4c1ca909d1daa02c049e6b00f316a8c514028d`; sin modificaciones.
- Propuesta actual `c56e739732451a075d4d93c0f02d920f46d85782`; matriz actual `aa64daf877c01a0f95d86e4967a028900c263a99`.

- Corrección de trazabilidad: la propuesta se actualizó al último recuento validado de 207/207 campos obligatorios completos y cero vacíos; commit `e1a83224d7d07af3f52f9a67030631a86a0be8ac`.


## Aprobación global de Nuestra Señora de la Caridad del Cobre (86) — 2027-01-01

El usuario aprobó globalmente las nueve jornadas. Las nueve filas se actualizaron a `revision_editorial=aprobada_por_usuario`. Se mantienen `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. No se modificó el JSON ni se autorizó integración.

- Commit matriz: `000476f02383f4d46a9e5a9bbc851fd50dbe144e`; blob SHA: `d85ed15857f4e0e4dba80bbbfe0452db8ddc4c7e`.
- Commit de propuesta: `4abcecc6a0e3641101bed3e59167a5cd58c86136`.
- Avance recalculado desde matriz: **86/119 novenas; 774/1.071 jornadas (72.27 %)**. Pendientes: 33 novenas y 297 jornadas.
- Siguiente en catálogo: **Nuestra Señora de El Quinche**, ID `virgen-de-el-quinche`, archivo `data/virgen-de-el-quinche.json`.
- PR #246 sigue abierto como Draft; no fusionar. Derechos e integración continúan pendientes.


## Auditoría documental de Nuestra Señora de El Quinche (87) — 2027-01-01

- JSON leído íntegramente, SHA `52b7f71b31d3d36bb8c75abbda1771b276d0be12`, nueve jornadas; no modificado.
- Propuesta: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-EL-QUINCHE.md`, commit `dac7ed10962a60a39c56136bf4f67c9ba2c3d44a`.
- Matriz: commit `35e2aab7607beb14da7aea218f94baa8a827fe35`, blob SHA `237dd4b956308059e8d4b6971a98e2d10f03562d`; nueve jornadas documentadas, 207/207 campos obligatorios completos, vacíos 0.
- Estados 9/9: `verificacion_documental=verificada`, `revision_editorial=propuesta_en_revision`, `estado_derechos=cita_por_evaluar`, `integracion_app=no_integrada`.
- Historia cotejada con Ángelus de san Juan Pablo II (12-07-1992) y discurso del papa Francisco en el santuario (08-07-2015). La fecha de coronación de 1931 queda pendiente de fuente primaria específica.
- Avance editorial: 86/119 novenas aprobadas; 774/1.071 jornadas (72.27 %). Esta propuesta no cuenta como aprobada.
- PR #246 sigue abierto como Draft; no fusionar. JSON sin modificaciones.


### Ajustes de similitud transversal — El Quinche (87)

Se afinó la paráfrasis del día 3 y la reflexión/pregunta del día 9 tras revisar las alertas Jaccard. Máximos finales: reflexión 0.296 (d9); pregunta 0.538 (d3); paráfrasis 0.400 (d2); intención vigente 0.500 (d2). La intención diaria es texto del JSON y se conserva. Commit matriz `ee61db3859475d00d9e27b26875c36935cac2456`; propuesta `ff3ee04295abcba3bb40c8bf9f3a716d577de7e8`.


### Validación final de El Quinche (87) — 2027-01-01

- Pregunta del día 3 afinada tras cotejo transversal; máximos Jaccard finales: reflexión 0.296 (d9); pregunta 0.444 (d4); paráfrasis 0.400 (d2); intención vigente 0.500 (d2).
- Matriz revalidada: nueve filas, 207/207 campos obligatorios completos, 0 vacíos. Commit matriz `2c10d9cd180e9bf424c3ed8d4749d66e000ac6a1`; propuesta `0daefa5cae716caf64be11c93995b111a049db29`.
- La fecha de coronación indicada en JSON (1931) continúa como dato a confirmar con fuente primaria específica; no se cambió el JSON.


## Aprobación global de Nuestra Señora de El Quinche (87) — 2027-01-01

El usuario aprobó globalmente las nueve jornadas. Las nueve filas pasan a `revision_editorial=aprobada_por_usuario`. Se mantienen `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. JSON intacto; no se autorizó integración ni fusión.

- Commit matriz: `d4f6f461a92d1950147fccbe1ad32ef252ee5ec4`; blob SHA: `01394ec8d7d0b53902611eee15062a7e29d80839`.
- Commit propuesta: `0aa11c319ec6201bd536fc570079d66da5400a08`.
- Recuento recalculado: **87/119 novenas; 783/1.071 jornadas (73.11 %)**. Pendientes: 32 novenas, 288 jornadas.
- Siguiente según catálogo mariano: **Nuestra Señora de Caacupé**, ID `virgen-de-caacupe`, archivo `data/virgen-de-caacupe.json`.
- PR #246 permanece Draft y sin fusionar.


## Auditoría documental de Nuestra Señora de Caacupé (88) — 2027-01-01

- Propuesta creada: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-CAACUPE.md`, commit `ab14e6c487ec4e39a2826a2c45bd2cb10237b2ca`.
- Matriz ya documentada: nueve jornadas; temas, títulos e intenciones cotejados con `days[n]`; fuente primaria u oficial identificada; paráfrasis originales; control de similitudes transversal registrado.
- Estados 9/9: verificación documental `verificada`, revisión editorial `propuesta_en_revision`, derechos `cita_por_evaluar`, integración `no_integrada`.
- JSON `data/virgen-de-caacupe.json` SHA `bb1d292509ca5eee57f31a7bb6504576a4ebfa27`, intacto.
- Historia: Juan Pablo II (1988, 1992), Francisco (2015), Secretaría Nacional de Cultura (2025), Ley 7702/2026. El escultor indígena se menciona como tradición; no se da por probado el nombre José ni el relato de la inundación.
- Avance aprobado: 87/119 novenas; 783/1.071 jornadas (73.11 %). La novena 88 no se cuenta como aprobada.
- PR #246 permanece Draft, sin fusionar.


## Aprobación global de Nuestra Señora de Caacupé (88) — 2027-01-01

El usuario aprobó globalmente las nueve jornadas. Las nueve filas pasan a `revision_editorial=aprobada_por_usuario`. Se mantienen `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. JSON intacto; no se autorizó integración ni fusión.

- Commit matriz: `b4540338622a86d5487725873a720e480d7e22fb`; blob SHA: `ef4243e40d7da38e91e219dade1f5a9ea5caf24f`.
- Commit propuesta: `509c11ac399f4fdee219641d9f6cca26a6c7ad06`.
- Recuento recalculado: **88/119 novenas; 792/1.071 jornadas (73.95 %)**. Pendientes: 31 novenas, 279 jornadas.
- Siguiente según catálogo: **Nuestra Señora de la Merced**, ID `virgen-de-la-merced`, archivo `data/virgen-de-la-merced.json`.
- PR #246 permanece Draft y sin fusionar.


## Auditoría documental de Nuestra Señora de la Merced (89) — 2027-01-01

- JSON leído íntegramente, nueve jornadas, SHA `9ffcaa8cd1465ddba2a44182f6891cfa653547f4`; no modificado.
- Propuesta creada: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-LA-MERCED.md`, commit `c7e0cefe72711cbc10bc371e84f8a0351607e2f2`.
- Matriz actualizada: commit `c18138e0bcad8c3d61a3ddea7e122aa8c538b608`; 9/9 jornadas con campos obligatorios completos.
- Estados 9/9: `verificacion_documental=verificada`, `revision_editorial=propuesta_en_revision`, `estado_derechos=cita_por_evaluar`, `integracion_app=no_integrada`.
- Fuentes: documentos de Juan Pablo II (1980, 1998), Francisco (2017, 2022), León XIV (*Dilexi te*, 2025), Orden de la Merced y Conferencia Episcopal Peruana. Se distingue la tradición fundacional de la documentación acreditada; no se atribuyen escritos personales a Pedro Nolasco.
- Avance aprobado: 88/119 novenas; 792/1.071 jornadas (73.95 %). La novena 89 no cuenta como aprobada.
- PR #246 permanece Draft y sin fusionar; JSON intacto.


## Aprobación global de Nuestra Señora de la Merced (89) — 2027-01-01

El usuario aprobó globalmente las nueve jornadas. Las nueve filas pasan a `revision_editorial=aprobada_por_usuario`. Se mantienen `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. JSON intacto; no se autorizó integración ni fusión.

- Commit matriz: `7cd3b3ea5cb8a39f4f412ed370d37e6cedafa809`; blob SHA: `50f956b25c80aa98072f7e00ff324e8a2672684d`.
- Commit propuesta: `6b07c420bbe9a2995da9796b1cbfa1ea7a6d06e6`.
- Recuento recalculado: **89/119 novenas; 801/1.071 jornadas (74.79 %)**. Pendientes: 30 novenas, 270 jornadas.
- Siguiente según catálogo: **Nuestra Señora de la Altagracia**, ID `virgen-de-la-altagracia`, archivo `data/virgen-de-la-altagracia.json`.
- PR #246 permanece Draft y sin fusionar.


## Auditoría documental de Nuestra Señora de la Altagracia (90) — 2027-01-01

- JSON leído íntegramente, nueve jornadas, SHA `12da4ad9111c2408b147e86dd557daa217f6597f`; no modificado.
- Propuesta creada: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-LA-ALTAGRACIA.md`, commit `99ff6fc6a38c2f782f81f29175303dcdf8fbb9e9`.
- Matriz actualizada: commit `cb941324097821785e2d0f1449a1ab9ec749ba9a`, blob SHA `48766df131e7250dfc2f4d2ef1a5cdbaae4a57d8`; campos obligatorios completos 207/207.
- Estados 9/9: `verificacion_documental=verificada`, `revision_editorial=propuesta_en_revision`, `estado_derechos=cita_por_evaluar`, `integracion_app=no_integrada`.
- Fuentes: homilía y consagración de Juan Pablo II (1992), carta pastoral de la Conferencia del Episcopado Dominicano (2024), Vatican News y Museo de la Altagracia. La tradición de los Trejo se distingue de otros relatos devocionales; coronación 1922 documentada.
- Avance aprobado: 89/119 novenas; 801/1.071 jornadas (74.79 %). La novena 90 no cuenta como aprobada.
- PR #246 permanece Draft y sin fusionar; JSON intacto.


## Aprobación global de Nuestra Señora de la Altagracia (90) — 2027-01-01

El usuario aprobó globalmente las nueve jornadas. Las nueve filas pasan a `revision_editorial=aprobada_por_usuario`. Se mantienen `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. JSON intacto; no se autorizó integración ni fusión.

- Commit matriz: `60b3cd07601d961f48b8809a1e3233ade97c428e`; blob SHA: `682dfd4307ae59379e66cfbb2e38cc87416abd30`.
- Commit propuesta: `e8947ff31e3a802d14bfa4e86e6eb5a8a0abbb01`.
- Recuento recalculado desde CSV: **90/119 novenas; 810/1.071 jornadas (75.63 %)**.
- Siguiente elemento de `data/catalog/maria.json`: **Nuestra Señora de Copacabana**, ID `virgen-de-copacabana`, archivo `data/virgen-de-copacabana.json`.
- PR #246 permanece Draft y sin fusionar.


## Auditoría documental de Nuestra Señora de Copacabana (91) — 2027-01-01

- JSON leído íntegramente, nueve jornadas, SHA `f7975bf88a95fdf33d120e0805b7595bd56f3be9`; no modificado.
- Hallazgo clave: se localizó una relación autobiográfica atribuida a Francisco Tito Yupanqui, incorporada por Alonso Ramos Gavilán en el Libro II, cap. VI (edición ABNB 2015, p. 300 y ss.). Se prioriza en los días 1 y 2; adaptación documental en Van den Berg, introducción, pp. 40-47. No se atribuyen palabras no verificadas.
- Calendario: 2 de febrero es Fiesta en el calendario litúrgico propio boliviano; 5 de agosto es celebración devocional local sin rango litúrgico propio.
- Propuesta creada: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-COPACABANA.md`, commit `bbb8b48c3bb365c7637e16ea6798f8ac93f72a10`.
- Matriz actualizada: commit `a166231f2b132074e134e6e2fbfa82af55fe422e`, blob SHA `76b4d5eaf08e2c1a16b1d24b99f3ad23eed733f8`; campos obligatorios completos 207/207.
- Estados 9/9: `verificacion_documental=verificada`, `revision_editorial=propuesta_en_revision`, `estado_derechos=cita_por_evaluar`, `integracion_app=no_integrada`.
- Avance aprobado: 90/119 novenas; 810/1.071 jornadas (75.63 %). Copacabana 91 no cuenta como aprobada.
- PR #246 permanece Draft y sin fusionar; JSON intacto.


## Auditoría documental de Nuestra Señora de Copacabana (91) — 2027-01-01, cierre revisado

- Revalidación de estructura de matriz: 1071 filas de datos, 29 columnas, 1071 claves únicas; Copacabana 9/9. Campos esenciales revisados: completos.
- La relación autobiográfica atribuida a Francisco Tito Yupanqui, reproducida en Ramos Gavilán, Libro II, cap. VI, y editada críticamente por ABNB (2015), se utiliza como fuente propia en días 1, 2 y 9. La edición moderna declara derechos; la propuesta usa paráfrasis originales.
- La matriz fue ajustada después del control transversal: pregunta d2 reformulada; lectura d9 pasa a la relación de Tito Yupanqui; intención d1 mantiene su fórmula de patronazgo nacional por fidelidad al JSON, con coincidencia de patrón frente a El Quinche y Caacupé documentada.
- Métricas máximas finales: paráfrasis 0,326; reflexión 0,298; pregunta 0,533; intención 0,714 (d1; fórmula nacional compartida con El Quinche y Caacupé).
- Último commit de matriz: `c3600295a0df2eef7bf031538dc49a60d1d33ae7`; propuesta revisada commit `9ce65ab1ab9215a2cde81397432f995234233a6d`; README commit `d0d29ee3faa07e0250af58ec0b23ff490f520bc2`.
- Avance editorial aprobado: **90/119 novenas; 810/1.071 jornadas (75,63 %)**. Copacabana permanece propuesta en revisión, no suma al avance.
- JSON `data/virgen-de-copacabana.json` SHA `f7975bf88a95fdf33d120e0805b7595bd56f3be9`, intacto. PR #246 Draft, sin fusión.


## Aprobación global de Nuestra Señora de Copacabana (91) — 2027-01-01

El usuario aprobó globalmente las nueve jornadas. Las nueve filas pasan a `revision_editorial=aprobada_por_usuario`. Se mantienen `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. JSON intacto; no se autorizó integración ni fusión.

- Commit matriz: `f9a6c595cd563afc0273a5490e315d1938a49a76`; blob SHA: `e0c631e1c2a5f628ed82138f0adb438ec1603cdf`.
- Commit propuesta: `187cdb64075f6cd416534e33c7f6f6251eede926`.
- Recuento recalculado desde CSV: **92/119 novenas; 828/1.071 jornadas (77.31 %)**.
- Siguiente elemento de `data/catalog/maria.json`: **Santa María la Antigua**, ID `santa-maria-la-antigua`.
- PR #246 permanece Draft y sin fusionar.


## Corrección de recuento — aprobación Copacabana (91)

La aprobación de Copacabana se registró correctamente en sus nueve filas. El recuento se recalculó directamente desde las 1.071 filas: **91/119 novenas y 819/1.071 jornadas (76,47 %)**. La anotación previa que indicaba 92/119 y 828/1.071 fue un doble conteo de la novena recién aprobada; queda expresamente invalidada. Santa María la Antigua es la novena **92** y tiene 0/9 jornadas aprobadas.


## Auditoría documental de Santa María la Antigua (92) — 2027-01-01

- JSON cotejado: `data/santa-maria-la-antigua.json`, SHA `8710faa190326757e96b04bbf0d9f2add5b66d43`, nueve jornadas; no modificado.
- Historia verificada con Arquidiócesis de Panamá y documentos de la Santa Sede: primera diócesis en tierra firme americana erigida el 9-09-1513; traslado de sede en 1524; patronazgo nacional confirmado el 27-02-2001; solemnidad propia panameña el 9 de septiembre.
- Hallazgo de corrección pendiente: el JSON afirma que Benedicto XVI recordó en 2009 la proximidad del quinto centenario. Su discurso oficial del 30-10-2009 no hace esa mención. La propuesta deja la corrección señalada, sin tocar JSON.
- Propuesta: `PROPUESTA-EDITORIAL-SANTA-MARIA-LA-ANTIGUA.md`, commit `31ffa5c934fc0033c9c466fd24c4c3c29566fa23`.
- Matriz commit `7254cb1d6eb2d1936912bf8aac51c439cdaac036`, blob SHA `f66c2645015a5cbf3332d68152686e5dbc668dca`; campos requeridos completos 207/207.
- Estados 9/9: `verificacion_documental=verificada`, `revision_editorial=propuesta_en_revision`, `estado_derechos=cita_por_evaluar`, `integracion_app=no_integrada`.
- Avance editorial aprobado: **91/119 novenas; 819/1.071 jornadas (76.47 %)**. Santa María la Antigua no suma todavía al avance.
- JSON intacto, sin integración; PR #246 Draft y sin fusión.


## Cierre de auditoría Santa María la Antigua (92) — control transversal final

- Métricas Jaccard finales frente a las otras 1.062 jornadas: paráfrasis **0,341** (día 8, Altagracia 90 d6); reflexión **0,274** (día 6, Suyapa 85 d7); pregunta **0,471** (día 3, Luján 82 d4); intención **1,000** (día 2, Caacupé 88 d2).
- La intención d2 coincide literalmente con Caacupé 88 d2 (“Por quienes atraviesan dificultades”). Se conserva en matriz por fidelidad al JSON y se ofrece en la propuesta una alternativa específica para Panamá, sujeta a aprobación editorial; no se modifica JSON.
- Pregunta d1, reflexión d3 y paráfrasis d6 fueron reformuladas tras las alertas de similitud.
- Último commit de matriz: `b9b377f8a421fe7c7aa6443c7dde7f2001f0bc8d`; blob SHA actual `54e30059c275e1accd990a0f44f281daff276086`. JSON SHA `8710faa190326757e96b04bbf0d9f2add5b66d43`, intacto.
- PR #246: estado `open`, draft=true, merged=false, head `a6386a8bc23a2a6b1c1d4ae379260ae1ed1de507`; sin cambios en esta auditoría.
- Avance aprobado verificado desde matriz: **91/119 novenas; 819/1.071 jornadas (76,47 %)**. Santa María la Antigua (92) sigue pendiente de aprobación global.


## Aprobación global de Santa María la Antigua (92) — 2027-01-02

El usuario aprobó globalmente las nueve jornadas. Las nueve filas pasan a `revision_editorial=aprobada_por_usuario`. Se mantienen `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. JSON intacto; no se autorizó integración ni fusión.

- Commit matriz: `7d14343f30cad1a10be5364cd2b7fba49e018f43`; blob SHA: `b33e32356aa6d4000f576fed2fb5946ecf6d1f1c`.
- Commit propuesta: `e53959e68621ed79832e47a40f925d1d2daf2467`.
- Recuento recalculado desde CSV: **93/119 novenas; 837/1.071 jornadas (78.15 %)**.
- Siguiente novena en `data/catalog/maria.json`: **Nuestra Señora Reina de la Paz (93)**, ID `nuestra-senora-reina-de-la-paz`.
- PR #246 permanece Draft y sin fusionar.


## Corrección de recuento — Santa María la Antigua (92)

El registro de aprobación se completó correctamente, pero el cálculo de avance del apunte inmediatamente anterior contó dos veces las nueve filas recién aprobadas. El recuento recalculado desde la matriz vigente es **92/119 novenas y 828/1.071 jornadas (77.31 %)**. El valor anterior de 93/119 y 837/1.071 queda invalidado. La siguiente novena del catálogo es la **93: Nuestra Señora Reina de la Paz**.


## Auditoría documental de Nuestra Señora Reina de la Paz (93) — 2027-01-02

- JSON cotejado: `data/nuestra-senora-reina-de-la-paz.json`, SHA `150db7299df97d79d08498cf4401f3946282aed9`; nueve jornadas, sin modificar.
- Se verificó la secuencia de temas, títulos e intenciones con `days[n]` del JSON.
- Historia y devoción cotejadas con la Diócesis de San Miguel, su instructivo litúrgico de 2020 y Vatican News: tradición del hallazgo del 21-11-1692, solemnidad patronal local del 21 de noviembre y coronación pontificia del 21-11-1921. La tradición se identifica como tal, no como hecho demostrado en cada detalle.
- Contexto doctrinal: documentos de san Juan Pablo II sobre El Salvador (1980–1988) distinguen reconciliación, justicia, derechos humanos y rechazo de la violencia; no se propone perdón forzado ni reconciliación sin verdad y justicia.
- Propuesta: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-REINA-DE-LA-PAZ.md`, commit `8134996ca7e1364112d79467d5e10c17031b216b`.
- Matriz commit `363f105439ebd5208ffce991a1f69effaca12ed1`, blob SHA `a13cc7efbef6d25464da54d643e1eebdfdd7e094`; campos obligatorios completos 207/207.
- Estados 9/9: `verificacion_documental=verificada`, `revision_editorial=propuesta_en_revision`, `estado_derechos=cita_por_evaluar`, `integracion_app=no_integrada`.
- Avance aprobado antes de esta novena: **92/119 novenas; 828/1.071 jornadas (77.31 %)**. Reina de la Paz no suma aún al avance.
- JSON y `fuentes.json` intactos; sin integración; PR #246 Draft y sin fusión.


## Cotejo final Reina de la Paz — 2027-01-02

- Máximos Jaccard tras afinar día 9: paráfrasis 0.400; reflexión 0.328; pregunta 0.421; intención 1.000. La coincidencia literal de intención d2 con Caacupé 88 d2 permanece por fidelidad al JSON; la propuesta incluye alternativa editorial específica, no incorporada al dato vigente.
- La fuente del día 9 se sustituyó por el discurso de san Juan Pablo II del 23-11-2001, n. 10, que identifica expresamente a la advocación como Patrona de El Salvador.
- El instrumento canónico original y la fecha exacta del reconocimiento del patronazgo aún no han sido localizados; no se afirma fecha de decreto.
- Matriz commit `55a664d77b96725e2ff78f8dc5749f5411c02970`; propuesta commit `777216faec448924f17cd37cb999637f95c2dc1c`.




## Control de secuencia — 2027-01-02

La novena 94, Nuestra Señora de los Ángeles, se mantiene sin auditar hasta que el usuario apruebe globalmente la novena 93, Nuestra Señora Reina de la Paz. Sus nueve filas de matriz conservan únicamente los datos de identificación; los campos editoriales permanecen vacíos. La propuesta preliminar de la novena 94 se retiró para respetar la aprobación secuencial por bloques.


## Auditoría documental de Nuestra Señora Reina de la Paz (93) — 2027-01-02

- Se revisaron las nueve jornadas, progresión y coherencia pastoral. Temas, títulos e intenciones coinciden literalmente con el JSON vigente.
- Se verificaron fuentes primarias de la Santa Sede para los días 1–7 y 9. Día 8 utiliza la historia publicada por la Diócesis de San Miguel como fuente institucional secundaria trazable; la tradición de 1692 no se presenta como hecho demostrado por una fuente contemporánea.
- Correcciones: día 2 afinado para corresponder al tema Fe; día 3 localizador corregido a n. 3; día 8 nivel de fuente corregido a `C_secundaria_trazable`; día 9 sustituida fuente periodística por el discurso original de san Juan Pablo II (23-11-2001, n. 10).
- Jaccard transversal máximo frente a otras 1.062 jornadas: paráfrasis 0,400; reflexiones 0,328; preguntas 0,421; intenciones 1,000. La intención d2 coincide literalmente con Caacupé 88 d2; se conserva por fidelidad al JSON y se advierte en propuesta.
- Propuesta: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-REINA-DE-LA-PAZ.md`.
- Estados en las nueve jornadas: `verificacion_documental=verificada`, `revision_editorial=propuesta_en_revision`, `estado_derechos=cita_por_evaluar`, `integracion_app=no_integrada`.
- JSON intacto, SHA `150db7299df97d79d08498cf4401f3946282aed9`. PR #246 sigue abierto como Draft y sin fusionar.
- Avance editorial aprobado: **92/119 novenas; 828/1.071 jornadas (77,31 %)**. Reina de la Paz (93) queda pendiente de aprobación global.


### Identificadores de control — novena 93

- Matriz blob SHA: `10c9247230378221e9d2e7d43ec966a5c04c08b2`.
- Propuesta blob SHA: `8cfa32bb9ad8adcc38a3de363551e8c2e4baaae6`.
- Estado actual blob SHA: `21cb56c6e748471ae83548115c71215a12f9dc96`.
