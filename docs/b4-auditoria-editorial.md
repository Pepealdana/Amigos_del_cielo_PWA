# B4 — Auditoría editorial y secuencia guiada de oración

## Objetivo

Convertir la lectura diaria de cada novena ordinaria en una guía continua de oración, desde la señal de la cruz hasta las oraciones finales, sin perder la identidad ni la tradición propia de cada contenido.

## Alcance y excepciones

- Aplicar la secuencia general a las novenas ordinarias de Santos, Beatos, Advocaciones marianas y Devociones.
- **Divina Misericordia:** excepción protegida. No incorporar la señal de la cruz ni la oración inicial general, ni reorganizar o reescribir su contenido. Su estructura debe conservar la secuencia del Diario de Santa Faustina.
- **Novena de Aguinaldos:** excepción tradicional independiente. No utilizar el modelo general. Incorporar el contenido del PDF de referencia sin tabla de contenido ni villancicos y respetar el orden diario acordado: consideración del día, oración para todos los días, oración a la Virgen, oración a San José, gozos y oración al Niño Jesús, con las indicaciones de Padrenuestro, Avemaría y Gloria que correspondan.

## Secuencia diaria para novenas ordinarias

1. Señal de la cruz.
2. Oración para todos los días (la oración de apertura, visible en las nueve jornadas).
3. Consideración propia del día, con desarrollo histórico o devocional progresivo.
4. Acompañamiento bíblico o espiritual, cuando exista.
5. Enseñanza y reflexión conectadas mediante transiciones breves.
6. Intención del día.
7. Compromiso concreto, cuando corresponda.
8. Oración propia del día.
9. Oraciones comunes configuradas para esa novena (Padrenuestro, Avemaría, Gloria u otras).
10. Oración de cierre, cuando esté definida.
11. Acción «Marcar día como rezado».

Las transiciones deben orientar la oración sin introducir frases de relleno ni convertir cada bloque en una tarjeta desconectada.

## Criterios editoriales

- Cada jornada debe aportar un contenido propio y avanzar el tema de la novena.
- No repetir una misma biografía o reflexión durante los nueve días con cambios superficiales de título.
- Distinguir hechos documentados, tradición hagiográfica, devoción popular y reflexión original.
- No atribuir citas sin fuente verificable.
- Las consideraciones se ampliarán con contenido sustancial y adecuado al tema, no mediante repetición.
- Las intenciones, compromisos y oraciones deben guardar relación con la consideración correspondiente.
- Las oraciones tradicionales no se resumirán ni se modificarán sin una fuente y justificación editorial.

## Hallazgos técnicos iniciales

- La función `renderOracionAperturaNovena()` solo mostraba `openingPrayer` en el día 1, aunque el campo representa una oración común a toda la novena.
- `cargarNovena()` iniciaba la descarga del banco central de oraciones, pero no esperaba su resolución antes de devolver el contenido. Esto podía hacer que `closingPrayers` no apareciera en el primer renderizado y solo se hiciera visible después de otra acción que provocara un nuevo render.
- Las oraciones comunes dependen de `prayerStructure.closingPrayers`; por tanto, además de corregir la carga asíncrona, se debe auditar que las referencias configuradas correspondan a la tradición de cada novena.
- En el ejemplo revisado de Nuestra Señora del Rosario de Andacollo, los campos `life.text` y `learning.text` se repetían entre las nueve jornadas. Esto evidencia que la auditoría debe revisar progresión y contenido, no solo longitud.

## Validación técnica requerida

- La oración de apertura y la señal de la cruz aparecen en los días 1, intermedios y 9 para novenas ordinarias.
- Las oraciones comunes están disponibles antes de que el usuario marque el día como rezado, incluso cuando el banco de oraciones tarda en cargar.
- El orden visible es: oración propia del día, oraciones comunes, cierre y estado/botón de progreso.
- Divina Misericordia conserva su estructura especial sin la nueva introducción.
- La Novena de Aguinaldos conserva su estructura tradicional independiente.
- Ejecutar validación de datos, pruebas E2E en escritorio y Android emulado, accesibilidad, Lighthouse, CodeQL y seguridad.
- No fusionar cambios con pruebas fallidas.

## Estado

- [x] Hallazgo de apertura limitada al primer día.
- [x] Hallazgo de carrera asíncrona al cargar el banco de oraciones.
- [x] Primera corrección técnica en rama `feature/b4-prayer-flow`.
- [ ] Revisión de los 119 contenidos publicados y sus estructuras de oración.
- [ ] Enriquecimiento editorial progresivo de las consideraciones.
- [ ] Incorporación de la Novena de Aguinaldos desde el PDF de referencia.
- [ ] Validación integral y fusión.
