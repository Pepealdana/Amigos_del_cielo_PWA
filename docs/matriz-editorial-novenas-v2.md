# Matriz editorial de novenas — nueva estructura diaria (v2)

**Estado:** preparada para recibir auditoría; todavía no contiene aprobaciones editoriales.  
**Fecha de creación:** 29 de diciembre de 2026.  
**Rama de trabajo:** `editorial/auditoria-lecturas-espirituales-119`  
**Registro operativo:** [registro-cotejo-novenas-v2.csv](./registro-cotejo-novenas-v2.csv)  
**Protocolo de continuidad:** [continuidad-auditoria-editorial.md](./continuidad-auditoria-editorial.md)

## 1. Objetivo

Auditar y preparar el contenido de «Lectura y reflexión del día» de cada novena para que sea breve, coherente, espiritualmente sustancial, verificable y sin secciones redundantes. La matriz documenta primero; no autoriza por sí sola cambios en la aplicación.

## 2. Estructura editorial obligatoria

Cada jornada estándar debe presentar, en este orden:

1. **Lectura y reflexión del día** — encabezado de la sección.
2. **Cita breve sin encabezado adicional** — texto para meditar, seguido de autor y obra/documento; numeral, capítulo o localización cuando exista.
3. **Para meditar** — una sola pregunta concreta derivada de la cita y del tema de la jornada.
4. **Intención del día** — petición breve, específica y pastoralmente clara.
5. **Compromiso del día** — acción concreta, realista y relacionada con la enseñanza.
6. **Oración del día** — oración breve dirigida al santo, beato, advocación o devoción correspondiente, relacionada con el tema y la intención.

Después de «Oración del día» continúan las oraciones comunes que ya existen en la aplicación, **sin cambios**.

### Texto de transición

No añadir transiciones genéricas entre cada bloque. Se eliminan las frases que repiten que llevemos la enseñanza a la vida, unamos la oración o presentemos la súplica cuando esa función ya está expresada por la pregunta, intención, compromiso u oración.

### Títulos visibles permitidos

Usar únicamente los títulos indicados por el usuario: «Lectura y reflexión del día», «Para meditar», «Intención del día», «Compromiso del día» y «Oración del día». La cita y su atribución van directamente bajo «Lectura y reflexión del día», sin crear un título extra como «Palabra para meditar». «Para meditar» aparece una sola vez y corresponde a la pregunta. No agregar subtítulos visibles adicionales.

### Reglas de contenido

- No inventar citas ni atribuciones. Si no se verifica la fuente, marcar pendiente; no presentar como cita literal una paráfrasis.
- Preferir una cita breve y pertinente a varios párrafos genéricos.
- La cita debe guardar relación con el santo/devoción y con el tema específico del día.
- La pregunta, intención, compromiso y oración deben aportar funciones distintas; evitar repetir la misma idea con otras palabras.
- No forzar una cita del santo si no existe una fuente fiable y pertinente. Puede utilizarse Escritura, Magisterio u otra fuente autorizada, debidamente identificada.
- Registrar edición, traducción, derechos y URL/localización bibliográfica.
- No modificar las oraciones comunes.
- No alterar todavía JSON, servicios ni contenido visible de la PWA durante la auditoría documental.

## 3. Exclusiones y alcance

- Navidad / Novena de Aguinaldos y Divina Misericordia: quedan fuera de esta normalización; preservar su estructura y textos.
- Santo Niño de Atocha: forma parte del universo estándar de 119 y se coteja en igualdad de condiciones con las demás novenas.
- Universo de trabajo declarado: 119 novenas × 9 jornadas = 1.071 jornadas. **Hay una discrepancia pendiente de conciliación:** el CSV de inventario consultado en `main` contiene 121 fichas; al excluir Navidad, Divina Misericordia y Santo Niño de Atocha quedan 118 fichas identificadas, no 119. El registro incluye nueve filas provisionales `INVENTARIO_PENDIENTE`; no representan una novena real ni pueden auditarse hasta identificar la ficha faltante. No inventar el nombre ni contarla como revisada.

## 4. Estados permitidos

- `PENDIENTE_AUDITORIA`: jornada aún no cotejada bajo esta estructura.
- `EN_REVISION`: trabajo iniciado, faltan controles o evidencia.
- `PENDIENTE_FUENTE`: texto o cita sin procedencia suficientemente verificada.
- `PROPUESTA_PREPARADA`: diagnóstico y propuesta documentados, falta aprobación.
- `APROBADA_EDITORIALMENTE`: los controles están completos y la propuesta ha sido aprobada.
- `IMPLEMENTADA`: cambio incorporado al código y comprobado.
- `BLOQUEADA`: existe una dependencia o discrepancia que impide avanzar.

No marcar una novena como cerrada por revisar solo el JSON o sus títulos/intenciones. El cierre requiere las nueve jornadas y todas las comprobaciones: texto visible real (incluido contenido dinámico), fuente, fidelidad, pertinencia, duplicados, derechos, propuesta/decisión y evidencia.

## 5. Criterios de cotejo por jornada

1. Reconstruir el texto que realmente muestra la PWA, incluidos servicios dinámicos.
2. Transcribir tema, título e intención originales.
3. Verificar cita, autor, obra, numeral/localización, edición y traducción.
4. Comprobar pertinencia con la identidad del santo/devoción y el tema del día.
5. Revisar pregunta, intención, compromiso y oración para evitar redundancia y asegurar coherencia.
6. Comparar repeticiones exactas y semánticas dentro de la novena y transversalmente.
7. Revisar derechos de la obra y de la traducción/edición.
8. Registrar decisión y, cuando proceda, propuesta completa.
9. Adjuntar evidencia de archivo/servicio y fecha.

## 6. Estado inicial de esta versión

**Cotejo bajo la nueva estructura: 0 novenas aprobadas / 0 jornadas aprobadas.**  
Los ocho análisis estáticos de los lotes anteriores son antecedentes reutilizables, pero no constituyen cierre bajo esta estructura. No se transfieren automáticamente como aprobaciones. La matriz anterior se conserva como historial.

## 7. Orden de trabajo

Avanzar en lotes pequeños, siguiendo el orden del registro CSV una novena a la vez. Completar y verificar todas sus nueve jornadas antes de declarar la novena cerrada. Al finalizar cada lote, actualizar este documento y el CSV; registrar commit, archivos fuente, hashes y siguiente novena pendiente.