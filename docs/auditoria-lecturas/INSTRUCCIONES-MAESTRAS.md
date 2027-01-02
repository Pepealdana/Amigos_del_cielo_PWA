# Instrucciones maestras — Auditoría de lecturas y reflexiones

> **Documento rector del trabajo.** Leer este archivo antes de investigar, redactar, modificar la matriz o integrar contenido en la aplicación. Complementa, pero no sustituye, el `README.md`, el `schema-matriz.json` ni `CONTROL-DE-CALIDAD.md`.

## 1. Objetivo

Construir una selección editorial, documental y espiritualmente pertinente de lecturas/citas, reflexiones originales y preguntas de oración para cada jornada de las novenas de **Amigos del Cielo**. El trabajo debe ser verificable, trazable, coherente con la identidad católica de la aplicación y sostenible entre conversaciones.

La matriz es el registro central de auditoría y trazabilidad. El contenido que consume la PWA sigue residiendo en los JSON de `data/` hasta que cada cambio aprobado se integre allí. **Editar la matriz no actualiza por sí solo la aplicación.**

## 2. Alcance y orden inalterable

- Inventario de referencia: **119 novenas ordinarias, 9 jornadas cada una: 1.071 registros**.
- Excepciones fuera de este esquema ordinario: `divina-misericordia` y `novena-de-aguinaldos`. No forzarles esta estructura.
- Orden de recorrido de catálogos: `data/catalog/santos.json`, `beatos.json`, `maria.json`, `devociones.json`, en ese orden y respetando exactamente el orden interno de `items`.
- No ordenar alfabéticamente, no reconstruir el orden de memoria y no inferirlo a partir de conversaciones.
- El primer elemento del inventario confirmado es San José (`san-jose`); el último es Santo Niño de Atocha (`santo-nino-de-atocha`). Antes de cada lote, verificar el catálogo y la matriz reales.
- Cada novena tiene nueve días. No marcar una novena como terminada si falta una sola jornada.

## 3. Fuentes de verdad y precedencia

**Regla de continuidad entre chats:** nunca retomar el trabajo desde el resumen de una conversación ni desde un porcentaje recordado. Antes de cada sesión se debe consultar GitHub en la rama de trabajo y leer, como mínimo, `ESTADO-ACTUAL.md`, `INSTRUCCIONES-MAESTRAS.md`, `CONTROL-DE-CALIDAD.md`, `README.md`, `schema-matriz.json` y `matriz-lecturas.csv`. La matriz maestra es el registro operativo de estados por jornada; la bitácora es el índice del estado y de la siguiente tarea. El comando de recuperación está en `COMANDO-CONTINUIDAD-NUEVO-CHAT.md`.

**No confiar en datos de contexto que contradigan los archivos actuales de GitHub.** Al comenzar y cerrar una sesión, registrar la rama, el último commit y el SHA de la matriz. Si no se puede leer GitHub, no editar ni afirmar avance; pedir que se restablezca acceso o trabajar solo con evidencia local identificada, sin sobrescribir la rama.



Consultar siempre los archivos actuales del repositorio; no confiar en copias antiguas del chat.

1. **Catálogos maestros**: determinan identidad, categoría y orden de las novenas.
2. **JSON vigente de cada novena** (`data/<sourceFile>`): fuente de verdad para tema, título, intención y estructura actualmente publicada de cada día.
3. **Matriz** (`docs/auditoria-lecturas/matriz-lecturas.csv`): registro de auditoría, procedencia, decisiones, estados y trazabilidad de cada jornada.
4. **Registro de fuentes** (`fuentes.json`): fichas reutilizables de fuentes consultadas y sus datos bibliográficos/derechos.
5. **Este documento**: reglas permanentes del procedimiento.
6. **Bitácora** (`ESTADO-ACTUAL.md`): fotografía operativa de dónde continuar; debe contrastarse con GitHub antes de actuar.

Si hay discrepancias entre la bitácora y GitHub, prevalecen los archivos, commits, ramas y estados reales de GitHub. Si la matriz y un JSON discrepan en tema, título o intención, no sobrescribir a ciegas: cotejar el JSON vigente, documentar la discrepancia y corregir la matriz mediante commit.

