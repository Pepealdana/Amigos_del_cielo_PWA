# Diseño propuesto: modelo de eventos de calendario

**Estado:** propuesta técnica para revisión. No implementa cambios de comportamiento ni modifica los datos de las novenas.

**Base de análisis:** rama `main`, commit `f8d9dc12d3da808cd9e54176b35b823cb1eea84f` (PR #121).

## 1. Problema observado

El campo actual `feast` representa una única fecha o regla de fecha. Además de mostrarla, la aplicación la utiliza para:

- calcular la celebración y el día de inicio de una novena;
- seleccionar la celebración del día y ordenar candidatas en Inicio;
- construir la agenda de próximas novenas;
- mostrar la fecha en portada y lectura;
- presentar metadatos en biblioteca, tarjetas, búsqueda y fichas.

Por tanto, no es seguro convertir `feast` directamente en un array ni tratar todas las celebraciones nuevas como fechas que deben programar una novena.

Caso documentado en PR #121: Nuestra Señora de los Desamparados tiene una fecha litúrgica propia descrita por la fuente eclesiástica de Valencia (sábado anterior al segundo domingo de mayo) y una celebración pública documentada en domingo. El `feast` actual conserva solo la fecha dominical que hoy se usa para programar la novena.

## 2. Objetivos y límites

### Objetivos

1. Permitir más de un evento por contenido.
2. Diferenciar celebración litúrgica, celebración pública/devocional y otros eventos pastorales.
3. Registrar el ámbito territorial o eclesiástico al que aplica cada fecha.
4. Asociar rango litúrgico solo cuando exista una fuente competente y explícita.
5. Conservar la fecha que programa la novena de forma inequívoca.
6. Mantener compatibilidad con registros actuales y funcionamiento offline.
7. Permitir que la agenda filtre eventos por fecha y ámbito sin duplicar fichas.

### Fuera de alcance

- No convertir automáticamente las fechas populares en fiestas litúrgicas.
- No inferir solemnidades, memorias o fiestas por el nombre del evento.
- No cambiar fechas de los 119 contenidos en bloque.
- No sustituir ni eliminar `feast` en la primera fase.
- No alterar el calendario universal, particular o diocesano sin fuentes adecuadas.

## 3. Modelo propuesto

Añadir una propiedad opcional `calendarEvents` a los registros del catálogo maestro. Cada elemento representa una celebración independiente:

```json
{
  "calendarEvents": [
    {
      "id": "desamparados-valencia-liturgica",
      "type": "liturgical",
      "label": "Fiesta litúrgica propia",
      "dateRule": {
        "type": "nth-weekday",
        "month": 5,
        "weekday": 0,
        "occurrence": 2,
        "offsetDays": -1
      },
      "scope": {
        "type": "particular",
        "country": "ES",
        "region": "Valencia",
        "authority": "Archidiócesis de Valencia"
      },
      "rank": null,
      "sourceIds": ["archivalencia-sintesis-historica"],
      "displayInCalendar": true,
      "schedulesNovena": false
    },
    {
      "id": "desamparados-valencia-publica",
      "type": "public",
      "label": "Celebración pública",
      "dateRule": {
        "type": "nth-weekday",
        "month": 5,
        "weekday": 0,
        "occurrence": 2,
        "offsetDays": 0
      },
      "scope": {
        "type": "local",
        "country": "ES",
        "region": "Valencia",
        "authority": "Celebración pública diocesana"
      },
      "rank": null,
      "sourceIds": ["boa-valencia-mayo-2024", "programa-desamparados-2024"],
      "displayInCalendar": true,
      "schedulesNovena": true
    }
  ]
}
```

El ejemplo es ilustrativo del esquema, no una propuesta para publicar ya esos valores en producción. En particular, `rank: null` evita atribuir un grado no demostrado.

### Campos

| Campo | Requisito | Significado |
|---|---|---|
| `id` | Obligatorio, único por registro | Identificador estable del evento. |
| `type` | Obligatorio | `liturgical`, `public`, `devotional`, `pastoral` o `legacy-unknown` (solo compatibilidad). |
| `label` | Obligatorio | Nombre visible y comprensible. |
| `dateRule` | Obligatorio para eventos tipados; se omite en `legacy-unknown` | Regla estructurada para calcular la fecha. Los eventos `legacy-unknown` conservan la fecha original en `legacyFeast`. |
| `legacyFeast` | Obligatorio solo para `legacy-unknown` | Copia íntegra del objeto `feast` heredado; no se interpreta ni transforma en una regla tipada. |
| `scope` | Obligatorio | Ámbito universal, particular, diocesano, local, devocional o `unknown` (solo compatibilidad). |
| `rank` | Opcional | Rango solo si se ha verificado para ese ámbito. |
| `sourceIds` | Obligatorio para eventos litúrgicos | Referencias a fuentes documentales mantenidas en el registro. |
| `displayInCalendar` | Obligatorio | Indica si el evento aparece en la agenda. |
| `schedulesNovena` | Obligatorio | Único selector que permite usar ese evento para programar la novena. |

No se debe permitir que un evento público o devocional adquiera rango litúrgico por defecto. Los valores de `scope` y `rank` deben validarse conjuntamente.

## 4. Reglas de fecha

No depender del análisis de frases en español como única fuente de cálculo. Se propone un conjunto acotado de reglas tipadas:

- `fixed`: día y mes fijos.
- `easter-relative`: desplazamiento de días respecto a Pascua.
- `nth-weekday`: ordinal de día de semana en un mes, con desplazamiento opcional.
- `weekday-before` / `weekday-after`: solo si se necesita una regla más expresiva que no quede cubierta por `nth-weekday`.

La primera implementación debe incluir únicamente las reglas que tengan casos reales en el catálogo y pruebas verificables. Una regla desconocida o inválida debe producir `null` y no una fecha aproximada.

Convención propuesta para `nth-weekday`: domingo = 0, lunes = 1, ..., sábado = 6; `occurrence` comienza en 1. El desplazamiento se aplica después de encontrar la ocurrencia. Debe documentarse y probarse para cambios de año, mes y zona horaria local.

## 5. Compatibilidad y migración gradual

### Fase A — lectura compatible

- Mantener `feast` intacto.
- Añadir un adaptador que obtenga eventos desde `calendarEvents` cuando exista.
- Para registros sin `calendarEvents`, crear en memoria un evento heredado a partir de `feast`, preservando el objeto completo en `legacyFeast`; el evento `legacy-unknown` omite `dateRule`, que solo es obligatorio para eventos tipados. No forzar una conversión a una regla tipada que no pueda representarlo sin pérdida.
- El evento heredado utiliza `type: "legacy-unknown"`, `scope: { "type": "unknown" }` y `legacyFeast` con el objeto `feast` original; no incluye `dateRule`. No se infieren tipo litúrgico ni ámbito a partir de país, categoría, nombre o metadatos territoriales del contenido.
- Si el `feast` heredado es el que actualmente programa una novena, el adaptador conserva esa función y lo marca `schedulesNovena: true`; si no programaba una novena, no se le atribuye esa función.
- Los eventos `legacy-unknown` se pueden mostrar en la vista general para conservar el comportamiento, pero no se deben incluir ni excluir de vistas filtradas por ámbito como si su jurisdicción fuera conocida. La interfaz debe identificarlos como ámbito no determinado o aplicar una política explícita de inclusión neutral.
- No escribir datos migrados en tiempo de ejecución.

### Fase B — consumidores explícitos

Separar dos responsabilidades:

1. **Calendario de celebraciones:** consulta los eventos visibles, calcula fechas y filtra por ámbito.
2. **Programación de novenas:** selecciona exclusivamente el evento con `schedulesNovena: true`.

Las vistas de contenido deben mostrar la fecha principal definida por una función de presentación, no asumir que el primer evento del array es el principal.

### Fase C — migración editorial

Migrar solo registros auditados y con fuentes suficientes. Mantener `feast` como compatibilidad hasta que todos los consumidores estén migrados y las pruebas confirmen equivalencia. La retirada de `feast` requiere otro PR y una comprobación de cero referencias en código, datos y pruebas.

## 6. Consumidores que deben revisarse

La búsqueda inicial identificó referencias directas a `feast` en:

- `js/utils/dateUtils.js`: parseo, cálculo de festividad y programación de los nueve días.
- `js/render/home/inicio.js`: candidatas, celebración del día, agenda y mensaje de calendario.
- `js/services/dataService.js`: composición de metadatos de catálogo y contenido.
- `js/render/shared/card.js`: presentación de fecha.
- `js/render/home/favoritas.js` y `js/utils/searchUtils.js`: metadatos y búsqueda.
- `js/render/novena/componentes.js`, `portada.js` y `dia.js`: presentación y estado de calendario.
- `js/render/home/biblioteca.js`, `catalogo.js` y `camino.js`: presentación y filtros.
- `js/app.js`: ficha/modal de santo.

La búsqueda debe repetirse antes de implementar, porque estos resultados no sustituyen una auditoría exhaustiva de todas las referencias.

## 7. Validación de datos

Extender `scripts/validate-data.js` para verificar:

- `calendarEvents`, cuando exista, debe ser un array no vacío de objetos válidos.
- IDs únicos dentro de cada registro.
- Tipos, ámbitos y reglas de fecha pertenecientes a enumeraciones admitidas.
- Campos numéricos dentro de rango; por ejemplo, mes 1–12, weekday 0–6 y occurrence 1–5.
- `sourceIds` no vacío para eventos litúrgicos y referencias resueltas a un registro de fuentes.
- Como máximo un evento `schedulesNovena: true` por contenido.
- Si el contenido tiene una novena cuya programación depende de `feast` o de un evento del calendario, debe existir exactamente un evento con `schedulesNovena: true`. Si el contenido no tiene programación de novena, debe haber cero. No basta con validar únicamente el máximo de uno.
- Un registro con `calendarEvents` explícito no puede perder silenciosamente la fecha programadora: si aún se conserva `feast` como fallback temporal, la prioridad y la condición de fallback deben quedar explícitas y probadas; la opción preferida es exigir el evento programador en el propio array.
- `rank` ausente o nulo cuando no esté acreditado; nunca inferirlo.
- Coherencia entre el evento de programación y la fecha heredada durante la fase de compatibilidad.

## 8. Matriz mínima de pruebas

1. Un registro legado con `feast` conserva exactamente sus fechas calculadas.
2. Un registro con dos eventos produce dos celebraciones independientes.
3. Solo el evento marcado `schedulesNovena` programa los nueve días.
4. Un registro legado sin `calendarEvents` conserva el comportamiento de `feast` sin inferir tipo ni ámbito.
5. Un registro con `calendarEvents` que requiere programación de novena falla la validación si no tiene exactamente un evento programador.
6. El sábado litúrgico no desplaza por accidente la novena que usa la fecha pública.
7. Una fecha móvil se calcula correctamente en años consecutivos.
8. Un evento fuera del ámbito activo no aparece en una agenda filtrada por ámbito.
9. Fechas o reglas inválidas no generan celebraciones falsas.
10. Eventos `legacy-unknown` no se asignan a un ámbito por inferencia.
11. La búsqueda y las vistas muestran el texto de fecha correcto.
12. Los catálogos y los datos continúan disponibles offline tras una actualización del Service Worker.

## 9. Secuencia de implementación propuesta

1. **PR de diseño:** este documento; sin cambios de runtime.
2. **PR de utilidades:** normalizador/adaptador y cálculo tipado, con pruebas unitarias; sin migrar datos.
3. **PR de consumidores:** migrar programación de novenas y agenda mediante funciones de dominio, conservando salida actual para registros heredados.
4. **PR de validadores:** reglas de esquema y referencias de fuentes.
5. **PR piloto:** modelar un caso documentado con dos eventos y verificarlo en E2E.
6. **Migración editorial progresiva:** solo tras revisar cada fuente y ámbito.
7. **Retirada futura de compatibilidad:** solo con evidencia de que ningún consumidor depende de `feast`.

Cada PR debe ejecutar validación de datos, E2E, Lighthouse, Security Checks, Dependency Security, CodeQL, SBOM y validación de workflows. No se fusiona con checks pendientes o fallidos ni con hallazgos Codex sin resolver.

## 10. Decisiones pendientes antes del código

- Definir si `scope` se normaliza con IDs de una tabla de jurisdicciones o si en primera fase basta un objeto explícito con país, región y autoridad.
- Definir el registro de fuentes (`sourceIds`) y su política editorial.
- Confirmar si una novena puede tener más de un evento programador. La propuesta inicial lo limita a uno.
- Acordar qué evento se presenta como fecha principal cuando hay varios; no usar el orden del array como criterio implícito.

**Conclusión:** la opción más segura es añadir `calendarEvents` como extensión aditiva, conservar `feast` como compatibilidad temporal y separar la agenda de celebraciones de la fecha que programa cada novena. La implementación debe empezar por un adaptador probado, no por una migración masiva de los 119 registros.
