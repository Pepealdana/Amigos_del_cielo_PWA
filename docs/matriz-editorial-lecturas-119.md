> **AVISO DE VIGENCIA (29-12-2026):** Esta matriz es un antecedente histórico de la auditoría anterior. La estructura editorial vigente y el registro oficial de la nueva auditoría están en [matriz-editorial-novenas-v2.md](./matriz-editorial-novenas-v2.md), [registro-cotejo-novenas-v2.csv](./registro-cotejo-novenas-v2.csv) y [continuidad-auditoria-editorial.md](./continuidad-auditoria-editorial.md). No usar sus indicadores históricos como avance de la auditoría v2. Mantener este documento como respaldo; no borrar hallazgos.

# Matriz editorial de lecturas y reflexiones — 119 novenas

**Actualización:** 29 de diciembre de 2026  
**Fuente única de verdad — estado consolidado al 29 de diciembre de 2026**

> **Este bloque prevalece sobre todos los porcentajes históricos que aparecen en los registros de bloques anteriores.** No sumar entre sí los indicadores históricos: algunos son cortes intermedios acumulados y otros describen una fase distinta.

| Indicador | Estado vigente | Qué significa |
|---|---:|---|
| Universo estándar | **119 novenas / 1.071 jornadas** | Total objetivo; Navidad y Divina Misericordia están excluidas. |
| Inspección estructural histórica | **104/119 novenas / 936/1.071 jornadas** | Antecedente de revisión de estructura, temas, títulos, intenciones y campos. No acredita cotejo de lecturas. |
| Cotejo textual estático iniciado en fase 2 | **8/119 novenas / 72/1.071 jornadas** | Se transcribieron y compararon temas, intenciones, preguntas de reflexión y aprendizajes de dos lotes. Es una revisión parcial, no cierre integral. |
| Novenas integralmente cotejadas | **0/119** | Ninguna ha completado todos los controles de texto visible, fuente, fidelidad, pertinencia, duplicados, decisión editorial y derechos. |
| Jornadas integralmente cotejadas | **0/1.071** | Ninguna jornada tiene aún expediente completo con todos los controles. |
| Novenas excluidas | **2** | Novena de Aguinaldos/Navidad y Divina Misericordia. No se alteran sus estructuras ni textos. |
| Ficha complementaria fuera del universo | **Santo Niño de Atocha** | Se conserva como apéndice; no se suma al denominador 119. |

**Aclaración sobre el 16/119:** ese valor aparece en el apartado histórico del plan de avance (sección 6) como un corte inicial de inspección estructural. Es un registro antiguo y quedó superado por los bloques posteriores que documentan 24, 32, 40… hasta 104/119. **No es el avance vigente y no debe volver a comunicarse como tal.** Se conserva como historial, no como indicador actual.

**Aclaración sobre 104/119:** tampoco significa que 104 novenas estén editorialmente cotejadas. Es únicamente el antecedente estructural. La fase textual integral está en 0/119 cierres; la fase 2 ha comenzado con 8 fichas parcialmente inspeccionadas.

**Lotes de fase 2 ya registrados:**
- Lote 1: San Martín de Porres, San Pedro Claver, San Camilo de Lelis y San Carlo Acutis.
- Lote 2: San Cayetano, San Expedito, San José Gregorio Hernández y San Judas Tadeo.
- Las ocho fichas permanecen **parciales / no cerradas**; las lecturas dinámicas exactas y su verificación documental no están completadas.

**Regla para todos los chats y agentes:** antes de informar progreso, leer este bloque y continuar desde el primer registro pendiente del índice maestro. No reconstruir el avance desde un porcentaje aislado ni sumar bloques históricos. Todo avance nuevo debe actualizar primero el registro por novena y día, luego este resumen. No se permite incrementar el contador de cierres sin evidencia de los nueve controles de cierre.


**Base de inventario:** `docs/registro-auditoria-novenas.csv` en `main`, blob `514c3178ddb2a0fd312d9d24f8b35dc406a60ba8`.  
**Alcance:** cotejo literal de la sección «Lectura y reflexión del día» / «Para meditar», incluido el contenido bíblico y los textos dinámicos que realmente muestra la PWA.  
**Universo estándar:** 119 novenas × 9 días = **1.071 jornadas**.  
**Avance estructural histórico:** 104/119 novenas (936/1.071 jornadas) inspeccionadas; este indicador NO acredita que sus lecturas o frases hayan sido verificadas.  
**Cotejo editorial integral de frases/lecturas:** pendiente de consolidación por lotes; el apunte de San José añadido al final es una revisión preliminar de sus referencias bíblicas, no una auditoría cerrada de frases repetidas ni una validación completa de fuentes.  
**Pendiente de consolidación:** cotejar por lote las frases visibles y las lecturas estáticas/dinámicas, reutilizando los hallazgos previos y sin reiniciar la inspección estructural.  
**Exclusiones:** `divina-misericordia` y `novena-de-aguinaldos` (Navidad). Se preservan sus estructuras y textos protegidos; cualquier auditoría de citas deberá respetar esa excepción.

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

La matriz contiene bloques de inspección estructural acumulados hasta 104/119 novenas (936/1.071 jornadas). Ese trabajo permitió registrar temas, títulos, intenciones, estructura, fuentes disponibles y algunos desajustes; **no equivale al cotejo literal de las frases y lecturas que ve el usuario en la sección «Lectura y reflexión del día»**. A partir del 29 de diciembre de 2026 se abre una segunda fase independiente: cotejo textual jornada por jornada, incluyendo referencias y transcripciones bíblicas, escritos de santos, fragmentos magisteriales y textos generados dinámicamente. Hasta completar esta fase, ninguna lectura se considera aprobada por el solo hecho de aparecer en los bloques estructurales.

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

## 10. Cotejo literal de temas e intenciones — bloque 1 (16 novenas)

Los siguientes datos se extrajeron de los archivos JSON de `main` y se cotejaron con sus nueve objetos `days[]`. Los resúmenes de intención conservan el sentido de `intention.text`; para la sustitución editorial se deberá consultar el texto literal del JSON. La columna «estado editorial» no fuerza una categoría B/C/D/E si no se ha inspeccionado la salida real del renderizador «Para meditar».

### San José
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | La justicia | Un hombre justo ante Dios | Personas en conflictos familiares, laborales o personales que necesitan prudencia. | B: lectura Mt 1,19 con texto; cotejar correspondencia y fuente de traducción. |
| 2 | La vocación | Llamado a una misión | Discernimiento vocacional, matrimonios y responsabilidades familiares. | B: Mt 1,20 con texto. |
| 3 | La obediencia | Escuchar y actuar | Quienes buscan orientación y fidelidad a la fe. | B: Mt 1,24 con texto. |
| 4 | La acogida | Recibir y proteger | Familias que reciben un miembro, acogida de niños y hogares seguros. | B: Lc 2,7 con texto. |
| 5 | La protección | Custodiar en la dificultad | Niños, familias desplazadas, migrantes, refugiados y personas que necesitan protección. | B: Mt 2,14 con texto. |
| 6 | La vida cotidiana | La familia de Nazaret | Familias que buscan unidad y bienestar del hogar. | B: Lc 2,51-52 con texto. |
| 7 | El trabajo | Trabajar con dignidad | Desempleados, trabajadores y personas con condiciones laborales difíciles. | B: Mt 13,55 con texto. |
| 8 | El silencio y la búsqueda de Dios | Guardar y meditar en el corazón | Personas con ansiedad, incertidumbre o confusión. | B: Lc 2,19 con texto. |
| 9 | La custodia y la esperanza | Confiar nuestras necesidades a San José | Iglesia, familias e intenciones personales. | B: Lc 2,16 con texto. |

### San Antonio de Padua
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | La búsqueda de Dios | Un joven que buscó al Señor | Quienes buscan a Dios, dudan o se han alejado de la fe. | D provisional: no hay objeto bible diario; verificar acompañamiento dinámico. |
| 2 | La formación | La Palabra de Dios como alimento | Estudiantes, docentes, catequistas y buscadores de sabiduría. | D provisional |
| 3 | La vocación | De Fernando a Antonio | Quienes disciernen vocación y se preparan para servir. | D provisional |
| 4 | La providencia | Cuando el camino cambia | Quienes afrontan cambios inesperados, enfermedad o proyectos frustrados. | D provisional |
| 5 | La predicación | Anunciar el Evangelio | Sacerdotes, catequistas, misioneros y evangelizadores. | D provisional |
| 6 | La enseñanza | La fe que se estudia y se comparte | Quienes enseñan, estudian y forman a otros. | D provisional |
| 7 | La oración | El silencio que abre el corazón | Quienes viven ansiedad, preocupación o cansancio interior. | D provisional |
| 8 | La caridad | La fe que se convierte en servicio | Personas con necesidades materiales o espirituales y quienes las ayudan. | D provisional |
| 9 | La perseverancia | Permanecer fiel hasta el final | Quienes necesitan perseverar e intención particular. | D provisional |

### San Agustín de Hipona
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | La inquietud del corazón | Un joven que buscaba la verdad | Quienes buscan respuestas sobre Dios, la fe y el sentido de la vida. | D provisional |
| 2 | Las búsquedas que no llenan | Reconocer lo que nos aleja | Quienes desean abandonar hábitos dañinos y cambiar. | D provisional |
| 3 | La búsqueda de la verdad | Cuando la inteligencia también busca a Dios | Estudiantes, docentes, investigadores y buscadores honestos de la verdad. | D provisional |
| 4 | La conversión | Un corazón que decide cambiar | Quienes desean reconciliarse con Dios y convertirse. | D provisional |
| 5 | La gracia y la compañía | Mónica, Ambrosio y una nueva vida | Familias y padres/madres que oran por sus hijos. | D provisional |
| 6 | El servicio | Del deseo de retirarse al llamado a pastorear | Sacerdotes, religiosos, obispos y personas al servicio de la Iglesia. | D provisional |
| 7 | La caridad pastoral | Una vida entregada a los demás | Servidores de comunidades y obras de ayuda. | D provisional |
| 8 | La vida interior | Un corazón que aprende a descansar en Dios | Personas con inquietud, soledad, confusión o cansancio. | D provisional |
| 9 | La perseverancia y el legado | Seguir buscando hasta el final | Quienes perseveran en un cambio y todas las intenciones presentadas. | D provisional |

### San Benito Abad
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | La búsqueda de Dios | Un joven que decidió apartarse | Quienes comienzan de nuevo su vida espiritual y necesitan claridad. | D provisional |
| 2 | La soledad que forma | Aprender en el silencio | Quienes necesitan silencio, oración y alivio del cansancio/confusión. | D provisional |
| 3 | La lucha interior | Vencer lo que desordena el corazón | Quienes luchan contra hábitos, impulsos o decisiones que quieren superar. | D provisional |
| 4 | La comunidad | De la soledad al servicio de otros | Familias, comunidades, lugares de estudio y trabajo. | D provisional |
| 5 | La Regla | Un camino concreto para vivir | Quienes necesitan orden y constancia personal, familiar, académica o laboral. | D provisional |
| 6 | Oración y trabajo | Santificar lo cotidiano | Estudiantes, trabajadores, cuidadores y quienes sostienen a sus comunidades. | D provisional |
| 7 | Escuchar y obedecer | Aprender a recibir consejo | Líderes familiares, laborales, comunitarios y eclesiales. | D provisional |
| 8 | La paz y la protección | Permanecer firmes en la dificultad | Quienes afrontan conflictos, amenazas, tentaciones o miedo. | D provisional |
| 9 | Perseverancia y legado | Poner el amor de Cristo por encima de todo | Quienes perseveran en un cambio y comunidades cristianas. | D provisional |

### San Francisco de Asís
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | La búsqueda | Un joven que buscaba su camino | Jóvenes y adultos que buscan camino, vocación o decisión. | D provisional |
| 2 | La conversión | Aprender a mirar de otra manera | Enfermos, vulnerables, pobres y personas excluidas. | D provisional |
| 3 | El Evangelio | Reconstruir la vida desde Cristo | Quienes buscan vocación cristiana o un nuevo propósito. | D provisional |
| 4 | La pobreza evangélica | Elegir la sencillez | Personas con necesidades materiales y quienes buscan sencillez. | D provisional |
| 5 | La fraternidad | Hermanos que caminan juntos | Familias, comunidades y grupos de estudio/trabajo. | D provisional |
| 6 | La paz | Encontrar caminos de encuentro | Personas, familias y comunidades en conflicto. | D provisional |
| 7 | La creación | Alabar al Creador en sus criaturas | Personas que cuidan el ambiente y comunidades afectadas. | D provisional |
| 8 | La cruz | Un amor que se entrega | Enfermos y personas con dolor físico o espiritual. | D provisional |
| 9 | La alegría y el legado | Vivir el Evangelio con sencillez | Todas las intenciones presentadas y quienes buscan fidelidad evangélica. | D provisional |

### San Ignacio de Loyola
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | El deseo de una vida grande | Un joven que buscaba honor | Jóvenes que buscan camino y quienes necesitan propósito. | D provisional |
| 2 | La herida | Cuando los planes cambian | Personas con enfermedad, accidentes, pérdidas o cambios no elegidos. | D provisional |
| 3 | La conversión | Descubrir otros deseos | Quienes necesitan distinguir deseos pasajeros de decisiones buenas. | D provisional |
| 4 | El peregrino | Manresa y una nueva manera de vivir | Personas en discernimiento que necesitan paciencia y claridad. | D provisional |
| 5 | Los Ejercicios | Aprender a discernir | Quienes buscan orientación espiritual o realizan retiros. | D provisional |
| 6 | Los compañeros | Amigos en el Señor | Amistades, familias, comunidades y grupos de estudio/trabajo. | D provisional |
| 7 | La misión | Poner los dones al servicio | Quienes buscan vocación de servicio o se adaptan a nuevos caminos. | D provisional |
| 8 | Encontrar a Dios en todas las cosas | Una vida orientada al servicio | Trabajadores, estudiantes, cuidadores y responsables. | D provisional |
| 9 | En todo amar y servir | Una vida entregada a Dios | Todas las intenciones y quienes desean vivir su vocación con generosidad. | D provisional |

### San Juan Bautista
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | El llamado | Una vida marcada por una misión | Quienes buscan vocación y propósito. | D provisional |
| 2 | El desierto | Aprender a escuchar a Dios | Quienes necesitan silencio y oración ante el ruido/ansiedad. | D provisional |
| 3 | La conversión | Dar frutos de una vida nueva | Quienes desean reconciliarse con Dios y comenzar de nuevo. | D provisional |
| 4 | El Jordán | Reconocer a Cristo | Catecúmenos y quienes renuevan su vida cristiana. | D provisional |
| 5 | La humildad | Que Cristo crezca | Responsables que necesitan evitar orgullo y protagonismo. | D provisional |
| 6 | La verdad | No callar ante la injusticia | Víctimas de injusticia y quienes defienden la dignidad. | D provisional |
| 7 | La prueba | Permanecer fiel en la dificultad | Personas perseguidas o que sufren por sus convicciones y fe. | D provisional |
| 8 | El testimonio | Señalar el camino hacia Jesús | Padres, educadores, catequistas y acompañantes. | D provisional |
| 9 | El legado | Una vida que prepara el camino | Todas las intenciones y quienes desean acercarse a Dios. | D provisional |

### San Juan Bosco
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | Los comienzos | Una infancia marcada por la fe | Familias y educadores de hijos en dificultades económicas o personales. | D provisional |
| 2 | El sueño de los nueve años | Una misión que se fue comprendiendo con el tiempo | Jóvenes que buscan camino y paciencia para discernir vocación. | D provisional |
| 3 | La vocación | Convertir un deseo en servicio | Sacerdotes, religiosos y jóvenes en discernimiento. | D provisional |
| 4 | Los jóvenes | Un lugar donde sentirse acogidos | Niños y jóvenes solos, excluidos o sin oportunidades. | D provisional |
| 5 | El Sistema Preventivo | Educar desde la razón, la religión y la amabilidad | Educadores, docentes, padres y acompañantes de niños/jóvenes. | D provisional |
| 6 | Educación y trabajo | Preparar para una vida digna | Estudiantes, aprendices y jóvenes que buscan formación y trabajo. | D provisional |
| 7 | La esperanza | No abandonar a quien está empezando | Jóvenes que han cometido errores o necesitan nueva oportunidad. | D provisional |
| 8 | María Auxiliadora | Confiar y trabajar | Familias y comunidades que necesitan esperanza y protección. | D provisional |
| 9 | El legado | Padre y maestro de la juventud | Jóvenes, educadores, familias y personas presentadas en la novena. | D provisional |

### San Martín de Porres
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | Los comienzos | Una vida marcada por las diferencias | Familias/personas con dificultades económicas o sociales. | D provisional |
| 2 | El trabajo | Los dones puestos al servicio | Trabajadores, aprendices y quienes buscan empleo digno. | D provisional |
| 3 | La vocación | Entrar al convento para servir | Quienes buscan vocación y religiosos/religiosas. | D provisional |
| 4 | La escoba | La humildad de servir en lo pequeño | Personas que realizan trabajos humildes y necesarios. | D provisional |
| 5 | Los enfermos | Cuidar al que sufre | Enfermos, cuidadores y trabajadores de la salud. | D provisional |
| 6 | Sin distinciones | Reconocer la dignidad de todos | Personas que sufren racismo, discriminación o exclusión. | D provisional |
| 7 | Reconciliación | Unir lo que estaba dividido | Familias y comunidades en conflicto. | D provisional |
| 8 | La oración | Servir desde una vida interior | Personas que sirven y necesitan fortaleza interior. | D provisional |
| 9 | El legado | Una caridad que permanece | Personas presentadas y quienes necesitan ayuda. | D provisional |

### San Pedro Claver
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | Los comienzos | Una vocación que fue tomando forma | Quienes buscan vocación y sentido de vida. | D provisional |
| 2 | La llamada a servir | Dejar que la fe oriente las decisiones | Quienes toman decisiones importantes sobre su futuro. | D provisional |
| 3 | Cartagena | Encontrarse con una realidad que interpela | Personas abandonadas, excluidas o que sufren. | D provisional |
| 4 | La dignidad | Ver a la persona antes que la condición | Personas que sufren discriminación, racismo o desprecio. | D provisional |
| 5 | Servir con las manos | La caridad también se vuelve acción | Enfermos, heridos, cuidadores y personas que sufren. | D provisional |
| 6 | Fe y acompañamiento | Anunciar a Cristo con paciencia | Misioneros, catequistas, sacerdotes y acompañantes de fe. | D provisional |
| 7 | Valentía ante la injusticia | No permanecer indiferente | Víctimas de abusos, explotación y esclavitud contemporánea. | D provisional |
| 8 | Perseverar | Servir durante años sin abandonar la misión | Personas que sirven durante largos períodos en contextos difíciles. | D provisional |
| 9 | Una vida entregada | La caridad que permanece | Quienes necesitan esperanza e intención particular. | D provisional |

### San Camilo de Lelis
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | Los comienzos | Una vida que necesitaba un nuevo rumbo | Quienes desean superar hábitos dañinos. | D provisional |
| 2 | La conversión | Cuando una decisión cambia la vida | Quienes buscan una nueva oportunidad. | D provisional |
| 3 | El hospital | Una herida que se convirtió en experiencia de servicio | Enfermos y personas solas durante una enfermedad. | D provisional |
| 4 | La misericordia | Cuidar a la persona, no solo la enfermedad | Cuidadores, médicos, enfermeros y familiares. | D provisional |
| 5 | Servir con competencia | La caridad también exige responsabilidad | Profesionales y estudiantes de salud. | D provisional |
| 6 | El enfermo como hermano | Descubrir a Cristo en quien sufre | Enfermos, mayores, personas con discapacidad y abandonadas. | D provisional |
| 7 | La cruz | Una vida sostenida por Cristo | Personas con enfermedades graves o prolongadas. | D provisional |
| 8 | La perseverancia | Servir incluso cuando cuesta | Cuidadores de familiares enfermos por largo tiempo. | D provisional |
| 9 | Una misión que continúa | Servir a Cristo en quien sufre | Enfermos, familias y trabajadores del cuidado. | D provisional |

### San Carlo Acutis
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | Los comienzos | Una fe que creció desde la infancia | Niños y jóvenes que descubren la fe. | D provisional |
| 2 | La Eucaristía | Jesús en el centro | Quienes desean acercarse de nuevo a la Eucaristía. | D provisional |
| 3 | La oración | Una amistad que se cultiva | Quienes tienen dificultad para hallar silencio y oración. | D provisional |
| 4 | La tecnología | Usar los talentos para el bien | Jóvenes y familias que buscan equilibrio digital. | D provisional |
| 5 | La evangelización | Comunicar la fe con los medios de nuestro tiempo | Evangelizadores en internet y medios. | D provisional |
| 6 | La caridad | La fe se vuelve concreta | Personas pobres, solas o necesitadas. | D provisional |
| 7 | La conversión | Mirar hacia Dios | Quienes desean abandonar conductas dañinas. | D provisional |
| 8 | La enfermedad | Amar también en medio de la prueba | Enfermos, familias y personas en tratamientos difíciles. | D provisional |
| 9 | La santidad cotidiana | Hacer de la vida una obra de amor | Jóvenes y quienes buscan vivir la vocación a la santidad. | D provisional |

### San Cayetano
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | Los comienzos | Una vocación nacida en tiempos difíciles | Quienes buscan vocación y propósito. | D provisional |
| 2 | La renovación interior | Cambiar desde el corazón | Quienes desean corregir el camino y comenzar de nuevo. | D provisional |
| 3 | La pobreza evangélica | Soltar seguridades para confiar en Dios | Personas con incertidumbre económica. | D provisional |
| 4 | Los Teatinos | Una comunidad para servir | Familias, comunidades y grupos de servicio. | D provisional |
| 5 | La caridad | Acercarse a quien necesita ayuda | Pobres, enfermos y abandonados. | D provisional |
| 6 | El trabajo y el pan | Pedir trabajo también es pedir dignidad | Desempleados y familias que dependen del trabajo. | D provisional |
| 7 | La Providencia | Confiar sin dejar de actuar | Personas con angustia económica o familiar. | D provisional |
| 8 | El servicio | Buscar primero el Reino de Dios | Personas dedicadas al servicio. | D provisional |
| 9 | La perseverancia | Una vida entregada hasta el final | Quienes necesitan perseverar en dificultades y fidelidad a Dios. | D provisional |

### San Expedito
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | La urgencia | Reconocer lo que no puede seguir esperando | Personas con necesidades urgentes. | D provisional |
| 2 | Hoy | Hodie: comenzar sin aplazar | Quienes necesitan valentía para decidir responsablemente. | D provisional |
| 3 | La disciplina | Vencer la postergación | Quienes necesitan orden y disciplina. | D provisional |
| 4 | El trabajo | Responder con responsabilidad | Desempleados y personas con dificultades laborales. | D provisional |
| 5 | El estudio | Cumplir hoy con nuestros deberes | Estudiantes con exámenes, tareas o decisiones de futuro. | D provisional |
| 6 | Las causas justas | Actuar sin perder la prudencia | Personas en procesos, conflictos o situaciones que requieren justicia. | D provisional |
| 7 | La familia | Atender lo importante en casa | Familias que atraviesan dificultades. | D provisional |
| 8 | La valentía | Dar el paso que corresponde | Personas que necesitan valor para afrontar dificultades. | D provisional |
| 9 | El compromiso | No dejar para mañana el bien posible | Quienes buscan fidelidad al bien que Dios invita a realizar. | D provisional |

### San José Gregorio Hernández
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | La fe recibida | Una vida guiada por la caridad | Familias y quienes enseñaron fe y generosidad. | D provisional |
| 2 | La vocación | Descubrir cómo servir | Quienes buscan vocación y trabajo con sentido. | D provisional |
| 3 | La ciencia | Buscar la verdad para servir mejor | Estudiantes, investigadores, docentes y profesionales. | D provisional |
| 4 | Los pobres | Ver a Cristo en quien necesita ayuda | Personas en pobreza, soledad o necesidad. | D provisional |
| 5 | Los enfermos | Acompañar el sufrimiento | Enfermos y cuidadores. | D provisional |
| 6 | La oración | Unir trabajo y vida interior | Quienes quieren recuperar/profundizar la oración. | D provisional |
| 7 | La paz | Ofrecer la vida por la paz | Familias, comunidades y países que necesitan paz. | D provisional |
| 8 | La fidelidad | Servir hasta el final | Personas que sirven y necesitan perseverar. | D provisional |
| 9 | El legado | Fe, ciencia y caridad | Intención particular y fidelidad al bien posible. | D provisional |

### San Judas Tadeo
| Día | Tema | Título | Intención (resumen fiel) | Estado editorial |
|---:|---|---|---|---|
| 1 | La llamada | Ser elegido para seguir a Cristo | Quienes buscan vocación y camino de vida. | D provisional |
| 2 | Una pregunta | Buscar comprender la voluntad de Dios | Personas con dudas, incertidumbre o decisiones difíciles. | D provisional |
| 3 | La presencia de Dios | Dejar que Cristo habite en nosotros | Quienes buscan recuperar oración y cercanía con Dios. | D provisional |
| 4 | La fe | Permanecer firmes | Personas en crisis de fe o que desean volver a Dios. | D provisional |
| 5 | La esperanza | Cuando una situación parece imposible | Personas en situaciones especialmente difíciles. | D provisional |
| 6 | El servicio | La fe que se convierte en ayuda | Personas necesitadas, solas o que sufren. | D provisional |
| 7 | El martirio | Permanecer fiel hasta el final | Personas perseguidas o que sufren por su fe. | D provisional |
| 8 | La intercesión | Presentar nuestras necesidades a Dios | Intención particular y quienes necesitan ayuda. | D provisional |
| 9 | La perseverancia | Seguir esperando y haciendo el bien | Intención particular y perseverancia en la fe. | D provisional |

**Cautela sobre la etiqueta D provisional:** para los 15 días de las 16 novenas distintas de San José, el JSON no contiene objeto `days[].bible` con texto de lectura diaria. Sin embargo, antes de confirmar D se debe inspeccionar la experiencia renderizada y el servicio de acompañamiento. La etiqueta provisional describe la ausencia de lectura bíblica diaria en el JSON, no una afirmación de que no aparezca ningún texto en pantalla. San José tiene texto bíblico diario, por eso se clasifica B provisionalmente: hay material, pero la correspondencia y los datos bibliográficos deben revisarse.

## 11. Fuentes de trabajo y candidatos asociados al bloque 1

- San José: Evangelios de Mateo y Lucas; Francisco, *Patris corde* (en particular el tratamiento del padre trabajador y de la acogida); Juan Pablo II, *Redemptoris Custos*. No atribuir a José citas personales: los Evangelios no conservan palabras suyas.
- San Antonio de Padua: *Sermones*; buscar edición crítica o traducción histórica verificable y seleccionar por predicación, Escritura, caridad y oración.
- San Agustín: *Confesiones*, *De doctrina christiana*, sermones y cartas; cotejar capítulo/número de cada fragmento.
- San Benito: *Regla*, especialmente capítulos sobre escucha, humildad, oración, trabajo y vida comunitaria; verificar traducción.
- San Francisco de Asís: *Testamento*, *Admoniciones*, reglas y *Cántico de las criaturas*; usar textos originales cotejados.
- San Ignacio de Loyola: *Ejercicios espirituales*, *Autobiografía* y cartas; verificar numerales y traducción.
- San Juan Bautista: Evangelios (Mt 3; Mc 1; Lc 1 y 3; Jn 1); no atribuir escritos personales.
- San Juan Bosco: *Sistema preventivo*, *Carta de Roma* y *Memorias del Oratorio*; cotejar edición.
- San Martín de Porres: testimonios históricos y fuentes dominicanas; no inventar escritos personales.
- San Pedro Claver: fórmula de profesión y documentación jesuita/histórica; localizar transcripción primaria.
- San Camilo de Lelis: testamento espiritual y documentos camilianos; verificar texto y edición.
- San Carlo Acutis: fuentes oficiales de la asociación y Santa Sede; cada frase debe cotejarse, no usar listas virales sin fuente primaria.
- San Cayetano: documentación histórica teatina y fuentes biográficas; no atribuirle frases populares sin evidencia.
- San Expedito: fuentes hagiográficas e históricas; tratar con cautela relatos y atribuciones.
- San José Gregorio Hernández: escritos, correspondencia y fuentes universitarias/biográficas; verificar fragmentos y derechos.
- San Judas Tadeo: carta canónica de Judas y pasajes evangélicos; la atribución de la carta requiere cautela crítica y no debe presentarse sin matices como obra probada del apóstol.

## 12. Próximo bloque pendiente

El siguiente bloque debe extraer de los 103 archivos restantes (119 menos estas 16 novenas) los nueve campos `theme`, `title` e `intention.text`, y revisar las propiedades que realmente alimentan «Para meditar». No convertir automáticamente ausencia de `days[].bible` en D definitiva. A continuación se asignará B/C/D/E solo después de verificar la salida visible y las fuentes actuales.


## 12. Bloque 2 — cotejo estructural de 8 novenas (72 jornadas)

Se inspeccionaron directamente los JSON de `main` y se cotejaron los nueve campos `theme`, `title`, `intention.text` y `reflection` de cada novena. También se comprobó la presencia de `days[].bible`, el banco `data/escritos.json`, las fuentes/intervenciones declaradas y el servicio que genera la sección visible «Lectura y reflexión del día».

| Novena | Días cotejados | Lectura bíblica en JSON | Escritos propios disponibles en el banco | Estado operativo |
|---|---:|---|---|---|
| San Josemaría Escrivá | 9/9 | No | Obras identificadas (*Camino*, *Surco*, *Forja*, *Es Cristo que pasa*), sin fragmentos diarios; reproducción requiere autorización | Pendiente de asignación específica |
| San Pier Giorgio Frassati | 9/9 | No | No hay autor registrado en `escritos.json`; sí existen fuentes oficiales de canonización y biográficas | Pendiente de investigación primaria |
| Santa Rita de Casia | 9/9 | No | No hay autora registrada en `escritos.json`; existen fuentes agustinianas y de la Santa Sede | Pendiente de investigación |
| Santa Rosa de Lima | 9/9 | No | No hay autora registrada en `escritos.json`; existen fuentes dominicanas, litúrgicas y pontificias | Pendiente de investigación |
| Santa Teresa de Ávila | 9/9 | No | *Libro de la vida*, *Camino de perfección*, *Las moradas*; 2 fragmentos diarios (días 1 y 2) | Verificar correspondencia, edición y derechos |
| Santa Teresita de Lisieux | 9/9 | No | *Historia de un alma / Manuscritos autobiográficos*; 1 fragmento diario (día 4) | Verificar correspondencia, edición y derechos |
| Santa Catalina de Siena | 9/9 | No | *El diálogo*, cartas y epistolario; sin fragmentos diarios cargados | Pendiente de seleccionar pasajes y verificar traducción |
| Santa Eduviges | 9/9 | No | No hay autora registrada en `escritos.json`; fuentes biográficas oficiales localizadas | Pendiente de investigación |

### Registro de las 72 jornadas

#### San Josemaría Escrivá
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | La llamada | Escuchar una inquietud interior | Quienes buscan descubrir su vocación y propósito. |
| 2 | El sacerdocio | Prepararse para servir | Sacerdotes, seminaristas y quienes se preparan para servir a la Iglesia. |
| 3 | Una misión | Descubrir que todos pueden ser santos | Cristianos que buscan vivir su fe en sus responsabilidades. |
| 4 | El trabajo | Santificar lo cotidiano | Trabajadores, estudiantes y quienes buscan empleo. |
| 5 | La oración | Encontrar a Dios en medio del día | Quienes desean recuperar o profundizar la oración. |
| 6 | La familia | Amar en las relaciones de cada día | Familias y quienes desean mejorar sus relaciones. |
| 7 | La cruz | Perseverar en las dificultades | Quienes atraviesan pruebas, pérdidas o dificultades prolongadas. |
| 8 | El servicio | Llevar la fe a los ambientes | Laicos que desean servir a Dios en su profesión y sociedad. |
| 9 | El legado | Una vida ordinaria vivida con Dios | Intención particular y perseverancia cristiana. |

#### San Pier Giorgio Frassati
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | Una fe que crece en lo cotidiano | Una juventud abierta a Dios | Jóvenes que buscan su camino y comunidades que los ayuden a crecer en fe y responsabilidad. |
| 2 | La Eucaristía como centro | Encontrar a Cristo en la oración | Quienes han dejado de orar o se sienten lejos de Dios. |
| 3 | La caridad concreta | Servir a los pobres y enfermos | Personas en pobreza, enfermedad, soledad o abandono y quienes las acompañan. |
| 4 | Responsabilidad y estudio | La santidad también se estudia y se trabaja | Estudiantes, trabajadores y quienes buscan profesión honesta y de servicio. |
| 5 | Amistad y fraternidad | Caminar con otros | Amistades y personas que viven soledad o conflictos relacionales. |
| 6 | Fe comprometida en la sociedad | Un laico que no se desentendió del mundo | Quienes trabajan por el bien común, la justicia y la dignidad de vulnerables. |
| 7 | La montaña y la alegría | Hacia lo alto | Jóvenes que han perdido esperanza o alegría. |
| 8 | Enfermedad y entrega | Seguir amando en medio de la prueba | Enfermos, cuidadores y familias en sufrimiento o incertidumbre. |
| 9 | Vivir orientados hacia Dios | Una vida que apunta hacia lo alto | Intención personal y jóvenes de la familia, comunidad y país. |

#### Santa Rita de Casia
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | Una mujer de fe | Aprender a confiar en Dios | Familias ante cambios, conflictos o situaciones imprevistas. |
| 2 | La vida familiar | Amar en medio de las dificultades | Matrimonios y familias con conflictos, violencia, duelo o dificultad para perdonarse. |
| 3 | El perdón | Romper el ciclo de la violencia | Personas y familias afectadas por violencia, venganza o resentimiento. |
| 4 | La perseverancia | No abandonar el camino del bien | Quienes esperan una oportunidad, respuesta o cambio. |
| 5 | La vida de oración | Buscar a Dios en el silencio | Personas agotadas, angustiadas o alejadas de Dios. |
| 6 | El estigma y la cruz | Permanecer unidos a Cristo | Enfermos, personas que sufren y familiares cuidadores. |
| 7 | La reconciliación | Ser constructores de paz | Familias y comunidades en conflicto y quienes trabajan por reconciliación. |
| 8 | La esperanza | Confiar cuando parece imposible | Personas en situaciones que parecen no tener salida. |
| 9 | Una vida de caridad | Seguir sembrando paz y esperanza | Intención particular y relaciones que necesitan paz. |

#### Santa Rosa de Lima
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | Los comienzos | Una joven que busca a Dios | Jóvenes que buscan vocación y sentido de vida. |
| 2 | La vocación | Encontrar a Dios en la vida cotidiana | Quienes disciernen vocación o una decisión importante. |
| 3 | La oración | Una ermita en medio del hogar | Quienes desean recuperar la oración y fortalecer su vida espiritual. |
| 4 | Trabajo y familia | Servir también con las manos | Familias con dificultades económicas y quienes sostienen su hogar. |
| 5 | Misericordia | Ver al que necesita ayuda | Pobres, enfermos y personas abandonadas o necesitadas. |
| 6 | La penitencia y la cruz | Perseverar en medio de la prueba | Quienes atraviesan sufrimiento o desánimo espiritual. |
| 7 | La experiencia mística | Un corazón entregado a Cristo | Quienes profundizan su relación con Dios o viven sequedad espiritual. |
| 8 | La misión | Una fe que quiere salir al encuentro | Anunciadores del Evangelio y comunidades que necesitan esperanza. |
| 9 | El legado | Oración que se convierte en servicio | Personas y situaciones presentadas durante la novena. |

