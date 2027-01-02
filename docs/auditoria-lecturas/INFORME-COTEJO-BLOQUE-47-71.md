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


## Reconstrucción estructural controlada — 2027-01-01

Se conservó una copia byte a byte de la matriz original en `respaldo-matriz-lecturas-antes-reconstruccion-2027-01-01.csv` (commit `959e0497da283a6ab56853af359c1941052a35a4`). La matriz maestra no fue sobrescrita.

Se reconstruyeron los 90 registros del alcance en `matriz-lecturas-bloque-47-71-reconstruida.csv` (commit `9398b75ec80bbc27ced70279bc7b84c290ea7934`), usando los diez JSON vigentes como fuente de tema, título e intención y las diez propuestas editoriales como base para las lecturas, reflexiones, preguntas, compromisos y oraciones.

**Validación estructural ejecutada:** 90 registros; 29 columnas por registro; 10 identificadores; nueve días por identificador; 90 claves `novena_id + dia` únicas; CSV serializado con comillas y escape de comillas dobles. No se detectaron filas con columnas adicionales ni claves duplicadas.

**Límite documental que no se oculta:** la reconstrucción normaliza el esquema, pero no convierte en verificadas las fuentes que la propuesta no localiza de forma individual. En varios registros faltan edición/traducción, URL directa o justificación documental individual; el control de repetición global tampoco se ha vuelto a ejecutar sobre las 1.071 jornadas. Esos campos permanecen vacíos cuando no hay dato verificable en la fuente de trabajo, y el estado de revisión se conserva como `propuesta_en_revision`; el control de repetición se marca `pendiente_de_cotejo_global`. No se inventan autores, páginas ni enlaces.

San Nicolás de Tolentino conserva exactamente las intenciones del JSON vigente en sus nueve días. Derechos: `cita_por_evaluar` por separado. Integración: `no_integrada`. No se modificaron JSON ni se fusionó el PR.

**Decisión:** el archivo reconstruido queda como matriz de trabajo normalizada del bloque, no como sustituto automático de la matriz maestra ni como declaración de aprobación editorial. Para cerrar el bloque todavía hace falta el cotejo documental individual de los campos señalados y la aprobación global del usuario.


### Segunda validación estructural del consolidado

El consolidado se volvió a validar después de recuperar las reflexiones desde los JSON cuando la propuesta no tenía un campo separado y de marcar expresamente las justificaciones que no estaban documentadas. Resultado final comprobado en GitHub: 90 filas, 29 columnas por fila, 90 claves únicas, ninguna fila malformada. Los diez registros de San Nicolás mantienen las intenciones del JSON.

Quedan **63 celdas de edición/traducción** y **50 celdas de URL directa** sin dato individual verificable en los documentos de trabajo. No se rellenaron con datos inferidos. El estado documental de esos registros no puede elevarse por la sola reconstrucción del CSV. El control de repetición permanece pendiente de cotejo global. La matriz maestra original continúa intacta; el consolidado es el artefacto normalizado de trabajo.


### Corrección posterior — saneamiento de campos contaminados (2027-01-01)

Se volvió a inspeccionar el CSV normalizado completo, no solo su número de columnas. Se detectó que algunas celdas de fuente y pregunta contenían también los apartados «Para meditar», «Compromiso», «Oración» y, en el día 9 de Michael McGivney, el bloque «Control de conjunto». Esos contenidos estaban concatenados dentro de campos que debían ser independientes.

Se corrigieron los 90 registros: se separaron las referencias de obra/localización/procedencia de las preguntas y compromisos; se eliminaron de observaciones las copias redundantes de compromisos y oraciones; y se reconstruyó específicamente el día 9 de McGivney a partir de su sección correspondiente en la propuesta editorial. No se modificaron los JSON.

**Validación posterior al saneamiento:** 90 filas; 29 columnas por fila; 90 claves únicas; ninguna fila malformada; no queda el encabezado «Control de conjunto» incrustado en la matriz. Commit: f708cfcc3985b7187b1fcae951c968b1533e12fc.

Esta reparación corrige la contaminación estructural detectada, pero no convierte automáticamente las fuentes en verificadas. Se mantienen pendientes el cotejo documental individual de las referencias, los datos de edición/traducción que no estén expresamente identificados en las propuestas y el control transversal de repetición frente a las 1.071 jornadas. Por ello, las 10 novenas siguen en propuesta_en_revision, con integracion_app=no_integrada, y el bloque no se declara aprobado.
