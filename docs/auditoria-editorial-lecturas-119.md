# Auditoría editorial de lecturas y escritos — 119 novenas

**Fecha:** 29 de diciembre de 2026  
**Base revisada:** `main`, commit `3bfe64b7543d335b05751b306bdd5a9088700456`  
**Alcance:** 119 novenas publicadas, excluidas `divina-misericordia` y `novena-de-aguinaldos`.  
**Estado:** diagnóstico editorial y técnico; no equivale a aprobación jurídica de cada cita ni a revisión teológica final.

## 1. Inventario

El registro `docs/registro-auditoria-novenas.csv` contiene 121 fichas. Al excluir las dos estructuras especiales solicitadas quedan 119:

| Colección | Fichas |
|---|---:|
| Santos | 68 |
| Beatos | 9 |
| Advocaciones marianas | 35 |
| Devociones | 7 |
| **Total** | **119** |

Las 119 fichas contienen nueve jornadas cada una: **1.071 jornadas** que deben recibir una lectura bíblica o litúrgica pertinente y, cuando exista una fuente auténtica disponible, un fragmento del santo o beato.

## 2. Hallazgos en las jornadas

### 2.1 Lecturas bíblicas

- Se identifican referencias bíblicas diarias en 13 fichas.
- San José contiene referencia, texto, nota y edición de la traducción en sus nueve jornadas.
- En otras 12 fichas hay objetos `days[].bible` con referencia y título, pero sin `text`.
- Las otras 106 fichas no tienen una lectura bíblica individual registrada en `days[].bible`.
- El banco `resources.bible` de algunas fichas ofrece referencias complementarias, pero no constituye una asignación editorial jornada por jornada.

**Efecto técnico:** `renderLecturaBiblicaDelDia()` en `js/render/novena/oraciones.js` exige que `bible.reference` y `bible.text` sean cadenas. Las referencias sin texto no se muestran. En consecuencia, no basta con que el JSON tenga una referencia para considerar que el usuario recibe una lectura.

**Criterio:** cada jornada debe incluir una referencia concreta, un texto o fragmento permitido, la versión bíblica utilizada y una nota breve que explique su relación con el tema. No se debe atribuir a un santo un pasaje que pertenece a otro personaje bíblico.

### 2.2 Salmos responsoriales

- No existe un campo editorial específico para el salmo responsorial.
- Las referencias a salmos que aparecen en algunas jornadas están mezcladas con referencias bíblicas generales; eso no demuestra que sean salmos responsoriales de una celebración eucarística.
- La selección debe partir de salmos que efectivamente aparezcan como responsoriales en el Leccionario o en formularios litúrgicos aprobados. Se debe registrar la celebración o el formulario litúrgico de procedencia.
- Cuando el salmo sea una elección temática para la oración, debe identificarse como «Salmo para meditar», no como «Salmo responsorial de la Misa».

**Fuentes de referencia iniciales:**
- Conferencia Episcopal de Colombia, material de *Actualidad Litúrgica* sobre el canto y la música en la liturgia: https://www.cec.org.co/sites/default/files/Notas%20ACT%20LIT%20No.%2080.pdf
- Conferencia Episcopal de Colombia, ejemplos de salmos responsoriales en sus materiales litúrgicos: https://www.cec.org.co/sites/default/files/2023-02/MIE%CC%81RCOLES%20DE%20CENIZA-2023.pdf
- Conferencia Episcopal de Colombia, *Juntanzas creadoras de paz*, con salmo responsorial: https://www.cec.org.co/sites/default/files/2023-08/Semana%20por%20la%20paz_Juntanzas%20creadoras%20de%20paz_2023_digital.pdf

La CEC explica que el salmo responsorial prolonga poéticamente el mensaje de la primera lectura. Por ello debe conservarse la relación entre salmo, lectura y tema; no se debe escoger únicamente por coincidencia de palabras.