#### Santa Teresa de Ávila
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | Los comienzos | Una niña que quiere conocer a Dios | Niños y jóvenes que descubren vocación y sentido de vida. |
| 2 | La vocación | Elegir un camino de entrega | Quienes disciernen vocación o una decisión importante. |
| 3 | La prueba | Perseverar cuando cuesta orar | Quienes viven enfermedad, cansancio o desánimo espiritual. |
| 4 | El encuentro con Cristo | Mirar a Cristo con un corazón nuevo | Quienes desean acercarse a Cristo y recuperar esperanza. |
| 5 | La oración | Orar como quien trata con un amigo | Quienes desean fortalecer su oración. |
| 6 | La reforma | Una renovación nacida de la oración | Iglesia, comunidades y quienes trabajan por su renovación. |
| 7 | Amistad y misión | Caminar con otros | Amistades, familias y comunidades como espacios de apoyo. |
| 8 | La perseverancia | Nada te turbe | Quienes atraviesan pruebas y necesitan fortaleza. |
| 9 | El legado | Una vida entregada a la Iglesia | Intenciones de la novena y quienes buscan cercanía con Dios. |

#### Santa Teresita de Lisieux
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | Los comienzos | Una niña que aprende a confiar | Personas que vivieron pérdidas familiares durante infancia o juventud. |
| 2 | El crecimiento | Madurar en el amor | Jóvenes que necesitan afrontar emociones y responsabilidades. |
| 3 | La vocación | Un deseo que se convierte en camino | Quienes buscan vocación o esperan una respuesta. |
| 4 | La vida cotidiana | La santidad en las cosas pequeñas | Familias, comunidades y lugares de estudio o trabajo. |
| 5 | El caminito | Pequeños pasos de confianza | Quienes se sienten insuficientes o creen no poder hacer algo valioso. |
| 6 | La misión | Ser misionera desde la oración | Misioneros, sacerdotes, religiosos y laicos evangelizadores. |
| 7 | La prueba de la fe | Seguir confiando en la oscuridad | Quienes viven dudas de fe, oscuridad interior o sufrimiento. |
| 8 | El amor | Mi vocación es el amor | Familias, amigos, comunidades y personas solas. |
| 9 | El legado | Una pequeña vida con una misión universal | Intenciones presentadas y misión de la Iglesia. |

#### Santa Catalina de Siena
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | Una joven que buscó a Dios | El deseo de entregar la vida a Dios | Quienes buscan vocación y claridad para orientar su vida. |
| 2 | La oración que transforma | Cultivar una vida interior profunda | Quienes tienen dificultad para orar o viven sequedad espiritual. |
| 3 | La caridad concreta | Servir a Cristo en quien sufre | Enfermos, cuidadores, personas solas, pobres y abandonados. |
| 4 | Amor a la Iglesia | Servir desde la fidelidad y la verdad | Iglesia, pastores, comunidades y quienes trabajan por la unidad. |
| 5 | Una mensajera de paz | Trabajar por la reconciliación | Familias y comunidades divididas y quienes trabajan por la paz. |
| 6 | La misión en tiempos difíciles | Perseverar cuando todo parece incierto | Quienes afrontan decisiones difíciles, pruebas o incertidumbre. |
| 7 | Cristo en el centro | Contemplar a Cristo crucificado | Personas con enfermedades, duelos o sufrimientos profundos. |
| 8 | La sabiduría al servicio | Hablar con verdad y caridad | Líderes, docentes y acompañantes espirituales. |
| 9 | Una vida entregada hasta el final | Vivir para Dios y para los demás | Intención personal y necesidades de las personas por quienes se ha rezado. |

#### Santa Eduviges
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | Una vida recibida como llamada | Aprender a reconocer la presencia de Dios | Familias y quienes buscan vivir su fe en sus responsabilidades diarias. |
| 2 | La fe en la familia | Construir un hogar desde la fe | Matrimonios, padres, hijos y familias con dificultades. |
| 3 | La caridad que se hace obra | Servir a quienes necesitan ayuda | Personas en pobreza, enfermedad, soledad o abandono. |
| 4 | Cuando llega la pérdida | Permanecer en la fe en medio del dolor | Personas en duelo y quienes perdieron recientemente a un ser querido. |
| 5 | La reconciliación | Buscar la paz en medio de las divisiones | Familias, comunidades y pueblos en conflicto. |
| 6 | Entregar la vida después de una pérdida | Descubrir un nuevo camino | Quienes comienzan una etapa después de una pérdida o cambio inesperado. |
| 7 | La oración sostenida | Hacer de la oración un apoyo cotidiano | Quienes viven cansancio espiritual, dudas o dificultad para orar. |
| 8 | Servir desde la responsabilidad | Poner nuestras capacidades al servicio | Personas con responsabilidades de liderazgo, administración o servicio. |
| 9 | Una vida entregada a Dios | Convertir la fe en servicio | Intención personal y personas por quienes se ha rezado. |

### Hallazgos del renderizado y la fuente dinámica

1. En las 72 jornadas de este bloque no existe objeto `days[].bible` con referencia y texto; por tanto, el renderizador bíblico no añade una lectura bíblica diaria desde esos JSON.
2. Esto **no** equivale a «sin lectura/reflexión visible». El servicio `acompanamientoEspiritualService.js` genera siempre «Lectura y reflexión del día»: primero busca un fragmento en `novena.escritos.dailyTexts`; si no lo encuentra, selecciona una cita pontificia mediante coincidencias de palabras clave y devuelve guía y pregunta.
3. San Josemaría no tiene fragmentos diarios cargados; sus obras están marcadas con derechos restringidos y requieren autorización para reproducir. Santa Teresa de Ávila tiene fragmentos en días 1 y 2; Santa Teresita en día 4; Santa Catalina tiene obras identificadas, pero ningún fragmento diario cargado. Los restantes cuatro no tienen entrada de autor en el banco actual.
4. La selección pontificia no es una asignación editorial explícita por jornada: puntúa coincidencias de palabras en nombre/título/tema/intención/reflexión y elige el primer máximo; si no encuentra coincidencias, usa la primera fuente del arreglo. Por tanto, una cita puede ser genérica o no corresponder a la intención precisa.
5. **No se asigna B/C/D/E de forma automática a estas 72 jornadas.** El estado de este bloque es «cotejo estructural completado; pertinencia del acompañamiento dinámico pendiente de evaluación jornada por jornada». Los fragmentos de autores también quedan pendientes de cotejo de fuente, traducción, edición y derechos.
6. Las fuentes enlazadas en cada JSON son pistas documentales, no prueba suficiente de que una cita concreta proceda de ellas. Se debe comprobar cada pasaje contra el documento y su contexto antes de aprobarlo.

### Fuentes candidatas verificables registradas en los JSON

- San Josemaría Escrivá: canonización y homilía de canonización de la Santa Sede; biografía y vocación en Opus Dei. Sus obras principales están marcadas como restringidas en el banco.
- San Pier Giorgio Frassati: homilía y libreto de canonización de la Santa Sede (2025), Orden de Predicadores y Arquidiócesis de Turín. Priorizar documentación de canonización y fuentes dominicanas.
- Santa Rita: Orden de San Agustín, memoria litúrgica USCCB y discursos/carta de Juan Pablo II.
- Santa Rosa: Orden de Predicadores, memoria litúrgica USCCB, documentos pontificios y estudio dominicano sobre su experiencia mística.
- Santa Teresa de Ávila: audiencias, proclamación como Doctora de la Iglesia y homilía de Pablo VI; para escritos, cotejar *Libro de la vida*, *Camino de perfección* y *Las moradas*.
- Santa Teresita: biografía y archivos del Carmelo de Lisieux, *Divini Amoris Scientia* y homilía de proclamación como Doctora de la Iglesia; verificar edición de *Historia de un alma*.
- Santa Catalina de Siena: audiencia de Benedicto XVI, *Amantissima Providentia* y homilía de Juan Pablo II; seleccionar pasajes identificables de *El diálogo* o cartas.
- Santa Eduviges: biografía de Vatican News y documentos pontificios sobre su memoria; investigar fuentes históricas y hagiográficas antes de atribuirle palabras.

**Progreso acumulado:** 24 de 119 novenas con cotejo estructural de jornadas (216/1.071). Restan 95 novenas (855 jornadas) por inspeccionar. Este avance no representa 216 dictámenes editoriales definitivos.


## 13. Bloque 3 — cotejo estructural de 8 novenas (72 jornadas)

Se inspeccionaron los JSON de `main` para las siguientes novenas. Se cotejaron tema, título, intención y pregunta de reflexión por jornada, presencia real de texto bíblico, fuentes declaradas e intervenciones. Santa Faustina Kowalska se incluye porque esta es su novena propia; la novena de la Divina Misericordia continúa excluida del alcance.

| Novena | Días cotejados | Lectura bíblica en JSON | Banco de escritos | Estado operativo |
|---|---:|---|---|---|
| Santa Faustina Kowalska | 9/9 | No | *Diario* identificado; sin fragmentos diarios. El banco marca reproducción digital como requiere autorización | Pendiente; no reproducir el Diario sin permiso |
| Santa Filomena | 9/9 | No | Sin autora registrada en el banco | Pendiente de verificación histórica/hagiográfica |
| Santa Gemma Galgani | 9/9 | No | Sin autora registrada en el banco | Pendiente de cotejo con fuentes pasionistas y proceso histórico |
| Santa Laura Montoya | 9/9 | No | Sin autora registrada en el banco | Pendiente de investigar escritos propios y fuentes colombianas |
| Santa Margarita María de Alacoque | 9/9 | No | Sin autora registrada en el banco | Pendiente de identificar escritos y fuentes del Sagrado Corazón |
| Santo Tomás de Aquino | 9/9 | No | Sin autor registrado en el banco | Pendiente de seleccionar pasajes de obras y verificar traducción |
| Santos Cosme y Damián | 9/9 | Referencias en los 9 días, pero sin texto bíblico | Sin autores registrados en el banco | Pendiente: el renderizador actual no muestra referencia sola |
| San Juan Diego | 9/9 | No | Sin autor registrado en el banco | Pendiente de cotejar fuentes guadalupanas e históricas |

### Registro de las 72 jornadas

#### Santa Faustina Kowalska
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | Una llamada que nace temprano | El deseo de buscar a Dios | Quienes disciernen vocación o buscan sentido de vida. |
| 2 | Una vida sencilla | Fidelidad en lo cotidiano | Quienes realizan trabajos sencillos y sienten que sus esfuerzos pasan desapercibidos. |
| 3 | Confiar en la misericordia | Una espiritualidad de confianza | Quienes viven miedo, angustia o incertidumbre. |
| 4 | La misericordia se vuelve acción | Mirar al prójimo con compasión | Personas que sufren soledad, pobreza, rechazo o abandono. |
| 5 | La oración en medio de la prueba | Permanecer con Dios | Enfermos, personas en tratamientos difíciles y cuidadores. |
| 6 | Una misión escrita | Guardar y compartir lo recibido | Quienes anuncian el Evangelio y quienes necesitan esperanza. |
| 7 | La misericordia que perdona | Reconciliación y paz | Familias y comunidades divididas por conflictos y heridas antiguas. |
| 8 | No buscar lo extraordinario | La santidad en la unión con Dios | Quienes buscan orientación y discernimiento espiritual. |
| 9 | Un corazón que confía | Vivir y transmitir la misericordia | Intenciones personales y quienes necesitan experimentar la misericordia de Dios. |

#### Santa Filomena
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | Lo que conocemos y lo que no sabemos | Una devoción nacida de un sepulcro | Quienes buscan la verdad y una fe acompañada de honestidad. |
| 2 | La paz en medio de la incertidumbre | Pax tecum | Quienes viven incertidumbre, miedo o decisiones difíciles. |
| 3 | Una juventud entregada a Dios | Crecer en la fe | Niños y jóvenes en ambientes difíciles o sin apoyo. |
| 4 | La fortaleza ante la prueba | No rendirse ante la dificultad | Quienes atraviesan pruebas prolongadas. |
| 5 | El cuidado de los más pequeños | Proteger y acompañar | Niños que sufren violencia, abandono, enfermedad o pobreza. |
| 6 | Esperanza para quien sufre | Acompañar el dolor | Enfermos y quienes esperan recuperación o fortaleza. |
| 7 | Esperanza que persevera | Seguir confiando | Quienes están desanimados. |
| 8 | Una fe que se vuelve vida | La devoción no sustituye el Evangelio | Devotos de los santos, para que su devoción los acerque a Cristo. |
| 9 | Vivir con fe y esperanza | Un camino que continúa | Intenciones personales y personas encomendadas. |

#### Santa Gemma Galgani
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | Una vida orientada hacia Dios | Aprender a buscar a Dios desde joven | Quienes desean comenzar o recomenzar un camino de fe. |
| 2 | La prueba y la confianza | Dios también está presente en el sufrimiento | Quienes viven enfermedad, duelo o prueba prolongada. |
| 3 | La Eucaristía y Cristo crucificado | Permanecer cerca de Jesús | Quienes desean acercarse a la Eucaristía y vida sacramental. |
| 4 | Una vocación vivida en el mundo | La santidad también se vive en la vida cotidiana | Quienes disciernen vocación y viven su fe en responsabilidades cotidianas. |
| 5 | Oración y vida interior | Aprender a permanecer en silencio ante Dios | Quienes desean aprender a orar o viven sequedad espiritual. |
| 6 | Los fenómenos místicos | Discernir con humildad | Quienes necesitan discernimiento y acompañamiento espiritual. |
| 7 | Orar por los demás | Entregar la vida por la conversión | Alejados de Dios y quienes necesitan misericordia. |
| 8 | La cruz y la perseverancia | Permanecer fiel en la prueba | Quienes están cansados y necesitan fortaleza. |
| 9 | Una vida entregada a Cristo | Buscar la santidad en lo cotidiano | Intenciones presentadas y petición particular. |

#### Santa Laura Montoya
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | Una infancia marcada por la fe | Aprender a confiar en Dios desde la dificultad | Familias con pobreza, duelo o conflictos que afectan a niños y jóvenes. |
| 2 | La vocación de educadora | Educar también es servir | Maestros, estudiantes, familias y comunidades educativas. |
| 3 | El encuentro con Dios | Buscar a Dios con un corazón sincero | Quienes desean acercarse a Dios o viven sequedad y dudas. |
| 4 | Una llamada misionera | Descubrir dónde podemos servir | Quienes buscan vocación, especialmente jóvenes. |
| 5 | La dignidad de cada persona | Mirar al otro con respeto | Pueblos indígenas, comunidades afrodescendientes y personas discriminadas. |
| 6 | La misión en Dabeiba | Servir con valentía y sencillez | Misioneros y personas que sirven en lugares con grandes necesidades. |
| 7 | La pedagogía del amor | Evangelizar con la vida | Familias y comunidades cristianas que anuncian el Evangelio con caridad. |
| 8 | Perseverar en la enfermedad | Seguir sirviendo en medio de la fragilidad | Enfermos, personas con discapacidad y cuidadores. |
| 9 | Una vida entregada a Dios | Convertir la fe en misión | Intención particular y comunidades que necesitan esperanza, dignidad y educación. |

#### Santa Margarita María de Alacoque
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | El amor de Cristo | Dejarse amar por Jesús | Quienes necesitan descubrir que son amados por Dios. |
| 2 | La Eucaristía y la oración | Buscar a Cristo en el silencio | Quienes desean recuperar el hábito de la oración. |
| 3 | Confiar en medio de la prueba | Entregar a Dios aquello que no puedo controlar | Quienes viven enfermedad, duelo, incertidumbre o dificultades familiares. |
| 4 | La humildad y la obediencia | Servir sin buscar protagonismo | Responsables en Iglesia, familia y sociedad. |
| 5 | Amor y reparación | Responder al amor con el bien | Personas heridas por rechazo, violencia, injusticia o indiferencia. |
| 6 | El perdón y la misericordia | No devolver el mal con el mal | Quienes viven conflictos familiares o dificultad para perdonar. |
| 7 | La caridad concreta | Convertir la devoción en servicio | Personas pobres, solas, enfermas o necesitadas de acompañamiento. |
| 8 | Perseverar en la vida espiritual | Continuar cuando no sentimos consuelo | Quienes se sienten cansados o desanimados en la fe. |
| 9 | Una vida centrada en Cristo | Hacer del amor de Jesús una forma de vida | Intenciones presentadas y gracia de vivir en el amor de Dios. |

#### Santo Tomás de Aquino
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | Vocación y estudio | Poner los dones al servicio | Jóvenes que descubren su vocación. |
| 2 | Discernimiento | Elegir con libertad | Quienes enfrentan decisiones sobre su futuro. |
| 3 | Búsqueda de la verdad | Estudiar con honestidad | Estudiantes y profesores. |
| 4 | Fe y razón | No tener miedo a las preguntas | Quienes tienen dudas de fe y buscan respuestas. |
| 5 | Humildad | Aprender también significa reconocer lo que no sabemos | Maestros, profesores y estudiantes. |
| 6 | Oración | Unir estudio y vida interior | Quienes sienten cansancio o presión ante sus responsabilidades. |
| 7 | Perseverancia | No abandonar ante la dificultad | Quienes han perdido motivación y atraviesan dificultades. |
| 8 | Servicio | Convertir el conocimiento en bien | Estudiantes, profesionales e investigadores. |
| 9 | Entrega | Orientar la vida hacia la verdad | Intenciones presentadas durante la novena. |

#### Santos Cosme y Damián
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | La caridad que se acerca al que sufre | Mirar al enfermo con compasión | No hay campo `intention.text` en el JSON de este día; la reflexión invita a reconocer dignidad y cuidado. |
| 2 | La medicina como servicio | Poner los dones al servicio | No hay campo `intention.text`; reflexión sobre poner habilidades al servicio. |
| 3 | Servir sin calcular la recompensa | La generosidad que no busca pago | No hay campo `intention.text`; reflexión sobre hacer el bien sin reconocimiento. |
| 4 | Acompañar el dolor | No dejar solo al que sufre | No hay campo `intention.text`; reflexión sobre acompañar sin tener soluciones. |
| 5 | Fe en medio de la prueba | Confiar cuando la enfermedad asusta | No hay campo `intention.text`; reflexión sobre presentar el miedo a Dios. |
| 6 | La salud integral | Cuidar cuerpo, mente y espíritu | No hay campo `intention.text`; reflexión sobre hábitos y ayuda profesional. |
| 7 | Perseverar en el bien | Servir incluso cuando cuesta | No hay campo `intention.text`; reflexión sobre perseverar en el servicio. |
| 8 | La fe que se hace testimonio | Anunciar con la vida | No hay campo `intention.text`; reflexión sobre testimonio cristiano. |
| 9 | Fidelidad hasta el final | Permanecer firmes en el amor | No hay campo `intention.text`; reflexión sobre mantener el compromiso de servicio. |

#### San Juan Diego
| Día | Tema | Título | Intención |
|---:|---|---|---|
| 1 | La sencillez | Dios mira el corazón sencillo | Personas que se sienten pequeñas, ignoradas o poco valoradas. |
| 2 | La escucha | Un corazón dispuesto a escuchar | Personas que necesitan ser escuchadas y acompañadas. |
| 3 | La confianza | Confiar aun cuando aparecen dificultades | Quienes enfrentan obstáculos en familia, trabajo, estudios o fe. |
| 4 | El servicio | Ser mensajero sin buscar protagonismo | Voluntarios, catequistas y servidores parroquiales. |
| 5 | La dignidad | Una fe que no borra la identidad | Pueblos indígenas y comunidades que buscan conservar su identidad y vivir su fe. |
| 6 | La perseverancia | Volver a intentarlo | Quienes atraviesan procesos largos, enfermedades o dificultades familiares/vocacionales. |
| 7 | María conduce a Cristo | El mensajero señala a la Madre | Quienes buscan a Dios y descubrir a Cristo en sus circunstancias. |
| 8 | La evangelización | Llevar una buena noticia | Misioneros, sacerdotes, religiosos, catequistas y laicos evangelizadores. |
| 9 | La fidelidad | Permanecer cerca de Dios | México, América e intenciones personales. |

### Hallazgos técnicos y editoriales del bloque 3

1. **Santos Cosme y Damián:** los nueve días contienen `bible.reference` y `bible.title`, pero no `bible.text`. El renderizador `renderLecturaBiblicaDelDia` exige tanto `reference` como `text`; por tanto, estas referencias no producen actualmente una lectura bíblica visible. Es un hallazgo técnico/editorial concreto, no una clasificación D definitiva.
2. **Santa Faustina:** aunque su novena se audita, la política de derechos del banco advierte que no se debe transcribir el *Diario* digitalmente sin autorización. Se deben preferir fuentes pontificias oficiales, textos bíblicos o reflexión original claramente identificada mientras no haya permiso.
3. **Santa Filomena:** el propio día 1 reconoce límites de conocimiento histórico. Las dos fuentes incluidas en el JSON son secundarias; no bastan para atribuir detalles biográficos o palabras. Mantener cautela y no presentar leyendas como hechos documentados.
4. **Santa Laura Montoya:** el JSON incluye fuentes oficiales de la Santa Sede, Arquidiócesis de Bogotá y Conferencia Episcopal de Colombia. Son candidatas sólidas para verificar biografía y misión, pero cualquier cita de sus escritos debe localizarse en obra y edición concretas.
5. **Santo Tomás de Aquino:** el JSON contiene temas e intenciones pero no fragmentos propios registrados; sus obras pueden aportar material, sujeto a identificación exacta de obra, parte, cuestión/artículo y traducción.
6. En este bloque no se encontraron objetos `days[].bible` con texto completo. No se asignan B/C/D/E automáticamente: la sección dinámica puede aportar contenido pontificio, cuya correspondencia debe juzgarse jornada por jornada.

**Progreso acumulado:** 32 de 119 novenas con cotejo estructural de jornadas (288/1.071). Restan 87 novenas (783 jornadas). El progreso sigue siendo estructural; no equivale a dictámenes editoriales definitivos.


## 14. Bloque 4 — cotejo estructural de 8 novenas (72 jornadas)

Se cotejaron los nueve días de cada archivo JSON de `main`: tema, título, intención, reflexión, fuentes, intervenciones y campos bíblicos. En San Óscar Romero se vuelve a cotejar el contenido actual del archivo, aunque el registro CSV señala que ya tuvo una corrección parcial previa; no se cuenta esa revisión como una novena nueva fuera del inventario.

| Novena | Jornadas | Lectura bíblica estructurada | Hallazgo / estado operativo |
|---|---:|---|---|
| San José Sánchez del Río | 9/9 | No | Temas centrados en fe, juventud, presión/persecución, paz, Eucaristía y testimonio; fuentes de canonización, verificar biografía antes de citas. |
| San Pedro de San José de Betancur (Hermano Pedro) | 9/9 | No | Coherencia general entre caridad, humildad, pobres, enfermos, infancia y servicio; fuentes oficiales vaticanas y franciscanas. |
| San Óscar Romero | 9/9 | No | Contenido actual con intenciones diferenciadas; fuentes oficiales de Santa Sede. Revisión de contenido, no validación de citas diarias. |
| Santa Mariana de Jesús | 9/9 | No | Oración, caridad, humildad, pureza, penitencia y entrega; fuentes pontificias sobre Mariana de Jesús Paredes. |
| Santo Toribio de Mogrovejo | 9/9 | No | Pastoral, evangelización, pueblos indígenas, formación, comunión y pobres; fuentes pontificias, incluida carta de 2026. |
| San Juan Macías | 9/9 | No | Caridad, acogida, migrantes, pobreza, trabajo y oración; fuentes dominicanas y pontificias. |
| Santa Teresa de Jesús de los Andes | 9/9 | No | Oración, juventud, vocación, servicio y vida carmelita; fuentes vaticanas y episcopales. |
| San Alberto Hurtado | 9/9 | No | Caridad, justicia social, dignidad, juventud, trabajo y servicio; fuentes vaticanas y jesuitas. |

### Registro de jornadas (tema → título → intención)

#### San José Sánchez del Río
1. La fe → Una fe que se vuelve vida → Jóvenes que buscan vivir la fe ante presiones sociales.
2. La oración → Permanecer unido a Dios → Personas con miedo, incertidumbre o soledad.
3. La fortaleza → Mantenerse firme ante la presión → Personas que sufren presión, discriminación o persecución religiosa.
4. La juventud → Un joven con propósito → Adolescentes y jóvenes que buscan sentido y comunidad.
5. La paz → La fe no es violencia → Víctimas de violencia y quienes trabajan por la reconciliación.
6. La perseverancia → No abandonar el bien → Personas en procesos largos que necesitan fortaleza.
7. La Eucaristía → Cristo, alimento de la fe → Quienes no pueden participar libremente de los sacramentos y quienes desean volver a la Iglesia.
8. El testimonio → Vivir sin avergonzarse de Cristo → Cristianos en ambientes donde son discriminados o incomprendidos.
9. Fidelidad → Hasta el final → Jóvenes, familias, Iglesia en México e intenciones presentadas.

#### San Pedro de San José de Betancur
1. La caridad → Reconocer a Cristo en quien necesita ayuda → Personas en pobreza, abandono o exclusión.
2. La humildad → Servir sin colocarse en el centro → Quienes sirven silenciosamente.
3. La misericordia → Convertir la compasión en acciones → Enfermos, convalecientes y personas solas.
4. El servicio a los pobres → Poner los dones al servicio de los más vulnerables → Trabajadores con comunidades vulnerables.
5. La oración → Encontrar en Dios la fuerza para servir → Personas alejadas de Dios o en crisis espiritual.
6. La atención a los enfermos → Acompañar la fragilidad con dignidad → Enfermos, cuidadores y trabajadores de la salud.
7. La educación y la infancia → Proteger y acompañar a los más pequeños → Niños y jóvenes vulnerables.
8. La perseverancia → Continuar haciendo el bien aunque el camino sea difícil → Personas que sostienen obras de servicio y misericordia.
9. Una vida hecha caridad → Hacer de la fe un servicio cotidiano → Guatemala, América Central, familias e intenciones presentadas.

#### San Óscar Romero
1. Fe → Permanecer en Cristo → Familias de recursos modestos y niños/jóvenes que descubren su vocación.
2. Pastoral → Acompañar al que sufre → Seminaristas, formadores, estudiantes de teología y discernientes.
3. Eucaristía → Encontrar a Cristo en la Eucaristía → Sacerdotes y agentes pastorales.
4. Dignidad → Reconocer el valor de cada persona → Responsables de formación y coordinación eclesial.
5. Verdad → Vivir con integridad → Personas pobres, marginadas y defensores de su dignidad.
6. Paz → Responder al conflicto sin odio → Comunidades rurales y pastores que las acompañan.
7. Servicio → Servir sin buscar protagonismo → Personas en contextos de represión, conflicto o violencia y quienes trabajan por la paz.
8. Valentía → Permanecer firmes en el bien → Víctimas de violencia, enfermos y servidores en riesgo.
9. Reconciliación → Ser constructores de paz → El Salvador, la Iglesia y pueblos que necesitan justicia y paz.

#### Santa Mariana de Jesús
1. Oración → Buscar a Dios con un corazón sincero → Quienes desean recuperar o fortalecer la oración.
2. Caridad → Servir a quien necesita ayuda → Pobres, enfermos, ancianos y personas solas.
3. Humildad → Reconocer que todo bien viene de Dios → Responsables que necesitan sabiduría y humildad.
4. Pureza → Cuidar el corazón → Jóvenes y quienes buscan vivir su vocación con fidelidad.
5. Penitencia → Ofrecer las dificultades con esperanza → Personas que atraviesan enfermedad, dolor o pruebas.
6. Entrega → Poner la vida en manos de Dios → Quienes toman decisiones importantes con fe y prudencia.
7. Fortaleza → Permanecer firmes en la dificultad → Personas con enfermedad, crisis familiar o incertidumbre.
8. Amor al prójimo → Convertir la oración en servicio → Familias, comunidades y personas que necesitan reconciliación y apoyo.
9. Esperanza → Entregar nuestra vida a Cristo → Ecuador, Quito e intenciones presentadas.

#### Santo Toribio de Mogrovejo
1. Caridad pastoral → Servir con un corazón de pastor → Responsables pastorales, familiares y comunitarios.
2. Evangelización → Anunciar a Cristo con la vida → Misioneros, catequistas, evangelizadores y comunidades.
3. Visita y escucha → Acercarse a las personas → Personas solas, ignoradas o poco escuchadas.
4. Dignidad → Reconocer el valor de cada persona → Pueblos indígenas, migrantes, pobres y personas discriminadas.
5. Formación → Crecer para servir mejor → Seminaristas, sacerdotes, catequistas, docentes y servidores.
6. Comunión → Construir una Iglesia unida → Familias, parroquias y comunidades cristianas.
7. Pobres y vulnerables → Acercarse a quienes sufren → Personas en pobreza, enfermedad, abandono o vulnerabilidad.
8. Oración → Poner a Cristo en el centro → Servidores que necesitan renovar su vida interior.
9. Entrega → Perseverar hasta el final → Iglesia del Perú, América Latina e intenciones presentadas.

#### San Juan Macías
1. Caridad → Abrir el corazón a quien necesita ayuda → Personas en pobreza o necesidad.
2. Oración → Unir oración y servicio → Servidores que necesitan renovar su vida interior.
3. Humildad → Servir desde lo pequeño → Trabajadores humildes y quienes sienten que su esfuerzo no se valora.
4. Acogida → Abrir la puerta al que llega → Emigrantes, personas solas y excluidas.
5. Pobreza evangélica → Compartir con generosidad → Familias con dificultades económicas y quienes carecen de lo necesario.
6. Emigrantes → Acompañar a quien está lejos de su tierra → Migrantes/emigrantes que buscan trabajo o viven separados de sus familias.
7. Trabajo → Santificar las responsabilidades cotidianas → Personas que buscan empleo, trabajadores y quienes viven precariedad laboral.
8. Intercesión → Orar por los demás → Familiares y amigos difuntos y quienes no tienen quien rece por ellos.
9. Perseverancia → Permanecer fiel en el servicio → Intenciones presentadas y perseverancia en la fe.

#### Santa Teresa de Jesús de los Andes
1. Amistad con Cristo → Hacer de Jesús el centro → Quienes desean comenzar o renovar su relación con Cristo.
2. Oración → Aprender a permanecer con Dios → Quienes desean perseverar en la oración.
3. Alegría → Vivir la fe con alegría → Jóvenes con tristeza, soledad o incertidumbre.
4. Pureza de corazón → Aprender a amar con libertad → Jóvenes y quienes buscan relaciones sanas y respetuosas.
5. Servicio → Ser el último y servidor → Quienes sirven en Iglesia, familia y sociedad.
6. Vocación → Escuchar la llamada de Dios → Vocaciones sacerdotales/religiosas y quienes disciernen su camino.
7. Confianza → Entregar a Dios las preocupaciones → Enfermos, personas que sufren y familias en dificultades.
8. Iglesia → Orar por quienes anuncian el Evangelio → Sacerdotes, religiosos, misioneros, catequistas y agentes pastorales.
9. Santidad cotidiana → Responder a Dios con toda la vida → Intenciones presentadas durante la novena.

#### San Alberto Hurtado
1. Amor a Cristo → Encontrar en Jesús el centro de la vida → Quienes desean renovar su relación con Cristo.
2. Caridad → Reconocer a Cristo en quien sufre → Personas en pobreza, abandono o soledad.
3. Servicio → La fe que se convierte en acción → Quienes sirven en instituciones, parroquias, familias y comunidades.
4. Dignidad humana → Mirar al otro como hijo de Dios → Personas discriminadas, excluidas o abandonadas.
5. Justicia social → Servir también significa transformar → Trabajadores, empleadores, organizaciones sociales y quienes buscan condiciones laborales dignas.
6. Juventud → Acompañar y formar → Niños, adolescentes y jóvenes sin apoyo familiar o educativo.
7. Vocación → Entregar la vida al servicio → Vocaciones sacerdotales/religiosas y quienes buscan su camino.
8. Confianza → Permanecer en Dios en la dificultad → Enfermos, cuidadores y familias en sufrimiento.
9. Santidad en el servicio → Vivir una fe que transforma la vida → Intenciones presentadas durante la novena.

### Hallazgos y cautelas del bloque 4

1. Ninguno de estos ocho JSON contiene `days[].bible` con referencia y texto completo. No se debe concluir que no haya contenido visible en la sección dinámica: falta evaluar las asignaciones automáticas por jornada.
2. Los temas e intenciones mantienen una línea reconocible con la figura de cada santo, pero esa coherencia temática no demuestra que la cita pontificia que se muestra actualmente sea adecuada.
3. San José Sánchez del Río: la biografía incluida como fuente vaticana debe comprobarse porque el enlace apunta a una página con título de otro mártir mexicano; no usarlo como respaldo biográfico directo sin resolver la discrepancia.
4. San Óscar Romero: el registro CSV indica corrección parcial anterior y fuentes oficiales. El presente cotejo confirma el estado actual de los nueve temas, títulos e intenciones, pero no valida citas literales ni sustituye la auditoría integral de la novena.
5. San Juan Macías: la intervención «oración y almas del purgatorio» está en el banco de temas; verificar que el contenido concreto del día 8 y la fuente histórica respalden cualquier formulación doctrinal sobre difuntos.
6. Santa Mariana de Jesús: distinguir a Mariana de Jesús Paredes y Flores (Quito) de otras santas llamadas Mariana; verificar identidad en toda cita o biografía.
7. Santo Toribio de Mogrovejo: la carta de 2026 citada en el JSON es una fuente pontificia candidata reciente; extraer pasajes solo después de comprobar el texto y su contexto.
8. No se asignan B/C/D/E definitivas sin inspeccionar el resultado dinámico concreto y verificar fuente, autoría, contexto, edición, traducción y derechos.

**Progreso acumulado:** 40 de 119 novenas con cotejo estructural (360/1.071 jornadas). Restan 79 novenas (711 jornadas). Este número refleja inspección de datos y no dictámenes editoriales definitivos.


### Bloque 5 — ocho novenas (72 jornadas): cotejo estructural

**Archivos inspeccionados en `main`:** `san-jose-gabriel-del-rosario-brochero.json`, `santa-carmen-rendiles-martinez.json`, `san-juan-pablo-ii.json`, `san-maximiliano-maria-kolbe.json`, `santa-monica.json`, `santa-bernardita-soubirous.json`, `santa-clara-de-asis.json` y `san-charbel-makhlouf.json`.

**Resultado común:** los ocho archivos contienen nueve jornadas con tema, título, intención y pregunta de reflexión. Ninguno incorpora un objeto `days[].bible` diario con referencia y texto. La pregunta `reflection` no es una lectura bíblica ni reemplaza el contenido que el servicio dinámico muestra en «Para meditar». Por tanto, las 72 jornadas permanecen **Pendiente de auditoría**; no se asigna B/C/D/E sin inspeccionar el contenido efectivamente renderizado y su fuente.

