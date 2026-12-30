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
- Universo de trabajo declarado: 119 novenas × 9 jornadas = 1.071 jornadas. El inventario contiene 121 fichas: 119 novenas estándar más Navidad/Aguinaldos y Divina Misericordia. Santo Niño de Atocha está incluido entre las 119; no es una ficha adicional ni una exclusión.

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

## 8. Criterio ampliado de selección de fuentes (acuerdo editorial del 30-12-2026)

La selección de la cita diaria debe ayudar a conocer la espiritualidad, historia y enseñanza propia de la figura o devoción, no llenar espacio. Aplicar esta prioridad razonada:

1. **Escritos auténticos del propio santo o beato**, cuando existan y el fragmento se relacione de forma clara con el tema del día. Usar fragmentos breves, con obra y localización precisa. No atribuirle frases de tradición oral o de terceros.
2. **Fuentes bíblicas pertinentes**, escogidas por su relación con la intención de la novena y el tema concreto de la jornada; evitar asignaciones genéricas o repetidas por simple coincidencia de palabras.
3. **Documentos pontificios específicos** sobre el santo, beato, devoción o advocación: cartas apostólicas, exhortaciones, encíclicas, homilías o audiencias. Priorizar el documento directamente dedicado a la figura cuando exista.
4. **Fuentes históricas, litúrgicas y eclesiales propias** de cada devoción o advocación, con especial cuidado de distinguir tradición, historia documentada y aprobación eclesial.
5. Si no existe un escrito propio verificable y pertinente, no forzar una cita: seleccionar Biblia, Magisterio u otra fuente autorizada y explicar la elección.

Usar solo el fragmento necesario, respetar la integridad del sentido, identificar traducción/edición y comprobar derechos antes de implementar. El texto de reflexión editorial debe distinguirse de la cita literal. El objetivo es dar a conocer mejor al santo, beato o devoción, sin sobrecargar la jornada.

## 9. Primer grupo — San José (cotejo inicial y propuestas)

**Fuente primaria inspeccionada:** `data/san-jose.json` (SHA `0d2b5379616a539cd61851eca700d8260835a1a8`). **Servicio dinámico inspeccionado:** `js/services/acompanamientoEspiritualService.js` (SHA `6e9215f236598ec4ae3093c8866e0db67dff6d64`). La propuesta completa de los nueve días queda registrada en el CSV operativo, una fila por jornada. Estado: `PROPUESTA_PREPARADA`; no equivale a aprobación ni implementación.

### Hallazgo sobre escritos propios

Los Evangelios no conservan palabras pronunciadas por san José. Por tanto, no se le atribuyen frases ni se fabrican citas de su autoría. Para conocer su figura se prioriza el relato bíblico y, cuando ayuda a profundizar en un aspecto concreto, la carta apostólica **Patris corde** de Francisco, dedicada expresamente a él. El documento aporta reflexiones específicas sobre su paternidad, obediencia, acogida, valentía, trabajo y discreción.

### Fuentes y decisiones por jornada

| Día | Tema | Fuente seleccionada | Localización | Criterio editorial |
|---:|---|---|---|---|
| 1 | Justicia | Patris corde | §3; Mt 1,19-24 | La justicia se presenta desde la decisión de José de no exponer a María y su respuesta a Dios. |
| 2 | Vocación y paternidad | Patris corde | §1 | Explica la misión de José como esposo y padre, centrada en el servicio. |
| 3 | Obediencia | Mateo | Mt 1,24 | Pasaje directo que muestra su respuesta concreta. |
| 4 | Acogida | Patris corde | §4 | Reflexión explícita del Papa sobre cómo José recibió a María. |
| 5 | Protección | Mateo y Patris corde | Mt 2,14; §§3 y 5 | La huida a Egipto fundamenta el tema de la custodia y la acción oportuna. |
| 6 | Vida familiar | Lucas y Patris corde | Lc 2,51-52; §2 | Se explica el crecimiento de Jesús en Nazaret sin atribuir a José palabras no registradas. |
| 7 | Trabajo | Patris corde | §6 | Texto pontificio dedicado al trabajo y la dignidad del trabajador. |
| 8 | Silencio y entrega | Patris corde | §7 | Se aclara que el silencio de José es un rasgo narrativo/espiritual, no una cita propia. |
| 9 | Custodia y confianza | Patris corde | Oración conclusiva | La oración pontificia ofrece una síntesis de su misión como custodio del Redentor. |

### Observaciones de auditoría

- La ficha de San José contiene nueve citas bíblicas, pero algunas jornadas se apoyan en versículos que no expresan directamente una acción de José. En particular, Lc 2,19 se refiere a María; la propuesta del día 8 deja de usarlo como si describiera a José.
- En la jornada 7, Mt 13,55 identifica a Jesús como hijo del artesano; la tradición identifica a José como artesano, pero no se debe presentar el versículo como si describiera directamente su oficio en primera persona.
- La traducción bíblica de la ficha aparece como Torres Amat (edición 1836), mientras los metadatos generales indican Reina-Valera 1909. Esta inconsistencia debe resolverse antes de implementar citas literales: cada fragmento debe declarar su edición real.
- El servicio dinámico de acompañamiento puede introducir encabezados, notas y preguntas adicionales que no respetan la nueva estructura. La implementación deberá adaptar el servicio para mostrar una sola cita atribuida, una pregunta y los bloques diarios definidos, sin duplicaciones.
- Las propuestas completas de cita, pregunta, intención, compromiso, oración y reflexión se encuentran en las nueve filas de San José del CSV. Se mantienen pendientes de aprobación editorial, cotejo transversal y validación final de derechos/traducción.

**Fuente oficial principal:** [Patris corde — Santa Sede](https://www.vatican.va/content/francesco/es/apost_letters/documents/papa-francesco-lettera-ap_20201208_patris-corde.html).
