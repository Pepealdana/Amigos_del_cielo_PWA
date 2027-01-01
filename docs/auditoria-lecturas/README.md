# Auditoría de lecturas y reflexiones diarias

## Estado operativo verificado — 2027-01-01

- Avance editorial aprobado: **80/119 novenas; 720/1.071 jornadas (67,23 %)**.
- Nuestra Señora del Carmen (79): aprobada globalmente por el usuario; derechos `cita_por_evaluar`; integración `no_integrada`.
- Nuestra Señora de Fátima (80): aprobada globalmente por el usuario; 9/9 filas `aprobada_por_usuario`, derechos `cita_por_evaluar`, integración `no_integrada`.
- Nuestra Señora de Lourdes (81): propuesta integral documentada; 9/9 jornadas `propuesta_en_revision`, 9/9 con verificación documental, 9/9 derechos `cita_por_evaluar`, 9/9 `no_integrada`.
- Quedan 39 novenas y 351 jornadas sin aprobación: nueve jornadas de Lourdes en propuesta y 342 jornadas (82–119) aún sin auditoría iniciada.
- Propuesta de Fátima: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-FATIMA.md`.
- Propuesta de Lourdes: `PROPUESTA-EDITORIAL-NUESTRA-SENORA-DE-LOURDES.md`.
- No se han modificado JSON de aplicación ni el registro `fuentes.json`. PR #246 permanece abierto como Draft y sin fusionar.

## Propósito
Esta carpeta es el registro editorial y documental permanente de las lecturas que acompañarán las jornadas de oración de **Amigos del Cielo**. La matriz no es un documento accesorio: constituye la base de trazabilidad para seleccionar, verificar, redactar, revisar e integrar las frases y reflexiones de la aplicación.

## Alcance
- 119 novenas ordinarias publicadas.
- 9 jornadas por novena.
- Total: **1.071 registros diarios**.
- Se excluyen expresamente **Divina Misericordia** y **Novena de Aguinaldos**, que conservan sus estructuras especiales.
- El orden de las novenas reproduce el orden de los registros publicados en los catálogos maestros, recorriendo `santos.json`, `beatos.json`, `maria.json` y `devociones.json`, en ese orden. No se reordena alfabéticamente.

## Regla editorial fundamental
No se dará por terminada ni se publicará una jornada con una frase genérica, una atribución dudosa, una procedencia incompleta o una reflexión desconectada de la jornada. El objetivo de trabajo es completar las 1.071 jornadas; no se considerará que una novena está auditada hasta que sus nueve registros cumplan los criterios de calidad.

Para `intencion_dia`, cotejar específicamente `days[n].intention` del JSON, que es la intención presentada dentro de la jornada. El arreglo raíz `intentions[]` alimenta la sección general «Intenciones» y se mantiene como dato independiente; no se debe confundir con la intención diaria.

La matriz inicial crea los 1.071 identificadores de trabajo y conserva la relación con cada JSON de contenido. En esta primera carga todavía no se han transcrito a la tabla los temas, títulos e intenciones que ya existen en los JSON; esa transcripción debe cotejarse con cada archivo antes de proponer una nueva lectura. Los campos de investigación y redacción también se completan durante la auditoría. Una celda vacía significa **dato todavía no incorporado a la matriz**, no aprobación ni permiso para publicar. No se debe interpretar la existencia de una fila como una jornada ya auditada.

## Procedencia visible en la aplicación
Cada frase tendrá un campo independiente `procedencia_texto`. En la matriz se conservarán los datos suficientes para localizar y verificar la fuente: autor, obra, ubicación precisa, edición o traducción y URL. En la interfaz, la procedencia se presentará en un texto discreto inmediatamente debajo de la frase. El diseño visual se abordará en una etapa posterior de desarrollo.

## Edición bíblica obligatoria

Para todas las citas bíblicas de la auditoría y de la aplicación se utilizará exclusivamente **_El libro del Pueblo de Dios_ (traducción argentina, 1990)**, en la versión consultada en el sitio oficial del Vaticano: https://www.vatican.va/archive/ESL0506/_INDEX.HTM?hl=es-CO.

Queda prohibido utilizar **Reina-Valera** como fuente bíblica. Tampoco se utilizará **Torres Amat** para las nuevas citas ni como traducción de referencia. Las citas bíblicas existentes procedentes de esas versiones deberán revisarse y sustituirse, jornada por jornada, por el pasaje correspondiente de _El libro del Pueblo de Dios_ cuando se verifique su pertinencia, literalidad y situación de derechos. No basta con cambiar el nombre de la traducción en los metadatos. Si no se encuentra un pasaje adecuado en la edición indicada, buscar otra cita de esa misma edición o una fuente no bíblica; nunca cambiar automáticamente a otra traducción.

La consulta en Vatican.va no implica que la traducción sea de dominio público ni concede por sí sola permiso de reproducción. Los derechos deben evaluarse por separado antes de integrar cada cita. Esta regla se desarrolla en INSTRUCCIONES-MAESTRAS.md.



## Prioridad de fuentes propias y control de avance

Antes de recurrir a fuentes secundarias, investigar si el santo o beato dejó escritos auténticos y conservados. Priorizar esos textos cuando sean verificables y pertinentes a la jornada; si no existen, documentar la ausencia y utilizar fuentes bíblicas, eclesiales o históricas fiables. Nunca inventar frases ni atribuir al titular de la novena palabras que no estén documentadas. En San José, los Evangelios canónicos no conservan discursos ni escritos suyos, por lo que no se usarán frases apócrifas o populares atribuidas a él.

Los informes mostrarán siempre el avance con cantidades y porcentajes separados: (1) jornadas editorialmente aprobadas / 1.071 —porcentaje global principal—; (2) novenas completas / 119; (3) avance de la novena en curso / 9; y (4) preparación estructural de filas / 1.071, en un indicador aparte. La preparación estructural, las citas candidatas y los borradores no cuentan como auditoría aprobada. Una jornada solo suma cuando supera todos los controles, incluidos derechos, duplicados, integración y validación.

## Criterios de selección
1. Priorizar textos auténticos del santo o beato cuando exista una fuente fiable y la cita sea pertinente.
2. Considerar documentos eclesiales, textos de otros santos, documentos pontificios y fuentes oficiales relacionadas con la persona, advocación o devoción.
3. Utilizar la Biblia católica cuando sea la fuente más adecuada; identificar siempre la edición o traducción. No utilizar Reina-Valera ni presentar una traducción como si fuera otra.
4. En advocaciones marianas, investigar el contexto histórico y devocional propio de cada advocación. No reciclar una frase mariana genérica como sustituto de investigación específica.
5. No forzar una cita personal cuando no exista una fuente adecuada. Elegir una fuente alternativa pertinente y explicar el vínculo en `justificacion_relevancia`.
6. Diferenciar cita textual, paráfrasis editorial, tradición devocional y dato histórico. Nunca atribuir a una persona palabras de otro autor.
7. Evitar la repetición de citas y reflexiones en el conjunto de las 119 novenas. Toda repetición excepcional debe justificarse.

## Derechos y uso de citas
La atribución no equivale por sí sola a autorización de reproducción. Registrar la edición y los derechos conocidos; valorar cada uso conforme a su contexto y jurisdicción. No asumir que un texto alojado en un sitio eclesial es de dominio público. Si los derechos o las condiciones de uso no están claros, no integrar la cita hasta resolverlo.



## Unidad de trabajo: novena completa

La auditoría se aborda por novena completa, no jornada por jornada de forma aislada. Primero se estudian los nueve días en conjunto para definir hilo conductor, progresión espiritual, función específica de cada jornada y posibles solapamientos. Después se diseña una asignación comparativa de fuentes y citas para los nueve días, evitando repeticiones y asegurando que cada texto aporte algo distinto. Finalmente se verifica cada cita de forma individual —literalidad, autoría, ubicación, contexto y derechos— y se revisa la novena completa en lectura consecutiva antes de integrarla.

Este método evita búsquedas panorámicas repetidas y permite detectar redundancias desde el principio. No rebaja los controles: ninguna cita queda aprobada sin verificación y evaluación de derechos propias.

## Flujo de auditoría
1. Confirmar el tema y la intención de la jornada contra el JSON vigente.
2. Investigar fuentes específicas y localizar el texto en una fuente primaria u oficial cuando sea posible.
3. Verificar literalmente la cita, autoría, obra, ubicación, traducción y contexto.
4. Registrar la procedencia y el estado de derechos.
5. Redactar una reflexión original y una pregunta de oración concreta, vinculadas a la jornada.
6. Comprobar que no se repitan citas ni reflexiones sin justificación.
7. Realizar revisión documental y editorial.
8. Integrar en el JSON de la novena y ejecutar validaciones automatizadas y revisión de la interfaz.
9. Marcar la jornada como integrada y validada únicamente después de comprobar el resultado.

## Estados controlados
- `verificacion_documental`: `por_verificar`, `verificada`, `no_verificable`.
- `revision_editorial`: `por_revisar`, `propuesta_en_revision`, `aprobada`, `aprobada_por_usuario`, `rechazada`.
- `integracion_app`: `no_integrada`, `integrada`, `validada`.
- `nivel_fuente`: `A_primaria_oficial`, `B_edicion_identificada`, `C_secundaria_trazable`, `no_verificable`.
- `estado_derechos`: `dominio_publico_confirmado`, `licencia_compatible`, `cita_por_evaluar`, `permiso_requerido`, `no_determinado`.

## Continuidad entre conversaciones
La matriz maestra y la bitácora de GitHub son la fuente persistente del avance. Antes de continuar en un chat nuevo, pegar el contenido de `COMANDO-CONTINUIDAD-NUEVO-CHAT.md`. Consultar los documentos vigentes de la rama indicada y verificar el último commit; no utilizar recuentos históricos del chat. Al cerrar, actualizar matriz, propuesta, informe y bitácora según corresponda, y dejar indicada la siguiente novena pendiente.


- `verificacion_documental`: `por_verificar`, `verificada`, `no_verificable`.
- `revision_editorial`: `por_revisar`, `propuesta_en_revision`, `aprobada`, `aprobada_por_usuario`, `rechazada`.
- `integracion_app`: `no_integrada`, `integrada`, `validada`.
- `nivel_fuente`: `A_primaria_oficial`, `B_edicion_identificada`, `C_secundaria_trazable`, `no_verificable`.
- `estado_derechos`: `dominio_publico_confirmado`, `licencia_compatible`, `cita_por_evaluar`, `permiso_requerido`, `no_determinado`.

No se marcará una jornada como `validada` si falta cualquiera de sus campos obligatorios o si la procedencia no permite localizar el texto.

## Archivos
- `matriz-lecturas.csv`: tabla maestra, una fila por día.
- `schema-matriz.json`: definición de campos y estados controlados.
- `fuentes.json`: registro reutilizable de fuentes verificadas.
- `CONTROL-DE-CALIDAD.md`: lista de comprobación editorial y documental.

## Relación con los JSON de la aplicación
Los JSON actuales de `data/` siguen siendo la fuente de contenido que consume la PWA. Esta matriz es el registro editorial de auditoría. Para evitar dos fuentes de verdad contradictorias, cada cambio aprobado debe integrarse en el JSON correspondiente y comprobarse contra la matriz. En una etapa posterior se definirá y automatizará la sincronización/validación; no se debe asumir que editar el CSV actualiza la aplicación.

## Formato de trabajo
El CSV se guarda en UTF-8 y puede editarse con LibreOffice Calc. Mantener una fila por jornada, no combinar celdas y no cambiar el orden ni los identificadores. Los cambios deben realizarse mediante ramas y Pull Requests.