#### San José Gabriel del Rosario Brochero
Fuentes registradas: librito de canonización (Santa Sede, 2016), carta de Francisco por la beatificación (2013), meditación del Jubileo de los sacerdotes (2016), homilía de canonización (2016) y ficha del Gobierno de Argentina. Son fuentes institucionales pertinentes para biografía, caridad pastoral y servicio; no se cargan fragmentos diarios de obras propias. No atribuirle frases sin fuente primaria y localización precisa.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Caridad pastoral | Salir al encuentro del prójimo | Por quienes se sienten solos, olvidados o alejados de la Iglesia. | Pendiente de auditoría |
| 2 | Oración | Buscar a Dios antes de servir | Por quienes desean volver a una vida de oración y por quienes buscan a Dios. | Pendiente de auditoría |
| 3 | Evangelización | Llevar el Evangelio con un lenguaje cercano | Por misioneros, catequistas, evangelizadores y familias que transmiten la fe. | Pendiente de auditoría |
| 4 | Misericordia | Acercarse a quien sufre | Por los enfermos, cuidadores y familias que atraviesan situaciones de sufrimiento. | Pendiente de auditoría |
| 5 | Servicio | Trabajar por el bien de la comunidad | Por las comunidades con necesidades materiales, educativas o de infraestructura. | Pendiente de auditoría |
| 6 | Cercanía | Conocer a las personas por su nombre y su historia | Por las familias, vecinos y comunidades que necesitan acompañamiento. | Pendiente de auditoría |
| 7 | Fortaleza | Perseverar en medio de la enfermedad | Por quienes viven enfermedades prolongadas, discapacidad o situaciones que limitan su vida cotidiana. | Pendiente de auditoría |
| 8 | Humildad | Aceptar que la obra también pertenece a Dios | Por quienes trabajan mucho y se sienten frustrados porque no ven terminada su obra. | Pendiente de auditoría |
| 9 | Perseverancia | Seguir caminando con Cristo | Por todas las intenciones presentadas durante esta novena y por quienes necesitan renovar su esperanza. | Pendiente de auditoría |

#### Santa Carmen Rendiles Martínez
Fuentes registradas: tres referencias de la Santa Sede vinculadas a su canonización y decretos, más una nota de Vatican News. Las referencias están consignadas como texto bibliográfico, sin URL directa en el JSON; la trazabilidad requiere localizar y enlazar cada documento. El archivo no contiene citas diarias de escritos de la santa. No se debe confundir el registro biográfico con una fuente textual para las jornadas.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Vocación | Responder a Dios con perseverancia | Por quienes están discerniendo su vocación y por quienes necesitan fortaleza para perseverar. | Pendiente de auditoría |
| 2 | Eucaristía | Vivir centrados en Cristo | Por quienes participan en la celebración eucarística y por quienes desean acercarse nuevamente a Cristo. | Pendiente de auditoría |
| 3 | Servicio a los sacerdotes | Servir a quienes sirven a la Iglesia | Por el Papa, los obispos, sacerdotes, diáconos y seminaristas. | Pendiente de auditoría |
| 4 | Fortaleza | Vivir las limitaciones con fe | Por las personas con discapacidad, enfermedad o limitaciones físicas y por quienes las acompañan. | Pendiente de auditoría |
| 5 | Alegría cristiana | Llevar la cruz con esperanza | Por quienes viven situaciones de dolor, duelo, enfermedad o incertidumbre. | Pendiente de auditoría |
| 6 | Educación y catequesis | Transmitir la fe con servicio | Por catequistas, docentes, padres de familia y todos quienes acompañan la formación cristiana. | Pendiente de auditoría |
| 7 | Caridad | Servir a quienes más lo necesitan | Por personas pobres, solas, enfermas o necesitadas de acompañamiento. | Pendiente de auditoría |
| 8 | Vida comunitaria | Construir una comunidad que sirve | Por las comunidades religiosas, parroquias, familias y grupos que buscan vivir unidos en el servicio. | Pendiente de auditoría |
| 9 | Santidad | Perseverar hasta el encuentro con Dios | Por todas las intenciones presentadas durante esta novena y por la perseverancia de todos los cristianos en la fe. | Pendiente de auditoría |

#### San Juan Pablo II
El banco `data/escritos.json` contiene un fragmento de `Redemptor hominis`, n.º 10, para el día 1. El fragmento y la versión española deben cotejarse con la fuente oficial y con los derechos aplicables antes de aprobar reproducción. También se identifican `Dives in misericordia` y `Fides et ratio`, pero no hay fragmentos diarios cargados de esas obras. Las fuentes del JSON incluyen biografía, homilía inaugural, documentación sobre `Totus Tuus` y calendario litúrgico.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Abrir el corazón a Cristo | No tener miedo de acercarse a Jesús | Por quienes viven con miedo, incertidumbre o desánimo. | Pendiente de auditoría |
| 2 | La vocación | Responder a la llamada de Dios | Por jóvenes que buscan su vocación y por quienes los acompañan en el discernimiento. | Pendiente de auditoría |
| 3 | María | Totus Tuus: caminar con la Madre de Jesús | Por quienes desean crecer en la vida de oración y en el amor a María. | Pendiente de auditoría |
| 4 | Los jóvenes | Acompañar a quienes buscan su camino | Por adolescentes y jóvenes, especialmente quienes se sienten solos, confundidos o sin rumbo. | Pendiente de auditoría |
| 5 | La familia | Cuidar la dignidad y el amor | Por matrimonios, familias, padres, hijos y personas que atraviesan conflictos familiares. | Pendiente de auditoría |
| 6 | Misericordia | Recibir y ofrecer el perdón | Por quienes necesitan perdón, reconciliación o una nueva oportunidad. | Pendiente de auditoría |
| 7 | La prueba | Perseverar en medio del sufrimiento | Por enfermos, personas mayores, cuidadores y quienes viven procesos prolongados de sufrimiento. | Pendiente de auditoría |
| 8 | Evangelización | Anunciar a Cristo con la vida | Por la Iglesia, los misioneros, catequistas y todos los cristianos llamados a anunciar el Evangelio. | Pendiente de auditoría |
| 9 | Esperanza | Confiar la vida a Cristo | Por todas las intenciones presentadas durante esta novena y por la intención particular de cada persona que la reza. | Pendiente de auditoría |

#### San Maximiliano María Kolbe
El banco identifica una colección de escritos (cartas, artículos y textos formativos), pero no aporta fragmentos diarios, volumen, edición ni página. Estado de la obra: revisión requerida. Las fuentes del JSON son documentos oficiales sobre beatificación/canonización y discursos pontificios; pueden orientar el contexto, pero no equivalen a escritos propios del santo.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | La llamada | Responder a Dios con generosidad | Por quienes buscan discernir su vocación. | Pendiente de auditoría |
| 2 | La Inmaculada | Caminar con María hacia Cristo | Por quienes desean crecer en la vida cristiana y en el amor a María. | Pendiente de auditoría |
| 3 | Evangelización | Usar los dones para anunciar el Evangelio | Por evangelizadores, comunicadores, catequistas y quienes anuncian la fe. | Pendiente de auditoría |
| 4 | La misión | Salir al encuentro de otros pueblos | Por misioneros y por los pueblos que reciben el anuncio del Evangelio. | Pendiente de auditoría |
| 5 | La prueba | Permanecer fiel cuando llegan las dificultades | Por quienes sufren persecución, violencia, guerra o injusticia. | Pendiente de auditoría |
| 6 | La caridad | Dar la vida por el hermano | Por las familias y por quienes viven situaciones de violencia o injusticia. | Pendiente de auditoría |
| 7 | El perdón | Responder al mal sin reproducirlo | Por quienes tienen heridas profundas y necesitan un camino de reconciliación. | Pendiente de auditoría |
| 8 | La esperanza | Orar cuando todo parece perdido | Por quienes atraviesan situaciones que parecen no tener salida. | Pendiente de auditoría |
| 9 | El legado | Amar hasta el final | Por todas las intenciones presentadas durante esta novena y por la intención particular de cada persona que la reza. | Pendiente de auditoría |

#### Santa Mónica
Las fuentes registradas son dos Ángelus de Benedicto XVI y una referencia de lecturas de la USCCB. No se identifica un corpus de escritos propios ni fragmentos diarios en el banco. La fuente litúrgica puede servir para contexto de la memoria, pero debe verificarse su correspondencia con cada intención antes de seleccionarla.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | La fe recibida | Cuidar la semilla de la fe | Por las familias que desean crecer juntas en la fe. | Pendiente de auditoría |
| 2 | La oración | Perseverar sin perder la esperanza | Por quienes llevan mucho tiempo orando por un ser querido. | Pendiente de auditoría |
| 3 | La familia | Amar también cuando hay dificultades | Por familias que atraviesan conflictos o etapas de distancia. | Pendiente de auditoría |
| 4 | El acompañamiento | Acompañar sin abandonar | Por padres, madres y familiares que acompañan a seres queridos en momentos de dificultad. | Pendiente de auditoría |
| 5 | La conversión | Esperar un nuevo comienzo | Por quienes se han alejado de la fe y por quienes esperan su regreso. | Pendiente de auditoría |
| 6 | La maternidad espiritual | Educar con el ejemplo | Por madres, padres, educadores y acompañantes que buscan transmitir la fe. | Pendiente de auditoría |
| 7 | El sufrimiento | Presentar el dolor ante Dios | Por quienes sufren por un familiar enfermo, distante o en dificultad. | Pendiente de auditoría |
| 8 | La confianza | Dejar los resultados en manos de Dios | Por quienes viven una espera larga y necesitan aprender a confiar. | Pendiente de auditoría |
| 9 | El encuentro con Dios | Vivir con esperanza hasta el final | Por todas las intenciones presentadas durante la novena y por quienes necesitan renovar su esperanza. | Pendiente de auditoría |

#### Santa Bernardita Soubirous
Las fuentes registradas incluyen el Santuario de Lourdes (biografía y decreto de reconocimiento de las apariciones) y una homilía de Benedicto XVI y un discurso de Juan Pablo II sobre los enfermos. No se identifica en el banco un fragmento diario de escritos de Bernardita. Las fuentes institucionales sirven para contexto biográfico y pastoral; cada cita deberá localizarse y cotejarse.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | La sencillez | Acoger a Dios con un corazón sencillo | Por quienes viven en pobreza, exclusión o situaciones que los hacen sentirse olvidados. | Pendiente de auditoría |
| 2 | La oración | Permanecer en la presencia de Dios | Por quienes desean recuperar una vida de oración y por quienes atraviesan una sequedad espiritual. | Pendiente de auditoría |
| 3 | María | Caminar con María hacia Cristo | Por quienes buscan acercarse a Cristo mediante una auténtica devoción mariana. | Pendiente de auditoría |
| 4 | Conversión | Responder a la llamada al cambio | Por quienes desean reconciliarse con Dios y comenzar de nuevo. | Pendiente de auditoría |
| 5 | Penitencia | Aprender a ofrecer y reparar | Por la conversión de los pecadores y por quienes necesitan reconciliación. | Pendiente de auditoría |
| 6 | El sufrimiento | Vivir la prueba con esperanza | Por los enfermos, los cuidadores y todas las personas que viven un sufrimiento prolongado. | Pendiente de auditoría |
| 7 | La vocación | Responder a Dios después de una experiencia fuerte | Por las personas que disciernen una vocación y por quienes ya viven una vocación de servicio. | Pendiente de auditoría |
| 8 | El testimonio | Decir la verdad con humildad | Por quienes anuncian su fe y por quienes necesitan encontrar testigos creíbles del Evangelio. | Pendiente de auditoría |
| 9 | Fidelidad | Permanecer con Dios hasta el final | Por todas las intenciones presentadas durante la novena y por la perseverancia en la vida cristiana. | Pendiente de auditoría |

#### Santa Clara de Asís
El banco registra la Regla, el Testamento y las cartas a Inés de Praga. Hay dos fragmentos diarios (día 1 y día 2) procedentes del Directorio Franciscano, con traducción castellana identificada. Ambos quedan pendientes de verificar edición/traducción y derechos; además, debe comprobarse si corresponden a la intención concreta de cada jornada. Las obras originales pueden ser antiguas, pero eso no resuelve automáticamente los derechos de la traducción.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | La llamada | Escuchar la vocación de Dios | Por quienes buscan discernir su vocación y por quienes necesitan valentía para responder a Dios. | Pendiente de auditoría |
| 2 | Desprendimiento | Elegir lo esencial | Por quienes viven dificultades materiales y por quienes necesitan libertad interior frente a las posesiones. | Pendiente de auditoría |
| 3 | Pobreza evangélica | Confiar en la Providencia | Por quienes viven incertidumbre económica y por quienes necesitan confiar en Dios sin abandonar sus responsabilidades. | Pendiente de auditoría |
| 4 | Contemplación | Mirar a Cristo | Por quienes necesitan recuperar espacios de silencio y oración. | Pendiente de auditoría |
| 5 | María | Aprender de la disponibilidad de María | Por quienes desean aprender de María a vivir con fe y disponibilidad. | Pendiente de auditoría |
| 6 | Fraternidad | Construir una comunidad de caridad | Por las familias, comunidades religiosas y grupos cristianos que necesitan crecer en unidad. | Pendiente de auditoría |
| 7 | Fortaleza | Permanecer firmes en la prueba | Por los enfermos y por quienes atraviesan pruebas prolongadas. | Pendiente de auditoría |
| 8 | Fidelidad | Defender con serenidad lo esencial | Por quienes tienen responsabilidades dentro de la Iglesia y por quienes deben perseverar en una misión difícil. | Pendiente de auditoría |
| 9 | Entrega | Vivir para Cristo hasta el final | Por todas las intenciones presentadas durante la novena y por la perseverancia de cada cristiano en su vocación. | Pendiente de auditoría |

#### San Chárbel Makhlouf
Las fuentes registradas son documentos pontificios sobre beatificación, canonización y la Iglesia maronita. No hay fragmentos diarios propios en el banco. Por su identidad monástica maronita, las fuentes deben respetar su tradición eclesial y no reducir su espiritualidad a citas genéricas de silencio o contemplación.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | La llamada | Responder a Dios con generosidad | Por quienes buscan discernir su vocación y por quienes necesitan valentía para responder. | Pendiente de auditoría |
| 2 | Silencio | Encontrar a Dios en el silencio | Por quienes viven con ansiedad, dispersión o dificultad para encontrar espacios de calma. | Pendiente de auditoría |
| 3 | Eucaristía | Poner a Cristo en el centro | Por quienes desean crecer en su amor a la Eucaristía y por las comunidades que celebran la fe. | Pendiente de auditoría |
| 4 | Trabajo | Santificar lo cotidiano | Por trabajadores, estudiantes, cuidadores y quienes sostienen diariamente a sus familias. | Pendiente de auditoría |
| 5 | Pobreza | Vivir con libertad interior | Por quienes sufren pobreza y por quienes necesitan aprender a compartir sus bienes. | Pendiente de auditoría |
| 6 | Sufrimiento | Atravesar la prueba con esperanza | Por los enfermos, sus familias, cuidadores y profesionales de la salud. | Pendiente de auditoría |
| 7 | Obediencia | Servir sin buscar protagonismo | Por quienes tienen responsabilidades de servicio y por quienes deben aprender a trabajar en comunidad. | Pendiente de auditoría |
| 8 | Paz | Orar por quienes sufren | Por el Líbano, Oriente Medio y todos los pueblos que necesitan paz y reconciliación. | Pendiente de auditoría |
| 9 | Entrega | Buscar a Dios hasta el final | Por todas las intenciones presentadas durante la novena y por la perseverancia en la vida cristiana. | Pendiente de auditoría |

**Balance del bloque:** 8/119 novenas adicionales y 72/1.071 jornadas adicionales con tema, título e intención inspeccionados. No se aprueba ninguna lectura ni se modifica contenido de la aplicación. Los datos de las jornadas son estructurales; falta inspeccionar la selección dinámica que efectivamente presenta «Para meditar».


### Bloque 6 — ocho novenas (72 jornadas): cotejo estructural

**Archivos inspeccionados en `main`:** `santa-marta-de-betania.json`, `santa-teresa-de-calcuta.json`, `san-francisco-javier.json`, `san-luis-gonzaga.json`, `santa-lucia-de-siracusa.json`, `santa-cecilia.json`, `santa-barbara.json` y `san-roque.json`.

**Resultado común:** las ocho fichas contienen nueve jornadas con tema, título, intención y pregunta de reflexión. Ninguna incorpora `days[].bible` con referencia y texto diario completo. Las preguntas de reflexión no sustituyen la lectura que el servicio dinámico puede presentar. Las 72 jornadas quedan **Pendiente de auditoría**; no se asigna B/C/D/E sin inspeccionar el texto realmente renderizado y su fuente.

#### Santa Marta de Betania
El archivo cita el decreto de la Santa Sede de 2021 que incorporó la memoria conjunta de Marta, María y Lázaro al Calendario Romano General, y una ficha de la USCCB. No hay fragmentos de escritos propios en el banco. Los pasajes evangélicos de Betania son candidatos primarios para cotejar hospitalidad, servicio, escucha, fe y resurrección; no se debe convertir la tradición sobre Marta en una cita personal no documentada.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Hospitalidad | Abrir las puertas a Jesús | Por las familias y hogares que necesitan recuperar la alegría de recibir y acompañar. | Pendiente de auditoría |
| 2 | Servicio | Servir con amor | Por quienes cuidan niños, enfermos, ancianos y hogares. | Pendiente de auditoría |
| 3 | Escucha | No perder lo esencial | Por quienes viven con exceso de preocupaciones y necesitan recuperar espacios de oración. | Pendiente de auditoría |
| 4 | Fe | Creer en medio de la prueba | Por quienes atraviesan enfermedad, duelo o situaciones que parecen sin salida. | Pendiente de auditoría |
| 5 | Familia | Cuidar los vínculos | Por hermanos, padres, hijos, matrimonios y familiares que necesitan reconciliación. | Pendiente de auditoría |
| 6 | Confianza | Presentar a Dios nuestras preocupaciones | Por quienes viven ansiedad, cansancio o responsabilidades que parecen superar sus fuerzas. | Pendiente de auditoría |
| 7 | Servicio y oración | Unir contemplación y acción | Por quienes sirven en parroquias, comunidades, familias y obras de caridad. | Pendiente de auditoría |
| 8 | Esperanza | Creer que Cristo es la vida | Por quienes viven un duelo y por quienes necesitan esperanza ante una situación difícil. | Pendiente de auditoría |
| 9 | Amistad con Jesús | Vivir como amigo de Cristo | Por todas las intenciones presentadas durante esta novena. | Pendiente de auditoría |

#### Santa Teresa de Calcuta
Las tres fuentes del JSON son documentos oficiales de la Santa Sede sobre canonización y biografía. El banco de escritos no contiene un perfil ni fragmentos diarios de la santa. Antes de incorporar frases populares atribuidas a Madre Teresa, será necesario cotejarlas con una fuente primaria y edición identificable; las recopilaciones de citas no bastan.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Llamada | Escuchar la vocación | Por quienes buscan discernir su vocación y por quienes necesitan claridad para tomar decisiones importantes. | Pendiente de auditoría |
| 2 | Misericordia | Reconocer a Cristo en quien sufre | Por quienes viven pobreza, abandono o exclusión. | Pendiente de auditoría |
| 3 | Servicio | Hacer el bien con sencillez | Por voluntarios, cuidadores, servidores parroquiales y todas las personas que ayudan silenciosamente. | Pendiente de auditoría |
| 4 | Oración | Servir desde la oración | Por quienes sirven a los demás y necesitan renovar sus fuerzas espirituales. | Pendiente de auditoría |
| 5 | Dignidad | Mirar a cada persona con respeto | Por personas enfermas, ancianas, discapacitadas, migrantes o que viven exclusión. | Pendiente de auditoría |
| 6 | Perseverancia | Continuar cuando cuesta | Por quienes están cansados de cuidar, servir o luchar por una situación difícil. | Pendiente de auditoría |
| 7 | Amor concreto | Convertir el amor en obras | Por quienes necesitan una ayuda concreta y no solo buenas palabras. | Pendiente de auditoría |
| 8 | Alegría | Ser presencia de esperanza | Por quienes viven soledad, tristeza o falta de esperanza. | Pendiente de auditoría |
| 9 | Entrega | Amar y servir hasta el final | Por todas las intenciones presentadas durante esta novena y por quienes necesitan experimentar misericordia. | Pendiente de auditoría |

#### San Francisco Javier
El banco contiene un fragmento de la carta n.º 59, a sus compañeros en Roma, Cochín, 20 de enero de 1548, §3. La referencia remite a una transcripción académica con DOI; se debe cotejar el texto, traducción y derechos de la edición. La cita está registrada para día 1, pero no debe asignarse automáticamente a esa jornada ni reutilizarse en los demás días sin evaluar correspondencia. El JSON incluye además audiencia general de Francisco (2023), carta de Benedicto XVI (2006) y perfil de la Compañía de Jesús.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Llamada | Descubrir una vocación de servicio | Por quienes están discerniendo su vocación y necesitan claridad para dar un paso. | Pendiente de auditoría |
| 2 | Oración | La misión nace de la unión con Dios | Por quienes sirven a otros y necesitan recuperar o profundizar su vida espiritual. | Pendiente de auditoría |
| 3 | Misión | Salir al encuentro | Por quienes se sienten solos, excluidos o alejados de la comunidad cristiana. | Pendiente de auditoría |
| 4 | Servicio | Atender a los más vulnerables | Por niños, enfermos, personas pobres y todos quienes necesitan cuidado. | Pendiente de auditoría |
| 5 | Encuentro | Anunciar respetando a las personas | Por misioneros y comunidades que viven encuentros entre diferentes culturas. | Pendiente de auditoría |
| 6 | Perseverancia | No detenerse ante las dificultades | Por quienes atraviesan obstáculos en su vocación, trabajo, estudios o servicio. | Pendiente de auditoría |
| 7 | Riesgo | Salir de la zona de comodidad | Por quienes necesitan valentía para responder a una responsabilidad o llamada concreta. | Pendiente de auditoría |
| 8 | Universalidad | Un Evangelio para todos | Por la unidad de la humanidad, por los pueblos de Asia y por quienes trabajan en contextos interculturales. | Pendiente de auditoría |
| 9 | Entrega | Servir hasta el final | Por todas las intenciones presentadas durante la novena y por las misiones de la Iglesia en todo el mundo. | Pendiente de auditoría |

#### San Luis Gonzaga
La única fuente registrada es el perfil de la Compañía de Jesús. No hay fragmentos diarios en el banco de escritos. Para las jornadas sobre juventud, discernimiento, oración, pureza, estudio y servicio se requieren fuentes históricas fiables y pasajes bíblicos pertinentes. Evitar presentar como hechos históricos detalles hagiográficos tardíos sin distinguir su grado de certeza.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Juventud | Vivir con propósito | Por todos los jóvenes que buscan sentido y dirección para su vida. | Pendiente de auditoría |
| 2 | Discernimiento | Elegir con libertad | Por jóvenes y familias que enfrentan decisiones sobre estudios, trabajo, relaciones o vocación. | Pendiente de auditoría |
| 3 | Oración | Cuidar la vida interior | Por quienes quieren comenzar o recuperar una vida de oración. | Pendiente de auditoría |
| 4 | Pureza | Cuidar el corazón | Por jóvenes que enfrentan presiones, adicciones digitales o dificultades para vivir relaciones sanas. | Pendiente de auditoría |
| 5 | Estudio | Estudiar con responsabilidad | Por estudiantes, profesores y jóvenes que necesitan perseverancia en sus procesos educativos. | Pendiente de auditoría |
| 6 | Caridad | Servir al que sufre | Por enfermos, cuidadores, profesionales de la salud y personas que sirven en situaciones de emergencia. | Pendiente de auditoría |
| 7 | Renuncia | Vivir con libertad frente a los bienes | Por quienes viven preocupados por el éxito, el dinero o la aprobación de los demás. | Pendiente de auditoría |
| 8 | Perseverancia | Mantenerse fiel en la dificultad | Por quienes atraviesan enfermedades, tratamientos prolongados o situaciones de cansancio. | Pendiente de auditoría |
| 9 | Entrega | Poner la vida al servicio | Por todos los jóvenes y por quienes los acompañan en su crecimiento humano y espiritual. | Pendiente de auditoría |

#### Santa Lucía de Siracusa
El JSON incorpora una carta pontificia de 2024, una referencia de la USCCB y un artículo de L'Osservatore Romano sobre tradición y culto. Debe distinguirse la documentación antigua del culto de los relatos hagiográficos posteriores: no se debe afirmar como dato histórico seguro aquello que las fuentes no acrediten. La intención específica sobre discapacidad visual requiere una fuente pastoral pertinente, no solo la asociación devocional de Lucía con la vista.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Luz | Caminar en la luz | Por quienes viven situaciones de confusión, miedo o incertidumbre. | Pendiente de auditoría |
| 2 | Fidelidad | Permanecer firmes | Por quienes viven su fe en ambientes donde no siempre es comprendida. | Pendiente de auditoría |
| 3 | Valentía | No dejarse vencer por el miedo | Por quienes enfrentan persecución, discriminación o presión por causa de su fe. | Pendiente de auditoría |
| 4 | Vista | Aprender a mirar | Por personas con discapacidad visual, enfermedades de los ojos y quienes las acompañan. | Pendiente de auditoría |
| 5 | Pureza | Cuidar la dignidad | Por jóvenes que necesitan orientación para construir relaciones sanas y responsables. | Pendiente de auditoría |
| 6 | Compasión | Mirar al que sufre | Por pobres, migrantes, refugiados, enfermos y personas que viven injusticia o abandono. | Pendiente de auditoría |
| 7 | Esperanza | Ser una pequeña luz | Por quienes atraviesan oscuridad emocional, enfermedad, pobreza o soledad. | Pendiente de auditoría |
| 8 | Testimonio | Vivir la fe con claridad | Por la Iglesia y por quienes tienen responsabilidades de testimonio cristiano. | Pendiente de auditoría |
| 9 | Entrega | Elegir la luz | Por todas las intenciones presentadas durante esta novena, especialmente por los enfermos y quienes necesitan esperanza. | Pendiente de auditoría |

#### Santa Cecilia
Las fuentes registradas son una página de memoria litúrgica de la Santa Sede, una referencia de la USCCB y un documento del ámbito de la cultura de la Santa Sede sobre música. La relación tradicional de Cecilia con la música no permite afirmar sin matices que fuera música o que cantara en los términos de la iconografía popular; se debe explicar el origen tradicional del patronazgo. No hay fragmentos diarios propios en el banco.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Don | Reconocer los dones recibidos | Por artistas, músicos, estudiantes y personas que están descubriendo sus capacidades. | Pendiente de auditoría |
| 2 | Alabanza | Convertir la música en oración | Por los ministerios de música, coros y músicos que sirven en la Iglesia. | Pendiente de auditoría |
| 3 | Fidelidad | Ser coherentes con la fe | Por quienes intentan vivir su fe en ambientes donde encuentran presión o incomprensión. | Pendiente de auditoría |
| 4 | Valentía | Dar testimonio sin miedo | Por cristianos perseguidos, discriminados o presionados por causa de su fe. | Pendiente de auditoría |
| 5 | Pureza | Cuidar el corazón | Por jóvenes y adultos que buscan construir relaciones sanas y responsables. | Pendiente de auditoría |
| 6 | Arte | Poner la belleza al servicio del bien | Por artistas y creadores que buscan utilizar sus talentos para transmitir esperanza y belleza. | Pendiente de auditoría |
| 7 | Comunidad | Cantar juntos | Por nuestras parroquias, coros, comunidades y grupos de servicio. | Pendiente de auditoría |
| 8 | Esperanza | Cantar incluso en la dificultad | Por quienes atraviesan enfermedad, duelo, soledad o dificultades económicas. | Pendiente de auditoría |
| 9 | Entrega | Hacer de la vida un canto | Por todas las intenciones presentadas durante esta novena y por quienes sirven a la Iglesia mediante la música y el arte. | Pendiente de auditoría |

#### Santa Bárbara
Las referencias registradas son la Catholic Encyclopedia y la Biblioteca Apostólica Vaticana. La primera es una fuente secundaria y la segunda debe revisarse para confirmar qué documento concreto respalda cada afirmación. La historicidad de los relatos sobre Bárbara es incierta; evitar presentar detalles legendarios como hechos comprobados o usar la leyenda como fuente de citas. Las intenciones sobre seguridad laboral y protección deben apoyarse en fuentes bíblicas/pastorales sin prometer protección física automática.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Fe | Construir sobre la roca | Por quienes atraviesan dudas, crisis o momentos de incertidumbre. | Pendiente de auditoría |
| 2 | Valentía | Permanecer firmes | Por quienes deben defender sus convicciones con respeto en ambientes difíciles. | Pendiente de auditoría |
| 3 | Prudencia | Confiar sin actuar imprudentemente | Por trabajadores y familias que necesitan protección y seguridad. | Pendiente de auditoría |
| 4 | Trabajo | Servir con responsabilidad | Por trabajadores de minería, construcción, industria, emergencias y otras profesiones de riesgo. | Pendiente de auditoría |
| 5 | Fortaleza | Atravesar la prueba | Por personas que atraviesan enfermedad, desempleo, dificultades económicas o situaciones familiares difíciles. | Pendiente de auditoría |
| 6 | Protección | Cuidar la vida | Por familias, comunidades y trabajadores que viven situaciones de riesgo. | Pendiente de auditoría |
| 7 | Familia | Buscar la paz en los conflictos | Por familias divididas y por quienes necesitan protección frente a la violencia. | Pendiente de auditoría |
| 8 | Esperanza | No vivir dominados por el miedo | Por quienes viven ansiedad ante accidentes, enfermedades, violencia o incertidumbre. | Pendiente de auditoría |
| 9 | Entrega | Vivir con fe y responsabilidad | Por todas las intenciones presentadas durante esta novena y por quienes trabajan o viven en situaciones de riesgo. | Pendiente de auditoría |

#### San Roque
Las fuentes registradas son el santuario de Montpellier, Nominis de la Conferencia Episcopal Francesa y un calendario litúrgico de la Conferencia Episcopal Española. Debe distinguirse la documentación histórica de la tradición hagiográfica; el vínculo con la peste y el cuidado de enfermos requiere fuentes específicas y no debe convertirse en promesa de curación. No hay fragmentos diarios propios en el banco.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Caridad | Acercarse al que sufre | Por todos los enfermos y por quienes se sienten solos. | Pendiente de auditoría |
| 2 | Servicio | Servir con generosidad | Por cuidadores, voluntarios y trabajadores de la salud. | Pendiente de auditoría |
| 3 | Compasión | No tener miedo del que sufre | Por quienes sufren rechazo o aislamiento debido a una enfermedad. | Pendiente de auditoría |
| 4 | Peregrinación | Caminar con propósito | Por peregrinos, viajeros y personas que viven lejos de sus familias. | Pendiente de auditoría |
| 5 | Enfermedad | Acompañar en la fragilidad | Por enfermos crónicos, personas dependientes y sus cuidadores. | Pendiente de auditoría |
| 6 | Esperanza | Confiar en medio de la prueba | Por quienes atraviesan enfermedades graves o situaciones de gran incertidumbre. | Pendiente de auditoría |
| 7 | Comunidad | Cuidarnos unos a otros | Por las comunidades que enfrentan enfermedades, emergencias o situaciones de vulnerabilidad. | Pendiente de auditoría |
| 8 | Humildad | Servir sin buscar reconocimiento | Por quienes sirven silenciosamente a los enfermos y necesitados. | Pendiente de auditoría |
| 9 | Entrega | Una vida puesta al servicio | Por todas las intenciones presentadas durante la novena y por quienes sufren a causa de la enfermedad. | Pendiente de auditoría |

**Balance del bloque:** 8/119 novenas adicionales y 72/1.071 jornadas adicionales con tema, título e intención inspeccionados. No se aprueba ninguna lectura ni se modifica contenido de la aplicación. Los datos son estructurales; falta inspeccionar la selección dinámica que efectivamente presenta «Para meditar».


### Bloque 7 — ocho novenas (72 jornadas): cotejo estructural

**Archivos inspeccionados en `main`:** `san-pancracio.json`, `san-patricio.json`, `san-pedro-apostol.json`, `san-pablo-apostol.json`, `santiago-apostol.json`, `santo-domingo-savio.json`, `san-alfonso-maria-de-ligorio.json`, `san-jeronimo.json`.

**Resultado común:** las ocho fichas contienen nueve jornadas con tema, título e intención. Ninguna incluye `days[].bible` con referencia y texto diario completo. Las preguntas de reflexión son preguntas orientadoras, no lecturas. Se mantienen las 72 jornadas como **Pendiente de auditoría**; no se asigna B/C/D/E sin revisar la selección dinámica que el usuario ve en «Para meditar» y comprobar la fuente concreta.

#### San Pancracio

Las fuentes registradas son institucionales (Santa Sede/Pontificia Academia Cultorum Martyrum, Diócesis de Roma y Nominis). Sirven para documentar culto, memoria y tradición, pero no aportan por sí solas escritos personales del mártir. No existe entrada propia en el banco de escritos. La novena tiene una intención marcada de trabajo y necesidades económicas; evitar convertir la devoción en promesa de conseguir empleo, dinero o resultados materiales. Conviene distinguir la intercesión de la superstición, como ya hace el título del día 5.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Fe | Creer con firmeza | Por los jóvenes que desean conocer y vivir su fe con mayor profundidad. | Pendiente de auditoría |
| 2 | Valentía | No esconder las convicciones | Por quienes sufren presión o rechazo por vivir sus convicciones cristianas. | Pendiente de auditoría |
| 3 | Juventud | Dar sentido al futuro | Por estudiantes, jóvenes trabajadores y quienes buscan una vocación. | Pendiente de auditoría |
| 4 | Trabajo | Buscar con responsabilidad | Por las personas desempleadas y por quienes buscan mejores oportunidades laborales. | Pendiente de auditoría |
| 5 | Necesidades | Confiar sin convertir la fe en superstición | Por quienes viven dificultades económicas y necesitan ayuda material. | Pendiente de auditoría |
| 6 | Familia | Cuidar el sustento del hogar | Por familias que enfrentan desempleo, deudas o incertidumbre económica. | Pendiente de auditoría |
| 7 | Generosidad | Compartir lo recibido | Por personas en situación de pobreza y por quienes tienen capacidad de ayudar. | Pendiente de auditoría |
| 8 | Esperanza | Perseverar cuando no llega la respuesta | Por quienes llevan mucho tiempo buscando trabajo, estabilidad o una respuesta a sus necesidades. | Pendiente de auditoría |
| 9 | Entrega | Poner la vida al servicio del bien | Por todas las intenciones presentadas y por quienes necesitan trabajo, estabilidad, orientación o esperanza. | Pendiente de auditoría |

#### San Patricio