## 3. Escritos auténticos de santos y beatos

### 3.1 Estado del banco existente

El archivo `data/escritos.json` contiene:

- 28 autores identificados.
- 12 autores con al menos un fragmento diario cargado.
- 15 fragmentos diarios en total.
- 16 autores sin fragmentos diarios cargados.

La mayoría de los autores con fragmentos tiene solo uno o dos días cubiertos. El banco, por tanto, no ofrece actualmente una lectura propia para cada jornada de las 119 novenas.

Entre las obras identificadas se encuentran:

- San Agustín: *Confesiones*.
- San Benito: *Regla de los monjes*.
- San Francisco de Asís: *Testamento*, *Regla bulada* y *Cántico de las criaturas*.
- San Ignacio de Loyola: *Ejercicios Espirituales* y *Autobiografía*.
- San Juan Bosco: *Memorias del Oratorio*, *El sistema preventivo* y *Carta de Roma*.
- Santa Clara de Asís: *Cartas a santa Inés de Praga*, *Regla* y *Testamento*.
- Santa Teresa de Ávila: *Libro de la vida*, *Camino de perfección* y *Las moradas*.
- Santa Teresita: *Historia de un alma* / manuscritos autobiográficos.
- Santa Catalina de Siena: *El diálogo* y cartas.
- San Alfonso María de Ligorio: *Práctica del amor a Jesucristo* y *Las glorias de María*.
- San Patricio: *Confessio* y *Epistola ad Coroticum*.
- San Francisco Javier: cartas misioneras.
- También están identificadas obras o corpus de santa Faustina, san Óscar Romero, san Josemaría Escrivá, san Pío de Pietrelcina, san Maximiliano Kolbe, santa Laura Montoya, santa Teresa de Jesús de los Andes, san Jerónimo, san John Henry Newman, san Alberto Hurtado, beata Clara Fey y otros autores.

La existencia de una obra no significa que exista una cita lista para publicar. Cada fragmento debe cotejarse en una edición identificable y localizarse con precisión (libro, capítulo, carta, número o párrafo).

### 3.2 Autores sin escritos propios conservados o sin una fuente primaria verificable

En estos casos no se deben inventar citas ni presentar frases devocionales como palabras del santo o de la Virgen. La sección debe apoyarse en:

1. Sagrada Escritura, especialmente pasajes que iluminen su vida o el misterio celebrado.
2. Salmos responsoriales de formularios litúrgicos pertinentes.
3. Magisterio pontificio y documentos oficiales de la Iglesia.
4. Fuentes históricas y testimonios de sus comunidades, siempre identificados como tales.
5. Reflexión editorial original, diferenciada visualmente de las citas textuales.

Para san José y las advocaciones marianas, por ejemplo, la base principal debe ser la Escritura y el Magisterio. No se atribuirán escritos personales inexistentes.

## 4. Problema de personalización actual

El archivo `js/services/acompanamientoEspiritualService.js` utiliza un conjunto de fragmentos pontificios seleccionados automáticamente por coincidencia de palabras clave. Este mecanismo permite mostrar acompañamiento cuando no hay un fragmento de autor, pero presenta limitaciones:

- No asigna una fuente específica a cada jornada mediante decisión editorial.
- La coincidencia por palabras clave no demuestra pertinencia espiritual o doctrinal.
- Una misma cita puede aparecer en muchas novenas y jornadas.
- El fragmento puede provenir de un documento general sin conexión suficiente con la experiencia concreta del santo o la advocación.

La frase de *Spe salvi* 48 («Nuestra esperanza es siempre y esencialmente también esperanza para los otros») sí corresponde a Benedicto XVI y al numeral indicado; el problema es su reutilización indiscriminada, no su atribución.

**Criterio de reemplazo:** mantener una selección explícita por novena y día. El algoritmo podrá ayudar a localizar candidatos, pero no debe decidir qué cita se publica.

## 5. Derechos de autor y política de publicación