**Distinción obligatoria de intenciones:** para la columna `intencion_dia`, la fuente es `days[n].intention` del JSON, porque es la intención que se muestra dentro de la jornada diaria. El arreglo raíz `intentions[]` alimenta una sección general independiente («Intenciones»); no debe asignarse a los días por su posición ni copiarse en `intencion_dia`. Si ambos datos difieren, conservarlos diferenciados y documentar la relación en `observaciones`.

## 4. Criterios de selección de citas

- Buscar primero escritos auténticos del santo o beato cuando existan y sean pertinentes a la jornada.
- Utilizar fuentes oficiales de la Iglesia, documentos pontificios, encíclicas, homilías, documentos de conferencias episcopales, otros santos o Biblia católica cuando sean la fuente más adecuada.
- En advocaciones marianas, investigar la historia, tradición y espiritualidad propias de esa advocación. No reutilizar frases marianas genéricas como sustituto de investigación específica.
- No forzar una cita del titular de la novena si no hay una fuente fiable. Se puede seleccionar una fuente alternativa, pero debe explicarse la relación concreta en `justificacion_relevancia`.
- La cita debe corresponder al tema e intención reales del día, no solo al tema general de la novena.
- Distinguir expresamente cita textual, paráfrasis editorial, tradición devocional y dato histórico. No presentar una tradición como hecho histórico probado ni atribuir palabras ajenas a un santo.
- No utilizar frases de redes sociales, recopilaciones de citas sin referencias, páginas de frases o atribuciones populares no confirmadas como evidencia suficiente.
- No inventar citas, títulos de obras, números de capítulo, páginas, fechas, URL, traducciones ni datos bibliográficos.
- Si no se puede verificar la literalidad, autoría y ubicación de una cita, no publicarla como cita textual. Marcarla `no_verificable` o descartarla y buscar otra.



### Prioridad de escritos propios del titular de la novena

- Antes de seleccionar una fuente externa, investigar si el santo o beato dejó escritos auténticos: cartas, diarios, tratados, homilías, reglas, documentos u otros textos conservados y atribuidos con respaldo académico o eclesial.
- Si existen, priorizarlos cuando el fragmento sea pertinente al tema y a la intención concreta de la jornada. Registrar edición, obra, ubicación, autenticidad y derechos; no basta con que una frase circule atribuida al santo.
- Si no existen escritos propios conocidos o no se conserva una fuente verificable, dejar constancia expresa de esa ausencia. No fabricar frases en primera persona ni atribuir al santo palabras de terceros.
- En el caso de San José, los Evangelios canónicos no conservan discursos ni escritos suyos. Por tanto, no se buscarán ni publicarán supuestas frases pronunciadas o escritas por él. Se recurrirá a los relatos evangélicos y, cuando sea útil, a documentos eclesiales posteriores que hablen de su figura, identificando correctamente a sus autores.
- La ausencia de escritos propios no impide una auditoría sólida: la fuente alternativa debe ser primaria u oficial, pertinente y verificable.

## 5. Verificación documental y trazabilidad

Para cada cita registrar, cuando corresponda:

- Tipo de fuente, autor, obra y ubicación precisa (capítulo, sección, párrafo, número, página u otra localización estable).
- Texto literal cotejado con la fuente, sin modernizar ni alterar silenciosamente su redacción; o paráfrasis editorial original fiel al pasaje, identificada expresamente como tal y nunca presentada como palabras literales del autor.
- Procedencia breve y comprensible para mostrar debajo de la cita en la aplicación.
- Edición o traducción exacta, especialmente en textos bíblicos.
- URL directa y fecha de consulta/verificación.
- Nivel de fuente y estado de derechos.
- Contexto suficiente para evitar una interpretación engañosa.
- Razón concreta por la que la cita sirve a la jornada.

Priorizar fuente primaria u oficial. Cuando se use una fuente secundaria, debe ser fiable, identificable y trazable, y debe explicarse por qué no se pudo consultar una fuente primaria. Una URL por sí sola no prueba autenticidad.

## 6. Biblia y doctrina católica — regla obligatoria de traducción

**La única edición bíblica autorizada como fuente para las citas bíblicas de esta auditoría y de Amigos del Cielo es _El libro del Pueblo de Dios_ (traducción argentina, 1990), en la versión consultada en el sitio oficial del Vaticano: https://www.vatican.va/archive/ESL0506/_INDEX.HTM?hl=es-CO.**

Reglas obligatorias:

- **Nunca utilizar Reina-Valera**, en ninguna edición, como fuente para citas bíblicas de la aplicación o de la matriz.
- **No utilizar Torres Amat** como fuente para las nuevas citas ni conservarla como traducción de referencia de esta auditoría.
- No alternar traducciones bíblicas según conveniencia ni sustituir una versión por otra sin autorización expresa del usuario.
- Todas las nuevas citas bíblicas deben cotejarse literalmente con _El libro del Pueblo de Dios_ (traducción argentina, 1990), usando la referencia exacta del pasaje.
- En la matriz, registrar en `edicion_o_traduccion` el nombre de esta edición. En `procedencia_texto` identificar la edición y el pasaje; conservar la URL directa de la fuente consultada y la fecha de verificación.
- Cuando una novena ya contenga una cita bíblica procedente de Reina-Valera o Torres Amat, esa cita queda **pendiente de sustitución**. Durante la auditoría de la jornada se debe buscar el pasaje correspondiente en _El libro del Pueblo de Dios_, cotejar su pertinencia y literalidad, evaluar los derechos de esa edición y reemplazar el texto y sus metadatos en el JSON y en la matriz. No basta con cambiar la etiqueta de traducción.
- Si el pasaje no se puede localizar o verificar en la edición indicada, no utilizar otra traducción como reemplazo automático. Registrar la incidencia y buscar una cita bíblica diferente de la misma edición o una fuente no bíblica adecuada.
- Las referencias bíblicas existentes en los JSON no se consideran válidas por el mero hecho de estar publicadas. Deben revisarse contra esta regla.
- La referencia de Vatican.va identifica la edición solicitada, pero **no significa que el texto sea de dominio público ni que su reproducción esté automáticamente autorizada**. Evaluar por separado derechos y condiciones de uso antes de integrar cada cita.
- Respetar el contexto del pasaje y no recortar el texto de forma que altere su sentido.
- Mantener prudencia doctrinal: no inventar promesas, atribuir eficacia automática a una oración, presentar devociones privadas como dogma ni confundir tradición local con enseñanza oficial.
- En asuntos de historia, apariciones, milagros o reconocimiento eclesial, diferenciar hechos documentados, tradición, testimonios y estatus de aprobación.


## 7. Derechos de autor y licencias

- **Atribuir no equivale a tener permiso.** La cita debe evaluarse por separado de la exactitud de la referencia.
- No asumir que un contenido es libre porque esté alojado en Vatican.va, una diócesis, una parroquia u otro sitio religioso.
- Registrar titularidad/licencia conocida y el estado de derechos (`cita_por_evaluar`, `no_determinado`, `permiso_requerido`, `licencia_compatible` o `dominio_publico_confirmado`) sin bloquear por ello la aprobación editorial ni el cierre documental de una novena. La decisión jurídica se resolverá en una auditoría transversal antes de fusionar a `main`.
- No declarar dominio público sin evidencia suficiente sobre autor, fecha, jurisdicción y edición/traducción concreta.
- Considerar que la legislación colombiana permite ciertos usos de cita bajo condiciones; no existe una cantidad universal de palabras que garantice automáticamente que cualquier reproducción sea lícita. Evaluar necesidad, extensión, finalidad, atribución y contexto.
- Si se requiere autorización, registrar `permiso_requerido`; no asumir que la atribución sustituye el permiso.
- Preferir textos inequívocamente en dominio público confirmado o con licencia compatible cuando sean igualmente pertinentes.

## 8. Reflexión y pregunta de oración

- La reflexión debe ser **original**, redactada para esa jornada y conectada de forma explícita con el tema, la intención y la cita.
- No copiar ni parafrasear sustancialmente una obra protegida. La reflexión no debe ser una reformulación cercana de la cita.
- Evitar frases genéricas intercambiables entre santos, advocaciones y devociones.
- No repetir el mismo argumento con cambios superficiales en días distintos.
- Mantener tono católico, respetuoso, claro, pastoralmente prudente y apropiado para la oración.
- La pregunta debe ser concreta, personal y accionable en la oración; no una pregunta retórica genérica.
- No usar la reflexión para introducir afirmaciones históricas o doctrinales que no estén sustentadas.

## 9. Control global de duplicados

- Comparar citas y reflexiones con las demás jornadas de la matriz, no solo dentro de la novena actual.
- Buscar coincidencias literales y repeticiones sustanciales; una variación mínima de puntuación no convierte una cita en distinta.
- Registrar el resultado en `control_repeticion`.
- Si una repetición es realmente necesaria, justificarla expresamente y dejar constancia de la decisión. No normalizar repeticiones por comodidad.
- No afirmar que se hizo una comparación global si no se consultó la matriz completa o un mecanismo de detección equivalente.