El banco incluye la *Confessio* y la *Epistola ad Coroticum*, con un fragmento cargado para el día 1: «Desde que lo conocí, creció en mí el amor de Dios y el temor de Él», atribuido a *Confessio*, §2, traducción propia desde el latín y enlazado a confessio.ie. Es candidato pertinente para la jornada sobre la llamada, pero falta cotejar el latín, la traducción y la edición. No trasladar el fragmento a otros días sin análisis. Las fuentes vaticanas y la USCCB complementan la contextualización.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Llamado | Reconocer la gracia | Por quienes buscan discernir la voluntad de Dios para su vida. | Pendiente de auditoría |
| 2 | Oración | Buscar a Dios en la dificultad | Por quienes atraviesan situaciones de sufrimiento, cautiverio, soledad o incertidumbre. | Pendiente de auditoría |
| 3 | Perdón | No dejarse gobernar por el resentimiento | Por quienes necesitan avanzar hacia el perdón y la reconciliación. | Pendiente de auditoría |
| 4 | Misión | Anunciar con generosidad | Por misioneros, catequistas, sacerdotes, religiosos y laicos evangelizadores. | Pendiente de auditoría |
| 5 | Perseverancia | Continuar a pesar de las dificultades | Por quienes atraviesan dificultades prolongadas y necesitan fortaleza. | Pendiente de auditoría |
| 6 | Vocación | Servir desde los dones recibidos | Por quienes están discerniendo su vocación y por quienes ya ejercen un servicio pastoral. | Pendiente de auditoría |
| 7 | Juventud | Formar una fe con raíces | Por adolescentes y jóvenes que necesitan acompañamiento, formación y buenos referentes. | Pendiente de auditoría |
| 8 | Iglesia | Construir comunidad | Por nuestras parroquias, comunidades y por la unidad de todos los cristianos. | Pendiente de auditoría |
| 9 | Entrega | Ser testigos del Evangelio | Por todas las intenciones presentadas durante esta novena y por los misioneros del mundo entero. | Pendiente de auditoría |

#### San Pedro Apóstol

Las fuentes son audiencias y homilías pontificias y una ficha litúrgica de la USCCB. No hay perfil ni fragmentos propios de san Pedro en el banco (la entrada de san Pedro Claver no corresponde a este apóstol). Los relatos evangélicos del llamado, la confesión, la negación, el perdón y el encargo pastoral, junto con Hechos y 1–2 Pedro, son candidatos de primer orden para cotejar cada jornada; no se debe confundir texto bíblico con palabras históricas directas del apóstol.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Llamado | Dejar las redes | Por quienes están discerniendo una vocación o un nuevo camino de vida. | Pendiente de auditoría |
| 2 | Fe | Confesar a Cristo | Por quienes buscan fortalecer su fe o atraviesan dudas. | Pendiente de auditoría |
| 3 | Humildad | Reconocer la propia fragilidad | Por quienes cargan con culpa, vergüenza o arrepentimiento. | Pendiente de auditoría |
| 4 | Perdón | Volver después de la caída | Por quienes necesitan reconciliarse con Dios, consigo mismos o con otra persona. | Pendiente de auditoría |
| 5 | Servicio | Apacentar con amor | Por quienes ejercen responsabilidades en la Iglesia, la familia, el trabajo o la sociedad. | Pendiente de auditoría |
| 6 | Comunidad | Fortalecer a los hermanos | Por nuestras comunidades cristianas y por quienes se sienten solos dentro de ellas. | Pendiente de auditoría |
| 7 | Perseverancia | Dar testimonio | Por cristianos perseguidos y por quienes anuncian el Evangelio en contextos difíciles. | Pendiente de auditoría |
| 8 | Unidad | Servir a una Iglesia unida | Por la unidad de la Iglesia y por todos los cristianos. | Pendiente de auditoría |
| 9 | Entrega | Hasta el final | Por el Papa, los pastores de la Iglesia, todos los cristianos y por quienes necesitan recuperar la esperanza. | Pendiente de auditoría |

#### San Pablo Apóstol

El JSON incorpora audiencias pontificias sobre la conversión, misión y martirio. No se encontró entrada propia de san Pablo en el banco de escritos. Las cartas auténticas del corpus paulino y Hechos son fuentes primarias para las jornadas de conversión, fe, misión, caridad, perseverancia y unidad. Es indispensable identificar la carta, capítulo y versículos y distinguir cartas de autoría paulina discutida cuando se utilicen.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Conversión | Dejar que Cristo transforme la vida | Por quienes desean cambiar de vida y por quienes buscan reconciliarse con Dios. | Pendiente de auditoría |
| 2 | Fe | Encontrarse con Cristo | Por quienes buscan una relación más profunda con Jesús. | Pendiente de auditoría |
| 3 | Misión | Anunciar el Evangelio | Por misioneros, catequistas, sacerdotes, religiosos y laicos evangelizadores. | Pendiente de auditoría |
| 4 | Palabra | Conocer y comunicar la verdad | Por catequistas, teólogos, profesores, escritores y comunicadores cristianos. | Pendiente de auditoría |
| 5 | Caridad | La fe que se convierte en amor | Por familias y comunidades donde existen conflictos o divisiones. | Pendiente de auditoría |
| 6 | Perseverancia | Continuar en medio de las pruebas | Por quienes atraviesan dificultades prolongadas y necesitan fortaleza. | Pendiente de auditoría |
| 7 | Unidad | Construir una Iglesia reconciliada | Por la unidad de la Iglesia y por los cristianos que viven divisiones. | Pendiente de auditoría |
| 8 | Esperanza | Vivir con la mirada puesta en Cristo | Por quienes atraviesan duelo, enfermedad, incertidumbre o miedo ante el futuro. | Pendiente de auditoría |
| 9 | Entrega | Correr hasta la meta | Por todas las intenciones presentadas durante esta novena y por quienes anuncian el Evangelio en todo el mundo. | Pendiente de auditoría |

#### Santiago Apóstol

Las fuentes registradas son audiencias pontificias, homilía de Juan Pablo II y recursos de la Conferencia Episcopal Española y la Catedral de Santiago. No hay entrada de escritos propios en el banco. Para el cotejo, usar primero los pasajes evangélicos sobre el llamado de Santiago, su relación con Jesús y el servicio; distinguir los datos bíblicos de la tradición jacobea y de las tradiciones medievales de peregrinación. No atribuirle frases personales sin fuente.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Llamado | Dejar las redes | Por quienes están discerniendo un nuevo camino de vida. | Pendiente de auditoría |
| 2 | Cercanía | Caminar con Cristo | Por quienes desean fortalecer su vida de oración y su relación con Jesús. | Pendiente de auditoría |
| 3 | Humildad | Aprender a servir | Por quienes tienen responsabilidades familiares, laborales, comunitarias o eclesiales. | Pendiente de auditoría |
| 4 | Misión | Anunciar con valentía | Por misioneros, catequistas y todos los que anuncian el Evangelio. | Pendiente de auditoría |
| 5 | Martirio | Permanecer fieles | Por los cristianos perseguidos y por quienes sufren por sus convicciones religiosas. | Pendiente de auditoría |
| 6 | Peregrinación | Caminar con propósito | Por peregrinos, caminantes y viajeros. | Pendiente de auditoría |
| 7 | Esperanza | Seguir cuando hay cansancio | Por quienes atraviesan cansancio físico, emocional o espiritual. | Pendiente de auditoría |
| 8 | Fraternidad | Caminar con otros | Por las familias, comunidades y grupos que necesitan fortalecer sus vínculos. | Pendiente de auditoría |
| 9 | Entrega | Llegar hasta la meta | Por todos los peregrinos, por la Iglesia y por quienes buscan a Dios en los caminos de su vida. | Pendiente de auditoría |

#### Santo Domingo Savio

El banco no contiene perfil ni fragmentos propios. Las fuentes salesianas registradas ofrecen biografía y formulario litúrgico; para una auditoría rigurosa se debe identificar qué afirmaciones proceden de documentos contemporáneos, de la biografía escrita por Don Bosco y de tradición hagiográfica posterior. La intención sobre acoso, aislamiento y acompañamiento juvenil requiere cotejo pastoral específico y no debe presentarse como episodio biográfico de Domingo sin evidencia.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | La infancia | Crecer en la fe desde lo cotidiano | Por los niños y jóvenes que crecen en familias sencillas, para que encuentren acompañamiento, educación y espacios donde desarrollar sus dones. | Pendiente de auditoría |
| 2 | La escuela de Don Bosco | Aprender a vivir la santidad | Por quienes buscan orientación para discernir su camino, y por los educadores que acompañan a los jóvenes con paciencia y responsabilidad. | Pendiente de auditoría |
| 3 | La alegría | Una santidad vivida con alegría | Por los jóvenes que atraviesan tristeza, soledad o desánimo, para que encuentren en Cristo una alegría profunda y personas que los sostengan. | Pendiente de auditoría |
| 4 | La amistad | Hacer el bien a los compañeros | Por los estudiantes que sufren rechazo, acoso o aislamiento, para que encuentren compañeros solidarios y aprendan a cuidar a quien está solo. | Pendiente de auditoría |
| 5 | El estudio | Cumplir bien los deberes | Por los estudiantes, docentes y trabajadores, para que cumplan sus responsabilidades con honestidad, constancia y espíritu de servicio. | Pendiente de auditoría |
| 6 | El corazón | Cuidar la vida interior | Por los jóvenes que luchan con sus decisiones y hábitos, para que reciban fortaleza, orientación y la gracia de vivir con un corazón libre y sincero. | Pendiente de auditoría |
| 7 | La oración | Permanecer cerca de Cristo | Por quienes se preparan para recibir los sacramentos y por las comunidades que ayudan a los jóvenes a crecer en la amistad con Jesús. | Pendiente de auditoría |
| 8 | La vocación | Responder al bien que Dios inspira | Por los grupos juveniles y comunidades que promueven la fe y el servicio, para que trabajen unidos y no busquen protagonismo. | Pendiente de auditoría |
| 9 | La perseverancia | Una vida breve entregada al Señor | Por los jóvenes, sus familias y educadores, para que el ejemplo de Domingo anime a vivir una santidad alegre, concreta y perseverante. | Pendiente de auditoría |

#### San Alfonso María de Ligorio

El banco sí identifica *Práctica del amor a Jesucristo* y *Las glorias de María*. Tiene un fragmento para el día 1: «Toda la santidad y toda la perfección consiste en amar a Jesucristo, nuestro Dios, nuestro soberano bien y nuestro Salvador», *Práctica del amor a Jesucristo*, cap. I, §1; se declara cotejado con la tercera edición castellana de 1845, traducción de Joaquim Roca y Cornet, alojada en verbo.vozcatolica.com. Es candidato para el día 1, pero la ficha aún marca verificación de fuente/edición y de derechos de traducción/reproducción. No asumir que el original es de dominio público que toda traducción digital lo sea.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Discernir un nuevo rumbo | Discernir un nuevo rumbo | Por quienes buscan a Dios y desean comprender el sentido de su vida. | Pendiente de auditoría |
| 2 | Servir a los más necesitados | Servir a los más necesitados | Por quienes atraviesan procesos de conversión y necesitan fortaleza. | Pendiente de auditoría |
| 3 | Responder a una vocación | Responder a una vocación | Por estudiantes, docentes y personas que buscan la verdad. | Pendiente de auditoría |
| 4 | Formar la conciencia | Formar la conciencia | Por quienes ponen sus capacidades al servicio de los demás. | Pendiente de auditoría |
| 5 | Vivir la oración | Vivir la oración | Por quienes necesitan ordenar su vida y encontrar paz interior. | Pendiente de auditoría |
| 6 | Actuar con prudencia | Actuar con prudencia | Por quienes viven dificultades y necesitan humildad para pedir ayuda. | Pendiente de auditoría |
| 7 | Acompañar desde la misericordia | Acompañar desde la misericordia | Por enfermos, pobres y personas que necesitan acompañamiento. | Pendiente de auditoría |
| 8 | Confiar en María | Confiar en María | Por quienes perseveran en una vocación o servicio difícil. | Pendiente de auditoría |
| 9 | Poner los dones al servicio | Poner los dones al servicio | Por la intención particular con la que realizo esta novena. | Pendiente de auditoría |

#### San Jerónimo

El banco identifica el *Epistolario* y una edición bilingüe BAC, pero no contiene fragmentos diarios. El enlace de catálogo bibliográfico permite localizar una edición, no verificar por sí solo el texto ni sus derechos. Sus cartas y comentarios bíblicos son fuentes potenciales para las jornadas sobre Escritura, estudio, humildad, oración y servicio eclesial; cada fragmento requiere carta/obra, destinatario, fecha, numeral o página y control de la traducción.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Buscar la verdad | Buscar la verdad | Por quienes buscan a Dios y desean comprender el sentido de su vida. | Pendiente de auditoría |
| 2 | Reconocer los errores | Reconocer los errores | Por quienes atraviesan procesos de conversión y necesitan fortaleza. | Pendiente de auditoría |
| 3 | Amar la Palabra de Dios | Amar la Palabra de Dios | Por estudiantes, docentes y personas que buscan la verdad. | Pendiente de auditoría |
| 4 | Cultivar el estudio | Cultivar el estudio | Por quienes ponen sus capacidades al servicio de los demás. | Pendiente de auditoría |
| 5 | Aprender con humildad | Aprender con humildad | Por quienes necesitan ordenar su vida y encontrar paz interior. | Pendiente de auditoría |
| 6 | Hacer silencio y orar | Hacer silencio y orar | Por quienes viven dificultades y necesitan humildad para pedir ayuda. | Pendiente de auditoría |
| 7 | Servir a la Iglesia con el conocimiento | Servir a la Iglesia con el conocimiento | Por enfermos, pobres y personas que necesitan acompañamiento. | Pendiente de auditoría |
| 8 | Perseverar en la misión | Perseverar en la misión | Por quienes perseveran en una vocación o servicio difícil. | Pendiente de auditoría |
| 9 | Compartir la fe | Compartir la fe | Por la intención particular con la que realizo esta novena. | Pendiente de auditoría |

**Balance del bloque:** 8/119 novenas adicionales y 72/1.071 jornadas adicionales inspeccionadas estructuralmente. El avance acumulado queda en **64/119 novenas (576/1.071 jornadas)**; restan **55 novenas (495 jornadas)**. No se aprueba ninguna lectura ni se modifica contenido visible de la aplicación. Sigue pendiente inspeccionar el texto dinámico efectivamente renderizado por `acompanamientoEspiritualService.js` para cada jornada y cotejar autoría, traducción, edición, derechos y correspondencia temática.


### Bloque 8 — ocho novenas (72 jornadas): cotejo estructural

**Archivos inspeccionados en `main`:** `san-john-henry-newman.json`, `san-juan-maria-vianney.json`, `san-nicolas-de-tolentino.json`, `beata-clara-fey.json`, `beata-chiara-luce-badano.json`, `beato-michael-mcgivney.json`, `beato-padre-marianito.json`, `beato-ceferino-namuncura.json`.

**Resultado común:** ninguna de las ocho fichas incluye `days[].bible` con referencia y texto diario completo. Las preguntas de reflexión son orientadoras y no sustituyen una lectura. Se inspeccionaron las nueve jornadas de cada ficha; quedan en **Pendiente de auditoría** hasta cotejar el contenido dinámico, fuentes, derechos y correspondencia temática. Se señalan además incoherencias internas cuando las intenciones y reflexiones no corresponden a los títulos.

#### San John Henry Newman

El banco de escritos identifica sermones, ensayos y cartas, pero no incorpora fragmentos diarios. El estado es candidato y exige bibliografía específica. Las fuentes oficiales registran su condición de doctor de la Iglesia y su incorporación al Calendario Romano General; revisar el decreto y su fecha con atención, y cotejar la cronología de su proclamación como doctor. Para los temas de conciencia, verdad y relación fe-razón, priorizar textos de Newman con referencia exacta, sin convertir paráfrasis en citas.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Buscar la verdad con sinceridad | Buscar la verdad con sinceridad | Por quienes buscan a Dios y desean comprender el sentido de su vida. | Pendiente de auditoría |
| 2 | Escuchar la conciencia | Escuchar la conciencia | Por quienes atraviesan procesos de conversión y necesitan fortaleza. | Pendiente de auditoría |
| 3 | Dar pasos de conversión | Dar pasos de conversión | Por estudiantes, docentes y personas que buscan la verdad. | Pendiente de auditoría |
| 4 | Caminar a la luz de Dios | Caminar a la luz de Dios | Por quienes ponen sus capacidades al servicio de los demás. | Pendiente de auditoría |
| 5 | Unir fe y razón | Unir fe y razón | Por quienes necesitan ordenar su vida y encontrar paz interior. | Pendiente de auditoría |
| 6 | Buscar la comunión | Buscar la comunión | Por quienes viven dificultades y necesitan humildad para pedir ayuda. | Pendiente de auditoría |
| 7 | Discernir la vocación | Discernir la vocación | Por enfermos, pobres y personas que necesitan acompañamiento. | Pendiente de auditoría |
| 8 | Vivir con esperanza | Vivir con esperanza | Por quienes perseveran en una vocación o servicio difícil. | Pendiente de auditoría |
| 9 | Permanecer fiel | Permanecer fiel | Por la intención particular con la que realizo esta novena. | Pendiente de auditoría |

#### San Juan María Vianney

Las fuentes vaticanas y del Dicasterio para el Clero aportan biografía y contexto pastoral. No hay perfil ni fragmentos propios en el banco de escritos. La novena contiene nueve preguntas de reflexión repetidas en una plantilla temática que parece ajena a la intención concreta de cada día; además, las intenciones siguen una secuencia genérica y no guardan correspondencia clara con los títulos del Cura de Ars. Es un hallazgo editorial importante: requiere revisión específica de las 9 intenciones y reflexiones, sin asignar aún C hasta inspeccionar el texto dinámico y el resto del contenido.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Una vocación entre dificultades | Una vocación entre dificultades | Por quienes buscan a Dios y desean comprender el sentido de su vida. | Pendiente de auditoría |
| 2 | Perseverar en el llamado | Perseverar en el llamado | Por quienes atraviesan procesos de conversión y necesitan fortaleza. | Pendiente de auditoría |
| 3 | Hacer de la oración el fundamento | Hacer de la oración el fundamento | Por estudiantes, docentes y personas que buscan la verdad. | Pendiente de auditoría |
| 4 | Acoger la misericordia | Acoger la misericordia | Por quienes ponen sus capacidades al servicio de los demás. | Pendiente de auditoría |
| 5 | Acompañar el sufrimiento | Acompañar el sufrimiento | Por quienes necesitan ordenar su vida y encontrar paz interior. | Pendiente de auditoría |
| 6 | Servir sin buscar reconocimiento | Servir sin buscar reconocimiento | Por quienes viven dificultades y necesitan humildad para pedir ayuda. | Pendiente de auditoría |
| 7 | Anunciar el Evangelio | Anunciar el Evangelio | Por enfermos, pobres y personas que necesitan acompañamiento. | Pendiente de auditoría |
| 8 | Ser fiel en lo cotidiano | Ser fiel en lo cotidiano | Por quienes perseveran en una vocación o servicio difícil. | Pendiente de auditoría |
| 9 | Orar por los sacerdotes | Orar por los sacerdotes | Por la intención particular con la que realizo esta novena. | Pendiente de auditoría |

#### San Nicolás de Tolentino

Solo se registra una fuente institucional de la Orden de San Agustín y no hay entrada de Nicolás de Tolentino en el banco. Las nueve intenciones y preguntas de reflexión repiten el patrón genérico de la ficha anterior y no se alinean de manera consistente con los temas (oración, caridad, enfermos, difuntos, comunidad). Requiere revisar la coherencia interna de cada jornada y ampliar fuentes históricas y litúrgicas. El tema de oración por difuntos exige fuente propia y no debe basarse únicamente en atribuciones devocionales.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | La oración y la vida interior | La oración y la vida interior | Por quienes buscan a Dios y desean comprender el sentido de su vida. | Pendiente de auditoría |
| 2 | La caridad con los necesitados | La caridad con los necesitados | Por quienes atraviesan procesos de conversión y necesitan fortaleza. | Pendiente de auditoría |
| 3 | Cuidar a los enfermos | Cuidar a los enfermos | Por estudiantes, docentes y personas que buscan la verdad. | Pendiente de auditoría |
| 4 | La compasión | La compasión | Por quienes ponen sus capacidades al servicio de los demás. | Pendiente de auditoría |
| 5 | La vida comunitaria | La vida comunitaria | Por quienes necesitan ordenar su vida y encontrar paz interior. | Pendiente de auditoría |
| 6 | La fidelidad cotidiana | La fidelidad cotidiana | Por quienes viven dificultades y necesitan humildad para pedir ayuda. | Pendiente de auditoría |
| 7 | Orar por los difuntos | Orar por los difuntos | Por enfermos, pobres y personas que necesitan acompañamiento. | Pendiente de auditoría |
| 8 | Acompañar con esperanza | Acompañar con esperanza | Por quienes perseveran en una vocación o servicio difícil. | Pendiente de auditoría |
| 9 | Unir oración y obras | Unir oración y obras | Por la intención particular con la que realizo esta novena. | Pendiente de auditoría |

#### Beata Clara Fey

El banco documenta un corpus considerable de Clara Fey: memorias, cartas, conferencias, meditaciones y escritos espirituales. Sin embargo, no hay fragmentos diarios cargados. Las referencias archivísticas y bibliográficas identifican materiales, pero no autorizan automáticamente su reproducción. Por la relación de la fundadora con las Hermanas del Niño Jesús Pobre, conviene cotejar las jornadas con documentos primarios y ediciones identificables; verificar también la expresión latina «Manete in me» y su contexto bíblico/doctrinal.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Una mirada sensible ante la necesidad | Ver al que necesita ayuda | Por los niños y jóvenes que viven situaciones de pobreza, abandono o vulnerabilidad. | Pendiente de auditoría |
| 2 | Educar para transformar | Acompañar el crecimiento de los demás | Por maestros, familias, educadores y estudiantes. | Pendiente de auditoría |
| 3 | Conducir los niños a Jesús | Educar desde la fe | Por los niños y jóvenes que buscan sentido y orientación. | Pendiente de auditoría |
| 4 | Manete in me | Permanecer en Jesús | Por quienes desean fortalecer su vida de oración. | Pendiente de auditoría |
| 5 | La Eucaristía | Vivir unidos a Jesús | Por quienes desean profundizar su vida eucarística y de oración. | Pendiente de auditoría |
| 6 | Todo por Jesús, por Jesús solo | Orientar cada tarea hacia Cristo | Por quienes desean vivir su fe con mayor coherencia en el trabajo, estudio y hogar. | Pendiente de auditoría |
| 7 | Perseverar en la misión | Continuar cuando aparecen dificultades | Por quienes atraviesan dificultades y necesitan fuerza para continuar. | Pendiente de auditoría |
| 8 | Ver a Jesús en los demás | Servir con respeto y dignidad | Por quienes viven en pobreza y por quienes trabajan para acompañarlos. | Pendiente de auditoría |
| 9 | Una vida entregada a Jesús | Hacer de la vida una ofrenda | Por todas las intenciones presentadas durante esta novena y por la misión de las Hermanas del Niño Jesús Pobre. | Pendiente de auditoría |

#### Beata Chiara Luce Badano

Las fuentes oficiales de la Santa Sede y del Movimiento de los Focolares permiten documentar su vida y beatificación. No hay escritos propios en el banco. Las intenciones y reflexiones muestran correspondencia general con la espiritualidad de Chiara (Evangelio, unidad, enfermedad, alegría y entrega), pero las frases biográficas o testimonios deben rastrearse a testimonios identificados y no atribuirse directamente a ella sin fuente. La jornada sobre sufrimiento debe conservar un lenguaje pastoral prudente, sin sugerir que el dolor deba buscarse o que la enfermedad se cure por la fe.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Descubrir a Dios en la vida cotidiana | Una fe que empieza a crecer | Por los niños y jóvenes que están descubriendo su fe. | Pendiente de auditoría |
| 2 | Vivir el Evangelio | Pasar de conocer a vivir | Por quienes desean vivir su fe con mayor coherencia. | Pendiente de auditoría |
| 3 | La unidad | Construir comunión con los demás | Por las familias, amistades y comunidades que necesitan recuperar la unidad. | Pendiente de auditoría |
| 4 | Escuchar y amar | Dar Jesús con la vida | Por quienes se sienten solos y necesitan ser escuchados. | Pendiente de auditoría |
| 5 | La enfermedad | Confiar en medio de la prueba | Por las personas enfermas, sus familias y quienes trabajan en su cuidado. | Pendiente de auditoría |
| 6 | Ofrecer el sufrimiento | Unir la prueba a Cristo | Por quienes viven dolores físicos, emocionales o espirituales. | Pendiente de auditoría |
| 7 | Alegría | La esperanza no depende de tener una vida fácil | Por quienes han perdido la esperanza y necesitan recuperar motivos para seguir adelante. | Pendiente de auditoría |
| 8 | Vivir para los demás | Convertir la vida en un regalo | Por los jóvenes que desean descubrir su vocación y por quienes buscan servir a los demás. | Pendiente de auditoría |
| 9 | Una vida iluminada por Cristo | Elegir el amor cada día | Por todas las intenciones presentadas durante esta novena, especialmente por los jóvenes, los enfermos y sus familias. | Pendiente de auditoría |

#### Beato Michael McGivney

Las fuentes oficiales de la Santa Sede, los Caballeros de Colón y la Arquidiócesis de Hartford contextualizan su sacerdocio y la fundación de los Caballeros de Colón. No hay perfil ni fragmentos propios en el banco. Las jornadas sobre ayuda mutua, familias y caridad son temáticamente coherentes con su obra; se debe distinguir documentación institucional de fuentes biográficas independientes y evitar atribuirle frases o intenciones que procedan de materiales conmemorativos posteriores.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | La vocación sacerdotal | Servir a Cristo en la comunidad | Por los sacerdotes y por quienes están discerniendo su vocación. | Pendiente de auditoría |
| 2 | La vida parroquial | Una fe cercana a las personas | Por nuestras parroquias, comunidades y grupos cristianos. | Pendiente de auditoría |
| 3 | La caridad concreta | La fe que se convierte en ayuda | Por las personas que viven pobreza, necesidad o exclusión. | Pendiente de auditoría |
| 4 | Las familias | Cuidar el hogar y sus necesidades | Por las familias que atraviesan enfermedad, dificultades económicas o duelo. | Pendiente de auditoría |
| 5 | La ayuda mutua | No caminar solos | Por las comunidades que trabajan para que ninguna familia quede sola ante la dificultad. | Pendiente de auditoría |
| 6 | Evangelización y servicio | Anunciar el Evangelio con obras | Por quienes anuncian el Evangelio mediante la palabra, el servicio y el testimonio. | Pendiente de auditoría |
| 7 | Perseverar en la prueba | Fidelidad cuando llegan las dificultades | Por los enfermos, los cuidadores y quienes atraviesan pruebas prolongadas. | Pendiente de auditoría |
| 8 | Laicos y comunidad | Colaborar para el bien común | Por los laicos que sirven en parroquias, movimientos, familias y obras de caridad. | Pendiente de auditoría |
| 9 | Caridad y esperanza | Hacer del amor una forma de vida | Por todas las intenciones presentadas durante esta novena y por quienes necesitan experimentar el apoyo de una comunidad. | Pendiente de auditoría |

#### Beato Padre Marianito

Las fuentes pontificias y la Diócesis de Santa Rosa de Osos documentan su vida y beatificación. No hay entrada ni fragmentos propios en el banco. La novena incluye intenciones explícitas por Colombia y la reconciliación; cotejar con la biografía oficial y fuentes diocesanas. Evitar presentar relatos populares o favores atribuidos como hechos históricos comprobados. No se han identificado escritos personales concretos que permitan citas diarias.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Encuentro con Dios | La oración como raíz de la vida | Por quienes desean recuperar o fortalecer su vida de oración. | Pendiente de auditoría |
| 2 | Fidelidad sacerdotal | Servir donde Dios nos ha puesto | Por los sacerdotes que acompañan comunidades y por quienes disciernen su vocación. | Pendiente de auditoría |
| 3 | Evangelización | Anunciar a Cristo con sencillez | Por los catequistas, evangelizadores, maestros y familias que transmiten la fe. | Pendiente de auditoría |
| 4 | Cercanía con los necesitados | Ver a Cristo en quien necesita ayuda | Por los pobres, las personas solas y quienes carecen de apoyo. | Pendiente de auditoría |
| 5 | Niños y formación | Educar en la fe y en el bien | Por los niños y jóvenes, sus familias y quienes los educan. | Pendiente de auditoría |
| 6 | Austeridad y desprendimiento | Vivir con sencillez | Por quienes padecen carencias materiales y por quienes necesitan aprender a compartir. | Pendiente de auditoría |
| 7 | Paz y reconciliación | Servir a la paz desde el perdón | Por Colombia y por todas las personas y comunidades que necesitan reconciliación. | Pendiente de auditoría |
| 8 | Perseverancia en la dificultad | Permanecer fieles en tiempos difíciles | Por quienes atraviesan enfermedad, duelo, dificultades económicas o momentos de incertidumbre. | Pendiente de auditoría |
| 9 | Entrega y esperanza | Entregar la vida a Dios | Por nuestra intención particular y por la gracia de vivir y morir unidos a Cristo. | Pendiente de auditoría |

#### Beato Ceferino Namuncurá

Las fuentes de la Santa Sede documentan la vida y beatificación de Ceferino. No hay entrada ni fragmentos propios en el banco. Las jornadas sobre educación, identidad indígena, vocación, Eucaristía y servicio requieren fuentes históricas y salesianas pertinentes; cuidar que la representación de los pueblos originarios no sea paternalista ni reduzca su identidad a un motivo devocional. Diferenciar los testimonios biográficos contemporáneos de las interpretaciones posteriores.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Alegría y amistad con Jesús | Caminar con Cristo con alegría | Por los jóvenes que atraviesan tristeza, soledad o incertidumbre. | Pendiente de auditoría |
| 2 | Estudio y formación | Prepararse para servir | Por los estudiantes y por quienes tienen dificultades para acceder a una educación adecuada. | Pendiente de auditoría |
| 3 | Vocación | Descubrir para qué Dios nos llama | Por los jóvenes que disciernen su vocación y por quienes los acompañan. | Pendiente de auditoría |
| 4 | Identidad y servicio | Servir sin olvidar nuestras raíces | Por los pueblos originarios y por quienes trabajan por su dignidad y desarrollo integral. | Pendiente de auditoría |
| 5 | Eucaristía y vida espiritual | Encontrar a Cristo en la oración | Por quienes desean acercarse nuevamente a la vida sacramental y de oración. | Pendiente de auditoría |
| 6 | Ayuda a los demás | Servir incluso en nuestras propias dificultades | Por los enfermos, sus familias y quienes los acompañan. | Pendiente de auditoría |
| 7 | Perseverancia | Cumplir el deber con fidelidad | Por quienes están cansados de sus responsabilidades y necesitan renovar su esperanza. | Pendiente de auditoría |
| 8 | Enfermedad y esperanza | Mantener la confianza en el sufrimiento | Por los enfermos y por quienes enfrentan enfermedades prolongadas o difíciles. | Pendiente de auditoría |
| 9 | Entrega al servicio | Poner la vida al servicio de los demás | Por nuestra intención particular y por todos los jóvenes que desean construir una vida con sentido. | Pendiente de auditoría |

**Balance del bloque:** 8 novenas y 72 jornadas adicionales inspeccionadas. El avance acumulado de esta matriz queda en **72/119 novenas (648/1.071 jornadas)**; restan **47 novenas (423 jornadas)**. Este avance es estructural: no significa que las lecturas estén aprobadas ni que las 9 jornadas tengan textos bíblicos propios. No se modifica contenido visible de la aplicación. La revisión de la selección dinámica de `acompanamientoEspiritualService.js` sigue siendo necesaria.


### Bloque 9 — ocho novenas (72 jornadas): cotejo estructural

**Archivos inspeccionados en `main`:** `beata-ana-de-los-angeles-monteagudo.json`, `beata-laura-vicuna.json`, `beata-guadalupe-ortiz-de-landazuri.json`, `beato-fulton-j-sheen.json`, `virgen-de-guadalupe.json`, `virgen-del-carmen.json`, `virgen-de-fatima.json`, `virgen-de-lourdes.json`. Se cotejó el inventario CSV, las nueve jornadas de cada ficha, `data/escritos.json` y el servicio `js/services/acompanamientoEspiritualService.js`.

**Hallazgo técnico transversal:** las cuatro novenas marianas sí incluyen referencia bíblica por jornada (36 referencias en total), pero los JSON solo almacenan referencia y título, no el texto bíblico completo. Las cuatro novenas de beatas/beato no incluyen `days[].bible`. El acompañamiento visible se resuelve dinámicamente: si la novena no tiene un fragmento propio coincidente en el banco, el servicio selecciona una cita pontificia por coincidencia de palabras clave y, si no encuentra coincidencia, usa la primera entrada como alternativa. Por tanto, no se puede afirmar que cada jornada tenga una lectura específica del santo ni que la cita seleccionada sea necesariamente la más pertinente. La auditoría de este bloque es estructural; las categorías B/C/D/E no se asignan todavía.

#### Beata Ana de los Ángeles Monteagudo

Las fuentes incluidas son la homilía de beatificación, la carta apostólica *Exoptatus quidem* y una ficha de la Orden de Predicadores. No hay perfil ni fragmentos diarios de Ana en `data/escritos.json`. Las jornadas recorren contemplación, vocación, servicio, discernimiento, caridad, cuidado, reconciliación, oración por difuntos y perseverancia. La secuencia es internamente coherente como itinerario espiritual general, pero falta demostrar su relación específica con escritos, decisiones y hechos documentados de Ana. La jornada 8 requiere apoyo doctrinal/litúrgico propio para la oración por los difuntos; no basta la biografía.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Buscar a Dios en la contemplación | Hacer espacio para Dios | Por quienes desean profundizar su vida de oración. | Pendiente de auditoría |
| 2 | Fidelidad a la vocación | Responder con generosidad a la llamada | Por quienes disciernen su vocación y por quienes acompañan ese proceso. | Pendiente de auditoría |
| 3 | Obediencia y servicio | Servir también en lo pequeño | Por quienes sirven silenciosamente en sus familias, comunidades e iglesias. | Pendiente de auditoría |
| 4 | Consejo y discernimiento | Acompañar con sabiduría | Por quienes necesitan orientación para tomar decisiones importantes. | Pendiente de auditoría |
| 5 | Caridad con los necesitados | Abrir el corazón al pobre | Por las personas que viven pobreza, soledad o necesidades materiales. | Pendiente de auditoría |
| 6 | Consuelo y cuidado | Acompañar el sufrimiento | Por los enfermos, las personas que sufren y quienes los cuidan. | Pendiente de auditoría |
| 7 | Perdón y reconciliación | Elegir la misericordia | Por las familias y comunidades heridas por conflictos, divisiones o resentimientos. | Pendiente de auditoría |
| 8 | Oración por los difuntos | Recordar a quienes nos precedieron | Por nuestros familiares y amigos difuntos y por quienes nadie recuerda en la oración. | Pendiente de auditoría |
| 9 | Perseverar en la prueba | Permanecer unidos a Cristo | Por quienes atraviesan pruebas prolongadas y necesitan fortaleza para perseverar. | Pendiente de auditoría |

#### Beata Laura Vicuña

