# Auditoría editorial individual de las novenas

## Objetivo y regla de trabajo

Revisar individualmente las **121 novenas publicadas**: 68 Santos, 9 Beatos, 35 Advocaciones marianas y 9 Devociones. De ellas, 119 siguen la estructura estándar y dos son estructuras especiales protegidas: Divina Misericordia y Novena de Aguinaldos. Santo Niño de Atocha forma parte de las nueve devociones publicadas. El archivo `docs/registro-auditoria-novenas.csv` es el inventario vigente; las tablas históricas de este documento no deben usarse como contador actual.

Cada novena pasa por dos niveles distintos:
1. **Auditoría estructural:** nueve jornadas, campos presentes, diversidad entre jornadas, apertura/cierre, oraciones configuradas, fuentes y excepciones litúrgicas.
2. **Revisión editorial y doctrinal:** exactitud histórica, fuentes primarias/eclesiales, citas, cronología, coherencia temática, progresión espiritual, redacción, intención y oración de cada día.

Una novena no se considera aprobada por tener nueve objetos JSON o textos distintos. La aprobación requiere revisar el contenido y sus fuentes.

## Inventario y progreso

**Línea base actual:** 121 novenas publicadas; 119 de estructura estándar y dos de estructura especial (Divina Misericordia y Aguinaldos), todas incluidas en el inventario y la auditoría. El cribado automático identificó 13 repeticiones exactas en `life.text` y 2.419 campos cortos como señales de lectura; estas señales no equivalen por sí solas a defectos ni a aprobación editorial.


| Categoría | Publicadas |
|---|---:|
| Santos | 68 |
| Beatos | 9 |
| Advocaciones marianas | 35 |
| Devociones | 9 |
| **Total de novenas publicadas** | **121** |
| Novenas de estructura estándar | 119 |
| Novenas de estructura especial | 2 |

- [x] Inventario de los cuatro catálogos actualizado: 121 novenas.
- [x] Incorporación de Santo Niño de Atocha al inventario.
- [ ] Diagnóstico estructural de las 121 novenas (119 estándar y 2 especiales).
- [ ] Revisión editorial y doctrinal de las 121 novenas, respetando las dos estructuras especiales.
- [ ] Revisión independiente de Divina Misericordia y Aguinaldos, respetando sus estructuras.
- [ ] Verificación de enlaces y trazabilidad de las fuentes declaradas.
- [ ] Establecer revisión recurrente para cada nueva incorporación.

## Primera pasada estructural: contenidos 1–30

El cribado automatizado verificó presencia de nueve jornadas, oración inicial, cierre, fuentes declaradas y diversidad textual en vida, aprendizaje, reflexión, intención, oración y compromiso. Los resultados son una señal de revisión, no un dictamen doctrinal.

| N.º | Contenido | Jornadas | Apertura | Fuentes | Resultado del cribado |
|---:|---|---:|---|---:|---|
| 1 | San José | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 2 | San Antonio de Padua | 9 | Sí | 7 | Sin repetición exacta en los campos diarios medidos |
| 3 | San Agustín de Hipona | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 4 | San Benito Abad | 9 | Sí | 7 | Sin repetición exacta en los campos diarios medidos |
| 5 | San Francisco de Asís | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 6 | San Ignacio de Loyola | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 7 | San Juan Bautista | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 8 | San Juan Bosco | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 9 | San Martín de Porres | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 10 | San Pío de Pietrelcina | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 11 | San Pedro Claver | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 12 | San Camilo de Lelis | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 13 | San Carlo Acutis | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 14 | San Cayetano | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 15 | San Expedito | 9 | Sí | 3 | Sin repetición exacta; verificar calidad y autoridad de las fuentes |
| 16 | San José Gregorio Hernández | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 17 | San Josemaría Escrivá | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 18 | San Judas Tadeo | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 19 | San Pier Giorgio Frassati | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 20 | Santa Rita de Casia | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 21 | Santa Rosa de Lima | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 22 | Santa Teresa de Ávila | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 23 | Santa Teresita de Lisieux | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 24 | Santa Catalina de Siena | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 25 | Santa Eduviges de Silesia | 9 | Sí | 3 | **Corregido en el primer lote:** aprendizaje diferenciado; revisión doctrinal pendiente |
| 26 | Santa Faustina Kowalska | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 27 | Santa Filomena | 9 | Sí | 2 | Sin repetición exacta; verificar cuidadosamente la base histórica y las fuentes |
| 28 | Santa Gemma Galgani | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 29 | Santa Laura Montoya | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 30 | Santa Margarita María de Alacoque | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |

### Hallazgos concretos que requieren corrección editorial

**Santa Eduviges de Silesia**
- Hallazgo inicial: `learning.text` estaba repetido exactamente en los nueve días.
- Corrección aplicada en esta rama: nueve enseñanzas diferenciadas, vinculadas con familia, caridad, pérdidas, reconciliación, vida consagrada, oración, responsabilidad y legado.
- Se incorporó Vatican News como fuente biográfica oficial adicional. La revisión histórica y doctrinal completa sigue pendiente.

**Nuestra Señora del Rosario de Andacollo**
- Hallazgo inicial: `life.text`, `learning.text` y `action` se repetían sin cambios en las nueve jornadas. Las reflexiones, intenciones y oraciones del día sí eran diferentes.
- Corrección aplicada en esta rama: se redactaron nueve consideraciones y aprendizajes progresivos, así como nueve compromisos específicos.
- Se añadieron referencias de la Arquidiócesis de La Serena, la Conferencia Episcopal de Chile, la Biblioteca Nacional y fuentes patrimoniales chilenas. El relato del hallazgo se identifica expresamente como tradición/leyenda, separado de datos históricos documentados.
- La invocación breve de cierre repetida («ruega por nosotros») se conserva como respuesta devocional común; no se considera repetición editorial defectuosa.

**Santa Filomena y San Expedito**
- La cantidad de fuentes declaradas es reducida (dos y tres, respectivamente). No implica por sí sola que el contenido sea incorrecto, pero exige revisar con especial rigor qué se puede afirmar históricamente, qué pertenece a la tradición y qué no está documentado.

## Segunda pasada estructural: contenidos 31–40

