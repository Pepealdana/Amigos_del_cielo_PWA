# Cotejo transversal y resolución de inconsistencias — matriz completa y bloque 47–71

**Fecha:** 2027-01-01  
**Rama:** `audit/lecturas-diarias-matriz-base`  
**Alcance:** 1.071 jornadas de la matriz maestra; revisión específica de 90 jornadas de las novenas 47, 48, 49, 56, 57, 58, 68, 69, 70 y 71.

## 1. Reparación de la matriz maestra

La matriz tenía 1.071 registros lógicos correctos, pero 130 fragmentos de texto (compromisos y advertencias documentales) quedaron separados de sus registros por saltos de línea y comas no protegidas.

Se reconstruyó el CSV con 29 columnas por registro:
- Se recuperaron los 130 fragmentos y se incorporaron al campo `observaciones` de la jornada inmediatamente anterior, conservando su texto y señalando que son fragmentos recuperados.
- Se sincronizaron las 90 filas del bloque 47–71 desde el consolidado normalizado, manteniendo los campos de identificación, tema, título e intención cotejados con los JSON.
- Se serializó el archivo con comillas dobles y escape CSV.
- No se eliminaron registros ni claves.

**Validación posterior:** 1.071 registros; 29 columnas; 1.071 claves `novena_id + dia` únicas; cero filas malformadas. El consolidado del bloque conserva 90 registros, 29 columnas y nueve jornadas por novena.

Commit de la matriz maestra: `62556d376d89feb39c27fecfd16688892792ad63`, con una corrección posterior documentada debajo.

## 2. Duplicados bíblicos resueltos

El cotejo automático de referencias bíblicas del campo `obra` en las 1.071 jornadas encontró inicialmente una coincidencia inter-novena: Salmo 34, usado en San Cosme y San Damián (día 5) y Santa Marta de Betania (día 7). Además, el cotejo específico de las 90 jornadas del bloque 47–71 detectó tres repeticiones entre novenas.

Se resolvieron todas las coincidencias exactas detectadas:

| Novena y jornada | Referencia retirada | Nueva referencia | Justificación |
|---|---|---|---|
| San Chárbel, día 6 | Gálatas 6,1–5 | Romanos 12,15–18 | Compartir el llanto, vivir en armonía y buscar la paz se ajusta al acompañamiento del sufrimiento. |
| San Roque, día 5 | Gálatas 6,1–5 | Eclesiástico 7,35 | La exhortación a visitar al enfermo corresponde directamente a la jornada. |
| Michael McGivney, día 2 | Hechos 2,42–47 | 1 Pedro 2,4–10 | La imagen de las piedras vivas y del pueblo de Dios fundamenta la pertenencia comunitaria. |
| Michael McGivney, día 8 | 1 Corintios 12,12–27 | Efesios 4,1–6 | La unidad, paciencia y corresponsabilidad corresponden a la colaboración de los laicos. |
| Santa Marta de Betania, día 7 | Salmo 34 | Lucas 10,38–42 | El encuentro de Marta y María vincula servicio y escucha de la Palabra, tema propio de la jornada. |

Las cinco nuevas referencias tienen localizadores directos en *El libro del Pueblo de Dios* (1990), en el archivo de la Santa Sede:
- Romanos 12: `https://www.vatican.va/archive/ESL0506/_PXV.HTM`
- Eclesiástico 7: `https://www.vatican.va/archive/ESL0506/_PST.HTM`
- 1 Pedro 2: `https://www.vatican.va/archive/ESL0506/_P10I.HTM`
- Efesios 4: `https://www.vatican.va/archive/ESL0506/_PZ2.HTM`
- Lucas 10: `https://press.vatican.va/archive/ESL0506/_PVS.HTM`

Se actualizaron las filas de la matriz maestra, el consolidado y las propuestas editoriales disponibles (San Chárbel, San Roque y Michael McGivney). La corrección de Santa Marta quedó asentada en la matriz; no se encontró una propuesta independiente con ese nombre en el directorio consultado. Las lecturas se describen como paráfrasis originales, no como citas textuales.

**Resultado del nuevo control exacto:** cero referencias bíblicas repetidas entre novenas en las 1.071 jornadas, según la extracción de referencias explícitas del campo `obra`. Esto no equivale a una revisión semántica completa de todas las paráfrasis.

## 3. Cierre documental y aprobación del bloque 47–71

La revisión posterior completó los 18 campos de edición/traducción y los 46 localizadores directos que estaban vacíos. En las 90 jornadas del bloque el resultado es:

