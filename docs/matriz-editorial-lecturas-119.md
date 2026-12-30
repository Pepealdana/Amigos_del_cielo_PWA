# Matriz editorial de lecturas y reflexiones — 119 novenas

**Actualización:** 29 de diciembre de 2026  
**Base de inventario:** `docs/registro-auditoria-novenas.csv` en `main`, blob `514c3178ddb2a0fd312d9d24f8b35dc406a60ba8`.  
**Alcance:** exclusivamente la sección «Lectura y reflexión del día» / «Para meditar».  
**Cobertura total:** 119 novenas × 9 días = **1.071 jornadas**.  
**Exclusiones:** `divina-misericordia` y `novena-de-aguinaldos` (Navidad). Sus contenidos no se intervienen.

> Documento vivo de trabajo. Los datos de intención y tema se transcriben o resumen solo cuando se han inspeccionado en el JSON de la novena. «Pendiente de extracción» no significa que la novena carezca de contenido: significa que todavía no se ha cotejado su jornada. No completar vacíos por inferencia.

## 1. Propósito y límites

Esta matriz permitirá identificar, para cada jornada, si el contenido actual de lectura/reflexión es adecuado, parcial, inadecuado, inexistente o requiere verificación; y determinar qué fuente concreta se debe buscar para completarlo.

No se modificarán:
- títulos, temas ni intenciones originales de cada día;
- consideraciones, biografías, oraciones, gozos, acciones ni orden de las jornadas;
- estructura general de las novenas;
- contenidos de Navidad y Divina Misericordia.

Solo se reemplazará o completará el material de lectura/reflexión de la jornada, después de la auditoría y aprobación de sus fuentes.

## 2. Categorías de evaluación

| Código | Categoría | Aplicación |
|---|---|---|
| **B** | **Parcial** | Tiene una referencia o texto relacionado, pero necesita completar, precisar la fuente o mejorar su correspondencia con el tema/intención del día. |
| **C** | **Inadecuada** | Tiene texto, pero no responde suficientemente a la temática o intención concreta de esa jornada. |
| **D** | **Sin contenido** | No tiene una lectura o reflexión aprovechable para esa jornada; necesita una fuente nueva. |
| **E** | **Pendiente de verificación** | Parece pertinente, pero falta confirmar autoría, edición, traducción o procedencia. |

**Regla de asignación:** no asignar B/C/D/E por el simple hecho de que exista una pregunta de reflexión, una intención o una referencia bíblica sin texto. La evaluación debe revisar el contenido realmente mostrado en «Para meditar», incluidos los textos que el servicio de acompañamiento genera. Cuando ese contenido no se haya inspeccionado, usar **Pendiente de auditoría**, que es un estado operativo y no una quinta categoría editorial.

## 3. Campos de la matriz por jornada

Cada una de las 1.071 filas deberá registrar:

1. ID y nombre de novena.
2. Día (1–9).
3. Tema y título originales de la jornada.
4. Intención original exacta.
5. Contenido actual de «Lectura y reflexión del día» / «Para meditar».
6. Fuente actual y localización.
7. Categoría B/C/D/E (solo tras inspección).
8. Diagnóstico de correspondencia con la intención.
9. Fuente propuesta (Biblia, salmo, escrito del santo/beato, Magisterio, fuente histórica o reflexión editorial).
10. Referencia exacta: obra/documento, capítulo/numeral/párrafo, edición y traducción.
11. URL o localización bibliográfica verificable.
12. Derechos de reproducción y estado de autorización.
13. Acción editorial: conservar, completar, sustituir o investigar.
14. Estado de revisión, responsable y fecha.

## 4. Estado de la información disponible

### 4.1 Inventario

El CSV de auditoría contiene 121 fichas. Al excluir Navidad y Divina Misericordia quedan las 119 novenas listadas en la sección 8. El inventario registra categorías y archivos fuente; el estado previo del CSV no acredita una auditoría de «Para meditar».

### 4.2 Banco de escritos

Inspección de `data/escritos.json` (main):
- 28 autores registrados.
- 12 autores con al menos un fragmento en `dailyTexts`.
- 15 fragmentos diarios en total.
- 16 autores sin fragmentos diarios cargados.