| N.º | Contenido | Jornadas | Apertura | Fuentes | Resultado del cribado |
|---:|---|---:|---|---:|---|
| 31 | Santo Tomás de Aquino | 9 | Sí | 2 | Campos diarios diferenciados; ambas fuentes declaradas son oficiales, revisar suficiencia temática |
| 32 | Santos Cosme y Damián | 9 | Sí | 5 | Usa estructura alternativa con citas bíblicas, intención y oración en texto simple; no exigir bloques `life`/`learning` |
| 33 | San Juan Diego | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 34 | San José Sánchez del Río | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 35 | San Pedro de San José de Betancur | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 36 | San Óscar Arnulfo Romero | 9 | Sí | 5 | **Corregido en esta rama:** biografía e intenciones repetidas sustituidas por etapas y peticiones diferenciadas |
| 37 | Santa Mariana de Jesús | 9 | Sí | 3 | Sin repetición exacta en los campos diarios medidos |
| 38 | Santo Toribio de Mogrovejo | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 39 | San Juan Macías | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 40 | Santa Teresa de Jesús de los Andes | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |

### Hallazgos del segundo lote

**San Óscar Arnulfo Romero**
- La biografía de los nueve días y la intención genérica estaban repetidas.
- Corrección aplicada: se distribuyeron etapas documentadas de su vida —formación, ministerio sacerdotal, servicio episcopal, Santiago de María, arzobispado, acompañamiento en la violencia, homilías y martirio— y se diferenciaron las intenciones.
- Se añadió la biografía del Dicasterio para las Causas de los Santos como fuente oficial. La revisión doctrinal completa de cada jornada permanece pendiente.

**Santos Cosme y Damián**
- El contenido utiliza una estructura distinta: cada día contiene cita bíblica, virtud, reflexión, intención, oración y compromiso.
- No tiene campos `life` y `learning`; esto no se clasifica como error porque la estructura es coherente con el enfoque de la novena. La revisión deberá comprobar la selección bíblica y la fidelidad de la tradición sobre los santos médicos.

**Santo Tomás de Aquino**
- Declara dos fuentes, ambas oficiales (Santa Sede y USCCB). La cantidad no constituye por sí misma una deficiencia; se revisará que cubran los hitos biográficos y las atribuciones intelectuales que se utilicen.

## Tercera pasada estructural: contenidos 41–50

| N.º | Contenido | Jornadas | Apertura | Fuentes | Resultado del cribado |
|---:|---|---:|---|---:|---|
| 41 | San Alberto Hurtado | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 42 | San José Gabriel del Rosario Brochero | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 43 | Santa Carmen Rendiles Martínez | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 44 | San Juan Pablo II | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 45 | San Maximiliano María Kolbe | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 46 | Santa Mónica | 9 | Sí | 3 | Sin repetición exacta en los campos diarios medidos |
| 47 | Santa Bernardita Soubirous | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 48 | Santa Clara de Asís | 9 | Sí | 3 | Sin repetición exacta en los campos diarios medidos |
| 49 | San Chárbel Makhlouf | 9 | Sí | 3 | Sin repetición exacta en los campos diarios medidos |
| 50 | Santa Marta de Betania | 9 | Sí | 2 | Sin repetición exacta; revisar suficiencia de fuentes para distinguir los datos evangélicos de la tradición |

En este lote, los nueve días y los campos medidos presentan contenido diferenciado. Esto no equivale a aprobación doctrinal: se mantiene pendiente contrastar las afirmaciones con las fuentes declaradas, especialmente en los contenidos con dos o tres referencias.

## Novena de Aguinaldos — n.º 120

Fuente de referencia: `Novena_de_Aguinaldos_Colombiana_Completa_PDF.pdf`, documento de 20 páginas.

- Páginas 3–6: oración para todos los días, oración a la Santísima Virgen, oración a San José y oración al Niño Jesús.
- Páginas 7–15: consideraciones de los nueve días.
- Páginas 16–17: gozos al Niño Jesús.
- Página 18 en adelante: villancicos tradicionales, que se excluyen de la app.
- No incorporar la tabla de contenido.
- Conservar literalmente el texto de la fuente, incluidos los gozos y las indicaciones de Padrenuestros, Avemarías y Glorias.
- Orden diario acordado para la experiencia: consideración del día; oración para todos los días; oración a la Santísima Virgen; oración a San José; gozos; oración al Niño Jesús, respetando las indicaciones de rezos que correspondan.
- Día 9: la fuente indica que lo demás se reza como en el día primero; no duplicar ni inventar una versión alternativa.
- No aplicarle el renderizado genérico de las otras 119 novenas.

## Hallazgos de validación técnica posterior al PR #156

El workflow E2E terminó con conclusión `success`, pero el reporte adjunto conserva trazas de intentos fallidos:
- `calendar-agenda.spec.js`: no encontró la tarjeta de celebración del día en una prueba de Biblioteca.
- `accessibility-audit.spec.js`: se detectaron contrastes inferiores a WCAG AA, incluidos textos pequeños y el botón «Rezar» sobre fondo azul claro.

Deben corregirse y revalidarse; el estado verde del workflow no borra estos hallazgos del reporte.

## Criterio de cierre por novena

Una novena solo pasa a «revisada» cuando:
- [ ] Las nueve jornadas tienen progresión temática real.
- [ ] No hay bloques repetidos por copia accidental.
- [ ] Las afirmaciones históricas están respaldadas por fuentes suficientes.
- [ ] Las citas y atribuciones son exactas y verificables.
- [ ] Las oraciones tradicionales se conservan fielmente y se distinguen de textos editoriales nuevos.
- [ ] Las intenciones, compromisos y oraciones corresponden al tema de cada día.
- [ ] La estructura litúrgica/devocional propia se respeta.
- [ ] El JSON y la vista de la app pasan validación y pruebas.
- [ ] Se revisan accesibilidad, lectura móvil y funcionamiento sin conexión.


## Cuarta pasada estructural y revisión editorial: contenidos 51–60

Lote revisado sobre los archivos JSON de `main` después de la integración del PR #193. La revisión se hizo contenido por contenido, contrastando estructura, progresión de las nueve jornadas, afirmaciones biográficas, atribuciones de citas y fuentes declaradas. El cribado automatizado confirma nueve jornadas completas y campos diarios diferenciados en los diez contenidos. Esto no equivale a aprobación doctrinal definitiva.

