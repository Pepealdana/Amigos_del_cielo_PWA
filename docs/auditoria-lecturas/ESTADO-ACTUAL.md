# Estado actual — Auditoría de lecturas y reflexiones

> **Bitácora operativa.** Actualizar este archivo al terminar cada sesión de trabajo y después de cada avance persistente relevante. Los datos de esta bitácora son una referencia de continuidad: antes de actuar, comprobar siempre GitHub y los archivos reales.

## 1. Estado general

- Proyecto: Amigos del Cielo (PWA).
- Trabajo: auditoría de lecturas, citas, reflexiones y preguntas de oración.
- Alcance: 119 novenas ordinarias, 9 jornadas cada una (1.071 registros).
- Excluidas del esquema ordinario: Divina Misericordia y Novena de Aguinaldos.
- Estado editorial: **fase de preparación documental; todavía no se ha iniciado la auditoría de jornadas ni se ha aprobado ninguna cita nueva**.
- La matriz inicial contiene 1.071 filas, pero sus temas, títulos e intenciones todavía deben cotejarse y transcribirse desde los JSON vigentes. Los campos editoriales de investigación y redacción siguen pendientes.
- No confundir estructura creada con contenido auditado.

## 2. Ubicación en GitHub

- Repositorio: `Pepealdana/Amigos_del_cielo_PWA`.
- Rama de trabajo: `audit/lecturas-diarias-matriz-base`.
- Pull Request: [#246 — docs: crear base de auditoría de lecturas diarias](https://github.com/Pepealdana/Amigos_del_cielo_PWA/pull/246).
- Destino del PR: `main`.
- Estado registrado al crear esta bitácora: PR abierto, draft, no fusionado.
- Último commit confirmado al crear esta bitácora: `80b18fba98a53e7742e0da5f1a20c1ce0a03505a` — instrucciones maestras.
- Commit anterior conocido en la rama: `9c19a07c77acbcbf12335a967914121bcbaf77fb`.
- **Antes de continuar:** consultar PR #246 y confirmar head SHA actual. No asumir que el SHA anterior sigue siendo el último después de nuevas sesiones.

## 3. Archivos de control

En `docs/auditoria-lecturas/`:

- `INSTRUCCIONES-MAESTRAS.md`: documento rector obligatorio.
- `ESTADO-ACTUAL.md`: esta bitácora.
- `README.md`: propósito, alcance, criterios y método.
- `matriz-lecturas.csv`: matriz de trabajo de 1.071 jornadas.
- `schema-matriz.json`: definición de campos y estados.
- `fuentes.json`: registro de fuentes.
- `CONTROL-DE-CALIDAD.md`: lista de comprobación y criterio de cierre.

## 4. Inventario y orden de trabajo

Recorrer los catálogos maestros en este orden, respetando exactamente el orden de sus elementos:

1. `data/catalog/santos.json`
2. `data/catalog/beatos.json`
3. `data/catalog/maria.json`
4. `data/catalog/devociones.json`

No ordenar alfabéticamente ni reconstruir el orden de memoria. Inventario confirmado: primera novena San José (`san-jose`); última Santo Niño de Atocha (`santo-nino-de-atocha`). Verificar siempre el catálogo real antes de decidir el siguiente elemento.

## 5. Punto exacto de reanudación

- Novena que corresponde abordar primero: **San José** (`san-jose`).
- Estado de San José: **cotejo estructural inicial completado; auditoría editorial de citas todavía pendiente**.
- Días cotejados con el JSON vigente: 1–9. Se transcribieron a la matriz los temas, títulos e intenciones de cada jornada.
- Commit de matriz confirmado: `0e44bcefb3918bf91cb471d0ba262fb5826c5445`.
- Hallazgo pendiente: en `data/san-jose.json`, el campo global `metadata.bibleTranslation` declara `Reina-Valera 1909`, mientras que las nueve entradas `days[].bible.translation` declaran `Torres Amat (edición de 1836)`. No se ha modificado el JSON. Debe auditarse y resolverse esta contradicción antes de considerar fiables las referencias bíblicas existentes.
- Siguiente acción: revisar la coherencia de referencias bíblicas y metadatos de San José; después comenzar la investigación de citas/reflexiones para cada jornada conforme a `INSTRUCCIONES-MAESTRAS.md` y `CONTROL-DE-CALIDAD.md`.
- Guardar los cambios en GitHub mediante commits frecuentes en la rama de trabajo. Confirmar cada commit y actualizar esta bitácora.
- No fusionar PR #246 ni cambios posteriores a `main` sin revisión, validaciones y autorización explícita del usuario.

## 6. Decisiones y restricciones que deben conservarse

- La cita debe ser auténtica, pertinente y verificable; priorizar fuente primaria/oficial.
- No usar Reina-Valera ni traducciones bíblicas no católicas.
- Registrar edición/traducción, ubicación, procedencia, fecha y URL de verificación.
- Atribución no equivale a permiso. Evaluar derechos; no asumir dominio público por estar en una web eclesial.
- Reflexión original y pregunta concreta, específicas de la jornada.
- Controlar duplicados de citas y reflexiones en el conjunto de las novenas.
- Para advocaciones marianas, investigar la advocación específica; no reciclar frases marianas genéricas.
- No marcar como aprobada, integrada o validada una jornada sin evidencia de todos los controles.
- La matriz no actualiza automáticamente los JSON de la PWA. Cada cambio aprobado debe integrarse en el JSON y validarse por separado.
- No declarar una novena terminada hasta que sus nueve jornadas estén completas, revisadas e integradas.

## 7. Registro de sesiones y commits

Mantener las entradas nuevas en orden cronológico inverso. Registrar solo trabajo realmente realizado y confirmado.

### 2026-12-31 — creación de la base de continuidad

- Se creó `INSTRUCCIONES-MAESTRAS.md` en la rama de trabajo.
- Commit confirmado: `80b18fba98a53e7742e0da5f1a20c1ce0a03505a`.
- Se crea esta bitácora para registrar el punto de reanudación.
- No se ha iniciado la transcripción de temas/títulos/intenciones de San José ni la selección de citas.

### Antes de 2026-12-31 — base documental inicial

- PR #246 abierto como draft; no fusionado.
- La estructura inicial incluye README, matriz CSV, schema JSON, fuentes y control de calidad.
- La matriz se validó estructuralmente con 1.071 filas de datos, 119 identificadores y 9 días por novena.
- La matriz inicial no contiene todavía los temas, títulos e intenciones cotejados desde los JSON.



### 2026-12-31 — primer cotejo de San José

- Se verificó en `data/catalog/santos.json` que San José es el primer registro publicado y que su `sourceFile` es `data/san-jose.json`.
- Se leyó el JSON vigente en `main` y se cotejaron sus nueve días.
- Se completaron en las nueve filas de San José los campos `tema_dia`, `titulo_dia` e `intencion_dia` de la matriz.
- Commit de matriz confirmado: `0e44bcefb3918bf91cb471d0ba262fb5826c5445`.
- Hallazgo para revisar: el JSON tiene una contradicción entre `metadata.bibleTranslation` (Reina-Valera 1909) y `days[].bible.translation` (Torres Amat, edición de 1836). No se modificó el JSON; se debe resolver documentalmente antes de validar sus citas bíblicas.
- No se ha seleccionado ni aprobado ninguna cita nueva. Las nueve jornadas siguen pendientes de auditoría editorial.

## 8. Instrucción breve para abrir un chat nuevo

Copiar y pegar el siguiente texto sin modificar:

> Lee `docs/auditoria-lecturas/INSTRUCCIONES-MAESTRAS.md` y `docs/auditoria-lecturas/ESTADO-ACTUAL.md` del repositorio `Pepealdana/Amigos_del_cielo_PWA`. Verifica el estado real de GitHub, la rama y el último commit. Retoma el trabajo desde el siguiente paso registrado, respetando todos los criterios y sin repetir tareas ya completadas.

### Comportamiento esperado al recibir la instrucción

1. Leer ambos documentos desde GitHub; no depender de recuerdos ni resúmenes de chats anteriores.
2. Consultar el PR y verificar rama, estado, último commit y cambios reales.
3. Leer los archivos fuente necesarios para el siguiente paso.
4. Comparar la bitácora con el contenido real y corregir cualquier desfase antes de trabajar.
5. Explicar brevemente el punto confirmado y ejecutar el siguiente paso, sin pedir al usuario que vuelva a explicar el proyecto.
6. Si no se puede acceder a GitHub o verificar un dato, decirlo expresamente; nunca inventar ni fingir que se leyó.
7. Al cerrar la sesión, actualizar esta bitácora y confirmar el commit. Si no se pudo guardar, indicar claramente que el estado no quedó persistido.

---

**Última actualización registrada:** 2026-12-31.  
**Siguiente paso:** auditar la contradicción de traducción bíblica en San José y continuar con la investigación documental de sus nueve jornadas.