Los 12 autores con fragmentos son: san Agustín, san Benito, san Francisco de Asís, san Ignacio de Loyola, san Juan Bosco, santa Clara de Asís, santa Teresa de Ávila, santa Teresita de Lisieux, san Juan Pablo II, san Alfonso María de Ligorio, san Patricio y san Francisco Javier.

La ausencia de un fragmento en `dailyTexts` no demuestra que el autor no haya escrito. En el registro se identifican, entre otras, obras de santa Catalina de Siena, santa Laura Montoya, santa Teresa de Jesús de los Andes, san Maximiliano Kolbe, san Pío de Pietrelcina, san Camilo de Lelis, san Pedro Claver, santa Gemma Galgani, san John Henry Newman, santo Tomás de Aquino, san Óscar Romero, san Jerónimo, san Josemaría Escrivá, san Alberto Hurtado y beata Clara Fey. Se requiere cotejar edición, localización y derechos antes de utilizar fragmentos.

### 4.3 Servicio de acompañamiento

El servicio actual selecciona algunos textos pontificios mediante coincidencias de palabras clave. Ese mecanismo no demuestra que la cita corresponda a la intención concreta del día y puede provocar reutilización. La matriz debe registrar la fuente efectivamente seleccionada y reemplazar la selección automática indiscriminada por asignaciones editoriales explícitas por novena y jornada.

### 4.4 Jornadas conocidas en esta etapa

Se inspeccionaron estructuralmente 16 novenas (144 jornadas), pero **no se ha completado la clasificación editorial individual de esas 144 jornadas**. Para ocho novenas del segundo bloque se dispone del resumen de las nueve temáticas/intenciones; para las otras ocho se han identificado los archivos y estructura, pero falta incorporar aquí el cotejo literal jornada por jornada. Por ello no se declara ninguna de las 144 como aprobada.

**Bloque de ocho novenas con temas e intenciones resumidos:**

#### San Martín de Porres
| Día | Tema de jornada (resumen del contenido inspeccionado) | Intención del día (resumen) | Categoría |
|---:|---|---|---|
| 1 | Los comienzos | Familias y personas con dificultades económicas o sociales | Pendiente de auditoría |
| 2 | El trabajo | Trabajadores, aprendices y personas que buscan empleo | Pendiente de auditoría |
| 3 | La vocación | Discernimiento vocacional y vida religiosa | Pendiente de auditoría |
| 4 | La escoba | Personas que realizan trabajos humildes | Pendiente de auditoría |
| 5 | Los enfermos | Enfermos, cuidadores y personal sanitario | Pendiente de auditoría |
| 6 | Sin distinciones | Personas que sufren racismo, discriminación o exclusión | Pendiente de auditoría |
| 7 | Reconciliación | Familias y comunidades en conflicto | Pendiente de auditoría |
| 8 | La oración | Personas que sirven y necesitan fortaleza interior | Pendiente de auditoría |
| 9 | El legado | Intenciones presentadas y personas necesitadas de ayuda | Pendiente de auditoría |

#### San Pedro Claver
| Día | Tema de jornada (resumen) | Intención del día (resumen) | Categoría |
|---:|---|---|---|
| 1 | Comienzos | Discernimiento y vocación | Pendiente de auditoría |
| 2 | Llamado a servir | Personas ante decisiones importantes y su futuro | Pendiente de auditoría |
| 3 | Cartagena | Personas abandonadas, excluidas o que sufren | Pendiente de auditoría |
| 4 | Dignidad | Personas que padecen racismo o discriminación | Pendiente de auditoría |
| 5 | Servicio en acción | Enfermos, heridos y cuidadores | Pendiente de auditoría |
| 6 | Fe y evangelización | Misioneros, catequistas y sacerdotes | Pendiente de auditoría |
| 7 | Valentía ante la injusticia | Víctimas de abuso, explotación y esclavitud moderna | Pendiente de auditoría |
| 8 | Perseverancia | Personas comprometidas en servicios difíciles | Pendiente de auditoría |
| 9 | Caridad que permanece | Personas llamadas a perseverar en la caridad | Pendiente de auditoría |