| N.º | Contenido | Jornadas | Campos diarios | Fuentes | Resultado editorial y doctrinal |
|---:|---|---:|---|---:|---|
| 51 | Santa Marta de Betania | 9 | Completos y diferenciados | 2 | La base evangélica está bien delimitada; el decreto de 2021 confirma la memoria conjunta de Marta, María y Lázaro el 29 de julio. Tradiciones posteriores se distinguen de los Evangelios. |
| 52 | Santa Teresa de Calcuta | 9 | Completos y diferenciados | 3 | Cronología general y fundación de las Misioneras de la Caridad respaldadas por fuentes de la Santa Sede. La frase popular se presenta como atribución, no como cita literal documentada. |
| 53 | San Francisco Javier | 9 | Completos y diferenciados | 3 | Trayectoria misionera, paso por India, Molucas y Japón, y muerte en Sancián contrastados con la catequesis de la Santa Sede. Revisar en una pasada posterior el lenguaje sobre evangelización intercultural y contexto colonial para evitar simplificaciones. |
| 54 | San Luis Gonzaga | 9 | Completos y diferenciados | 1 tras corrección | **Corrección aplicada:** se retiró una URL atribuida a una audiencia de Benedicto XVI que no corresponde a San Luis Gonzaga. Se conserva la fuente biográfica de la Compañía de Jesús. La cronología de su muerte y el patronazgo se deben mantener ligados a fuentes específicas en futuras ampliaciones. |
| 55 | Santa Lucía de Siracusa | 9 | Completos y diferenciados | 3 | El texto reconoce que los datos biográficos son inciertos y separa el culto antiguo de los relatos legendarios sobre los ojos. El culto del 13 de diciembre está respaldado por fuentes eclesiales. |
| 56 | Santa Cecilia | 9 | Completos y diferenciados | 3 | Distingue correctamente la antigüedad del culto de los relatos hagiográficos sobre su martirio y su asociación musical. El patronazgo musical se atribuye a la piedad popular, no a un hecho biográfico probado. |
| 57 | Santa Bárbara | 9 | Completos y diferenciados | 2 | El texto advierte que los detalles biográficos son legendarios. **Pendiente de refuerzo documental:** las fuentes declaradas no tienen la misma autoridad que las fuentes eclesiales primarias; no ampliar datos de vida, martirio o patronazgos sin nuevas referencias fiables. |
| 58 | San Roque | 9 | Completos y diferenciados | 3 | Buena cautela hagiográfica: Montpellier, la atención a enfermos y el episodio del perro se presentan como tradición. Evita convertir relatos tardíos en hechos comprobados. |
| 59 | San Pancracio | 9 | Completos y diferenciados | 4 | La antigüedad del culto romano y la memoria del joven mártir se apoyan en la Pontificia Academia Cultorum Martyrum. La asociación con trabajo y necesidades económicas se identifica como devoción popular, no como promesa de prosperidad. |
| 60 | San Patricio | 9 | Completos y diferenciados | 3 | La propia *Confessio* se usa como fuente principal y permite distinguir cautiverio y misión de leyendas posteriores. La fecha de muerte se expresa con cautela. |

### Corrección aplicada en el lote

**San Luis Gonzaga — fuente no pertinente**
- Se detectó que la URL `hf_ben-xvi_aud_20090603.html` estaba catalogada como fuente sobre San Luis Gonzaga, pero la audiencia general del 3 de junio de 2009 no corresponde a ese santo.
- Se eliminó esa referencia del JSON. Se mantiene la biografía de la Compañía de Jesús: https://www.jesuits.global/es/saint-blessed/san-luis-gonzaga/
- No se sustituyó por una referencia que no se hubiera comprobado directamente.

### Observaciones para la siguiente revisión

- **Santa Bárbara:** conservar la distinción entre culto antiguo y biografía legendaria; reforzar fuentes antes de afirmar detalles sobre su vida o martirio.
- **San Roque y Santa Cecilia:** mantener explícita la diferencia entre tradición hagiográfica y dato históricamente documentado.
- **San Francisco Javier:** conservar el contexto histórico de la misión en Asia y evitar presentar la expansión misionera como un proceso sin tensiones culturales.
- **Santa Teresa de Calcuta:** mantener las citas atribuidas como tales mientras no se disponga de una fuente primaria que permita fijar su literalidad.

### Resultado del lote 51–60

- [x] Diez archivos revisados individualmente.
- [x] Nueve jornadas por novena.
- [x] Campos diarios medidos completos y sin repeticiones exactas accidentales.
- [x] Apertura y cierre presentes en la estructura de los diez archivos.
- [x] Fuentes y citas examinadas.
- [x] Una referencia bibliográfica incorrecta retirada de San Luis Gonzaga.
- [ ] Revisión doctrinal final con aprobación de cada novena.
- [ ] Refuerzo de fuentes para Santa Bárbara.
- [ ] Pruebas de renderizado, lectura móvil y funcionamiento sin conexión del lote integrado.

El lote queda registrado como **revisión editorial realizada con una corrección de fuente**, no como aprobación doctrinal final de las diez novenas.


## Quinta pasada estructural y revisión editorial: contenidos 61–70

Se revisaron individualmente los contenidos 61 a 70, comprobando nueve jornadas, campos de formación, progresión temática, citas bíblicas, afirmaciones históricas y trazabilidad de las fuentes.

