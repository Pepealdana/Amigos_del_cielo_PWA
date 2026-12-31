# Análisis integral — Santa Rita de Casia

## Migración bíblica de 37 jornadas

Las nueve referencias de esta novena se cotejaron en El libro del Pueblo de Dios (traducción argentina, 1990) y sus citas literales de Torres Amat se sustituyeron por paráfrasis originales. La aprobación editorial previa se conserva; derechos e integración siguen pendientes.

## 1. Identificación y alcance

- Catálogo: n.º 20.
- ID: `santa-rita-de-casia`.
- Archivo: `data/santa-rita-de-casia.json`.
- SHA cotejado: `e537e032c24d077921df3bff29bd7229c052709a`.
- Jornadas: 9/9.
- Se recuperó el trabajo editorial previo de PR #243 y se cotejó con la ficha vigente. No se modificó el JSON.

## 2. Fuentes biográficas y límites históricos

Fuentes institucionales consultadas:
- Vatican News, ficha de Santa Rita: https://www.vaticannews.va/es/santos/05/22/s--rita-de-casia--religiosa-agustina.html
- Estado de la Ciudad del Vaticano, «22 de mayo: Santa Rita de Casia»: https://vaticanstate.va/es/component/content/article/22-de-mayo-santa-rita-de-casia.html?Itemid=356&catid=57
- Orden de San Agustín en España: https://blog.agustinos.es/orden-san-agustin/santos-agustinianos/santa-rita-de-casia/

Las fuentes no coinciden en el año de nacimiento: Vatican News menciona 1371; el portal del Estado de la Ciudad del Vaticano indica 1381. La ficha JSON vigente usa 1381. Se recomienda no tratar el año exacto como certeza uniforme y añadir una nota editorial de discrepancia.

La documentación institucional describe a Rita en las etapas de esposa, madre, viuda y religiosa agustina. También recoge el contexto de rivalidades familiares, la preocupación por evitar la venganza, el ingreso en el monasterio y la reconciliación entre familias. Los relatos sobre la espina pertenecen a la tradición hagiográfica: deben identificarse como tales y no como datos demostrados con el mismo grado que su vida religiosa.

## 3. Cotejo de las nueve lecturas

Traducción de referencia para el cotejo: El libro del Pueblo de Dios (traducción argentina, 1990), consultada en Vatican.va. Las formulaciones son paráfrasis editoriales originales, no citas textuales.

| Día | Referencia | Pertinencia | Verificación |
|---:|---|---|---|
| 1 | Sal 34,15 (numeración de El libro del Pueblo de Dios; Sal 33,15 Vulgata) | Apartarse del mal y buscar la paz | Cotejada |
| 2 | Rom 12,18 | Hacer lo posible por vivir en paz | Cotejada |
| 3 | Ef 4,32 | Compasión y perdón sin negar justicia | Cotejada |
| 4 | 1 Cor 15,58 | Perseverar en la obra del Señor | Cotejada |
| 5 | Jn 16,24 | Oración confiada al Padre en nombre de Jesús | Cotejada |
| 6 | 2 Cor 1,3-4 | Recibir consuelo y acompañar a quienes sufren | Cotejada |
| 7 | Is 32,17 | La paz como fruto de la justicia | Cotejada |
| 8 | Sal 55,23 (numeración de El libro del Pueblo de Dios; Sal 54,23 Vulgata) | Entregar las ansiedades a Dios | Cotejada |
| 9 | Rom 15,13 | Esperanza, gozo y paz en el Espíritu Santo | Cotejada |

### Precisiones de numeración

Las referencias a los Salmos se actualizaron a la numeración de El libro del Pueblo de Dios; la equivalencia con la numeración Vulgata queda indicada en la matriz.

## 4. Hallazgo de coherencia interna del JSON

Se detectó una discordancia en dos campos biográficos:
- Día 6: tema «El estigma y la cruz», pero el texto `life.text` describe la espiritualidad comunitaria y las tareas sencillas del monasterio.
- Día 7: tema «La reconciliación», pero `life.text` describe la tradición de la espina en la frente.

La propuesta mantiene los temas actuales y redacta reflexiones coherentes con ellos. Se recomienda, para una etapa posterior y con autorización, sustituir el texto biográfico del día 6 por la tradición de la espina, con cautela histórica, y el del día 7 por el episodio de reconciliación de las familias que abrió el camino de Rita al monasterio. No se modifica ahora el JSON.

### Redacción sugerida para corregir la desalineación

**Día 6 — campo `life.text`:** «La tradición agustiniana recuerda que, mientras Rita oraba ante el Crucifijo, una espina de la corona de Cristo le habría causado una herida en la frente. Este relato pertenece a la tradición hagiográfica y expresa su devoción a la Pasión; no debe presentarse como un dato histórico verificable ni como una invitación a buscar el sufrimiento».

**Día 7 — campo `life.text`:** «Según la tradición biográfica recogida por fuentes eclesiales, la reconciliación pública entre las familias enfrentadas fue decisiva para que Rita pudiera ingresar en el monasterio agustino. El episodio muestra que la paz necesita superar rivalidades y abrir caminos concretos de convivencia».

Estas son sugerencias para una futura corrección autorizada. No se han aplicado al JSON ni forman parte de la integración técnica.

## 5. Duplicados y derechos

- Cotejo literal contra 171 jornadas documentadas: no hay coincidencias exactas de estas nueve referencias ni duplicados entre ellas.
- El cotejo literal no descarta similitudes semánticas; el control semántico global sigue pendiente.
- El libro del Pueblo de Dios es la traducción bíblica de referencia. Su consulta en Vatican.va no concede licencia de reproducción; por ello se redactaron paráfrasis originales y se mantienen los derechos en evaluación.
- Los derechos de las nueve filas permanecen `cita_por_evaluar` por la política transversal del proyecto. La selección de una edición de bajo riesgo no equivale a una declaración final de autorización.

## 6. Estado de la novena

- Verificación documental: 9/9.
- Propuesta editorial: 9/9.
- Aprobación del usuario: 9/9; aprobada globalmente el 31-12-2026.
- Derechos: 9/9 `cita_por_evaluar`.
- Integración PWA: 0/9 (`no_integrada`).
- JSON y código de la aplicación: sin modificaciones.

**Estado:** propuesta aprobada globalmente por el usuario el 31-12-2026. No integrar ni modificar el JSON antes del cierre transversal de derechos y de la autorización técnica correspondiente.