## 10. Flujo obligatorio por jornada

1. Identificar la novena y el archivo JSON a partir del catálogo actual.
2. Leer el JSON vigente y cotejar exactamente tema, título e intención del día.
3. Confirmar que la fila correspondiente de la matriz coincide con el JSON; corregir discrepancias con trazabilidad.
4. Definir qué aspecto espiritual necesita iluminar esa jornada.
5. Investigar fuentes específicas y localizar una fuente primaria/oficial cuando sea posible.
6. Verificar literalidad, autoría, obra, ubicación, edición/traducción, contexto y fecha.
7. Registrar el estado de derechos y la evidencia disponible. Esta revisión no bloquea la aprobación editorial; sí bloquea la integración/publicación cuando no exista una decisión jurídica favorable.
8. Redactar reflexión original y pregunta concreta.
9. Buscar duplicados globales y registrar el resultado.
10. Completar los campos correspondientes de la matriz.
11. Revisar la jornada con `CONTROL-DE-CALIDAD.md`.
12. Integrar el contenido aprobado en el JSON correspondiente, sin alterar otros días ni la estructura de la aplicación.
13. Ejecutar validaciones automatizadas pertinentes y revisar el diff. Cuando corresponda, comprobar visualmente la interfaz.
14. Marcar los estados como aprobados/integrados/validados únicamente después de tener evidencia de cada paso.

**No aprobar por adelantado.** Una fuente encontrada no significa que la jornada esté terminada. Una fila rellenada no significa que esté verificada. Una cita verificada no significa que sus derechos estén resueltos; esa incertidumbre se conserva en el registro jurídico transversal y no impide el cierre editorial. Una edición del JSON no significa que la interfaz esté validada.



## 10.1. Método de auditoría integral por novena

**La unidad principal de análisis y planificación es la novena completa (sus nueve jornadas), no una jornada aislada.** La revisión de cada jornada se conserva, pero se realiza después de comprender el recorrido total.

### Fase A — lectura panorámica y mapa narrativo/espiritual

1. Leer íntegramente el JSON de la novena y cotejar las nueve jornadas con sus filas de matriz.
2. Identificar el hilo conductor de principio a fin: punto de partida, desarrollo, profundización y cierre espiritual.
3. Resumir la función propia de cada día y qué aporta que no aportan los demás.
4. Detectar solapamientos entre temas, títulos, virtudes, intenciones, reflexiones, acciones y preguntas. Proponer ajustes editoriales cuando sean necesarios, sin cambiar el JSON hasta documentar y justificar la propuesta.
5. Investigar primero los escritos auténticos del titular de la novena y determinar qué materiales primarios existen para el conjunto. En San José, dejar asentado que los Evangelios no conservan discursos ni escritos suyos.

### Fase B — arquitectura de fuentes y citas para los nueve días

6. Construir una tabla de trabajo de nueve jornadas que asigne a cada una un enfoque, una fuente candidata y una función dentro de la progresión. No aprobar citas por anticipado.
7. Comparar las nueve citas entre sí para evitar repeticiones literales, temáticas o de argumento, y comprobar que cada una ilumine un aspecto diferente.
8. Evaluar el equilibrio del conjunto: no concentrar todas las citas en una misma fuente si existen fuentes primarias pertinentes diversas; no forzar diversidad si una fuente es la más adecuada.
9. Investigar fuentes adicionales solo donde el mapa revele una necesidad. Priorizar escritos propios auténticos, Escritura en la edición obligatoria, documentos oficiales y fuentes primarias.

### Fase C — verificación individual dentro del conjunto

10. Verificar cada candidata: literalidad, autoría, obra, ubicación, edición, contexto, procedencia, URL y fecha.
11. Registrar por cada texto y edición la información disponible sobre derechos, sin exigir resolución jurídica para cerrar editorialmente la novena. Ningún contenido con derechos no resueltos se integrará en la PWA.
12. Redactar reflexión y pregunta originales para cada jornada, comprobando su contribución específica a la progresión global.
13. Ejecutar control de duplicados dentro de la novena y contra la matriz global de las 1.071 jornadas.
14. Completar la matriz y el registro de fuentes. Mantener estados pendientes cuando falte una prueba.