| N.º | Contenido | Resultado de la revisión |
|---:|---|---|
| 61 | San Pedro Apóstol | Nueve jornadas completas. La primacía de Pedro debe expresarse en continuidad con los Evangelios y la tradición de la Iglesia, sin confundir textos bíblicos con formulaciones devocionales. Fuentes vaticanas y litúrgicas pertinentes. |
| 62 | San Pablo Apóstol | Nueve jornadas completas. Buen respaldo de la cronología general y de la conversión mediante catequesis de Benedicto XVI y Francisco. Mantener diferenciados los datos de Hechos, las cartas paulinas y la tradición sobre su martirio. |
| 63 | Santiago Apóstol | Nueve jornadas completas. La ejecución por Herodes Agripa I está respaldada por Hechos 12,2. La tradición de Compostela debe diferenciarse de los datos neotestamentarios. |
| 64 | San Juan Diego | Nueve jornadas completas. Se distingue la tradición guadalupana y el *Nican Mopohua* de los datos biográficos y de canonización. Mantener la atribución de las palabras bíblicas a Mateo, no al santo. |
| 65 | San José Sánchez del Río | Nueve jornadas completas. La historia se sitúa en el contexto de la persecución religiosa mexicana. La expresión «¡Viva Cristo Rey!» se identifica como palabras tradicionalmente atribuidas y no como consigna política. Hay una URL repetida en la lista de fuentes con dos títulos; conviene depurarla en una revisión posterior. |
| 66 | San Pedro de San José de Betancur | Nueve jornadas completas. Fuentes de la Santa Sede, OFM y Dicasterio para las Causas de los Santos. Unificar la grafía del apellido en títulos y referencias (Betancur/Betancurt) según el nombre oficial de cada fuente, sin alterar citas bibliográficas. |
| 67 | San Óscar Arnulfo Romero | Nueve jornadas completas. La cronología de beatificación y canonización está respaldada por fuentes vaticanas. La frase incluida se marca como atribuida, no como cita documental literal. |
| 68 | Señor de los Milagros del Perú | **Corrección aplicada:** faltaban los bloques diarios de «Conozcamos…» y «¿Qué podemos aprender?» en las nueve jornadas. Se añadieron textos específicos bajo el rótulo «Conozcamos la devoción», adecuado para una advocación de Cristo y no para una biografía de santo. Se conserva la historia de Pachacamilla como tradición devocional, diferenciándola de los datos históricos. |
| 69 | Nuestra Señora del Perpetuo Socorro | Nueve jornadas completas. El campo `sources` contiene referencias textuales sin URL ni metadatos estructurados; la lista identifica entidades y documentos, pero necesita enlaces verificables y normalización bibliográfica. No se inventaron URL. |
| 70 | Nuestra Señora de la Dulce Espera | Nueve jornadas completas. La advocación se relaciona con la Expectación del parto y la preparación para Navidad, sin presentarla como solemnidad universal del calendario romano. El campo `sources` contiene referencias textuales sin URL ni metadatos estructurados; requiere trazabilidad documental. |

### Corrección aplicada en el lote

**Señor de los Milagros del Perú**
- Se completaron los campos de formación que faltaban en los nueve días.
- Se utilizó «Conozcamos la devoción» en lugar de «Conozcamos su vida», porque el contenido se centra en Jesucristo y en una expresión de piedad popular.
- Los textos se vincularon con la historia de Pachacamilla, la contemplación de la cruz, la conversión, la misericordia, la reconciliación, la esperanza, el servicio y la unidad.
- No se alteraron las oraciones ni las citas bíblicas existentes.

### Pendientes documentales

- **Nuestra Señora del Perpetuo Socorro:** convertir las cuatro referencias textuales existentes en registros bibliográficos verificables con URL oficial o institucional.
- **Nuestra Señora de la Dulce Espera:** localizar y enlazar la audiencia pontificia de 2022, el Ángelus de 2024 y la referencia diocesana citada; verificar que cada documento respalde exactamente la afirmación asociada.
- **San José Sánchez del Río:** eliminar la duplicación bibliográfica cuando se compruebe que ambas entradas remiten al mismo documento.
- **San Pedro de San José de Betancur:** mantener una forma de nombre coherente en el contenido y respetar la grafía original de los títulos de fuente.

### Resultado del lote 61–70

- [x] Diez contenidos revisados individualmente.
- [x] Nueve jornadas por contenido.
- [x] Campos diarios de formación comprobados.
- [x] Corrección de los dos campos formativos ausentes en las nueve jornadas del Señor de los Milagros.
- [x] Revisión de referencias bíblicas, citas y distinción entre historia, tradición y devoción.
- [ ] Normalización y verificación de fuentes de las advocaciones 69 y 70.
- [ ] Depuración de duplicados bibliográficos y uniformidad de nombres.
- [ ] Revisión doctrinal final y pruebas de renderizado, accesibilidad y funcionamiento offline.

Este registro documenta una auditoría editorial con una corrección de contenido. No constituye aprobación doctrinal definitiva del lote.


## Sexta pasada estructural y revisión editorial: contenidos 71–77

### Inventario y alcance

El índice `data/novenas.json` de `main` contiene **77 registros publicados**. La carpeta `data/` contiene 125 archivos JSON en total, de los cuales 124 son archivos de contenido y uno es el índice; por tanto, hay archivos de contenido que no están referenciados en el índice. No se asignaron arbitrariamente como novenas 78–80. Antes de continuar con la numeración 78–80, se debe reconciliar el inventario y determinar cuáles archivos son contenidos activos, históricos, auxiliares o pendientes de publicación.

### Revisión de los registros 71–77

| N.º | Contenido | Resultado |
|---|---|---|
| 71 | Beata Chiara Luce Badano | Nueve jornadas completas, oración inicial y final, y cinco fuentes. **Corrección aplicada:** la biografía resumida decía que fue diagnosticada a los 17 años, mientras que el propio desarrollo diario sitúa el diagnóstico en 1988, cuando tenía 16. Se corrigió la edad a 16 años. |
| 72 | Beato Michael McGivney | Nueve jornadas completas, fuentes vaticanas, de los Caballeros de Colón y de la Arquidiócesis de Hartford. No se detectaron URL duplicadas. |
| 73 | Beato Padre Marianito | Nueve jornadas completas y fuentes de la Santa Sede y la Diócesis de Santa Rosa de Osos. No se detectaron URL duplicadas. |
| 74 | Beato Ceferino Namuncurá | Nueve jornadas completas y fuentes vaticanas. Mantener el enfoque intercultural: distinguir los datos biográficos de la memoria y la identidad mapuche, sin reducir su identidad a una sola dimensión. |
| 75 | Beata Ana de los Ángeles Monteagudo | Nueve jornadas completas y fuentes vaticanas y dominicanas. El texto diferencia expresamente la tradición de los relatos místicos de los datos biográficos; conservar esa cautela. |
| 76 | Beata Laura Vicuña | Nueve jornadas completas y dos fuentes vaticanas. Se mantiene la advertencia explícita de no interpretar el ofrecimiento espiritual de una menor como aprobación del abuso, el daño o el sacrificio impuesto; se priorizan dignidad y protección de la niñez. |
| 77 | Beata Guadalupe Ortiz de Landázuri | Nueve jornadas completas y tres fuentes de la Santa Sede. No se detectaron URL duplicadas. |