Las fuentes registradas son la homilía de beatificación y documentación de la Santa Sede. No hay entrada de Laura Vicuña ni fragmentos suyos en el banco de escritos; la entrada de Santa Laura Montoya que existe allí es una persona distinta y no debe confundirse. Los temas cubren fe juvenil, Eucaristía, dignidad, familia, sufrimiento, enfermedad, vocación, libertad y fidelidad. Es importante revisar con especial cuidado la formulación histórica de «pureza» y sacrificio: no debe sugerir culpabilización de víctimas, aceptación pasiva de violencia o que el sufrimiento sea deseable. La intención del día 3, centrada en protección frente a violencia y abuso, es pastoralmente valiosa y debe conservar esa orientación protectora.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Alegría de una fe joven | Crecer cerca de Jesús | Por los jóvenes que buscan sentido y dirección para su vida. | Pendiente de auditoría |
| 2 | Eucaristía y oración | Permanecer cerca de Cristo | Por quienes desean recuperar una vida de oración más constante. | Pendiente de auditoría |
| 3 | Pureza y dignidad | Cuidar el corazón | Por quienes viven situaciones de violencia, abuso o presión y necesitan protección y apoyo. | Pendiente de auditoría |
| 4 | Amor a la familia | Buscar el bien de quienes amamos | Por las familias heridas por conflictos, separaciones o dificultades. | Pendiente de auditoría |
| 5 | Entrega y sacrificio | Ofrecer el dolor con esperanza | Por quienes atraviesan sufrimientos que no pueden resolver por sí mismos. | Pendiente de auditoría |
| 6 | Perseverancia en la enfermedad | Mantener la esperanza | Por los enfermos, sus familias y quienes los cuidan. | Pendiente de auditoría |
| 7 | Vocación y servicio | Descubrir una llamada | Por quienes disciernen una vocación y por quienes los acompañan. | Pendiente de auditoría |
| 8 | Amor que busca el bien | Servir sin dominar | Por quienes acompañan a familiares que atraviesan crisis de fe o de vida. | Pendiente de auditoría |
| 9 | Fidelidad hasta el final | Permanecer en Cristo | Por quienes necesitan fortaleza para permanecer fieles en medio de las pruebas. | Pendiente de auditoría |

#### Beata Guadalupe Ortiz de Landázuri

Las fuentes oficiales registradas documentan la beatificación y su vida. No hay perfil ni fragmentos diarios propios en el banco de escritos. La novena presenta correspondencia temática clara con actividades y rasgos biográficos que deben documentarse: santidad en lo cotidiano, vida sacramental, estudio y ciencia, educación, misión, alegría, trabajo, acogida y perseverancia. No convertir esa correspondencia temática en prueba de que las formulaciones actuales procedan de Guadalupe. Las jornadas 3 y 4 necesitan fuentes concretas para la relación entre formación científica, docencia y servicio; el día 5 requiere contexto histórico de su labor apostólica.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Buscar a Dios en lo cotidiano | La santidad también se vive cada día | Por quienes desean encontrar a Dios en sus actividades diarias. | Pendiente de auditoría |
| 2 | Oración y vida sacramental | Poner a Cristo en el centro | Por quienes desean recuperar una vida espiritual más constante. | Pendiente de auditoría |
| 3 | Estudio y ciencia | Buscar la verdad con responsabilidad | Por estudiantes, investigadores, científicos y profesores. | Pendiente de auditoría |
| 4 | Educación y formación | Ayudar a otros a crecer | Por profesores, educadores, estudiantes y quienes acompañan procesos de formación. | Pendiente de auditoría |
| 5 | Servicio y misión | Poner los talentos al servicio | Por quienes sirven en contextos nuevos o lejos de su lugar de origen. | Pendiente de auditoría |
| 6 | Alegría en la dificultad | Transformar las pruebas en ocasión de fe | Por quienes atraviesan situaciones familiares, económicas o personales difíciles. | Pendiente de auditoría |
| 7 | Trabajo y responsabilidad | Trabajar con sentido | Por trabajadores, profesionales, estudiantes y personas que buscan empleo. | Pendiente de auditoría |
| 8 | Acogida y servicio a los demás | Ser un don para otros | Por las personas que se sienten solas, poco comprendidas o necesitadas de apoyo. | Pendiente de auditoría |
| 9 | Perseverancia y entrega | Caminar con los pies en la tierra y la mirada en Dios | Por quienes necesitan fortaleza para perseverar en una vocación, trabajo, estudio o compromiso. | Pendiente de auditoría |

#### Beato Fulton J. Sheen

La ficha registra fuentes de Vatican News, del Dicasterio para las Causas de los Santos y de la fundación dedicada a Sheen. No hay perfil ni fragmentos diarios de Sheen en el banco de escritos. La ficha presenta un hallazgo automático de repetición; debe cotejarse el contenido exacto de los campos repetidos antes de clasificarlo como defecto editorial. Los temas sobre verdad, conversión, formación, enseñanza y comunicación del Evangelio guardan relación general con su ministerio, pero hay desajustes visibles: las intenciones de los días 5 y 6 no reflejan directamente los títulos sobre medios y Eucaristía, y la del día 7 tampoco concreta la enseñanza eclesial. Revisar cada intención y reflexión en conjunto, sin alterar el contenido durante esta fase.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Una inteligencia al servicio de la verdad | Una inteligencia al servicio de la verdad | Por quienes buscan a Dios y desean comprender el sentido de su vida. | Pendiente de auditoría |
| 2 | Descubrir la vocación | Descubrir la vocación | Por quienes atraviesan procesos de conversión y necesitan fortaleza. | Pendiente de auditoría |
| 3 | Formarse para anunciar el Evangelio | Formarse para anunciar el Evangelio | Por estudiantes, docentes y personas que buscan la verdad. | Pendiente de auditoría |
| 4 | La enseñanza como servicio | La enseñanza como servicio | Por quienes ponen sus capacidades al servicio de los demás. | Pendiente de auditoría |
| 5 | Comunicar el Evangelio en los medios | Comunicar el Evangelio en los medios | Por quienes necesitan ordenar su vida y encontrar paz interior. | Pendiente de auditoría |
| 6 | La oración y la Eucaristía | La oración y la Eucaristía | Por quienes viven dificultades y necesitan humildad para pedir ayuda. | Pendiente de auditoría |
| 7 | Acompañar a la Iglesia | Acompañar a la Iglesia | Por enfermos, pobres y personas que necesitan acompañamiento. | Pendiente de auditoría |
| 8 | Comunicar con claridad y caridad | Comunicar con claridad y caridad | Por quienes perseveran en una vocación o servicio difícil. | Pendiente de auditoría |
| 9 | Perseverar en la misión | Perseverar en la misión | Por la intención particular con la que realizo esta novena. | Pendiente de auditoría |

#### Nuestra Señora de Guadalupe

Las jornadas incluyen nueve referencias bíblicas: Lucas 1,26-38; Lucas 1,46-55; Isaías 41,10; Juan 2,1-11; Josué 24,15; Efesios 2,13-18; Hebreos 12,1-3; Mateo 28,19-20; Juan 19,25-27. La secuencia se relaciona con la Anunciación, el Magníficat, la confianza, la mediación de María hacia Cristo, la familia, la unidad, la peregrinación, la misión y el discipulado. Las fuentes institucionales incluyen el decreto de la Santa Sede, documentos sobre san Juan Diego y recursos de la Basílica sobre el *Nican Mopohua*. La auditoría debe distinguir el texto histórico del *Nican Mopohua*, su transmisión y las interpretaciones devocionales posteriores; no presentar automáticamente cada detalle narrativo como dato histórico de idéntico grado de certeza. Confirmar que las citas bíblicas se reproduzcan desde una traducción con derechos compatibles.

| Día | Tema | Título | Referencia bíblica | Estado |
|---:|---|---|---|---|
| 1 | María escucha y acoge | Abrir el corazón a Dios | Lucas 1,26-38 | Pendiente de auditoría |
| 2 | La humildad de Juan Diego | Dios mira a los pequeños | Lucas 1,46-55 | Pendiente de auditoría |
| 3 | No tengas miedo | Confiar en el cuidado de Dios | Isaías 41,10 | Pendiente de auditoría |
| 4 | María lleva a Cristo | Ser presencia que consuela | Juan 2,1-11 | Pendiente de auditoría |
| 5 | Una casita sagrada | Hacer de la familia un lugar de encuentro | Josué 24,15 | Pendiente de auditoría |
| 6 | Una madre para los pueblos | Construir unidad | Efesios 2,13-18 | Pendiente de auditoría |
| 7 | Peregrinar con esperanza | Caminar aunque no veamos todo claro | Hebreos 12,1-3 | Pendiente de auditoría |
| 8 | Llevar el Evangelio con respeto | Servir a los demás | Mateo 28,19-20 | Pendiente de auditoría |
| 9 | María nos conduce a Cristo | Vivir como discípulos | Juan 19,25-27 | Pendiente de auditoría |

#### Nuestra Señora del Carmen

Las nueve jornadas incluyen referencias bíblicas: 1 Reyes 18,36-39; Lucas 2,19; Lucas 1,38; Juan 2,1-11; Salmo 121,1-8; Gálatas 3,27; Juan 19,25-27; Hechos 1,12-14; Hebreos 12,1-3. La secuencia articula espiritualidad carmelitana, escucha de la Palabra, respuesta vocacional, seguimiento de Cristo, protección de viajeros, escapulario, compasión, comunidad y perseverancia. Es necesario reforzar la relación entre el día 1 y la tradición del Carmelo/Elías; el pasaje de 1 Reyes es pertinente al profeta, pero la conexión histórica y espiritual debe explicarse sin sugerir que el texto bíblico menciona directamente la advocación mariana. Para el escapulario, usar fuentes oficiales de la Iglesia y formularlo como signo de compromiso cristiano, no como garantía automática de salvación o protección. Las fuentes de la Conferencia Episcopal de Colombia y la Santa Sede dan contexto pastoral y devocional.

| Día | Tema | Título | Referencia bíblica | Estado |
|---:|---|---|---|---|
| 1 | El Carmelo: buscar a Dios | Subir al monte de la oración | 1 Reyes 18,36-39 | Pendiente de auditoría |
| 2 | María escucha la Palabra | Guardar la palabra en el corazón | Lucas 2,19 | Pendiente de auditoría |
| 3 | María dice sí | Confiar y responder | Lucas 1,38 | Pendiente de auditoría |
| 4 | María conduce a Cristo | Hacer lo que Él nos diga | Juan 2,1-11 | Pendiente de auditoría |
| 5 | María acompaña los caminos | Caminar con prudencia y esperanza | Salmo 121,1-8 | Pendiente de auditoría |
| 6 | El escapulario como compromiso | Vestir la fe con la vida | Gálatas 3,27 | Pendiente de auditoría |
| 7 | María junto al que sufre | Acompañar con compasión | Juan 19,25-27 | Pendiente de auditoría |
| 8 | María y la comunidad | Servir y construir fraternidad | Hechos 1,12-14 | Pendiente de auditoría |
| 9 | Llegar a Cristo | Perseverar en el camino | Hebreos 12,1-3 | Pendiente de auditoría |

#### Nuestra Señora de Fátima

Las nueve jornadas incluyen referencias bíblicas: Lucas 11,1-4; Marcos 1,14-15; Lucas 2,19; Romanos 12,1-2; Romanos 12,21; Filipenses 4,8-9; Romanos 5,3-5; Mateo 5,9; Hebreos 12,1-3. La secuencia recoge oración, conversión, Rosario, penitencia, reparación, vida interior, esperanza, paz y perseverancia. Hay correspondencia temática general con el mensaje de Fátima, pero debe verificarse cada vínculo con la documentación oficial del Santuario y el texto del Mensaje de Fátima. En especial, evitar que penitencia y sacrificio se interpreten como búsqueda del dolor, y explicar reparación con lenguaje cristiano claro, sin atribuciones apócrifas a los videntes. El pasaje de Romanos 12,1-2 debe leerse en su contexto de vida ofrecida a Dios y transformación, no como legitimación del sufrimiento impuesto.

| Día | Tema | Título | Referencia bíblica | Estado |
|---:|---|---|---|---|
| 1 | Oración | Aprender a orar con confianza | Lucas 11,1-4 | Pendiente de auditoría |
| 2 | Conversión | Dejar que Dios transforme el corazón | Marcos 1,14-15 | Pendiente de auditoría |
| 3 | Rosario | Contemplar a Cristo con María | Lucas 2,19 | Pendiente de auditoría |
| 4 | Penitencia | Ofrecer el sacrificio con amor | Romanos 12,1-2 | Pendiente de auditoría |
| 5 | Reparación | Responder al mal con amor | Romanos 12,21 | Pendiente de auditoría |
| 6 | Inmaculado Corazón | Guardar a Dios en el corazón | Filipenses 4,8-9 | Pendiente de auditoría |
| 7 | Esperanza | Confiar en medio de las dificultades | Romanos 5,3-5 | Pendiente de auditoría |
| 8 | Paz | Ser constructores de paz | Mateo 5,9 | Pendiente de auditoría |
| 9 | Perseverancia | Caminar con esperanza hacia Cristo | Hebreos 12,1-3 | Pendiente de auditoría |

#### Nuestra Señora de Lourdes

Las nueve jornadas incluyen referencias bíblicas: Lucas 11,1-4; Marcos 1,14-15; Romanos 12,1-2; Juan 14,27; Romanos 12,15; Lucas 1,46-49; Romanos 5,3-5; 2 Corintios 1,3-4; Hebreos 12,1-3. La secuencia aborda oración, conversión, penitencia, confianza, enfermos, Inmaculada Concepción, esperanza, servicio y perseverancia. Las fuentes del Santuario de Lourdes documentan a Bernardita, las apariciones y el reconocimiento eclesial; el cotejo debe mantener separados los hechos documentados, el testimonio de Bernardita, la interpretación eclesial y las prácticas devocionales. La oración por enfermos debe evitar cualquier promesa de curación física y destacar acompañamiento, dignidad, atención sanitaria y esperanza. El día 6 requiere revisar la conexión entre la Inmaculada Concepción y Lucas 1,46-49: el pasaje es mariano, pero no es por sí mismo el relato de la definición dogmática ni de la aparición.

| Día | Tema | Título | Referencia bíblica | Estado |
|---:|---|---|---|---|
| 1 | Oración | Aprender a orar con sencillez | Lucas 11,1-4 | Pendiente de auditoría |
| 2 | Conversión | Dejar que Dios transforme el corazón | Marcos 1,14-15 | Pendiente de auditoría |
| 3 | Penitencia | Ofrecer con amor | Romanos 12,1-2 | Pendiente de auditoría |
| 4 | Confianza | No tener miedo | Juan 14,27 | Pendiente de auditoría |
| 5 | Los enfermos | Acompañar al que sufre | Romanos 12,15 | Pendiente de auditoría |
| 6 | La Inmaculada Concepción | Cuidar la vida interior | Lucas 1,46-49 | Pendiente de auditoría |
| 7 | Esperanza | Esperar aun en la dificultad | Romanos 5,3-5 | Pendiente de auditoría |
| 8 | Servicio | Ser consuelo para otros | 2 Corintios 1,3-4 | Pendiente de auditoría |
| 9 | Perseverancia | Caminar con María hacia Cristo | Hebreos 12,1-3 | Pendiente de auditoría |

**Balance del bloque:** 8 novenas y 72 jornadas adicionales inspeccionadas. El avance acumulado de esta matriz queda en **80/119 novenas (720/1.071 jornadas)**; restan **39 novenas (351 jornadas)**. El avance es estructural y no equivale a aprobación doctrinal, bibliográfica o de derechos. No se modificó ningún JSON ni contenido visible de la PWA. Quedan pendientes el cotejo directo de las citas bíblicas con una edición de traducción identificada, la inspección visual de cada lectura dinámica y la verificación de fuentes primarias y derechos de reproducción.


### Bloque 10 — ocho novenas marianas (72 jornadas): cotejo estructural

**Archivos inspeccionados en `main`:** `virgen-de-lujan.json`, `virgen-de-chiquinquira.json`, `virgen-de-coromoto.json`, `virgen-de-suyapa.json`, `virgen-de-la-caridad-del-cobre.json`, `virgen-de-el-quinche.json`, `virgen-de-caacupe.json`, `virgen-de-la-merced.json`. Se cotejaron las nueve jornadas por ficha, el inventario CSV, `data/escritos.json` y `js/services/acompanamientoEspiritualService.js`.

**Resultado común:** ninguna de las ocho fichas contiene `days[].bible`; las jornadas no registran referencias bíblicas directas en su estructura. Tampoco hay entradas de estas advocaciones en el banco de escritos propios, que está orientado a autores santos y beatos. En consecuencia, el acompañamiento visible depende de la selección dinámica de textos pontificios por palabras clave; debe verificarse la cita concreta que resulta para cada día y su correspondencia temática. No se asignan categorías B/C/D/E sin inspección de la lectura renderizada y cotejo de la fuente exacta.

#### Nuestra Señora de Luján

La ficha presenta fe, confianza, peregrinación, familia, esperanza, oración, caridad, paz y entrega. La intención del día 8 menciona Argentina e Hispanoamérica, por lo que la novena tiene una orientación nacional explícita; debe evitarse universalizar el rango litúrgico de Argentina, ya que el inventario advierte que la solemnidad está verificada para ese calendario y no se extrapola a otros países. Las fuentes actualmente consignadas en el JSON son referencias bibliográficas en texto plano y no enlaces documentales completos, por lo que falta una ruta verificable para cada afirmación histórica y litúrgica.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Fe | Decir sí a Dios | Por quienes atraviesan una crisis de fe o necesitan recuperar la esperanza. | Pendiente de auditoría |
| 2 | Confianza | Poner nuestras preocupaciones en Dios | Por quienes viven ansiedad, incertidumbre o dificultades familiares. | Pendiente de auditoría |
| 3 | Peregrinación | Caminar con perseverancia | Por los peregrinos y por quienes buscan una nueva dirección para su vida. | Pendiente de auditoría |
| 4 | Familia | Cuidar a los nuestros | Por las familias, especialmente aquellas que atraviesan conflictos, enfermedad o separación. | Pendiente de auditoría |
| 5 | Esperanza | Mirar hacia adelante | Por quienes han perdido la esperanza y por quienes atraviesan duelo o grandes cambios. | Pendiente de auditoría |
| 6 | Oración | Aprender a permanecer con Dios | Por quienes están alejados de la oración y por quienes necesitan encontrar momentos de silencio. | Pendiente de auditoría |
| 7 | Caridad | Servir a quienes sufren | Por enfermos, pobres, personas solas y quienes atraviesan situaciones de vulnerabilidad. | Pendiente de auditoría |
| 8 | Paz | Ser instrumentos de reconciliación | Por la paz de Argentina, de Hispanoamérica y del mundo. | Pendiente de auditoría |
| 9 | Entrega | Caminar siempre hacia Cristo | Por todas las intenciones presentadas durante esta novena y por quienes peregrinan buscando a Dios. | Pendiente de auditoría |

#### Nuestra Señora del Rosario de Chiquinquirá

La secuencia abarca fe, Rosario, esperanza, unidad, paz, servicio, familia, evangelización y entrega. La orientación colombiana aparece de forma explícita en las jornadas 4, 5 y 9. Las fuentes están descritas de forma genérica (Conferencia Episcopal, diócesis y homilía de 1986), sin URL individual en el JSON; completar referencias documentales exactas. Cotejar la historia de la imagen y su reconocimiento eclesial con fuentes del santuario y de la diócesis, distinguiendo tradición devocional y documentación histórica. El contenido es temáticamente coherente como novena mariana general, pero aún no hay lecturas bíblicas específicas registradas.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Fe | Creer y confiar en Dios | Por quienes atraviesan una crisis de fe o necesitan recuperar la esperanza. | Pendiente de auditoría |
| 2 | Rosario | Contemplar a Cristo con María | Por las familias que rezan el Rosario y por quienes desean aprender a orar. | Pendiente de auditoría |
| 3 | Esperanza | Permanecer firmes en la dificultad | Por enfermos, familias en crisis y personas que viven situaciones de incertidumbre. | Pendiente de auditoría |
| 4 | Unidad | Construir comunión | Por la unidad de las familias, comunidades y de todo el pueblo colombiano. | Pendiente de auditoría |
| 5 | Paz | Ser instrumentos de reconciliación | Por Colombia y por todos los lugares donde existen violencia, división o conflicto. | Pendiente de auditoría |
| 6 | Servicio | Servir a los demás | Por quienes trabajan al servicio de la Iglesia y por quienes ayudan a personas vulnerables. | Pendiente de auditoría |
| 7 | Familia | Cuidar el hogar | Por las familias, especialmente aquellas que viven enfermedad, pobreza, separación o conflictos. | Pendiente de auditoría |
| 8 | Evangelización | Llevar a Cristo a los demás | Por sacerdotes, religiosos, catequistas, misioneros y familias evangelizadoras. | Pendiente de auditoría |
| 9 | Entrega | Caminar siempre hacia Cristo | Por todas las intenciones presentadas durante esta novena y por Colombia. | Pendiente de auditoría |

#### Nuestra Señora de Coromoto

La ficha incorpora fe, conversión, esperanza, familia, unidad, servicio, pueblos y culturas, evangelización y entrega. El día 7 es especialmente relevante: debe documentarse la relación de la advocación con el pueblo indígena y el contexto histórico, sin presentar una narración tradicional como si todos sus detalles estuvieran corroborados por fuentes contemporáneas. Las fuentes pontificias citadas ofrecen contexto eclesial, pero deben añadirse enlaces directos y comprobar los documentos. La intención por Venezuela y sus hijos dentro y fuera del país está claramente expresada.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Fe | Acoger a Dios con confianza | Por quienes atraviesan dudas, dificultades o crisis de fe. | Pendiente de auditoría |
| 2 | Conversión | Abrir el corazón a Cristo | Por quienes buscan a Dios y por quienes desean comenzar de nuevo. | Pendiente de auditoría |
| 3 | Esperanza | Permanecer firmes en la dificultad | Por los enfermos, las familias en crisis y quienes viven situaciones de incertidumbre. | Pendiente de auditoría |
| 4 | Familia | Cuidar el hogar | Por las familias, especialmente las que viven enfermedad, separación, pobreza o conflictos. | Pendiente de auditoría |
| 5 | Unidad | Construir fraternidad | Por la unidad de las familias, comunidades y de todo el pueblo venezolano. | Pendiente de auditoría |
| 6 | Servicio | Servir con caridad | Por quienes sirven a la Iglesia y por quienes acompañan a personas vulnerables. | Pendiente de auditoría |
| 7 | Pueblos y culturas | Reconocer la dignidad de cada pueblo | Por los pueblos indígenas y por quienes trabajan por su dignidad y bienestar. | Pendiente de auditoría |
| 8 | Evangelización | Llevar a Cristo a los demás | Por sacerdotes, religiosos, catequistas, misioneros y familias evangelizadoras. | Pendiente de auditoría |
| 9 | Entrega | Caminar siempre hacia Cristo | Por todas las intenciones presentadas durante esta novena, por Venezuela y por sus hijos dentro y fuera del país. | Pendiente de auditoría |

#### Nuestra Señora de Suyapa

Las jornadas recorren fe, misericordia, familia, unidad, esperanza, caridad, evangelización, paz y entrega, con intenciones nacionales hondureñas. La ficha cita discursos pontificios y documentación de la Iglesia en Honduras, incluido un misal propio. El rango litúrgico de solemnidad del 3 de febrero ya figura como verificado en el inventario, pero la auditoría de las nueve jornadas sigue pendiente. Revisar que las referencias históricas a la imagen, su hallazgo y el desarrollo de la devoción procedan de fuentes eclesiales/históricas identificables y que el calendario local no se generalice a la Iglesia universal.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Fe | Confiar en Dios | Por quienes atraviesan dudas o dificultades de fe. | Pendiente de auditoría |
| 2 | Misericordia | Acoger el amor de Dios | Por enfermos, personas solas y quienes necesitan experimentar misericordia. | Pendiente de auditoría |
| 3 | Familia | Cuidar el hogar | Por las familias, especialmente las que viven enfermedad, separación o conflictos. | Pendiente de auditoría |
| 4 | Unidad | Construir fraternidad | Por la unidad de las familias, comunidades y del pueblo hondureño. | Pendiente de auditoría |
| 5 | Esperanza | Permanecer firmes en la dificultad | Por quienes viven enfermedad, pobreza, duelo o incertidumbre. | Pendiente de auditoría |
| 6 | Caridad | Servir a los demás | Por quienes sirven a la Iglesia y acompañan a personas vulnerables. | Pendiente de auditoría |
| 7 | Evangelización | Llevar a Cristo a los demás | Por sacerdotes, religiosos, catequistas, misioneros y familias evangelizadoras. | Pendiente de auditoría |
| 8 | Paz | Ser instrumentos de reconciliación | Por Honduras y por todos los lugares donde existen violencia, división o conflicto. | Pendiente de auditoría |
| 9 | Entrega | Caminar siempre hacia Cristo | Por todas las intenciones presentadas durante esta novena y por Honduras. | Pendiente de auditoría |

#### Nuestra Señora de la Caridad del Cobre

La ficha incluye intenciones con contexto cubano y de la diáspora: convivencia, dignidad, autoridades y bien común, unidad nacional, peregrinos, enfermos, reconciliación familiar, cuidado de personas vulnerables e Iglesia en Cuba. El día 3 tiene una intención dirigida a autoridades y responsables del bien común, mientras que su reflexión pregunta por la atención a la familia; hay un desajuste claro entre intención y reflexión que debe revisarse en una fase editorial posterior. El día 4 pide libertad, paz y fraternidad; mantener el lenguaje en clave de dignidad humana y reconciliación, sin convertir la novena en un posicionamiento partidista. Las fuentes vaticanas son directas y pertinentes, pero debe revisarse la fecha/titularidad de la fuente diocesana de 2026.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Fe | Creer y confiar en Dios | Por quienes buscan mantener la fe en medio de la incertidumbre, especialmente en Cuba y entre las familias que viven lejos de su tierra. | Pendiente de auditoría |
| 2 | Caridad | Vivir el amor al prójimo | Por la convivencia entre personas de distintos orígenes, generaciones y maneras de pensar; para que prevalezcan el respeto y la dignidad. | Pendiente de auditoría |
| 3 | Familia | Cuidar el hogar | Por las autoridades y los responsables del bien común, para que trabajen con justicia y busquen condiciones de vida dignas para todos. | Pendiente de auditoría |
| 4 | Unidad | Construir fraternidad | Por Cuba y por todos sus hijos, dentro y fuera de la isla, para que encuentren caminos de encuentro, libertad, paz y fraternidad. | Pendiente de auditoría |
| 5 | Esperanza | Permanecer firmes en la dificultad | Por los peregrinos, los enfermos y quienes atraviesan pérdidas o dificultades, para que reciban compañía y consuelo. | Pendiente de auditoría |
| 6 | Reconciliación | Sanar heridas y buscar la paz | Por las familias divididas por conflictos, distancia o resentimientos, para que puedan avanzar hacia una reconciliación verdadera y prudente. | Pendiente de auditoría |
| 7 | Servicio | Servir a los demás | Por los hogares, los niños, los jóvenes, los ancianos y las personas enfermas o solas, para que reciban protección y cuidado. | Pendiente de auditoría |
| 8 | Evangelización | Llevar a Cristo a los demás | Por la Iglesia en Cuba, sus pastores, comunidades, catequistas y misioneros, para que anuncien el Evangelio con fidelidad y caridad. | Pendiente de auditoría |
| 9 | Entrega | Caminar siempre hacia Cristo | Por la intención particular presentada en esta novena y por todos los cubanos que piden a María fortaleza, esperanza y paz. | Pendiente de auditoría |

#### Nuestra Señora de El Quinche

La novena aborda fe, perseverancia, servicio, comunión, esperanza, reconciliación, evangelización, misión y entrega. La intención del día 8 menciona expresamente a los pueblos indígenas y a quienes viven en las periferias, por lo que requiere fuentes que expliquen el contexto cultural y eclesial del santuario sin homogeneizar a las comunidades indígenas. Hay dos referencias al Ángelus de Juan Pablo II de 12 de julio de 1992 en el listado de fuentes; depurar duplicación y enlazar una sola referencia primaria. Varias fuentes están en texto plano y necesitan URL o datos bibliográficos completos. No hay citas bíblicas diarias registradas.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Fe | Confiar en Dios | Por Ecuador y todos sus habitantes. | Pendiente de auditoría |
| 2 | Perseverancia | Caminar sin abandonar la misión | Por las familias y comunidades que peregrinan con fe. | Pendiente de auditoría |
| 3 | Servicio | Poner nuestros dones al servicio de los demás | Por quienes buscan reconciliación, consuelo y esperanza. | Pendiente de auditoría |
| 4 | Comunión | Construir una Iglesia que acoge | Por la Iglesia y sus comunidades. | Pendiente de auditoría |
| 5 | Esperanza | Mantener la esperanza en la dificultad | Por quienes atraviesan momentos de sufrimiento. | Pendiente de auditoría |
| 6 | Reconciliación | Buscar la paz y sanar heridas | Por las familias y comunidades divididas. | Pendiente de auditoría |
| 7 | Evangelización | Llevar a Cristo a los demás | Por quienes anuncian el Evangelio. | Pendiente de auditoría |
| 8 | Misión | Salir al encuentro de los demás | Por los pueblos indígenas y por quienes viven en las periferias. | Pendiente de auditoría |
| 9 | Entrega | Caminar siempre hacia Jesucristo | Por Ecuador, sus peregrinos y toda la Iglesia. | Pendiente de auditoría |

#### Nuestra Señora de Caacupé

La ficha se organiza alrededor de fe, esperanza, familia, unidad, evangelización, perseverancia, servicio, reconciliación y entrega, con intenciones por Paraguay y sus habitantes. El inventario señala que la solemnidad se celebra en el calendario paraguayo; no debe extenderse ese rango a otros territorios sin una fuente propia. El listado de fuentes combina homilías pontificias, documentos eclesiales, cultura, turismo y una narración tradicional. Separar las fuentes doctrinales/litúrgicas de las fuentes turísticas y de los relatos de origen; estos últimos pueden aportar contexto, pero no tienen el mismo peso probatorio. No hay referencias bíblicas diarias en el JSON.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Fe | Confiar en Dios | Por Paraguay y todos sus habitantes. | Pendiente de auditoría |
| 2 | Esperanza | Permanecer firmes en la dificultad | Por quienes atraviesan dificultades. | Pendiente de auditoría |
| 3 | Familia | Cuidar el hogar y la comunidad | Por las familias paraguayas. | Pendiente de auditoría |
| 4 | Unidad | Construir fraternidad | Por la unidad y la paz del pueblo paraguayo. | Pendiente de auditoría |
| 5 | Evangelización | Llevar a Cristo a los demás | Por la evangelización del Paraguay. | Pendiente de auditoría |
| 6 | Perseverancia | Seguir caminando con María | Por quienes peregrinan y buscan renovar su fe. | Pendiente de auditoría |
| 7 | Servicio | Poner la fe en obras | Por los pobres, enfermos y personas que sufren. | Pendiente de auditoría |
| 8 | Reconciliación | Sanar heridas y buscar la paz | Por las familias y comunidades divididas. | Pendiente de auditoría |
| 9 | Entrega | Caminar siempre hacia Jesucristo | Por Paraguay, su Iglesia y todos sus hijos. | Pendiente de auditoría |

#### Nuestra Señora de la Merced

La ficha presenta misericordia, libertad, caridad, familia, perdón, esperanza, servicio, justicia y entrega. La relación con la Orden de la Merced y su carisma histórico de redención de cautivos debe ocupar un lugar documental explícito; las fuentes pontificias citadas sobre la Orden y su aniversario son pertinentes, pero se necesita enlazar y cotejar los textos completos. La novena actual aplica el tema de libertad a personas privadas de libertad y sus familias, lo que es coherente con el carisma mercedario, siempre que se mantenga el respeto a la dignidad de las personas privadas de libertad y se evite reducirlas a su situación penal. La jornada 4 tiene una intención concreta sobre las familias de personas privadas de libertad, pero su reflexión pregunta de forma genérica por la propia familia; valorar si responde de manera suficiente a la intención.

| Día | Tema | Título | Intención | Estado |
|---:|---|---|---|---|
| 1 | Misericordia | Mirar el sufrimiento con compasión | Por quienes viven situaciones de sufrimiento y abandono. | Pendiente de auditoría |
| 2 | Libertad | Buscar la libertad que Cristo ofrece | Por quienes viven alguna forma de esclavitud interior o exterior. | Pendiente de auditoría |
| 3 | Caridad | Servir a quien necesita ayuda | Por las personas vulnerables y necesitadas. | Pendiente de auditoría |
| 4 | Familia | Acompañar a quienes sufren | Por las familias de las personas privadas de libertad. | Pendiente de auditoría |
| 5 | Perdón | Abrir caminos de reconciliación | Por quienes buscan reconciliarse y reconstruir sus vidas. | Pendiente de auditoría |
| 6 | Esperanza | No perder la confianza en Dios | Por quienes viven momentos de desesperanza. | Pendiente de auditoría |
| 7 | Servicio | Poner la fe al servicio de los demás | Por quienes trabajan al servicio de personas privadas de libertad. | Pendiente de auditoría |
| 8 | Justicia | Defender la dignidad humana | Por una sociedad que respete la dignidad y los derechos de todos. | Pendiente de auditoría |
| 9 | Entrega | Caminar hacia Cristo, verdadera libertad | Por la Iglesia, por quienes sufren y por todos los que necesitan experimentar la misericordia de Dios. | Pendiente de auditoría |

**Balance del bloque:** 8 novenas y 72 jornadas adicionales inspeccionadas. El avance acumulado de esta matriz queda en **88/119 novenas (792/1.071 jornadas)**; restan **31 novenas (279 jornadas)**. El avance es estructural y no equivale a aprobación doctrinal, bibliográfica o de derechos. No se modificó ningún JSON ni contenido visible de la PWA. Pendiente: añadir referencias bíblicas apropiadas y cotejadas, completar enlaces documentales, inspeccionar la lectura pontificia dinámica de cada día y revisar los desajustes señalados en las intenciones y reflexiones.


## Bloque 11 — Advocaciones marianas (filas CSV 90–97)

**Criterio de cómputo:** se incorporan cuatro novenas nuevas al cotejo de jornadas. Las filas 92, 93, 95 y 97 ya constan en el inventario como revisión humana completada (9/9); se reconocen como trabajo previo y no se vuelven a contar. Se inspeccionaron directamente los JSON de las filas nuevas 90, 91, 94 y 96 en la rama principal. El cotejo examina la estructura y correspondencia de los campos visibles; no certifica todavía la pertinencia de la lectura dinámica seleccionada por el servicio ni la autorización de reproducción de cada fuente.

### Nuestra Señora de la Altagracia — fila CSV 90

La ficha sitúa la solemnidad del 21 de enero en el calendario propio de República Dominicana y diferencia la documentación histórica de las tradiciones sobre el origen de la imagen. Las fuentes incluyen dos actos de san Juan Pablo II de 1992 y dos enlaces de Vatican News, uno de ellos a la carta pastoral episcopal de 2024. Conviene completar URL directa para los actos pontificios citados sin enlace y añadir datos bibliográficos completos para los artículos de 2021 y 2022. Las referencias bíblicas están en un listado general, no asociadas individualmente a las jornadas. No se registran fragmentos diarios de escritos marianos o pontificios en la ficha.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Fe | Confiar en Dios | Por la República Dominicana y todos sus habitantes. | Correspondencia temática clara; la reflexión y oración son generales y no aportan una referencia específica a la advocación. |
| 2 | Esperanza | Permanecer firmes en la dificultad | Por quienes atraviesan momentos de dificultad. | Correspondencia clara; acompañamiento pastoral general, sin fuente diaria identificada. |
| 3 | Familia | Cuidar el hogar | Por las familias dominicanas. | Correspondencia clara entre tema, reflexión, intención y acción. |
| 4 | Caridad | Amar y servir al prójimo | Por los pobres, enfermos y afligidos. | Correspondencia clara con obras de misericordia; sin cita fuente diaria. |
| 5 | Comunión | Construir unidad | Por la unidad del pueblo dominicano. | Correspondencia clara; la aplicación comunitaria es general. |
| 6 | Evangelización | Llevar a Cristo a los demás | Por la evangelización de la República Dominicana. | Correspondencia clara; revisar si la lectura dinámica seleccionada aporta fundamento específico. |
| 7 | Perseverancia | Seguir caminando con María | Por quienes peregrinan y buscan renovar su fe. | Coherencia temática; la peregrinación se relaciona con Higüey, aunque el texto no cita fuente concreta del día. |
| 8 | Reconciliación | Buscar la paz | Por las familias y comunidades divididas. | Correspondencia clara; la reflexión propone reparación y diálogo. |
| 9 | Entrega | Caminar siempre hacia Jesucristo | Por la Iglesia, las familias y todo el pueblo dominicano. | Cierre coherente con la orientación cristológica de la advocación. |