#### San Camilo de Lelis
| Día | Tema de jornada (resumen) | Intención del día (resumen) | Categoría |
|---:|---|---|---|
| 1 | Comienzos y cambio de rumbo | Personas que buscan superar hábitos dañinos | Pendiente de auditoría |
| 2 | Conversión y nueva oportunidad | Personas que necesitan recomenzar | Pendiente de auditoría |
| 3 | El hospital | Enfermos y personas que viven en soledad | Pendiente de auditoría |
| 4 | Misericordia | Cuidadores y profesionales de la salud | Pendiente de auditoría |
| 5 | Competencia en el servicio | Profesionales y estudiantes del área de salud | Pendiente de auditoría |
| 6 | Ver a Cristo en el enfermo | Ancianos, personas con discapacidad y abandonadas | Pendiente de auditoría |
| 7 | La cruz | Personas con enfermedades graves o prolongadas | Pendiente de auditoría |
| 8 | Perseverancia en el cuidado | Personas que sostienen labores de cuidado | Pendiente de auditoría |
| 9 | Servir a Cristo en el sufrimiento | Personas que sirven a quienes sufren | Pendiente de auditoría |

#### San Carlo Acutis
| Día | Tema de jornada (resumen) | Intención del día (resumen) | Categoría |
|---:|---|---|---|
| 1 | Fe en la infancia | Niños y jóvenes | Pendiente de auditoría |
| 2 | Eucaristía | Personas que desean volver a la Eucaristía | Pendiente de auditoría |
| 3 | Oración | Personas que buscan silencio y vida de oración | Pendiente de auditoría |
| 4 | Tecnología | Uso equilibrado de internet y redes sociales | Pendiente de auditoría |
| 5 | Evangelización en medios | Personas que evangelizan mediante medios digitales | Pendiente de auditoría |
| 6 | Caridad | Personas pobres o solas | Pendiente de auditoría |
| 7 | Conversión | Personas que buscan conversión | Pendiente de auditoría |
| 8 | Enfermedad | Enfermos y sus familias | Pendiente de auditoría |
| 9 | Santidad cotidiana | Personas llamadas a vivir la santidad en lo cotidiano | Pendiente de auditoría |

#### San Cayetano
| Día | Tema de jornada (resumen) | Intención del día (resumen) | Categoría |
|---:|---|---|---|
| 1 | Vocación y propósito | Personas que buscan sentido y orientación | Pendiente de auditoría |
| 2 | Renovación interior | Personas que necesitan renovar su vida | Pendiente de auditoría |
| 3 | Pobreza evangélica | Personas en incertidumbre económica | Pendiente de auditoría |
| 4 | Servicio comunitario | Personas comprometidas con su comunidad | Pendiente de auditoría |
| 5 | Caridad | Pobres, enfermos y abandonados | Pendiente de auditoría |
| 6 | Trabajo y pan | Trabajadores y personas desempleadas | Pendiente de auditoría |
| 7 | Providencia | Personas con ansiedad económica | Pendiente de auditoría |
| 8 | Servicio | Personas llamadas a servir | Pendiente de auditoría |
| 9 | Perseverancia | Personas que necesitan perseverar | Pendiente de auditoría |

#### San Expedito
| Día | Tema de jornada (resumen) | Intención del día (resumen) | Categoría |
|---:|---|---|---|
| 1 | Urgencia | Personas ante necesidades urgentes | Pendiente de auditoría |
| 2 | «Hodie»: actuar hoy | Personas que postergan decisiones o el bien que deben hacer | Pendiente de auditoría |
| 3 | Disciplina | Personas que necesitan constancia | Pendiente de auditoría |
| 4 | Trabajo | Trabajadores y personas que buscan empleo | Pendiente de auditoría |
| 5 | Estudio | Estudiantes | Pendiente de auditoría |
| 6 | Causas justas | Personas que buscan justicia | Pendiente de auditoría |
| 7 | Familia | Familias | Pendiente de auditoría |
| 8 | Valentía | Personas que afrontan dificultades | Pendiente de auditoría |
| 9 | Compromiso con el bien | Personas llamadas a actuar con responsabilidad | Pendiente de auditoría |