### Resultado estructural

- [x] Siete registros del índice revisados individualmente.
- [x] Nueve jornadas por registro (63 jornadas en total).
- [x] Oración inicial y final presentes en los siete registros.
- [x] Campos diarios `life`, `learning`, `reflection`, `intention`, `prayer` y `action` presentes en las 63 jornadas.
- [x] Fuentes presentes en los siete registros; no se detectaron URL duplicadas en este lote.
- [x] Corrección de la edad del diagnóstico de Chiara Luce Badano (16 años, no 17).
- [ ] Reconciliar los 124 archivos de contenido con los 77 registros del índice antes de asignar los lotes 78–80.
- [ ] Verificar documentalmente cada afirmación biográfica y cada cita; esta pasada estructural no sustituye la comprobación externa exhaustiva.
- [ ] Revisión doctrinal final y pruebas de renderizado, accesibilidad y funcionamiento offline.

Esta revisión documenta estructura, coherencia editorial y una corrección factual interna. No constituye aprobación doctrinal definitiva del lote.


## Séptima pasada editorial: lote 78–87

### Criterio de admisibilidad eclesial

La presencia de una novena tradicional impresa no es requisito para incluir a un santo o beato reconocido por la Iglesia, ni una condición para admitir una advocación mariana con culto eclesial legítimo. Debe distinguirse entre:
- dogma o celebración del calendario litúrgico;
- advocación con culto eclesial local o nacional;
- aprobación de un fenómeno sobrenatural, que no se presume por la existencia de una devoción;
- texto tradicional documentado, adaptación o composición propia de Amigos del Cielo.

Los diez contenidos de este lote superan el criterio de admisibilidad establecido para esta revisión. No se identificó evidencia de culto expresamente prohibido o desaconsejado en estos diez casos. La conclusión no equivale a afirmar que cada título sea una solemnidad universal ni que cada novena sea un texto tradicional aprobado.

### Inventario incorporado

| N.º | Contenido | Clasificación eclesial/editorial | Observación |
|---:|---|---|---|
| 78 | Beato Fulton J. Sheen | Beato oficialmente reconocido; composición de Amigos del Cielo | Beatificado el 24 de septiembre de 2026. Vatican News informó de la celebración y lo denomina Beato. Fuente: https://www.vaticannews.va/es/iglesia/news/2026-09/beato-fulton-sheen-tagle-betificacion.html |
| 79 | Inmaculada Concepción | Dogma mariano; composición de Amigos del Cielo | No presentar el texto como una novena histórica sin fuente editorial concreta. |
| 80 | La Purísima | Devoción popular nicaragüense vinculada a la Inmaculada; composición de Amigos del Cielo | No constituye una solemnidad distinta de la Inmaculada Concepción. |
| 81 | Nuestra Señora de Covadonga | Culto mariano local con santuario y reconocimiento eclesial | No atribuir carácter de dogma ni presentar relatos tradicionales como hechos históricos probados. |
| 82 | Nuestra Señora de El Cisne | Culto mariano local ecuatoriano | Mantener la fecha del 15 de agosto como referencia devocional local, sin elevarla a fiesta universal. |
| 83 | Nuestra Señora de la Almudena | Patrona de Madrid y culto eclesial local | Revisar y deduplicar las dos referencias papales del 15 de junio de 1993 si remiten al mismo acto. |
| 84 | Nuestra Señora de la Candelaria | Culto mariano local en Cartagena de Indias | El 2 de febrero corresponde a la Presentación del Señor; no es una solemnidad mariana universal independiente. |
| 85 | Nuestra Señora de la Divina Providencia | Patrona principal de Puerto Rico por declaración pontificia | No confundir patronazgo nacional con rango litúrgico universal. |
| 86 | Nuestra Señora de los Ángeles | Patrona de Costa Rica y culto eclesial local | Presentar el relato del hallazgo de 1635 como tradición devocional. |
| 87 | Nuestra Señora de los Desamparados | Patrona de Valencia y culto eclesial local | La fiesta local se celebra el segundo domingo de mayo. |

### Correcciones aplicadas en esta pasada

- Se incorporaron los diez registros al índice `data/novenas.json`: el catálogo pasa de 77 a 87 entradas.
- Se diferenciaron los textos de aprendizaje y las acciones de los nueve días en Inmaculada Concepción, La Purísima, Covadonga, El Cisne, Almudena, Candelaria, Divina Providencia, Nuestra Señora de los Ángeles y Nuestra Señora de los Desamparados.
- Se conservaron los bloques biográficos o históricos existentes; cuando el contexto histórico es común a toda la novena, no se inventaron nueve acontecimientos diferentes.
- Se mantuvo la novena de Fulton Sheen y su condición de beato, con respaldo posterior a la celebración de beatificación.
- Los diez contenidos se atribuyen a Amigos del Cielo en sus metadatos. No se les debe presentar como novenas tradicionales publicadas cuando las fuentes disponibles solo respaldan la devoción, la historia o el marco doctrinal.

### Pendientes documentales y de producto

- Nueve archivos conservan referencias bibliográficas en texto plano. No se añadieron URL no comprobadas; deben normalizarse con enlaces oficiales o institucionales después de verificar cada documento.
- Revisar la posible duplicación de las referencias papales de la Almudena y la pertinencia exacta de las referencias de Candelaria.
- El índice incorpora los contenidos con campos básicos y búsqueda por nombre. Las facetas de intervenciones específicas y la revisión visual de imágenes deben completarse en una pasada de producto.
- Comprobar renderizado, navegación, calendario, lectura móvil y funcionamiento offline de las diez novenas integradas.

### Resultado del lote 78–87

- [x] Diez contenidos admisibles según el criterio eclesial definido.
- [x] Nueve jornadas en cada contenido.
- [x] Campos diarios principales presentes.
- [x] Repeticiones exactas de aprendizaje y acciones corregidas en los nueve contenidos marianos donde se detectaron.
- [x] Diez entradas incorporadas al índice; total de 87.
- [x] Beatificación de Fulton Sheen corroborada con fuente vaticana posterior al acto.
- [ ] Normalización documental de las fuentes de nueve contenidos.
- [ ] Revisión de metadatos de búsqueda/intervenciones e imágenes.
- [ ] Pruebas completas de integración, accesibilidad y funcionamiento offline.

