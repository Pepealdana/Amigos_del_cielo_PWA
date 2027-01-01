# Informe de cotejo y saneamiento — bloque de novenas 47–71

**Fecha:** 2027-01-01  
**Alcance:** novenas 47, 48, 49, 56, 57, 58, 68, 69, 70 y 71.  
**Regla:** JSON vigente como fuente de verdad para tema, título, intención, reflexión y compromiso; propuesta editorial como fuente de lectura, autoría, obra, localización y justificación. No se modifican JSON ni se integran contenidos.

## Resultado de cotejo

Se recuperaron y leyeron los diez JSON vigentes. Los diez contienen nueve jornadas cada uno. Se contrastaron con las propuestas editoriales disponibles. Las propuestas de 48, 49, 56, 57, 58, 69, 70 y 71 conservan, en lo visible y cotejado, los temas, títulos e intenciones principales del JSON. La propuesta 47 también conserva los nueve temas, títulos e intenciones y aporta las localizaciones documentales descritas en su ficha.

### Corrección obligatoria identificada: novena 68, San Nicolás de Tolentino

La matriz actual contiene intenciones desplazadas respecto del JSON vigente. Se debe reemplazar el campo `intencion_dia` de las nueve jornadas por el valor exacto del JSON. La discrepancia comprobada es:

| Día | Intención correcta según JSON |
|---|---|
| 1 | Por quienes buscan a Dios y desean comprender el sentido de su vida. |
| 2 | Por quienes atraviesan procesos de conversión y necesitan fortaleza. |
| 3 | Por estudiantes, docentes y personas que buscan la verdad. |
| 4 | Por quienes ponen sus capacidades al servicio de los demás. |
| 5 | Por quienes necesitan ordenar su vida y encontrar paz interior. |
| 6 | Por quienes viven dificultades y necesitan humildad para pedir ayuda. |
| 7 | Por enfermos, pobres y personas que necesitan acompañamiento. |
| 8 | Por quienes perseveran en una vocación o servicio difícil. |
| 9 | Por la intención particular con la que realizo esta novena. |

No se deben cambiar las intenciones del JSON. Los ajustes editoriales sugeridos anteriormente para esta novena no se consideran aprobados y no se aplican.

## Hallazgo estructural que impide una reparación segura de la matriz

El archivo `docs/auditoria-lecturas/matriz-lecturas.csv` presenta registros físicos con más de las 29 columnas del esquema. En el bloque examinado, las diez novenas tienen nueve líneas de inicio reconocibles, pero varias filas contienen comas no escapadas y observaciones con saltos de línea. El contenido de ciertas celdas queda desplazado; por ello, una reconstrucción automática por posición puede asignar una fuente, URL, estado o comentario a la columna equivocada.

No se sobrescribe la matriz maestra con una reparación heurística. Antes de sustituirla se debe:
1. conservar una copia exacta del CSV vigente;
2. reconstruir cada una de las 90 filas usando el JSON y la propuesta correspondiente;
3. serializar cada campo con comillas CSV RFC 4180 cuando contenga comas, comillas o saltos de línea;
4. validar exactamente 29 columnas por registro, 90 registros en el bloque, nueve días por novena y ningún identificador duplicado;
5. revisar que `revision_editorial` permanezca `propuesta_en_revision` y `integracion_app` permanezca `no_integrada` hasta aprobación del usuario;
6. no usar el estado de derechos para bloquear la aprobación editorial.

## Observaciones documentales que permanecen abiertas

- **47 Santa Bernardita:** la propuesta identifica localizaciones primarias para las dos fuentes personales sustitutas; falta cotejo visual/documental final de la reproducción manuscrita y de la carta antes de cerrar el expediente.
- **48 Santa Clara:** las localizaciones de Regla, Testamento y cartas se identifican por secciones; mantener las paráfrasis como paráfrasis, no como citas literales. Conviene incorporar una edición crítica/localización verificable de los textos de Clara.
- **49 San Chárbel:** no atribuirle escritos personales. Las fuentes oficiales citadas respaldan contexto biográfico y eclesial.
- **56 Santa Bárbara:** se corrigió la referencia académica genérica por el estudio historiográfico con DOI. Mantener la distinción entre culto y biografía legendaria.
- **57 San Roque:** la autoridad BnF respalda la cautela cronológica; las vidas tardías deben describirse como tradición hagiográfica.
- **58 San Pancracio:** se añadieron referencias institucionales a la catacumba y al culto romano. El Martirologio conserva formulación cautelosa; no convertir la tradición en biografía demostrada.
- **69 Clara Fey:** la propuesta cita fuentes institucionales; verificar que cada localización y cada atribución correspondan a la fuente indicada. No presentar la paráfrasis como cita literal.
- **70 Chiara Luce Badano:** la propia propuesta reconoce que las páginas exactas de la edición española de 2019 no han sido cotejadas. Las paráfrasis institucionales pueden conservarse como tales; no incorporar citas literales ni paginación inventada.
- **71 Michael McGivney:** se corrigió el uso improcedente de la carta de 1878 como fuente universal. La propuesta diferencia las palabras del papa Francisco de las del beato.

## Estado

Este informe registra el cotejo y los hallazgos; **no declara el bloque cerrado ni modifica estados de aprobación**. La matriz maestra no se reemplaza en esta operación porque el desplazamiento de campos hace insegura una corrección parcial. No se modificaron los diez JSON, no se integró contenido en la PWA y no se fusionó el PR.