#### San José Gregorio Hernández
| Día | Tema de jornada (resumen) | Intención del día (resumen) | Categoría |
|---:|---|---|---|
| 1 | Fe recibida y familia | Familias y transmisión de la fe | Pendiente de auditoría |
| 2 | Vocación y servicio | Personas que discernirán o ejercen una vocación de servicio | Pendiente de auditoría |
| 3 | Ciencia y verdad | Estudiantes, investigadores y docentes | Pendiente de auditoría |
| 4 | Servicio a los pobres | Personas pobres y vulnerables | Pendiente de auditoría |
| 5 | Atención a los enfermos | Enfermos y cuidadores | Pendiente de auditoría |
| 6 | Oración | Personas que necesitan fortalecer su vida espiritual | Pendiente de auditoría |
| 7 | Paz | Personas y comunidades que necesitan paz | Pendiente de auditoría |
| 8 | Fidelidad y servicio | Personas comprometidas con el servicio | Pendiente de auditoría |
| 9 | Fe, ciencia y caridad | Personas que buscan integrar fe, conocimiento y servicio | Pendiente de auditoría |

#### San Judas Tadeo
| Día | Tema de jornada (resumen) | Intención del día (resumen) | Categoría |
|---:|---|---|---|
| 1 | Vocación y llamado | Personas que buscan responder a su vocación | Pendiente de auditoría |
| 2 | Discernimiento | Personas que necesitan orientación | Pendiente de auditoría |
| 3 | Presencia de Dios | Personas que buscan reconocer a Dios en su vida | Pendiente de auditoría |
| 4 | Fe | Personas que necesitan fortalecer su fe | Pendiente de auditoría |
| 5 | Esperanza en situaciones difíciles | Personas en situaciones que consideran imposibles | Pendiente de auditoría |
| 6 | Servicio | Personas llamadas a servir | Pendiente de auditoría |
| 7 | Martirio y persecución | Personas perseguidas por su fe | Pendiente de auditoría |
| 8 | Intercesión | Personas que solicitan oración e intercesión | Pendiente de auditoría |
| 9 | Perseverancia | Personas que necesitan perseverar en la fe | Pendiente de auditoría |

**Importante:** las tablas anteriores contienen resúmenes de trabajo derivados de la inspección estructural previa; no sustituyen la transcripción literal de `days[].theme`, `days[].title` e `intention.text`. Antes de proponer reemplazos se deben cotejar esos campos con el JSON de cada novena.

### 4.5 Fuentes candidatas localizadas hasta ahora

| Caso | Fuente candidata | Uso posible / cautela |
|---|---|---|
| San José | Francisco, *Patris corde*, especialmente §6 (padre trabajador); también §§ sobre acogida, paternidad y migración | Magisterio pertinente a trabajo, familia, acogida y protección. No atribuir palabras a san José. |
| San Juan Bautista | Mateo 3 (y paralelos evangélicos) | Fuente bíblica primaria; no se conocen escritos personales conservados del Bautista. |
| San Carlo Acutis | Asociación oficial Carlo Acutis; homilía/rito de canonización de la Santa Sede (7-09-2025) | Verificar cada frase y su contexto; distinguir testimonio documentado de recopilaciones secundarias. |
| San Camilo de Lelis | Biografía del Estado de la Ciudad del Vaticano y testamento espiritual | Candidato para cuidado de enfermos; cotejar texto y edición antes de citar. |
| San Pedro Claver | Fórmula de profesión religiosa y testimonios históricos identificados en el inventario de escritos | Requiere transcripción primaria y cotejo. |
| San Martín de Porres | Fuentes históricas, testimonios y documentos de la orden | No se debe inventar un corpus de escritos personales; usar fuentes documentales y Biblia/Magisterio. |
| San Cayetano | Fuentes históricas teatinas y documentación biográfica | No presentar frases devocionales sin fuente primaria. |
| San Expedito | Fuentes históricas e hagiográficas | La historicidad de relatos y atribuciones requiere verificación; no asumir que dejó escritos. |
| San José Gregorio Hernández | Escritos, correspondencia y documentación biográfica | Localizar edición primaria y fragmentos adecuados. |
| San Judas Tadeo | Carta canónica de Judas y tradición apostólica | La autoría de la carta requiere tratamiento crítico; no afirmar sin matices que el apóstol es su autor. |

## 5. Fuentes y derechos