Esta pasada registra una integración editorial y de catálogo. No equivale a una aprobación doctrinal definitiva ni a una verificación externa exhaustiva de todas las referencias bibliográficas.


## Lote 88–97: auditoría e integración en catálogo

**Alcance:** diez archivos JSON, noventa jornadas. Se incorporan al índice de novenas los contenidos 88–97. La inclusión editorial no equivale a declarar como histórica una novena que no tenga fuente tradicional: los textos de oración y reflexión son composiciones de Amigos del Cielo cuando no se identifica una fuente devocional publicada.

| N.º | Contenido | Fiesta indicada en el archivo | Jornadas | Observación de auditoría |
|---:|---|---|---:|---|
| 88 | Nuestra Señora de Montserrat | 27 de abril | 9 | La Abadía de Montserrat confirma la fecha y el patronazgo de las diócesis catalanas; la tradición del hallazgo se debe seguir presentando como leyenda. |
| 89 | Nuestra Señora del Pilar | 12 de octubre | 9 | La tradición pilarista se atribuye expresamente a la tradición local medieval, no a una comprobación histórica contemporánea. |
| 90 | Nuestra Señora del Rocío | Lunes de Pentecostés, según evento móvil | 9 | El archivo contiene evento devocional calculado respecto de Pascua; no se fuerza una fecha fija en el campo `feast`. |
| 91 | Nuestra Señora del Rosario de Andacollo | 26 de diciembre | 9 | Se conserva la distinción entre leyenda de origen y datos históricos/patrimoniales posteriores. |
| 92 | Nuestra Señora del Rosario de Chiquinquirá de Maracaibo | 18 de noviembre | 9 | Debe distinguirse siempre de la advocación de Chiquinquirá venerada en Colombia. |
| 93 | Nuestra Señora del Rosario de Las Lajas | 15 de septiembre | 9 | Se mantiene como devoción vinculada al santuario de Ipiales; verificar transcripción y localización exactas de `Tutela caelestis`. |
| 94 | Nuestra Señora del Valle | 8 de septiembre | 9 | Se retiró una referencia a Pío XII sobre Nuestra Señora de Coromoto por no respaldar esta advocación. |
| 95 | Nuestra Señora Reina de la Paz | 21 de noviembre | 9 | La Conferencia Episcopal de El Salvador confirma su patronazgo nacional y la celebración del 21 de noviembre. |
| 96 | San Alberto Hurtado | 18 de agosto | 9 | Biografía, beatificación y canonización respaldadas por fuentes de la Santa Sede y jesuitas de Chile. |
| 97 | San Alfonso María de Ligorio | 1 de agosto | 9 | Memoria litúrgica; se detecta una URL duplicada/obsoleta del sitio Vaticanstate que conviene retirar. |

### Correcciones realizadas en esta rama

- Se diferenciaron los nueve aprendizajes y compromisos diarios de Montserrat, Pilar, Rocío, Chiquinquirá de Maracaibo, Las Lajas, Valle y Reina de la Paz. Andacollo, San Alberto Hurtado y San Alfonso ya presentaban diferenciación en esos campos.
- Se retiró de las fuentes de Nuestra Señora del Valle la referencia no pertinente a la coronación de Nuestra Señora de Coromoto.
- Se añadieron los diez registros al catálogo `data/novenas.json`, que pasa de 87 a 97 entradas, sin duplicar identificadores.
- El evento del Rocío permanece como fecha móvil vinculada a Pentecostés y no se transforma en una fecha fija.

### Pendientes documentales explícitos

- En varios archivos marianos las fuentes aún están en formato de texto plano sin URL directa; se debe normalizar cada referencia contra el documento exacto antes de considerar cerrada la auditoría bibliográfica.
- En Montserrat, Rocío, Chiquinquirá de Maracaibo, Las Lajas, Valle y Reina de la Paz, el bloque `life` mantiene un resumen histórico común repetido en las nueve jornadas. Los aprendizajes y acciones ya son distintos; falta decidir si se redactarán nueve cápsulas históricas sin fragmentar artificialmente la historia.
- Confirmar en fuentes litúrgicas locales el rango exacto de las celebraciones que aparecen como «Solemnidad local», «Fiesta» o «Memoria». La fecha devocional local no debe confundirse con un rango litúrgico universal.
- Revisar el documento original y la referencia exacta de `Tutela caelestis`; no se afirma que el texto ya haya sido cotejado palabra por palabra.
- El contenido se admite en el catálogo bajo el criterio editorial del proyecto, pero esta pasada no constituye una declaración de aprobación sobrenatural de apariciones ni una aprobación doctrinal definitiva de cada formulación.

### Fuentes web consultadas para esta pasada

- Abadía de Montserrat, festividad del 27 de abril y patronazgo: https://abadiamontserrat.cat/es/santoral/265
- Abadía de Montserrat, relato tradicional del hallazgo y fiesta: https://abadiamontserrat.cat/es/santuari/la-mare-de-deu-de-montserrat
- Arquidiócesis de Bogotá, tradición de Nuestra Señora del Pilar: https://www.arquibogota.org.co/centro-de-informacion/articulos/nuestra-senora-del-pilar-12-de-octubre
- Conferencia Episcopal de El Salvador, Año Mariano Nacional y patronazgo de Nuestra Señora de la Paz: https://iglesia.org.sv/conferencia-episcopal-de-el-salvador-proclama-un-ano-mariano-nacional-que-inicia-este-21-de-noviembre-de-2026/
- Santa Sede, biografía y canonización de San Alberto Hurtado: https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20051023_cruchaga_sp.html
- Santa Sede, audiencia sobre San Alfonso María de Ligorio: https://www.vatican.va/content/benedict-xvi/es/audiences/2011/documents/hf_ben-xvi_aud_20110330.html


## Lote 98–107: auditoría e integración en catálogo

**Alcance:** diez contenidos, noventa jornadas. Los diez archivos se incorporan al índice `data/novenas.json`; el catálogo pasa de 97 a 107 registros únicos.