La aplicación gratuita y no comercial no queda automáticamente exenta de derechos de autor.

La Ley 23 de 1982, artículo 31, permite citar los pasajes necesarios si la extensión no constituye una reproducción sustancial o simulada y se indica autor y título. La Decisión Andina 351 de 1993, artículo 22(a), exige fuente, autor, usos honrados y una extensión justificada por el propósito. La DNDA explica el alcance del derecho de cita en su Circular 26 de 2023.

Referencias oficiales:
- Ley 23 de 1982, artículos 12, 13, 14 y 31: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=3431
- Dirección Nacional de Derecho de Autor, Circular 26 de 2023, apartado «Derecho de cita»: https://www.derechodeautor.gov.co/sites/default/files/2024-03/Circular%2026%20de%202023.pdf

Reglas editoriales:

1. Distinguir el dominio público de la obra original del estado de derechos de su traducción, edición, notas y digitalización.
2. Priorizar textos originales de dominio público y traducciones históricas cuya edición y situación jurídica estén identificadas.
3. En obras protegidas, usar únicamente citas breves y necesarias, con autor, obra y localización precisa, dentro de los límites legales aplicables; si el uso repetido o la extensión no es claramente admisible, solicitar permiso o enlazar a la fuente.
4. No reproducir el *Diario* de santa Faustina, homilías y diarios de san Óscar Romero, ni obras de san Josemaría Escrivá sin autorización cuando el banco marca `permission-required`.
5. No asumir que una página que permite leer una obra autoriza su reproducción en la PWA.
6. No reproducir íntegramente salmos responsoriales o lecturas de un Leccionario protegido sin verificar las condiciones de uso. Puede mostrarse la referencia litúrgica y, cuando proceda, una respuesta breve con su fuente.
7. Mantener autor, título, edición/traducción, localización, URL, estado editorial y estado de derechos en cada registro.

En el banco actual, los 15 fragmentos existentes conservan estados de verificación editorial y de traducción/digitalización pendientes. Ninguno debe considerarse aprobado jurídicamente solo por estar cargado.

## 6. Criterio editorial propuesto para cada una de las nueve jornadas

Cada día debe tener una lectura principal que no sea intercambiable con la de otra novena:

1. **Lectura bíblica:** pasaje relacionado con el tema del día.
2. **Salmo responsorial o salmo para meditar:** indicar cuál de las dos categorías es y su fuente litúrgica cuando sea responsorial.
3. **De sus escritos:** fragmento auténtico del santo o beato, solo si existe y su edición/traducción está verificada.
4. **Magisterio de la Iglesia:** alternativa cuando no existe escrito propio, con documento y numeral precisos.
5. **Para profundizar:** reflexión original, contextualizada en la experiencia del santo o el misterio celebrado.
6. **Pregunta para la oración:** una pregunta concreta que ayude a interiorizar la lectura.

No todas las jornadas tienen que mostrar simultáneamente un fragmento de santo, un salmo y una encíclica. La prioridad es la pertinencia y la autenticidad, no acumular citas.

## 7. Casos de prioridad para la siguiente intervención editorial

| Grupo / autor | Obras o fuentes que merecen revisión prioritaria |
|---|---|
| San Agustín | *Confesiones*, *La ciudad de Dios*, sermones y cartas |
| San Benito | *Regla de los monjes* |
| San Francisco de Asís | *Testamento*, *Admoniciones*, *Cántico de las criaturas* |
| San Ignacio de Loyola | *Ejercicios Espirituales*, *Autobiografía* |
| San Juan Bosco | *Memorias del Oratorio*, *Sistema preventivo*, *Carta de Roma* |
| Santa Clara de Asís | cartas, Regla y Testamento |
| Santa Teresa de Ávila | *Libro de la vida*, *Camino de perfección*, *Las moradas* |
| Santa Teresita | *Historia de un alma* y manuscritos autobiográficos |
| Santa Catalina de Siena | *El diálogo* y cartas |
| San Jerónimo | cartas y prólogos bíblicos |
| San Alfonso María de Ligorio | *Práctica del amor a Jesucristo* y *Las glorias de María* |
| San Francisco Javier | cartas misioneras |
| San Patricio | *Confessio* |
| San Juan Pablo II | encíclicas, exhortaciones, catequesis y homilías oficiales |
| San Óscar Romero | homilías, diario y cartas; requiere revisión de derechos |
| Santa Laura Montoya | autobiografía y cartas; requiere edición y derechos |
| Beata Clara Fey | cartas, conferencias y meditaciones; requiere cotejo archivístico y derechos |