Se priorizarán:
1. Sagrada Escritura en una traducción identificada y jurídicamente utilizable.
2. Leccionario y formularios litúrgicos oficiales, distinguiendo salmo responsorial de salmo temático.
3. Obras originales de santos y beatos, cotejadas con edición, capítulo/número/carta.
4. Documentos oficiales del Magisterio, con numeral exacto.
5. Fuentes históricas y archivísticas fiables para quienes no dejaron escritos propios.
6. Reflexiones editoriales originales, claramente identificadas como tales.

La presencia de una obra o URL no concede permiso de reproducción. Registrar por separado derechos de la obra, traducción, edición, notas y digitalización. No publicar citas recurrentes de obras protegidas sin determinar que el uso está permitido o contar con autorización. Los textos del *Diario* de santa Faustina y las obras protegidas señaladas en `data/escritos.json` requieren especial cautela.

## 6. Plan de avance y control

- [x] Confirmar 121 registros y excluir Navidad y Divina Misericordia.
- [x] Confirmar 119 novenas y 1.071 jornadas objetivo.
- [x] Inspeccionar la estructura general de 16 novenas (144 jornadas); no equivale a dictamen editorial completo.
- [x] Inventariar el banco de 28 autores y 15 fragmentos diarios.
- [x] Identificar que la selección pontificia actual depende de palabras clave.
- [ ] Extraer y cotejar literalmente tema, título e intención de los nueve días de las 119 fichas.
- [ ] Inspeccionar el contenido real mostrado por «Para meditar» en las 1.071 jornadas.
- [ ] Asignar B/C/D/E a cada jornada después de verificar su contenido y fuente.
- [ ] Investigar y documentar una fuente pertinente para cada jornada.
- [ ] Verificar autoría, edición, traducción, derechos y localización exacta.
- [ ] Aprobar el contenido editorial antes de modificar los datos de la aplicación.
- [ ] Implementar únicamente los cambios de lectura/reflexión autorizados y ejecutar pruebas.

**Avance que puede afirmarse hoy:** inventario confirmado (119/119); inspección estructural parcial (16/119 novenas); clasificación B/C/D/E individual (0/1.071 aprobadas en esta matriz). No se debe presentar el trabajo como una auditoría terminada.

## 7. Registro de decisiones

- La intención original de cada día es el criterio principal para elegir la lectura.
- El texto de una jornada no se reutiliza en otra solo por compartir una palabra clave.
- Una cita atribuida a un santo debe proceder de una fuente auténtica; si no existe, se emplea Escritura, Magisterio o fuente histórica, sin falsa atribución.
- Las intenciones y temas originales se conservan literalmente en la app.
- Navidad y Divina Misericordia quedan fuera de este trabajo.
- No se modifica `data/*.json` hasta completar la matriz y verificar las fuentes.

## 8. Inventario de las 119 novenas