### Fase D — revisión de conjunto y cierre

15. Leer consecutivamente las nueve propuestas como si fueran una sola experiencia de oración. Verificar continuidad, variedad, profundidad creciente y coherencia del cierre.
16. Revisar que cada día tenga identidad propia, que no haya saltos de argumento ni reiteraciones, y que las preguntas y acciones acompañen el itinerario.
17. Integrar en el JSON solo el conjunto aprobado, manteniendo trazabilidad entre matriz, fuentes y aplicación.
18. Validar estructura, contenido, trazabilidad, duplicados, diff y funcionamiento. Cerrar editorialmente la novena cuando sus nueve jornadas superen los controles editoriales/documentales; la revisión jurídica se conserva como una compuerta transversal obligatoria antes de fusionar a `main`.

**Eficiencia sin pérdida de rigor:** investigar y comparar las nueve jornadas en una misma fase; no repetir nueve veces la búsqueda panorámica de fuentes ni declarar aprobada una jornada antes de revisar el conjunto completo. La verificación documental y de derechos sigue siendo específica para cada cita.

## 11. Estados de la matriz

Usar únicamente los valores definidos en `schema-matriz.json`. Como guía:

- `verificacion_documental`: `por_verificar`, `verificada`, `no_verificable`.
- `revision_editorial`: `por_revisar`, `aprobada`, `rechazada`.
- `integracion_app`: `no_integrada`, `integrada`, `validada`.
- `nivel_fuente`: `A_primaria_oficial`, `B_edicion_identificada`, `C_secundaria_trazable`, `no_verificable`.
- `estado_derechos`: `dominio_publico_confirmado`, `licencia_compatible`, `cita_por_evaluar`, `permiso_requerido`, `no_determinado`.

No marcar `validada` si faltan datos obligatorios, no se puede localizar la fuente, no se comprobó la integración o no se ejecutaron las validaciones requeridas. La duda de derechos se registra en su campo independiente y no altera `revision_editorial`; impide integrar o fusionar hasta su resolución.

## 12. Guardado, ramas y Pull Requests

- Todo trabajo persistente se guarda en GitHub mediante commits en una rama de trabajo. **No depender del historial del chat como almacenamiento.**
- La rama actual de esta fase documental es `audit/lecturas-diarias-matriz-base`; el PR de seguimiento es el **#246**, abierto como draft hacia `main`. Verificar su estado real antes de cada operación.
- Guardar avances pequeños y frecuentes: al completar una jornada o un lote pequeño, actualizar la matriz y, cuando proceda, el JSON; crear commit y comprobar que GitHub confirma el resultado.
- Antes de actualizar un archivo existente, obtener su contenido y SHA actual. No sobrescribir usando un SHA antiguo.
- No ejecutar dos escrituras concurrentes sobre el mismo archivo.
- Después de cada commit, comprobar el contenido y SHA en GitHub. Registrar el commit en `ESTADO-ACTUAL.md`.
- Guardar/commitear **no es lo mismo que fusionar**. Los commits en la rama son persistentes aunque el PR siga abierto.
- No fusionar a `main` hasta completar y revisar el alcance acordado, comprobar diff y validaciones, y contar con autorización explícita del usuario. No cerrar, fusionar ni cambiar la base del PR por iniciativa propia.
- No declarar checks aprobados sin haberlos ejecutado y visto sus resultados.
- Si hay conflictos, fallos o dudas, detener la integración y explicar el problema con precisión.

## 13. Continuidad entre conversaciones

Al iniciar una conversación nueva:

1. Leer este documento y `ESTADO-ACTUAL.md` desde la rama/PR registrada.
2. Consultar el PR y verificar rama, estado, último commit y cambios reales.
3. Leer `README.md`, `CONTROL-DE-CALIDAD.md` y `schema-matriz.json` si son necesarios para la tarea.
4. Consultar la matriz y el JSON vigente de la novena en curso. No asumir que el estado de la bitácora es correcto sin comprobarlo.
5. Identificar el último día efectivamente guardado y verificado; distinguirlo de lo que solo se conversó.
6. Continuar desde el siguiente paso pendiente. No volver a investigar ni reescribir trabajo ya aprobado, salvo que exista una razón documentada.
7. Al terminar la sesión, actualizar `ESTADO-ACTUAL.md` y guardar esa actualización mediante commit en GitHub. Si no se pudo guardar, decirlo explícitamente y no afirmar que quedó persistido.

