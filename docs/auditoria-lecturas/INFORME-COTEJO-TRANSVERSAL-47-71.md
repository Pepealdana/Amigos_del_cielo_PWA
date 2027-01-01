# Cotejo transversal de referencias — bloque 47–71

**Fecha de ejecución:** 2027-01-01  
**Alcance comprobado:** 90 jornadas de las novenas 47, 48, 49, 56, 57, 58, 68, 69, 70 y 71.  
**Base analizada:** `matriz-lecturas-bloque-47-71-reconstruida.csv`, rama `audit/lecturas-diarias-matriz-base`.  
**Criterio:** identificar coincidencias exactas de referencias bíblicas y obras, además de comprobar integridad del consolidado. Una coincidencia no implica automáticamente error doctrinal; sí exige justificación y decisión editorial explícita.

## 1. Integridad del consolidado

- 90 registros de jornada.
- 29 columnas por registro.
- 10 novenas, nueve días por novena.
- 90 claves compuestas `novena_id + dia` únicas.
- 0 filas malformadas en el consolidado.
- Los 90 registros conservan `revision_editorial=propuesta_en_revision` y `integracion_app=no_integrada`.

## 2. Coincidencias bíblicas exactas entre novenas

Se identificaron tres referencias repetidas en novenas distintas:

| Referencia | Primera aparición | Segunda aparición | Acción editorial |
|---|---|---|---|
| Hechos 2,42–47 | San Chárbel, día 3 | Michael McGivney, día 2 | Revisar si ambas jornadas necesitan el mismo pasaje. Si se conserva, justificar la diferencia de enfoque; preferible sustituir una por un pasaje específico y cotejado. |
| Gálatas 6,1–5 | San Chárbel, día 6 | San Roque, día 5 | Evitar duplicación. Seleccionar una jornada para conservarla y buscar para la otra un pasaje distinto que corresponda a su tema e intención. |
| 1 Corintios 12,12–27 | San Roque, día 7 | Michael McGivney, día 8 | Revisar y evitar repetición; ambas jornadas tratan comunidad/servicio, pero requieren pasajes diferenciados y contextualizados. |

No se ha cambiado ninguna cita en esta operación: la sustitución requiere cotejar el pasaje alternativo en *El libro del Pueblo de Dios* (1990) y verificar su adecuación al tema e intención del JSON.

## 3. Coincidencias de obra y localización

- La referencia a Gálatas 6,1–5 se repite también en el campo de obra de San Chárbel, día 6 y San Roque, día 5.
- No se detectó otra obra idéntica entre las 90 jornadas al comparar el campo de obra completo.
- El cotejo automático no sustituye una revisión semántica de paráfrasis: puede haber ideas parecidas aunque las referencias sean diferentes.

## 4. Campos documentales todavía incompletos

En el consolidado hay:
- 63 celdas vacías en `edicion_o_traduccion`.
- 50 celdas vacías en `url_fuente`.

No se completan con datos inferidos. Para cerrar el cotejo documental individual deben localizarse las ediciones, traducciones y URL exactas en las propuestas o fuentes primarias. En particular:
- Santa Bernardita: falta el cotejo visual final de las reproducciones manuscritas y de la carta.
- Santa Clara: faltan edición crítica y localizadores exactos para los escritos propios.
- Clara Fey: se debe comprobar cada localización y atribución en la fuente institucional.
- Chiara Luce: no inventar páginas de la edición española de 2019; mantener paráfrasis mientras no se coteje el ejemplar.
- San Chárbel, Santa Bárbara, San Roque y San Pancracio: mantener la distinción entre fuentes institucionales, tradición hagiográfica y hechos históricamente verificables.
- San Nicolás: conservar las intenciones del JSON vigente; los cambios sugeridos no están aprobados.
- Michael McGivney: distinguir las palabras del papa Francisco de las del beato y no reutilizar la carta de 1878 como fuente universal.

## 5. Límite de la comparación con las 1.071 jornadas

La matriz maestra `matriz-lecturas.csv` contiene 1.071 registros lógicos y 29 encabezados, pero la comprobación por líneas físicas detecta 130 líneas que no se ajustan a 29 columnas (fragmentos separados por comas/saltos de línea no escapados). Por ello, no es seguro afirmar que la comparación de las 90 jornadas contra las otras 981 jornadas sea exhaustiva ni que el cotejo global esté cerrado. La matriz maestra no se modifica con una reparación heurística.

Para certificar el cotejo contra las 1.071 jornadas se necesita reconstruir/serializar la matriz maestra completa con reglas CSV RFC 4180 y validar sus 1.071 filas antes de volver a ejecutar la comparación.

## 6. Estado y decisión

**Resultado:** cotejo exacto de duplicados dentro de las 90 jornadas ejecutado; se detectan tres coincidencias bíblicas inter-novena que deben resolverse. El cotejo global de las 1.071 jornadas y la revisión semántica de similitudes no pueden certificarse con la matriz maestra actualmente malformada.

No se elevan estados editoriales, no se cambian citas sin cotejo de reemplazo, no se modifican JSON, no se integra contenido y no se fusiona el PR #246. Los derechos de autor permanecen separados y no son el motivo de los pendientes descritos aquí.