**Hallazgo:** las nueve jornadas son coherentes en su secuencia devocional, pero la mayor parte del contenido es una aplicación pastoral genérica y no una lectura documentada de escritos propios. No confundir las referencias bíblicas globales con citas asignadas a cada día. Estado operativo: **Pendiente de auditoría**; no se asigna B/C/D/E sin verificar la lectura realmente renderizada.

### Nuestra Señora de Copacabana — fila CSV 91

La ficha recoge la tradición de Francisco Tito Yupanqui, la historia del santuario y los reconocimientos eclesiales. La fuente litúrgica directa indicada es el Calendario Litúrgico Propio de Bolivia, que registra el 2 de febrero como Fiesta; la ficha aclara que el 5 de agosto se conserva como celebración devocional local sin rango propio. Mantener esta distinción y no extender el calendario boliviano a otros territorios. El listado contiene cinco referencias bíblicas generales, no distribuidas por día. Las fuentes pontificias están identificadas por título y fecha, pero varias carecen de enlace directo. No hay fragmentos diarios de escritos propios.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Fe | Confiar en Dios | Por Bolivia y todos sus habitantes. | Correspondencia general; la reflexión no incorpora referencia bíblica concreta. |
| 2 | Esperanza | Permanecer firmes | Por quienes atraviesan momentos difíciles. | La historia de Tito Yupanqui se conecta con perseverancia y talento, aunque la intención es más amplia; relación aceptable, pero indirecta. |
| 3 | Familia | Cuidar el hogar | Por las familias bolivianas. | **Desajuste:** la narración y el aprendizaje se centran en la creatividad y el trabajo artístico de Tito Yupanqui; la reflexión y la acción se refieren a la familia. La conexión con el tema familiar no queda explicada. |
| 4 | Amor | Servir con generosidad | Por los pobres, enfermos y necesitados. | La historia del crecimiento del templo no fundamenta directamente la caridad; la reflexión y la acción sí son coherentes con la intención. |
| 5 | Justicia | Defender la dignidad humana | Por quienes sufren injusticia o exclusión. | El aprendizaje catequético sobre veneración y adoración es correcto en orientación, pero no desarrolla suficientemente justicia ni dignidad; la reflexión y la acción tampoco corresponden bien al título. |
| 6 | Unidad | Construir fraternidad | Por la unidad del pueblo boliviano. | **Desajuste:** la historia de la patrona de la Armada y el aprendizaje sobre seguridad en viajes no fundamentan la unidad; la acción trata prudencia en viajes y no fraternidad. |
| 7 | Peregrinación | Caminar con perseverancia | Por todos los peregrinos de Copacabana. | **Desajuste interno:** el aprendizaje se centra en la familia y el hogar, mientras el título y la intención tratan peregrinación. |
| 8 | Servicio | Poner la fe en obras | Por quienes sirven a los más vulnerables. | Correspondencia adecuada entre aprendizaje, reflexión, intención y acción; la narración histórica sobre peregrinación no es fuente directa de la enseñanza. |
| 9 | Entrega | Caminar hacia Cristo | Por Bolivia, su Iglesia y todas sus familias. | Cierre coherente y cristológico; mantener el vínculo con la realidad boliviana. |

**Hallazgo:** se observan desajustes concretos en las jornadas 3, 5, 6 y 7, especialmente entre narración histórica, aprendizaje, título, reflexión e intención. Requieren revisión editorial posterior; no se modifica el JSON en esta fase. Completar enlaces primarios de los actos pontificios y revisar las fuentes históricas de la biografía de Tito Yupanqui. Estado operativo: **Pendiente de auditoría**.

### Nuestra Señora de los Ángeles — fila CSV 94

La ficha identifica el 2 de agosto como solemnidad en el calendario propio de Costa Rica y enlaza a la Conferencia Episcopal costarricense. La narración del hallazgo de 1635 está expresamente atribuida a la tradición recogida por la Iglesia, distinción que debe conservarse. Las referencias bíblicas son globales, no diarias. Seis fuentes pontificias se citan con fecha y título, pero sin enlaces directos individuales; completar esos enlaces permitiría cotejar el contexto y la correspondencia real. No hay fragmentos diarios de escritos propios.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Fe | Confiar en Dios | Por Costa Rica y todos sus habitantes. | Correspondencia general; la oración y el aprendizaje son marianos y cristocéntricos, sin lectura específica. |
| 2 | Esperanza | Mantener la esperanza | Por quienes atraviesan dificultades y necesitan esperanza. | La distinción entre tradición y documentación es valiosa; la reflexión e intención son coherentes. |
| 3 | Familia | Cuidar a quienes Dios nos confía | Por las familias y comunidades. | Correspondencia adecuada; la acción de acercarse a alguien con quien no se conversa amplía el tema hacia la acogida comunitaria. |
| 4 | Unidad | Construir fraternidad | Por la unidad de las familias y comunidades. | Correspondencia clara; el santuario y la peregrinación funcionan como contexto, no como fuente doctrinal. |
| 5 | Caridad | Acercarnos a quien sufre | Por los pobres, enfermos y necesitados. | La enseñanza sobre veneración y adoración es doctrinalmente pertinente, pero se relaciona de manera indirecta con caridad; la reflexión y acción sí corresponden a la intención. |
| 6 | Confianza | Caminar con María hacia Cristo | Por quienes viven preocupaciones o incertidumbre. | Correspondencia general; el aprendizaje sobre justicia, cuidado y servicio amplía el tema sin desarrollarlo de forma específica. |
| 7 | Perseverancia | Permanecer firmes en la fe | Por peregrinos y quienes buscan renovar su fe. | Correspondencia adecuada entre perseverancia, oración e intención. |
| 8 | Servicio | Poner la fe en obras | Por quienes sirven a los demás y por las necesidades de Costa Rica. | Correspondencia clara con el bien común y el servicio. |
| 9 | Entrega | Seguir caminando con Jesucristo | Por Costa Rica, su Iglesia y todos sus hijos. | Cierre coherente con la orientación cristológica y la caridad cotidiana. |

**Hallazgo:** secuencia generalmente coherente. El día 5 introduce una explicación catequética pertinente sobre veneración, aunque su relación con la caridad podría ser más explícita. Completar los enlaces de las fuentes pontificias y verificar que las citas dinámicas seleccionadas sean realmente pertinentes a cada jornada. Estado operativo: **Pendiente de auditoría**.

### Inmaculada Concepción de la Santísima Virgen María — fila CSV 96

La ficha presenta de forma sustancialmente correcta la definición dogmática de *Ineffabilis Deus* (1854): preservación del pecado original desde el primer instante de la concepción, por gracia singular y en previsión de los méritos de Jesucristo. Distingue expresamente esta solemnidad universal de la devoción nicaragüense de La Purísima, que tiene ficha independiente. La estructura de nueve jornadas tiene mayor anclaje bíblico y doctrinal que las otras fichas de este bloque: cita Génesis 3,15, Lucas 1,28.38.46-49, Efesios 1,3-5 y el Catecismo §§ 490–493. Sin embargo, las referencias están principalmente en el listado general y en el cuerpo de algunas jornadas; no hay objetos days.bible con pasaje asignado por día. Las fuentes se citan sin URL directa en el JSON; añadir el enlace oficial a *Ineffabilis Deus* y al Catecismo para permitir cotejo verificable. No se incluyen escritos diarios de autores propios.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Gracia | Reconocer la iniciativa de Dios | Por quienes necesitan descubrir el amor gratuito de Dios. | Coherencia doctrinal; aprendizaje sobre la gracia y reflexión se corresponden. |
| 2 | Promesa | La esperanza anunciada desde el comienzo | Por quienes viven sufrimiento y desaliento. | Relación con Gn 3,15 presentada como lectura de la tradición cristiana; conservar esta formulación interpretativa y no presentarla como cita explícita del dogma. |
| 3 | Plenitud de gracia | Acoger el saludo del ángel | Por quienes buscan discernir su vocación. | Correspondencia directa con Lc 1,28; distinguir el saludo bíblico de su desarrollo dogmático posterior. |
| 4 | Inmaculada | Contemplar la obra de la redención | Por la Iglesia, llamada a vivir en santidad. | Núcleo doctrinal correctamente centrado en la redención de Cristo; referencia al Catecismo §491. |
| 5 | Fe | El sí confiado de María | Por quienes atraviesan decisiones difíciles. | Correspondencia directa con Lc 1,38 y con la respuesta libre de María. |
| 6 | Humildad | La grandeza de servir | Por quienes sirven en silencio y sin reconocimiento. | Correspondencia con el Magníficat; la aplicación al servicio es coherente. |
| 7 | Esperanza | María, signo de consuelo | Por enfermos, ancianos y quienes están solos. | Aplicación pastoral coherente; la referencia bíblica podría quedar más precisa en la ficha diaria. |
| 8 | Caridad | Una fe que se vuelve servicio | Por las familias y las personas necesitadas. | Correspondencia con la Visitación; el servicio de María a Isabel fundamenta la aplicación. |
| 9 | Entrega | Caminar con María hacia Cristo | Por la fidelidad de todos los bautizados. | Cierre doctrinal correcto: María no se separa de Cristo y su privilegio se entiende desde la redención. |

**Hallazgo:** es la ficha más sólidamente anclada en el tema doctrinal dentro de este bloque. Requiere completar enlaces directos y asociar las referencias bíblicas a cada jornada para que la lectura sea verificable y no dependa solo del listado general. Estado operativo: **Pendiente de auditoría**.

### Registros previamente completados en este tramo del inventario

- **Fila 92 — Santa María la Antigua:** el CSV ya registra revisión humana completada de 9/9 jornadas y oraciones, enlaces oficiales de la Arquidiócesis y la Santa Sede, patronazgo nacional y evento litúrgico propio del 9 de septiembre. No se vuelve a contar.
- **Fila 93 — Nuestra Señora Reina de la Paz:** el CSV registra revisión humana completada de 9/9, corrección histórica de 1682 a 1692 conforme a la Diócesis de San Miguel, rango de solemnidad y evento propio de El Salvador. No se vuelve a contar.
- **Fila 95 — La Purísima:** el CSV registra revisión humana completada de 9/9 y seis referencias oficiales de la Santa Sede; se distingue la devoción nicaragüense de la solemnidad universal de la Inmaculada. No se vuelve a contar.
- **Fila 97 — Nuestra Señora de la Divina Providencia:** el CSV registra revisión humana completada de 9/9 y cinco fuentes oficiales/institucionales, incluida la carta apostólica de Pablo VI de 1969 y documentación sobre el traslado de la celebración al 19 de noviembre. El inventario conserva la aprobación final pendiente; no se vuelve a contar ni se presenta como aprobación definitiva.

**Balance del bloque 11:** cuatro novenas nuevas y 36 jornadas inspeccionadas. Las otras cuatro filas del tramo ya tenían revisión humana registrada en el inventario. El avance acumulado queda en **92/119 novenas (828/1.071 jornadas)**; restan **27 novenas (243 jornadas)**. Este avance es estructural y documental; no equivale a aprobación doctrinal, bibliográfica ni de derechos. No se modificaron JSON ni contenido visible de la PWA.


## Bloque 12 — Advocaciones marianas (filas CSV 98–105)

**Criterio de cómputo:** se cotejaron tres novenas nuevas: filas 98, 99 y 102. Las filas 100, 101, 103, 104 y 105 ya constan en el CSV como revisión humana completada de 9/9 jornadas y oraciones; se reconocen como trabajo previo y no se vuelven a contar. Los tres JSON nuevos se inspeccionaron directamente en la rama principal. La revisión documenta estructura, contenido diario, fuentes y correspondencia temática; no equivale a aprobación doctrinal o de derechos ni sustituye la comprobación de las lecturas dinámicas que realmente presenta el servicio.

### Virgen de los Treinta y Tres — fila CSV 98

La ficha recoge la advocación uruguaya, la proclamación como Patrona del Uruguay atribuida a san Juan XXIII en 1961 y la visita de san Juan Pablo II a Florida en 1988. La fuente litúrgica enlazada es la *Liturgia de las Horas* aprobada por el Consejo Permanente de la Conferencia Episcopal del Uruguay en 1992. Hay una **inconsistencia interna de calendario** que debe resolverse antes de validar: el campo feast fija el 8 de noviembre como solemnidad, mientras que el texto histórico y la nota de la ficha mencionan la fiesta tradicional el segundo domingo de noviembre y la peregrinación nacional en esa fecha. No se debe confundir la fecha litúrgica fija con la peregrinación móvil. Las referencias bíblicas están en un listado general, no asignadas a cada día. Las fuentes pontificias e institucionales se citan sin URL directa, salvo el documento litúrgico.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Fe | Confiar en Dios | Por Uruguay y todos sus habitantes. | Correspondencia general; el aprendizaje mariano-cristológico es adecuado, pero no se identifica lectura bíblica diaria. |
| 2 | Esperanza | Mirar el futuro con confianza | Por quienes atraviesan dificultades o incertidumbre. | Buen criterio al distinguir tradición popular y dato histórico; la intención es general y la acción se enfoca en discernir memoria y documentación. |
| 3 | Unidad | Construir fraternidad | Por la unidad de las familias y del pueblo uruguayo. | Correspondencia clara entre tema, aprendizaje, reflexión e intención. |
| 4 | Libertad | Vivir la libertad con responsabilidad | Por quienes trabajan por la paz y el bien común. | Coherencia entre libertad responsable, dignidad y bien común; el contexto del santuario funciona como marco, no como fuente específica del tema. |
| 5 | Familia | Cuidar el hogar | Por las familias uruguayas. | La narración se centra en el patronazgo nacional; el aprendizaje sobre responsabilidad ciudadana no desarrolla directamente la familia. Reflexión, oración y acción sí corresponden a la intención. |
| 6 | Caridad | Servir al necesitado | Por los pobres, enfermos y personas necesitadas. | Correspondencia adecuada entre caridad, reflexión, intención y acción; la visita pontificia aporta contexto, pero falta cita concreta del texto de 1988. |
| 7 | Perseverancia | Permanecer firmes | Por quienes atraviesan pruebas prolongadas. | Correspondencia clara entre discipulado, perseverancia y servicio. |
| 8 | Paz | Ser instrumentos de reconciliación | Por la paz y la reconciliación en Uruguay y en el mundo. | Correspondencia clara; la peregrinación se conecta con reconciliación y gestos concretos de paz. |
| 9 | Entrega | Caminar con María hacia Cristo | Por Uruguay, su Iglesia y todos sus hijos. | Cierre coherente, con énfasis en fraternidad, justicia y orientación cristológica. |

**Hallazgo:** secuencia diaria generalmente coherente. El problema prioritario es la inconsistencia entre el 8 de noviembre y el segundo domingo de noviembre; separar claramente solemnidad litúrgica y peregrinación nacional. Completar enlaces directos de las fuentes históricas y pontificias. Estado operativo: **Pendiente de auditoría**.

### Nuestra Señora del Pilar — fila CSV 99

La ficha distingue adecuadamente la tradición local sobre la manifestación de María al apóstol Santiago de los datos históricos documentados: indica que el relato escrito más antiguo conocido se conserva en un códice relacionado con el archivo del Pilar y fue puesto por escrito a finales del siglo XIII. También atribuye a san Juan Pablo II la caracterización de la tradición como local y antigua. El 12 de octubre se registra como Fiesta en el calendario propio de España, sin presentarlo como solemnidad universal. Las referencias bíblicas globales incluyen Lucas 1, Juan 2 y Hechos 1 y 8, pero no están asignadas a cada jornada salvo la mención explícita de Lucas 1,38 en la acción del día 9. Las cinco fuentes citadas carecen de enlaces directos en el JSON; completar las URLs oficiales y la referencia archivística del códice. No hay fragmentos diarios de escritos propios.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Fe | Permanecer firmes en la fe | Por España, Aragón y Zaragoza. | Correspondencia clara; el aprendizaje sobre memoria e identidad espiritual es pertinente. |
| 2 | Esperanza | Confiar en la ayuda de Dios | Por quienes atraviesan momentos de incertidumbre. | Adecuada distinción entre tradición y hecho documentado; la reflexión y la oración se corresponden con la intención. |
| 3 | Evangelización | Anunciar a Cristo | Por la evangelización de los pueblos. | Correspondencia sólida entre memoria histórica, rigor en las fuentes y transmisión de la fe. |
| 4 | Perseverancia | No abandonar el camino | Por quienes se sienten cansados o desanimados. | La imagen de la columna se utiliza como símbolo de perseverancia; la aplicación cristológica es coherente. |
| 5 | Familia | Cuidar a quienes amamos | Por las familias y sus necesidades. | La narración sobre el santuario y la peregrinación no desarrolla directamente la vida familiar; aprendizaje y acción sí orientan hacia la acogida y el hogar. |
| 6 | Caridad | Servir al hermano | Por los pobres, enfermos y personas necesitadas. | Correspondencia clara entre reflexión, intención y acción; el contexto pontificio no se documenta con cita textual. |
| 7 | Unidad | Construir comunión | Por la unidad de la Iglesia y de las comunidades. | Correspondencia adecuada con la proyección de la advocación a pueblos de lengua española; evitar identificar unidad cultural con uniformidad. |
| 8 | Confianza | Poner nuestra vida en manos de Dios | Por quienes buscan consuelo y fortaleza. | Coherencia entre confianza, oración y aplicación pastoral; la referencia a la tradición debe conservar su carácter de tradición. |
| 9 | Entrega | Caminar siempre hacia Cristo | Por España, los pueblos hispánicos, la Iglesia y todos sus hijos. | Cierre cristológico coherente; Lucas 1,38 aparece en la acción, aunque convendría integrarlo como lectura del día. |

**Hallazgo:** buena coherencia general y cuidado explícito al distinguir tradición de documentación. El principal pendiente es bibliográfico: enlaces directos a los discursos pontificios y a la fuente archivística del relato medieval. Revisar también que la referencia a la Hispanidad no se convierta en una afirmación histórica o cultural simplificadora. Estado operativo: **Pendiente de auditoría**.

### Nuestra Señora de la Candelaria — fila CSV 102

La ficha se refiere específicamente a la advocación venerada en el Cerro de La Popa, Cartagena de Indias. Es importante conservar la precisión litúrgica que ya contiene: el 2 de febrero es la Fiesta de la Presentación del Señor; la advocación se celebra ese día en distintas iglesias particulares, pero la ficha no le atribuye un rango mariano independiente. La historia recoge la visita de san Juan Pablo II a Cartagena el 6 de julio de 1986 y la coronación de la imagen, así como la carta apostólica *Quantum Beatissimam* del 20 de agosto de 1986. Las fuentes están identificadas por título y fecha, pero no contienen enlaces directos. El listado de seis referencias bíblicas es global; algunas jornadas sí citan pasajes en el cuerpo, como Lucas 2,22-32 en el día 3. No hay fragmentos diarios de escritos propios.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Luz | Acoger a Cristo | Por quienes viven en oscuridad, angustia o desesperanza. | Correspondencia temática clara y centrada en Cristo, luz de las naciones. La acción de encender una vela requiere recordar que debe hacerse en lugar seguro. |
| 2 | Fe | Confiar en Dios | Por quienes atraviesan pruebas de fe. | Correspondencia adecuada; el aprendizaje sobre el santuario como lugar de oración es general. |
| 3 | Esperanza | Caminar hacia adelante | Por las personas que sufren y necesitan consuelo. | Correspondencia bíblica directa con la Presentación del Señor y Simeón; el pasaje indicado es pertinente. |
| 4 | Familia | Construir unidad | Por las familias de Cartagena y Colombia. | Correspondencia clara entre familia, diálogo, perdón e intención. |
| 5 | Caridad | Servir al necesitado | Por los pobres y quienes carecen de apoyo. | **Desajuste parcial:** el aprendizaje se concentra en la diferencia entre veneración y adoración y en la coronación de la imagen, sin desarrollar suficientemente la caridad; reflexión y acción sí corresponden. |
| 6 | Evangelización | Llevar la luz del Evangelio | Por la Iglesia y quienes anuncian el Evangelio. | Correspondencia clara entre misión, testimonio y anuncio de Cristo. |
| 7 | Unidad | Vivir como hermanos | Por la unidad de las comunidades cristianas. | Correspondencia clara; el aprendizaje añade formación cristiana y caridad como condiciones de una piedad popular fecunda. |
| 8 | Perseverancia | Mantenerse fiel | Por quienes están cansados o desanimados. | Correspondencia clara entre renovación espiritual y servicio cotidiano. |
| 9 | Entrega | Presentar la vida a Dios | Por Cartagena, Colombia y todos los peregrinos que acuden a María. | Cierre coherente con la advocación y con la imagen de Cristo como luz del mundo. |

**Hallazgo:** estructura globalmente coherente y con referencias bíblicas pertinentes, aunque no todas están individualizadas. Revisar el día 5 para que el aprendizaje explique cómo la veneración mariana conduce a la caridad concreta. Completar enlaces oficiales a la homilía de 1986 y a *Quantum Beatissimam*. Estado operativo: **Pendiente de auditoría**.

### Registros previamente completados en este tramo del inventario

- **Fila 100 — Nuestra Señora de la Almudena:** el CSV registra revisión humana completada de 9/9 jornadas y oraciones, cinco fuentes oficiales y corrección de la fecha de coronación (10 de noviembre de 1948; 1908 corresponde al patronazgo de Madrid por Pío X). No se vuelve a contar.
- **Fila 101 — Nuestra Señora de los Desamparados:** el CSV registra revisión humana completada de 9/9, siete fuentes oficiales/institucionales y distinción entre la fiesta popular del segundo domingo de mayo y la solemnidad litúrgica local del programa de 2025. No se vuelve a contar.
- **Fila 103 — Nuestra Señora de Las Lajas:** el CSV registra revisión humana completada de 9/9, cotejo de discrepancias entre fuentes de 2022 y programa local de 2026, y distinción entre la fecha tradicional del 15 y la celebración patronal local del 16, sin rango litúrgico técnico acreditado. No se vuelve a contar.
- **Fila 104 — Nuestra Señora del Valle:** el CSV registra revisión humana completada de 9/9, cuatro fuentes oficiales y corrección de 1541 a 1542 para el episodio del huracán según la Conferencia Episcopal Venezolana, además de la verificación de coronación, patronazgo y celebración local. No se vuelve a contar.
- **Fila 105 — Nuestra Señora del Rosario de Chiquinquirá de Maracaibo:** el CSV registra revisión humana completada de 9/9 y cinco fuentes; se conserva el relato de 1709 como tradición y se modeló la solemnidad local del 18 de noviembre. La fuente primaria del decreto de 1920 sigue sin localizarse. No se vuelve a contar ni se presenta ese punto como verificación definitiva.

**Balance del bloque 12:** tres novenas nuevas y 27 jornadas inspeccionadas. Las otras cinco filas del tramo ya tenían revisión humana registrada en el inventario. El avance acumulado queda en **95/119 novenas (855/1.071 jornadas)**; restan **24 novenas (216 jornadas)**. Este avance es estructural y documental; no equivale a aprobación doctrinal, bibliográfica ni de derechos. No se modificaron JSON ni contenido visible de la PWA.


## Bloque 13 — filas CSV 106–112 (tres novenas nuevas)

Se inspeccionaron las tres fichas estándar que aún no tenían revisión humana completada en este tramo: Nuestra Señora del Rosario de Andacollo, Nuestra Señora del Perpetuo Socorro y Nuestra Señora de la Dulce Espera. Las filas 106, 108, 109 y 110 del inventario ya registraban revisión humana completada y no se contabilizan de nuevo. La fila 113 corresponde a la Divina Misericordia, que conserva su excepción de estructura y queda fuera de esta auditoría estándar. La fila 114 (Espíritu Santo) pertenece al bloque siguiente.

### Nuestra Señora del Rosario de Andacollo — fila CSV 107

La ficha distingue correctamente el relato tradicional del origen de la devoción y los datos históricos relativos a la imagen actualmente venerada. Las fuentes eclesiales chilenas consultadas en esta revisión confirman que en 2026 se conmemoran 350 años de la llegada de la imagen y 125 años de su coronación canónica (26 de diciembre de 1901). La referencia a la llegada desde Lima en 1676 coincide con la ficha. Conviene precisar que el relato del hallazgo antiguo pertenece a la tradición y no debe presentarse como hecho documental. Las fuentes citadas en el JSON son pertinentes, pero la Arquidiócesis, el estudio patrimonial y el museo deben enlazarse a páginas o documentos específicos y no solo a portales generales. Las referencias bíblicas son globales y no se asignan a jornadas concretas; no hay citas diarias de escritos propios.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Fe | Caminar con María hacia Cristo | Por quienes atraviesan pruebas de fe. | Buena correspondencia; la ficha conserva el origen como tradición y enseña a distinguir memoria religiosa y prueba histórica. |
| 2 | Esperanza | Renovar la esperanza | Por quienes viven tristeza o incertidumbre. | Correspondencia temática adecuada; la reflexión y la acción mantienen el enfoque cristológico. |
| 3 | Perseverancia | Mantenerse en el camino | Por quienes están cansados o desanimados. | Correspondencia clara; el aprendizaje sobre el santuario como memoria comunitaria es pertinente. |
| 4 | Peregrinación | Caminar hacia Dios | Por los peregrinos que llegan a Andacollo. | Adecuada; verificar la fuente primaria del decreto de coronación y precisar su atribución a León XIII. |
| 5 | Familia | Caminar juntos | Por las familias chilenas. | Desajuste parcial: la historia y el aprendizaje se centran en los bailes religiosos y la expresión comunitaria; la intención familiar aparece principalmente en la oración y acción. |
| 6 | Caridad | Servir al hermano | Por pobres, enfermos y necesitados. | Correspondencia clara; el aprendizaje conecta la celebración con acogida y misericordia concreta. |
| 7 | Comunidad | Vivir la fe unidos | Por comunidades cristianas y bailes religiosos. | Correspondencia general adecuada; el texto histórico habla de fechas festivas, no desarrolla la historia concreta de la comunidad o de los bailes. |
| 8 | Confianza | Entregar nuestras preocupaciones | Por quienes atraviesan dificultades personales o familiares. | Correspondencia clara entre reflexión, intención, oración y acción. |
| 9 | Entrega | Poner nuestra vida en manos de Cristo | Por Chile, Andacollo y los devotos. | Cierre cristológico coherente; la conmemoración de 2026 está respaldada por fuentes eclesiales recientes. |

**Hallazgo:** novena globalmente coherente, con dos desajustes parciales en la relación entre relato histórico y tema diario (días 5 y 7). Completar enlaces directos y verificar documentalmente el decreto de coronación. Mantener la distinción entre tradición y documentación. Estado operativo: **Pendiente de auditoría**.