| N.º | Contenido | Celebración registrada | Jornadas | Observaciones |
|---:|---|---|---:|---|
| 98 | San Jerónimo | 30 de septiembre, Memoria | 9 | Biografía y enseñanzas respaldadas por fuentes vaticanas; se distingue su trabajo bíblico de las atribuciones legendarias. |
| 99 | San John Henry Newman | 9 de octubre, Memoria facultativa | 9 | Actualizado conforme al decreto del Dicasterio para el Culto Divino que lo inscribe en el Calendario Romano General como Doctor de la Iglesia. |
| 100 | San José Gabriel del Rosario Brochero | 16 de marzo, Memoria | 9 | Fuentes de la Santa Sede sobre beatificación, canonización y ministerio pastoral. |
| 101 | San Juan Macías | 16 de septiembre en santoral universal; 18 de septiembre en calendarios dominicano/peruano | 9 | Se conserva la distinción entre fecha del santoral y celebración local; no se oculta la diferencia. |
| 102 | San Juan María Vianney | 4 de agosto, Memoria | 9 | Fuentes vaticanas y del Dicasterio para el Clero. |
| 103 | San Nicolás de Tolentino | 10 de septiembre, Memoria | 9 | Fuente institucional de la Orden de San Agustín; conviene ampliar bibliografía en una pasada posterior. |
| 104 | Santa Carmen Rendiles Martínez | 9 de mayo | 9 | Canonizada por León XIV en 2025; fuentes de la Santa Sede y Vatican News. |
| 105 | Santa María la Antigua | 9 de septiembre, Solemnidad en Panamá | 9 | Se corrigieron aprendizajes y acciones repetidos; se añadieron enlaces de la Arquidiócesis de Panamá sobre patronazgo y confirmación litúrgica. |
| 106 | Santa Mariana de Jesús | 26 de mayo | 9 | Fuentes vaticanas sobre canonización y memoria de la santa ecuatoriana. |
| 107 | Santa Teresa de Jesús de Los Andes | 13 de julio | 9 | Biografía, beatificación y canonización respaldadas por la Santa Sede y la Conferencia Episcopal de Chile. |

### Correcciones y verificaciones

- Se diferenciaron los nueve aprendizajes y compromisos de Santa María la Antigua, que estaban repetidos literalmente.
- Se corrigió la referencia litúrgica de Santa María la Antigua: la Arquidiócesis de Panamá indica que el 9 de septiembre es su fiesta solemne en el país, con confirmación de la Santa Sede en 2001.
- Se actualizó San John Henry Newman conforme al decreto del 9 de noviembre de 2025: Doctor de la Iglesia e inscripción de su memoria facultativa el 9 de octubre en el Calendario Romano General. La noticia/decreto se publicó en 2026.
- Se aclaró la diferencia de San Juan Macías: 16 de septiembre como fecha del santoral y 18 de septiembre en calendarios dominicano/peruano. La Conferencia Episcopal Peruana y la Orden de Predicadores documentan el 18 de septiembre como celebración local.
- Se comprobaron nueve jornadas, oración inicial y final en los diez archivos.
- Se comprobó que no hay repeticiones exactas en los campos `learning` y `action` de las nueve jornadas de ninguno de los diez contenidos tras las correcciones.

### Fuentes primarias y eclesiales destacadas

- Dicasterio para el Culto Divino, decreto sobre San John Henry Newman y su inscripción en el Calendario Romano General: https://www.vatican.va/content/romancuria/en/dicasteri/dicastero-culto-divino-e-disciplina-sacramenti/documenti/20251109-decreto-iscrizione-newman.html
- Arquidiócesis de Panamá, historia de la advocación y proclamación como Patrona de Panamá: https://arquidiocesisdepanama.org/historia-la-advocacion-santa-maria-istmo/
- Conferencia Episcopal Peruana, celebración de San Juan Macías el 18 de septiembre: https://noticias.iglesia.org.pe/18-de-septiembre-san-juan-macias-padre-de-los-pobres-y-protector-de-las-almas/
- Orden de Predicadores, San Juan Macías y fecha de celebración: https://www.dominicos.org/media/uploads/recursos/documentos/jubileo_de_la_orden/san_juan_macias.pdf
- Santa Sede, biografía de San Jerónimo: https://www.vatican.va/content/francesco/es/apost_letters/documents/papa-francesco-lettera-ap_20200930_scripturae-sacrae-affectus.html
- Santa Sede, canonización de San José Gabriel Brochero: https://www.vatican.va/content/francesco/es/homilies/2016/documents/papa-francesco_20161016_omelia-canonizzazione.html
- Santa Sede, audiencia sobre San Juan María Vianney: https://www.vatican.va/content/benedict-xvi/es/audiences/2009/documents/hf_ben-xvi_aud_20090805.html
- Santa Sede, canonización de Santa Mariana de Jesús: https://www.vatican.va/content/pius-xii/es/speeches/1950/documents/hf_p-xii_spe_19500710_mariana-paredes.html
- Santa Sede, biografía de Santa Teresa de Jesús de Los Andes: https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_19930321_teresa-de-jesus_sp.html

### Pendientes

- Completar enlaces directos y referencias bibliográficas estructuradas de Santa Carmen Rendiles y algunas fuentes históricas de San Nicolás de Tolentino.
- Revisar la conveniencia de mostrar el rango litúrgico según el país seleccionado por el usuario, especialmente cuando hay diferencias entre calendario universal y calendario local.
- Esta auditoría valida elegibilidad por reconocimiento eclesial y consistencia editorial básica; no equivale a una aprobación doctrinal exhaustiva de cada oración ni a afirmar que todos los textos sean novenas tradicionales publicadas. Los textos creados por Amigos del Cielo deben conservar esa atribución editorial.


## Lote 108–117: auditoría e integración

**Alcance:** diez contenidos (90 jornadas) y catálogo actualizado de 107 a 117 entradas.