- `edicion_o_traduccion`: 90/90 completas.
- `url_fuente`: 90/90 completas.
- Filas con campos documentales vacíos: 0.
- Las fuentes personales de Bernardita se identifican como reproducción manuscrita y transcripción pastoral, con traducción propia y sin presentarlas como edición crítica.
- Para Clara de Asís se identifica la traducción española de Joaquín M. Beltrán, O.F.M. (Directorio Franciscano, 1998), con la cautela sobre la edición crítica.
- Para Michael McGivney se distingue el Ángelus del papa Francisco del 1-11-2020 de la información biográfica de Knights of Columbus; no se atribuyen al beato palabras del Papa.
- Los localizadores bíblicos identifican *El libro del Pueblo de Dios* (1990) y apuntan al capítulo concreto en el repositorio bíblico de la Santa Sede.

El usuario aprobó globalmente el bloque completo el 2027-01-01. Las 90 filas quedaron en `revision_editorial=aprobada_por_usuario`. Esta aprobación no altera los estados de derechos ni autoriza la integración en la PWA.

## 4. Estado y alcance después de la aprobación

- Las novenas 47, 48, 49, 56, 57, 58, 68, 69, 70 y 71 están aprobadas editorialmente, nueve jornadas cada una.
- La matriz maestra conserva 1.071 registros, 29 columnas, claves únicas y cero filas malformadas.
- Los duplicados bíblicos exactos entre novenas siguen en cero según el control de referencias explícitas.
- Las diez novenas conservan sus estados individuales de derechos. La revisión jurídica transversal sigue siendo una compuerta previa a integrar/publicar.
- Los JSON permanecen intactos y `integracion_app=no_integrada`.
- El PR #246 permanece abierto, Draft y sin fusionar.

**Siguiente paso:** continuar con la primera novena todavía pendiente según el orden vigente de los catálogos y la matriz. No saltar ninguna novena pendiente ni comenzar por el número más alto del bloque.

## 5. Revisión semántica de similitudes

Se compararon los campos de tema, título, enfoque, lectura/paráfrasis, reflexión, intención y pregunta de las 90 jornadas del bloque contra las 1.071 jornadas de la matriz maestra. Se aplicó una detección de similitud léxica (coseno sobre términos normalizados) como filtro de revisión, no como sustituto del juicio editorial.

- En el primer barrido aparecieron solapamientos en cierres de novena y en temas pastorales compartidos (trabajo, silencio, Eucaristía, vocación y devoción mariana).
- Se reescribieron y diferenciaron los cierres de Santa Bárbara d9, San Roque d9, Michael McGivney d9 y Clara Fey d7.
- Se precisaron los enfoques de San Pancracio d4 (preparación y formación laboral, no repetición de la dignidad del empleo), Michael McGivney d1 (ministerio sacerdotal en favor de familias trabajadoras e inmigrantes), Clara Fey d5 (presencia de Cristo en la misión educativa) y San Chárbel d3–d4 (liturgia comunitaria maronita y tradición de oración oriental).
- Se revisaron los pares temáticos restantes. La coincidencia temática no implica duplicación editorial: Bernardita y Juan Diego comparten el eje mariano, pero una jornada trata el discernimiento del testimonio de Lourdes y la otra la alabanza del Magníficat; Chárbel, Juan Bautista y Benito comparten el silencio, pero sus enfoques son respectivamente la tradición eremítica maronita, la preparación en el desierto y la disciplina monástica; las jornadas sobre empleo distinguen preparación laboral, dignidad del trabajo y ética del desempeño.
- **Resultado tras las correcciones:** no quedan pares inter-novena por encima del umbral de revisión léxica 0,45 en los campos comparados. Se conservan coincidencias pastorales intencionales por tratarse de temas transversales de la vida cristiana, sin reutilización de la misma reflexión ni de la misma propuesta textual.

La revisión semántica es un control editorial de similitud textual y temática; no certifica por sí sola exactitud doctrinal ni reemplaza la lectura humana de cada jornada.

## 6. Estado documental actualizado

- Bloque 47–71: 90/90 jornadas con campo de edición/traducción y URL de localización completos.
- Matriz maestra: 1.071 filas, 29 columnas, cero filas malformadas y cero claves duplicadas.
- Referencias bíblicas explícitas duplicadas entre novenas: cero en el control automático de la matriz completa.
- Similitud léxica inter-novena superior a 0,45 para las 90 jornadas: cero después de las correcciones.
- Las diez novenas están `aprobada_por_usuario` tras la aprobación global del 2027-01-01.
- JSON intactos, sin integración y PR #246 sin fusionar.