| N.º | ID | Nombre | Colección | Estado de matriz |
|---:|---|---|---|---|
| 1 | `san-jose` | San José | Santos | Pendiente |
| 2 | `san-antonio-de-padua` | San Antonio de Padua | Santos | Pendiente |
| 3 | `san-agustin-de-hipona` | San Agustín de Hipona | Santos | Pendiente |
| 4 | `san-benito-abad` | San Benito Abad | Santos | Pendiente |
| 5 | `san-francisco-de-asis` | San Francisco de Asís | Santos | Pendiente |
| 6 | `san-ignacio-de-loyola` | San Ignacio de Loyola | Santos | Pendiente |
| 7 | `san-juan-bautista` | San Juan Bautista | Santos | Pendiente |
| 8 | `san-juan-bosco` | San Juan Bosco | Santos | Pendiente |
| 9 | `san-martin-de-porres` | San Martín de Porres | Santos | Pendiente |
| 10 | `san-pio-de-pietrelcina` | San Pío de Pietrelcina | Santos | Pendiente |
| 11 | `san-pedro-claver` | San Pedro Claver | Santos | Pendiente |
| 12 | `san-camilo-de-lelis` | San Camilo de Lelis | Santos | Pendiente |
| 13 | `san-carlo-acutis` | San Carlo Acutis | Santos | Pendiente |
| 14 | `san-cayetano` | San Cayetano | Santos | Pendiente |
| 15 | `san-expedito` | San Expedito | Santos | Pendiente |
| 16 | `san-jose-gregorio-hernandez` | San José Gregorio Hernández | Santos | Pendiente |
| 17 | `san-josemaria-escriva` | San Josemaría Escrivá | Santos | Pendiente |
| 18 | `san-judas-tadeo` | San Judas Tadeo | Santos | Pendiente |
| 19 | `san-pier-giorgio-frassati` | San Pier Giorgio Frassati | Santos | Pendiente |
| 20 | `santa-rita-de-casia` | Santa Rita de Casia | Santos | Pendiente |
| 21 | `santa-rosa-de-lima` | Santa Rosa de Lima | Santos | Pendiente |
| 22 | `santa-teresa-de-avila` | Santa Teresa de Ávila | Santos | Pendiente |
| 23 | `santa-teresita-de-lisieux` | Santa Teresita de Lisieux | Santos | Pendiente |
| 24 | `santa-catalina-de-siena` | Santa Catalina de Siena | Santos | Pendiente |
| 25 | `santa-eduviges` | Santa Eduviges de Silesia | Santos | Pendiente |
| 26 | `santa-faustina-kowalska` | Santa Faustina Kowalska | Santos | Pendiente |
| 27 | `santa-filomena` | Santa Filomena | Santos | Pendiente |
| 28 | `santa-gemma-galgani` | Santa Gemma Galgani | Santos | Pendiente |
| 29 | `santa-laura-montoya` | Santa Laura Montoya | Santos | Pendiente |
| 30 | `santa-margarita-maria-alacoque` | Santa Margarita María de Alacoque | Santos | Pendiente |
| 31 | `santo-tomas-de-aquino` | Santo Tomás de Aquino | Santos | Pendiente |
| 32 | `santos-cosme-y-damian` | Santos Cosme y Damián | Santos | Pendiente |
| 33 | `san-juan-diego` | San Juan Diego | Santos | Pendiente |
| 34 | `san-jose-sanchez-del-rio` | San José Sánchez del Río | Santos | Pendiente |
| 35 | `san-pedro-de-san-jose-de-betancur` | San Pedro de San José de Betancur | Santos | Pendiente |
| 36 | `san-oscar-romero` | San Óscar Arnulfo Romero | Santos | Pendiente |
| 37 | `santa-mariana-de-jesus` | Santa Mariana de Jesús | Santos | Pendiente |
| 38 | `santo-toribio-de-mogrovejo` | Santo Toribio de Mogrovejo | Santos | Pendiente |
| 39 | `san-juan-macias` | San Juan Macías | Santos | Pendiente |
| 40 | `santa-teresa-de-jesus-de-los-andes` | Santa Teresa de Jesús de los Andes | Santos | Pendiente |
| 41 | `san-alberto-hurtado` | San Alberto Hurtado | Santos | Pendiente |
| 42 | `san-jose-gabriel-del-rosario-brochero` | San José Gabriel del Rosario Brochero | Santos | Pendiente |
| 43 | `santa-carmen-rendiles` | Santa Carmen Rendiles Martínez | Santos | Pendiente |
| 44 | `san-juan-pablo-ii` | San Juan Pablo II | Santos | Pendiente |
| 45 | `san-maximiliano-maria-kolbe` | San Maximiliano María Kolbe | Santos | Pendiente |
| 46 | `santa-monica` | Santa Mónica | Santos | Pendiente |
| 47 | `santa-bernardita-soubirous` | Santa Bernardita Soubirous | Santos | Pendiente |
| 48 | `santa-clara-de-asis` | Santa Clara de Asís | Santos | Pendiente |
| 49 | `san-charbel-makhlouf` | San Chárbel Makhlouf | Santos | Pendiente |
| 50 | `santa-marta-de-betania` | Santa Marta de Betania | Santos | Pendiente |
| 51 | `santa-teresa-de-calcuta` | Santa Teresa de Calcuta | Santos | Pendiente |
| 52 | `san-francisco-javier` | San Francisco Javier | Santos | Pendiente |
| 53 | `san-luis-gonzaga` | San Luis Gonzaga | Santos | Pendiente |
| 54 | `santa-lucia-de-siracusa` | Santa Lucía de Siracusa | Santos | Pendiente |
| 55 | `santa-cecilia` | Santa Cecilia | Santos | Pendiente |
| 56 | `santa-barbara` | Santa Bárbara | Santos | Pendiente |
| 57 | `san-roque` | San Roque | Santos | Pendiente |
| 58 | `san-pancracio` | San Pancracio | Santos | Pendiente |
| 59 | `san-patricio` | San Patricio | Santos | Pendiente |
| 60 | `san-pedro-apostol` | San Pedro Apóstol | Santos | Pendiente |
| 61 | `san-pablo-apostol` | San Pablo Apóstol | Santos | Pendiente |
| 62 | `santiago-apostol` | Santiago Apóstol | Santos | Pendiente |
| 63 | `santo-domingo-savio` | Santo Domingo Savio | Santos | Pendiente |
| 64 | `san-alfonso-maria-de-ligorio` | San Alfonso María de Ligorio | Santos | Pendiente |
| 65 | `san-jeronimo` | San Jerónimo | Santos | Pendiente |
| 66 | `san-john-henry-newman` | San John Henry Newman | Santos | Pendiente |
| 67 | `san-juan-maria-vianney` | San Juan María Vianney | Santos | Pendiente |
| 68 | `san-nicolas-de-tolentino` | San Nicolás de Tolentino | Santos | Pendiente |
| 69 | `beata-clara-fey` | Beata Clara Fey | Beatos | Pendiente |
| 70 | `beata-chiara-luce-badano` | Beata Chiara Luce Badano | Beatos | Pendiente |
| 71 | `beato-michael-mcgivney` | Beato Michael McGivney | Beatos | Pendiente |
| 72 | `beato-padre-marianito` | Beato Padre Marianito | Beatos | Pendiente |
| 73 | `beato-ceferino-namuncura` | Beato Ceferino Namuncurá | Beatos | Pendiente |
| 74 | `beata-ana-de-los-angeles-monteagudo` | Beata Ana de los Ángeles Monteagudo | Beatos | Pendiente |
| 75 | `beata-laura-vicuna` | Beata Laura Vicuña | Beatos | Pendiente |
| 76 | `beata-guadalupe-ortiz-de-landazuri` | Beata Guadalupe Ortiz de Landázuri | Beatos | Pendiente |
| 77 | `beato-fulton-j-sheen` | Beato Fulton J. Sheen | Beatos | Pendiente |
| 78 | `virgen-de-guadalupe` | Nuestra Señora de Guadalupe | Advocaciones marianas | Pendiente |
| 79 | `virgen-del-carmen` | Nuestra Señora del Carmen | Advocaciones marianas | Pendiente |
| 80 | `virgen-de-fatima` | Nuestra Señora de Fátima | Advocaciones marianas | Pendiente |
| 81 | `virgen-de-lourdes` | Nuestra Señora de Lourdes | Advocaciones marianas | Pendiente |
| 82 | `virgen-de-lujan` | Nuestra Señora de Luján | Advocaciones marianas | Pendiente |
| 83 | `virgen-de-chiquinquira` | Nuestra Señora del Rosario de Chiquinquirá | Advocaciones marianas | Pendiente |
| 84 | `virgen-de-coromoto` | Nuestra Señora de Coromoto | Advocaciones marianas | Pendiente |
| 85 | `virgen-de-suyapa` | Nuestra Señora de Suyapa | Advocaciones marianas | Pendiente |
| 86 | `virgen-de-la-caridad-del-cobre` | Nuestra Señora de la Caridad del Cobre | Advocaciones marianas | Pendiente |
| 87 | `virgen-de-el-quinche` | Nuestra Señora de El Quinche | Advocaciones marianas | Pendiente |
| 88 | `virgen-de-caacupe` | Nuestra Señora de Caacupé | Advocaciones marianas | Pendiente |
| 89 | `virgen-de-la-merced` | Nuestra Señora de la Merced | Advocaciones marianas | Pendiente |
| 90 | `virgen-de-la-altagracia` | Nuestra Señora de la Altagracia | Advocaciones marianas | Pendiente |
| 91 | `virgen-de-copacabana` | Nuestra Señora de Copacabana | Advocaciones marianas | Pendiente |
| 92 | `santa-maria-la-antigua` | Santa María la Antigua | Advocaciones marianas | Pendiente |
| 93 | `nuestra-senora-reina-de-la-paz` | Nuestra Señora Reina de la Paz | Advocaciones marianas | Pendiente |
| 94 | `nuestra-senora-de-los-angeles` | Nuestra Señora de los Ángeles | Advocaciones marianas | Pendiente |
| 95 | `la-purisima` | La Purísima | Advocaciones marianas | Pendiente |
| 96 | `inmaculada-concepcion` | Inmaculada Concepción de la Santísima Virgen María | Advocaciones marianas | Pendiente |
| 97 | `nuestra-senora-de-la-divina-providencia` | Nuestra Señora de la Divina Providencia | Advocaciones marianas | Pendiente |
| 98 | `virgen-de-los-treinta-y-tres` | Virgen de los Treinta y Tres | Advocaciones marianas | Pendiente |
| 99 | `nuestra-senora-del-pilar` | Nuestra Señora del Pilar | Advocaciones marianas | Pendiente |
| 100 | `nuestra-senora-de-la-almudena` | Nuestra Señora de la Almudena | Advocaciones marianas | Pendiente |
| 101 | `nuestra-senora-de-los-desamparados` | Nuestra Señora de los Desamparados | Advocaciones marianas | Pendiente |
| 102 | `nuestra-senora-de-la-candelaria` | Nuestra Señora de la Candelaria | Advocaciones marianas | Pendiente |
| 103 | `nuestra-senora-de-las-lajas` | Nuestra Señora de Las Lajas | Advocaciones marianas | Pendiente |
| 104 | `virgen-del-valle` | Nuestra Señora del Valle | Advocaciones marianas | Pendiente |
| 105 | `virgen-de-chiquinquira-de-maracaibo` | Nuestra Señora del Rosario de Chiquinquirá de Maracaibo | Advocaciones marianas | Pendiente |
| 106 | `virgen-del-cisne` | Nuestra Señora de El Cisne | Advocaciones marianas | Pendiente |
| 107 | `virgen-de-andacollo` | Nuestra Señora de Andacollo | Advocaciones marianas | Pendiente |
| 108 | `nuestra-senora-de-covadonga` | Nuestra Señora de Covadonga | Advocaciones marianas | Pendiente |
| 109 | `virgen-de-montserrat` | Nuestra Señora de Montserrat | Advocaciones marianas | Pendiente |
| 110 | `virgen-del-rocio` | Nuestra Señora del Rocío | Advocaciones marianas | Pendiente |
| 111 | `nuestra-senora-del-perpetuo-socorro` | Nuestra Señora del Perpetuo Socorro | Advocaciones marianas | Pendiente |
| 112 | `nuestra-senora-de-la-dulce-espera` | Nuestra Señora de la Dulce Espera | Advocaciones marianas | Pendiente |
| 114 | `espiritu-santo` | Espíritu Santo | Devociones | Pendiente |
| 115 | `sagrado-corazon-de-jesus` | Sagrado Corazón de Jesús | Devociones | Pendiente |
| 116 | `divino-nino-jesus` | Divino Niño Jesús | Devociones | Pendiente |
| 117 | `santos-arcangeles` | Santos Arcángeles Miguel, Gabriel y Rafael | Devociones | Pendiente |
| 118 | `senor-de-los-milagros-de-buga` | Señor de los Milagros de Buga | Devociones | Pendiente |
| 119 | `senor-de-los-milagros-peru` | Señor de los Milagros del Perú | Devociones | Pendiente |
| 121 | `santo-nino-de-atocha` | Santo Niño de Atocha | Devociones | Pendiente |

---

## 9. Plantilla de registro para completar cada jornada

Copiar esta ficha para cada día una vez inspeccionado el JSON y el renderizador:

```yaml
novena_id:
novena:
dia:
tema_original:
titulo_original:
intencion_original:
contenido_actual_para_meditar:
fuente_actual:
categoria: B | C | D | E
justificacion_categoria:
fuente_propuesta:
autor:
obra_o_documento:
localizacion_exacta:
edicion:
traduccion:
url:
estado_derechos:
correspondencia_con_intencion:
accion: conservar | completar | sustituir | investigar
estado: pendiente | investigando | verificado | aprobado
fecha_revision:
notas:
```

**Fin del registro inicial.** Este documento debe actualizarse en cada bloque de auditoría para que el trabajo sea recuperable entre conversaciones.