La instrucción corta de reanudación para el usuario está al final de `ESTADO-ACTUAL.md`. El asistente debe cumplirla verificando el repositorio, no limitándose a repetir el contenido de la bitácora.

## 14. Comunicación y rigor

- Informar qué archivo se leyó, qué se modificó y qué commit se confirmó.
- Separar claramente: hecho verificado, propuesta, pendiente y supuesto.
- No inventar progreso, fuentes, citas, resultados de pruebas, estados de PR ni commits.
- Si falta acceso a una fuente o herramienta, decirlo y detener la afirmación correspondiente.
- No pedir al usuario que repita información que esté documentada y pueda recuperarse del repositorio.
- No saltar de novena ni alterar el orden maestro sin una decisión explícita y documentada.



## 14.1. Informe obligatorio de avance

En cada informe de trabajo y en cada actualización de esta bitácora, mostrar porcentajes y cantidades con denominadores explícitos. No mezclar preparación estructural con auditoría editorial aprobada.

- Auditoría editorial global: jornadas aprobadas y completas / 1.071. Este es el porcentaje principal de avance del proyecto.
- Novena completamente auditada: novenas con sus nueve jornadas aprobadas / 119.
- Novena en curso: jornadas aprobadas dentro de la novena / 9.
- Preparación estructural: filas cuyo tema, título e intención se cotejaron contra el JSON / 1.071. Informar aparte; nunca sumarla al porcentaje de auditoría editorial.
- Una jornada solo cuenta como aprobada cuando cumple todos los controles de CONTROL-DE-CALIDAD.md, incluidos derechos, revisión de duplicados, integración y validación. Citas candidatas, fuentes localizadas o borradores no cuentan como aprobados.
- Calcular porcentajes a partir de los registros reales de la matriz, no de estimaciones ni del historial de conversación. Redondear a dos decimales e indicar también el numerador y denominador.
- Informar además cuántas jornadas y novenas faltan. Si un conteo no se ha verificado, declararlo pendiente en vez de inventarlo.

## 15. Archivos relacionados

- `README.md`: visión general.
- `ESTADO-ACTUAL.md`: bitácora operativa que se actualiza al avanzar.
- `matriz-lecturas.csv`: matriz de 1.071 jornadas.
- `schema-matriz.json`: estructura y vocabulario controlado.
- `fuentes.json`: catálogo de fuentes.
- `CONTROL-DE-CALIDAD.md`: lista de aprobación por jornada.

**Regla final:** ninguna conversación, resumen o memoria personal sustituye los archivos y commits de GitHub. El repositorio es el registro persistente del proyecto.


## Aprobación editorial con derechos pendientes (regla añadida 2026-12-31)

La aprobación editorial del usuario puede registrarse aunque la evaluación de derechos siga abierta. No confundir los estados:
- revision_editorial = aprobada_por_usuario: el usuario acepta el contenido editorial propuesto.
- estado_derechos = cita_por_evaluar o estado pendiente equivalente: el permiso, titularidad o excepción de cita aún no se ha resuelto.
- integracion_app = no_integrada: no se ha incorporado a la PWA.

Cuando una frase o cita tenga duda de derechos, la matriz y la propuesta deben mostrar una advertencia explícita inmediatamente junto a esa frase, además de registrar el detalle en observaciones. No alterar el contenido aprobado solo para ocultar la incertidumbre. La estrategia de presentación pública (nota junto a cada cita, menú central de fuentes y permisos, o solución mixta) se decidirá de forma transversal al finalizar las 119 novenas. Hasta entonces no declarar permiso, dominio público ni autorización de publicación.

## Separación obligatoria entre aprobación editorial y revisión jurídica (acuerdo 2027-01-01)

- La novena se valida, corrige, documenta y presenta como una unidad editorial de nueve jornadas. Los derechos de autor **no son un pendiente que impida terminar la novena ni recibir aprobación editorial**.
- Cada fila conserva su estado de derechos y la información de fuente disponible. No se inventa una licencia ni se declara dominio público por inferencia.
- La revisión jurídica de las 119 novenas se realiza de forma transversal y se debe cerrar antes de fusionar el trabajo a `main` o publicar contenido nuevo.
- Hasta contar con una decisión jurídica favorable, `integracion_app` debe permanecer `no_integrada` para el contenido afectado. La aprobación editorial no autoriza por sí sola la integración.
- En informes, mostrar por separado: novenas/jornadas editorialmente aprobadas, estado de integración y estado de revisión jurídica. No mezclar porcentajes.

