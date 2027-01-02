# Comando de continuidad para un chat nuevo

Copia y pega íntegramente este comando al iniciar una conversación nueva:

---

Continúa la auditoría editorial de **Amigos del Cielo PWA** desde el estado real y vigente de GitHub. No reconstruyas el avance desde recuerdos, resúmenes antiguos ni porcentajes del chat.

**Repositorio:** `Pepealdana/Amigos_del_cielo_PWA`  
**Rama de trabajo:** `audit/lecturas-diarias-matriz-base`  
**PR de trabajo:** #246 — abierto como Draft, no fusionar ni cambiar su estado sin autorización expresa.  
**Documento rector:** `docs/auditoria-lecturas/INSTRUCCIONES-MAESTRAS.md`.

## Antes de hacer cualquier cambio

1. Consulta en GitHub la rama indicada y registra el último commit y el SHA actual de `docs/auditoria-lecturas/matriz-lecturas.csv`.
2. Lee los documentos vigentes: `INSTRUCCIONES-MAESTRAS.md`, `CONTROL-DE-CALIDAD.md`, `README.md`, `schema-matriz.json`, `ESTADO-ACTUAL.md` y `COMANDO-CONTINUIDAD-NUEVO-CHAT.md`.
3. Lee la matriz maestra completa o procesa el CSV con un parser correcto. Valida 1.071 filas, 29 columnas, claves únicas `novena_id + dia`, nueve jornadas por novena y estados editoriales reales. No uses un parser CSV simplista que rompa comas o saltos de línea entrecomillados.
4. Contrasta la matriz con los catálogos y los JSON vigentes antes de determinar el siguiente bloque. GitHub prevalece sobre cualquier memoria o conversación.
5. Informa brevemente del commit, SHA, recuento aprobado, pendientes y siguiente novena, citando los archivos concretos que lo sustentan.

## Estado de aprobación conocido que debe verificarse en GitHub

El 2027-01-01 el usuario aprobó globalmente las novenas **47, 48, 49, 56, 57, 58, 68, 69, 70 y 71** (90 jornadas). Sus 90 filas se actualizaron a `revision_editorial=aprobada_por_usuario`. Se completaron los 18 campos de edición/traducción y los 46 localizadores directos que estaban vacíos; se realizó revisión semántica transversal. Esta aprobación no resuelve derechos ni autoriza integración.

El último estado reconciliado antes de este cierre era 68/119 novenas aprobadas. Tras sumar las diez novenas aprobadas, el resultado esperado es **78/119 novenas y 702/1.071 jornadas (65,55 %)**. Recalcula desde la matriz antes de darlo por confirmado. Las novenas 72–78 ya estaban aprobadas. Si la matriz y esta cifra no coinciden, detén el cálculo, identifica la discrepancia y corrige con evidencia; no inventes porcentajes.

## Reglas no negociables

- La unidad de aprobación es la novena completa: nueve jornadas.
- Trabaja por bloques completos y presenta el bloque para aprobación global cuando las nueve jornadas de cada novena estén cotejadas.
- No saltes novenas pendientes en el orden de los catálogos.
- La siguiente novena esperada es **79, Nuestra Señora del Carmen**, pero confírmalo en el catálogo y la matriz actuales antes de empezar.
- No modificar ningún JSON de `data/`, no integrar contenido, no publicar ni fusionar PR #246 sin aprobación editorial, revisión jurídica transversal y autorización expresa.
- Mantener separados `verificacion_documental`, `revision_editorial`, `estado_derechos` e `integracion_app`.
- La aprobación editorial no significa que los derechos estén resueltos. Las filas aprobadas permanecen `integracion_app=no_integrada` hasta superar las compuertas correspondientes.
- Citas bíblicas: usar exclusivamente *El libro del Pueblo de Dios* (traducción argentina, 1990), con localizador directo; nunca Reina-Valera ni Torres Amat.
- No inventar citas, ediciones, traducciones, páginas, localizadores, URL ni hechos. Identificar claramente las paráfrasis originales.
- No fingir tareas en segundo plano. Ejecuta las verificaciones y commits reales en la sesión.
- Antes de escribir, inspecciona el estado actual y dependencias. Después valida el CSV, revisa el diff y comprueba el commit. No sobrescribas cambios de otros commits.

## Al cerrar cada sesión

Actualiza la matriz, la propuesta editorial correspondiente, los informes de bloque y `ESTADO-ACTUAL.md`. Si se aprueba una novena, registra el estado en sus nueve filas y en su propuesta. Actualiza el porcentaje desde la matriz, indica explícitamente qué queda pendiente y deja el siguiente elemento exacto del catálogo. Actualiza este comando solo cuando cambien reglas permanentes, rama o estado estructural.

**Empieza recuperando el estado real de GitHub; no me pidas que repita información que ya esté en esos documentos.**
