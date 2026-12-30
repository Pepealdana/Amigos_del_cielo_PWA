# Continuidad de la auditoría editorial — Amigos del Cielo

**Documento de control para todos los chats y agentes.** Leer antes de continuar el trabajo.

## Fuente de verdad

1. Criterio editorial vigente: [Matriz v2](./matriz-editorial-novenas-v2.md).
2. Estado por jornada: [Registro CSV v2](./registro-cotejo-novenas-v2.csv).
3. Antecedentes históricos: [Matriz anterior](./matriz-editorial-lecturas-119.md). No usar sus cifras como avance de la nueva auditoría.

## Directriz vigente

La sección diaria debe usar este orden: «Lectura y reflexión del día» (la cita breve y su atribución aparecen directamente debajo, sin subtítulo adicional); «Para meditar» (una sola pregunta); «Intención del día»; «Compromiso del día»; «Oración del día». No agregar otros títulos visibles. Después siguen las oraciones comunes existentes sin modificación. Eliminar transiciones y encabezados repetitivos. No modificar JSON, servicios ni contenido visible hasta completar auditoría y obtener autorización.

## Alcance y cautelas

Navidad/Aguinaldos y Divina Misericordia quedan excluidas y preservadas. Santo Niño de Atocha es ficha complementaria fuera del universo estándar. El universo declarado es 119 novenas/1.071 días, pero el inventario CSV en main arroja 118 fichas identificadas tras excluir esas tres fichas; hay nueve filas provisionales de inventario pendientes. Resolver esta diferencia antes de asignar una novena a ese espacio. No inventar datos ni inflar contadores.

## Cómo continuar en un chat nuevo

1. Leer este documento, la matriz v2 y el CSV v2 desde la rama de trabajo.
2. Consultar el último commit de la rama y verificar que los documentos coinciden con el repositorio.
3. Buscar la primera novena con estado distinto de aprobada/implementada; si está en revisión, continuar desde la primera jornada incompleta.
4. Leer el JSON de esa novena y reconstruir el contenido visible, incluidos servicios dinámicos.
5. Auditar las nueve jornadas con los criterios de la matriz.
6. Actualizar primero el CSV y después el resumen de la matriz/este documento, con evidencia y fecha.
7. Verificar mediante una nueva lectura de GitHub el contenido guardado y el SHA.
8. No fusionar PR ni modificar código de la PWA como parte de la auditoría documental, salvo instrucción expresa.

## Reglas anti-confusión

- Nunca reportar 104/119 como novenas editorialmente cotejadas: era inspección estructural histórica.
- Nunca reportar 8/119 como cierres: fueron revisiones estáticas parciales bajo criterios anteriores.
- El contador vigente de aprobaciones bajo v2 empieza en 0.
- No inferir texto visible a partir de JSON cuando intervienen servicios dinámicos.
- No considerar una cita válida sin fuente localizable y verificación de fidelidad.
- No marcar como aprobada una jornada con campos pendientes.
- Registrar cambios con commit SHA, fecha, novena/días afectados y siguiente paso.
- Si hay discrepancias de inventario o datos, detener el conteo y documentar la discrepancia; no rellenar por inferencia.

## Punto de partida

**Estado al crear esta versión:** estructura y registro preparados; auditoría editorial v2 aún no iniciada. Primera tarea: conciliar el inventario de 119 novenas con el CSV de 121 fichas y localizar la novena faltante respecto al alcance declarado. Después iniciar por la primera novena estándar del inventario conciliado.