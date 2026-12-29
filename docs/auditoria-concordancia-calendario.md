# Concordancia entre catálogo y contenido — Bloque B2.2

**Base:** `main` después del PR #127.
**Alcance:** comparación automatizada de metadatos entre cada registro de los catálogos V2 y el archivo indicado por `sourceFile`.

## Qué comprueba

El validador compara, para cada registro publicado:
- Identificador del registro (`id`).
- Nombre de catálogo y nombre del contenido.
- Presencia y valores de `feast.day`, `feast.month`, `feast.text`, `feast.movable`, `feast.liturgicalRank` y `feast.type`.
- Cuando ambos lados declaran `calendarEvents`, compara IDs, tipo, regla de fecha, ámbito, rango, visibilidad, programación y referencias de fuente.

## Tratamiento de discrepancias

- Un `id` distinto se registra como advertencia: puede ser un alias histórico y debe comprobarse antes de cambiar referencias.
- Diferencias de nombre, campos ausentes o valores distintos en `feast` son advertencias editoriales.
- Diferencias de `calendarEvents` son advertencias editoriales.
- No se sincronizan archivos automáticamente ni se elige un lado como correcto.
- No se infiere un rango litúrgico, ámbito o fecha a partir del otro archivo.

## Por qué no se corrigen datos en esta etapa

El catálogo y el contenido pueden tener funciones distintas y algunas diferencias podrían ser intencionales. Antes de corregirlas hay que verificar la fuente, jurisdicción y uso de cada fecha. La comparación automatizada solo identifica dónde hace falta revisión.

## Próximo paso

Después de que CI ejecute el validador sobre todos los registros, se debe clasificar cada advertencia como:
1. discrepancia real que requiere corrección respaldada;
2. diferencia intencional que debe documentarse;
3. dato insuficiente que requiere fuente adicional.

No se modifica el catálogo ni los contenidos de novenas en este PR.


## Priorización B2.9

La auditoría B2.9 prioriza Andacollo y Las Lajas para modelar eventos particulares sin perder la compatibilidad heredada; Guadalupe y Rocío quedan clasificados como diferencias de nombre/migración que requieren decisión editorial y técnica.


## Comparación global de las 35 advocaciones marianas — PR #239 (29-12-2026)

Se compararon los 35 registros de `data/catalog/maria.json` con el archivo `sourceFile` correspondiente en la rama editorial del PR #239.

### Resultado de concordancia

- **35/35 archivos encontrados y JSON válido.**
- **35/35 identificadores de contenido y catálogo revisados.** Se mantienen siete pares de identificadores históricos distintos, documentados abajo; no se renombraron para evitar romper referencias.
- **35/35 nombres de catálogo y contenido alineados** tras normalizar las diferencias de Carmen, Fátima, Lourdes, Las Lajas y Andacollo.
- **35/35 metadatos de fiesta concordantes** en presencia y valor de `day`, `month`, `text`, `movable`, `liturgicalRank` y `type`.
- **35/35 listas de `calendarEvents` concordantes** en identificador, tipo, etiqueta, regla de fecha, ámbito, rango, visibilidad, programación y fuentes.
- El catálogo contiene **27 eventos** y **30 referencias de fuente**; el registro central contiene **49 fuentes**.
- No quedan referencias de fuente huérfanas y no se detectaron problemas de cardinalidad de `schedulesNovena` en los eventos existentes: cada ficha que declara eventos tiene exactamente un evento programador.

### Identificadores históricos conservados

Estos pares identifican la misma advocación y se conservan como alias históricos; no se deben cambiar sin revisar primero las referencias cruzadas y rutas que los consumen:

| ID del catálogo | ID del archivo de contenido |
|---|---|
| `nuestra-senora-de-las-lajas` | `nuestra-senora-del-rosario-de-las-lajas` |
| `virgen-del-valle` | `nuestra-senora-del-valle` |
| `virgen-de-chiquinquira-de-maracaibo` | `nuestra-senora-del-rosario-de-chiquinquira-de-maracaibo` |
| `virgen-del-cisne` | `nuestra-senora-de-el-cisne` |
| `virgen-de-andacollo` | `nuestra-senora-del-rosario-de-andacollo` |
| `virgen-de-montserrat` | `nuestra-senora-de-montserrat` |
| `virgen-del-rocio` | `nuestra-senora-del-rocio` |

### Observaciones fuera de la concordancia de campos

La concordancia de catálogo y ficha no certifica por sí sola que cada rango tenga modelado su ámbito territorial. Se identificaron rangos declarados sin un evento litúrgico territorial equivalente, que requieren completar la modelación con fuentes explícitas:

- Santa María la Antigua — Solemnidad nacional de Panamá.
- Nuestra Señora Reina de la Paz — Solemnidad propia de El Salvador.
- Nuestra Señora de la Divina Providencia — Solemnidad propia de Puerto Rico.
- Nuestra Señora de la Almudena — celebración propia de Madrid.
- Nuestra Señora del Valle — Fiesta en su ámbito eclesial venezolano.
- Nuestra Señora del Rosario de Chiquinquirá de Maracaibo — Solemnidad patronal local.
- Nuestra Señora de Covadonga — celebración propia de Asturias.
- Nuestra Señora de Montserrat — celebración propia de Cataluña.
- Nuestra Señora de El Quinche — el archivo conserva el campo heredado superior `liturgicalRank: "Fiesta"`, pero el catálogo no lo refleja en `feast` y su evento no declara rango.

La Inmaculada Concepción y Lourdes mantienen sus rangos del calendario general; no requieren un evento territorial para expresar ese rango universal.

El campo heredado de nivel raíz `liturgicalRank` no forma parte de la comparación de concordancia definida en el validador actual. Debe revisarse en una etapa específica para evitar que rangos particulares se presenten como universales por los componentes de interfaz que consultan ese campo como alternativa.

### Correcciones aplicadas durante la comparación

- Se alinearon los nombres de Carmen, Fátima y Lourdes con el nombre canónico del catálogo; se armonizaron Las Lajas y Andacollo conservando el título devocional completo.
- Se sincronizaron en las fichas los eventos territoriales de Fátima, Luján, Coromoto, Suyapa, Caridad del Cobre, Altagracia, Copacabana, Nuestra Señora de los Ángeles, Treinta y Tres y Pilar.
- Se corrigió en el catálogo la etiqueta de vísperas de Las Lajas para que no afirme un rango litúrgico no demostrado.
- Se completó el registro de la fuente de la Conferencia Episcopal Boliviana para la celebración devocional de Copacabana del 5 de agosto.

Este resultado corresponde a la rama `editorial/reina-de-la-paz-correction-1692`; no equivale a validación de CI ni a aprobación doctrinal de los rangos que siguen pendientes de modelación territorial.


### Precisión editorial de Las Lajas — 29-12-2026

La programación local de 2026 distingue las vísperas del 15 de septiembre y la celebración patronal central del 16. La noticia de Radio Ipiales es una fuente periodística secundaria y no constituye decreto ni calendario litúrgico propio. Por ello, ambos registros se mantienen como eventos pastorales locales, visibles en calendario, con rango litúrgico nulo. El evento del 15 conserva la programación de la novena; el del 16 no la programa. La prueba E2E debe comprobar esta clasificación prudente y no exigir una Solemnidad que la fuente disponible no acredita como rango técnico.