## Flujo operativo optimizado por novena (acuerdo 2026-12-31)

**Unidad de trabajo y aprobación: una novena completa (nueve días).** No pedir aprobación jornada por jornada ni interrumpir con informes parciales de cada día. Investigar simultáneamente las nueve jornadas de la novena actual y presentar un único paquete final para aprobación del usuario. Solo después de la aprobación se avanza a la siguiente novena del orden maestro.

### Trabajo en paralelo dentro de una novena
1. Leer y cotejar los nueve días completos del JSON.
2. Investigar en paralelo las citas bíblicas, las obras auténticas del titular y las fuentes eclesiales/históricas pertinentes para cada jornada.
3. Para cada cita candidata verificar texto literal, autoría, obra, edición, ubicación exacta, contexto, procedencia/URL, fecha de consulta y derechos.
4. Comparar las nueve jornadas entre sí y contra las novenas ya registradas en la matriz para detectar repetición de referencias, citas y formulaciones.
5. Resolver solapamientos y preparar la propuesta integral de los nueve días.
6. Actualizar la matriz y el registro de fuentes durante la investigación, en la misma fase en que se confirma cada dato; no posponer la documentación a una fase separada.
7. Presentar una sola entrega final con los nueve días, mostrando para cada uno todas sus citas (bíblicas y de escritos auténticos cuando correspondan), texto completo, atribución, referencia bibliográfica/localización, contexto, estado de verificación y advertencia de derechos junto a cada fragmento dudoso.
8. Incluir un resumen breve de cambios editoriales, repeticiones encontradas/resueltas, cuestiones pendientes y porcentajes globales verificados.
9. Esperar una sola aprobación global del usuario. No iniciar la siguiente novena hasta recibirla.

### Regla de calidad
La velocidad se obtiene ejecutando búsquedas y cotejos en paralelo, reutilizando una matriz estructurada y evitando aprobaciones fragmentadas; nunca omitiendo verificación ni inventando citas. Un candidato no verificado no se presenta como cita final. Si no hay escrito auténtico pertinente para un día, indicarlo y usar una fuente correctamente atribuida o una cita bíblica adecuada. Mantener separados aprobación editorial, derechos y estado de integración.



## Prioridad de fuentes de bajo riesgo jurídico (acuerdo 2026-12-31)

Para nuevas novenas, priorizar en este orden:
1. Obras originales de dominio público cuya condición pueda justificarse con la edición concreta y la legislación aplicable.
2. Recursos CC0 o de dominio público claramente identificados.
3. Licencias abiertas compatibles con la licencia del repositorio, manteniendo atribución y demás condiciones aplicables.
4. Fuentes oficiales contemporáneas solo cuando sean necesarias; preferir paráfrasis factual y no reproducir texto literal si no existe permiso claro.

Evitar, salvo necesidad justificada y autorización compatible, textos con derechos reservados, traducciones modernas, licencias CC BY-NC o CC BY-SA que puedan entrar en conflicto con la licencia MIT del repositorio, y transcripciones digitales cuyo sitio imponga condiciones propias. La disponibilidad pública de una página no equivale a permiso de reutilización.

Para obras patrísticas o clásicas, identificar siempre autor, obra, edición impresa, año, traductor y ubicación. Cuando se use una traducción histórica de dominio público, crear una traducción española propia, declarar que es traducción propia y no copiar traducciones modernas ni transcripciones digitales con copyright independiente. Registrar el sitio de consulta como localizador, no como licencia de republicación.

La selección de una fuente de bajo riesgo no equivale a una autorización jurídica definitiva. Mantener separados: autenticidad y pertinencia documental, evaluación de derechos, aprobación editorial del usuario e integración en la PWA. Hasta cerrar la auditoría transversal y decidir la estrategia pública, conservar el estado de derechos pendiente; no declarar dominio público confirmado ni autorización de publicación por inferencia.

La licencia actual del repositorio es MIT. Por tanto, la selección de fuentes debe considerar que MIT permite usos comerciales y no impone share-alike: no incorporar material CC BY-NC ni CC BY-SA sin una revisión específica de compatibilidad y una separación clara de licencias.
