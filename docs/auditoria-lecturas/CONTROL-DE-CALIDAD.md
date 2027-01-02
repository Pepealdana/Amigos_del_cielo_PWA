# Control de calidad de cada jornada

Una jornada solo puede quedar aprobada cuando se cumplen todos los puntos:

- [ ] Tema, título e intención cotejados con el JSON actual.
- [ ] Cita textual auténtica y correctamente atribuida, o paráfrasis editorial original fiel al pasaje y claramente identificada como paráfrasis (nunca presentada como cita literal).
- [ ] Autor, obra y ubicación precisa identificados.
- [ ] Fuente primaria u oficial consultada, o justificación de una fuente secundaria trazable.
- [ ] Edición/traducción identificada; en Biblia, edición católica explícita.
- [ ] Si la cita es bíblica, cotejada literalmente con _El libro del Pueblo de Dios_ (traducción argentina, 1990), consultado en Vatican.va; no procede de Reina-Valera ni de Torres Amat.
- [ ] Si reemplaza una cita bíblica anterior, texto, referencia y metadatos actualizados en matriz y JSON; no se cambió solo la etiqueta de traducción.
- [ ] Procedencia legible preparada para mostrarse debajo de la frase.
- [ ] Contexto de la cita revisado para evitar interpretaciones engañosas.
- [ ] Estado de derechos y datos disponibles registrados por separado; la resolución jurídica no bloquea la aprobación editorial y se completará en la revisión transversal antes de fusionar a `main`.
- [ ] Relevancia específica para la novena y el día explicada.
- [ ] Reflexión original, pastoralmente prudente y no redundante.
- [ ] Pregunta de oración concreta y coherente con el tema.
- [ ] Duplicados cotejados frente a las demás jornadas.
- [ ] Integración en el JSON revisada.
- [ ] Validación automatizada y revisión visual completadas.



## Aprobación y compuertas de cierre

- La aprobación global explícita del usuario de una novena completa cambia las nueve filas de `revision_editorial` a `aprobada_por_usuario` en un mismo commit.
- La aprobación editorial no cambia `estado_derechos`, `verificacion_documental` ni `integracion_app`; no autoriza por sí sola editar JSON, publicar ni fusionar el PR.
- Después de aprobar, recalcular el avance desde las 1.071 filas reales y comprobar que la novena tiene exactamente nueve jornadas aprobadas.
- Registrar la aprobación en la propuesta de la novena, en la matriz y en `ESTADO-ACTUAL.md`. Actualizar el informe transversal si fue el cierre de un bloque.
- El siguiente bloque se determina por el orden de los catálogos actuales y por el primer grupo pendiente, nunca por el último número que aparezca en el chat.
- No saltar novenas pendientes anteriores ni volver a auditar las aprobadas salvo que se detecte una inconsistencia concreta.

## Control de avance y porcentajes

En cada cierre de sesión registrar cantidades y porcentajes verificables, con denominador explícito:

- Auditoría editorial aprobada: jornadas que superaron todos los controles / 1.071.
- Novenas cerradas: novenas con 9 jornadas aprobadas / 119.
- Novena actual: jornadas aprobadas / 9.
- Preparación estructural: jornadas con tema, título e intención cotejados con JSON / 1.071, reportada por separado.

No contar una fuente candidata, un borrador ni una fila estructural como jornada aprobada. Una cita con derechos aún no resueltos sí puede recibir aprobación editorial, siempre que su contenido y fuente estén documentalmente verificados; la revisión jurídica se reporta aparte y debe resolverse antes de integrar/publicar. Calcular desde la matriz real y expresar porcentaje a dos decimales. Mostrar también lo que falta. El indicador principal del proyecto es la auditoría editorial aprobada, no la preparación estructural.

## Verificación de escritos propios

- [ ] Se investigó si el titular de la novena dejó escritos auténticos.
- [ ] Si existen, se verificó autenticidad, edición, ubicación, pertinencia y derechos.
- [ ] Si no existen o no se conservan, se dejó constancia y no se inventaron ni atribuyeron palabras.
- [ ] Las fuentes alternativas identifican claramente a su autor real.

## Rechazo inmediato
Rechazar citas de autor desconocido, frases de redes sociales sin fuente primaria, atribuciones populares no confirmadas, referencias vagas, citas fuera de contexto, textos que no correspondan al tema del día o contenido cuyo uso no tenga una situación de derechos razonablemente resuelta.



## Auditoría de conjunto de la novena

Antes de aprobar jornadas individuales, revisar la novena completa como unidad:

- [ ] Se leyó el contenido íntegro de los nueve días y se cotejó con la matriz.
- [ ] Se documentó el hilo conductor y la progresión espiritual de los nueve días.
- [ ] Cada jornada tiene una función propia y diferenciada.
- [ ] Se identificaron y resolvieron solapamientos de temas, virtudes, intenciones, reflexiones, acciones y preguntas.
- [ ] Se investigó el corpus de escritos auténticos del titular; se documentó su existencia o ausencia.
- [ ] Se diseñó una asignación comparativa de fuentes y citas para los nueve días.
- [ ] Las citas no se repiten y cada una ilumina un aspecto distinto; se revisó también el conjunto global de la matriz.
- [ ] Reflexiones, preguntas y acciones forman un itinerario coherente y no nueve piezas aisladas.
- [ ] La lectura consecutiva de la novena confirma continuidad, variedad, progresión y un cierre adecuado.
- [ ] Cada cita, sin excepción, tiene su propia verificación documental. El estado de derechos se registra individualmente, pero su resolución queda para la revisión jurídica transversal previa a la fusión a `main`.
- [ ] Solo después de la revisión integral se aprueban e integran las nueve jornadas.

El análisis panorámico se realiza una vez por novena y reduce búsquedas repetidas. No sustituye la verificación individual de cada fuente ni permite aprobar en bloque una cita no comprobada.

## Criterio de cierre
No declarar editorialmente cerrada una novena hasta que sus nueve jornadas estén verificadas, completas y aprobadas por el usuario. La integración y la revisión jurídica son compuertas posteriores. No declarar terminada la matriz hasta completar las 1.071 jornadas.

## Regla obligatoria para citas bíblicas

La única edición permitida es **_El libro del Pueblo de Dios_ (traducción argentina, 1990)**, en la versión consultada en el sitio oficial del Vaticano: https://www.vatican.va/archive/ESL0506/_INDEX.HTM?hl=es-CO. No utilizar Reina-Valera ni Torres Amat. Las citas antiguas de esas traducciones deben sustituirse tras cotejar el pasaje en la edición autorizada y evaluar los derechos. Consultar Vatican.va no equivale a tener permiso de reproducción ni convierte la edición en dominio público.