Fuentes externas cotejadas: [Santuario de Andacollo, 350 años de la Sagrada Imagen](https://santuarioyparroquiadeandacollo.wordpress.com/2026/09/07/37715/); [Iglesia.cl, 350 años de fe y devoción](https://iglesia.cl/50981-350-anos-de-fe-y-devocion-a-la-reina-de-la-montana.html); [Iglesia.cl, programa Fiesta Grande 2026 y 125 años de coronación](https://www.iglesia.cl/51456-andacollo-presento-el-programa-de-la-fiesta-grande-2026-que-conmemorara-los-125-anos-de-la-coronacion-canonica-de-la-virgen.html).

### Nuestra Señora del Perpetuo Socorro — fila CSV 111

La ficha presenta la devoción vinculada al icono bizantino y a la difusión redentorista. La documentación redentorista confirma que Pío IX confió el icono a la Congregación en 1865 y que su instalación solemne en la iglesia de San Alfonso tuvo lugar el 26 de abril de 1866. Por ello, es más preciso distinguir la entrega/confianza del icono (11 de diciembre de 1865, según fuentes redentoristas) de su reinstalación pública en 1866. La fecha devocional del 27 de junio está respaldada por fuentes redentoristas, pero no debe presentarse como solemnidad universal. El JSON enumera fuentes sin URL; deben añadirse enlaces directos a cada documento y especificarse autoría/fecha en la referencia de la USCCB. Las referencias bíblicas son globales, no diarias. No hay escritos propios citados.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Confianza | Acudir a María en la necesidad | Por quienes viven angustia, enfermedad o dificultades familiares. | Correspondencia clara y cristocéntrica. |
| 2 | Consuelo | Descubrir una Madre cercana | Por quienes se sienten solos o afligidos. | Adecuada; la reflexión evita prometer que la fe elimina el sufrimiento. |
| 3 | Fe | Mirar a Cristo con María | Por quienes atraviesan una crisis de fe. | Coherente; conviene que la fuente iconográfica citada explique los símbolos concretos del icono, no solo su difusión. |
| 4 | Perseverancia | No abandonar la oración | Por quienes están cansados de esperar o luchar. | Correspondencia clara; el aprendizaje es general y no depende de un dato histórico particular. |
| 5 | Misericordia | Aprender a pedir y ofrecer ayuda | Por enfermos, personas vulnerables y quienes necesitan perdón. | Correspondencia clara entre misericordia, intención y acción. |
| 6 | Esperanza | Caminar aun en tiempos difíciles | Por quienes enfrentan enfermedad, duelo, desempleo o incertidumbre. | Adecuada; el relato histórico es general y no aporta una fuente concreta para la afirmación sobre generaciones de devotos. |
| 7 | Familia | Poner el hogar bajo el cuidado de Dios | Por familias que atraviesan conflictos o dificultades. | Correspondencia pastoral adecuada; la referencia a María y la familia de Nazaret requiere anclaje bíblico explícito (Lc 2). |
| 8 | Servicio | Convertir la devoción en obras | Por quienes sirven en la Iglesia y atienden a los que sufren. | Correspondencia clara entre misión redentorista, servicio y acción. |
| 9 | Entrega | Permanecer junto a Cristo | Por todas las intenciones presentadas. | Cierre coherente y cristocéntrico. |

**Hallazgo:** buena coherencia temática diaria y lenguaje pastoral uniforme, aunque varias jornadas son formulaciones generales y no lecturas o escritos documentados. La ficha necesita enlaces bibliográficos directos, precisar la cronología 1865/1866 y asignar pasajes bíblicos por jornada si se pretende que funcionen como lecturas diarias. Estado operativo: **Pendiente de auditoría**.

Fuentes externas cotejadas: [Redentoristas de Canadá, historia del icono](https://www.redemptorists.ca/perpetual-help-icon); [RedemptoristTV, historia del icono](https://www.redemptorist.tv/history); [Redentoristas de Baltimore, devoción al Perpetuo Socorro](https://redemptorists.net/devotion-to-omph).

### Nuestra Señora de la Dulce Espera — fila CSV 112

La ficha presenta la advocación como una forma de contemplar a María durante la gestación de Jesús y la vincula con la Expectación del parto, tradicionalmente relacionada con el 18 de diciembre en algunos lugares. Es correcta la cautela de no atribuirle rango litúrgico universal. La audiencia general de Francisco del 14 de diciembre de 2022 sí emplea literalmente el título «Virgen de la Dulce Espera» y pide que María enseñe a velar y orar. El Ángelus del 22 de diciembre de 2024 desarrolla la visita a Isabel, la maternidad y el don de la vida, pero no usa ese título mariano; debe citarse como reflexión complementaria, no como fuente directa de la advocación. El registro diocesano de Neuquén requiere URL específica y datos de identificación. Las referencias bíblicas globales son pertinentes, pero no están distribuidas por jornada. No hay escritos propios diarios.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Esperanza | Esperar con María | Por quienes esperan una respuesta, un hijo, una recuperación o un nuevo comienzo. | Correspondencia clara; conviene evitar equiparar todas las situaciones de espera sin reconocer sus diferencias. |
| 2 | Confianza | Creer en la promesa | Por quienes enfrentan incertidumbre respecto al futuro. | Coherente con la Anunciación; añadir Lc 1,26-38 como lectura explícita del día. |
| 3 | Vida | Agradecer el don de la vida | Por madres, niños por nacer y familias en situaciones difíciles. | Correspondencia directa con la temática de la ficha; el texto debe conservar tono de acogida y acompañamiento pastoral, especialmente ante situaciones difíciles. |
| 4 | Paciencia | Aprender a esperar | Por quienes atraviesan tratamientos, embarazos difíciles, duelos o procesos prolongados. | Adecuada; la intención es más amplia que el relato de la gestación de María, pero la aplicación es coherente. |
| 5 | Familia | Cuidar la vida familiar | Por familias que esperan un hijo o atraviesan dificultades. | Correspondencia clara entre la espera de la Sagrada Familia y el cuidado cotidiano. |
| 6 | Oración | Velar y orar | Por quienes necesitan recuperar una vida de oración. | Correspondencia directa con la audiencia general de Francisco del 14-12-2022; la cita pontificia está resumida, no reproducida literalmente. |
| 7 | Servicio | Acompañar a las madres | Por madres solas, enfermas, necesitadas o preocupadas. | Coherente; el Ángelus del 22-12-2024 respalda la invitación a no ser indiferentes ante las madres embarazadas y a respetar la vida. |
| 8 | Alegría | Prepararse para recibir a Jesús | Por quienes necesitan recuperar la alegría y por familias que esperan un nacimiento. | Correspondencia clara con la preparación de Navidad y la Encarnación. |
| 9 | Entrega | Decir sí a la vida y a Dios | Por las intenciones de la novena y quienes esperan con fe. | Cierre coherente; conviene mantener la centralidad de la respuesta de María a Dios y no reducirla a una consigna temática. |

**Hallazgo:** coherencia diaria sólida y fuentes pontificias directas para los días 6 y 7. Completar el enlace específico de la fuente diocesana y asignar referencias bíblicas a cada jornada. La audiencia de 2022 es la fuente primaria para el título «Virgen de la Dulce Espera»; el Ángelus de 2024 es apoyo temático sobre maternidad y acogida. Estado operativo: **Pendiente de auditoría**.

Fuentes externas cotejadas: [Santa Sede, Audiencia general del 14 de diciembre de 2022](https://www.vatican.va/content/francesco/es/audiences/2022/documents/20221214-udienza-generale.html); [Santa Sede, Ángelus del 22 de diciembre de 2024](https://press.vatican.va/content/francesco/es/angelus/2024/documents/20241222-angelus.html).

**Balance del bloque 13:** tres novenas nuevas y 27 jornadas inspeccionadas. El avance acumulado pasa a **98/119 novenas (882/1.071 jornadas)**; restan **21 novenas (189 jornadas)**. Este avance es estructural y documental; no equivale a aprobación doctrinal, bibliográfica ni de derechos. No se modificaron JSON ni contenido visible de la PWA.


## Bloque 14 — filas CSV 114–119 (seis novenas nuevas)

Se inspeccionaron seis novenas estándar de la categoría Devociones: Espíritu Santo, Sagrado Corazón de Jesús, Divino Niño Jesús, Santos Arcángeles Miguel/Gabriel/Rafael, Señor de los Milagros de Buga y Señor de los Milagros del Perú. La fila 113 (Divina Misericordia) conserva su excepción de estructura protegida y no se incluye en el cómputo. La fila 120 (Novena de Aguinaldos) también queda excluida del cotejo estándar por su estructura tradicional protegida.

### Espíritu Santo — fila CSV 114

La novena está organizada alrededor de Pentecostés: el primer día presenta la espera de la promesa, los días 2–8 desarrollan los siete dones del Espíritu Santo y el día 9 conecta oración, María y misión. La secuencia es coherente con Hechos 1–2 y con el Catecismo, que enumera los siete dones en los nn. 1830–1831. Las nueve jornadas tienen referencias bíblicas explícitas y el textoNote identifica correctamente reflexiones, oraciones, intenciones y compromisos como adaptaciones originales de Amigos del Cielo, no como transcripción de la novena de la Conferencia Episcopal de Colombia. La fuente de la CEC aparece como referencia de contexto, no como atribución de los textos propios. No se detectan citas de santos o autores presentadas como literales.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | La promesa del Espíritu | Permanecer en oración y esperanza | Iglesia y quienes esperan una nueva luz. | Hechos 1,4-14 fundamenta directamente la espera en oración. |
| 2 | Don de sabiduría | Aprender a mirar la vida con Dios | Quienes necesitan tomar decisiones importantes. | Sabiduría 7,7-10 es pertinente; el aprendizaje distingue sabiduría de éxito o comodidad. |
| 3 | Don de entendimiento | Comprender la fe y la Palabra | Estudiantes, docentes, catequistas y buscadores de la fe. | Lucas 24,13-35 conecta comprensión de las Escrituras y encuentro con Cristo. |
| 4 | Don de ciencia | Reconocer a Dios en su creación | Ciencia, educación y cuidado de la creación. | Romanos 1,19-20 se relaciona con reconocer al Creador; evitar interpretaciones que opongan fe y ciencia. |
| 5 | Don de consejo | Discernir el camino correcto | Quienes toman decisiones familiares, profesionales o vocacionales. | Santiago 1,5-6 es adecuado para pedir sabiduría; la aplicación es coherente. |
| 6 | Don de fortaleza | Permanecer firmes en el bien | Quienes sufren pruebas. | 2 Corintios 12,9-10 corresponde a la fortaleza en la debilidad. |
| 7 | Don de piedad | Vivir como hijos y hermanos | Familias y comunidades necesitadas de ternura y unidad. | Romanos 8,14-17 ofrece anclaje directo en la filiación divina. |
| 8 | Don de temor de Dios | Vivir con reverencia y confianza | Quienes han perdido el sentido de Dios y quienes buscan vivir responsablemente. | Salmo 111,10 es pertinente; el texto aclara que temor de Dios no significa miedo servil. |
| 9 | María, oración y misión | Salir del Cenáculo para servir | Iglesia y quienes anuncian el Evangelio. | Hechos 2,1-11 ofrece un cierre adecuado en Pentecostés y misión. |

**Hallazgo:** secuencia bíblica y doctrinal sólida, con referencias individualizadas en las nueve jornadas y autoría propia declarada. Como mejora documental, enlazar la fuente de la Conferencia Episcopal de Colombia con una nota explícita sobre qué elementos se consultaron y cuáles son elaboración propia; revisar que los siete dones se nombren de forma idéntica a la traducción oficial del Catecismo utilizada. Estado operativo: **Pendiente de auditoría**.

Fuente oficial de contraste: [Catecismo de la Iglesia Católica, dones del Espíritu Santo, nn. 1830–1831](https://www.vatican.va/archive/catechism_sp/p3s1c1a7_sp.html). La lista del Catecismo incluye sabiduría, inteligencia, consejo, fortaleza, ciencia, piedad y temor de Dios.

### Sagrado Corazón de Jesús — fila CSV 115

La ficha ofrece una síntesis histórica equilibrada: distingue raíces antiguas de la devoción, el papel de san Juan Eudes, la contribución de santa Margarita María de Alacoque y la enseñanza de Pío XII en *Haurietis aquas*. La fuente de Vatican News confirma que Juan Eudes celebró la fiesta en 1672, que Margarita María contribuyó a su difusión y que Pío IX extendió la fiesta a la Iglesia universal en 1856. La fecha litúrgica móvil está correctamente formulada como el viernes posterior al Corpus Christi. Las nueve jornadas tienen pasajes bíblicos concretos y desarrollan amor, confianza, conversión, humildad, reparación, misericordia, Eucaristía, caridad y misión. El textoNote identifica el material diario como original de Amigos del Cielo.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | El amor de Cristo | Dejarse amar por Jesús | Personas solas, rechazadas o alejadas de Dios. | Romanos 5,5-8 conecta el amor de Dios con la entrega de Cristo. |
| 2 | La confianza | Descansar en el corazón de Cristo | Quienes viven ansiedad, incertidumbre o cansancio. | Mateo 11,28-30 es especialmente pertinente y coincide con el Evangelio litúrgico asociado a la solemnidad. |
| 3 | La conversión | Volver al corazón de Dios | Quienes desean volver a Dios o iniciar una nueva etapa. | Lucas 15,11-24 respalda el tema de conversión y misericordia. |
| 4 | La humildad | Aprender de un corazón manso | Familias y comunidades con tensiones. | Mateo 11,28-30 es adecuado; la aplicación al diálogo y la escucha es pastoral. |
| 5 | La reparación | Responder al mal con el bien | Personas heridas por violencia, injusticia o indiferencia. | Colosenses 3,12-15 fundamenta perdón y caridad; precisar en la catequesis que reparación no sustituye justicia ni protección. |
| 6 | La misericordia | Un corazón capaz de perdonar | Personas con conflictos y heridas. | Lucas 6,27-36 es pertinente; la oración evita confundir perdón con tolerar abusos. |
| 7 | La Eucaristía y la adoración | Permanecer cerca de Cristo | Quienes desean recuperar la oración y perseverar. | Juan 15,4-9 habla de permanecer en Cristo; el vínculo específico con la Eucaristía requiere apoyo litúrgico adicional si se desarrolla doctrinalmente. |
| 8 | La caridad | Llevar el amor de Cristo a los demás | Pobres, enfermos, solos y necesitados. | 1 Juan 4,7-12 respalda directamente el vínculo entre amor de Dios y amor fraterno. |
| 9 | Entrega y misión | Hacer del amor una forma de vida | Todas las intenciones y testigos del amor de Cristo. | Efesios 3,14-19 es coherente con la contemplación del amor de Cristo. |

**Hallazgo:** secuencia coherente, con base bíblica diaria y fuentes pontificias adecuadas. La ficha debe conservar la distinción entre el desarrollo histórico de la devoción y las revelaciones privadas atribuidas a Margarita María; no presentar estas últimas como doctrina obligatoria. Conviene añadir una fuente litúrgica primaria para el vínculo de la solemnidad con el Corpus Christi y un enlace directo a *Haurietis aquas* en español (ya incluido en el JSON). Estado operativo: **Pendiente de auditoría**.

Fuentes externas cotejadas: [Vatican News, Sagrado Corazón de Jesús](https://www.vaticannews.va/es/fiestas-liturgicas/sagrado-corazon-de-jesus.html); [Pío XII, *Haurietis aquas*](https://www.vatican.va/content/pius-xii/es/encyclicals/documents/hf_p-xii_enc_15051956_haurietis-aquas.html).

### Divino Niño Jesús — fila CSV 116

La ficha se refiere específicamente al Divino Niño Jesús del Santuario del 20 de Julio, Bogotá, y no a todas las representaciones o devociones al Niño Jesús. La cronología y la distinción de fechas son claras: el padre Juan del Rizzo llegó al sector en 1935; la construcción del templo comenzó en 1937 y fue inaugurado en 1942; la fiesta patronal del santuario se celebra el primer domingo de septiembre, mientras el 20 de julio corresponde al nombre del barrio. Visit Bogotá confirma esta diferencia y la fecha patronal. La novena tiene nueve pasajes bíblicos individualizados, desde el nacimiento y la infancia de Jesús hasta la vida familiar, el trabajo, la acogida de los niños y la misión. Los textos diarios se identifican como originales, no como reproducción de la novena del Santuario. Las fuentes institucionales son pertinentes; el enlace salesiano de memoria histórica es general y debe complementarse con una página o documento específico para la cronología.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Jesús, el Niño Salvador | Acercarnos a Jesús con confianza | Quienes necesitan recuperar la confianza y viven miedo o incertidumbre. | Lucas 2,10-14 es directo y cristocéntrico. |
| 2 | La pequeñez ante Dios | Aprender a hacerse pequeño | Quienes buscan humildad y sencillez. | Mateo 18,1-5 es adecuado; la aplicación no debe idealizar la vulnerabilidad infantil. |
| 3 | Crecer en sabiduría y gracia | Crecer por dentro | Niños, jóvenes y adultos en formación. | Lucas 2,40-52 es la referencia apropiada para el crecimiento de Jesús. |
| 4 | La familia de Nazaret | Hacer de la familia una escuela de amor | Familias con conflictos o dificultades. | Lucas 2,51-52 acompaña la temática, aunque puede añadirse un pasaje más directo sobre la vida familiar si se desea. |
| 5 | Nazaret y el trabajo | Santificar lo cotidiano | Trabajadores y quienes buscan empleo. | Colosenses 3,23-24 es pertinente para el trabajo realizado con responsabilidad. |
| 6 | Jesús y los pequeños | Cuidar a quienes necesitan más | Niños vulnerables y privados de oportunidades. | Marcos 10,13-16 ofrece correspondencia directa y fuerte. |
| 7 | Esperanza en la dificultad | Confiar cuando el camino se vuelve difícil | Familias desplazadas, niños en violencia y migrantes. | Mateo 2,13-15 presenta a la Sagrada Familia desplazada; la aplicación social es coherente. |
| 8 | Oración y vida interior | Guardar a Jesús en el corazón | Quienes buscan recuperar la vida espiritual. | Lucas 2,19 se relaciona con María que conserva los acontecimientos en su corazón. |
| 9 | Entrega y misión | Seguir caminando con Jesús | Todas las intenciones y una vida de fe y servicio. | Lucas 2,52 retoma el crecimiento de Jesús; el cierre podría fortalecerse con una referencia explícita a la misión discipular. |

**Hallazgo:** novena coherente y con buenas referencias bíblicas diarias. La ficha distingue correctamente la fiesta patronal del santuario del 20 de julio, que corresponde al barrio. Se debe precisar que la imagen bogotana tiene identidad propia y no afirmar sin matiz que simplemente es una modificación de la imagen de Praga: la fuente turística de Bogotá describe esa relación, pero conviene cotejarla con la documentación salesiana primaria. Estado operativo: **Pendiente de auditoría**.

Fuentes externas cotejadas: [Visit Bogotá, Santuario del Divino Niño Jesús del 20 de Julio](https://visitbogota.co/es/que-hacer-en-bogota/cultura/santuario-del-divino-nino-jesus-del-20-de-julio); [Alcaldía Local de San Cristóbal, Iglesia del 20 de Julio](https://sancristobal.gov.co/milocalidad/iglesia-del-20-julio).

### Santos Arcángeles Miguel, Gabriel y Rafael — fila CSV 117

La ficha distingue las misiones bíblicas de los tres arcángeles y mantiene la centralidad de Dios: Miguel como defensor frente al mal, Gabriel como mensajero de la Anunciación y Rafael como acompañante y enviado en el libro de Tobías. Es correcta la cautela de no tratar a los ángeles como divinidades ni como sustitutos de la providencia divina. La fiesta del 29 de septiembre está confirmada por la fuente del Estado de la Ciudad del Vaticano. Las nueve jornadas contienen referencias bíblicas explícitas y una progresión coherente: dos días dedicados a Miguel, dos a Gabriel, dos a Rafael, y tres de síntesis sobre servicio, discernimiento y misión. No se detectan atribuciones de citas textuales a santos o autores. La fuente del Directorio sobre la piedad popular es apropiada para el marco de la devoción.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | San Miguel: ¿Quién como Dios? | Permanecer firmes en la fe | Quienes viven miedo, tentación o pruebas de fe. | Apocalipsis 12,7-12 corresponde a la lucha simbólica contra el dragón; el texto evita literalizar la imagen. |
| 2 | San Miguel: servicio y protección | Defender el bien | Víctimas de violencia, abuso e injusticia. | Daniel 10,12-13 es pertinente; el aprendizaje orienta a protección, justicia y paz, no a violencia. |
| 3 | San Gabriel: escuchar a Dios | Abrir el corazón a la palabra | Quienes necesitan discernir una etapa de vida. | Lucas 1,26-38 es referencia directa a la Anunciación. |
| 4 | San Gabriel: anunciar la salvación | Llevar buenas noticias | Evangelizadores, catequistas y comunicadores. | Lucas 1,30-33 respalda el anuncio del nacimiento de Jesús; aplicación comunicativa coherente. |
| 5 | San Rafael: caminar acompañado | No caminar solos | Viajeros, migrantes y personas solas. | Tobías 5,4-17 corresponde al acompañamiento de Tobías; revisar la numeración según la edición bíblica utilizada. |
| 6 | San Rafael: cuidado y sanación | Acompañar al que sufre | Enfermos, cuidadores y familias. | Tobías 11,7-15 corresponde a la sanación de Tobit; el texto evita prometer curaciones automáticas. |
| 7 | Los tres arcángeles: obedecer y servir | Poner los dones al servicio de Dios | Personas con responsabilidades en Iglesia, familia, trabajo y sociedad. | Hebreos 1,14 es pertinente para el servicio de los ángeles. |
| 8 | Protección y discernimiento | Elegir el camino del bien | Personas que toman decisiones, especialmente jóvenes. | Salmo 91,11-12 es adecuado; el aprendizaje evita interpretarlo como garantía de ausencia de peligros. |
| 9 | Misión y alabanza | Servir con esperanza | Todas las intenciones y una vida de servicio. | Juan 1,47-51 ofrece una imagen de los ángeles vinculada al Hijo del hombre; cierre teocéntrico. |

**Hallazgo:** novena consistente, con fuentes oficiales y referencias bíblicas diarias. La formulación del día 1 debe conservar la explicación de que Apocalipsis usa lenguaje simbólico; no convertir el combate en una invitación a combatir personas. Verificar la numeración de Tobías según la traducción bíblica adoptada y mantener el rango litúrgico como Fiesta, no solemnidad. Estado operativo: **Pendiente de auditoría**.

Fuentes externas cotejadas: [Estado de la Ciudad del Vaticano, 29 de septiembre: Arcángeles Miguel, Gabriel y Rafael](https://www.vaticanstate.va/es/component/content/article/29-de-septiembre-arcangeles-miguel-gabriel-y-rafael.html); [Directorio sobre la piedad popular y la liturgia](https://press.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_sp.html).

### Señor de los Milagros de Buga — fila CSV 118

La ficha presenta el origen de la devoción como tradición recogida por la Conferencia Episcopal de Colombia, sin afirmar que todos los detalles del relato estén demostrados documentalmente. La novena se centra en Cristo crucificado y despliega nueve temas: contemplación, conversión, misericordia, perdón, sufrimiento, esperanza, caridad, peregrinación y entrega. Las nueve jornadas tienen referencias bíblicas explícitas. Sin embargo, a diferencia de las demás fichas revisadas en este bloque, los objetos diarios no contienen los apartados de historia/devoción y aprendizaje que aparecen en otras novenas; la ficha conserva reflexión, intención, oración, acción y Biblia. Esto es una diferencia estructural que debe cotejarse con el esquema editorial esperado, no corregirse automáticamente en esta fase. La fecha del 14 de septiembre coincide con la Exaltación de la Santa Cruz; la celebración local de Buga debe describirse como tal, sin atribuir a la advocación un rango litúrgico universal independiente. Las fuentes citadas incluyen un PDF de la Conferencia Episcopal y documentos sobre la experiencia redentorista; falta una fuente primaria local del Santuario que detalle la fiesta y el rango de su celebración.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Contemplar a Cristo crucificado | Mirar la cruz con fe | Quienes necesitan renovar su fe. | Juan 19,16-30 es central y directamente pertinente. |
| 2 | La conversión del corazón | Comenzar una vida nueva | Quienes desean regresar a Dios. | Marcos 1,14-15 corresponde a conversión y fe en el Evangelio. |
| 3 | La misericordia recibida | Confiar en el perdón de Dios | Quienes cargan con culpa o heridas. | Lucas 15,11-24 es adecuado para el perdón del Padre. |
| 4 | Perdonar como discípulos | Romper el círculo de la ofensa | Familias y personas en conflicto. | Mateo 18,21-35 es pertinente; mantener la precisión de que perdonar no significa tolerar abusos. |
| 5 | La cruz y el sufrimiento | Acompañar al que sufre | Enfermos, personas en duelo y quienes sufren. | Isaías 53,3-5 es adecuado; la acción pastoral evita respuestas simplistas. |
| 6 | Esperanza en la prueba | No perder la confianza | Personas con dificultades económicas, enfermedad o duelo. | Romanos 8,31-39 sostiene la esperanza en el amor de Cristo. |
| 7 | La fe que se convierte en caridad | Amar a Cristo en los hermanos | Pobres, solos, enfermos y necesitados. | Mateo 25,35-40 relaciona directamente el servicio con Cristo. |
| 8 | Peregrinar hacia Cristo | Caminar con esperanza | Peregrinos y quienes buscan un nuevo comienzo. | Hebreos 12,1-3 respalda perseverancia y camino de fe. |
| 9 | La cruz como camino de entrega | Vivir una fe que transforma | Todas las intenciones y frutos de conversión y caridad. | Gálatas 2,19-20 ofrece un cierre cristológico. |

**Hallazgo:** coherencia temática y bíblica sólida, con una diferencia de estructura diaria que debe quedar señalada. Completar fuentes directas del Santuario de Buga y confirmar el uso local del 14 de septiembre. No trasladar automáticamente el rango de la Exaltación de la Santa Cruz a la advocación. Estado operativo: **Pendiente de auditoría**.

Fuente documental principal indicada en el JSON: [Conferencia Episcopal de Colombia, Notas de Actualidad Litúrgica n.º 74](https://www.cec.org.co/sites/default/files/Notas-ACTUALIDAD-LIT%C3%9ARGICA-74.pdf).

### Señor de los Milagros del Perú — fila CSV 119

La ficha distingue el origen histórico de la pintura de los relatos tradicionales sobre los terremotos y el crecimiento de la devoción. La Biblioteca Nacional del Perú confirma que existe registro de la imagen desde 1651, que el culto público fue autorizado en 1671 y que la primera misa en la ermita se celebró el 14 de septiembre de ese año; también documenta la procesión iniciada tras el terremoto de 1687. Esto aconseja revisar la narración del JSON: afirma que la pintura fue realizada en 1651, pero debe atribuirse a la tradición la autoría y el origen concreto, mientras que 1651 es la fecha de registro histórico citada por la BNP. La novena está bien diferenciada de la de Buga: aunque ambas comparten un itinerario cristológico, los temas y referencias diarias no son una copia literal. Las nueve jornadas peruanas incluyen referencias bíblicas individualizadas. La nota de la ficha acierta al no extender automáticamente a todo el Perú el rango de solemnidad que se atribuye al calendario de Lima. La fuente de la Biblioteca Nacional del Perú es un complemento importante que aún no aparece en el JSON.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Mirar a Cristo crucificado | Una mirada que transforma | Quienes necesitan renovar su fe. | Juan 19,16-30 es pertinente; el aprendizaje centra la devoción en Cristo y no en el objeto. |
| 2 | Conversión del corazón | Volver al camino | Quienes desean regresar a Dios. | Marcos 1,14-15 es adecuado; la historia debe distinguir tradición y registro histórico. |
| 3 | Misericordia de Dios | Confiar en el perdón | Quienes cargan con culpa, vergüenza o heridas. | Lucas 15,11-24 corresponde directamente. |
| 4 | Reconciliación | Perdonar y reconstruir | Familias y comunidades afectadas por conflictos. | Mateo 5,23-24 es pertinente; el aprendizaje añade prudencia y límites ante el daño. |
| 5 | Cristo cercano al que sufre | Acompañar con compasión | Enfermos, personas en duelo y quienes sufren. | Mateo 25,35-40 conecta el servicio con Cristo; la historia de hermandades y peregrinos es pertinente. |
| 6 | Esperanza en la prueba | Caminar sin rendirse | Personas con incertidumbre, dificultades económicas, enfermedad o duelo. | Romanos 8,31-39 es adecuado y la reflexión evita prometer soluciones inmediatas. |
| 7 | Fe que se hace servicio | Servir al hermano | Pobres, solos, enfermos y necesitados. | Santiago 2,14-17 ofrece correspondencia directa entre fe y obras. |
| 8 | Caminar como pueblo | Una fe que une | Perú, familias, comunidades y quienes trabajan por la paz. | Efesios 4,1-6 es adecuado para unidad y bien común. |
| 9 | Entrega y misión | Después de la novena, seguir caminando | Todas las intenciones y frutos de conversión, esperanza y caridad. | Mateo 28,18-20 es un cierre claro de envío misionero. |

**Hallazgo:** novena coherente y con referencias bíblicas diarias. Reforzar el aparato histórico con la Biblioteca Nacional del Perú, que distingue el registro de la imagen en 1651 de la tradición sobre su autoría y recoge hitos posteriores de culto público. Mantener la precisión del rango local de la fecha del 28 de octubre: no generalizarlo a todo el país sin calendario diocesano que lo respalde. Estado operativo: **Pendiente de auditoría**.

Fuentes externas cotejadas: [Biblioteca Nacional del Perú, materiales referentes al Señor de los Milagros](https://www.bnp.gob.pe/bnp-atesora-materiales-referentes-al-senor-de-los-milagros/); [Conferencia Episcopal Peruana, historia y devoción](https://noticias.iglesia.org.pe/senor-de-los-milagros-una-historia-de-fe-y-devocion/).

**Balance del bloque 14:** seis novenas nuevas y 54 jornadas inspeccionadas. El avance acumulado pasa a **104/119 novenas (936/1.071 jornadas)**; restan **15 novenas (135 jornadas)**. Se excluyen del cómputo estándar la Divina Misericordia y la Novena de Aguinaldos por sus estructuras protegidas. Este avance es estructural y documental; no equivale a aprobación doctrinal, bibliográfica ni de derechos. No se modificaron JSON ni contenido visible de la PWA.


## Revisión complementaria — Santo Niño de Atocha (fila CSV 121; fuera del denominador estándar)

La ficha de Santo Niño de Atocha figura como incorporación nueva en el inventario, con revisión editorial y fuentes pendientes. Se inspeccionaron sus nueve jornadas para dejar una primera evaluación documental, pero **no se suma a las 119 novenas estándar ni a las 1.071 jornadas** del indicador del PR #243. La Novena de Aguinaldos (fila 120) continúa excluida por su estructura tradicional protegida.

La ficha se refiere específicamente a la devoción vinculada al Santuario de Plateros, en Fresnillo, Zacatecas, México. El JSON atribuye al INAH la documentación de la relación histórica con Nuestra Señora de Atocha y del desarrollo de la imagen del Niño peregrino. La investigación académica de Anna María Fernández Poncela aporta una segunda fuente pertinente para estudiar origen, función y actualidad de la devoción. Los relatos de auxilios a viajeros, personas privadas de libertad, mineros y enfermos se identifican correctamente como tradición devocional, no como hechos históricos individualmente demostrados. La fecha del 25 de diciembre debe mantenerse como celebración tradicional de la devoción, sin presentarla como fiesta litúrgica universal propia de esta advocación.

Las nueve jornadas tienen referencias bíblicas explícitas y los textos se presentan como composición original de Amigos del Cielo. No se detectan citas literales atribuidas a autores o santos. El itinerario es temáticamente coherente y conecta la imagen del Niño peregrino con la infancia de Jesús, el camino, la hospitalidad, la libertad, el cuidado de enfermos, el trabajo digno, la familia, la caridad y el seguimiento de Cristo.

| Día | Tema | Título | Intención | Observación del cotejo |
|---:|---|---|---|---|
| 1 | Jesús se hace pequeño | Acoger la sencillez de Jesús | Niños en pobreza, abandono o vulnerabilidad. | Lucas 2,1-7 corresponde directamente al nacimiento de Jesús; aplicación a la humildad y al cuidado de los pequeños es adecuada. |
| 2 | Jesús, compañero del camino | Caminar con confianza | Viajeros, peregrinos y personas en caminos difíciles. | Lucas 24,13-35 respalda la imagen de Cristo que acompaña; la aplicación no promete ausencia de dificultades. |
| 3 | La hospitalidad | Reconocer a Cristo en quien llega | Migrantes, desplazados y familias separadas. | Mateo 25,35-40 ofrece relación directa entre acogida al forastero y servicio a Cristo. |
| 4 | La libertad y la dignidad | No perder la esperanza en la prueba | Personas privadas de libertad, sus familias y quienes buscan justicia. | Lucas 4,16-21 es pertinente; se evita idealizar la privación de libertad y se mantiene la dignidad humana. |
| 5 | El cuidado de los enfermos | Acompañar el sufrimiento | Enfermos, cuidadores y personal sanitario. | Marcos 1,29-34 corresponde a la cercanía de Jesús con los enfermos; se evita prometer curación automática. |
| 6 | El sustento y el trabajo | Confiar y trabajar con dignidad | Trabajadores, mineros, jornaleros y personas sin empleo. | Mateo 6,25-34 respalda confianza en la providencia; la reflexión aclara que confiar no reemplaza el trabajo ni la responsabilidad. |
| 7 | La familia que espera | Sostener los vínculos del amor | Familias separadas por distancia, migración, conflictos o enfermedad. | Lucas 15,20-24 es adecuado para la misericordia y el reencuentro; la aplicación familiar es pastoral. |
| 8 | La caridad que se hace servicio | Ser ayuda para el prójimo | Servidores de peregrinos, pobres, migrantes, enfermos y vulnerables. | Lucas 10,30-37 conecta directamente compasión y acción concreta. |
| 9 | Seguir a Jesús por el camino del Evangelio | Continuar el camino con fe | Perseverancia en la fe y quienes necesitan esperanza. | Juan 14,1-6 es un cierre cristológico claro; la imagen de peregrino queda subordinada al seguimiento de Cristo. |

**Hallazgo:** estructura diaria completa y coherente, con nueve pasajes bíblicos individualizados, intenciones y acciones relacionadas, y autoría original declarada. La principal tarea pendiente es completar la verificación bibliográfica de la cronología concreta de la imagen y del desarrollo de la devoción en Plateros, con páginas específicas del INAH y contraste con el estudio académico. Revisar también si la fecha del 25 de diciembre es una celebración local documentada o una fecha devocional tradicional más amplia; no elevarla a rango litúrgico. Estado operativo: **Pendiente de auditoría editorial y bibliográfica**.

Fuentes citadas en la ficha: [INAH, Santuario de Plateros](https://lugares.inah.gob.mx/es/node/4649); [Anna María Fernández Poncela, “El santo Niño de Atocha: origen, función y actualidad”, Cuicuilco / INAH](https://revistas.inah.gob.mx/index.php/cuicuilco/article/view/386); [Catecismo de la Iglesia Católica, misterios de la infancia y vida oculta de Jesús](https://www.vatican.va/archive/catechism_sp/p122a3p3_sp.html).

**Nota de cómputo:** esta revisión complementaria no altera el balance de la auditoría estándar: **104/119 novenas y 936/1.071 jornadas**, con 15 novenas estándar pendientes. Santo Niño de Atocha queda registrado como ficha adicional fuera del denominador; no se modificó su JSON ni el contenido visible de la PWA.


## Bloque complementario — San Pío de Pietrelcina (fila CSV 10)

Se inspeccionó el archivo data/san-pio-de-pietrelcina.json de main (blob 43d32efba471aaaa2703aea9f5e2ad88b80f5a1e) y el servicio js/services/acompanamientoEspiritualService.js (blob 6e9215f236598ec4ae3093c8866e0db67dff6d64). La ficha contiene nueve jornadas completas con tema, título, reflexión, intención, oración y acción; no contiene un objeto days[].bible ni referencias bíblicas diarias estructuradas. El servicio genera, en ausencia de fragmento propio disponible, una lectura pontificia mediante coincidencias de palabras clave entre nombre, tema, título, reflexión, aprendizaje e intención. Por tanto, el texto visible no está almacenado en el JSON y debe auditarse como resultado dinámico, no como ausencia de lectura.

### Cotejo de las nueve jornadas

| Día | Tema | Título | Intención | Lectura dinámica que selecciona el servicio | Observación |
|---:|---|---|---|---|---|
| 1 | Los comienzos | Una llamada desde la juventud | Jóvenes que buscan descubrir su vocación y propósito. | Christus vivit, §2 (Francisco) | Correspondencia general con vocación y juventud. La frase seleccionada requiere cotejo literal de la traducción y su contexto; no sustituye una lectura bíblica sobre discernimiento. |
| 2 | La formación | Aprender a obedecer | Religiosos, religiosas y personas que viven compromisos de servicio. | Evangelii gaudium, §198 (Francisco) | La selección resulta débil: la coincidencia por servicio no desarrolla de manera directa formación, obediencia ni vida consagrada. |
| 3 | La oración | Un hombre que quería rezar | Quienes desean recuperar una vida de oración y cercanía con Dios. | Spe salvi, §33 (Benedicto XVI; cita a san Agustín) | Correspondencia temática directa con oración; verificar el texto exacto y atribución compuesta, pues el servicio identifica al Papa Benedicto XVI citando a san Agustín. |
| 4 | La reconciliación | El confesionario como lugar de misericordia | Quienes necesitan reconciliarse con Dios, consigo mismos o con otras personas. | Evangelii gaudium, §1 (Francisco) | Relación general con conversión y misericordia, pero la selección no aborda específicamente el sacramento de la Reconciliación ni la reparación interpersonal. |
| 5 | Los enfermos | Ver a Cristo en quien sufre | Enfermos, cuidadores, médicos, enfermeros y trabajadores de la salud. | Dilexi te, §120 (León XIV) | Correspondencia parcial: el texto trata la caridad hacia quienes están lejos o excluidos; la intención sanitaria necesita una fuente más directa sobre cuidado de enfermos y dignidad. |
| 6 | Los estigmas y la cruz | Unirse a Cristo en la prueba | Personas que atraviesan sufrimientos prolongados, pérdidas o situaciones que no comprenden. | Spe salvi, §48 (Benedicto XVI) | Pertinente para esperanza en el sufrimiento, aunque no desarrolla por sí sola la teología de la cruz ni permite afirmar el origen sobrenatural de los estigmas. |
| 7 | La humildad | No buscar el protagonismo | Personas con responsabilidades que necesitan servir sin buscar protagonismo. | Laudato si', §65 (Francisco) | La selección se activa por dignidad/respeto/justicia/verdad/integridad y no por humildad; su correspondencia con el tema es débil. |
| 8 | La Eucaristía | Cristo en el centro | Quienes participan en la Eucaristía y desean profundizar su vida de fe. | Spe salvi, §33 (Benedicto XVI; cita a san Agustín) | La selección vuelve a tratar la oración, no la Eucaristía. Requiere fuente litúrgica o magisterial específica sobre la centralidad eucarística. |
| 9 | El legado | Oración, reconciliación y servicio | Todas las personas y situaciones presentadas durante la novena. | Dilexi te, §120 (León XIV) | La caridad es pertinente al servicio, pero no recoge el conjunto de oración, reconciliación y cuidado de enfermos. |

**Hallazgo:** el contenido dinámico se presenta en las nueve jornadas, pero la selección automática por palabras clave no garantiza correspondencia específica. Se detectan desajustes claros en los días 2, 7 y 8, y correspondencias parciales en 4, 5 y 9. Los días 1, 3 y 6 muestran una relación temática más directa, todavía sujeta a cotejo de la cita y la traducción. No se asigna B/C/D/E definitiva porque esta revisión inspeccionó la selección del servicio y las referencias declaradas, pero no cotejó todavía cada pasaje completo en su edición oficial ni los derechos de reproducción.

La historia de la ficha contiene cautelas útiles: no reduce la vida del santo a los estigmas, menciona el discernimiento eclesial y sitúa en el centro la Eucaristía, la Reconciliación, la oración y el servicio a los enfermos. Conviene revisar la distribución de contenidos biográficos en las jornadas 4–6: el día 4, titulado sobre el confesionario, narra los estigmas; el día 5, dedicado a los enfermos, desarrolla principalmente el ministerio de confesión; y el día 6, sobre estigmas y cruz, relata las investigaciones eclesiales. La secuencia no es plenamente congruente entre título y apartado biográfico, aunque el aprendizaje y la intención de los días 4 y 5 sí recuperan sus respectivos temas. Esta observación no autoriza a cambiar los textos originales en esta fase.

Fuentes consignadas en el JSON: [Santa Sede, biografía para la canonización](https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20020616_padre-pio_sp.html); [Juan Pablo II, homilía de canonización (2002)](https://www.vatican.va/content/john-paul-ii/es/homilies/2002/documents/hf_jp-ii_hom_20020616_padre-pio.html); [Juan Pablo II, homilía de beatificación (1999)](https://www.vatican.va/content/john-paul-ii/es/homilies/1999/documents/hf_jp-ii_hom_02051999_padre-pio.html); [Santa Sede, visita pastoral de 2018](https://press.vatican.va/content/salastampa/es/bollettino/pubblico/2018/03/17/pio.html); [Arquidiócesis de Bogotá, Padre Pío de Pietrelcina](https://www.arquibogota.org.co/centro-de-informacion/articulos/padre-pio-de-pietrelcina-23-de-septiembre).

**Nota de control:** esta entrada documenta una revisión complementaria de San Pío de Pietrelcina. No se cambia el total acumulado de 104/119 hasta reconciliar el denominador con el inventario y los bloques anteriores; tampoco se modifica el JSON ni el servicio de acompañamiento.

## Fase 2 — Cotejo literal de «Lectura y reflexión del día»

### Regla de avance y control

Esta fase es independiente del avance estructural de los bloques 1–14. Cada jornada se considera cotejada solo cuando se han inspeccionado el texto que realmente renderiza la PWA, la referencia completa, su correspondencia con tema/intención y la fuente primaria o edición identificable. Una referencia bíblica sin transcripción, una cita sin localización o una reflexión genérica no se consideran verificación suficiente.

Registrar por separado:
- **Estructura inspeccionada:** tema, título, intención, reflexión, oración y campos presentes.
- **Lectura literal cotejada:** texto visible, fuente, localización, fidelidad de transcripción, traducción/edición y adecuación temática.
- **Derechos:** dominio público de la obra original no implica dominio público de una traducción o edición moderna.
- **Resultado:** conservar, completar, corregir transcripción, sustituir o dejar pendiente; no editar el JSON durante esta auditoría.

**Estado de esta fase:** en curso, sin porcentaje cerrado todavía. La revisión preliminar de San José no se cuenta como novena integralmente aprobada. El avance estructural previo de 104/119 se conserva íntegro como antecedente y no se repite.

### Cotejo literal — San José (san-jose)

**Fuente inspeccionada:** data/san-jose.json en main, blob 0d2b5379616a539cd61851eca700d8260835a1a8. La ficha contiene nueve pasajes bíblicos transcritos de la traducción de Félix Torres Amat (edición histórica indicada como 1836), además de una pregunta de reflexión original para cada jornada. Se cotejaron las transcripciones con los textos de Mateo y Lucas publicados en Wikisource, identificados allí como edición de 1836 de Félix Torres Amat. La referencia y la traducción están declaradas en cada objeto days[].bible.

| Día | Lectura actual | Cotejo literal y correspondencia | Resultado operativo |
|---:|---|---|---|
| 1 | Mateo 1,19 | La transcripción coincide con el texto de Torres Amat. El versículo identifica a José como justo y recoge su decisión de no exponer públicamente a María. La pregunta sobre verdad, prudencia y misericordia corresponde al pasaje y a la intención por quienes deben decidir en conflictos. | Conservar. Verificación textual y temática satisfactoria. |
| 2 | Mateo 1,20 | El pasaje coincide sustancialmente con la edición cotejada; la ficha usa «á María» donde la transcripción consultada presenta «a María», diferencia ortográfica menor que debe uniformarse si se adopta transcripción diplomática estricta. El llamado a José y la misión que recibe corresponden al tema vocacional. | Conservar con normalización ortográfica coherente; no cambiar el sentido. |
| 3 | Mateo 1,24 | La transcripción coincide con la edición consultada. Presenta la respuesta concreta de José después del sueño; es adecuada para obediencia y acción. | Conservar. Verificación textual y temática satisfactoria. |
| 4 | Lucas 2,7 | La transcripción coincide con la edición consultada. El texto relata el nacimiento y la falta de lugar en el alojamiento, pero no menciona explícitamente a José ni describe una acción suya de acogida. La relación con el tema «La acogida» es indirecta y debe explicitarse como contexto de la Sagrada Familia, no atribuir al versículo una acción que no narra. | Parcial: conservar solo si la reflexión explica el contexto; considerar un pasaje complementario más directo sobre acogida/protección. |
| 5 | Mateo 2,14 | La transcripción coincide con la edición consultada. El versículo presenta a José tomando al niño y a su madre y huyendo a Egipto; corresponde directamente a protección y desplazamiento. | Conservar. Verificación textual y temática satisfactoria. |
| 6 | Lucas 2,51-52 | La transcripción coincide sustancialmente con la edición consultada. El texto reúne la vuelta a Nazaret, la obediencia de Jesús a sus padres y su crecimiento. Es pertinente para la vida cotidiana y la familia; la mención de María conservando las cosas en su corazón debe mantenerse atribuida a María, no a José. | Conservar con atribución explícita y fidelidad al texto. |
| 7 | Mateo 13,55 | La transcripción coincide con la edición consultada. La pregunta de los habitantes de Nazaret identifica a Jesús como hijo del artesano/carpintero. Es una referencia indirecta al oficio de José, suficiente para introducir el trabajo, pero no desarrolla por sí sola la dignidad laboral ni las condiciones de los trabajadores. | Parcial: añadir un texto bíblico o magisterial complementario específico sobre trabajo digno, sin atribuirlo a Mateo 13,55. |
| 8 | Lucas 2,19 | La transcripción coincide con la edición consultada. El versículo se refiere expresamente a María, no a José. La nota de la ficha ya advierte correctamente esta distinción y presenta el pasaje como marco contemplativo de la familia, no como palabra/acción josefina. La relación con silencio y contemplación es válida, aunque indirecta respecto de José. | Conservar con la nota aclaratoria actual; no atribuir el versículo a José. |
| 9 | Lucas 2,16 | La transcripción coincide con la edición consultada. El versículo describe a los pastores encontrando a María, José y al Niño. La escena sitúa a José en la Sagrada Familia, pero no desarrolla por sí misma la intercesión ni la esperanza. La pregunta final es original y funciona como examen de vida tras la novena. | Parcial: conservar como cierre narrativo y complementar la reflexión con una fuente explícita sobre confianza/esperanza en Dios. |

**Conclusión de San José:** las nueve referencias y transcripciones se cotejaron con la edición histórica identificada. No se detectaron citas inventadas ni errores sustanciales de transcripción en esta muestra. Sí hay correspondencias indirectas en los días 4, 7, 8 y 9; la nota del día 8 evita una atribución incorrecta a José. Las preguntas de reflexión son formulaciones editoriales de Amigos del Cielo, no citas atribuidas. No se recomienda sustituir pasajes automáticamente: los complementos deben seleccionarse y verificarse en una siguiente etapa editorial.

**Fuentes primarias de cotejo:**
- Félix Torres Amat, La Sagrada Biblia, edición histórica de 1836, Evangelio según san Mateo, especialmente Mt 1,19-24; 2,14; 13,55: https://es.wikisource.org/wiki/La_Sagrada_Biblia_(XIII)/Mateo
- Félix Torres Amat, La Sagrada Biblia, edición histórica de 1836, Evangelio según san Lucas, especialmente Lc 2,7.16.19.51-52: https://es.wikisource.org/wiki/La_Sagrada_Biblia_(XIII)/Lucas
- Francisco, Patris corde (2020), nn. 1–2, para contraste contextual de la figura de José y los relatos evangélicos: https://www.vatican.va/content/francesco/es/apost_letters/documents/papa-francesco-lettera-ap_20201208_patris-corde.html

**No se modificó** data/san-jose.json, las preguntas de reflexión ni el contenido visible de la PWA. Este registro documenta el cotejo; cualquier ajuste editorial se tramitará después de completar la revisión de fuentes y derechos.


## Alcance editorial corregido — no reiniciar la auditoría

La fase de frases y lecturas no reemplaza ni invalida los bloques estructurales 1–14. Debe reutilizar todos sus hallazgos, incluidas las correcciones de repeticiones que ya se documentaron en las auditorías de catálogo (por ejemplo, aprendizajes/acciones repetidos en Santa María la Antigua, Copacabana, Caacupé, Altagracia, Treinta y Tres y otros lotes). No volver a contar esas novenas como si no se hubieran inspeccionado.

### Qué debe cotejarse por cada novena

1. **Texto realmente visible:** recuperar el contenido del JSON y todo lo que el renderizador añade desde servicios dinámicos. No basta con leer únicamente `days[].bible`.
2. **Frases y reflexiones:** detectar duplicados exactos y casi duplicados dentro de una novena y entre novenas; marcar fórmulas genéricas que podrían intercambiarse sin cambiar el sentido.
3. **Pertinencia diaria:** comprobar que la frase, lectura, explicación y pregunta correspondan al santo/advocación/devoción y al tema e intención específicos de cada uno de los nueve días.
4. **Atribución y fidelidad:** distinguir cita literal, paráfrasis, síntesis editorial y texto original de Amigos del Cielo. Toda cita literal necesita fuente, obra/documento, localización y edición/traducción.
5. **Decisión editorial:** conservar; conservar con precisión; reubicar; reemplazar; o redactar texto original. Cuando se recomiende reemplazo, proponer texto alternativo y su fuente/atribución, sin aplicarlo aún al JSON en esta fase.
6. **Control de repetición transversal:** construir un índice de frases normalizadas para identificar reutilizaciones entre novenas y evitar que una misma reflexión genérica se asigne a múltiples días sin una razón pastoral concreta.

### Hallazgo transversal confirmado en el renderizador

En `main`, `js/services/lecturasBiblicasService.js` (blob `25205cbf6b030dce748db146ac0eed95853b0d36`) contiene una colección de lecturas genéricas seleccionadas por coincidencia de palabras clave. El mapa `LECTURAS_POR_SANTO` aporta una lectura específica únicamente cuando `dia.day === 1`; para los demás días, el servicio busca una coincidencia genérica y, si no encuentra ninguna, recurre a Juan 15,1-11. Por tanto, la lectura que aparece en pantalla puede no estar almacenada en el JSON y puede repetirse o no corresponder con la intención particular de la jornada. Este mecanismo debe auditarse como parte de cada novena y no debe confundirse con nueve lecturas individualizadas.

También debe cotejarse `js/services/acompanamientoEspiritualService.js`, que selecciona fragmentos pontificios/escritos mediante palabras clave. Los resultados dinámicos se registran por día, incluyendo el texto exacto seleccionado, autor, documento, numeral, URL y correspondencia con la intención. Una coincidencia de palabras clave no constituye por sí misma una correspondencia editorial.

### Estado de San José en esta fase

El apunte anterior de nueve referencias bíblicas de San José queda clasificado como **revisión preliminar de referencias**, no como novena completamente cotejada. No se debe usar para inflar el indicador de cierre. Falta comparar las frases de reflexión entre sí y con el resto del catálogo, inspeccionar las lecturas dinámicas que renderiza la PWA y confirmar las fuentes externas de cada pasaje. No se invalida la inspección estructural previa de San José ni se borra ningún hallazgo anterior.

### Regla de preservación

No modificar JSON, servicios ni contenido visible hasta completar el cotejo documental de las novenas y presentar un conjunto de cambios respaldado. Al terminar, las propuestas de reemplazo deben conservar la intención espiritual original y evitar atribuciones inventadas, repeticiones o citas sin localización verificable.


## 12. Fase 2 — cotejo textual por lotes

### Lote 1: San Martín de Porres, San Pedro Claver, San Camilo de Lelis y San Carlo Acutis

Fecha: 29 de diciembre de 2026. Se inspeccionaron los campos estáticos de las 36 jornadas. No se considera cerrada ninguna de las cuatro novenas: falta mapear la salida exacta de los servicios dinámicos, verificar fuentes primarias, traducciones y derechos, y resolver las propuestas editoriales.

| Novena | JSON en main — blob SHA |
|---|---|
| San Martín de Porres | data/san-martin-de-porres.json — 8400c86164f53fea58e1ab8d15b3314a78516c1d |
| San Pedro Claver | data/san-pedro-claver.json — 156721eccfcb73846b7b18920eb2ef6de9f752c4 |
| San Camilo de Lelis | data/san-camilo-de-lelis.json — 4760789a8b98cba4115dbd84e507a4289e814f27 |
| San Carlo Acutis | data/san-carlo-acutis.json — 3fe49fcabb9f13af750fb17ef786b2b86c3bb380 |

#### Registro de los 36 días: tema, título, intención y reflexión

| Novena | Día | Tema / título | Intención exacta | Reflexión actual |
|---|---:|---|---|---|
| San Martín de Porres | 1 | Los comienzos — Una vida marcada por las diferencias | Por familias y personas que enfrentan dificultades económicas o sociales. | ¿Qué circunstancia de mi vida puedo convertir en una oportunidad para servir? |
| San Martín de Porres | 2 | El trabajo — Los dones puestos al servicio | Por trabajadores, aprendices y quienes buscan empleo digno. | ¿Qué conocimiento u oficio puedo poner al servicio de otra persona? |
| San Martín de Porres | 3 | La vocación — Entrar al convento para servir | Por quienes buscan su vocación y por religiosos y religiosas. | ¿Qué responsabilidad sencilla estoy llamado a cumplir mejor? |
| San Martín de Porres | 4 | La escoba — La humildad de servir en lo pequeño | Por quienes realizan trabajos humildes y necesarios para la vida de otros. | ¿Me cuesta realizar tareas que no reciben reconocimiento? |
| San Martín de Porres | 5 | Los enfermos — Cuidar al que sufre | Por enfermos, cuidadores, médicos, enfermeros y trabajadores de la salud. | ¿Cómo reacciono ante las necesidades de una persona enferma o vulnerable? |
| San Martín de Porres | 6 | Sin distinciones — Reconocer la dignidad de todos | Por quienes sufren racismo, discriminación o exclusión. | ¿Qué prejuicio necesito revisar en mi manera de tratar a los demás? |
| San Martín de Porres | 7 | Reconciliación — Unir lo que estaba dividido | Por familias y comunidades que viven conflictos o divisiones. | ¿Hay una relación en la que puedo dar hoy un primer paso hacia la paz? |
| San Martín de Porres | 8 | La oración — Servir desde una vida interior | Por quienes sirven a los demás y necesitan fortaleza interior. | ¿Qué lugar ocupa la oración en mi manera de servir? |
| San Martín de Porres | 9 | El legado — Una caridad que permanece | Por todas las personas presentadas durante estos nueve días y por quienes necesitan ayuda. | ¿Qué forma concreta de servicio quiero mantener después de esta novena? |
| San Pedro Claver | 1 | Los comienzos — Una vocación que fue tomando forma | Por quienes buscan descubrir su vocación y el sentido de su vida. | ¿Qué experiencias y personas han ayudado a orientar mi vida hacia el bien? |
| San Pedro Claver | 2 | La llamada a servir — Dejar que la fe oriente las decisiones | Por quienes deben tomar decisiones importantes sobre su futuro. | ¿Qué decisión concreta puedo orientar hoy hacia el servicio de los demás? |
| San Pedro Claver | 3 | Cartagena — Encontrarse con una realidad que interpela | Por quienes viven situaciones de abandono, exclusión o sufrimiento. | ¿A qué sufrimiento cercano me estoy acostumbrando sin detenerme a ayudar? |
| San Pedro Claver | 4 | La dignidad — Ver a la persona antes que la condición | Por quienes sufren discriminación, racismo o desprecio. | ¿Cómo trato a las personas que tienen menos oportunidades o que son diferentes de mí? |
| San Pedro Claver | 5 | Servir con las manos — La caridad también se vuelve acción | Por enfermos, heridos, cuidadores y personas que sufren. | ¿Qué puedo hacer hoy para aliviar de manera concreta una necesidad? |
| San Pedro Claver | 6 | Fe y acompañamiento — Anunciar a Cristo con paciencia | Por misioneros, catequistas, sacerdotes y personas que acompañan procesos de fe. | ¿Cómo puedo compartir mi fe sin imponerla y mostrando primero respeto y servicio? |
| San Pedro Claver | 7 | Valentía ante la injusticia — No permanecer indiferente | Por quienes sufren abusos, explotación o formas de esclavitud contemporánea. | ¿Ante qué situación de injusticia o maltrato puedo actuar de forma responsable y prudente? |
| San Pedro Claver | 8 | Perseverar — Servir durante años sin abandonar la misión | Por quienes sirven durante largos períodos en contextos difíciles. | ¿Qué compromiso bueno necesito retomar o sostener aunque no vea resultados inmediatos? |
| San Pedro Claver | 9 | Una vida entregada — La caridad que permanece | Por quienes necesitan recuperar la esperanza y por nuestra intención particular. | ¿Qué huella quiero dejar en las personas que encuentro cada día? |
| San Camilo de Lelis | 1 | Los comienzos — Una vida que necesitaba un nuevo rumbo | Por quienes desean superar hábitos que les hacen daño. | ¿Qué aspecto de mi vida necesita hoy un cambio de dirección? |
| San Camilo de Lelis | 2 | La conversión — Cuando una decisión cambia la vida | Por quienes buscan una nueva oportunidad. | ¿Creo que es posible cambiar, incluso después de haber cometido errores? |
| San Camilo de Lelis | 3 | El hospital — Una herida que se convirtió en experiencia de servicio | Por los enfermos y por quienes se sienten solos durante una enfermedad. | ¿Cómo cambia mi manera de mirar el sufrimiento cuando me acerco realmente a quien lo vive? |
| San Camilo de Lelis | 4 | La misericordia — Cuidar a la persona, no solo la enfermedad | Por cuidadores, médicos, enfermeros y familiares. | ¿Escucho realmente a las personas cuando necesitan ayuda o intento resolverlo todo rápidamente? |
| San Camilo de Lelis | 5 | Servir con competencia — La caridad también exige responsabilidad | Por profesionales y estudiantes del área de la salud. | ¿Qué conocimiento o habilidad necesito mejorar para servir mejor a los demás? |
| San Camilo de Lelis | 6 | El enfermo como hermano — Descubrir a Cristo en quien sufre | Por enfermos, personas mayores, personas con discapacidad y quienes sufren abandono. | ¿A quién me cuesta mirar con paciencia o compasión? |
| San Camilo de Lelis | 7 | La cruz — Una vida sostenida por Cristo | Por quienes viven enfermedades graves o prolongadas. | ¿Qué hago cuando una situación de sufrimiento supera lo que puedo solucionar? |
| San Camilo de Lelis | 8 | La perseverancia — Servir incluso cuando cuesta | Por quienes cuidan durante largos períodos a un familiar enfermo. | ¿Qué compromiso de cuidado necesito sostener aunque me resulte difícil? |
| San Camilo de Lelis | 9 | Una misión que continúa — Servir a Cristo en quien sufre | Por todos los enfermos, sus familias y quienes trabajan por su cuidado. | ¿Qué puedo hacer para que mi manera de cuidar a otros sea más humana y constante? |
| San Carlo Acutis | 1 | Los comienzos — Una fe que creció desde la infancia | Por los niños y jóvenes que están descubriendo la fe. | ¿Qué lugar ocupa Dios en mis actividades cotidianas? |
| San Carlo Acutis | 2 | La Eucaristía — Jesús en el centro | Por quienes desean acercarse nuevamente a la Eucaristía. | ¿Cómo vivo la Eucaristía: como costumbre, obligación o encuentro con Jesús? |
| San Carlo Acutis | 3 | La oración — Una amistad que se cultiva | Por quienes tienen dificultades para encontrar un espacio de silencio y oración. | ¿Qué momento del día puedo reservar para estar en silencio ante Dios? |
| San Carlo Acutis | 4 | La tecnología — Usar los talentos para el bien | Por jóvenes y familias que buscan un uso equilibrado de internet y las redes. | ¿La manera en que uso la tecnología me ayuda a crecer o me distrae de lo importante? |
| San Carlo Acutis | 5 | La evangelización — Comunicar la fe con los medios de nuestro tiempo | Por quienes anuncian el Evangelio en internet y en los medios de comunicación. | ¿Cómo puedo comunicar mis convicciones sin imponerlas y con respeto hacia los demás? |
| San Carlo Acutis | 6 | La caridad — La fe se vuelve concreta | Por las personas pobres, solas o que necesitan ayuda. | ¿A quién puedo ayudar hoy de una manera concreta y discreta? |
| San Carlo Acutis | 7 | La conversión — Mirar hacia Dios | Por quienes desean dejar atrás un hábito o conducta que les hace daño. | ¿Qué necesito reconocer, corregir o entregar a Dios? |
| San Carlo Acutis | 8 | La enfermedad — Amar también en medio de la prueba | Por los enfermos, sus familias y quienes atraviesan tratamientos difíciles. | ¿Dónde necesito hoy una esperanza que vaya más allá de mis circunstancias? |
| San Carlo Acutis | 9 | La santidad cotidiana — Hacer de la vida una obra de amor | Por los jóvenes de todo el mundo y por nuestra propia vocación a la santidad. | ¿Qué cambio concreto puedo mantener después de terminar esta novena? |

#### Aprendizajes actuales: hallazgos y correspondencia

- **San Martín de Porres:** los aprendizajes de los días 3, 6, 7 y 8 presentan desajustes. Día 3 repite dignidad/discriminación en lugar de desarrollar vocación y obediencia; día 6 trata organización de ayuda sin abordar directamente racismo y exclusión; día 7 introduce cautela sobre tradiciones extraordinarias en lugar de desarrollar reconciliación; día 8 trata memoria comunitaria y exclusión, no oración. Propuesta: reemplazar o reubicar esos cuatro aprendizajes con material específico y fuentes documentadas. Días 1, 2, 4, 5 y 9: correspondencia razonable, pendiente de cotejo de fuentes y lectura visible.
- **San Pedro Claver:** los nueve aprendizajes se corresponden en términos generales con vocación, servicio, compasión, dignidad, caridad, evangelización, justicia, perseverancia y legado. No hay bloque de escritos propios en el JSON.
- **San Camilo de Lelis:** secuencia coherente desde conversión hasta cuidado competente y perseverancia. Mantener la precisión de que la oración acompaña, pero no sustituye atención sanitaria profesional. No hay bloque de escritos propios en el JSON.
- **San Carlo Acutis:** secuencia coherente con infancia, Eucaristía, oración, tecnología, evangelización digital, caridad, conversión, enfermedad y santidad cotidiana. No hay bloque de escritos propios en el JSON; verificar datos biográficos y no convertir frases populares en citas del santo sin fuente primaria.

#### Duplicados y semejanzas entre estas novenas

- San Pedro Claver día 5 («La caridad cristiana puede expresarse mediante acciones sencillas y concretas») y San Carlo Acutis día 6 («La fe puede expresarse en gestos sencillos de servicio...») son próximos semánticamente, aunque no literales. Particularizar el segundo al testimonio documentado de Carlo o mantenerlo como síntesis editorial claramente reconocida.
- San Camilo día 5 («La caridad responsable también requiere preparación y competencia») y San Carlo día 4 (tecnología al servicio de las personas y fines buenos) comparten la estructura conceptual de poner capacidades al servicio; semejanza leve.
- San Pedro Claver día 8 y San Camilo día 8 comparten perseverancia en el servicio/cuidado. Es una coincidencia temática legítima, pero el texto dinámico no debe duplicarse sin justificación.
- Las preguntas de reflexión son formulaciones editoriales, no citas literales atribuidas a los santos.

#### Lecturas y acompañamiento dinámicos

Las cuatro fichas carecen de bloque escritos del santo. En consecuencia, el acompañamiento espiritual recurre al selector de fragmentos pontificios por palabras clave. Este método no garantiza adecuación a la intención concreta de cada jornada. El servicio bíblico usa la lectura específica de cada santo solo en el día 1; para los días 2–9 selecciona una lectura genérica por palabras clave o el fallback Juan 15,1-11. Aún falta calcular y registrar el resultado exacto de ambos servicios para cada una de las 36 jornadas y cotejarlo con el texto fuente oficial.

#### Estado de lote

San Martín: desajuste parcial preliminar en aprendizajes 3, 6, 7 y 8. San Pedro Claver, San Camilo y San Carlo: correspondencia estática general adecuada. Las cuatro permanecen **Cotejo parcial — no cerradas**; no se asignan aún categorías B/C/D/E definitivas porque no se ha verificado la lectura visible completa ni su fuente.



### Lote 2: San Cayetano, San Expedito, San José Gregorio Hernández y San Judas Tadeo

Fecha: 29 de diciembre de 2026. Se cotejaron los 36 días de los cuatro JSON de main. SHA de origen: San Cayetano 2c9520aa51f28cab3f7b691093f4d6f3838452b9; San Expedito 9e238e83ad09700a9ffc8065ff5fac00a903700c; San José Gregorio Hernández bcc65f1cced7d1499301dd697b92c8d402bbb80b; San Judas Tadeo 26a7a8249ab5b44a70e145420a93a9aa7e5d2c53. El lote no se cierra: las salidas dinámicas, fuentes, ediciones/traducciones y derechos siguen pendientes.

| Novena | Día | Tema — título | Intención exacta | Reflexión actual |
|---|---:|---|---|---|
| San Cayetano | 1 | Los comienzos — Una vocación nacida en tiempos difíciles | Por quienes buscan descubrir su vocación y propósito. | ¿Cómo puedo poner mis capacidades al servicio de algo que vaya más allá de mi propio beneficio? |
| San Cayetano | 2 | La renovación interior — Cambiar desde el corazón | Por quienes desean corregir un camino y comenzar de nuevo. | ¿Qué aspecto de mi vida necesita una renovación sincera? |
| San Cayetano | 3 | La pobreza evangélica — Soltar seguridades para confiar en Dios | Por quienes viven incertidumbre económica y necesitan esperanza. | ¿Qué seguridad material o preocupación ocupa demasiado espacio en mi corazón? |
| San Cayetano | 4 | Los Teatinos — Una comunidad para servir | Por nuestras familias, comunidades y grupos de servicio. | ¿Cómo puedo contribuir a que mi familia, comunidad o grupo sea un espacio de servicio y apoyo? |
| San Cayetano | 5 | La caridad — Acercarse a quien necesita ayuda | Por las personas pobres, enfermas o abandonadas. | ¿Qué necesidad cercana estoy viendo pero todavía no he atendido? |
| San Cayetano | 6 | El trabajo y el pan — Pedir trabajo también es pedir dignidad | Por quienes buscan empleo y por las familias que dependen de un trabajo para sostenerse. | ¿Cómo puedo valorar y respetar el trabajo de otras personas, especialmente el de quienes realizan labores poco reconocidas? |
| San Cayetano | 7 | La Providencia — Confiar sin dejar de actuar | Por quienes viven angustia ante necesidades económicas o familiares. | ¿Qué preocupación necesito poner hoy en manos de Dios mientras hago responsablemente lo que sí puedo hacer? |
| San Cayetano | 8 | El servicio — Buscar primero el Reino de Dios | Por quienes dedican su vida al servicio de los demás. | ¿Qué puedo hacer para que mi fe se traduzca en una ayuda concreta a los demás? |
| San Cayetano | 9 | La perseverancia — Una vida entregada hasta el final | Por quienes necesitan perseverancia para afrontar sus dificultades y por nuestra propia fidelidad a Dios. | ¿Qué compromiso de servicio, fe o responsabilidad quiero mantener después de terminar esta novena? |
| San Expedito | 1 | La urgencia — Reconocer lo que no puede seguir esperando | Por quienes enfrentan una necesidad urgente. | ¿Qué asunto importante estoy evitando o aplazando sin una razón válida? |
| San Expedito | 2 | Hoy — Hodie: comenzar sin aplazar | Por quienes necesitan valentía para tomar una decisión responsable. | ¿Qué buena decisión sé que debo tomar y sigo retrasando? |
| San Expedito | 3 | La disciplina — Vencer la postergación | Por quienes necesitan recuperar orden y disciplina. | ¿Qué hábito de postergación está afectando mi vida? |
| San Expedito | 4 | El trabajo — Responder con responsabilidad | Por quienes buscan empleo y por quienes atraviesan dificultades en su trabajo. | ¿Qué paso concreto puedo dar para mejorar mi situación laboral? |
| San Expedito | 5 | El estudio — Cumplir hoy con nuestros deberes | Por estudiantes que enfrentan exámenes, tareas o decisiones sobre su futuro. | ¿Qué responsabilidad académica necesito atender antes de distraerme con otras cosas? |
| San Expedito | 6 | Las causas justas — Actuar sin perder la prudencia | Por quienes enfrentan procesos, conflictos o situaciones en las que necesitan justicia. | ¿Estoy buscando solamente que se resuelva mi problema o también procuro actuar justamente con los demás? |
| San Expedito | 7 | La familia — Atender lo importante en casa | Por las familias que atraviesan dificultades. | ¿Qué relación necesita hoy una conversación, una disculpa o un gesto de cuidado? |
| San Expedito | 8 | La valentía — Dar el paso que corresponde | Por quienes necesitan valor para enfrentar una situación difícil. | ¿Qué acción correcta estoy evitando por miedo? |
| San Expedito | 9 | El compromiso — No dejar para mañana el bien posible | Por nuestra propia fidelidad al bien que Dios nos invita a realizar. | ¿Qué compromiso concreto voy a comenzar hoy y mantener después de esta novena? |
| San José Gregorio Hernández | 1 | La fe recibida — Una vida guiada por la caridad | Por nuestras familias y por quienes nos han enseñado a vivir con fe y generosidad. | ¿Qué personas han ayudado a formar mi manera de vivir la fe y de tratar a los demás? |
| San José Gregorio Hernández | 2 | La vocación — Descubrir cómo servir | Por quienes buscan descubrir su vocación y por quienes desean trabajar con sentido. | ¿Cómo puedo convertir mi estudio, trabajo u oficio en una forma concreta de servir? |
| San José Gregorio Hernández | 3 | La ciencia — Buscar la verdad para servir mejor | Por estudiantes, investigadores, docentes y profesionales que buscan la verdad con responsabilidad. | ¿Estoy aprovechando mis oportunidades de estudio y formación para crecer y aportar algo bueno? |
| San José Gregorio Hernández | 4 | Los pobres — Ver a Cristo en quien necesita ayuda | Por las personas que viven en pobreza, soledad o necesidad. | ¿Qué necesidad concreta de una persona cercana puedo atender hoy? |
| San José Gregorio Hernández | 5 | Los enfermos — Acompañar el sufrimiento | Por los enfermos y por quienes los cuidan día tras día. | ¿Hay alguien que necesite hoy más mi presencia y escucha que mis consejos? |
| San José Gregorio Hernández | 6 | La oración — Unir trabajo y vida interior | Por quienes desean recuperar o profundizar su vida de oración. | ¿Qué lugar ocupa realmente Dios en medio de mis responsabilidades diarias? |
| San José Gregorio Hernández | 7 | La paz — Ofrecer la vida por la paz | Por la paz en nuestras familias, comunidades y países. | ¿Qué conflicto cercano necesita de mí una actitud diferente para comenzar a sanar? |
| San José Gregorio Hernández | 8 | La fidelidad — Servir hasta el final | Por quienes sirven a otros y necesitan fortaleza para perseverar. | ¿Qué compromiso de servicio necesito asumir con mayor constancia? |
| San José Gregorio Hernández | 9 | El legado — Fe, ciencia y caridad | Por la intención particular con la que realizamos esta novena y por nuestra fidelidad al bien que podemos hacer. | Después de esta novena, ¿qué don, conocimiento o responsabilidad quiero poner más claramente al servicio de los demás? |
| San Judas Tadeo | 1 | La llamada — Ser elegido para seguir a Cristo | Por quienes buscan descubrir su vocación y su camino de vida. | ¿Qué significa para mí seguir a Jesús en las circunstancias concretas de mi vida? |
| San Judas Tadeo | 2 | Una pregunta — Buscar comprender la voluntad de Dios | Por quienes atraviesan dudas, incertidumbre o decisiones difíciles. | ¿Qué pregunta importante necesito presentar a Dios en lugar de quedarme solo con mi preocupación? |
| San Judas Tadeo | 3 | La presencia de Dios — Dejar que Cristo habite en nosotros | Por quienes desean recuperar una vida de oración y cercanía con Dios. | ¿Qué espacio real estoy dejando en mi día para escuchar a Dios? |
| San Judas Tadeo | 4 | La fe — Permanecer firmes | Por quienes atraviesan crisis de fe o desean volver a acercarse a Dios. | ¿Qué práctica concreta puede ayudarme a fortalecer mi fe? |
| San Judas Tadeo | 5 | La esperanza — Cuando una situación parece imposible | Por quienes atraviesan situaciones que consideran especialmente difíciles. | ¿Qué situación estoy considerando sin salida y necesito entregar a Dios mientras busco caminos concretos? |
| San Judas Tadeo | 6 | El servicio — La fe que se convierte en ayuda | Por quienes viven en necesidad, soledad o sufrimiento. | ¿Quién necesita hoy de mi ayuda más que de mis palabras? |
| San Judas Tadeo | 7 | El martirio — Permanecer fiel hasta el final | Por quienes sufren persecución o dificultades por causa de su fe. | ¿Qué convicción buena necesito defender con mayor coherencia, sin perder el respeto por los demás? |
| San Judas Tadeo | 8 | La intercesión — Presentar nuestras necesidades a Dios | Por nuestra intención particular y por quienes necesitan ayuda para afrontar una dificultad. | ¿Estoy buscando solamente una solución inmediata o también estoy dispuesto a recibir orientación y hacer mi parte? |
| San Judas Tadeo | 9 | La perseverancia — Seguir esperando y haciendo el bien | Por la intención particular con la que realizo esta novena y por nuestra perseverancia en la fe. | ¿Qué compromiso quiero mantener después de terminar esta novena, incluso si mi situación todavía no ha cambiado? |

#### Diagnóstico de aprendizajes y adecuación

- **San Cayetano:** los días 1, 2, 4, 5, 7 y 9 presentan relación razonable con sus temas. Los días 3 y 6 son más generales: el día 3 habla de vida espiritual cotidiana sin desarrollar suficientemente pobreza evangélica; el día 6 se desplaza hacia adaptación del servicio, no al trabajo digno. El día 8 se titula «Buscar primero el Reino de Dios», pero el aprendizaje habla de perseverancia, cansancio y límites: desajuste temático que debe corregirse. Prioridad de revisión: días 3, 6 y 8.
- **San Expedito:** los aprendizajes de los días 1, 2 y 3 son notas metodológicas sobre documentación, tradiciones e iconografía, no reflexiones espirituales que respondan a urgencia, decisión y disciplina. Día 7 introduce peregrinación sin relación suficiente con familia. Días 4, 5, 6, 8 y 9 tienen correspondencia más clara. Prioridad alta de reemplazo: días 1, 2, 3 y 7. Las cautelas históricas deben trasladarse a la sección documental, no ocupar la meditación del día.
- **San José Gregorio Hernández:** secuencia consistente y bien particularizada en familia, vocación, ciencia, servicio a los pobres, medicina, oración, paz y fidelidad. Conviene respaldar con fuentes primarias la integración de fe, ciencia y profesión médica, y no presentar síntesis editoriales como citas del santo.
- **San Judas Tadeo:** secuencia temática consistente. El día 7 requiere especial cuidado histórico: el martirio de Judas Tadeo y los detalles de su muerte pertenecen a tradición hagiográfica, no deben formularse como hechos documentados con certeza si la fuente no lo permite. La carta canónica de Judas no debe atribuirse sin matices al apóstol. Los aprendizajes son síntesis editoriales, no citas textuales.

#### Duplicados y semejanzas transversales con el lote 1

- San Cayetano día 5 («La caridad no es solo un sentimiento: se organiza, reconoce necesidades y busca respuestas concretas») se aproxima a los aprendizajes de San Pedro Claver día 5 y San Carlo Acutis día 6. Hay repetición semántica de la fórmula «caridad/fe que se vuelve acción». Requiere particularización por el testimonio histórico de cada santo.
- San Cayetano día 8 tiene un aprendizaje sobre perseverancia y límites que se parece a San Camilo día 8, pero está desalineado con el tema «El servicio». Se debe reemplazar por una reflexión centrada en servicio comunitario y Reino de Dios.
- San Expedito día 9 comparte con San Judas Tadeo día 9 la estructura de compromiso posterior a la novena y perseverancia. La idea es legítima, pero conviene diferenciar el énfasis: prontitud para hacer el bien en Expedito; perseverancia confiada en Judas Tadeo.
- San José Gregorio día 2 y San Cayetano día 1 comparten vocación y uso de capacidades para servir; similitud temática moderada, no duplicado literal.
- No se identifican en los campos revisados citas literales atribuidas a estos cuatro santos.

#### Acompañamiento y lectura bíblica dinámica

Ninguna de las cuatro fichas incorpora un bloque escritos que permita seleccionar automáticamente fragmentos de sus obras. El acompañamiento visible recurre al banco pontificio y a su selector por palabras clave. La lectura bíblica específica del santo, si existe en el servicio, solo se utiliza en el día 1; los días 2–9 pasan por coincidencias genéricas o por Juan 15,1-11. Se debe extraer y verificar el resultado concreto por jornada antes de asignar categoría editorial o aprobar una fuente.

#### Estado del lote

San Cayetano: revisión parcial, con desajustes prioritarios en días 3, 6 y 8. San Expedito: revisión parcial, con desajustes prioritarios en días 1, 2, 3 y 7. San José Gregorio Hernández y San Judas Tadeo: coherencia estática general, con verificaciones históricas y de fuentes pendientes. Las cuatro permanecen **Cotejo parcial — no cerradas**. No se asignan todavía categorías B/C/D/E definitivas.