## 8. Criterios de aceptación para dar por cerrada la sección

La auditoría editorial no se considerará terminada hasta que:

- Las 119 novenas tengan nueve jornadas verificadas: 1.071 revisiones de contenido.
- Cada jornada tenga una lectura bíblica o litúrgica con referencia comprobable.
- Los salmos marcados como responsoriales correspondan a formularios litúrgicos identificados.
- Cada cita de santo, beato o Papa tenga atribución, obra, localización y fuente.
- Los textos sin derechos suficientemente claros se sustituyan por enlaces, paráfrasis editoriales claramente identificadas o citas cuyo uso esté justificado.
- Las reflexiones sean propias de cada novena y no se repitan mecánicamente.
- Se eliminen las referencias bibliográficas incompletas y se verifique la validez de cada URL.
- El renderizado distinga visualmente Escritura, salmo, escrito del autor, Magisterio y reflexión editorial.
- Las pruebas automáticas cubran las 119 fichas actuales, no solo el antiguo catálogo de 77 entradas, y validen la presencia de los datos que el renderizador necesita.
- Se ejecuten build, validación editorial, E2E, Lighthouse, CodeQL y auditoría de dependencias antes de fusionar.

## 9. Dictamen

La base actual permite construir una sección espiritual mucho más rica, pero **todavía no está lista para cerrar la auditoría editorial**. El principal déficit es la ausencia de lecturas propias por jornada, la cobertura mínima de escritos auténticos y el uso de una selección pontificia automática que genera repeticiones.

Este documento registra el diagnóstico y los criterios de publicación. No introduce citas nuevas ni declara autorizadas las traducciones pendientes. La siguiente etapa debe consistir en completar la matriz de lecturas de las 1.071 jornadas con fuentes primarias y litúrgicas verificadas, empezando por los autores con obras auténticas disponibles y utilizando Escritura y Magisterio en los casos restantes.

## 10. Límite de alcance acordado para la implementación

La intervención posterior **no reescribirá ni modificará el contenido de las novenas**: no cambiará consideraciones, oraciones, gozos, estructura, orden de jornadas, títulos ni intenciones. Se trabajará exclusivamente en la sección de acompañamiento/lectura del día y en los datos y componentes técnicos estrictamente necesarios para mostrarla.

Cada frase de un santo, santa, beato o beata debe corresponder a esa misma persona. No se trasladarán frases de un autor a otro ni se asignarán citas por semejanza temática. Si no hay una fuente auténtica y comprobable, se usará Escritura, salmos, Magisterio o estudios eclesiales sobre el santo o la virtud del día, indicando claramente la procedencia.

Las frases pueden ser breves. La longitud no sustituye la verificación: cada una debe conservar autor, obra, localización, edición/traducción y URL o referencia bibliográfica. Las publicaciones en redes sociales sirven como pistas para localizar una cita, pero no como prueba primaria de autoría si no conducen a una fuente fiable.

Los libros personales compartidos por el usuario se tratarán como material de investigación para identificar obras y localizar pasajes. La disponibilidad del archivo no se interpretará como permiso para reproducirlo. Antes de publicar cada fragmento se comprobará si la obra y, por separado, su traducción o edición permiten ese uso.