| N.º | Contenido | Celebración consignada | Revisión editorial |
|---:|---|---|---|
| 108 | Santo Toribio de Mogrovejo | 23 de marzo | Santo canonizado; fuentes de la Santa Sede y USCCB enlazadas. La cita de León XIV está atribuida al Papa, no al santo. |
| 109 | Nuestra Señora de Caacupé | 8 de diciembre | Advocación y festividad nacional paraguaya; tradición de origen diferenciada de la historia documental. |
| 110 | Nuestra Señora del Rosario de Chiquinquirá | 9 de julio | Patrona de Colombia; fuente de la Arquidiócesis de Bogotá. |
| 111 | Nuestra Señora de Copacabana | 5 de agosto | Devoción y patronazgo boliviano; se diversificaron las acciones diarias que estaban repetidas. |
| 112 | Nuestra Señora de Coromoto | 11 de septiembre | Patronazgo nacional proclamado por el Episcopado venezolano y confirmado por Pío XII; se distingue la legitimidad del culto y patronazgo de una declaración específica sobre el carácter sobrenatural de cada relato de aparición. |
| 113 | Nuestra Señora de El Quinche | 21 de noviembre | Advocación ecuatoriana y santuario de peregrinación; fuentes eclesiales documentadas en el contenido. |
| 114 | Nuestra Señora de la Altagracia | 21 de enero | Advocación dominicana; se sustituyeron textos idénticos en las nueve jornadas por enfoques diarios distintos, sin añadir hechos históricos no acreditados. |
| 115 | Nuestra Señora de la Caridad del Cobre | 8 de septiembre | Patrona de Cuba; fuentes oficiales enlazadas y tradición de hallazgo identificada como tradición. |
| 116 | Nuestra Señora de la Merced | 24 de septiembre | Advocación ligada a la Orden de la Merced y a su carisma de redención; se mantiene la distinción entre tradición mercedaria e historia documentada. |
| 117 | Virgen de los Treinta y Tres | 8 de noviembre | Patrona del Uruguay; se diferencian los datos históricos de la memoria tradicional y se diversificaron las acciones diarias repetidas. |

### Comprobaciones estructurales
- Diez archivos con nueve jornadas cada uno y oración inicial/final.
- Catálogo con 117 entradas tras la integración, sin alterar los identificadores preexistentes.
- Se corrigieron repeticiones exactas de acciones en Copacabana y Treinta y Tres.
- Se diferenciaron vida/historia, aprendizaje y acciones de las nueve jornadas de Nuestra Señora de la Altagracia.
- Se normalizó la categoría de las advocaciones como «María» y la del santo como «Santos».

### Fuentes eclesiales y públicas consultadas
- Conferencia Episcopal Venezolana, patronazgo nacional de Nuestra Señora de Coromoto: https://conferenciaepiscopalvenezolana.com/84-anos-de-la-proclamacion-de-la-virgen-de-coromoto-como-patrona-de-venezuela/
- Conferencia Episcopal Venezolana, aprobación del patronazgo de Coromoto para la Arquidiócesis de Caracas por la Santa Sede: https://conferenciaepiscopalvenezolana.com/nuestra-senora-de-coromoto-7-anos-como-patrona-principal-de-la-arquidiocesis-de-caracas/
- Arquidiócesis de Bogotá, Nuestra Señora de Chiquinquirá: https://www.arquibogota.org.co/centro-de-informacion/boletines/nuestra-senora-de-chiquinquira
- Secretaría Nacional de Cultura de Paraguay, festividad de Caacupé: https://cultura.gov.py/2025/12/declaran-patrimonio-cultural-inmaterial-nacional-a-la-festividad-de-la-virgen-de-los-milagros-de-caacupe/
- Biblioteca del Congreso Nacional de Paraguay, Ley 7702/2026 sobre la festividad de Caacupé: https://www.bacn.gov.py/leyes-paraguayas/13320/ley-n-7702-2026-que-declara-la-festividad-de-la-virgen-de-los-milagros-de-caacupe

### Pendientes editoriales
- Completar enlaces directos de varias fuentes actualmente registradas como referencias textuales, especialmente Caacupé, Chiquinquirá, Copacabana, Coromoto, El Quinche, Altagracia, Merced y Treinta y Tres.
- Verificar rangos litúrgicos según calendario propio de cada país; no inferir que una celebración local tiene el mismo rango en el Calendario Romano General.
- La documentación del patronazgo y del culto legítimo de Coromoto no debe interpretarse como una declaración independiente de la Santa Sede sobre el carácter sobrenatural de cada episodio de la tradición de la aparición.
- Esta revisión editorial no equivale a aprobación doctrinal exhaustiva de cada oración ni convierte los textos de Amigos del Cielo en novenas tradicionales publicadas.


## Lote 118–119: auditoría e integración

**Alcance:** dos advocaciones marianas latinoamericanas; catálogo de 117 a 119 entradas.

| N.º | Contenido | Celebración consignada | Revisión editorial |
|---:|---|---|---|
| 118 | Nuestra Señora de Luján | 8 de mayo | Advocación mariana y patronazgo nacional; la tradición del episodio de 1630 se identifica como tradición, diferenciada de la historia documentada del santuario. La Santa Sede refiere que Pío XI la proclamó Patrona principal de Argentina, Uruguay y Paraguay en 1930. |
| 119 | Nuestra Señora de Suyapa | 3 de febrero | Advocación mariana hondureña; el hallazgo de 1747 se atribuye expresamente a la tradición. Corregida la atribución errónea a Pío XII: la referencia histórica consultada atribuye el patronazgo a Pío XI en 1925. |

### Fuentes verificables añadidas
- Luján: Vatican News (2026), Casa Rosada (8 de mayo de 2024) y Argentina.gob.ar (4 de diciembre de 2026), además de material de América Latina - Santa Sede.
- Suyapa: Ángelus de san Juan Pablo II (5 de julio de 1992), Santa Sede; reseña del Seminario Mayor Nuestra Señora de Suyapa; Decreto 188-2012 del Congreso Nacional de Honduras.

### Criterios y pendientes
- Se distinguen tradición devocional e historia documental; el relato del hallazgo no se presenta como prueba independiente de un fenómeno sobrenatural.
- Se corrigió la atribución histórica del patronazgo de Suyapa: Pío XI, no Pío XII.
- Las solemnidades consignadas deben contrastarse con el calendario litúrgico particular de cada país; no se generalizan automáticamente al Calendario Romano General.
- Los textos de las novenas están atribuidos a Amigos del Cielo y no se presentan como fórmulas tradicionales publicadas.
