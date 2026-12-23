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
