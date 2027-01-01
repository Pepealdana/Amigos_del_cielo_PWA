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


## 10. Segundo del primer grupo — San Antonio de Padua

**Fuente primaria inspeccionada:** `data/san-antonio-de-padua.json` (SHA `680512b75bb0803d3cc3142409f116e9aa314e53`). **Inventario de autores:** `data/escritos.json` (SHA `fe423cd29b9e6ae0cc56c0ecbe21e255c6d2e22a`); actualmente no contiene una ficha de San Antonio. **Servicio dinámico:** `js/services/acompanamientoEspiritualService.js` (SHA `6e9215f236598ec4ae3093c8866e0db67dff6d64`). Las nueve propuestas se registran en el CSV v2.

### Escritos auténticos y fuentes

San Antonio sí dejó escritos propios: los `Sermones Dominicales` y los `Sermones sobre los santos/Festivos`. La audiencia de Benedicto XVI del 10 de febrero de 2010 confirma que son ciclos redactados por el santo, destinados a predicadores y profesores de teología, y resume temas centrales: oración, silencio interior, caridad, pobreza, dignidad humana y centralidad de Cristo. La Basílica de Padua explica que los sermones originales están en latín medieval y dispone de un portal de consulta. La edición castellana de los sermones dominicales y festivos fue publicada por Editorial Espigas / Instituto Teológico de Murcia OFM, con traducción de Rafael Sanz Valdivieso OFM y trabajo editorial de Juan Ortín García y Francisco Martínez Fresneda OFM.

**Criterio de citas:** se seleccionaron fragmentos muy breves de sermones de Antonio que Benedicto XVI cita con volumen y página: *Sermones Dominicales et Festivi* II, p. 37 (caridad y fe); II, p. 29 (acogida de los pobres); III, pp. 213–214 (dignidad humana); III, p. 59 (predicación centrada en Jesús). Se mantienen pendientes de cotejo con la edición castellana y de verificación de los derechos de traducción. No se copian párrafos ni se presenta la traducción como dominio público.

### Fuentes y decisiones por jornada

| Día | Tema original | Fuente elegida | Localización | Observación |
|---:|---|---|---|---|
| 1 | Búsqueda de Dios | Sermón de Antonio + Mt 7,7-8 | *Sermones*, III, p. 59; Mt 7 | La frase breve centra la búsqueda en Jesús. |
| 2 | Formación | Sermón de Antonio + 2 Tim 3,14-17 | *Sermones*, II, p. 37; 2 Tim 3 | Une estudio bíblico y caridad, sin reducir la formación a acumulación de datos. |
| 3 | Vocación | 1 Sam 3,1-10 | 1 Sam 3,5 | La vocación de Antonio se presenta como discernimiento y disponibilidad; el texto bíblico se relaciona con escuchar la llamada. |
| 4 | Providencia | Rom 8,26-28 | Rom 8,26 | La biografía muestra un proyecto frustrado y una misión distinta; no se afirma que toda dificultad sea automáticamente querida por Dios. |
| 5 | Predicación | Sermón de Antonio + Mc 16,15 | *Sermones*, III, p. 59; Mc 16 | La exhortación se relaciona directamente con su ministerio de predicador. |
| 6 | Enseñanza | Sermón de Antonio + Mt 23,8-12 | *Sermones*, III, pp. 213–214; Mt 23 | La enseñanza se vincula con humildad y dignidad, no superioridad intelectual. |
| 7 | Oración | Lc 11,1-13 y enseñanza de los *Sermones* | Lc 11; audiencia de Benedicto XVI | La explicación del silencio interior es paráfrasis pontificia, no cita literal de Antonio. |
| 8 | Caridad | Sermón de Antonio + Lc 10,25-37 | *Sermones*, II, p. 29; Lc 10 | La frase sobre acoger a los pobres enlaza con la parábola del buen samaritano. |
| 9 | Perseverancia | 2 Tim 4,6-8 | 2 Tim 4,7 | Cierre bíblico; no se fuerza una cita propia donde no se dispone de una referencia más pertinente. |

### Hallazgos sobre la ficha y el sistema

- La ficha de San Antonio no contiene campo `bible` individual en cada jornada; las lecturas bíblicas figuran como recursos generales. La propuesta especifica un pasaje por día relacionado con el tema y la intención.
- `data/escritos.json` no contiene actualmente una ficha para San Antonio, aunque el santo tiene escritos auténticos. La incorporación de su autor y de los fragmentos elegidos deberá evaluarse durante la implementación, después de aprobación editorial y verificación de traducciones/derechos.
- El servicio dinámico actual no selecciona sermones de San Antonio; cuando no existe `novena.escritos`, elige una cita pontificia por coincidencia de palabras clave. La selección puede resultar genérica y no necesariamente coincide con el tema diario. Se debe corregir en fase de implementación para dar prioridad a los textos propios verificados.
- Las nueve jornadas están en `PROPUESTA_PREPARADA`, no aprobadas. No se modificó JSON, `data/escritos.json`, servicios ni contenido visible de `main`.

**Fuentes principales:** [Benedicto XVI, audiencia general sobre San Antonio, 10-02-2010](https://www.vatican.va/content/benedict-xvi/es/audiences/2010/documents/hf_ben-xvi_aud_20100210.html); [Basílica de San Antonio, Sermones](https://www.santantonio.org/es/sermons); [Instituto Teológico de Murcia OFM, edición castellana](https://www.itmfranciscano.org/edicion-de-los-sermones-de-san-antonio-de-padua/).


## 11. Tercero del primer grupo — San Agustín de Hipona

**Fuente primaria inspeccionada:** `data/san-agustin-de-hipona.json` (SHA `f0708bcfcae34bb02a700147f08902b72b99cbcd`). **Inventario de escritos:** `data/escritos.json` (SHA `fe423cd29b9e6ae0cc56c0ecbe21e255c6d2e22a`), que ya contiene una ficha de *Confesiones* y el fragmento de X, 27, 38. **Servicio dinámico inspeccionado:** `js/services/acompanamientoEspiritualService.js` (SHA `6e9215f236598ec4ae3093c8866e0db67dff6d64`). Las nueve propuestas están registradas en el CSV v2, una por jornada.

### Escritos y fuentes

San Agustín dejó una producción extensa. Para esta novena se prioriza *Confesiones*, obra autobiográfica y espiritual que permite relacionar la búsqueda, los errores, la conversión, la gracia y la vida interior con la propia experiencia del santo. También se utiliza el **Sermón 339, §4** para la jornada sobre el servicio pastoral. Benedicto XVI, en sus audiencias de enero y febrero de 2008, resume la vida, obras y conversiones de Agustín y cita referencias concretas de sus escritos. La audiencia del 27-02-2008 confirma *Confesiones* III, 4, 8; VIII, 12, 29–30; y el Sermón 339, §4, además de explicar que su conversión fue un camino continuo y que aceptó el ministerio en Hipona para servir a los fieles.

**Edición/traducción:** se localizó el volumen *Confesiones*, Biblioteca Clásica Gredos 387, traducción, introducción y notas de Alfredo Encuentra Ortega, revisión de Alberto Medina González, © Editorial Gredos, 2010. Es una edición moderna protegida. Los fragmentos se mantienen breves y la implementación queda condicionada a verificar licencia/permiso o seleccionar una traducción con condiciones de uso compatibles. No se presume que el texto latino de Agustín convierta automáticamente en libre una traducción moderna.

### Fuentes y decisiones por jornada

| Día | Tema original | Fuente y localización | Criterio editorial |
|---:|---|---|---|
| 1 | La inquietud del corazón | *Confesiones* I, 1, 1 | La inquietud del corazón es el eje de la búsqueda de Dios. La cita general de la ficha no debe duplicarse en la cabecera y en el contenido diario. |
| 2 | Las búsquedas que no llenan | *Confesiones* II, 4, 9 (numeral y traducción por confirmar) | La revisión honesta de los deseos juveniles invita a reconocer hábitos que alejan del bien; no moralizar ni convertir la memoria en condena. |
| 3 | La búsqueda de la verdad | *Confesiones* III, 4, 7 | El encuentro con el *Hortensius* despertó el deseo de sabiduría. La referencia es confirmada por Benedicto XVI; cotejar traducción final. |
| 4 | La conversión | *Confesiones* VIII, 12, 29–30; Rom 13, 13-14 | «Toma y lee» es la voz oída por Agustín en el relato, no una máxima doctrinal redactada por él. El pasaje bíblico que sigue es parte central del episodio. |
| 5 | La gracia y la compañía | *Confesiones* III, 4, 8; audiencia de Benedicto XVI | Se reconoce la influencia de Mónica y el acompañamiento de Ambrosio sin atribuirles frases no documentadas. |
| 6 | El servicio | *Sermón* 339, §4 | Texto propio de Agustín citado por Benedicto XVI; expresa la carga concreta de la predicación y el servicio a la comunidad. |
| 7 | La caridad pastoral | Audiencia de Benedicto XVI, 27-02-2008 | «Para beneficio de los demás» es formulación del Papa al explicar el uso pastoral de la inteligencia de Agustín; no se atribuye como cita literal al santo. |
| 8 | La vida interior | *Confesiones* X, 27, 38 | La cita conocida ya aparece en la ficha general y en el inventario de escritos. Evitar su duplicación visual; decidir si se mantiene como cita diaria o como cita de cabecera, no ambas. |
| 9 | La perseverancia y el legado | *Confesiones* X, 29, 40 | «Dame lo que mandas y manda lo que quieras» está localizada y vinculada a la gracia. Es una oración en el contexto de la continencia; la reflexión no debe descontextualizarla como promesa de éxito automático. |

### Observaciones de auditoría

- La ficha original tiene nueve intenciones y temas recuperados; las nueve propuestas del CSV conservan el sentido de cada una y añaden pregunta, compromiso y oración de jornada.
- La cita de *Confesiones* X, 27, 38 ya aparece como cita general de San Agustín y en `data/escritos.json`. Se debe impedir que la interfaz la muestre duplicada en cabecera y lectura diaria.
- El día 2 tiene una referencia de capítulo/párrafo que requiere cotejo final en una edición identificada. No se debe implementar hasta confirmar la localización exacta.
- El día 9 quedó corregido a *Confesiones* X, 29, 40. La formulación castellana «Dame lo que mandas y manda lo que quieras» está documentada en varias traducciones; seleccionar y registrar una edición concreta antes de publicar.
- La jornada 7 cita a Benedicto XVI, no a Agustín. La atribución está explícita para no confundir paráfrasis pontificia con texto patrístico.
- La edición Gredos 2010 es moderna y protegida. La antigüedad de la obra no elimina los derechos de traducción, introducción, notas ni edición.
- La audiencia de Benedicto XVI explica que la conversión de Agustín fue un proceso prolongado, no un instante aislado, y que su ministerio pastoral lo llevó a vivir para los demás. Esta lectura evita presentar el bautismo como final de su transformación.
- Las nueve filas están en `PROPUESTA_PREPARADA`, pendientes de aprobación editorial, cotejo transversal y resolución de traducciones/derechos. No se modificaron JSON, servicios ni contenido visible de `main`.

**Fuentes principales:** [Benedicto XVI, audiencia sobre San Agustín, 9-01-2008](https://www.vatican.va/content/benedict-xvi/es/audiences/2008/documents/hf_ben-xvi_aud_20080109.html); [Benedicto XVI, audiencia sobre las conversiones, 27-02-2008](https://www.vatican.va/content/benedict-xvi/es/audiences/2008/documents/hf_ben-xvi_aud_20080227.html); [*Confesiones*, edición Gredos 2010, PDF consultado](https://bdigital.uvhm.edu.mx/wp-content/uploads/2020/07/san-Agustin-Confesiones.pdf); [*Confesiones* X, 29, 40, texto consultado](https://basesparaunafefirme.com/san-agustin/01-autobiograficas/las-confesiones/libro-10).


## 12. Cuarto del primer grupo — San Benito Abad

**Fuente primaria inspeccionada:** `data/san-benito-abad.json` (SHA `4689026c4332627d4cfee2d121895e84c3487781`). **Fuentes de la Regla:** Biblioteca de la Abadía de Santo Domingo de Silos, Abadía de Los Toldos y Monasterio de Santa María de Huerta; se identificaron capítulos y numerales relevantes. **Servicio dinámico inspeccionado:** `js/services/acompanamientoEspiritualService.js` (SHA `6e9215f236598ec4ae3093c8866e0db67dff6d64`). Nueve propuestas completas se registran en el CSV v2.

### Escritos y fuentes

San Benito es autor de la *Regla de los monjes*, fuente primaria central para su espiritualidad y organización comunitaria. Para esta novena se utilizaron el Prólogo y los capítulos 3, 4, 48, 64 y 72, según la pertinencia temática. La Regla permite abordar escucha, búsqueda de Dios, lucha interior, respeto, organización, trabajo, discernimiento, cuidado comunitario y primacía de Cristo. Para los datos biográficos y la tradición hagiográfica se cuenta con la audiencia de Benedicto XVI del 9-04-2008, que identifica el libro II de los *Diálogos* de san Gregorio Magno como fuente principal sobre la vida de Benito. Es importante distinguir el texto normativo de la Regla de los relatos hagiográficos de Gregorio.

**Traducciones:** se consultaron versiones castellanas publicadas en páginas de monasterios (Silos, Los Toldos y Huerta), pero no todas exponen de forma visible los datos de traductor, editor y licencia. Por ello, las citas quedan como propuestas localizadas, no autorizadas para implementación todavía. La versión digital inglesa de Regula Benedicti Trust declara licencia CC BY 4.0 para su traducción inglesa y dominio público para el latín; esa licencia no se extiende automáticamente a las traducciones castellanas consultadas.

### Fuentes y decisiones por jornada

| Día | Tema original | Fuente y localización | Criterio editorial |
|---:|---|---|---|
| 1 | La búsqueda de Dios | *Regla*, Prólogo, 1 | La invitación a escuchar con el corazón enlaza con la decisión de Benito de buscar a Dios; no convertir el retiro en desprecio del mundo. |
| 2 | La soledad que forma | *Regla*, Prólogo, 1; Gregorio Magno, *Diálogos* II | El silencio de Subiaco se presenta como etapa de formación; los detalles biográficos pertenecen a la tradición de Gregorio. |
| 3 | La lucha interior | *Regla*, cap. 4, instrumento 21 | La primacía del amor de Cristo ofrece criterio para ordenar deseos; la cita ya aparece en la ficha general y se debe evitar duplicación. |
| 4 | La comunidad | *Regla*, cap. 4, instrumento 8 | El respeto a todas las personas fundamenta una convivencia fraterna concreta. |
| 5 | La Regla | *Regla*, cap. 3, §§1–13 | El consejo comunitario, la escucha y el discernimiento muestran que la disciplina no equivale a rigidez. |
| 6 | Oración y trabajo | *Regla*, cap. 48, §1 y desarrollo del capítulo | La jornada organiza trabajo manual y lectura; «ora et labora» es un lema posterior, no una cita textual de la Regla. |
| 7 | Escuchar y obedecer | *Regla*, cap. 3, §3 | El abad debe escuchar incluso al más joven; la autoridad se ejerce con humildad y responsabilidad. |
| 8 | La paz y la protección | *Regla*, cap. 64, §19 | Se aborda el cuidado y la prudencia del abad. No prometer protección mágica ni asociar la medalla con un amuleto. |
| 9 | Perseverancia y legado | *Regla*, cap. 72, §11 | La conclusión de la Regla reúne caridad fraterna y primacía de Cristo, adecuada para el cierre. |

### Observaciones de auditoría

- Las nueve propuestas conservan los temas e intenciones originales de la ficha y añaden reflexión, pregunta, intención, compromiso y oración diaria.
- La cita general de la ficha («No anteponer nada al amor de Cristo», Regla 4,21) coincide temáticamente con la propuesta del día 3 y con el cierre del capítulo 72. Evitar que se repita visualmente como cita de cabecera y lectura diaria. La propuesta del día 9 utiliza el capítulo 72,11, cuya formulación castellana varía según traducción.
- La expresión «ora et labora» no aparece como lema literal en la Regla; es una síntesis posterior de la tradición benedictina. No atribuirla directamente a Benito como cita textual.
- El capítulo 3 enseña que el abad convoca a la comunidad y escucha el consejo, incluso el de los más jóvenes. Esta enseñanza no debe utilizarse para justificar obediencia ciega ni abuso de autoridad: el mismo capítulo exige probidad y justicia al abad.
- La vida de Benito se conoce principalmente por el libro II de los *Diálogos* de Gregorio Magno, fuente hagiográfica del siglo VI, no por una autobiografía. Los episodios extraordinarios deben presentarse como tradición transmitida por Gregorio, no como datos comprobados por la Regla.
- La ficha menciona la medalla de San Benito; en la propuesta de la novena no se le atribuyen poderes automáticos. La Confederación Benedictina advierte que no debe usarse como amuleto ni entenderse mágicamente.
- Las traducciones castellanas consultadas requieren identificar traductor/edición/licencia. No asumir que una página monástica autoriza la reproducción de su traducción.
- Las nueve filas están en estado `PROPUESTA_PREPARADA`, pendientes de aprobación editorial, cotejo transversal y resolución de derechos. No se modificaron JSON, servicios ni contenido visible de `main`.

**Fuentes principales:** [Benedicto XVI, audiencia general sobre San Benito, 9-04-2008](https://www.vatican.va/content/benedict-xvi/es/audiences/2008/documents/hf_ben-xvi_aud_20080409.html); [Biblioteca de la Abadía de Silos, Regla de San Benito](https://www.bibliotecadesilos.es/es/contenido/index.asp?iddoc=22); [Abadía de Los Toldos, San Benito: la Regla de los monjes](https://www.abadialostoldos.org/content/san-benito-regla-monjes); [Monasterio de Huerta, Regla de San Benito](https://monasteriohuerta.org/regla-san-benito/); [Confederación Benedictina, La Medalla de San Benito](https://osb.org/es/la-medalla-de-san-benito/).


## 13. Cotejo transversal del primer grupo — 36 jornadas

**Alcance:** San José, San Antonio de Padua, San Agustín de Hipona y San Benito Abad (9 jornadas cada uno). Se revisaron las 36 filas del CSV v2, citas, autoría, obra/localización, URL, repeticiones internas/transversales y el comportamiento de los servicios dinámicos. Esta revisión no equivale a aprobación editorial ni a autorización de reproducción de traducciones.

### Correcciones aplicadas en el registro

1. **San Antonio, día 1:** la frase «Si predicas a Jesús» se repetía literalmente en el día 5. Se sustituyó en el día 1 por Jn 1,38-39 («¿Qué buscáis?… Venid y ved»), con referencia a Reina-Valera 1909. La cita del día 5 queda para la jornada sobre predicación. La audiencia de Benedicto XVI confirma la autoría de los sermones, las referencias de volumen/página y el texto de «Si predicas a Jesús» (Sermones Dominicales et Festivi III, p. 59); también recoge «La caridad es el alma de la fe» (II, p. 37) y «acogedlos en vuestras casas» (II, p. 29).
2. **San Benito, día 2:** «escucha, hijo» repetía la misma línea del Prólogo 1 utilizada el día 1 («inclina el oído de tu corazón»). Se sustituyó por Mc 1,35, pasaje bíblico que trata directamente del retiro de Jesús para orar. La fuente primaria de la biografía sigue siendo *Diálogos* II de Gregorio Magno; no confundirla con la Regla.
3. **San José, días 1, 3, 5 y 6:** se corrigió la identificación de las fuentes bíblicas. La expresión «hombre justo» procede de Mt 1,19 y *Patris corde* la cita; por tanto, se registra el Evangelio como fuente textual primaria. Las citas de Mt 1,24, Mt 2,14 y Lc 2,52 tenían URL de *Patris corde* aunque eran presentadas como citas bíblicas; se actualizaron a enlaces de la edición Reina-Valera 1909 y se registró esa edición como propuesta. Se requiere cotejo literal de cada fragmento antes de publicar.
4. **San Agustín, día 5:** «el amor al nombre del Señor» estaba atribuido como cita literal de Agustín. En la audiencia española de Benedicto XVI es una formulación del Papa que resume *Confesiones* III, 4, 8. Se corrigió la autoría y la localización para que no se presente como cita textual de Agustín.

### Incidencias que bloquean la publicación

- **San Agustín, día 2:** «me alejaban de ti» y la localización *Confesiones* II, 4, 9 no quedaron verificadas en una edición castellana identificada. No publicar hasta cotejar texto y localización en una edición crítica o sustituir por una cita verificable.
- **San Agustín, día 9:** *Confesiones* X, 29, 40 está localizada, pero la traducción castellana y la edición no están fijadas. Mantener en propuesta, no implementar hasta resolverlo.
- **San Benito, día 5:** la frase del capítulo 3, §13 se presenta como cita bíblica incorporada en la Regla, pero la nota original mezcla referencias (Pr 31,3 y Pr 15,22). No conservar esa doble referencia sin cotejo del texto latino y su fuente bíblica. Confirmar la correspondencia exacta o sustituir por una frase propia de Benito sin cita bíblica embebida.
- **San Benito, días 1, 3, 4, 6, 7, 8 y 9:** los textos castellanos se consultaron en páginas monásticas, pero la información editorial/licencia de las traducciones no está completa. La Confederación Benedictina ofrece una bibliografía de traducciones y ediciones, pero no otorga automáticamente derechos sobre los textos castellanos usados en estas propuestas.
- **San José, días 3, 5 y 6:** aunque se actualizó la fuente a RVR1909, debe cotejarse el fragmento exacto contra esa edición antes de aprobación final. Las referencias bíblicas no sustituyen la transcripción literal controlada.
- **San Antonio:** la audiencia pontificia ofrece fragmentos de traducción castellana de los sermones, pero no identifica en esa página el traductor/permiso de la edición española. La atribución patrística está apoyada; los derechos de traducción siguen pendientes.
- **San Agustín, días 1, 3, 4, 6 y 8:** las referencias tienen respaldo en la obra o en la audiencia pontificia, pero las traducciones modernas deben quedar vinculadas a una edición identificada y autorizada. En el día 8, «Tarde te he amado» también aparece en la ficha general/inventario; mostrarla en cabecera y lectura diaria sería una duplicación de interfaz.

### Duplicación, atribución y coherencia

- Repetición literal detectada inicialmente: San Antonio D1/D5; corregida.
- Repetición de la misma línea/fuente en dos jornadas: San Benito D1/D2; corregida.
- Duplicación de ficha general y lectura diaria: San Agustín D8; requiere decisión de presentación para que el usuario la vea una sola vez.
- San Benito D3 (Regla 4,21) y D9 (Regla 72,11) expresan una idea muy cercana: no anteponer nada a Cristo. Las localizaciones son distintas, pero la cita general de la ficha ya reproduce 4,21. Evitar repetición visual; priorizar el cierre del capítulo 72 para el día 9 o seleccionar otro pasaje.
- No se detectaron otras repeticiones literales de la misma cita entre las 36 filas tras corregir las dos incidencias anteriores. Este resultado solo cubre el primer grupo, no las 119 novenas.
- San Agustín D7 («para beneficio de los demás») está correctamente atribuido a la síntesis de Benedicto XVI, no a Agustín. D6 («estar a disposición de todos») sí es fragmento del *Sermón* 339, §4 citado por el Papa.
- San José no tiene escritos propios conservados en los Evangelios; se mantiene la distinción entre el relato bíblico y la reflexión pontificia.
- La frase «ora et labora» no se debe atribuir como cita literal de Benito.

### Hallazgo técnico transversal: la interfaz aún no cumple la nueva estructura

Se releyeron `js/services/acompanamientoEspiritualService.js` (SHA `6e9215f236598ec4ae3093c8866e0db67dff6d64`) y `js/services/lecturasBiblicasService.js` (SHA `25205cbf6b030dce748db146ac0eed95853b0d36`). El renderizador de acompañamiento añade una cabecera «Lectura y reflexión del día», un subtítulo/heading adicional, bloque de cita, autor, fuente, nota, guía y una segunda pregunta opcional. Esto puede producir títulos y preguntas duplicados y no consume de forma garantizada los campos editoriales de pregunta, intención, compromiso y oración de cada jornada. El servicio bíblico específico por santo se aplica únicamente al día 1; los demás días se asignan por coincidencia de palabras clave y pueden terminar en una lectura genérica o en el fallback Juan 15,1-11. Por tanto, la aprobación de textos no basta: antes de publicar será necesario un cambio técnico para que el renderizador respete exactamente el orden editorial nuevo y cada jornada tenga una lectura/cita deliberadamente asignada. Este PR no modifica los servicios ni la aplicación.

### Resultado del control

- 36/36 filas revisadas; 9 por cada novena.
- Todas siguen en estado `PROPUESTA_PREPARADA`; ninguna se convierte automáticamente en aprobada.
- 2 repeticiones corregidas en el registro (Antonio D1/D5 y Benito D1/D2).
- 1 atribución corregida (Agustín D5).
- 3 enlaces bíblicos de San José corregidos y la cita del día 1 atribuida a su fuente bíblica.
- Bloqueos editoriales explícitos: Agustín D2 y D9; Benito D5; traducciones/derechos de citas patrísticas y benedictinas; cotejo literal RVR1909 de San José.
- No se modificaron JSON, servicios, contenido visible de `main` ni se fusionó el PR.

**Fuentes oficiales y de referencia:** [Benedicto XVI, San Antonio, 10-02-2010](https://www.vatican.va/content/benedict-xvi/es/audiences/2010/documents/hf_ben-xvi_aud_20100210.html); [Benedicto XVI, San Agustín, 27-02-2008](https://www.vatican.va/content/benedict-xvi/es/audiences/2008/documents/hf_ben-xvi_aud_20080227.html); [Benedicto XVI, San Benito, 9-04-2008](https://www.vatican.va/content/benedict-xvi/es/audiences/2008/documents/hf_ben-xvi_aud_20080409.html); [Francisco, *Patris corde*](https://www.vatican.va/content/francesco/es/apost_letters/documents/papa-francesco-lettera-ap_20201208_patris-corde.html); [Confederación Benedictina, textos y traducciones de la Regla](https://osb.org/es/nuestras-raices/la-regla/textos-y-traducciones-de-la-regla-de-san-benito/); [Regula Benedicti Trust, texto latino/inglés con licencia CC BY 4.0 para su versión inglesa](https://regulabenedicti.org/library/rule/v1.2/prologue/).


## San Francisco de Asís — nueve propuestas preparadas (29 de diciembre de 2026)

Se conservaron los nueve temas e intenciones de la ficha original: búsqueda, conversión, Evangelio, pobreza evangélica, fraternidad, paz, creación, cruz y legado. Se redactaron para cada jornada una reflexión breve centrada en la vida y espiritualidad de Francisco, una pregunta, intención, compromiso y oración. Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

### Fuentes y selección de citas

| Día | Fuente | Localización | Cita seleccionada |
|---:|---|---|---|
| 1 | Biblia, Lucas | 12,34; RVR1909 | «Donde está vuestro tesoro, allí estará también vuestro corazón» |
| 2 | *Testamento* | §2 | «El Señor mismo me condujo entre ellos» |
| 3 | *Regla bulada* | I, §1 | «guardar el santo Evangelio de nuestro Señor Jesucristo» |
| 4 | *Admoniciones* | XXVII, §3 | «Donde hay pobreza con alegría, allí no hay codicia ni avaricia» |
| 5 | *Testamento de Siena* | §3 | «siempre se amen mutuamente» |
| 6 | *Testamento* | §23 | «El Señor te dé la paz» |
| 7 | *Cántico del Hermano Sol* | §3 | «Loado seas, mi Señor, con todas tus criaturas» |
| 8 | *Oración ante el Crucifijo de San Damián* | texto completo, fragmento inicial | «ilumina las tinieblas de mi corazón» |
| 9 | *Regla bulada* | X, §8 | «desear tener el Espíritu del Señor y su santa operación» |

La selección prioriza escritos auténticos de Francisco. La jornada 1 utiliza Lucas como marco para la búsqueda interior; las demás recurren a obras atribuidas al propio Francisco con localización precisa. El saludo de paz se toma del *Testamento* (§23), no de la oración popular «Haz de mí un instrumento de tu paz», cuya atribución histórica no debe darse por segura.

### Cotejo transversal con el primer grupo

- Se compararon las nueve citas con las 36 propuestas de San José, San Antonio de Padua, San Agustín y San Benito.
- No se detectaron repeticiones literales de las citas seleccionadas frente a las 36 jornadas anteriores.
- Se mantuvo la distinción entre cita bíblica, escritos propios de Francisco y relatos biográficos posteriores.
- No se presenta la pobreza como desprecio de las personas ni se reduce la espiritualidad franciscana al ecologismo.
- La jornada 8 utiliza la oración ante el Crucifijo como texto auténtico; no confunde la oración con el relato hagiográfico de la voz del Crucifijo.
- Se advierte expresamente que «Haz de mí un instrumento de tu paz» no debe atribuirse automáticamente a Francisco.

### Pendientes editoriales y de derechos

- Las traducciones castellanas consultadas en OFM y Directorio Franciscano no identifican en todos los casos traductor, edición ni licencia de reproducción. Aunque los originales medievales son de dominio público, esto no libera automáticamente las traducciones modernas. Antes de aprobar e implementar se debe identificar una traducción autorizada o preparar una traducción propia cotejada con el original.
- La cita bíblica del día 1 está identificada como Reina-Valera 1909, de dominio público; falta el cotejo literal final contra esa edición.
- La página OFM del *Testamento* aporta un testimonio institucional útil y una presentación del documento, pero no sustituye la verificación de la edición/traducción que se reproducirá en la app.
- No se modifica `data/san-francisco-de-asis.json`, `data/escritos.json`, los servicios ni el contenido visible de `main`. En implementación deberá añadirse la ficha de autor y su corpus auténtico a `data/escritos.json`, si se aprueba el uso de citas propias.
- El servicio de acompañamiento y el servicio bíblico mantienen los problemas transversales ya documentados: estructura dinámica que puede duplicar títulos/preguntas y asignación bíblica no explícita para todos los días. La implementación futura debe corregirlos sin alterar la estructura aprobada.

**Fuentes consultadas:** [Benedicto XVI, audiencia sobre San Francisco, 27-01-2010](https://www.vatican.va/content/benedict-xvi/es/audiences/2010/documents/hf_ben-xvi_aud_20100127.html); [OFM, Testamento de San Francisco](https://ofm.org/es/testamento.html); [Directorio Franciscano, escritos completos de San Francisco](https://www.franciscanos.org/esfa/escritossf.html); [OFM, fuentes franciscanas tempranas](https://ofm.org/en/complete-english-translations-of-early-franciscan-sources-now-online.html).


## San Ignacio de Loyola — nueve propuestas preparadas (29 de diciembre de 2026)

Se conservaron los nueve temas e intenciones originales: deseo de una vida grande, herida, conversión, peregrinación, Ejercicios, compañeros, misión, encontrar a Dios en todas las cosas y amar/servir. Cada jornada tiene reflexión, cita breve, pregunta, intención, compromiso y oración. Las nueve filas del CSV v2 están en `PROPUESTA_PREPARADA`, no aprobadas.

### Fuentes y selección de citas

| Día | Fuente | Localización | Fragmento propuesto |
|---:|---|---|---|
| 1 | *Ejercicios Espirituales* | n.º 23, Principio y fundamento | «reverenciar y servir» |
| 2 | *Autobiografía* | n.º 5 | «los libros de caballerías» |
| 3 | *Ejercicios Espirituales* | n.º 1, Anotación primera | «conciencia» |
| 4 | *Autobiografía* | prólogo y forma de autodenominación | «el peregrino» |
| 5 | *Ejercicios Espirituales* | n.º 22, Presupuesto | «al prójimo» |
| 6 | *Ejercicios Espirituales* | n.º 230, Contemplación para alcanzar amor | «amor en obras» |
| 7 | *Ejercicios Espirituales* | n.º 233 | «amar y servir» |
| 8 | *Ejercicios Espirituales* | n.º 235 | «Dios habita» |
| 9 | *Ejercicios Espirituales* | n.º 233 | «bien recibido» |

Se mantuvieron fragmentos deliberadamente breves. El total de palabras citadas de la traducción de los *Ejercicios* en este bloque se limita a menos de 25; los fragmentos de la *Autobiografía* proceden de otra edición digital y también son muy breves. Esto no sustituye la identificación de traductor, edición y licencia para la publicación en la aplicación.

### Cotejo transversal

- Se compararon las nueve citas con las 45 propuestas ya preparadas (36 del primer grupo y 9 de San Francisco).
- No se detectaron repeticiones literales.
- La cita «En todo amar y servir» ya aparece en la ficha general de San Ignacio. Se registró que no debe repetirse en la jornada 7: mostrarla en un solo lugar de la interfaz.
- La jornada 2 no presenta la herida como un bien en sí mismo ni romantiza el sufrimiento.
- La jornada 5 interpreta el Presupuesto n.º 22 como disposición de buena voluntad, sin convertirlo en aceptación acrítica ni renuncia a la verdad.
- La jornada 8 distingue la presencia de Dios en las criaturas de cualquier lectura panteísta.
- Se mantiene la diferencia entre el texto autobiográfico dictado por Ignacio y la biografía institucional escrita por terceros.

### Pendientes editoriales y de derechos

- El PDF de los *Ejercicios* alojado por Loyola Global permite localizar los números citados, pero debe identificarse la traducción, edición y licencia antes de reproducir texto en la PWA.
- La *Autobiografía* consultada en edición digital jesuita identifica la tradición editorial del texto y la traducción de Cándido de Dalmases, SJ para parte del relato; confirmar los datos específicos del pasaje y derechos/licencia de reproducción.
- Las obras originales del siglo XVI son de dominio público; esto no convierte automáticamente sus traducciones modernas en libres.
- La frase «En todo amar y servir» ya existe en la ficha general; evitar duplicación entre ficha y jornada.
- No se modifican `data/san-ignacio-de-loyola.json`, `data/escritos.json`, servicios ni contenido visible de `main`. Si se aprueba la propuesta, incorporar la ficha del autor y el corpus pertinente a `data/escritos.json` en la fase de implementación.
- Se mantienen los hallazgos técnicos transversales del renderizador de acompañamiento y del servicio de lecturas bíblicas; la fase de implementación deberá garantizar que la lectura y la estructura de cada jornada sean explícitas.

**Fuentes consultadas:** [Jesuitas Global, Ejercicios Espirituales](https://www.jesuits.global/es/espiritualidad/ejercicios-espirituales/); [PDF de los Ejercicios, Loyola Global](https://loyola.global/es/descargas/send/2-textos/76-ejercicios-espirituales-de-san-ignacio-de-loyola); [Autobiografía, edición digital jesuita](https://jesuitaszaragoza.es/wp-content/uploads/2024/01/DIGITAL_JJB-Autobiografia-Ignacio.pdf); [Jesuitas Global, San Ignacio](https://www.jesuits.global/es/espiritualidad/san-ignacio/); [Francisco, catequesis sobre Ignacio y el discernimiento, 7-09-2022](https://www.vatican.va/content/francesco/es/audiences/2022/documents/20220907-udienza-generale.html).


## San Juan Bautista — nueve propuestas preparadas (30 de diciembre de 2026)

Se conservaron los nueve ejes de la ficha: llamado, desierto, conversión, reconocimiento de Cristo, humildad, verdad, prueba, testimonio y legado. Las nueve jornadas contienen reflexión, cita bíblica breve, pregunta, intención, compromiso y oración. Todas las citas proceden de los Evangelios; no se atribuye a Juan Bautista ningún escrito propio, porque no se conservan obras redactadas por él.

### Fuentes y selección de citas

| Día | Fuente | Localización | Fragmento propuesto (RVR1909) |
|---:|---|---|---|
| 1 | Evangelio según san Lucas | Lc 1,13 | «tu oración ha sido oída» |
| 2 | Evangelio según san Lucas | Lc 1,80 | «estuvo en los desiertos hasta el día que se mostró á Israel» |
| 3 | Evangelio según san Lucas | Lc 3,8 | «Haced, pues, frutos dignos de arrepentimiento» |
| 4 | Evangelio según san Juan | Jn 1,23 | «Yo soy la voz del que clama en el desierto» |
| 5 | Evangelio según san Juan | Jn 1,29 | «He aquí el Cordero de Dios» |
| 6 | Evangelio según san Lucas | Lc 3,11 | «El que tiene dos túnicas, dé al que no tiene» |
| 7 | Evangelio según san Mateo | Mt 14,4 | «No te es lícito tenerla» |
| 8 | Evangelio según san Juan | Jn 3,30 | «A él conviene crecer, mas á mí menguar» |
| 9 | Evangelio según san Lucas | Lc 1,17 | «para aparejar al Señor un pueblo apercibido» |

Las citas se presentan como palabras del ángel o de Juan dentro del relato evangélico, según corresponda. No son frases de autoría literaria independiente de Juan. La traducción de trabajo se identifica como Reina-Valera 1909; se hará cotejo literal final antes de aprobar y publicar.

### Cotejo transversal

- Se compararon las nueve citas con las 54 propuestas anteriores (36 del primer grupo, 9 de San Francisco y 9 de San Ignacio).
- No se detectaron repeticiones literales de las citas seleccionadas.
- La ficha general de San Juan ya contiene Jn 3,30 en otra traducción. La propuesta de la jornada 8 se normalizó a RVR1909 y se registró que la interfaz no debe mostrar ambas versiones como contenido duplicado.
- Se evitó inventar un proceso de conversión personal de Juan que los Evangelios no narran; su trayectoria se presenta como vocación y misión.
- Se distinguieron las palabras de Juan, las palabras del ángel a Zacarías y la narración del evangelista.
- La valentía ante Herodes se presenta con prudencia, sin glorificar el conflicto ni la violencia.

### Pendientes editoriales y de derechos

- La literalidad de cada fragmento debe cotejarse con una copia fiable de RVR1909 antes de aprobar; se ha identificado esta versión de dominio público como traducción de trabajo.
- La ficha general de Jn 3,30 utiliza una traducción distinta. En la fase de implementación se debe decidir una sola presentación y evitar duplicación.
- No hay escritos propios conservados de Juan Bautista: no incorporar una ficha de autor ni atribuirle textos no bíblicos.
- No se modifican `data/san-juan-bautista.json`, servicios ni contenido visible de `main`. La fase de implementación deberá garantizar que cada jornada reciba su lectura/cita explícita y que el renderizador no duplique títulos ni preguntas.
- Las nueve filas del CSV permanecen en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes consultadas:** [Santa Sede, Evangelio según san Lucas, capítulo 3](https://www.vatican.va/content/bibbia/es/nuovo-testamento/vangeli/luca/capitolo-3.index.html); [Benedicto XVI, audiencia sobre el martirio de San Juan Bautista, 29-08-2012](https://www.vatican.va/content/benedict-xvi/es/audiences/2012/documents/hf_ben-xvi_aud_20120829.html); [Directorio sobre la piedad popular y la liturgia, Santa Sede](https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_sp.html); [Reina-Valera 1909](https://www.biblegateway.com/versions/Reina-Valera-1909-RVR1909-Biblia/).


## San Juan Bosco — nueve propuestas preparadas (30 de diciembre de 2026)

Se conservaron los nueve temas e intenciones de la ficha: comienzos, sueño de los nueve años, vocación, jóvenes, Sistema Preventivo, educación y trabajo, esperanza, María Auxiliadora y legado. Se redactaron las nueve jornadas con reflexión, cita breve, pregunta, intención, compromiso y oración. Se priorizaron escritos propios de Don Bosco y fuentes bíblicas; se distinguió cuidadosamente la historia textual de la Carta de Roma.

### Fuentes y selección de citas

| Día | Fuente | Localización | Fragmento propuesto |
|---:|---|---|---|
| 1 | Primera carta de Juan | 1 Jn 4,8; RVR1909 | «Dios es amor» |
| 2 | Evangelio según san Marcos | Mc 10,14; RVR1909 | «Dejad los niños venir á mí» |
| 3 | Don Bosco, *El sistema preventivo en la educación de la juventud* | Sección I | «la razón, en la religión y en el amor» |
| 4 | *Carta de Roma* | 10-05-1884, comienzo | «que seáis felices en el tiempo y en la eternidad» |
| 5 | Don Bosco, *El sistema preventivo* | Sección I | «corregir amablemente» |
| 6 | Carta a los Colosenses | Col 3,23; RVR1909 | «todo lo que hiciereis, hacedlo de ánimo» |
| 7 | *Carta de Roma* | 10-05-1884, diálogo de Valfré | «la familiaridad engendra afecto» |
| 8 | Evangelio según san Lucas | Lc 1,49; RVR1909 | «ha hecho en mí grandes cosas el Poderoso» |
| 9 | *Carta de Roma* | 10-05-1884, diálogo de Valfré | «no sean solamente amados, sino que se den cuenta de que se les ama» |

Las citas bíblicas son palabras de la Escritura, no de Don Bosco. Las citas del Sistema Preventivo se localizan en el documento pedagógico atribuido a su autoría y redactado por él. La Carta de Roma requiere una atribución especialmente cuidadosa: la fuente oficial salesiana explica que el texto extenso fue materialmente redactado por Juan Bautista Lemoyne a partir de un esquema dictado por Don Bosco; los principios y contenidos están en consonancia con el pensamiento educativo de Bosco. Algunas frases aparecen en el diálogo de Valfré dentro del relato onírico. No deben presentarse como transcripción autógrafa literal de palabras pronunciadas por Don Bosco.

### Cotejo transversal

- Se compararon las nueve citas con las 63 propuestas anteriores (36 del primer grupo y 27 del segundo bloque).
- No se detectaron repeticiones literales.
- Se evitó presentar «Da mihi animas, cetera tolle» como frase de autoría inequívoca de Don Bosco: es el lema asociado a su misión, inspirado en Gn 14,21; si se conserva en la ficha general, no repetirlo innecesariamente en las jornadas.
- Se separaron las citas bíblicas de las palabras de Don Bosco y de los diálogos literarios incluidos en la Carta de Roma.
- El sueño de los nueve años se presenta como relato autobiográfico e interpretación espiritual progresiva, no como un episodio que permita afirmar literalmente todos los detalles como hechos históricos comprobados.
- El Sistema Preventivo se explica como educación con razón, religión y amabilidad, con autoridad, límites y corrección respetuosa; no se reduce a permisividad ni se justifica el castigo humillante.

### Pendientes editoriales y de derechos

- La traducción castellana de *Memorias del Oratorio* consultada en Salesian OnLine declara seguir la edición crítica italiana del Instituto Histórico Salesiano (1991) y recurrir al manuscrito autógrafo. La página no deja suficientemente claros en el extracto los datos completos de traductor/licencia; identificar la edición y permiso antes de reproducir fragmentos.
- El texto castellano del Sistema Preventivo consultado declara ser traducción directa desde la edición crítica de Pedro Braido; verificar traductor, datos editoriales y licencia.
- Para la Carta de Roma, el sitio oficial salesiano remite a la edición crítica de Pietro Braido (LAS, 1997, pp. 375–388) y explica la intervención material de Lemoyne. La traducción del Boletín Salesiano OnLine requiere identificación de edición y licencia.
- Las citas RVR1909 son de dominio público como traducción histórica, pero deben cotejarse literalmente con una copia fiable antes de aprobar.
- No se modifica `data/san-juan-bosco.json`, `data/escritos.json`, servicios ni contenido visible de `main`. En implementación deberá registrarse el corpus de Don Bosco con atribuciones y ediciones precisas, y resolver la presentación única del lema de la ficha.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes consultadas:** [Salesian OnLine Resources, Memorias del Oratorio y datos de su traducción castellana](https://www.salesian.online/archives/18132); [Don Bosco, Sistema Preventivo, edición crítica y contexto](https://donbosco.org.ar/uploads/recursos/recursos_archivos_1581_732.pdf); [Salesianos de Don Bosco, Carta de Roma y nota sobre su composición/edición crítica](https://www.sdb.org/en/Don_Bosco_Resources/Writings/Writings/LETTER_FROM_ROME); [Boletín Salesiano OnLine, Carta de Roma en castellano](https://www.donbosco.press/es/suenos-de-don-bosco/la-carta-de-roma-1884/); [Reina-Valera 1909](https://www.biblegateway.com/versions/Reina-Valera-1909-RVR1909-Biblia/).


## San Martín de Porres — nueve propuestas preparadas (30 de diciembre de 2026)

Se conservaron los nueve temas e intenciones de la ficha: comienzos, trabajo, vocación, servicio humilde, cuidado de enfermos, dignidad e igualdad, reconciliación, oración y legado. Las nueve jornadas incluyen reflexión, cita bíblica breve, pregunta, intención, compromiso y oración.

### Criterio de fuentes y citas

No se atribuyeron escritos propios ni frases populares no verificadas a Martín de Porres. Se usaron pasajes bíblicos breves como citas de trabajo y la homilía de canonización de Juan XXIII (6 de mayo de 1962) como fuente eclesial para contrastar su servicio a enfermos, pobres, campesinos, personas negras y mestizas, su vida de oración y su caridad. Las citas bíblicas se identifican como palabras de Jesús o de los autores bíblicos, según corresponda, nunca como palabras de Martín.

| Día | Fuente | Localización | Fragmento propuesto (RVR1909) |
|---:|---|---|---|
| 1 | Hechos de los Apóstoles | Hch 10,34 | «Dios no hace acepción de personas» |
| 2 | Carta a los Gálatas | Gál 5,13 | «servíos por amor los unos á los otros» |
| 3 | Evangelio según san Mateo | Mt 20,26 | «el que quiera hacerse grande entre vosotros, será vuestro servidor» |
| 4 | Evangelio según san Lucas | Lc 16,10 | «el que es fiel en lo muy poco, también en lo más es fiel» |
| 5 | Evangelio según san Mateo | Mt 25,36 | «estuve enfermo, y me visitasteis» |
| 6 | Carta a los Gálatas | Gál 3,28 | «no hay Judío, ni Griego; no hay siervo, ni libre» |
| 7 | Evangelio según san Mateo | Mt 5,9 | «Bienaventurados los pacificadores» |
| 8 | Primera carta a los Tesalonicenses | 1 Tes 5,17 | «orad sin cesar» |
| 9 | Evangelio según san Mateo | Mt 22,39 | «Amarás á tu prójimo como á ti mismo» |

### Cotejo transversal

- Se compararon las nueve citas con las 72 propuestas anteriores; no se detectaron repeticiones literales.
- Se evitó usar como citas de Martín las frases populares sobre la caridad, obediencia o humildad que circulan sin localización primaria verificable.
- Se distinguió la tradición iconográfica de la evidencia histórica: la escoba y los animales son atributos devocionales, no pruebas de episodios históricos concretos.
- Se evitó describir la vida de Martín como una conversión desde una conducta pecaminosa; las fuentes lo presentan desde joven orientado a la fe y al servicio.
- La humildad no se confundió con aceptación de racismo, discriminación ni estructuras injustas.
- La oración se vinculó con servicio responsable, sin sugerir que sustituya la atención médica profesional.

### Pendientes editoriales y de derechos

- La RVR1909 es la traducción bíblica de trabajo y de dominio público; verificar literalmente los nueve fragmentos contra una copia fiable antes de aprobación.
- La homilía de canonización de Juan XXIII (AAS 54 [1962], 306) se usa como fuente de contraste histórico y eclesial, sin reproducir fragmentos extensos.
- No se identifican escritos propios de Martín de Porres para este bloque; no crear ficha de autor ni atribuirle máximas sin evidencia documental.
- No se modifica `data/san-martin-de-porres.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes consultadas:** [Juan XXIII, homilía de canonización de Martín de Porres, 6-05-1962](https://www.vatican.va/content/john-xxiii/es/homilies/1962/documents/hf_j-xxiii_hom_19620506_martino-porres.html); [Orden de Predicadores, San Martín de Porres](https://es.op.org/saints/s-martini-de-porres/); [Vatican News, San Martín de Porres](https://www.vaticannews.va/es/santos/11/03/s--martin-de-porres--religioso-dominico.html); [Reina-Valera 1909](https://www.biblegateway.com/versions/Reina-Valera-1909-RVR1909-Biblia/).


## San Pío de Pietrelcina — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve propuestas respetando la secuencia temática e intenciones de la ficha original: comienzos y vocación, formación, oración, reconciliación, enfermos, pruebas y cruz, humildad, Eucaristía y legado.

### Criterio de fuentes y atribución

Se priorizaron cartas auténticas del *Epistolario* y documentos pontificios que identifican explícitamente las palabras del santo. No se usaron como citas de Pío frases devocionales populares sin localización comprobable. Se distinguen:
- Palabras propias de Pío en cartas: carta a fray Agostino, 24-10-1913 (*Epistolario* I), y carta al obispo Angelo Poli, 1-02-1922 (referida por la Fondazione Voce di Padre Pio).
- Palabras de Pío citadas por Juan Pablo II en la homilía de canonización: la expresión sobre ser «un pobre franciscano que reza» y la referencia de la carta del 15-08-1914, *Epistolario* II, p. 155.
- Palabras de Juan Pablo II en su homilía, que no se atribuyen al santo.
- Pasajes bíblicos, identificados como palabras de Jesús o del texto bíblico.

### Selección de citas

| Día | Fuente | Localización |
|---:|---|---|
| 1 | Carta de Pío a fray Agostino | 24-10-1913; *Epistolario* I |
| 2 | Carta de Pío al obispo Angelo Poli | 1-02-1922; *Epistolario* |
| 3 | Juan Pablo II, homilía de canonización | 16-06-2002, n.º 4 |
| 4 | Juan Pablo II, homilía de canonización | 16-06-2002, n.º 3 |
| 5 | Evangelio según san Lucas | Lc 10,33; RVR1909 |
| 6 | Carta de Pío citada por Juan Pablo II | 15-08-1914; *Epistolario* II, p. 155 |
| 7 | Juan Pablo II, homilía de canonización | 16-06-2002, n.º 4 |
| 8 | Evangelio según san Juan | Jn 14,1; RVR1909 |
| 9 | Juan Pablo II, homilía de canonización | 16-06-2002, n.º 4 |

### Cotejo transversal y observaciones

- Se cotejaron las nueve citas con las 81 propuestas anteriores. No se detectaron repeticiones literales.
- Se detectó que Mt 25,36 («estuve enfermo, y me visitasteis») ya había sido usado en San Martín de Porres; se sustituyó por Lc 10,33 para evitar duplicación.
- Se evita repetir la cita de la ficha general («Quiero ser sólo un pobre fraile que reza») como cita diaria.
- La jornada sobre la cruz no presenta el dolor como algo que deba buscarse ni como justificación para soportar abusos. Se enfatiza la esperanza, la prudencia y la búsqueda de apoyo.
- La jornada sobre los enfermos vincula caridad y atención sanitaria competente; no sugiere que la oración sustituya la medicina.
- Las experiencias místicas y los estigmas no se presentan como requisito de santidad ni como hechos que deban imitarse.

### Pendientes editoriales y de derechos

- Las dos cartas de Pío se consultaron en el portal de la Fondazione Voce di Padre Pio, que identifica fechas, destinatarios y volumen del *Epistolario*. Las traducciones propuestas son de trabajo; cotejar con una edición castellana autorizada antes de aprobar.
- La cita del *Epistolario* II, p. 155 se conoce por la referencia explícita de Juan Pablo II. Cotejar con el original italiano y una edición verificable.
- Las citas tomadas de la homilía vaticana requieren verificar los derechos de la traducción castellana; algunas traducciones de trabajo parten del original inglés.
- Las dos citas bíblicas usan RVR1909, de dominio público, pendientes de cotejo literal definitivo.
- No modificar `data/san-pio-de-pietrelcina.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes consultadas:** [Juan Pablo II, homilía de canonización, 16-06-2002](https://www.vatican.va/content/john-paul-ii/es/homilies/2002/documents/hf_jp-ii_hom_20020616_padre-pio.html); [Fondazione Voce di Padre Pio, carta del 24-10-1913](https://www.padrepio.it/le-agonie-dello-spirito-di-padre-pio/); [Fondazione Voce di Padre Pio, cartas misioneras de 1921 y 1922](https://www.padrepio.it/the-missionary-spirit-of-padre-pio/); [Fondazione Voce di Padre Pio, historia de la correspondencia](https://www.padrepio.it/le-lettere-di-padre-pio/); [Juan Pablo II, homilía de beatificación, 2-05-1999](https://www.vatican.va/content/john-paul-ii/es/homilies/1999/documents/hf_jp-ii_hom_02051999_padre-pio.html).


## San Pedro Claver — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas siguiendo los temas e intenciones de la ficha original: comienzos, llamada a servir, Cartagena, dignidad, servicio concreto, fe y acompañamiento, valentía ante la injusticia, perseverancia y legado.

### Fuentes y selección de citas

Se utilizó una carta auténtica de Pedro Claver a su superior, fechada el 31 de mayo de 1627, conservada en el *Epistolario* y citada en el Oficio de Lectura a partir de la edición castellana de Ángel Valtierra, S.I., *San Pedro Claver. El santo que libertó una raza* (Cartagena, 1964), pp. 140–141. El fragmento elegido describe la llegada con alimentos para atender a personas africanas recién desembarcadas. La transcripción se conoce por una fuente litúrgica secundaria; cotejar con ejemplar impreso antes de aprobarla.

Las otras ocho citas proceden de la Escritura (RVR1909), identificadas como palabras de Jesús o de los autores bíblicos. No se presentan como palabras de Claver. Se evitó repetir el lema de la ficha general «Esclavo de los negros para siempre».

| Día | Fuente | Localización |
|---:|---|---|
| 1 | Carta de Pedro Claver a su superior | 31-05-1627; *Epistolario*, ed. Ángel Valtierra, pp. 140–141 |
| 2 | Evangelio según san Juan | Jn 7,17; RVR1909 |
| 3 | Evangelio según san Mateo | Mt 25,35; RVR1909 |
| 4 | Primera carta a los Corintios | 1 Cor 12,13; RVR1909 |
| 5 | Primera carta de san Juan | 1 Jn 3,18; RVR1909 |
| 6 | Carta a los Gálatas | Gál 3,28; RVR1909 |
| 7 | Libro de los Proverbios | Prov 31,8; RVR1909 |
| 8 | Carta a los Gálatas | Gál 6,2; RVR1909 |
| 9 | Evangelio según san Mateo | Mt 9,13; RVR1909 |

### Cotejo transversal y precisión histórica

- Se cotejaron las nueve citas con las 90 propuestas anteriores. No se detectaron repeticiones literales.
- Se evitó Hch 10,34 porque ya se había utilizado en San Martín de Porres; se eligió 1 Cor 12,13 para la jornada sobre dignidad e igualdad.
- No se presenta a Claver como abolicionista moderno sin evidencia suficiente. Su servicio a personas esclavizadas fue real y significativo, pero se desarrolló dentro de una sociedad colonial esclavista; la novena debe reconocer tanto su atención a las víctimas como los límites y contradicciones históricas de su contexto.
- Se evita describir la trata como un contexto neutral: fue una estructura de violencia, captura, venta y explotación de seres humanos.
- Se reconoce a las personas africanas esclavizadas como sujetos de historia, dignidad y agencia, no solo como destinatarios pasivos de ayuda.
- No se afirma que Claver haya logrado abolir ni transformar por sí solo el sistema esclavista. La valentía se vincula con la defensa actual de personas vulnerables y con acciones responsables contra la explotación.
- La fecha de muerte se consigna como 1654; algunas fuentes difieren entre el 8 y el 9 de septiembre. La memoria litúrgica se celebra el 9 de septiembre.

### Pendientes editoriales y de derechos

- Cotejar el fragmento de la carta del 31-05-1627 con la edición impresa de Ángel Valtierra (1964), pp. 140–141; confirmar titularidad y permiso de reproducción de la traducción.
- Las citas RVR1909 son de dominio público como traducción histórica; cotejar literalmente cada fragmento con un ejemplar fiable antes de aprobación.
- La homilía de Francisco en Cartagena (10-09-2017) recuerda la labor de Pedro Claver, Alonso de Sandoval, Nicolás González y colaboradores cartageneros en favor del buen trato y la libertad; conviene mantener ese marco colectivo en futuras ampliaciones.
- No modificar `data/san-pedro-claver.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes consultadas:** [Jesuits.org, San Pedro Claver](https://www.jesuits.org/es/stories/la-compania-de-jesus-celebra-la-fiesta-de-san-pedro-claver-sj/); [Vatican News, San Pedro Claver](https://www.vaticannews.va/es/iglesia/news/2020-09/memoria-san-pedro-claver.html); [Francisco, homilía en Cartagena, 10-09-2017](https://www.vatican.va/content/francesco/es/homilies/2017/documents/papa-francesco_20170910_omelia-viaggioapostolico-colombiacartagena.html); [Juan Pablo II, homilía en Cartagena, 6-07-1986](https://www.vatican.va/content/john-paul-ii/es/homilies/1986/documents/hf_jp-ii_hom_19860706_cartagena.html); [Oficio de Lectura, carta de 31-05-1627, edición Valtierra 1964](https://www.diocesisdearecibo.org/docs/documentos/calendario%20liturgico%20-%20pastoral%20-%20ordo%202016.pdf).


## San Camilo de Lelis — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas siguiendo los temas e intenciones originales: comienzos, conversión, experiencia hospitalaria, misericordia, competencia en el cuidado, dignidad del enfermo, cruz y esperanza, perseverancia de quienes cuidan y continuidad de la misión.

### Fuentes y selección de citas

La fuente eclesial principal es el mensaje de Juan Pablo II a los Camilos del 15 de mayo de 2000. El documento confirma la conversión de Camilo en 1575, su experiencia en el hospital San Giacomo, las *Disposiciones y modos que se deben seguir en los hospitales para servir a los pobres enfermos* de 1584 y la importancia de unir competencia técnica con humanidad. También cita una regla de Camilo sobre el «afecto materno hacia el prójimo». Esta última se incluye como cita del santo transmitida por el Papa, no como una frase aislada sin contexto.

Se utilizaron además pasajes bíblicos de RVR1909, atribuidos a sus autores o a Jesús, no a Camilo. Se evitó usar como citas diarias frases populares sin localización verificable.

| Día | Fuente | Localización |
|---:|---|---|
| 1 | Evangelio según san Lucas | Lc 5,31; RVR1909 |
| 2 | Apocalipsis | Ap 21,5; RVR1909 |
| 3 | Evangelio según san Lucas | Lc 10,34; RVR1909 |
| 4 | Regla de los Ministros de los Enfermos, citada por Juan Pablo II | Mensaje a los Camilos, 15-05-2000, n.º 2 |
| 5 | Juan Pablo II | Mensaje a los Camilos, 15-05-2000, n.º 2 |
| 6 | Evangelio según san Mateo | Mt 25,40; RVR1909 |
| 7 | Segunda carta a los Corintios | 2 Cor 1,4; RVR1909 |
| 8 | Carta a los Gálatas | Gál 6,2; RVR1909 |
| 9 | Salmo 41 | Sal 41,1; RVR1909 |

### Cotejo transversal y observaciones

- Se cotejaron las nueve citas con las 99 propuestas anteriores. No se detectaron repeticiones literales.
- Se priorizó la cita de las Reglas transmitida por Juan Pablo II para aportar una fuente propia de Camilo; se distingue claramente de la formulación pontificia «con amor y competencia».
- La atención integral se presenta respetando la autonomía y la dignidad del paciente, sin paternalismo ni infantilización.
- La competencia profesional se presenta como parte de la caridad, no como sustituto de ella.
- La oración y la fe se proponen como acompañamiento espiritual, nunca como reemplazo de diagnóstico, tratamiento o atención profesional.
- No se idealiza el sufrimiento ni se recomienda soportar dolor o abusos como prueba de santidad.
- Se reconoce que el cuidado prolongado necesita redes, equipos, formación y descanso para los cuidadores.

### Pendientes editoriales y de derechos

- Verificar la cita de las Reglas con una edición crítica de los escritos de Camilo; el mensaje pontificio aporta referencia institucional, pero la edición concreta debe documentarse.
- Las traducciones de documentos vaticanos modernos y los derechos de reproducción de sus versiones castellanas deben verificarse antes de la aprobación final.
- Las citas de RVR1909 son de una traducción histórica de dominio público; realizar cotejo literal contra un ejemplar fiable antes de aprobar.
- No modificar `data/san-camilo-de-lelis.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes consultadas:** [Juan Pablo II, mensaje a los Camilos, 15-05-2000](https://www.vatican.va/content/john-paul-ii/es/speeches/2000/apr-jun/documents/hf_jp-ii_spe_20000515_camilliani.html); [Juan Pablo II, visita al hospital San Giacomo, 21-12-1980](https://www.vatican.va/content/john-paul-ii/es/speeches/1980/december/documents/hf_jp-ii_spe_19801221_ospedale-sangiacomo.html); [Juan Pablo II, Ángelus 14-07-2002](https://www.vatican.va/content/john-paul-ii/es/angelus/2002/documents/hf_jp-ii_ang_20020714.html); [Estudio sobre las fuentes históricas de Camilo y las Reglas de 1584](https://www.claretianum.eu/tesi/German_Sanchez.pdf#page=81).


## San Carlo Acutis — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando los temas e intenciones originales: comienzos y vida familiar, Eucaristía, oración, informática y uso responsable de la tecnología, evangelización, caridad, conversión cotidiana, enfermedad y esperanza, y santidad juvenil.

### Fuentes y selección

Se priorizaron tres fuentes eclesiales:
- Dicasterio para las Causas de los Santos, biografía oficial de Carlo Acutis. Documenta su primera Comunión, participación frecuente en la Misa, uso de informática para proyectos parroquiales y exposición de milagros eucarísticos, catequesis y ayuda a personas pobres.
- León XIV, homilía de canonización del 7-09-2025. Resume la integración de oración, deporte, estudio y caridad, y cita expresiones atribuidas a Carlo.
- Francisco, Mensaje para la XXXIX Jornada Mundial de la Juventud 2024. Reproduce la conocida expresión de Carlo sobre la Eucaristía como autopista hacia el cielo.

Se seleccionaron dos citas breves atribuidas a Carlo y transmitidas por documentos pontificios. El resto son pasajes bíblicos, atribuidos a sus autores o a Jesús, nunca a Carlo. Se evitó usar 1 Jn 3,18 porque ya estaba registrado en San Pedro Claver, y Sal 41,1 porque ya aparecía en San Camilo. Para la jornada de caridad se eligió Dt 15,11; su literalidad exacta en RVR1909 debe cotejarse antes de aprobar.

| Día | Fuente | Localización |
|---:|---|---|
| 1 | Carlo Acutis, citado por León XIV | Homilía de canonización, 7-09-2025 |
| 2 | Carlo Acutis, citado por Francisco | Mensaje para la XXXIX JMJ, 2024 |
| 3 | Primera carta a los Tesalonicenses | 1 Tes 5,17; RVR1909 |
| 4 | Carta a los Colosenses | Col 3,23; RVR1909 |
| 5 | Evangelio según san Mateo | Mt 5,16; RVR1909 |
| 6 | Deuteronomio | Dt 15,11; RVR1909 |
| 7 | Carta a los Romanos | Rom 12,2; RVR1909 |
| 8 | Segunda carta a los Corintios | 2 Cor 4,16; RVR1909 |
| 9 | Primera carta a Timoteo | 1 Tim 4,12; RVR1909 |

### Cotejo transversal y observaciones

- Se cotejaron las nueve citas contra las 108 jornadas anteriores. No se detectaron duplicados literales.
- Se excluyeron 1 Jn 3,18 y Sal 41,1 por estar ya utilizados en propuestas previas.
- Se evita inventar una conversión dramática: las fuentes describen en Carlo un crecimiento sostenido en la fe desde la infancia.
- La tecnología se presenta como herramienta para el servicio, la comunicación y la catequesis, no como sustituto de la vida comunitaria, los sacramentos o las relaciones personales.
- La enfermedad se trata sin romantizar el sufrimiento ni insinuar que la fe reemplaza la atención sanitaria.
- No se afirma un patronazgo universal formal no documentado.

### Pendientes editoriales y de derechos

- Cotejar las citas bíblicas con un ejemplar fiable de Reina-Valera 1909, especialmente Dt 15,11, y confirmar la puntuación y ortografía exactas.
- Las traducciones castellanas modernas de la homilía de León XIV y del mensaje de Francisco requieren revisión de derechos antes de su reproducción en la aplicación. La atribución de las frases a Carlo está documentada por esos textos oficiales, pero no equivale a tener autorización automática de reproducción.
- Las citas breves de Carlo se han limitado para no exceder el uso textual razonable; en fase final se valorará si basta con paráfrasis atribuidas.
- No modificar `data/san-carlo-acutis.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes:** [Dicasterio para las Causas de los Santos — Carlo Acutis](https://www.causesanti.va/it/santi-e-beati/carlo-acutis.html); [León XIV — Homilía de canonización, 7-09-2025](https://www.vatican.va/content/leo-xiv/es/homilies/2025/documents/20250907-omelia-frassati-acutis.html); [Francisco — Mensaje para la XXXIX Jornada Mundial de la Juventud, 2024](https://www.vatican.va/content/francesco/es/messages/youth/documents/papa-francesco_20240829_messaggio-giovani_2024.html).


## San Cayetano de Thiene — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando los temas e intenciones originales: vocación y talentos, renovación interior, pobreza evangélica, fundación teatina, caridad efectiva, trabajo digno, Providencia, servicio y perseverancia.

### Fuentes y selección de citas

La fuente eclesial principal es la carta de Juan Pablo II por el V centenario del nacimiento de San Cayetano (7-08-1980). Documenta su nacimiento en Vicenza en octubre de 1480, formación en Padua, trabajo en la Curia, servicio en el Oratorio del Divino Amor y hospitales, profesión de los votos con sus compañeros el 14-09-1524 y fundación de los Clérigos Regulares. El Papa recuerda que su espiritualidad unía oración, sacramentos y caridad hacia pobres y enfermos, y lo presenta como testigo de la pobreza evangélica y de la confianza en la Providencia.

Se utilizó además una carta de Cayetano a sus primos Fernando y Jerónimo, fechada en Roma el 22-08-1524, conocida aquí por la transcripción castellana publicada por los Teatinos en *Dejaré correr la barca*, sección V. La frase «Veo a Cristo pobre, y a mí rico» se atribuye a esa carta, pero debe cotejarse con el original conservado en Vicenza y con la edición crítica antes de aprobarla. También se incluye la frase sobre el «fervor del efecto», que Juan Pablo II atribuye expresamente a Cayetano en su carta de 1980; debe verificarse su fuente anterior en la colección de escritos.

| Día | Fuente | Localización |
|---:|---|---|
| 1 | Primera carta de san Pedro | 1 Pe 4,10; RVR1909 |
| 2 | Carta de Cayetano a sus primos | Roma, 22-08-1524; transcripción teatina, sección V |
| 3 | Cayetano, citado por Juan Pablo II | Carta por el V centenario, 7-08-1980 |
| 4 | Hechos de los Apóstoles | Hch 2,44; RVR1909 |
| 5 | Libro de los Proverbios | Prov 14,31; RVR1909 |
| 6 | Deuteronomio | Dt 24,14; RVR1909 |
| 7 | Carta a los Hebreos | Heb 13,16; RVR1909 |
| 8 | Segunda carta a los Corintios | 2 Cor 9,7; RVR1909 |
| 9 | Primera carta a Timoteo | 1 Tim 6,18; RVR1909 |

### Cotejo transversal y precisión devocional

- Se cotejaron las nueve citas frente a las 117 propuestas anteriores. No se detectaron repeticiones literales.
- Se sustituyó Mt 6,33 porque ya es el lema de la ficha general de San Cayetano; la jornada 1 usa 1 Pe 4,10 para tratar la vocación y el servicio de los talentos.
- La asociación popular de San Cayetano con el pan y el trabajo se presenta como devoción especialmente arraigada en Argentina, no como patronazgo universal formal ni como garantía de conseguir empleo.
- La confianza en la Providencia no se presenta como pasividad: se vincula con el trabajo responsable, la justicia laboral, la solidaridad y la ayuda concreta.
- Se evita describir su vida como una conversión dramática a partir de un pecado personal no documentado; se habla de renovación interior y opción evangélica.
- La pobreza evangélica se explica como desprendimiento y solidaridad, sin despreciar el sustento legítimo de las familias.

### Pendientes editoriales y de derechos

- Cotejar la carta del 22-08-1524 con el original conservado en Vicenza y documentar edición, folio y titularidad de la traducción castellana.
- Localizar la frase «Las almas se purifican…» en los escritos de Cayetano y verificar su texto y contexto antes de aprobar.
- Cotejar literalmente los siete pasajes bíblicos con un ejemplar fiable de Reina-Valera 1909; confirmar ortografía y puntuación.
- La traducción castellana de la carta de Juan Pablo II es moderna; revisar derechos antes de reproducir fragmentos en la aplicación.
- No modificar `data/san-cayetano.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes:** [Juan Pablo II, carta por el V centenario de San Cayetano, 7-08-1980](https://www.vatican.va/content/john-paul-ii/es/messages/pont_messages/1980/documents/hf_jp-ii_mes_19800807_centenario-thiene.html); [Teatinos, San Cayetano](https://teatinos.org/san-cayetano/); [Teatinos, *Dejaré correr la barca*, carta del 22-08-1524](https://teatinos.org/wp-content/uploads/2019/01/Dejar%C3%A9-correr-la-Barca-San-Cayetano.pdf); [Francisco, discurso a los Teatinos, 14-09-2024](https://www.vatican.va/content/francesco/es/speeches/2024/september/documents/20240914-teatini.pdf).


## San Expedito — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando los temas e intenciones originales: urgencias, decisión, disciplina, trabajo, estudio, justicia, familia, valentía y compromiso.

### Criterio histórico y devocional

La fuente académica consultada es la tesis de licenciatura de la Universidad Nacional de San Martín sobre el culto a San Expedito y su construcción en el imaginario argentino contemporáneo. El trabajo muestra la importancia de distinguir los escasos testimonios hagiográficos de la expansión moderna de la devoción, las estampas, relatos y peregrinaciones. La Arquidiócesis de Bogotá recoge la tradición del mártir de Melitene y la leyenda del cuervo, pero esta última debe presentarse como tradición, no como episodio históricamente comprobado.

No se atribuyen a Expedito frases, escritos, detalles familiares, biografía militar concreta ni escenas de conversión como hechos demostrados. La imagen del soldado, la cruz «Hodie» y el cuervo «Cras» se explican como iconografía y tradición devocional. Las citas de las nueve jornadas son bíblicas y se atribuyen a sus autores, nunca al santo.

| Día | Fuente | Localización |
|---:|---|---|
| 1 | Evangelio según san Mateo | Mt 6,34; RVR1909 |
| 2 | Carta a los Efesios | Ef 5,15-16; RVR1909 |
| 3 | Carta de Santiago | St 1,22; RVR1909 |
| 4 | Carta a los Romanos | Rom 12,11; RVR1909 |
| 5 | Eclesiastés | Ec 9,10; RVR1909 |
| 6 | Libro de Isaías | Is 1,17; RVR1909 |
| 7 | Carta a los Romanos | Rom 15,2; RVR1909 |
| 8 | Carta a los Gálatas | Gál 6,9; RVR1909 |
| 9 | Carta a los Filipenses | Flp 4,6; RVR1909 |

### Cotejo transversal y precisión

- Se cotejaron las nueve citas frente a las 126 jornadas anteriores; no se detectaron duplicados literales.
- No se usó la leyenda del cuervo como fuente de una cita textual ni como biografía histórica.
- La intercesión por causas urgentes se identifica como devoción popular; no se prometen soluciones automáticas ni se sustituye asesoría médica, jurídica o laboral.
- «Hodie» se usa como símbolo para discernir y actuar responsablemente, no como invitación a precipitarse.
- No se afirma un patronazgo universal formal ni se inventa una biografía detallada.

### Pendientes editoriales y de derechos

- Cotejar literalmente los pasajes bíblicos con un ejemplar fiable de Reina-Valera 1909; confirmar ortografía, puntuación y delimitación exacta de cada versículo.
- Revisar la edición y los derechos de la traducción castellana bíblica en la implementación; RVR1909 es una traducción histórica de dominio público.
- La novena no utiliza citas directas atribuidas a San Expedito, porque no se identificaron escritos auténticos ni frases históricas verificables.
- No modificar `data/san-expedito.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes:** [Universidad Nacional de San Martín — *San Expedito, de la imagen al culto*](https://ri.unsam.edu.ar/bitstream/123456789/151/1/TMAG_IDAES_2012_LMR.pdf); [Arquidiócesis de Bogotá — San Expedito mártir](https://arquibogota.org.co/centro-de-informacion/articulos/santo-19-de-abril-de-2021); [ACI Prensa — San Expedito y la tradición de «Hodie»](https://www.aciprensa.com/noticias/55205/cada-19-de-abril-se-celebra-a-san-expedito-que-nos-ensena-a-no-dejar-lo-importante-para-despues).


## San José Gregorio Hernández — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando los temas e intenciones de cada día del JSON original: fe recibida, vocación, ciencia, pobres, enfermos, oración, paz, fidelidad y legado.

### Fuentes y criterio de selección

La fuente eclesial principal es la audiencia general de Francisco del 13 de septiembre de 2023, dedicada expresamente a José Gregorio Hernández. El Papa documenta su formación cristiana recibida de su madre, su labor como médico, profesor universitario y científico, la atención gratuita a los más necesitados, sus intentos de seguir la vida religiosa y sacerdotal que no pudo continuar por motivos de salud, su vida de oración y su ofrecimiento por la paz. La audiencia también relata su muerte el 29 de junio de 1919, mientras llevaba una medicina a un enfermo.

Para la canonización se consultó la celebración oficial presidida por León XIV el 19 de octubre de 2025. La novena no atribuye a José Gregorio las citas bíblicas; se usan pasajes de Proverbios, Filipenses, Romanos, Marcos, Isaías, Hebreos y 2 Corintios.

| Día | Tema | Fuente | Localización |
|---:|---|---|---|
| 1 | La fe recibida | Proverbios | Prov 22,6; RVR1909 |
| 2 | La vocación | Filipenses | Flp 2,4; RVR1909 |
| 3 | La ciencia | Proverbios | Prov 18,15; RVR1909 |
| 4 | Los pobres | Proverbios | Prov 19,17; RVR1909 |
| 5 | Los enfermos | Romanos | Rom 12,15; RVR1909 |
| 6 | La oración | Marcos | Mc 1,35; RVR1909 |
| 7 | La paz | Isaías | Is 32,17; RVR1909 |
| 8 | La fidelidad | Hebreos | Heb 10,36; RVR1909 |
| 9 | El legado | 2 Corintios | 2 Cor 5,17; RVR1909 |

### Cotejo transversal y fidelidad

- Se cotejaron las nueve citas frente a las 135 jornadas anteriores; no se detectaron duplicados literales.
- No se presentan las dificultades de salud que impidieron su camino religioso como una conversión dramática o fracaso vocacional: la audiencia papal explica que Hernández discernió el servicio médico como su modo de responder a Dios.
- La medicina se presenta como servicio profesional y caridad, no como sustituto de tratamientos ni como promesa de curación.
- Su ofrecimiento por la paz se contextualiza en la Primera Guerra Mundial y se traduce en compromisos cotidianos de reconciliación y justicia.
- La muerte accidental mientras llevaba medicinas se narra sin romantizar el accidente ni el sufrimiento.
- No se atribuyen citas bíblicas al santo ni se introducen frases populares sin localización documental.

### Pendientes editoriales y de derechos

- Cotejar literalmente los nueve pasajes con un ejemplar fiable de Reina-Valera 1909; confirmar ortografía, puntuación y delimitación exacta, especialmente Mc 1,35 y Heb 10,36.
- Las citas bíblicas propuestas son de una traducción histórica de dominio público; conservar la referencia de edición en la app.
- Si en una fase posterior se decide incorporar la frase «Mi madre… me enseñó la virtud…», cotejarla con la transcripción exacta de la audiencia de Francisco y revisar derechos de la traducción castellana.
- No modificar `data/san-jose-gregorio-hernandez.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes:** [Francisco, audiencia general sobre José Gregorio Hernández, 13-09-2023](https://www.vatican.va/content/francesco/es/audiences/2023/documents/20230913-udienza-generale.html); [León XIV, homilía de canonización, 19-10-2025](https://www.vatican.va/content/leo-xiv/es/homilies/2025/documents/20251019-canonizzazioni.html); [Vaticano, librito de la celebración de canonización, 19-10-2025](https://www.vatican.va/news_services/liturgy/libretti/2025/20251019-libretto-canonizzazione.pdf).


## San Josemaría Escrivá — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando los temas e intenciones originales: llamada, sacerdocio, misión, trabajo, oración, familia, cruz, servicio y legado.

### Fuentes y selección de textos

La fuente primaria para los escritos es **escriva.org**, biblioteca digital que reúne obras de Josemaría en más de veinte idiomas y ofrece textos como *Camino*, *Surco*, *Forja*, *Es Cristo que pasa*, *Amigos de Dios*, *Santo Rosario*, *Via Crucis*, *Cartas* y *En diálogo con el Señor*. El Instituto Histórico San Josemaría Escrivá prepara ediciones críticas que contextualizan los textos. Se consultó además la homilía de canonización de Juan Pablo II del 6-10-2002.

| Día | Tema | Fuente y localización |
|---:|---|---|
| 1 | La llamada | *Camino*, n.º 1 |
| 2 | El sacerdocio | Síntesis editorial sobre la formación; no se presenta como cita |
| 3 | Una misión | *Forja*, n.º 362 |
| 4 | El trabajo | *Forja*, n.º 618 |
| 5 | La oración | *Camino*, n.º 82; también citado por Juan Pablo II |
| 6 | La familia | *Surco*, n.º 22 |
| 7 | La cruz | Homilía de canonización, n.º 4; frase atribuida a Josemaría por Juan Pablo II |
| 8 | El servicio | *Cartas I*, carta n.º 1, §10 |
| 9 | El legado | *Forja*, n.º 61 |

La jornada 2 no contiene cita de Josemaría: se usa una síntesis editorial identificada explícitamente como tal, para evitar fabricar una frase textual. La frase sobre la cruz del día 7 se atribuye a Josemaría únicamente como la transmite Juan Pablo II en la homilía de canonización.

### Cotejo transversal y fidelidad

- Se cotejaron las nueve entradas frente a las 144 jornadas anteriores; no se detectaron duplicados literales.
- Las citas textuales se vinculan a obras y puntos identificables. No se usan recopilaciones de frases sin procedencia.
- Se conserva la distinción entre la experiencia biográfica de las huellas del carmelita en la nieve y una prueba documental de la vocación; se presenta como episodio referido por la tradición biográfica del santo.
- La enseñanza sobre la santidad en la vida ordinaria se explica en relación con la vocación bautismal, el trabajo, la familia y el servicio.
- La referencia a la familia en *Surco*, n.º 22, se contextualiza para no presentar la entrega vocacional como imposición sobre los hijos.
- La cruz se trata como perseverancia y esperanza, nunca como invitación a buscar sufrimiento o soportar abusos.
- No se atribuyen al santo las citas bíblicas ni las síntesis editoriales.

### Pendientes editoriales y de derechos

- Las obras de Josemaría son textos del siglo XX; no se debe asumir dominio público. Verificar permisos y condiciones de reproducción de fragmentos en la PWA, incluso cuando el original castellano esté disponible gratuitamente en escriva.org.
- Confirmar las referencias y la edición crítica correspondiente, especialmente *Cartas I*, carta n.º 1, §10, y los puntos de *Camino*, *Surco* y *Forja*.
- La frase sobre la cruz está citada en la traducción castellana de una homilía vaticana; revisar derechos de traducción y reproducción antes de implementarla.
- No modificar `data/san-josemaria-escriva.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes:** [escriva.org, biblioteca de obras de San Josemaría](https://escriva.org/es/); [Opus Dei, presentación de escriva.org y sus ediciones críticas](https://opusdei.org/es-es/article/obras-san-josemaria/); [Juan Pablo II, homilía de canonización, 6-10-2002](https://www.vatican.va/content/john-paul-ii/es/homilies/2002/documents/hf_jp-ii_hom_20021006_escriva.html); [Instituto Histórico San Josemaría Escrivá, bibliografía](https://www.isje.org/es/bibliografia-opus-dei/libros-de-san-josemaria/).


## San Judas Tadeo — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando los temas e intenciones originales: llamada, pregunta a Jesús, presencia de Dios, fe, esperanza, servicio, martirio, intercesión y perseverancia.

### Fuentes y criterio histórico

La fuente eclesial principal es la audiencia general de Benedicto XVI del 11-10-2006, dedicada a Simón el Cananeo y Judas Tadeo. La catequesis confirma que:
- Mateo y Marcos lo llaman Tadeo; Lucas lo nombra Judas de Santiago (Lc 6,16; Hch 1,13).
- El origen del sobrenombre Tadeo es incierto.
- San Juan conserva su pregunta durante la última Cena (Jn 14,22).
- El Nuevo Testamento ofrece pocos datos biográficos y la Carta de Judas se le atribuye, pero no se usa esa atribución como certeza histórica.
- La respuesta de Jesús (Jn 14,23) habla de la morada de Dios en quien lo ama y guarda su palabra.

La novena distingue la evidencia bíblica de las tradiciones posteriores sobre su predicación y martirio. La intercesión en causas difíciles se identifica como devoción popular, no como un dato del Nuevo Testamento ni una garantía de resultados.

| Día | Tema | Fuente | Localización |
|---:|---|---|---|
| 1 | La llamada | Lucas | Lc 6,13; RVR1909 |
| 2 | Una pregunta | Juan | Jn 14,22; RVR1909 |
| 3 | La presencia de Dios | Juan | Jn 14,23; RVR1909 |
| 4 | La fe | Carta de Judas | Jds 1,20; RVR1909 |
| 5 | La esperanza | Romanos | Rom 15,13; RVR1909 |
| 6 | El servicio | Gálatas | Gál 5,13; RVR1909 |
| 7 | El martirio | Apocalipsis | Ap 2,10; RVR1909 |
| 8 | La intercesión | Hebreos | Heb 4,16; RVR1909 |
| 9 | La perseverancia | Carta de Judas | Jds 1,24; RVR1909 |

### Cotejo transversal y fidelidad

- Se cotejaron las nueve citas frente a las 153 jornadas anteriores; no se detectaron duplicados literales.
- La Carta de Judas no se presenta como autógrafo demostrado del apóstol. Las citas de Jds 1,20 y 1,24 se atribuyen al autor de la carta.
- La tradición sobre su martirio se reconoce como tradición litúrgica y hagiográfica; no se inventan lugar, instrumentos ni secuencia de su muerte.
- La devoción por causas difíciles se explica como desarrollo de la piedad popular. No se promete intervención automática ni solución garantizada.
- La pregunta de Jn 14,22 y la respuesta de Jn 14,23 se contextualizan en la última Cena.
- No se atribuyen al santo frases bíblicas que pertenecen a Jesús, Pablo, otros autores o al autor de la Carta de Judas.

### Pendientes editoriales y de derechos

- Cotejar literalmente los nueve fragmentos con un ejemplar fiable de Reina-Valera 1909; confirmar ortografía, puntuación y límites exactos.
- RVR1909 es una traducción histórica de dominio público; conservar la identificación de versión en la app.
- Si se incorporan textos de la audiencia de Benedicto XVI, verificar condiciones de reproducción y derechos de la traducción castellana. En las propuestas se usa como fuente de contexto y no se reproducen fragmentos extensos.
- No modificar `data/san-judas-tadeo.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuente principal:** [Benedicto XVI, audiencia general sobre Simón el Cananeo y Judas Tadeo, 11-10-2006](https://www.vatican.va/content/benedict-xvi/es/audiences/2006/documents/hf_ben-xvi_aud_20061011.html).


## San Pier Giorgio Frassati — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas conservando temas e intenciones originales: fe cotidiana, Eucaristía, caridad, estudio y trabajo, amistad, compromiso social, montaña y alegría, enfermedad y esperanza, y orientación hacia Dios.

### Fuentes y selección

La fuente documental principal es el expediente biográfico y el decreto del Dicasterio para las Causas de los Santos, junto con el librito oficial de canonización de 7-09-2025 y la homilía de León XIV. Se consultó además el portal oficial de la causa de canonización, que conserva biografía y documentos. Estos recursos confirman su vida eucarística, su pertenencia a las Conferencias de San Vicente de Paúl, sus estudios de Ingeniería de Minas, su actividad en asociaciones católicas, su amistad y su afición al alpinismo. La frase «Hacia lo alto» aparece documentada como inscripción en una fotografía de una de sus últimas ascensiones y fue retomada por León XIV.

| Día | Tema | Fuente | Localización |
|---:|---|---|---|
| 1 | Una fe que crece en lo cotidiano | Colosenses | Col 3,23; RVR1909 |
| 2 | La Eucaristía como centro | Juan | Jn 6,35; RVR1909 |
| 3 | La caridad concreta | 1 Juan | 1 Jn 4,11; RVR1909 |
| 4 | Responsabilidad y estudio | Lucas | Lc 16,10; RVR1909 |
| 5 | Amistad y fraternidad | Proverbios | Prov 17,17; RVR1909 |
| 6 | Fe comprometida en la sociedad | Hebreos | Heb 12,14; RVR1909 |
| 7 | La montaña y la alegría | Filipenses | Flp 4,4; RVR1909 |
| 8 | Enfermedad y entrega | Salmos | Sal 46,1; RVR1909 |
| 9 | Vivir orientados hacia Dios | Juan | Jn 14,4; RVR1909 |

### Cotejo transversal y fidelidad

- Se cotejaron las nueve citas frente a las 162 jornadas anteriores; no se detectaron duplicados literales. Se descartó 1 Jn 3,18 porque ya estaba utilizado y se sustituyó por 1 Jn 4,11.
- No se presenta la vida de Frassati como conversión súbita de un pecado concreto: la documentación muestra una maduración progresiva de la fe.
- La ayuda a pobres y enfermos se vincula con su pertenencia a las Conferencias de San Vicente y con las fuentes del proceso de canonización.
- Su compromiso social se sitúa en la Italia de posguerra y del fascismo, sin reducir su testimonio a una etiqueta política.
- «Hacia lo alto» se identifica como inscripción documentada en una fotografía, no como lema inventado ni como una cita bíblica.
- La enfermedad y la muerte no se romantizan ni se convierten en invitación a buscar sufrimiento; se destaca la compañía y la esperanza.
- No se inventan citas textuales del santo. Las propuestas diarias utilizan citas bíblicas con atribución correcta.

### Pendientes editoriales y de derechos

- Cotejar literalmente los nueve pasajes con un ejemplar fiable de Reina-Valera 1909; confirmar ortografía, puntuación y delimitación exacta.
- RVR1909 es una traducción histórica de dominio público; conservar identificación de versión en la PWA.
- Si se incorporan fragmentos de cartas o documentos de Frassati en futuras revisiones, verificar transcripción, edición y derechos antes de reproducirlos. La disponibilidad en páginas de la causa no implica automáticamente licencia de reutilización.
- No modificar `data/san-pier-giorgio-frassati.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes:** [Dicasterio para las Causas de los Santos, expediente de Pier Giorgio Frassati](https://www.causesanti.va/it/santi-e-beati/pier-giorgio-frassati.html); [Santa Sede, librito de canonización, 7-09-2025](https://www.vatican.va/news_services/liturgy/libretti/2025/20250907-libretto-canonizzazione.pdf); [León XIV, homilía de canonización](https://www.vatican.va/content/leo-xiv/es/homilies/2025/documents/20250907-omelia-frassati-acutis.html); [Comité de canonización, biografía](https://www.piergiorgiofrassati.net/conosci-pier-giorgio/biografia).


## Santa Rita de Casia — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve jornadas respetando los temas e intenciones de la ficha: fe, vida familiar, perdón, perseverancia, oración, cruz, reconciliación, esperanza y caridad.

### Fuentes y cautelas históricas

La fuente eclesial principal es la audiencia de Juan Pablo II a los devotos de Santa Rita del 20-05-2000. El Papa la presenta como mujer de paz y repasa su itinerario como esposa, madre, viuda y religiosa agustina. Se consultaron también las reseñas de Vatican News y del portal del Estado de la Ciudad del Vaticano. La documentación de sus primeros años es limitada y varias escenas biográficas se transmiten por tradición hagiográfica; por eso no se presentan como hechos comprobados del mismo modo que su canonización o su pertenencia a la comunidad agustiniana.

| Día | Tema | Fuente | Localización |
|---:|---|---|---|
| 1 | Una mujer de fe | Salmos | Sal 34,14; RVR1909 |
| 2 | La vida familiar | Romanos | Rom 12,18; RVR1909 |
| 3 | El perdón | Efesios | Ef 4,32; RVR1909 |
| 4 | La perseverancia | 1 Corintios | 1 Cor 15,58; RVR1909 |
| 5 | La vida de oración | Mateo | Mt 6,6; RVR1909 |
| 6 | El estigma y la cruz | 2 Corintios | 2 Cor 1,3-4; RVR1909 |
| 7 | La reconciliación | Isaías | Is 32,17; RVR1909 |
| 8 | La esperanza | Salmos | Sal 55,22; RVR1909 |
| 9 | Una vida de caridad | Romanos | Rom 15,13; RVR1909 |

### Cotejo transversal y fidelidad

- Se cotejaron las nueve citas frente a las 171 jornadas anteriores; no se detectaron duplicados literales.
- No se repiten citas dentro de las nueve jornadas.
- Se evitó Mt 5,9, ya utilizado en San Martín de Porres, y se seleccionaron pasajes distintos para las jornadas sobre paz y reconciliación.
- La biografía diferencia los hechos documentados de tradiciones sobre el martirio del esposo, el deseo de venganza de los hijos, el ingreso al monasterio, el estigma y la rosa.
- El perdón no se presenta como obligación de reconciliarse con quien continúa ejerciendo violencia. Se aclara que la paz requiere verdad, justicia, prudencia y protección.
- El sufrimiento no se romantiza ni se sugiere abandonar la atención médica o el apoyo humano.
- La devoción a Santa Rita como intercesora en causas difíciles se presenta como piedad popular, no como garantía de resultados.
- No se atribuyen escritos ni frases populares a Rita. Las citas diarias proceden de la Biblia y se atribuyen a sus autores o personajes correspondientes.

### Pendientes editoriales y de derechos

- Cotejar literalmente los nueve fragmentos con un ejemplar fiable de Reina-Valera 1909; confirmar ortografía, puntuación y delimitación.
- RVR1909 es una traducción histórica de dominio público; conservar identificación de versión en la PWA.
- No incorporar traducciones modernas de documentos pontificios ni textos agustinianos sin identificar edición y condiciones de reproducción.
- No modificar `data/santa-rita-de-casia.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes:** [Juan Pablo II, audiencia a los devotos de Santa Rita, 20-05-2000](https://www.vatican.va/content/john-paul-ii/es/speeches/2000/apr-jun/documents/hf_jp-ii_spe_20000520_santa-rita.html); [Vatican News, Santa Rita de Casia](https://www.vaticannews.va/es/santos/05/22/s--rita-de-casia--religiosa-agustina.html); [Estado de la Ciudad del Vaticano, 22 de mayo: Santa Rita de Casia](https://vaticanstate.va/es/component/content/article/22-de-mayo-santa-rita-de-casia.html).


## Santa Rosa de Lima — propuestas preparadas (30 de diciembre de 2026)

Se prepararon nueve jornadas en estado `PROPUESTA_PREPARADA`, conservando las nueve intenciones de la ficha. La revisión distingue su condición de laica terciaria dominica (no monja de clausura), la oración vivida en su casa, el trabajo familiar, la atención a enfermos y necesitados, el deseo de misión y el legado eclesial. Se consultaron fuentes dominicanas y estudios históricos de la Universidad Ricardo Palma y la UNAM.

### Fuentes y citas

- Se priorizó una fuente primaria manuscrita en la jornada 7: fragmento «para consuelo de muchas almas», de la inscripción del pliego conocido como *Mercedes o heridas del alma*. La existencia de los manuscritos autógrafos hallados en 1923 está documentada por la Universidad Ricardo Palma. La transcripción del fragmento se consultó en una publicación del Arzobispado de Lima. **Pendiente cotejo paleográfico con el facsímil y comprobación de edición/transcripción antes de aprobar.**
- Las otras ocho jornadas usan citas bíblicas de Reina-Valera 1909, identificadas por referencia y autor bíblico; no se atribuyen a Santa Rosa.
- Citas seleccionadas: Sal 27,8; Sal 16,11; Mc 1,35; Pr 31,13; Mt 25,40; 2 Co 12,9; manuscrito *Mercedes o heridas del alma*; Hch 1,8; 1 Co 13,13.

### Cotejo transversal y fidelidad

- Se cotejaron las nueve citas contra las 180 jornadas anteriores registradas; no se detectaron repeticiones literales exactas. Mt 25,36 aparece en San Martín de Porres, por lo que se eligió Mt 25,40, versículo distinto.
- No se detectaron repeticiones literales dentro de las nueve propuestas.
- La biografía diferencia hechos históricos y relatos hagiográficos; evita presentar como certeza detalles de la infancia o experiencias extraordinarias que proceden de tradición.
- Se evita romantizar penitencias físicas o recomendar prácticas lesivas para la salud.
- Se presenta a Rosa como laica terciaria dominica y no como religiosa de clausura.

### Pendientes editoriales y de derechos

- Cotejar literalmente las ocho citas bíblicas con RVR1909 y fijar la forma ortográfica definitiva.
- Cotejar el fragmento manuscrito con el facsímil y una edición crítica; la obra original del siglo XVII es de dominio público, pero la transcripción/edición moderna debe identificarse.
- No modificar `data/santa-rosa-de-lima.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes:** [Dominicos, Santa Rosa de Lima](https://www.dominicos.org/quienes-somos/grandes-figuras/santa-rosa-de-lima/); [Universidad Ricardo Palma, *Rosa de Lima, la primera santa del Nuevo Mundo*](https://www.urp.edu.pe/pdf/id/14621/n/3-rosa-de-lima-.pdf); [Arzobispado de Lima, *Rosa de Lima: enraizamiento y misticismo*](https://www.arzobispadodelima.org/wp-content/uploads/2019/08/003-Carlos-Castillo-Rosa-de-Lima-17-74.pdf); [UNAM, Elio Vélez Marquina, *El infierno americano: los enemigos de la fe en la leyenda santarrosina*](https://historicas.unam.mx/publicaciones/publicadigital/libros/731/731_05_06_infiernoamericano.pdf).

**Nota de conciliación del registro:** el CSV anterior no contenía las nueve propuestas de Santa Rita, aunque la matriz y la continuidad mencionaban su preparación. Por tanto, no se contará Santa Rita como novena registrada hasta reconstruir y verificar sus nueve filas en el CSV. El avance verificable en el CSV después de esta actualización es 20/119 novenas (180/1.071 jornadas), con cero aprobaciones editoriales v2. El bloque 6 tiene 1/4 novenas registradas en el CSV (Santa Rosa); antes de continuar a Santa Teresa se debe regularizar Santa Rita.


### Corrección de conciliación del CSV — 30 de diciembre de 2026

La comprobación posterior detectó que el CSV sí contiene las nueve filas de Santa Rita en estado `PROPUESTA_PREPARADA`; la consulta anterior había interpretado mal el resultado y la nota de discrepancia era incorrecta. Se elimina esa advertencia. También se retiraron nueve filas vacías antiguas de Santa Rosa que quedaron duplicadas al incorporar las propuestas; el CSV vuelve a tener exactamente nueve filas para Santa Rosa.

Conteo verificado tras la limpieza: **21/119 novenas preparadas (189/1.071 jornadas; 17,65 %)**, cero aprobaciones editoriales v2. Bloque 6: **2/4** (Santa Rita y Santa Rosa). La siguiente novena es Santa Teresa de Ávila.


## Santa Teresa de Ávila — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve propuestas respetando las nueve intenciones originales. La revisión prioriza escritos propios: *Libro de la vida*, *Camino de perfección*, *Las moradas*, *Fundaciones* y el poema «Nada te turbe». La Biblioteca Virtual Miguel de Cervantes conserva una edición digital basada en la edición madrileña de 1851, con datos bibliográficos y capítulos consultables. Se trata de texto castellano original del siglo XVI, no de traducción moderna.

| Día | Tema | Fuente | Localización |
|---:|---|---|---|
| 1 | Los comienzos | *Libro de la vida* | 8,5 |
| 2 | La vocación | *Camino de perfección* | 21,2 |
| 3 | La prueba | *Libro de la vida* | 13,15 |
| 4 | El encuentro con Cristo | *Las moradas* | IV, 1,7 |
| 5 | La oración | *Libro de la vida* | 8,5; fragmento distinto al día 1 |
| 6 | La reforma | *Fundaciones* | frase transmitida por Teresa; localización exacta pendiente |
| 7 | Amistad y misión | *Las moradas* | V, 3,11 |
| 8 | La perseverancia | Poesía «Nada te turbe» | versos iniciales |
| 9 | El legado | Poesía «Nada te turbe» | verso final |

### Cotejo transversal y fidelidad

- Se cotejaron las nueve propuestas frente a las 189 jornadas anteriores registradas; no se detectaron duplicados literales exactos.
- No se repiten fragmentos textuales exactos dentro de esta novena. Los días 1 y 5 utilizan fragmentos distintos del mismo pasaje de *Vida* 8,5; los días 8 y 9 utilizan versos diferentes del mismo poema. Se registra esta proximidad de fuente para revisión editorial.
- El día 6 conserva provisionalmente «la obediencia da fuerzas», que Teresa relata como una locución recibida; no se presenta como máxima autónoma ni como voz directa demostrada. La localización exacta en *Fundaciones* queda pendiente y debe verificarse antes de aprobar.
- El poema «Nada te turbe» se atribuye tradicionalmente a Teresa; verificar variantes y atribución en una edición crítica de poesía teresiana.
- Se distingue el testimonio autobiográfico de Teresa de las interpretaciones editoriales y se evita presentar su experiencia mística como obligación o medida para todos.

### Derechos y pendientes

- La edición digital consultada de Cervantes Virtual se basa en Madrid, 1851; el original castellano es de dominio público. Identificar siempre la edición utilizada.
- Cotejar todas las citas con una edición crítica moderna, especialmente numeración, puntuación y variantes textuales.
- Resolver antes de aprobación la referencia exacta de «la obediencia da fuerzas» y confirmar la atribución del poema.
- No modificar `data/santa-teresa-de-avila.json`, `data/escritos.json`, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes:** [Biblioteca Virtual Miguel de Cervantes, Obras de Santa Teresa de Jesús, tomo I, edición digital basada en Madrid, 1851](https://www.cervantesvirtual.com/obra/obras-de-santa-teresa-de-jesus-tomo-i--0/); [visor de Vida y Camino de perfección](https://www.cervantesvirtual.com/obra-visor/obras-de-santa-teresa-de-jesus-tomo-i--0/html/); [Las moradas](https://www.cervantesvirtual.com/obra-visor/las-moradas--0/html/ff0e7ddc-82b1-11df-acc7-002185ce6064_1.html); [Benedicto XVI, audiencia general sobre Santa Teresa, 2-02-2011](https://www.vatican.va/content/benedict-xvi/es/audiences/2011/documents/hf_ben-xvi_aud_20110202.html).


## Santa Teresita de Lisieux — nueve propuestas preparadas (30 de diciembre de 2026)

Se prepararon nueve jornadas respetando las nueve intenciones originales de la novena. Las fuentes principales son los Manuscritos autobiográficos A, B y C, la carta 197, la carta 244 y los testimonios de las últimas conversaciones. Se consultaron la carta apostólica *Divini Amoris Scientia* de Juan Pablo II (19-10-1997), el sitio de Carmel en France con el Manuscrito B y el Santuario de Alençon con el Manuscrito A.

| Día | Tema | Fuente y localización | Observación |
|---:|---|---|---|
| 1 | Los comienzos | Manuscrito A, comienzo | Cita del inicio del relato; cotejar traducción. |
| 2 | El crecimiento | Manuscrito A, episodio «Yo lo escojo todo» | Confirmar que la frase es texto y no encabezado editorial. |
| 3 | La vocación | Manuscrito A; Mc 3,13 | Es cita bíblica leída por Teresa, no frase propia. |
| 4 | La vida cotidiana | Síntesis del caminito | No es cita textual; debe quitarse el entrecomillado en la versión final o sustituirse por un fragmento cotejado. |
| 5 | El caminito | Carta 197 a María del Sagrado Corazón | Traducción castellana pendiente de cotejo con original francés. |
| 6 | La misión | Manuscrito B, 3v | «Mi vocación es el amor», cita localizada por Juan Pablo II. |
| 7 | La prueba de la fe | Manuscrito C; *Divini Amoris Scientia*, n.º 6 | La expresión utilizada es del documento pontificio, no de Teresa. |
| 8 | El amor | *Novissima verba*, últimas palabras, 30-09-1897 | Cotejar con edición crítica de las últimas conversaciones. |
| 9 | El legado | Carta 244 a Maurice Bellière | Cita identificada por Juan Pablo II; traducción pendiente de cotejo. |

### Cotejo transversal del bloque 6

Se completó la revisión transversal al terminar cada santo, y se hizo una conciliación final del bloque (Santa Rita de Casia, Santa Rosa de Lima, Santa Teresa de Ávila y Santa Teresita de Lisieux). Se cotejaron las citas propuestas frente a las 36 jornadas del bloque y frente a las 207 jornadas preparadas en el registro. No se detectaron duplicados literales exactos entre las propuestas de este bloque. Hay temas comunes —oración, confianza, caridad, perseverancia y misión—, pero se presentan desde fuentes y episodios propios de cada santo. La repetición de pasajes bíblicos o temas generales se debe evitar en próximos grupos mediante el registro transversal.

### Fidelidad, derechos y pendientes

- Se distinguen los textos de Teresa, la cita bíblica de Mc 3,13 que ella incorpora en Ms A y las descripciones de Juan Pablo II.
- La frase del día 4 es síntesis editorial, no cita literal; no debe mostrarse como cita textual en la aplicación.
- Las traducciones castellanas de manuscritos y cartas requieren identificar edición, traductor y derechos. El original francés del siglo XIX es de dominio público, pero eso no libera automáticamente traducciones modernas.
- Cotejar las citas de Ms A, Ms B, carta 197, carta 244 y *Novissima verba* con facsímil o edición crítica antes de aprobar. Confirmar en especial la frase del día 2 y las últimas palabras del día 8.
- La carta apostólica pontificia es fuente eclesial secundaria para identificar la obra, la doctrina y algunas citas; no sustituye el cotejo de los manuscritos.
- No modificar JSON, servicios ni contenido visible de `main` durante esta fase.
- Las nueve filas quedan como `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes:** [Juan Pablo II, *Divini Amoris Scientia*](https://www.vatican.va/content/john-paul-ii/es/apost_letters/1997/documents/hf_jp-ii_apl_19101997_divini-amoris.html); [Carmel en France, Manuscrito B](https://www.carmel.asso.fr/-Manuscrit-B-373-.html); [Santuario de Alençon, Primer manuscrito](https://sanctuaire-louisetzelie.com/es/ecrits-de-therese/premier-manuscrit/); [Archivos del Carmelo de Lisieux](https://archives.carmeldelisieux.fr/es/la-vie-de-sainte-therese-de-lisieux/sainte-therese-de-lisieux/).


## Santa Catalina de Siena — propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve propuestas para Santa Catalina, conservando sus ocho intenciones originales y utilizando la octava también como intención de cierre del día noveno. La propuesta se apoya en el *Diálogo de la Divina Providencia*, el *Epistolario* y las fuentes pontificias. Benedicto XVI confirma que la enseñanza de Catalina está contenida en el *Diálogo*, las cartas y las oraciones, y documenta su pertenencia a las Mantellate, su servicio a los enfermos y su trabajo por la Iglesia. Se consultó la audiencia general del 24-11-2010. El fragmento del *Diálogo* del día 4 («Por misericordia nos has lavado en la sangre») se cita según la versión española reproducida por la Santa Sede, cap. 30, pp. 79–80; debe identificarse/cotejarse la edición castellana antes de publicación. Las otras ocho citas son bíblicas RVR1909, sin atribuirlas a Catalina.

### Cotejo transversal

Se cotejaron las nueve propuestas frente a las 207 jornadas preparadas anteriores: no se detectaron duplicados literales exactos. Se seleccionaron referencias bíblicas no utilizadas previamente en el registro: Mc 3,13; Jn 4,24; 1 Jn 3,16; Mt 5,9; Flp 4,6; Jn 19,26; Pr 15,1 y Jn 15,5. La novena propuesta del día 9 utiliza una de las ocho intenciones originales como cierre; no se inventó una novena intención temática diferente.

### Fuentes y pendientes

- Benedicto XVI, audiencia general sobre Santa Catalina, 24-11-2010: https://www.vatican.va/content/benedict-xvi/es/audiences/2010/documents/hf_ben-xvi_aud_20101124.html
- Pontificia Universidad Urbaniana, extracto del *Diálogo* sobre la variedad de dones en la Iglesia: https://press.vatican.va/spirit/documents/spirit_20010126_caterina_en.html
- Carta 206 a Gregorio XI, edición italiana de Niccolò Tommaseo (1860): https://www.ilpalio.siena.it/SantaCaterina/lettera/206
- La carta 206 contiene una exhortación a trabajar por la pacificación; la traducción castellana debe identificarse y verificarse antes de usar citas literales.
- No se deben presentar como hechos documentales todas las experiencias místicas transmitidas por fuentes hagiográficas; diferenciar tradición y documentación histórica.
- No modificar JSON, servicios ni contenido visible de `main` durante esta fase.
- Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas.

### Corrección del universo y denominador (confirmación del usuario, 30-12-2026)

El universo correcto es **121 novenas totales**, de las cuales **2 son excepciones no editables** (Navidad y Divina Misericordia), por lo que el universo auditable es **119 novenas estándar = 1.071 jornadas**. La nota anterior que infería 120 registros a partir de una lectura de `data/novenas.json` fue errónea y queda anulada. No usar el conteo de ese archivo para redefinir el alcance acordado.

Avance CSV comprobado tras Santa Catalina: **24/119 novenas preparadas (216/1.071 jornadas; 20.17 %)**, cero aprobaciones. Bloque 7: 1/4.


## Santa Eduviges de Silesia — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve propuestas respetando las ocho intenciones originales; la octava se utiliza nuevamente como intención personal de cierre del día noveno, sin inventar una intención distinta. No se conocen escritos propios de Eduviges que permitan citarla directamente. Por ello, las nueve citas son bíblicas de Reina-Valera 1909, identificadas como tales. Las reflexiones se apoyan en su trayectoria como esposa, madre, duquesa, viuda y mujer vinculada a la abadía de Trzebnica, sin reducir su vida a una sola etapa.

| Día | Tema | Cita | Localización |
|---:|---|---|---|
| 1 | Una vida recibida como llamada | Deuteronomio 10,18 | RVR1909 |
| 2 | La fe en la familia | Salmo 82,3 | RVR1909 |
| 3 | La caridad que se hace obra | Santiago 2,15 | RVR1909 (leer con 2,16) |
| 4 | Cuando llega la pérdida | Mateo 5,7 | RVR1909 |
| 5 | La reconciliación | Colosenses 3,13 | RVR1909 |
| 6 | Entregar la vida después de una pérdida | Miqueas 6,8 | RVR1909 |
| 7 | La oración sostenida | Lucas 6,36 | RVR1909 |
| 8 | Servir desde la responsabilidad | Proverbios 31,20 | RVR1909 |
| 9 | Una vida entregada a Dios | Salmo 146,9 | RVR1909 |

### Cotejo transversal

Se compararon las nueve propuestas con las 216 jornadas preparadas anteriormente. No se encontraron duplicados literales exactos en las citas seleccionadas. Se escogieron pasajes bíblicos que no figuraban previamente en el registro. Los temas de caridad, familia, duelo, oración y reconciliación coinciden con otras novenas por ser temas cristianos compartidos, pero se contextualizan con episodios propios de Eduviges.

### Fuentes y fidelidad histórica

- Juan Pablo II, homilía a los peregrinos de Baja Silesia y Silesia, 5-06-1979: https://www.vatican.va/content/john-paul-ii/es/homilies/1979/documents/hf_jp-ii_hom_19790605_polonia-jasna-gora-slesia.html. Confirma su origen bávaro, matrimonio con Enrique el Barbudo, muerte de su hijo Enrique el Pío en Legnica, viudez, ingreso en la abadía de Trzebnica, muerte en 1243 y canonización en 1267; también destaca su papel como figura de reconciliación entre pueblos.
- Vatican News, biografía litúrgica: https://www.vaticannews.va/es/santos/10/16/s--eduviges--duquesa-de-polonia--religiosa.html.
- No se atribuyen a Eduviges las citas bíblicas. No se conocen escritos propios suyos que permitan fundamentar citas directas.
- La biografía distingue los hechos confirmados por la homilía pontificia de las tradiciones devocionales más amplias.
- No se modificaron JSON, servicios ni contenido visible de `main`.
- Las nueve filas del CSV están en `PROPUESTA_PREPARADA`, pendientes de aprobación.

**Universo oficial:** 121 novenas totales, 2 excepciones no editables (Navidad y Divina Misericordia), 119 novenas estándar auditables = 1.071 jornadas. El dato previo de 120 fue un error de interpretación del catálogo y queda anulado.

Avance CSV: **25/119 novenas preparadas (225/1.071 jornadas; 21.01 %)**, cero aprobaciones. Bloque 7: 2/4.


## Santa Faustina Kowalska — nueve propuestas preparadas (30 de diciembre de 2026)

Se prepararon nueve jornadas conservando las nueve intenciones originales. Esta novena de Santa Faustina Kowalska es distinta de la Novena de la Divina Misericordia, que continúa siendo una de las dos excepciones no editables del universo. No se alterará el texto de esa novena excepcional.

Las nueve citas propuestas son bíblicas de Reina-Valera 1909, no se atribuyen a Faustina. Se evitó copiar traducciones modernas del *Diario*; este se utiliza como fuente primaria de contexto y reflexión. Referencias especialmente pertinentes: *Diario* 1107 (la unión de la voluntad con Dios como núcleo de la perfección), 1242 (deseo de reflejar el corazón misericordioso de Cristo), 1577–1578 (confianza en la misericordia), 1588 (misión de anunciar la misericordia) y 1693 (escritura del Diario para consuelo de quienes lo lean). La biografía oficial de la Santa Sede recoge y localiza varios de estos pasajes.

| Día | Tema | Cita | Localización |
|---:|---|---|---|
| 1 | La misericordia que devuelve la esperanza | Magníficat | Lc 1,50; RVR1909 |
| 2 | Recibir el perdón y reconciliarse | Salmos | Sal 103,8; RVR1909 |
| 3 | La misericordia en la vida familiar | Proverbios | Pr 31,30; RVR1909 |
| 4 | La misericordia junto al sufrimiento | Evangelio | Mt 11,28; RVR1909 |
| 5 | La conversión y el nuevo comienzo | 2 Corintios | 2 Co 5,17; RVR1909 |
| 6 | La misericordia hacia quienes viven necesidad | 1 Pedro | 1 Pe 5,7; RVR1909 |
| 7 | La Iglesia como testigo de misericordia | Evangelio | Mt 5,7; RVR1909 |
| 8 | Perseverar en medio de la prueba | Romanos | Rom 8,38–39; RVR1909 |
| 9 | Confiar y vivir la misericordia | Salmos | Sal 145,3; RVR1909 |

### Cotejo transversal

Las nueve citas se compararon con las 225 jornadas preparadas anteriores. No se detectaron duplicados literales exactos. Los temas de misericordia, perdón, confianza y sufrimiento aparecen en otras novenas por su carácter cristiano común, pero aquí se articulan con la vida y la misión de Faustina. Las referencias bíblicas seleccionadas no estaban previamente registradas.

### Fuentes y fidelidad

- Santa Sede, biografía oficial de María Faustina Kowalska: https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20000430_faustina_sp.html. Incluye citas y referencias al *Diario* 1107, 1242, 1588 y 1693, y explica la misión de confianza en Dios y caridad hacia el prójimo.
- Juan Pablo II, homilía de canonización, 30-04-2000: https://www.vatican.va/content/john-paul-ii/es/homilies/2000/documents/hf_jp-ii_hom_20000430_faustina.html. Subraya la compasión de Faustina por los sufrimientos del prójimo y la dignidad humana.
- Congregación para el Culto Divino, decreto de inscripción de Santa Faustina en el Calendario Romano General, 18-05-2020: https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2020/05/18/200518a.html.
- Hermanas de Nuestra Señora de la Misericordia, información de la obra y composición del *Diario*: https://www.sisterfaustina.org/content/works.
- El *Diario* es fuente primaria, pero sus traducciones modernas deben verificarse por edición, traductor y derechos antes de reproducir citas textuales. En esta propuesta no se copian citas del *Diario*; las citas breves visibles son bíblicas RVR1909.
- No modificar JSON, servicios ni contenido visible de `main`.
- Nueve filas en `PROPUESTA_PREPARADA`; pendientes de aprobación del usuario.

**Universo oficial:** 121 novenas totales, 2 excepciones no editables (Navidad y Divina Misericordia), 119 novenas auditables = 1.071 jornadas. Avance CSV: **26/119 (234/1.071; 21.85 %)**, cero aprobaciones. Bloque 7: 3/4.


## Santa Filomena — nueve propuestas preparadas y cierre transversal del bloque 7 (30 de diciembre de 2026)

Se completaron nueve propuestas respetando las nueve intenciones originales. La novena mantiene una distinción histórica esencial: los restos hallados en las catacumbas de Priscila en 1802 y el posterior desarrollo del culto están documentados; la identificación de los restos con una mártir llamada Filomena, la reconstrucción de la inscripción como «Pax tecum Filumena» y la biografía detallada de la joven no están demostradas históricamente. Los relatos de torturas y martirio proceden de una tradición devocional posterior y no se presentan como hechos comprobados.

Las nueve citas propuestas son bíblicas RVR1909, no frases atribuidas a Filomena. Se corrigieron en cotejo final las referencias y transcripciones de Sal 31,24, Sal 46,1 y Sal 9,10. Las referencias seleccionadas no aparecen en las 234 jornadas anteriores.

| Día | Tema | Cita bíblica |
|---:|---|---|
| 1 | Buscar la verdad con humildad | Sal 119,105 |
| 2 | La paz en medio de la incertidumbre | Is 41,10 |
| 3 | Acompañar a niños y jóvenes | 1 Tim 4,12 |
| 4 | Fortaleza ante las pruebas | Jos 1,9 |
| 5 | Cuidar y proteger a los más pequeños | Mt 18,5 |
| 6 | Esperanza junto a quienes sufren | Sal 46,1 |
| 7 | Perseverar en la esperanza | Sal 31,24 |
| 8 | Una devoción que conduce a Cristo | 1 Cor 16,13 |
| 9 | Vivir con fe y esperanza | Sal 9,10 |

### Cotejo transversal del bloque 7

Bloque: Santa Catalina de Siena, Santa Eduviges de Silesia, Santa Faustina Kowalska y Santa Filomena. Se compararon las 36 propuestas de este bloque entre sí y contra las 234 jornadas que ya estaban preparadas antes de comenzar el bloque. No se detectaron duplicados literales exactos entre las 36 propuestas ni en el cotejo contra el registro anterior. Los temas de esperanza, fortaleza, oración y cuidado de los vulnerables aparecen en otras novenas, pero se desarrollan desde contextos distintos. La revisión se hizo antes de pasar al siguiente bloque, según la directriz del usuario.

### Fuentes y estado del culto

- Santuario de Ars, «Saint Philomena»: https://www.arsnet.org/en/ars-great-witnesses/saint-philomena/. Presenta el hallazgo de 1802, la controversia sobre la identificación arqueológica, el origen de la biografía devocional, la autorización del culto en el siglo XIX y la eliminación de la fiesta del calendario romano en la revisión de 1961.
- Vatican News, «Santa Filomena»: https://www.vaticannews.va/es/santos/08/13/santa-filomena-.html. Explica que el culto se mantuvo después de la retirada del calendario.
- Hippolyte Delehaye, *The Legends of the Saints*, extracto disponible en Fordham University: https://sourcebooks.fordham.edu/basis/delehaye-legends.asp. Referencia crítica sobre la elaboración legendaria de biografías a partir de inscripciones funerarias.
- La retirada del calendario litúrgico romano no equivale a una prohibición de la devoción popular; tampoco permite afirmar una biografía histórica no demostrada.
- La ficha JSON actual usa el 11 de agosto como fiesta; Vatican News muestra el 13 de agosto. Registrar discrepancia de fecha litúrgica para revisión en fase de metadatos, sin cambiar ahora el JSON ni el código.
- No se modificaron JSON, servicios ni contenido visible de `main`.
- Las nueve filas están en `PROPUESTA_PREPARADA`, no aprobadas.

**Universo oficial:** 121 novenas totales, 2 excepciones no editables (Navidad y Divina Misericordia), 119 novenas estándar auditables = 1.071 jornadas. Avance CSV: **27/119 (243/1.071; 22.69 %)**, cero aprobaciones. Bloque 7: 4/4.


## Santa Gemma Galgani — nueve propuestas preparadas (30 de diciembre de 2026)

Se completaron nueve propuestas conservando las nueve intenciones originales. La reflexión se apoya en la vida documentada de Gemma: nacimiento en 1878 cerca de Lucca, orfandad, enfermedad, acogida por la familia Giannini, deseo no realizado de ingresar en las religiosas pasionistas, dirección espiritual del P. Germano Ruoppolo, muerte en 1903 y canonización en 1940. Se distingue la biografía de las experiencias místicas narradas por las fuentes, sin convertir estas últimas en requisito de santidad ni invitar a buscar fenómenos extraordinarios.

Gemma dejó escritos personales: diario (1900), autobiografía (1901) y cartas. Se consultó el material de la Familia Pasionista y el estudio introductorio de la edición crítica moderna. Las traducciones modernas de estos textos requieren identificación de traductor, edición y derechos antes de reproducirse. Por prudencia, las nueve citas propuestas son bíblicas de Reina-Valera 1909, no atribuidas a Gemma. La cita ya presente en el JSON («No quiero de Jesús otra cosa que a Jesús») queda señalada para cotejo con la edición exacta y derechos antes de decidir si se conserva.

| Día | Tema | Cita bíblica |
|---:|---|---|
| 1 | Buscar a Dios desde la juventud | Flp 3,8 |
| 2 | Confiar en medio del sufrimiento | Rom 12,12 |
| 3 | Permanecer cerca de Cristo | 2 Co 12,9 |
| 4 | Descubrir la vocación en la vida cotidiana | Col 3,14 |
| 5 | Cultivar la oración y la vida interior | Sal 63,2 |
| 6 | Discernir con humildad | 1 Co 13,7 |
| 7 | Orar por la conversión y el bien de los demás | Sal 25,4 |
| 8 | Perseverar en la prueba | Ef 6,18 |
| 9 | Entregar la vida a Cristo mediante la caridad | 1 Pe 4,8 |

### Cotejo transversal

Las nueve citas fueron comparadas con las 243 jornadas ya preparadas. No se detectaron duplicados literales exactos. Los temas de sufrimiento, oración, perseverancia y conversión son compartidos con otras novenas, pero se presentan aquí desde la vocación laical, la espiritualidad pasionista y los escritos personales de Gemma. El bloque 8 acaba de comenzar; el cotejo completo del bloque se hará al terminar sus cuatro novenas.

### Fuentes

- Familia Pasionista, biografía de Santa Gemma: https://www.passiochristi.org/santa-gema-galgani/?lang=es.
- Santa Sede, carta del Card. Jean Villot en nombre de Pablo VI con motivo del centenario de su nacimiento, 12-03-1978: https://www.vatican.va/roman_curia/secretariat_state/archivio/documents/rc_seg-st_19780312_villot-galgani_sp.html. Destaca la centralidad de Cristo crucificado por encima de fenómenos extraordinarios.
- Juan Pablo II, carta a los Pasionistas por el 50.º aniversario de la canonización, 16-10-1990: https://www.vatican.va/content/john-paul-ii/it/letters/1990/documents/hf_jp-ii_let_19901016_padre-augustin.html.
- Vatican News, biografía litúrgica: https://www.vaticannews.va/es/santos/04/11/s--gema-galgani--virgen--terciaria-pasionista.html.
- Escritos primarios y bibliografía: https://en.gemmagalgani.de/publications/ y https://en.gemmagalgani.de/publications/vorwort/. Identifican diario, autobiografía y cartas; la nueva traducción se basa en la edición crítica de Fabiano Giorgini CP, *Lettere e scritti personali*, 2004.
- Passionist Proper Offices, extractos de los escritos con referencias a ediciones impresas: https://www.passiochristi.org/wp-content/uploads/2019/08/PASSIONIST-PROPER-OFFICES-OCR.pdf.
- No se modificaron JSON, servicios ni contenido visible de `main`.
- Nueve filas CSV en `PROPUESTA_PREPARADA`, pendientes de aprobación.

**Universo oficial:** 121 novenas totales, 2 excepciones no editables (Navidad y Divina Misericordia), 119 novenas estándar auditables = 1.071 jornadas. Avance CSV: **28/119 (252/1.071; 23.53 %)**, cero aprobaciones. Bloque 8: 1/4.


## Revisión correctiva — Santa Gemma Galgani (30 de diciembre de 2026)

A petición del usuario se corrigió la selección de citas de Santa Gemma. La primera propuesta tenía nueve citas bíblicas pese a que Gemma dejó autobiografía, diario y 285 cartas conservadas. Se incorporan ahora dos citas directas de su *Autobiografía*, con ubicación contextual: (1) sección «Propósitos para el año nuevo», en el pasaje que recuerda sus propósitos de 1896: «Todas mis aspiraciones, todos mis afectos han de ser vuestros»; (2) sección «Los propósitos de la Primera Comunión», punto 2: «Visitaré a menudo a Jesús Sacramentado, en especial cuando esté afligida». Los días restantes mantienen citas bíblicas, pendientes de explorar más fragmentos propios si aportan mayor pertinencia y no fuerzan el texto.

Fuente de la transcripción castellana consultada: https://www.stgemmagalgani.com/2009/03/autobiografia-de-santa-gema-en-espanol.html. La página declara que su publicación se hizo con permiso del Postulador General de los Pasionistas. Ese permiso para publicar en dicho sitio no equivale a una licencia general de reutilización. La edición, el traductor y la autorización para reproducción en la PWA siguen pendientes de verificar. No marcar citas como legalmente aprobadas todavía.

Fuentes de contexto y corpus: https://en.gemmagalgani.de/publications/ (identifica autobiografía 1901, diario 1900 y 285 cartas conservadas) y https://en.gemmagalgani.de/publications/vorwort/ (indica que la traducción disponible sigue la edición crítica). No se cambió código ni JSON.

### Hallazgos de auditoría retroactiva

La revisión de las novenas ya preparadas muestra que Santa Gemma no es el único caso que merece revisión:
- **Santa Faustina Kowalska:** sus nueve propuestas usan citas bíblicas, aunque existe un *Diario* extenso y la propia biografía oficial del Vaticano cita directamente los nn. 1107, 1242, 1588 y 1693. Debe revisarse como segundo caso prioritario, preservando la distinción respecto de la Novena de la Divina Misericordia (excepción no editable).
- **Santa Catalina de Siena:** la propuesta contiene una cita directa del *Diálogo* en el día 4, pero usa citas bíblicas en la mayoría de los días pese a disponer de *Diálogo*, *Epistolario* y oraciones. No es un caso de ausencia total como Gemma/Faustina, pero sí de posible subutilización y merece cotejo complementario.
- **San Antonio de Padua, San Agustín, San Benito, San Francisco de Asís, San Ignacio de Loyola, San Juan Bosco y Santa Teresa del Niño Jesús** ya incorporan citas de sus obras propias en varias jornadas, aunque algunos conservan citas bíblicas pertinentes.
- **San José, Santa Eduviges y Santa Filomena** no cuentan con un corpus de escritos propios auténticos y pertinentes comparable; no deben forzarse citas personales.

La revisión se basa en los autores/obras y observaciones del CSV actual; el barrido completo de los 28 casos debe continuar para detectar cualquier otro santo o beato con corpus propio insuficientemente representado. Regla editorial permanente: si el santo, santa o beato dejó escritos auténticos y hay fragmentos pertinentes para la jornada, priorizar sus palabras con localización precisa; recurrir a la Biblia cuando no exista un fragmento propio pertinente. La verificación final de edición, traducción y derechos se mantiene para la etapa posterior a la aprobación de los textos.



## Revisión correctiva de escritos propios — Santa Faustina, Santa Catalina y Santa Gemma (30 de diciembre de 2026)

### Santa Faustina Kowalska — 9/9 revisadas

Se sustituyó la propuesta anterior, que usaba nueve citas bíblicas pese a existir un Diario extenso, por una selección que incorpora cuatro fragmentos del Diario (nn. 1242, 1107, 1588 y 1693) y cinco citas bíblicas cuando no se requiere forzar otro fragmento. Se distingue la voz propia de Faustina de las palabras atribuidas a Jesús que ella registra en sus experiencias. Los cuatro fragmentos reproducidos de la biografía oficial de la Santa Sede suman 20 palabras; la edición castellana del Diario y los derechos de reproducción en PWA quedan pendientes de la revisión final. El Diario español consultado corresponde a la edición autorizada de los Padres Marianos, 4.ª edición, 2001; no se asume que la autorización de esa edición permita su reproducción digital en la app.

### Santa Catalina de Siena — 9/9 revisadas

Se sustituyeron las citas mayoritariamente bíblicas por nueve fragmentos del *Diálogo de la Divina Providencia*, con localización por introducción/capítulo/tratado. Fuente: *Diálogos de Santa Catalina de Sena*, traducción castellana de la Comunidad del Convento de Nuestra Señora la Real de Atocha, Madrid, Imprenta Real, 1797 (facsímil digital). Se identifica como traducción histórica de dominio público. El *Diálogo* es un texto dictado por Catalina y estructurado como conversación espiritual; las intervenciones dialogadas no se describen como transcripción histórica literal de una conversación verificable. La obra contiene 167 capítulos y se complementa con cartas y oraciones.

### Corrección de Santa Gemma Galgani

Se rectifica el registro para que los días 1 y 5 utilicen dos frases propias de su *Autobiografía*: «Todas mis aspiraciones, todos mis afectos han de ser vuestros» (propósitos para el año nuevo de 1896) y «Visitaré a menudo a Jesús Sacramentado, en especial cuando esté afligida» (propósitos de la Primera Comunión, punto 2). Se consultó una transcripción castellana en línea; edición impresa y traductor exactos aún no identificados. No se deben publicar hasta resolver la procedencia de la traducción y sus derechos.

### Cotejo transversal de las 252 jornadas preparadas

La comparación literal normalizada de las 252 citas detectó cinco coincidencias exactas entre novenas distintas. Se corrigieron sustituyendo una cita en una de las jornadas implicadas, conservando la pertinencia temática:

- San Martín de Porres D2 / San Judas Tadeo D6: Gál 5,13 → Mc 10,45.
- San Martín de Porres D4 / San Pier Giorgio Frassati D4: Lc 16,10 → Pr 16,3.
- San Martín de Porres D8 / San Carlo Acutis D3: 1 Tes 5,17 → Mt 6,6.
- San José Gregorio Hernández D9 / Santa Faustina D5: 2 Co 5,17 → Is 43,19.
- Santa Eduviges D4 / Santa Faustina D7: Mt 5,7 → Lc 10,37.

Tras los cambios, el cotejo automatizado de las 252 jornadas no detecta duplicados literales exactos. Esto no sustituye el cotejo semántico, que sigue siendo editorial y contextual.

**No se modificaron JSON, servicios ni contenido visible de main.** Las propuestas siguen en PROPUESTA_PREPARADA, no aprobadas. La revisión de traducciones y derechos se mantiene para la fase final posterior a la aprobación de todos los textos.


## Santa Laura Montoya — cotejo de las nueve jornadas (30 de diciembre de 2026)

### Estado de la ficha publicada

Se inspeccionó `data/santa-laura-montoya.json` en `main`. La ficha contiene nueve jornadas numeradas 1–9, cada una con tema, relato de vida, aprendizaje, virtud, reflexión, intención, oración y acción. **Ninguna jornada contiene un campo de cita/lectura propia**; el apartado de recursos menciona la *Autobiografía*, pero no enlaza una lectura diaria. La ficha está publicada y no se modificó en esta fase.

### Corpus propio identificado

La investigación archivística de la Universidad de Antioquia confirma que Laura Montoya dejó un corpus amplio: autobiografía, correspondencia, prosa teológica, poesía, apuntes espirituales y textos misionológicos. Entre las obras identificadas están *Historia de las misericordias de Dios en un alma*, *Lampos de luz*, *Voces místicas de la naturaleza*, *Destellos del alma*, *Cartas misionales* y *Apuntes espirituales*. El Archivo de Santa Laura conserva alrededor de 28.000 páginas; el artículo académico describe más de dos mil cartas oficiales y el proceso de recuperación documental.

Fuentes:
- Archivo y corpus: https://revistas.udea.edu.co/index.php/RIB/article/view/340516
- Autobiografía, edición de Nancy López Peña, Editorial Pontificia Universidad Javeriana, 2017: https://www.jstor.org/stable/j.ctv893hp1
- *Voces místicas de la naturaleza*, segunda edición anotada, Universidad Católica de Oriente, 2023: https://repositorio.uco.edu.co/server/api/core/bitstreams/9095ae48-3c85-45b8-8335-8f3c7525fa4e/content

### Resultado del cotejo día por día

Se diligenciaron las nueve filas existentes en el CSV. Se proponen cinco fragmentos breves de la *Autobiografía* (días 1, 2, 3, 4 y 6) y cuatro pasajes bíblicos (días 5, 7, 8 y 9), porque no se deben forzar escritos propios donde la pertinencia o la localización no están suficientemente demostradas.

| Día | Tema original | Fuente propuesta | Estado de localización |
|---:|---|---|---|
| 1 | Una infancia marcada por la fe | *Autobiografía*, p. 40 | Referencia de página corroborada en la presentación de la edición anotada; cotejar ejemplar |
| 2 | La vocación de educadora | *Autobiografía*, apartado sobre el colegio y las discípulas, pp. 115–160 | Fragmento visible; página exacta pendiente |
| 3 | El encuentro con Dios | *Autobiografía*, apertura «Reverendo padre», pp. 25–32 | Apartado y pasaje identificados |
| 4 | Una llamada misionera | *Autobiografía*, apartado sobre Dabeiba, pp. 297–324 | Apartado identificado; página exacta pendiente |
| 5 | La dignidad de cada persona | Gal 3,28 | Pasaje bíblico; no se atribuye a Laura |
| 6 | La misión en Dabeiba | *Autobiografía*, recuerdos de San Miguel/Antadó, pp. 446–480 | Fragmento visible; página exacta pendiente |
| 7 | La pedagogía del amor | Ef 2,10 | Pasaje bíblico; no se atribuye a Laura |
| 8 | Perseverar en la enfermedad | 2 Co 4,16 | Pasaje bíblico; se evita romantizar la enfermedad |
| 9 | Una vida entregada a Dios | Mt 28,19 | Pasaje bíblico; se contextualiza el mandato misionero desde el respeto a la dignidad y cultura de cada pueblo |

El cotejo literal de las 252 jornadas ya preparadas no detectó repetición exacta en las nueve propuestas de Laura. La revisión semántica transversal queda pendiente.

### Derechos y cautelas editoriales

- La *Autobiografía* se consultó en la edición crítica de 2017 de la Editorial Pontificia Universidad Javeriana. No se presume que la consulta en JSTOR autorice su reproducción en la PWA. Verificar titularidad, plazo legal y permiso digital antes de publicar los fragmentos.
- La segunda edición anotada de *Voces místicas de la naturaleza* (UCO, 2023) indica expresamente que la reproducción total o parcial requiere autorización escrita de la Congregación de Hermanas Lauritas y de la Universidad Católica de Oriente. Por eso se identifica como corpus pertinente, pero no se copian fragmentos de esa edición en estas propuestas.
- Los días 2, 4 y 6 necesitan confirmar página exacta en un ejemplar de la *Autobiografía*. Todas las citas propias requieren revisión de derechos antes de implementación.
- En el día 5 se evita presentar la evangelización histórica como justificación de imposición cultural; se reconoce la dignidad de los pueblos y su identidad.
- En el día 8 no se presenta la enfermedad o la discapacidad como virtud obligatoria ni se romantiza el sufrimiento.

**Resultado:** 9/9 jornadas diligenciadas en el CSV, estado `PROPUESTA_PREPARADA`; cinco fragmentos de escritos propios y cuatro citas bíblicas. Ninguna propuesta está aprobada para publicación. No se modificaron JSON, servicios ni contenido visible de `main`.


## Santa Margarita María de Alacoque — cotejo de las nueve jornadas (30 de diciembre de 2026)

### Estado de la ficha publicada

Se revisó `data/santa-margarita-maria-alacoque.json` en `main`. La ficha contiene nueve jornadas completas con tema, título, contexto biográfico, aprendizaje, virtud, reflexión, intención, oración y acción. Incluye referencias bíblicas y documentos eclesiales, pero no asignaba citas de los escritos de Margarita a las jornadas. No se modificó el JSON publicado.

### Corpus propio y criterio de atribución

Se identificó un corpus amplio: autobiografía, memorias, cartas, avisos a novicias, oraciones, cánticos y resoluciones de ejercicios espirituales. La edición consultada explica que los escritos fueron reunidos por las Salesas de Paray y que Mons. Gauthey preparó una edición crítica cotejada con autógrafos o copias autorizadas; también advierte que ediciones anteriores pudieron corregir expresiones originales. La traducción castellana se atribuye al P. Ángel Sánchez Teruel, S. I., y fue cotejada con el francés para la edición consultada.

Fuentes:
- Catálogo de la *Autobiografía* de 1890, traducción de Ángel Sánchez Teruel: https://www.euskariana.euskadi.eus/euskadibib/es/bib/2057557.do
- Edición digital consultada de *Vida y Obras completas de Santa Margarita María de Alacoque*: https://www.noticiasdelcorazonanawin.com/libros/Vida%20y%20obras%20completas%20de%20Santa%20Margarita%20Maria%20de%20Alacoque.pdf
- Memoria autobiográfica en transcripción web: https://corazondejesus.es/espiritualidad/vida-obras-santa-margarita-ma-alacoquexv/

### Resultado del cotejo día por día

Se diligenciaron las nueve filas que ya existían vacías en la matriz. Las nueve jornadas incorporan fragmentos de la voz propia de Margarita, procedentes de su prólogo/autobiografía, memoria autobiográfica y resoluciones de ejercicios espirituales. No se usaron como palabras propias de la santa las frases que el texto presenta como locuciones atribuidas a Jesucristo; estas se distinguen expresamente en las observaciones.

| Día | Tema original | Fuente propuesta | Localización |
|---:|---|---|---|
| 1 | El amor de Cristo | Reflexión propia sobre el corazón y el amor divino | Prólogo, p. 4; atribución confirmada por el editor |
| 2 | La Eucaristía y la oración | Memoria autobiográfica | p. 136 |
| 3 | Confiar en medio de la prueba | Memoria autobiográfica | p. 136 |
| 4 | La humildad y la obediencia | Puntos de oración propios | pp. 131–132 |
| 5 | Amor y reparación | Memoria autobiográfica: respuesta personal de Margarita | p. 131 |
| 6 | El perdón y la misericordia | Resoluciones de ejercicios espirituales | p. 171 |
| 7 | La caridad concreta | Resoluciones de ejercicios espirituales | p. 171 |
| 8 | Perseverar en la vida espiritual | Memoria autobiográfica | p. 137 |
| 9 | Una vida centrada en Cristo | Ejercicios espirituales | p. 170; confirmar página impresa exacta |

### Cautelas editoriales y doctrinales

- En el día 1, el prólogo aclara expresamente que la frase es de Margarita «por su cuenta», distinguiéndola de las locuciones que el editor atribuye a Jesucristo.
- En el día 5, se cita la respuesta narrada por Margarita, no la enseñanza interior que ella atribuye a Cristo. La distinción de voces es esencial.
- En los días 6 y 7 se usan dos fragmentos distintos del mismo bloque de resoluciones. Debe revisarse la posible redundancia semántica entre ambas jornadas.
- En el día 4, la obediencia debe presentarse desde la conciencia, la dignidad y el discernimiento; nunca como aceptación de abuso o vulneración.
- En el día 6, la caridad no debe interpretarse como encubrir violencia o daños: puede exigir protección e intervención.
- En el día 8, el deseo personal de silencio de Margarita no se convierte en norma universal ni en desvalorización de la vida comunitaria.

### Derechos y edición

El catálogo bibliográfico registra una *Autobiografía* publicada en Bilbao en 1890, traducida por Ángel Sánchez Teruel. La obra original y esa traducción histórica pueden tener un estatus distinto de las ediciones críticas y de las digitalizaciones posteriores. No se presume que el PDF consultado sea de dominio público ni que su disponibilidad autorice la reproducción en la PWA. Verificar la edición concreta, titularidad, plazo legal y derechos de reproducción digital antes de publicar las citas.

**Resultado:** 9/9 jornadas diligenciadas en el CSV; nueve fragmentos de escritos propios. No se incorporaron citas bíblicas porque se encontraron escritos propios pertinentes para todos los temas. Todas las propuestas permanecen en `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.


## Santo Tomás de Aquino — cotejo de las nueve jornadas (30-12-2026)

La ficha publicada `data/santo-tomas-de-aquino.json` contiene 9/9 jornadas completas en su estructura biográfica y devocional. Se conserva sin cambios. Para enriquecer las lecturas se priorizó la *Suma de Teología*, obra propia y auténtica de Tomás, con nueve fragmentos breves y referencias a parte, cuestión y artículo:

| Día | Tema | Texto breve | Localización |
|---:|---|---|---|
| 1 | Vocación y estudio | «la estudiosidad tiene por objeto propio el conocimiento» | II-II, q.166, a.1 |
| 2 | Discernimiento | «el hombre elige libremente y no por necesidad» | I-II, q.13, a.6 |
| 3 | Búsqueda de la verdad | «la verdad está más principalmente en el entendimiento que en las cosas» | I, q.16, a.1 |
| 4 | Fe y razón | «la gracia no destruye la naturaleza, sino que la perfecciona» | I, q.1, a.8, ad 2 |
| 5 | Humildad | «el conocimiento de los defectos propios pertenece a la humildad» | II-II, q.161, a.2 |
| 6 | Oración | «mediante la oración el hombre muestra reverencia a Dios» | II-II, q.83, a.3 |
| 7 | Perseverancia | «permanezca en el bien a pesar y en contra de la dificultad» | II-II, q.137, a.4 |
| 8 | Servicio / caridad | «es más excelente la caridad que la fe y que la esperanza» | II-II, q.23, a.6 |
| 9 | Entrega / bienaventuranza | «consiste en la visión de la esencia divina» | I-II, q.3, a.8 |

### Criterios de fidelidad y pertinencia

- Las nueve propuestas aprovechan pasajes de la obra propia de Santo Tomás; no se atribuyen al santo oraciones populares sin verificar su transmisión histórica.
- El día 2 se refiere a la libertad de elección respecto de bienes particulares, no a que toda decisión esté libre de condicionamientos.
- El día 5 presenta la humildad como reconocimiento verdadero de los propios límites, no como autodesprecio.
- El día 6 cita la explicación de Tomás sobre el acto de reverencia en la oración; se evita atribuirle la definición de oración que el texto cita de san Juan Damasceno.
- El día 7 se refiere a perseverar prudentemente en el bien, no a obstinarse en una conducta dañina.
- En los días 3, 4 y 8 la redacción de apoyo distingue el argumento del autor de las citas bíblicas o autoridades que Tomás incorpora en su exposición.

### Edición, traducción y derechos

Se consultaron los volúmenes digitales de la *Suma de Teología* publicados por Dominicos y editados por la Biblioteca de Autores Cristianos. El portal identifica las traducciones y colaboradores por volumen y advierte que la edición digital protege derechos de edición y de autores. Las obras originales de Tomás son medievales, pero no se presume que las traducciones, introducciones, notas ni digitalizaciones estén libres de derechos. Se registra la verificación de derechos como pendiente de la revisión global al terminar las 119 novenas; **no constituye un bloqueo para completar el cotejo ni para preparar la carga de contenidos en esta fase**.

**Resultado:** 9/9 jornadas diligenciadas en el CSV, todas en estado `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.


## Beata Clara Fey — cotejo de las nueve jornadas (30-12-2026)

La ficha publicada `data/beata-clara-fey.json` contiene 9/9 jornadas completas en su estructura biográfica y devocional. Se conserva sin cambios. Clara Fey sí dejó enseñanzas espirituales transmitidas mediante meditaciones, conferencias y cartas; la Congregación señala que no escribió un tratado sistemático, sino que compartió su camino de «La Práctica» con sus hermanas. Se priorizaron dos fragmentos breves de escritos atribuidos a ella y se completó con citas bíblicas cuando resultaba más prudente:

| Día | Tema | Lectura | Fuente/localización |
|---:|---|---|---|
| 1 | Sensibilidad ante la necesidad | «Los pobres, especialmente los niños pobres, son los mejores amigos de Jesús» | Meditación del 30-08-1846; transcripción institucional COLSME; manuscrito original por cotejar. |
| 2 | Educación | «Instruye al niño en su carrera…» | Pr 22,6, RVR09. |
| 3 | Conducir los niños a Jesús | «Dejad los niños venir…» | Mc 10,14, RVR09. |
| 4 | Permanecer en Jesús | «Estad en mí, y yo en vosotros» | Jn 15,4, RVR09. |
| 5 | Eucaristía | «La copa de bendición que bendecimos…» | 1 Co 10,16, RVR09. |
| 6 | Todo por Jesús | «Y todo lo que hagáis, hacedlo de ánimo…» | Col 3,23, RVR09. |
| 7 | Perseverar en la misión | «No nos cansemos, pues, de hacer bien…» | Gál 6,9, RVR09. |
| 8 | Ver a Jesús en los demás | «Una mano debe obrar por amor…» | Traducción de trabajo de *Die Übung der Mutter Klara Fey*, edición Herder, 1931; página impresa por cotejar. |
| 9 | Entrega y esperanza | «Estando confiado de esto…» | Flp 1,6, RVR09. |

### Autenticidad y cautelas

- La página del Colegio Santa María de la Esperanza atribuye a una meditación de Clara Fey del 30 de agosto de 1846 la reflexión sobre los niños pobres como amigos de Jesús. Es una transcripción castellana institucional, pero no identifica traductor ni signatura del manuscrito alemán. Se registra como propuesta de cita propia con verificación pendiente, no como transcripción crítica definitiva.
- La frase del día 8 procede de *Die «Übung» der Mutter Klara Fey*. La publicación consultada reproduce el pasaje alemán y cita la edición Herder de 1931. Se ofrece una traducción de trabajo, no una traducción publicada; falta cotejar el ejemplar y la página impresa.
- «Manete in me» es una cita de Jn 15,4 y no se atribuye como frase original de Clara. «Todo por Jesús, por Jesús solo» se conserva como lema tradicional asociado a la fundadora y a la congregación, sin afirmar que se haya verificado en un manuscrito autógrafo.
- Las siete citas restantes son bíblicas RVR09; no se atribuyen a Clara Fey.
- La espiritualidad de Clara integra contemplación y acción. El servicio no debe reducir a los niños a receptores pasivos de ayuda: debe respetar su dignidad, libertad y desarrollo integral.

### Edición, traducción y derechos

Se identificó *Die «Übung» der Mutter Klara Fey*, obra publicada por Herder al menos desde 1913, con ediciones posteriores (incluida la consultada de 1931). La edición y la traducción alemana-española necesitan cotejo. Los derechos de edición, digitalización y traducción quedan para la revisión global al terminar las 119 novenas; no bloquean el registro de las propuestas ni la preparación editorial de la aplicación en esta fase.

**Resultado:** 9/9 jornadas diligenciadas en el CSV, todas en estado `PROPUESTA_PREPARADA`, no aprobadas. No se modificaron JSON, servicios ni contenido visible de `main`.## Beata Clara Fey — cotejo complementario de las frases publicadas por COLSME (30 de diciembre de 2026)

### Fuente institucional localizada

Se localizó el contenido dentro del repositorio público `Pepealdana/WEB_Responsive_School_SME`, archivo [`madreclara.html`](https://github.com/Pepealdana/WEB_Responsive_School_SME/blob/main/madreclara.html), en la sección «Palabras de la Madre Clara» y el arreglo JavaScript `const frases`. No existe un archivo independiente de frases en ese repositorio: las 21 entradas están embebidas en la página.

### Resultado del cotejo de las 21 entradas
### Inventario individual de las 21 frases

| N.º | Entrada publicada por COLSME (identificación abreviada) | Resultado del cotejo |
|---:|---|---|
| 1 | «Todo por Jesús, por Jesús solo» | Lema tradicional asociado a Clara y a la congregación; no se localizó aquí como cita autógrafa. No usar como cita literal personal. |
| 2 | «Servir al amor con una mano…» | Respaldada por la comparación de las dos manos en *Die Übung*; se propone traducción revisada para el día 8. |
| 3 | «Mirar con el ojo izquierdo…» | Respaldada por la comparación de los dos ojos en *Die Übung*; se propone traducción revisada para el día 4. |
| 4 | «Permaneced en mí» | Jn 15,4. Texto bíblico, no frase original de Clara. |
| 5 | «Ver siempre a Jesús en el prójimo» | Sin obra, fecha o localización primaria identificada; no certificar como cita literal. |
| 6 | «El Señor nos regala en la Sagrada comunión su sangre…» | Sin localización primaria identificada; no certificar como cita literal. |
| 7 | «Si practicamos el amor al prójimo…» | Sin localización primaria identificada; no certificar como cita literal. |
| 8 | «El Señor quiere que nos tengamos un amor sincero y cordial…» | Sin localización primaria identificada; no certificar como cita literal. |
| 9 | «¡Jesús me ama! Con este solo pensamiento…» | Sin localización primaria identificada; no certificar como cita literal. |
| 10 | «Pero tú, Señor, lo puedes todo…» | Sin localización primaria identificada; no certificar como cita literal. |
| 11 | «Si el Señor ve en un alma la sed de santidad…» | Sin localización primaria identificada; no certificar como cita literal. |
| 12 | «Si vamos a Él y suplicamos misericordia…» | Sin localización primaria identificada; no certificar como cita literal. |
| 13 | «El mismo Señor y Dios que se nos dio a través de María…» | Sin localización primaria identificada; no certificar como cita literal. |
| 14 | «Tendríamos que estar más agradecidos…» | Sin localización primaria identificada; no certificar como cita literal. |
| 15 | «Dichoso quien acoge con corazón fiel la gracia de Dios…» | Sin localización primaria identificada; no certificar como cita literal. |
| 16 | «Miren, yo estoy con ustedes hasta el fin del mundo» | Mt 28,20. Texto bíblico, no frase original de Clara. |
| 17 | «Piensa cuántos años lleva el Señor contigo…» | Sin localización primaria identificada; no certificar como cita literal. |
| 18 | «Nuestra alegría ha de ser una alegría interior…» | Sin localización primaria identificada; no certificar como cita literal. |
| 19 | «Aquí deberemos preguntar muchas veces a la Santísima Madre de Dios y a San José…» | Sin localización primaria identificada; no certificar como cita literal. |
| 20 | «La Eucaristía es para mí el centro de todo…» | Sin localización primaria identificada; no certificar como cita literal. |
| 21 | «Nada hay más grande que vivir en la presencia del Señor…» | Sin localización primaria identificada; no certificar como cita literal. |

«Sin localización primaria identificada» no significa que la frase sea necesariamente falsa o ajena a Clara; significa que la página web no aporta datos suficientes para atribuirla con rigor. Para reabrir cualquiera de estas entradas se necesita obra, fecha, página/capítulo o signatura, y cotejo con el original o una edición fiable.


- **Respaldadas en un texto identificable:** las imágenes de los dos ojos y las dos manos aparecen en alemán en una reproducción secundaria que cita *Die «Übung» der Mutter Klara Fey*, Herder, Freiburg im Breisgau, 1931. Se proponen como dos fragmentos distintos para los días 4 y 8, con traducciones de trabajo revisadas desde el alemán. No se ha cotejado un ejemplar físico ni se conoce la página impresa.
- **Cita bíblica, no palabras originales de Clara:** «Permaneced en mí» corresponde a Jn 15,4; la frase «Miren, yo estoy con ustedes hasta el fin del mundo» corresponde a Mt 28,20.
- **Lema tradicional, no cita autógrafa verificada:** «Todo por Jesús, por Jesús solo». Se conserva como lema asociado a la fundadora y a la congregación, sin presentarlo como transcripción de un escrito personal.
- **Meditación del 30-08-1846:** la web institucional del SME atribuye el texto sobre los niños pobres a una meditación de Clara Fey. La primera oración («El que recibe a un niño así en mi nombre, a mí me recibe») es Mt 18,5; la reflexión posterior sobre los niños pobres es la parte atribuida a Clara. Se mantiene como propuesta, pero la traducción castellana, el manuscrito alemán y su localización archivística siguen pendientes.
- **Sin localización primaria suficiente:** las demás frases del arreglo sobre ver a Jesús en el prójimo, la comunión, el amor al prójimo, la sed de santidad, la misericordia, la gratitud, la alegría interior, María y José, y la presencia de Dios no incluyen obra, fecha, página ni signatura. No se elevan a citas literales verificadas. Pueden orientar temas de reflexión, pero no deben publicarse entre comillas como palabras propias de Clara sin localizar su fuente.

### Ajustes propuestos a la matriz diaria

| Día | Lectura revisada | Fuente y decisión |
|---:|---|---|
| 1 | «Los pobres, especialmente los niños pobres, son los mejores amigos de Jesús» | Se conserva provisionalmente la reflexión atribuida a la meditación del 30-08-1846. Se excluye de la cita propia la frase inicial de Mt 18,5. |
| 4 | «Tienes dos ojos: con el izquierdo debes atender tus ocupaciones y trabajos; el derecho, en cambio, debe contemplar sin apartarse al Esposo» | Fragmento de *Die «Übung» der Mutter Klara Fey*, traducción de trabajo desde el alemán reproducido; página pendiente. |
| 8 | «Tienes dos manos: una debe obrar por amor, al servicio del amor; con la otra debes aferrarte al Señor y apoyarte en Él sin desfallecer» | Fragmento del mismo texto, traducción de trabajo revisada; página pendiente. |

Los días 2, 3, 5, 6, 7 y 9 conservan sus citas bíblicas RVR09. La sustitución de Jn 15,4 en el día 4 no cambia la centralidad doctrinal de «Manete in me»: el pasaje bíblico permanece como referencia de contexto, pero no se presenta como frase propia de Clara.

### Cautelas de fidelidad y doctrina

- El texto de los dos ojos y el de las dos manos son imágenes contiguas en el mismo pasaje de *Die Übung*. Aunque se asignan a jornadas diferentes por su matiz (atención interior y unión de oración/servicio), debe revisarse la redundancia semántica final.
- La página institucional del SME constituye una fuente de transmisión importante para la comunidad educativa, pero no reemplaza el manuscrito o una edición crítica.
- «Manete in me» procede del Evangelio de Juan; «Todo por Jesús, por Jesús solo» se registra como lema tradicional; Mt 18,5 y Mt 28,20 se identifican como Escritura.
- Las frases sin localización no se atribuyen como citas auténticas. No se descartan como posibles paráfrasis de enseñanzas de Clara, pero no se pueden certificar con la evidencia actual.
- La espiritualidad de Clara integra contemplación y acción. Las metáforas no justifican descuidar obligaciones, ni convierten el servicio en una práctica sin límites o sin discernimiento.

### Fuentes consultadas

- Repositorio del Colegio Santa María de la Esperanza, `madreclara.html`: https://github.com/Pepealdana/WEB_Responsive_School_SME/blob/main/madreclara.html
- Reproducción del pasaje alemán de *Die «Übung» der Mutter Klara Fey*, con referencia a Herder 1931: https://antimodernist.org/2023/09/02/die-sonntage-des-alten-und-neuen-bundes
- Biografía espiritual alemana que reproduce la imagen del ojo y resume la «Übung»: https://www.heiligen-legende.de/klara-fey/
- Registro bibliográfico histórico de una edición Herder de *Die Übung der Mutter Klara Fey*: https://img.sub.uni-hamburg.de/kitodo/PPN102701349X_1919_20/PDF/00000073.pdf

### Derechos y estado

Las citas se mantienen como propuestas preparadas. Los derechos de traducción, edición y digitalización se revisarán globalmente al terminar las 119 novenas y no bloquean esta fase. No se modificaron `data/beata-clara-fey.json`, servicios ni contenido visible de `main`.

**Resultado complementario:** se refuerzan dos citas propias (días 4 y 8), se conserva con cautela la meditación del día 1, y se clasifican las otras frases para evitar atribuciones no demostradas. Las nueve jornadas siguen en `PROPUESTA_PREPARADA`, no aprobadas.

## Espíritu Santo — cotejo de nueve jornadas (30-12-2026)

**Alcance y criterio.** Se revisó la ficha publicada `data/espiritu-santo.json` en `main` (SHA `87f634d2a2a9966912c26c8934496a6d91ecb889`). Contiene nueve jornadas completas, organizadas en torno a la promesa del Espíritu, los siete dones y la misión. No es una novena de un santo individual y no existe un corpus personal que deba buscarse o atribuirse. Por ello, las nueve propuestas usan pasajes de la Escritura; el Catecismo sirve como marco doctrinal complementario, no como voz de un autor devocional.

| Día | Tema | Lectura propuesta | Fuente complementaria | Cautela editorial |
|---:|---|---|---|---|
| 1 | La promesa del Espíritu | Hch 1,14; RVR1909 — «perseveraban unánimes en oración y ruego» | Catecismo de la Iglesia Católica, nn. 731–732 | Cita bíblica; no atribuirla al Espíritu Santo como voz humana. |
| 2 | Don de sabiduría | Is 11,2; RVR1909 — «espíritu de sabiduría y de inteligencia» | Catecismo de la Iglesia Católica, n. 1831 | Cita bíblica; no atribuirla al Espíritu Santo como voz humana. |
| 3 | Don de entendimiento | Jn 16,13; RVR1909 — «el Espíritu de verdad, él os guiará á toda verdad» | Catecismo de la Iglesia Católica, nn. 737 y 1831 | Cita bíblica; no atribuirla al Espíritu Santo como voz humana. |
| 4 | Don de ciencia | 1 Co 2,10; RVR1909 — «el Espíritu todo lo escudriña, aun lo profundo de Dios» | Catecismo de la Iglesia Católica, nn. 687 y 1831 | Cita bíblica; no atribuirla al Espíritu Santo como voz humana. |
| 5 | Don de consejo | Rm 8,14; RVR1909 — «todos los que son guiados por el Espíritu de Dios, los tales son hijos de Dios» | Catecismo de la Iglesia Católica, nn. 1830–1831 | Cita bíblica; no atribuirla al Espíritu Santo como voz humana. |
| 6 | Don de fortaleza | Hch 4,31; RVR1909 — «todos fueron llenos del Espíritu Santo» | Catecismo de la Iglesia Católica, nn. 736 y 1831 | Cita bíblica; no atribuirla al Espíritu Santo como voz humana. |
| 7 | Don de piedad | Rm 8,15; RVR1909 — «habéis recibido el espíritu de adopción» | Catecismo de la Iglesia Católica, n. 742 | Cita bíblica; no atribuirla al Espíritu Santo como voz humana. |
| 8 | Don de temor de Dios | Pr 8,13; RVR1909 — «el temor de Jehová es aborrecer el mal» | Catecismo de la Iglesia Católica, nn. 1830–1831 | Cita bíblica; no atribuirla al Espíritu Santo como voz humana. |
| 9 | María, oración y misión | 1 Co 12,4; RVR1909 — «Empero hay repartimiento de dones; mas el mismo Espíritu es» | Catecismo de la Iglesia Católica, nn. 737–741 | Cita bíblica; no atribuirla al Espíritu Santo como voz humana. |

**Resultado del cotejo.** Se completaron las nueve filas preexistentes del CSV con cita, autoría/fuente, localización, traducción, URL, pregunta, intención, compromiso, oración, reflexión y observaciones. El cotejo automático de igualdad literal no encontró repeticiones internas ni frente a las 286 citas no vacías existentes en el CSV al iniciar esta revisión. Esto no sustituye el cotejo semántico: quedan por revisar posibles solapamientos de sentido y la literalidad final de cada transcripción RVR1909.

**Control doctrinal.** Los siete dones se presentan según Is 11,2 y CIC 1830–1831. El temor de Dios se explica como reverencia filial y rechazo del mal, no terror ni sometimiento abusivo. La fortaleza no significa negar el sufrimiento ni permanecer en situaciones violentas. El discernimiento no convierte impresiones subjetivas en mandatos divinos. Los dones se orientan al servicio y a la comunión (1 Co 12,4; CIC 737–741).

**Fuentes institucionales:** Catecismo de la Iglesia Católica, nn. 731–741 (`https://www.vatican.va/archive/catechism_sp/p1s2c3a8_sp.html`), nn. 1830–1832 (`https://www.vatican.va/archive/catechism_sp/p3s1c1a7_sp.html`) y n. 2671 (`https://press.vatican.va/archive/catechism_sp/p4s1c2a2_sp.html`). Las nueve referencias bíblicas apuntan a la edición RVR1909 en Bible.com; literalidad, puntuación y condiciones de reproducción quedan para el cotejo final. La preparación no se bloquea por esta revisión de derechos.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve propuestas permanecen en `PROPUESTA_PREPARADA`, no aprobadas.


## Sagrado Corazón de Jesús — cotejo de nueve jornadas (30-12-2026)

Se revisó `data/sagrado-corazon-de-jesus.json` en `main` (SHA `721c1b6bda6f0292bbb277e1682c03a563f5c113`). La ficha contiene nueve jornadas completas y presenta una devoción cristológica, no una novena de un santo individual. No se inventan escritos ni se atribuyen a Jesús palabras fuera de los Evangelios. Se aprovechan la Escritura y la encíclica de Pío XII *Haurietis aquas* (15-05-1956), documento magisterial dedicado al culto al Sagrado Corazón.

| Día | Tema | Cita | Fuente/localización | Marco doctrinal |
|---:|---|---|---|---|
| 1 | El amor de Cristo | «Mas Dios encarece su caridad para con nosotros» | Carta a los Romanos, Rm 5,8; RVR1909 | Pío XII, Haurietis aquas, §§2 y 15. |
| 2 | La confianza | «manso y humilde de corazón» | Evangelio según san Mateo, Mt 11,29; RVR1909 | Pío XII, Haurietis aquas, §§17–18. |
| 3 | La conversión | «fué movido á misericordia» | Evangelio según san Lucas, Lc 15,20; RVR1909 | Pío XII, Haurietis aquas, §§9–10 y 24. |
| 4 | La humildad | «este sentir que hubo también en Cristo Jesús» | Carta a los Filipenses, Flp 2,5; RVR1909 | Pío XII, Haurietis aquas, §18. |
| 5 | La reparación | «actos de amor y de reparación» | Pío XII, encíclica Haurietis aquas, §28; texto oficial en español | Pío XII, Haurietis aquas, §§28 y 36. |
| 6 | La misericordia | «él nos amó á nosotros» | Primera carta de san Juan, 1 Jn 4,10; RVR1909 | Pío XII, Haurietis aquas, §§10 y 24. |
| 7 | La Eucaristía y la adoración | «salió sangre y agua» | Evangelio según san Juan, Jn 19,34; RVR1909 | Pío XII, Haurietis aquas, §21. |
| 8 | La caridad | «debemos también nosotros amarnos unos á otros» | Primera carta de san Juan, 1 Jn 4,11; RVR1909 | Pío XII, Haurietis aquas, §§2 y 36. |
| 9 | Entrega y misión | «escuela eficacísima de caridad divina» | Pío XII, encíclica Haurietis aquas, §36; texto oficial en español | Pío XII, Haurietis aquas, §36. |

**Criterio teológico e histórico.** *Haurietis aquas* recuerda que la devoción no nació de una sola persona: tuvo precursores en la tradición y un desarrollo histórico amplio. La encíclica explica el Corazón de Cristo como símbolo de su amor divino y humano y sitúa la devoción en la Escritura, la Tradición y la liturgia. No se presenta a santa Margarita María como creadora única ni se usan revelaciones privadas como fundamento doctrinal exclusivo.

**Cautelas pastorales.** La reparación responde al amor de Cristo con conversión, justicia y acciones concretas; no completa una redención insuficiente ni exige soportar abusos. El perdón no obliga a negar el daño, abandonar la justicia o restablecer una relación insegura. La confianza no reemplaza la ayuda humana, profesional o comunitaria. La devoción eucarística permanece unida a la liturgia y a la caridad.

**Duplicados.** Se cotejaron las nueve citas contra las 295 citas no vacías del CSV antes de esta actualización. No se detectaron duplicados literales exactos internos ni transversales. La revisión semántica completa sigue pendiente.

**Fuentes oficiales:** Pío XII, *Haurietis aquas* (15 de mayo de 1956), §§2, 9–10, 15, 17–18, 21, 24, 28–29 y 36: `https://www.vatican.va/content/pius-xii/es/encyclicals/documents/hf_p-xii_enc_15051956_haurietis-aquas.html`. Se consultaron transcripciones RVR09 de Romanos 5,8, Mateo 11,29, Lucas 15,20, Filipenses 2,5, 1 Juan 4,10–11 y Juan 19,34 en Bible.com. La edición RVR09 aparece identificada allí como dominio público; confirmar condiciones de publicación final. Los derechos de traducción/digitalización de la encíclica quedan para revisión global, sin bloquear la preparación.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve propuestas quedan en `PROPUESTA_PREPARADA`, no aprobadas.


## Divino Niño Jesús — 9/9 propuestas preparadas (30-12-2026)

**Ficha revisada:** `data/divino-nino-jesus.json` (SHA `75cbceb8e2ba1dd1d8c677061277adfe5dd75363`). La novena está declarada en modo `inline` y contiene nueve jornadas completas. Se conservaron literalmente sus temas e intenciones originales; la oración y la acción de cada jornada se mantuvieron como base de trabajo, con preguntas y reflexiones ajustadas a la lectura.

### Selección de lecturas y atribución

| Día | Cita breve | Autoría correcta | Fuente y localización |
|---:|---|---|---|
| 1 | «Que os ha nacido hoy… un Salvador, que es CRISTO el Señor» | Anuncio del ángel en el relato de Lucas | Lc 2,11 — RV1909 |
| 2 | «cualquiera que se humillare como este niño» | Jesús, según Mateo | Mt 18,4 — RV1909 |
| 3 | «el niño crecía, y fortalecíase, y se henchía de sabiduría» | Narrador del Evangelio de Lucas | Lc 2,40 — RV1909 |
| 4 | «estaba sujeto á ellos» | Narrador del Evangelio de Lucas | Lc 2,51 — RV1909; CIC 532 como contexto |
| 5 | «vida de trabajo manual» | Catecismo de la Iglesia Católica | CIC 531 |
| 6 | «Dejad los niños venir, y no se lo estorbéis» | Jesús, según Marcos | Mc 10,14 — RV1909 |
| 7 | «tomó al niño y á su madre de noche, y se fué á Egipto» | Narrador del Evangelio de Mateo | Mt 2,14 — RV1909 |
| 8 | «María guardaba todas estas cosas, confiriéndolas en su corazón» | Narrador del Evangelio de Lucas | Lc 2,19 — RV1909 |
| 9 | «Dios envió su Hijo, hecho de mujer» | San Pablo | Ga 4,4 — RV1909 |

La selección evita repetir Lc 2,52 en los días 3 y 9: el día 3 utiliza Lc 2,40 para el crecimiento del Niño y el día 9 Ga 4,4 para cerrar con el misterio de la Encarnación y la filiación adoptiva. Se distingue expresamente el anuncio del ángel, las palabras de Jesús, la narración evangélica, la reflexión de María y la enseñanza de san Pablo; no se atribuyen todas las frases al Niño Jesús.

### Cautelas pastorales y doctrinales

- La humildad y la pequeñez evangélicas no justifican humillación, abuso ni desprotección de niños.
- La obediencia de Jesús en Nazaret (Lc 2,51; CIC 532) no se puede usar para exigir que una persona permanezca en un entorno violento o inseguro.
- La huida a Egipto se trata con sensibilidad hacia familias desplazadas y migrantes; no se romantiza el sufrimiento.
- La acogida de los niños exige protección, escucha y acciones concretas, no solo devoción sentimental.
- El día 8 describe a María, no una frase pronunciada por Jesús.

### Cotejo transversal y estado

Se diligenciaron las nueve filas existentes del CSV. No hay repeticiones literales internas; las nueve citas propuestas son distintas. La comparación exacta contra las citas previas del CSV no detecta coincidencias literales. La revisión de similitud semántica queda pendiente y no se presenta como concluida. Todas las filas quedan en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes principales:** Catecismo de la Iglesia Católica, nn. 531–534, especialmente 531–533: https://www.vatican.va/content/dam/wss/archive/catechism_sp/p122a3p3_sp.html. Transcripciones de la Biblia Reina-Valera 1909 en Wikisource: Lucas 2 (https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Lucas/2), Mateo 18 (https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Mateo/18), Marcos 10 (https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Marcos/10), Mateo 2 (https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Mateo/2) y Gálatas 4 (https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/G%C3%A1latas/4). Edición/traducción y derechos de reproducción quedan para la revisión global, sin bloquear esta preparación.

**Alcance técnico:** no se modificaron JSON, servicios ni contenido visible de `main`. Se inspeccionaron los servicios de lecturas bíblicas y acompañamiento: la lectura bíblica complementaria puede seleccionarse por palabras clave y recurrir a un fallback genérico; la propuesta documental de este cotejo no implica que las nuevas citas estén ya conectadas al renderizado.


## Santos Arcángeles Miguel, Gabriel y Rafael — 9/9 propuestas preparadas (30-12-2026)

**Ficha revisada:** `data/santos-arcangeles.json`, SHA `a4aea6703bff907331365d5dfad320ccd96cce7e`. La novena contiene nueve jornadas inline y se conservan literalmente sus temas e intenciones originales.

### Propuestas de lectura, atribución y fuente

| Día | Fragmento propuesto | Autoría correcta | Localización y edición |
|---:|---|---|---|
| 1 | «Miguel y sus ángeles lidiaban contra el dragón» | San Juan, narrador de la visión | Ap 12,7 — RV1909 |
| 2 | «Miguel, uno de los principales príncipes, vino para ayudarme» | Mensajero celestial que habla con Daniel | Dn 10,13 — RV1909 |
| 3 | «María, no temas, porque has hallado gracia cerca de Dios» | Gabriel, según Lucas | Lc 1,30 — RV1909 |
| 4 | «Yo soy Gabriel, que estoy delante de Dios» | Gabriel, según Lucas | Lc 1,19 — RV1909 |
| 5 | «Conozco bien todos los caminos» | Rafael, presentado inicialmente como compañero | Tb 5,6 — Biblia católica CEE |
| 6 | «Yo soy Rafael, uno de los siete ángeles que están al servicio del Señor» | Rafael, según Tobías | Tb 12,15 — Biblia católica CEE |
| 7 | «¿No son todos espíritus administradores, enviados para servicio?» | Autor de Hebreos | Hb 1,14 — RV1909 |
| 8 | «A sus ángeles mandará acerca de ti, que te guarden en todos tus caminos» | Salmista | Sal 91,11 — RV1909 |
| 9 | «Veréis el cielo abierto, y los ángeles de Dios que suben y descienden sobre el Hijo del hombre» | Jesús, según Juan | Jn 1,51 — RV1909 |

La elección distingue narrador, mensajero celestial, palabras de Gabriel, Rafael, autor de Hebreos, salmista y Jesús. En Dn 10,13 Miguel es mencionado por otro mensajero, no habla directamente. En Ap 12,7 Juan narra una visión; tampoco es una cita pronunciada por Miguel. En Jn 1,51 Jesús habla de los ángeles en relación con el Hijo del hombre, pero el texto no los identifica nominalmente con los tres arcángeles.

**Ediciones bíblicas:** las siete referencias de la Biblia protestante RV1909 se identifican como tal y se enlazan a transcripciones del texto. Tobías 5,6 y 12,15 se toman de una traducción católica CEE, ya que Tobías es deuterocanónico y no forma parte del canon de RV1909. La edición exacta, traducción y licencia de CEE requieren confirmación antes de publicar fragmentos.

### Cautelas doctrinales y pastorales

- Los ángeles son criaturas y servidores de Dios, no divinidades ni fuentes autónomas de salvación. El Catecismo enseña que son seres espirituales creados por Dios (nn. 328–336); Heb 1,14 los presenta como servidores.
- La escena de Apocalipsis 12 pertenece al lenguaje simbólico de una visión apocalíptica; no debe convertirse en una invitación a la violencia contra personas.
- La protección de Dios no significa inmunidad frente a enfermedad, accidente o sufrimiento. Sal 91,11 no debe usarse para alentar conductas imprudentes ni sustituir medidas de seguridad.
- La sanación asociada a Rafael no garantiza curaciones físicas ni reemplaza atención médica, acompañamiento profesional o cuidado familiar.
- La devoción a los arcángeles debe conducir a Dios y a Cristo. El Directorio sobre la piedad popular y la liturgia, n. 215, confirma la celebración conjunta de Miguel, Gabriel y Rafael el 29 de septiembre.

### Duplicados y estado

Se completaron las nueve filas vacías preexistentes del CSV. No hay repeticiones literales internas ni coincidencias exactas normalizadas con las `313` citas previas. El análisis semántico transversal sigue pendiente. Las nueve propuestas están en `PROPUESTA_PREPARADA`, no aprobadas.

**Fuentes oficiales y bíblicas:** Catecismo de la Iglesia Católica, nn. 328–336: https://press.vatican.va/archive/catechism_sp/p1s2c1p5_sp.html. Directorio sobre la piedad popular y la liturgia, n. 215: https://press.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html. RV1909: Ap 12 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Apocalipsis/12; Dn 10 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Daniel/10; Lc 1 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Lucas/1; Hb 1 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Hebreos/1; Sal 91 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Salmos/91; Jn 1 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Juan/1. Biblia CEE para Tobías: Tb 5 https://www.bibliacomapocrifos.com/es/biblia-cee/tb/5/ y Tb 12 https://www.widercanon.com/biblia-cee/tb/12/15/.

No se modificaron JSON, servicios ni contenido visible de `main`. La ficha es inline; la revisión se limita a cotejo documental. Derechos y licencias se reservan para la revisión global y no bloquean esta preparación.


## Santos Cosme y Damián — 9/9 propuestas preparadas (30-12-2026)

**Ficha revisada:** `data/santos-cosme-y-damian.json`, SHA `75cbceb8e2ba1dd1d8c677061277adfe5dd75363`. La ficha presenta nueve jornadas inline y se conservaron literalmente las nueve intenciones originales. No se identificó un corpus de escritos propios atribuibles con seguridad a Cosme y Damián; por tanto, no se inventaron citas ni se les atribuyeron fórmulas devocionales posteriores.

### Propuestas de lectura y atribución

| Día | Cita breve | Autoría correcta | Localización y edición |
|---:|---|---|---|
| 1 | «Y llegándose, vendó sus heridas» | Narrador del Evangelio según san Lucas | Lc 10,34 — RV1909 |
| 2 | «á cada uno le es dada manifestación del Espíritu para provecho» | San Pablo | 1 Co 12,7 — RV1909 |
| 3 | «de gracia recibisteis, dad de gracia» | Jesús, en el envío de los Doce | Mt 10,8 — RV1909 |
| 4 | «Llorad con los que lloran» | San Pablo | Rm 12,15 — RV1909 |
| 5 | «Cercano está Jehová á los quebrantados de corazón» | Salmista | Sal 34,18 — RV1909 |
| 6 | «Honra al médico por los servicios que presta, que también a él lo creó el Señor» | Ben Sirá | Eclo 38,1 — Biblia CEE 2011 |
| 7 | «vuestro trabajo en el Señor no es vano» | San Pablo | 1 Co 15,58 — RV1909 |
| 8 | «En esto conocerán todos que sois mis discípulos, si tuviereis amor los unos con los otros» | Jesús, según Juan | Jn 13,35 — RV1909 |
| 9 | «Las almas de los justos están en las manos de Dios» | Autor sapiencial anónimo | Sab 3,1 — leccionario español USCCB para la memoria |

La selección incluye Eclesiástico 38,1, texto especialmente pertinente porque reconoce el valor del médico y su oficio; el contexto inmediato (Eclo 38,1-15) también recomienda recurrir al médico. Sabiduría 3,1 forma parte de la lectura litúrgica propuesta para su memoria. No se presenta como promesa de curación física: habla de la esperanza de los justos ante la muerte.

### Contexto histórico y cautelas

- La memoria litúrgica los reconoce como mártires; fuentes de historia antigua sitúan la expansión de su culto ya en los siglos V-VI. Los relatos hagiográficos no son uniformes: existen tradiciones diferentes sobre origen, lugar y circunstancias del martirio. Los detalles extraordinarios de sus pasiones no deben exponerse como datos históricos comprobados.
- La tradición los recuerda como médicos anárgiros, es decir, que no cobraban por sus servicios. Se presenta como tradición hagiográfica, no como dato biográfico probado en todos sus detalles.
- Mt 10,8 pertenece al envío misionero de los Doce. La gratuidad inspira generosidad, pero no autoriza a exigir trabajo sanitario gratuito, desconocer salarios justos ni explotar a profesionales de la salud.
- Eclo 38 valora el conocimiento médico y recomienda acudir al médico; la oración no sustituye diagnóstico, tratamiento ni atención profesional.
- La perseverancia de 1 Co 15,58 no debe usarse para normalizar agotamiento: descansar, pedir ayuda y proteger la propia salud también son responsabilidades.
- La esperanza de Sab 3 no promete que todo enfermo se recuperará ni que la fe evite el sufrimiento.

### Duplicados y estado

Se completaron las nueve filas vacías existentes del CSV. No hay duplicados literales normalizados internos ni frente a las 322 citas no vacías anteriores. La revisión semántica transversal sigue pendiente. Las nueve filas quedan en `PROPUESTA_PREPARADA`, no aprobadas. Derechos de las traducciones contemporáneas CEE/USCCB pendientes de verificación global; no bloquean la preparación documental.

**Fuentes:** Vaticano, Estado de la Ciudad del Vaticano, “September 26: Saints Cosmas and Damian, Martyrs”: https://www.vaticanstate.va/en/component/content/article/september-26-saints-cosmas-and-damian-martyrs.html. Enciclopedia del cristianismo antiguo, entrada “Cosmas and Damian, Saints”: https://ccdl.claremont.edu/digital/api/collection/cce/id/533/download. USCCB, memoria opcional y lecturas en español: https://bible.usccb.org/es/bible/lecturas/0926-memoria.cfm. Eclo 38,1, Biblia CEE 2011: https://apps.idteologia.org/index.php?book=70&chapter=38&db=cee.db&r=sagradaEscritura. RV1909: Lc 10 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Lucas/10; 1 Co 12 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/1_Corintios/12; Mt 10 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Mateo/10; Rm 12 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Romanos/12; Sal 34 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Salmos/34; 1 Co 15 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/1_Corintios/15; Jn 13 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Juan/13.

**Alcance técnico:** no se modificaron JSON, servicios ni contenido visible de `main`; la ficha es inline. El trabajo se limita al cotejo y registro documental.


## Señor de los Milagros de Buga — 9/9 propuestas preparadas (30-12-2026)

**Ficha revisada:** `data/senor-de-los-milagros-de-buga.json`, SHA `721c1b6bda6f0292bbb277e1682c03a563f5c113`. La ficha inline conserva sus nueve temas, nueve intenciones diarias y las nueve intenciones generales originales. La novena publicada por la Basílica se consultó como referencia contextual y no se copió ni se adaptó de forma cercana.

### Derechos y materiales institucionales consultados

1. La página oficial “Novena al Señor de los Milagros” (https://www.milagrosodebuga.com/novena-al-senor-de-los-milagros/) contiene una oración común, gozos, consagración, plegarias y prácticas diarias. El pie del sitio declara “© 2024 Milagroso de Buga. Todos los Derechos Reservados”. No se localizó licencia abierta ni permiso general de reproducción.
2. El PDF “Temas de la Novena al Milagroso” (https://www.milagrosodebuga.com/wp-content/uploads/2024/08/temas-de-la-novena-al-Milagroso-Digital2.pdf) está alojado por la Basílica y lleva su identificación institucional. Incluye reflexiones y textos con atribuciones a colaboradores y publicaciones externas (por ejemplo, Robin Degrands / Revista Misión Juvenil y Sandra B. Lindo Simonín / Semanario Alégrate). No se localizó licencia Creative Commons ni autorización de reutilización.
3. Los Redentoristas publicaron además una novena temática de 2021, preparada por su Comisión Teológica y organizada por el P. Pedro Pablo Zamora (https://www.redentoristasdecolombia.com/novena-al-senor-de-los-milagros-2021/). Es una publicación identificada con responsable editorial; tampoco se encontró licencia abierta en la página.
4. La Ley 23 de 1982 de Colombia protege las obras literarias y reserva a los titulares la reproducción y adaptación (arts. 1, 2 y 12): https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=3431. La disponibilidad gratuita en línea no constituye licencia de reutilización.

**Decisión editorial y jurídica preventiva:** se permite consultar los materiales para estudiar la devoción, comparar temas, identificar referencias bíblicas y comprobar el contexto. No se copiarán plegarias, gozos, reflexiones ni se hará una paráfrasis demasiado cercana para publicarla en la PWA sin autorización expresa del titular. Las ideas generales, temas y hechos no se monopolizan por derecho de autor; las formulaciones concretas sí pueden estar protegidas. Si más adelante se desea incluir una oración o los gozos oficiales, se solicitará permiso escrito a la Basílica/autor o titular correspondiente, especificando reproducción digital en una PWA y licencia de Amigos del Cielo. La novena actual de Amigos del Cielo mantiene sus textos originales.

El PDF 2024 presenta una secuencia de temas centrada en la oración (oración personal, sanación, caridad, dignidad, discernimiento, bienaventuranzas, María, familia y fe). Esa secuencia no coincide punto por punto con los nueve temas de la ficha de Amigos del Cielo (cruz, conversión, misericordia, perdón, sufrimiento, esperanza, caridad, peregrinación y entrega). Se toma como referencia pastoral y contextual, no como plantilla que deba copiarse.

### Propuestas de lectura bíblica

| Día | Cita breve | Autoría | Localización / edición |
|---:|---|---|---|
| 1 | «Consumado es» | Jesús, según Juan | Jn 19,30 — RV1909 |
| 2 | «arrepentíos, y creed al evangelio» | Jesús, según Marcos | Mc 1,15 — RV1909 |
| 3 | «este mi hijo muerto era, y ha revivido; habíase perdido, y es hallado» | Padre de la parábola narrada por Jesús | Lc 15,24 — RV1909 |
| 4 | «No te digo hasta siete, mas aun hasta setenta veces siete» | Jesús, según Mateo | Mt 18,22 — RV1909 |
| 5 | «Ciertamente llevó él nuestras enfermedades, y sufrió nuestros dolores» | Libro de Isaías | Is 53,4 — RV1909 |
| 6 | «ni la muerte, ni la vida, ni ángeles, ni principados» | San Pablo | Rm 8,38-39 — RV1909 |
| 7 | «tuve hambre, y me disteis de comer; tuve sed, y me disteis de beber» | Jesús, en la escena del juicio narrada por Mateo | Mt 25,35 — RV1909 |
| 8 | «Puestos los ojos en el autor y consumador de la fe, en Jesús» | Autor anónimo de Hebreos | Hb 12,2 — RV1909 |
| 9 | «Con Cristo estoy juntamente crucificado, y vivo, no ya yo, mas vive Cristo en mí» | San Pablo | Ga 2,20 — RV1909 |

Las nueve citas se tomaron de Reina-Valera 1909, edición histórica de dominio público según la fuente de consulta; se conserva la referencia y la atribución. Se evitaron citas textuales repetidas frente a las 331 entradas previas del CSV.

### Cautelas de interpretación

- Mt 18,22 enseña la amplitud del perdón; no exige mantener contacto con quien agrede, tolerar violencia, renunciar a justicia ni omitir medidas de protección.
- Is 53,4 se interpreta en el contexto del poema del siervo sufriente y de la lectura cristológica; no debe usarse para prometer curación física ni culpabilizar al enfermo.
- Rm 8,38-39 sostiene que nada separa del amor de Dios, sin negar el sufrimiento ni las necesidades materiales.
- Mt 25,35 subraya la caridad concreta; la devoción a la imagen no puede separarse del cuidado de personas vulnerables.
- Hb 12,2 invita a mirar a Jesús, no a buscar el dolor ni a legitimar sufrimiento impuesto.
- La tradición del origen de la imagen se distingue de la historia documental; no se presentan todos los detalles devocionales como hechos independientemente probados.

### Duplicados y estado

Se completaron las nueve filas vacías existentes. No se detectaron duplicados literales normalizados internos ni frente a las 331 citas previas no vacías. El análisis semántico transversal queda pendiente. Nueve filas en `PROPUESTA_PREPARADA`, no aprobadas. No se reutiliza texto protegido de la Basílica ni del material redentorista; no hace falta permiso para las formulaciones originales de Amigos del Cielo y los pasajes RV1909 se documentan por separado.

**Fuentes bíblicas:** Jn 19 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Juan/19; Mc 1 https://www.bible.com/es/bible/1718/MRK.1.RVR09; Lc 15 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Lucas/15; Mt 18 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Mateo/18; Is 53 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Isaias/53; Rm 8 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Romanos/8; Mt 25 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Mateo/25; Hb 12 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Hebreos/12; Ga 2 https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/G%C3%A1latas/2.

**Alcance técnico:** no se modificaron JSON, servicios ni contenido visible de `main`; la ficha es inline. El trabajo se limita al cotejo y registro documental.


## Nuestra Señora de Guadalupe — revisión complementaria con fuentes pontificias (30-12-2026)

### Naturaleza de la advocación y criterio de selección

Guadalupe es una advocación mariana, no una autora individual con escritos propios verificables. Se conserva la distinción entre palabras bíblicas puestas en labios de María, voces de otros personajes evangélicos, tradición guadalupana y reflexión magisterial. No se presentan frases del Nican Mopohua como citas autógrafas de la Virgen ni como transcripciones históricas indiscutidas.

A partir del criterio transversal para las advocaciones marianas, se enriqueció la propuesta anterior con fuentes pontificias dedicadas específicamente a Guadalupe. Se conservaron tres citas bíblicas que aportan elementos evangélicos propios (Anunciación, Caná y perseverancia) y se sustituyeron seis pasajes bíblicos genéricos por fragmentos breves de Juan Pablo II y Francisco. La selección se concentra en Juan Diego, la esperanza del Tepeyac, la familia, la inculturación, la evangelización de América y el discipulado de María.

### Propuestas de lectura — nueve jornadas

| Día | Cita breve | Autoría / fuente | Localización |
|---:|---|---|---|
| 1 | «He aquí la sierva del Señor; hágase á mí conforme á tu palabra» | María, según Lucas | Lc 1,38 — RV1909 |
| 2 | «Juan Diego, el confidente de la dulce Señora del Tepeyac» | San Juan Pablo II | Homilía de beatificación de Juan Diego, 6-05-1990, §2 |
| 3 | «el corazón materno que da vida y esperanza a todo México» | San Juan Pablo II | Homilía de beatificación de Juan Diego, 6-05-1990, §1 |
| 4 | «Haced todo lo que os dijere» | María, según Juan | Jn 2,5 — RV1909 |
| 5 | «protege a nuestras familias» | San Juan Pablo II | Oración a la Virgen de Guadalupe, 25-01-1979 |
| 6 | «símbolo de la inculturación de la evangelización» | San Juan Pablo II | *Ecclesia in America*, 22-01-1999, §70 |
| 7 | «corramos con paciencia la carrera que nos es propuesta» | Autor anónimo de Hebreos | Hb 12,1 — RV1909 |
| 8 | «Madre y Evangelizadora de América» | San Juan Pablo II | *Ecclesia in America*, 22-01-1999, §11 |
| 9 | «Fiel a su Maestro, que es su Hijo, el único Redentor» | Papa Francisco | Homilía por la fiesta de Guadalupe, 12-12-2019 |

### Fuentes oficiales de la Santa Sede

- Juan Pablo II, homilía en la beatificación de Juan Diego y otros siervos de Dios, Ciudad de México, 6 de mayo de 1990: https://www.vatican.va/content/john-paul-ii/es/homilies/1990/documents/hf_jp-ii_hom_19900506_citta-del-messico.html
- Juan Pablo II, oración a la Virgen de Guadalupe, México, 25 de enero de 1979: https://www.vatican.va/content/john-paul-ii/es/speeches/1979/january/documents/hf_jp-ii_spe_19790125_preghiera-guadalupe.html
- Juan Pablo II, exhortación apostólica postsinodal *Ecclesia in America*, 22 de enero de 1999, especialmente §§11 y 70: https://www.vatican.va/content/john-paul-ii/es/apost_exhortations/documents/hf_jp-ii_exh_22011999_ecclesia-in-america.html
- Francisco, homilía en la Santa Misa por la fiesta litúrgica de Nuestra Señora de Guadalupe, 12 de diciembre de 2019: https://press.vatican.va/content/salastampa/es/bollettino/pubblico/2019/12/12/guadali.html

### Cautelas de interpretación

- Las citas de Juan Pablo II y Francisco son palabras de los pontífices, no de María ni de Juan Diego. La homilía de 1990 se refiere a Juan Diego como confidente de la Señora del Tepeyac; no convierte cada detalle de la tradición en hecho histórico demostrado.
- La expresión sobre el corazón materno del Tepeyac es una imagen pastoral de Juan Pablo II, no una garantía de que los devotos estén libres de enfermedad, duelo o dificultades.
- La oración por las familias no debe emplearse para ocultar violencia ni para exigir que alguien permanezca en un entorno inseguro.
- La inculturación exige respeto a las culturas y dignidad de los pueblos; no debe idealizar ni simplificar los procesos históricos de evangelización y mestizaje en América.
- «Madre y Evangelizadora de América» es una expresión magisterial recogida por Juan Pablo II al establecer la fiesta continental; no es una frase pronunciada por la Virgen.
- Francisco presenta a María como discípula de Cristo y reafirma que Jesús es el único Redentor. La devoción guadalupana conserva así su orientación cristológica.
- Las citas bíblicas se identifican como RV1909; no son escritos autógrafos de María.

### Duplicados, derechos y alcance

Se compararon las seis nuevas citas pontificias con las propuestas no guadalupanas existentes en el CSV: no se detectó coincidencia literal normalizada. Las tres citas bíblicas restantes tampoco repiten las propuestas del corpus según el cotejo registrado; la similitud semántica transversal sigue pendiente.

Los documentos pontificios se consultaron en los portales oficiales de la Santa Sede. Se utilizan fragmentos breves con identificación precisa de autor, obra, fecha y apartado. Las condiciones de reproducción de traducciones y archivos digitales se revisarán en la auditoría global, sin bloquear la preparación editorial. El Nican Mopohua y sus ediciones modernas se mantienen como fuentes de estudio histórico y tradición, sin reproducir traducciones protegidas.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve jornadas permanecen en `PROPUESTA_PREPARADA`, pendientes de aprobación editorial del usuario.


## Nuestra Señora del Carmen — 9 jornadas preparadas (30-12-2026)

### Criterio de atribución y fuentes propias del Carmelo

Nuestra Señora del Carmen es una advocación mariana vinculada históricamente a la familia carmelitana y al Monte Carmelo. Se prepararon nueve jornadas sin atribuir a María textos humanos ni usar de manera automática los mismos pasajes bíblicos de otras advocaciones. La selección combina fuentes carmelitanas propias, escritos de santos vinculados a la Orden, magisterio pontificio, un documento de la Santa Sede y una fuente de la Conferencia Episcopal de Colombia.

Se priorizaron:
- **San Alberto de Jerusalén:** Regla carmelitana, capítulos 2 y 15. Se cita el eje cristocéntrico de vivir «en obsequio de Jesucristo» y la corrección fraterna con caridad.
- **Santa Teresa de Jesús:** *Castillo interior*, III, 1, 3. La exhortación mariana se localiza por la referencia expresa de Juan Pablo II en su Mensaje a la Orden del Carmen de 25-03-2001, §3. La edición crítica y las variantes textuales se cotejarán en la revisión global.
- **Beato Tito Brandsma:** fragmento de una relación presentada en el Congreso Mariológico de Tongerloo, agosto de 1936, citado por Juan Pablo II en el mismo mensaje, §3. La versión española se toma de la transcripción vaticana; falta identificar edición y traducción de la relación original.
- **San Simón Stock:** se incluye en la contextualización de la tradición del escapulario, pero no se le atribuye como cita segura el *Flos Carmeli*. La Provincia Carmelita reconoce que existen distintas tradiciones sobre la visión y que la evidencia sobre el origen de la narración es limitada. Un estudio histórico publicado en *Carmelus* documenta que el himno aparece en manuscritos de fines del siglo XIV y que ya circulaba como himno independiente antes de su atribución a Simón. Por rigor, no se usa como cita autógrafa suya ni se presenta la visión de 1251 como hecho históricamente demostrado.
- **San Juan de la Cruz:** se reconoce su papel en la tradición mística carmelitana y en el desarrollo de la Orden junto a Teresa; no se fuerza una cita suya sobre el escapulario o la advocación si no se ha localizado un texto pertinente y explícito.

### Propuestas de lectura — nueve jornadas

| Día | Cita breve | Autoría / fuente | Localización |
|---:|---|---|---|
| 1 | «vivir en obsequio de Jesucristo» | San Alberto de Jerusalén | Regla carmelitana, cap. 2 |
| 2 | «Imitad a María y considerad qué tal debe ser la grandeza de esta Señora y el bien de tenerla por Patrona» | Santa Teresa de Jesús | *Castillo interior*, III, 1, 3 |
| 3 | «modelo del contemplativo sensible a la escucha y a la meditación de la Palabra de Dios» | San Juan Pablo II | Ángelus, 24-07-1988, §2 |
| 4 | «También nosotros debemos recibir a Dios en nuestro corazón, llevarlo dentro de nuestro corazón» | Beato Tito Brandsma | Relación en Congreso Mariológico de Tongerloo, agosto de 1936; citada en mensaje de Juan Pablo II, 25-03-2001, §3 |
| 5 | «Estrella de los mares» | Conferencia Episcopal de Colombia | «Devoción a la Virgen del Carmen», 15-07-2021 |
| 6 | «recuerda la primacía de la vida espiritual y la necesidad de la oración» | Congregación para el Culto Divino | *Directorio sobre la piedad popular y la liturgia*, 2002, n. 205 |
| 7 | «sufrió intensamente con su Hijo y se unió a su sacrificio con corazón de Madre» | Concilio Vaticano II | *Lumen gentium*, 21-11-1964, §58 |
| 8 | «corríjanse con caridad» | San Alberto de Jerusalén | Regla carmelitana, cap. 15 |
| 9 | «llegar felizmente al monte santo, Jesucristo Nuestro Señor» | Liturgia de la Iglesia | Oración colecta de la misa del Carmen, citada por Juan Pablo II, Ángelus, 24-07-1988, §3 |

### Fuentes principales

- Provincia Carmelita de El Dulce Nombre de María, **Regla**: https://www.carmelitas.es/historia/regla
- Juan Pablo II, **Ángelus, 24 de julio de 1988**: https://www.vatican.va/content/john-paul-ii/es/angelus/1988/documents/hf_jp-ii_ang_19880724.html
- Juan Pablo II, **Mensaje a la Orden del Carmen**, 25 de marzo de 2001: https://www.vatican.va/content/john-paul-ii/es/speeches/2001/march/documents/hf_jp-ii_spe_20010326_ordine-carmelo.html
- Congregación para el Culto Divino y la Disciplina de los Sacramentos, **Directorio sobre la piedad popular y la liturgia**, 2002, n. 205: https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_sp.html
- Concilio Vaticano II, **Lumen gentium**, §58: https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19641121_lumen-gentium_sp.html
- Conferencia Episcopal de Colombia, **Devoción a la Virgen del Carmen**, 15 de julio de 2021: https://www.cec.org.co/index.php/sistema-informativo/opinion/devocion-la-virgen-del-carmen
- Provincia Carmelita de San Juan de la Cruz, **San Simón Stock y el don del Santo Escapulario**: https://www.carmelitas.es/rincon-carmelita/san-simon-stock-y-el-don-del-santo-escapulario
- Provincia Carmelita de San Juan de la Cruz, **Flos Carmeli**: https://www.carmelitas.es/multimedia/multimedia-flor-del-carmelo-ricky-manalo-cps
- Richard Copsey, “Simon Stock and the Scapular Vision”, *Carmelus* 49 (2002); se usa para cautela histórica, no como texto devocional: https://carmelus.com/index.php/carmelus/issue/download/1/1

### Cautelas de interpretación

- El escapulario es un sacramental y signo de relación filial con María, compromiso bautismal, oración y vida cristiana; no es amuleto ni garantía automática de salvación. El Directorio n. 205 pide preparación y comprensión de los compromisos asumidos.
- La tradición de la visión de san Simón Stock se presenta como tradición venerable, no como hecho documental indiscutido. El *Flos Carmeli* no se atribuye como autógrafo seguro de Simón Stock.
- La cita de Teresa se identifica como suya y no como frase de Juan Pablo II; la referencia exacta se transmite en el mensaje pontificio.
- El fragmento de Tito Brandsma se cita mediante el documento de Juan Pablo II; falta cotejar el texto original y la traducción.
- La protección de María no reemplaza medidas de seguridad para marineros, pescadores, conductores y viajeros.
- La contemplación y la oración deben expresarse en servicio concreto. La corrección fraterna no legitima humillación, control ni silenciamiento de denuncias.
- La meditación sobre María junto a la cruz no debe romantizar el sufrimiento ni exigir permanecer en situaciones violentas o abusivas.

### Duplicados, derechos y alcance

Las nueve citas fueron comparadas, con normalización literal, frente a las propuestas previas no carmelitas del CSV. No se detectaron coincidencias exactas ni repeticiones internas. La similitud semántica transversal queda pendiente.

Se registran como pendientes de la auditoría global los derechos de traducciones y ediciones modernas, la identificación de la edición crítica de Teresa, el texto original de Tito Brandsma y la traducción española de la Regla. No bloquean la preparación documental ni equivalen a autorización para reproducir íntegramente las fuentes.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, no aprobadas.


## Nuestra Señora de Fátima — 9 jornadas preparadas (30-12-2026)

### Criterio de atribución y selección de fuentes

Fátima es una advocación vinculada a los acontecimientos que, según los testimonios de los pastorcitos, ocurrieron en Cova da Iria en 1917 y a la documentación posterior. No se atribuyen a la Virgen textos escritos por sor Lucía, ni se presentan como autógrafas las palabras que las memorias dicen que fueron pronunciadas por el Ángel o por Nuestra Señora. Las citas de Francisco y Jacinta Marto se identifican como recuerdos/testimonios transmitidos por sor Lucía o recogidos por Juan Pablo II.

Se seleccionaron fuentes propias de Fátima y documentos eclesiales:
- **Sor Lucía de Jesús:** carta a Pío XII del 2-12-1940 sobre la difusión de la devoción al Inmaculado Corazón de María; la cronología del Santuario remite a António Maria Martins, *Cartas da Irmã Lúcia*, Porto, 1979², pp. 58–59.
- **San Francisco Marto:** expresión «consolar y dar alegría a Jesús», transmitida por Juan Pablo II en la homilía de beatificación de 13-05-2000, §2. No es un escrito autógrafo de Francisco.
- **Santa Jacinta Marto:** pregunta sobre los pecados, recordada por sor Lucía y recogida por el Santuario en su material temático de conversión. Se evita presentarla como texto escrito por Jacinta.
- **San Juan Pablo II:** homilía de beatificación de Francisco y Jacinta, 13-05-2000, §3.
- **Benedicto XVI:** audiencia general del 19-05-2010, con una reflexión específica sobre el Rosario y el mensaje de Fátima.
- **Papa Francisco:** oración a la Virgen de Fátima, 12-05-2017, y homilía de canonización de Francisco y Jacinta, 13-05-2017.
- **Congregación para la Doctrina de la Fe:** *El mensaje de Fátima*, presentación teológica del 26-06-2000.
- **Memorias de sor Lucía:** relato de las apariciones del Ángel y de Nuestra Señora, transcrito por el Santuario con referencia a la edición 14.ª de *Memórias da Irmã Lúcia I*, 2010.

### Propuestas de lectura — nueve jornadas

| Día | Cita breve | Autoría / fuente | Localización |
|---:|---|---|---|
| 1 | «Dios mío, yo creo, adoro, espero y te amo» | Ángel de la Paz, según el testimonio escrito de sor Lucía | Primera aparición del Ángel, primavera de 1916; IV Memoria, ed. 2010, p. 169 |
| 2 | «¿qué pecados son los que esa gente hace para ir al infierno?» | Santa Jacinta Marto, según el recuerdo de sor Lucía | Recogida por el Santuario en su tema «Conversión» |
| 3 | «Fátima y el rosario son casi un sinónimo» | Benedicto XVI | Audiencia general, 19-05-2010 |
| 4 | «El mensaje de Fátima es una llamada a la conversión» | San Juan Pablo II | Homilía de beatificación, 13-05-2000, §3 |
| 5 | «refugio y camino que conduce a Dios» | Papa Francisco | Oración a la Virgen de Fátima, 12-05-2017 |
| 6 | «extender y bendecir esta devoción [al Inmaculado Corazón de María] a todo el Mundo» | Sor Lucía de Jesús | Carta a Pío XII, 2-12-1940; edición de cartas, pp. 58–59, según cronología del Santuario |
| 7 | «consolar y dar alegría a Jesús» | San Francisco Marto, según testimonio transmitido por Juan Pablo II | Homilía de beatificación, 13-05-2000, §2 |
| 8 | «Rezad, rezad mucho y haced sacrificios por los pecadores» | Nuestra Señora, según el testimonio de sor Lucía | IV Memoria, aparición del 19-08-1917; ed. 2010, pp. 178–179 |
| 9 | «impulsa en realidad hacia el corazón del Evangelio» | Congregación para la Doctrina de la Fe | *El mensaje de Fátima*, presentación teológica, 26-06-2000 |

### Fuentes principales

- Santuario de Fátima, **Narrativa de las apariciones de Fátima**: https://www.fatima.pt/es/pages/narrativa-de-las-apariciones-de-fatima
- Santuario de Fátima, **Oraciones de Fátima**: https://www.fatima.pt/es/pages/oraciones-de-fatima
- Santuario de Fátima, **Conversión**: https://www.fatima.pt/es/pages/palabra-clave-conversion
- Santuario de Fátima, **Cronología**: https://www.fatima.pt/es/pages/cronologia
- Juan Pablo II, **Homilía en la beatificación de Francisco y Jacinta Marto**, 13-05-2000: https://www.vatican.va/content/john-paul-ii/es/homilies/2000/documents/hf_jp-ii_hom_20000513_beatification-fatima.html
- Benedicto XVI, **Audiencia general**, 19-05-2010: https://www.vatican.va/content/benedict-xvi/es/audiences/2010/documents/hf_ben-xvi_aud_20100519.html
- Francisco, **Oración a la Virgen de Fátima**, 12-05-2017: https://www.vatican.va/content/francesco/es/prayers/documents/papa-francesco_preghiere_20170512_fatima.html
- Francisco, **Homilía en la canonización de Francisco y Jacinta**, 13-05-2017: https://press.vatican.va/content/francesco/es/homilies/2017/documents/papa-francesco_20170513_omelia-pellegrinaggio-fatima.html
- Congregación para la Doctrina de la Fe, **El mensaje de Fátima**, 26-06-2000: https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_con_cfaith_doc_20000626_message-fatima_sp.html

### Cautelas de interpretación

- Las memorias de sor Lucía son la fuente escrita que transmite los relatos; las palabras atribuidas al Ángel o a Nuestra Señora no son textos autógrafos de esos interlocutores. La atribución se debe formular siempre como «según el testimonio de sor Lucía».
- Las frases de Francisco y Jacinta son recuerdos transmitidos por sor Lucía o por documentos posteriores, no citas extraídas de escritos personales de los pastorcitos.
- La carta de 1940 es una petición escrita por sor Lucía a Pío XII; no es una revelación ni una frase atribuida a María.
- La oración del Ángel, el Rosario y la devoción al Inmaculado Corazón tienen un carácter cristocéntrico. La devoción mariana no sustituye la centralidad de Cristo ni los sacramentos.
- La penitencia y el sacrificio no significan autolesión, daño físico, abandono de tratamientos, humillación ni aceptación pasiva de abusos. Deben comprenderse desde la conversión, la oración, la caridad y la responsabilidad moral.
- La pregunta de Jacinta sobre el infierno se trata con prudencia pastoral; no usarla para infundir terror, escrupulosidad ni para condenar a personas concretas.
- La presentación de la Congregación para la Doctrina de la Fe sitúa Fátima en el corazón del Evangelio. No se deben usar los secretos para predicciones políticas, fechas apocalípticas o alarmismo; la tercera parte se interpreta en clave simbólica según el documento oficial.

### Duplicados, derechos y alcance

Las nueve citas se compararon con normalización literal frente a las 360 propuestas anteriores y entre sí. No se detectaron coincidencias literales. La revisión semántica transversal queda pendiente.

Los derechos de las ediciones modernas de las *Memorias*, las cartas y sus traducciones deberán revisarse en la auditoría global. Se usan fragmentos breves y referencias localizables; esta preparación no equivale a autorización para reproducir textos extensos. La revisión de derechos no bloquea la preparación documental.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, pendientes de aprobación editorial.


## Nuestra Señora de Lourdes — 9 jornadas preparadas (30-12-2026)

### Criterio de atribución y selección de fuentes

La selección prioriza la figura y el testimonio de **santa Bernardita Soubirous**, la cronología de las apariciones conservada por el Santuario de Lourdes y textos de san Juan Pablo II. Se distingue siempre la voz propia de Bernardita de las palabras que ella atribuyó a la Señora durante las apariciones.

- **Santa Bernardita — testimonio ante el comisario:** «Estoy encargada de decírselo, no de hacérselo creer». La biografía institucional del Santuario la recoge en el contexto de los interrogatorios de 1858. Es una frase testimonial, no un texto de la Virgen.
- **Santa Bernardita — vida religiosa en Nevers:** «He venido aquí para ocultarme». El Santuario la presenta como expresión de su deseo de vida discreta tras el período de las apariciones.
- **La Señora, según Bernardita:** «¡Penitencia! ¡Penitencia! ¡Penitencia! ¡Rece a Dios por los pecadores!»; octava aparición, 24-02-1858. Se cita como palabras atribuidas a la aparición por el testimonio de Bernardita.
- **La Señora, según Bernardita:** «No le prometo la felicidad en este mundo, sino en el otro»; tercera aparición, 18-02-1858. La frase se usa para reflexionar sobre la esperanza cristiana, no para glorificar el sufrimiento.
- **Santa Bernardita — carta al Papa:** «Mis armas son la oración y el sacrificio». El Santuario la cita en su biografía, pero la página no precisa fecha ni signatura del original; se deja indicada la necesidad de cotejo documental.
- **Santa Bernardita — Carnet de notes intimes:** fragmento sobre la cruz, citado por Juan Pablo II en su mensaje a los enfermos del 11-02-2001, §4, con localización p. 20.
- **San Juan Pablo II:** carta de institución de la Jornada Mundial del Enfermo (13-05-1992) y audiencia general del 11-02-2004. Ambas vinculan Lourdes con la esperanza, la atención a los enfermos y el cuidado de quienes sufren.
- **Pío IX, León XIII y san Pío X:** el reglamento de la Archicofradía de la Inmaculada Concepción en Lourdes documenta la participación de estos pontífices en su erección, extensión y reconocimiento. Se registra como contexto histórico eclesial, no como prueba de que hayan escrito sobre cada aspecto de las apariciones.
- **25-03-1858:** la frase «Yo soy la Inmaculada Concepción» se identifica como palabras atribuidas a la Señora por el testimonio de Bernardita, en la decimosexta aparición. El dogma había sido definido por Pío IX en 1854, cuatro años antes.

### Propuestas de lectura — nueve jornadas

| Día | Cita breve | Autoría / fuente | Localización |
|---:|---|---|---|
| 1 | «Estoy encargada de decírselo, no de hacérselo creer» | Santa Bernardita Soubirous | Respuesta en los interrogatorios de 1858; biografía del Santuario |
| 2 | «He venido aquí para ocultarme» | Santa Bernardita Soubirous | Testimonio de su llegada a Nevers; biografía del Santuario |
| 3 | «¡Penitencia! ¡Penitencia! ¡Penitencia! ¡Rece a Dios por los pecadores!» | La Señora, según Bernardita | Octava aparición, 24-02-1858 |
| 4 | «No le prometo la felicidad en este mundo, sino en el otro» | La Señora, según Bernardita | Tercera aparición, 18-02-1858 |
| 5 | «Mis armas son la oración y el sacrificio» | Santa Bernardita Soubirous | Carta al Papa, citada por la biografía oficial; fecha y signatura por cotejar |
| 6 | «Cruz de mi Salvador, cruz santa, cruz adorable, sólo en ti pongo mi fuerza, mi esperanza y mi alegría» | Santa Bernardita Soubirous | *Carnet de notes intimes*, p. 20; citado por Juan Pablo II, 11-02-2001, §4 |
| 7 | «Lourdes, uno de los santuarios marianos más queridos para el pueblo cristiano» | San Juan Pablo II | Carta para instituir la Jornada Mundial del Enfermo, 13-05-1992, §3 |
| 8 | «Es un gran acto de amor cuidar de los que sufren» | San Juan Pablo II | Audiencia general, 11-02-2004 |
| 9 | «Yo soy la Inmaculada Concepción» | La Señora, según Bernardita | Decimosexta aparición, 25-03-1858 |

### Fuentes principales

- Santuario de Lourdes, **Bernardita Soubirous**: https://www.lourdes-france.org/es/bernardita-soubirous/
- Santuario de Lourdes, **Las apariciones**: https://www.lourdes-france.org/es/apariciones/
- Santuario de Lourdes, **El mensaje de Lourdes**: https://www.lourdes-france.org/es/el-mensaje-de-lourdes/
- Santuario de Lourdes, **25 de marzo de 1858: la Señora dice su nombre**: https://www.lourdes-france.org/es/25-de-marzo-de-1858-la-senora-dice-su-nombre/
- Santuario de Lourdes, **Confesarse** (explicación pastoral de la penitencia): https://www.lourdes-france.org/es/confesarse/
- San Juan Pablo II, **Carta para instituir la Jornada Mundial del Enfermo**, 13-05-1992: https://www.vatican.va/content/john-paul-ii/es/letters/1992/documents/hf_jp-ii_let_13051992_world-day-sick.html
- San Juan Pablo II, **Mensaje a los enfermos**, 11-02-2001: https://www.vatican.va/content/john-paul-ii/es/speeches/2001/february/documents/hf_jp-ii_spe_20010211_giornata-malato.html
- San Juan Pablo II, **Audiencia general**, 11-02-2004: https://www.vatican.va/content/john-paul-ii/es/audiences/2004/documents/hf_jp-ii_aud_20040211.html
- Santuario de Lourdes, **Reglamento de la Archicofradía**: https://www.lourdes-france.org/wp-content/uploads/2019/03/ES_livret-reglement-archiconfrerie_ES.pdf

### Cautelas de interpretación

- Las palabras atribuidas a la Señora son testimonios de Bernardita sobre las apariciones, no documentos escritos por María. Se debe usar siempre la fórmula «según el testimonio de Bernardita».
- «Penitencia» se interpreta como conversión, reconciliación y retorno a Dios; el propio Santuario advierte que no significa autoflagelación. No justificar autolesión, daño físico, abuso o abandono de atención médica.
- La frase sobre la felicidad en el otro mundo no debe utilizarse para pedir a una víctima que permanezca en una situación dañina ni para negar el valor de la vida presente.
- Los textos de Bernardita sobre la cruz son testimonio de su espiritualidad personal. No significan que la enfermedad sea deseable, que deba rechazarse el tratamiento o que el sufrimiento sea obligatorio.
- La atención a los enfermos incluye respeto a su autonomía, intimidad y decisiones clínicas, además de oración y acompañamiento.
- La definición dogmática de la Inmaculada Concepción es anterior a las apariciones de Lourdes. La frase de 1858 se presenta como testimonio de Bernardita y no como origen del dogma.
- La devoción a Lourdes no promete curación física automática. La pastoral del santuario debe acompañar a enfermos y cuidadores sin reemplazar atención sanitaria.

### Duplicados, derechos y alcance

Las nueve citas se compararon mediante normalización literal con las 369 propuestas anteriores y entre sí. No se detectaron duplicados literales. La revisión semántica transversal queda pendiente.

Los derechos de traducciones y ediciones modernas, el original francés del *Carnet de notes intimes* y la carta al Papa requieren cotejo global. La fuente institucional no da signatura ni fecha de esta última. Se conservan fragmentos breves y localizaciones disponibles; esta preparación documental no autoriza la reproducción extensa.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, pendientes de aprobación editorial.


## Santo Domingo Savio — 9 jornadas preparadas (30-12-2026)

### Fuente biográfica principal y criterio crítico

La fuente principal es **san Juan Bosco, *Vita del giovanetto Savio Domenico allievo dell'Oratorio di San Francesco di Sales***. Se publicó por primera vez en 1859, menos de dos años después de la muerte de Domingo, y Don Bosco preparó varias ediciones; la quinta edición de 1878 fue la última revisada por él. La edición digital italiana de los Salesianos presenta el texto de esa quinta edición cotejado con las anteriores y añade la introducción y notas históricas de Aldo Giraudo (LAS, Roma). La versión española disponible en la web salesiana contiene errores evidentes de traducción automática; por eso las nueve traducciones de esta matriz se identifican como traducciones editoriales provisionales desde el italiano, no como citas de una traducción española cotejada.

Distinción crítica:
- Solo los cuatro recuerdos de la primera comunión son presentados por Don Bosco como escritos personales de Domingo en 1849 y conservados en su libro de devoción.
- La mayoría de las demás frases son discursos directos que Don Bosco atribuye a Domingo y recoge en una biografía edificante. Deben citarse como «Domingo, según el relato de san Juan Bosco», no como escritos autógrafos ni como transcripciones taquigráficas.
- La frase del día 5 procede de una carta de Giovanni Battista Zucca, capellán de Morialdo, a Don Bosco (6-05-1857), conservada en ASC A4920130; no es una frase de Domingo.
- El estudio de Arthur J. Lenti, *Don Bosco's Second Great Hagiographical Essay: The Life of Young Dominic Savio*, *Journal of Salesian Studies* XII/1 (primavera de 2001), advierte el carácter hagiográfico y pedagógico de la obra. La biografía es una fuente temprana relevante, pero Don Bosco seleccionó y organizó materiales con una finalidad formativa; se debe conservar esta mediación.

### Propuestas de lectura — nueve jornadas

| Día | Cita breve | Autoría / fuente | Localización |
|---:|---|---|---|
| 1 | «Quiero santificar los días festivos» | Santo Domingo Savio | Recuerdos autógrafos de primera comunión, 1849; *Vita*, cap. III |
| 2 | «Entonces yo soy la tela; usted sea el sastre» | Domingo, según Don Bosco | *Vita*, cap. VII; encuentro con Don Bosco, 2-10-1854 |
| 3 | «La santidad consiste en estar muy alegres» | Domingo, según Don Bosco | *Vita*, cap. XVIII; conversación con Camillo Gavio; leer con el contexto de deberes y piedad |
| 4 | «Ayudémonos mutuamente a hacer el bien por el alma» | Domingo, según Don Bosco | *Vita*, cap. XIX; diálogo con Giovanni Massaglia |
| 5 | «Era muy diligente en el cumplimiento de sus deberes» | Giovanni Battista Zucca, capellán de Morialdo | Carta a Don Bosco, 6-05-1857; *Vita*, cap. II; ASC A4920130 |
| 6 | «No puedo hacer cosas grandes, pero lo que puedo, quiero hacerlo para mayor gloria de Dios» | Domingo, según Don Bosco | *Vita*, cap. XVI; servicios cotidianos a sus compañeros |
| 7 | «¿Qué me falta para ser feliz? Nada en este mundo» | Domingo, según Don Bosco | *Vita*, cap. XIV; vida eucarística |
| 8 | «Si pudiera ganar para Dios a todos mis compañeros, ¡qué feliz sería!» | Domingo, según Don Bosco | *Vita*, cap. XI, celo apostólico |
| 9 | «No basta decir que queremos ser eclesiásticos; debemos trabajar para adquirir las virtudes necesarias» | Domingo, según Don Bosco | *Vita*, cap. XIX; conversación con Giovanni Massaglia sobre la vocación |

### Fuentes principales

- San Juan Bosco, **Vida del jovencito Domingo Savio** (transcripción española de SDB.org): https://www.sdb.org/es/Don_Bosco/Scritti/Escritos/Vita_Domenico_Savio_es
- San Juan Bosco, **Vita del giovanetto Savio Domenico**, edición italiana crítica/digital basada en la V edición de 1878 y cotejada con las anteriores, con introducción y notas históricas de Aldo Giraudo: https://www.sdb.org/it/Don_Bosco/Biografiche/Documenti/Domenico_Savio_Magone_Besucco
- Salesianos de Don Bosco, **Santo Domingo Savio**: https://www.sdb.org/es/Santidad_Salesiana/Santos/Domingo_Savio
- Arthur J. Lenti, SDB, **Don Bosco's Second Great Hagiographical Essay: The Life of Young Dominic Savio**, *Journal of Salesian Studies*, vol. XII, n.º 1, primavera de 2001: https://journal.salesianstudies.org/wp-content/uploads/2014/06/Lenti-Don_Boscos_Second_Great_Hagiographical_Essay-The_Life_of_Young_Dominic_Savio-Journal_Salesian_Studies-Vol12_No1-Spring2001.pdf
- Aldo Giraudo, introducción y notas históricas a **Giovanni Bosco, Vite di giovani**, LAS, Roma; edición reproducida en el portal oficial salesiano.

### Cautelas de interpretación

- La alegría cristiana no es euforia obligatoria ni negación de la tristeza, la enfermedad o el duelo.
- La frase sobre la santidad alegre debe conservar el contexto completo: evitar el pecado, cumplir los deberes y cultivar la piedad.
- Las prácticas ascéticas de Domingo se deben contextualizar históricamente. No se propone imitar ayunos severos, falta de descanso, autolesión o prácticas que Don Bosco mismo moderó por la edad y salud del muchacho.
- El servicio humilde no justifica explotación ni trabajo no remunerado impuesto. Debe respetar capacidades y límites.
- La vocación sacerdotal de Domingo no se presenta como superior a las demás vocaciones cristianas.
- La amistad espiritual debe basarse en respeto y libertad, no en control, presión o dependencia.
- La frase sobre la felicidad eucarística no significa despreciar las necesidades materiales, los vínculos humanos o la búsqueda legítima de justicia y bienestar.

### Duplicados, traducciones y derechos

Las nueve propuestas se compararon mediante normalización literal frente a las 378 propuestas anteriores y entre sí. No se detectaron coincidencias literales. El análisis semántico transversal queda pendiente.

El texto original italiano de 1859/1878 es de dominio público. La transcripción y la edición digital contemporáneas, las notas de Aldo Giraudo y las traducciones modernas pueden tener derechos propios. Las traducciones al español de esta propuesta se marcan como editoriales provisionales desde el italiano y requieren revisión lingüística y filológica antes de publicación. Esta preparación documental no equivale a autorización para reproducir una edición moderna.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, pendientes de aprobación editorial.


## San Juan Pablo II — 9 jornadas preparadas (30-12-2026)

### Criterio de selección

Se priorizaron textos escritos por el propio Juan Pablo II, en documentos oficiales de la Santa Sede, para cubrir las nueve intenciones originales sin depender exclusivamente de frases populares. La selección recorre su comienzo de pontificado, vocación cristiana, espiritualidad mariana, juventud, familia, misericordia, sufrimiento, misión y dignidad humana.

### Propuestas de lectura — nueve jornadas

| Día | Cita breve | Documento | Localización |
|---:|---|---|---|
| 1 | «¡No tengáis miedo!» | Homilía en el comienzo de su pontificado | 22-10-1978, §5 |
| 2 | «El amor es por tanto la vocación fundamental e innata de todo ser humano» | *Familiaris consortio* | 22-11-1981, §11 |
| 3 | «Estas dos palabras expresan la pertenencia total a Jesús por medio de María» | Carta a la familia monfortana | 13-01-2004; explicación de Totus Tuus |
| 4 | «el don de la juventud» | Mensaje para la XVI Jornada Mundial de la Juventud | 15-02-2001, §1 |
| 5 | «La familia es el camino de la Iglesia» | *Gratissimam sane*, Carta a las familias | 02-02-1994, §2 |
| 6 | «el perdón no anula las objetivas exigencias de la justicia» | *Dives in misericordia* | 30-11-1980, §14 |
| 7 | «un singular desafío a la comunión y la solidaridad» | *Salvifici doloris* | 11-02-1984, §8 |
| 8 | «¡La fe se fortalece dándola!» | *Redemptoris missio* | 07-12-1990, §2 |
| 9 | «el hombre es el camino primero y fundamental de la Iglesia» | *Redemptor hominis* | 04-03-1979, §14 |

### Fuentes principales

- Juan Pablo II, **Homilía en el comienzo de su pontificado**, 22-10-1978: https://www.vatican.va/content/john-paul-ii/es/homilies/1978/documents/hf_jp-ii_hom_19781022_inizio-pontificato.html
- Juan Pablo II, **Familiaris consortio**, 22-11-1981: https://www.vatican.va/content/john-paul-ii/es/apost_exhortations/documents/hf_jp-ii_exh_19811122_familiaris-consortio.html
- Juan Pablo II, **Carta a la familia monfortana**, 13-01-2004: https://www.vatican.va/content/john-paul-ii/es/letters/2004/documents/hf_jp-ii_let_20040113_famiglie-monfortane.html
- Juan Pablo II, **Mensaje para la XVI Jornada Mundial de la Juventud**, 15-02-2001: https://www.vatican.va/content/john-paul-ii/es/messages/youth/documents/hf_jp-ii_mes_20010215_xvi-world-youth-day.html
- Juan Pablo II, **Gratissimam sane — Carta a las familias**, 02-02-1994: https://www.vatican.va/content/john-paul-ii/es/letters/1994/documents/hf_jp-ii_let_02021994_families.html
- Juan Pablo II, **Dives in misericordia**, 30-11-1980: https://www.vatican.va/content/john-paul-ii/es/encyclicals/documents/hf_jp-ii_enc_30111980_dives-in-misericordia.html
- Juan Pablo II, **Salvifici doloris**, 11-02-1984: https://www.vatican.va/content/john-paul-ii/es/apost_letters/1984/documents/hf_jp-ii_apl_11021984_salvifici-doloris.html
- Juan Pablo II, **Redemptoris missio**, 07-12-1990: https://www.vatican.va/content/john-paul-ii/es/encyclicals/documents/hf_jp-ii_enc_07121990_redemptoris-missio.html
- Juan Pablo II, **Redemptor hominis**, 04-03-1979: https://www.vatican.va/content/john-paul-ii/es/encyclicals/documents/hf_jp-ii_enc_04031979_redemptor-hominis.html
- Como referencia complementaria de esperanza y perseverancia: Juan Pablo II, **Novo millennio ineunte**, 06-01-2001: https://www.vatican.va/content/john-paul-ii/es/apost_letters/2001/documents/hf_jp-ii_apl_20010106_novo-millennio-ineunte.html

### Cautelas de interpretación

- «No tengáis miedo» no minimiza riesgos reales ni pide permanecer en situaciones peligrosas.
- La vocación al amor se aplica a toda persona y a la diversidad de estados de vida; no se reduce a matrimonio o sacerdocio.
- El día 3 cita una explicación de Juan Pablo II sobre el lema Totus Tuus. El Papa reconoce que la fórmula y la espiritualidad se inspiran en san Luis María Grignion de Montfort; la frase seleccionada es del Papa, no de Montfort.
- La referencia a los jóvenes no los idealiza ni elimina la necesidad de escucha, protección y participación real.
- La familia como camino de la Iglesia no idealiza todos los hogares ni justifica violencia intrafamiliar.
- El perdón no anula justicia, reparación ni protección de las víctimas.
- La reflexión sobre el sufrimiento no romantiza el dolor ni sustituye la atención médica y psicológica.
- La misión no justifica coerción, manipulación o presión religiosa; debe respetar la libertad de conciencia.
- La dignidad humana se entiende en el contexto cristológico de la Encarnación y Redención de *Redemptor hominis*.

### Duplicados, derechos y alcance

Las nueve citas se compararon mediante normalización literal frente a las 387 propuestas anteriores y entre sí. No se detectaron duplicados literales. La revisión semántica transversal queda pendiente.

Los documentos pontificios se consultaron en sus versiones oficiales en español de la Santa Sede. Se usan fragmentos breves con atribución, fecha, sección y URL. Verificar las condiciones de reutilización digital en la auditoría global; no reproducir documentos completos.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, pendientes de aprobación editorial.


## San Maximiliano María Kolbe — 9 jornadas preparadas (30-12-2026)

### Criterio de selección y autoría

Se priorizaron escritos y documentos vinculados directamente a Kolbe, diferenciando manuscritos, cartas conservadas en archivo, apuntes de conferencias, textos programáticos y testimonios posteriores. No todas las frases tienen idéntico grado de autenticidad documental.

### Propuestas de lectura — nueve jornadas

| Día | Cita breve | Autoría / fuente | Localización |
|---:|---|---|---|
| 1 | «vivimos una sola vez, hay que dar esta vida, ofrecerla desinteresadamente» | San Maximiliano Kolbe | Carta al hermano Juliusz Grzybowski, Mugenzai no Sono, 04-02-1935; documento 544, manuscrito de archivo |
| 2 | «hacerse cada día más de la Inmaculada» | San Maximiliano Kolbe | Misma carta, párrafo sobre la vida espiritual de Niepokalanów |
| 3 | «el apostolado mediante el ejemplo, la palabra y los medios de comunicación» | San Maximiliano Kolbe | Estatutos originales de la Milicia de la Inmaculada, apartado III, punto 2; texto programático de 1917 |
| 4 | «yo debo ya combatir, salvar» | San Maximiliano Kolbe | Carta a miembros de la MI en Roma, Cracovia, 27–29-03-1920, documento 28d, párrafo final |
| 5 | «el buen Dios está en todo lugar y piensa con gran amor en todos y en todo» | San Maximiliano Kolbe | Última carta conservada a su madre, Auschwitz, 15-06-1941, documento 839; manuscrito alemán |
| 6 | «La perfección en Niepokalanów es la consagración a Ella siempre, de día y de noche» | Kolbe, según apuntes del hermano Caesarius Koperski | Conferencia espiritual n.º 195, 24-11-1938; notas de oyente |
| 7 | «El odio no es una fuerza creativa: lo es sólo el amor» | Frase atribuida a Kolbe por Benedicto XVI | Audiencia general, 13-08-2008; el Papa dice expresamente «se le atribuyen» |
| 8 | «No es soberbia querer ser lo más santos posible y santificar el mayor número posible de almas» | San Maximiliano Kolbe | *Escritos de Maximiliano Kolbe*, Città di Vita, Florencia 1978, t. II, p. 715; cita reproducida por Juan Pablo II el 18-10-1981, §3 |
| 9 | «una victoria mediante la fe y el amor» | San Juan Pablo II, sobre el testimonio de Kolbe | Homilía en Auschwitz-Birkenau, 07-06-1979, §1; no es frase de Kolbe |

### Fuentes principales

- Archivo de escritos de san Maximiliano, **Carta al hermano Juliusz Grzybowski**, documento 544, 04-02-1935: https://pisma.niepokalanow.pl/544-do-juliusza-grzybowskiego
- Militia of the Immaculata, **The Original Charter of the MI**, presentada como redactada por san Maximiliano Kolbe: https://militiaoftheimmaculata.org/the-original-charter-of-the-mi
- Archivo de escritos de san Maximiliano, **Carta a miembros de la MI del Colegio Internacional Seráfico de Roma**, documento 28d, 27–29-03-1920: https://pisma.niepokalanow.pl/28d-do-czlonkow-mi-w-miedzynarodowym-kolegium-serafickim-w-rzymie
- Archivo de escritos de san Maximiliano, **Carta a Maria Kolbe**, documento 839, Auschwitz, 15-06-1941: https://pisma.niepokalanow.pl/839-do-marii-kolbe
- Matthias M. Sasko F.I., **Silence and Recollection**, transcripción de la conferencia n.º 195, 24-11-1938, con identificación de las notas tomadas por el hermano Caesarius Koperski: https://saintmaximiliankolbe.com/silence-and-recollection/
- Benedicto XVI, **Audiencia general**, 13-08-2008: https://www.vatican.va/content/benedict-xvi/es/audiences/2008/documents/hf_ben-xvi_aud_20080813.html
- San Juan Pablo II, **A los miembros de la Milicia de la Inmaculada**, 18-10-1981: https://www.vatican.va/content/john-paul-ii/es/speeches/1981/october/documents/hf_jp-ii_spe_19811018_milizia-immacolata.html
- San Juan Pablo II, **Misa en Auschwitz-Birkenau**, 07-06-1979: https://www.vatican.va/content/john-paul-ii/es/homilies/1979/documents/hf_jp-ii_hom_19790607_polonia-brzezinka.html
- Dicasterio para los Laicos, la Familia y la Vida, **Milicia de la Inmaculada**, historia e identidad: https://www.laici.va/content/laici/es/sezioni/associazioni/repertorio/milizia-dell_immacolata.html

### Cautelas de interpretación y crítica

- La consagración a la Inmaculada, para Kolbe, es una forma de pertenecer más plenamente a Cristo; no sustituye la centralidad de Jesús ni elimina la libertad personal.
- La frase «yo debo ya combatir, salvar» procede de una carta en contexto apostólico. «Combatir» se entiende como esfuerzo espiritual y misionero, nunca como violencia o coacción.
- El documento programático de la MI refleja también el lenguaje polémico de su época. No reproducir sus referencias a grupos religiosos o sociales como legitimación de hostilidad. La evangelización respeta la conciencia y la libertad.
- La última carta conservada a su madre fue escrita desde Auschwitz. Su confianza en Dios no debe usarse para exigir resignación ante la violencia, la detención injusta o el peligro.
- La conferencia n.º 195 se conoce por apuntes de un oyente, no por manuscrito autógrafo.
- Benedicto XVI presenta la frase sobre el odio como palabras que «se le atribuyen» a Kolbe; no elevarla a cita autógrafa sin hallar fuente primaria.
- La cita del día 8 se conoce mediante Juan Pablo II, quien aporta una referencia bibliográfica concreta a *Escritos de Maximiliano Kolbe*, t. II, p. 715; el cotejo físico de esa edición queda pendiente.
- El día 9 contiene una valoración de Juan Pablo II sobre Kolbe, no palabras del santo.
- El sacrificio de Kolbe no debe convertirse en mandato de buscar la muerte ni en expectativa exigible a las víctimas. La memoria de Auschwitz exige denunciar el crimen y afirmar la dignidad de todas las víctimas.

### Duplicados, derechos y alcance

Las nueve propuestas se compararon mediante normalización literal frente a las 396 propuestas anteriores y entre sí. No se detectaron duplicados literales. La revisión semántica transversal queda pendiente.

**Restricción de derechos relevante:** el archivo digital de los escritos de Niepokalanów indica que su versión web puede utilizarse solo para uso privado y prohíbe reproducir, copiar o duplicar sin autorización del editor. Por tanto, aunque los documentos históricos sean antiguos, no se debe copiar su transcripción web en la PWA sin autorización. Se requiere revisar titularidad de manuscritos, edición crítica, traducciones y obtener permiso o preparar una transcripción propia autorizada. Los fragmentos breves aquí anotados son material de cotejo, no una licencia de publicación.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, pendientes de aprobación editorial y de resolución de derechos.


## Santa Mónica — 9 jornadas preparadas (30-12-2026)

### Criterio de selección y autoría

La fuente principal es san Agustín, *Confesiones*, especialmente los libros III y IX. Mónica no dejó un corpus de escritos personales conocido que permita atribuirle citas autógrafas. Las frases pronunciadas por ella se presentan como discurso directo **según el relato de su hijo**, no como documentos escritos por Mónica. Las descripciones y reflexiones de Agustín se atribuyen al propio autor. Se añade una referencia de Benedicto XVI para mostrar la recepción eclesial de su testimonio.

### Propuestas de lectura — nueve jornadas

| Día | Cita breve | Autoría / fuente | Localización |
|---:|---|---|---|
| 1 | «mi madre, tu fiel sierva, lloraba por mí ante ti más de lo que lloran las madres la muerte del cuerpo» | San Agustín | *Confesiones*, III, 11, §19; oración de Mónica por su hijo, narrada retrospectivamente |
| 2 | «donde tú estás, allí también él» | Santa Mónica, según Agustín | *Confesiones*, III, 11, §20; respuesta de Mónica a la interpretación que Agustín hace de su sueño |
| 3 | «que allí donde estéis os acordéis de mí ante el altar del Señor» | Santa Mónica, según Agustín | *Confesiones*, IX, 11, §27; última petición a sus hijos |
| 4 | «Nada hay lejos para Dios; ni debo temer que ignore el lugar donde ha de resucitarme al fin del mundo» | Santa Mónica, según Agustín | *Confesiones*, IX, 11, §28; respuesta sobre morir lejos de su tierra |
| 5 | «Una sola cosa había por la que deseaba detenerme un poco más en esta vida: verte cristiano católico antes de morir» | Santa Mónica, según Agustín | *Confesiones*, IX, 10, §26; conversación en Ostia |
| 6 | «predicándote con su conducta» | San Agustín | *Confesiones*, IX, 9, §19; descripción del testimonio de Mónica en su matrimonio |
| 7 | «Enterrad este cuerpo donde sea; no os preocupe su cuidado» | Santa Mónica, según Agustín | *Confesiones*, IX, 11, §27; palabras durante su última enfermedad |
| 8 | «mi madre me había engendrado dos veces» | San Agustín, según la síntesis de Benedicto XVI | Ángelus de Benedicto XVI, 27-08-2006; referencia a la maternidad corporal y espiritual |
| 9 | «buscábamos juntos, en presencia de la Verdad, cuál sería la vida eterna de los santos» | San Agustín | *Confesiones*, IX, 10, §23; diálogo espiritual de Ostia |

### Fuentes principales

- San Agustín, **Confesiones, libro III, capítulo XI**, texto castellano: https://eltestigofiel.org/index.php?idu=pa_19653
- San Agustín, **Confesiones, libro IX, capítulos X–XI**, texto castellano: https://eltestigofiel.org/index.php?idu=pa_19659
- San Agustín, **Confesiones, libro IX**, traducción inglesa histórica en New Advent, útil para cotejar el texto latino y la identificación del discurso directo: https://www.newadvent.org/fathers/110109.htm
- Benedicto XVI, **Ángelus del 27 de agosto de 2006**, memoria de santa Mónica: https://www.vatican.va/content/benedict-xvi/es/angelus/2006/documents/hf_ben-xvi_ang_20060827.html
- Benedicto XVI, **Ángelus del 30 de agosto de 2009**, Mónica como modelo y patrona de las madres cristianas: https://www.vatican.va/content/benedict-xvi/es/angelus/2009/documents/hf_ben-xvi_ang_20090830.html
- Vatican News, **Santa Mónica, madre de san Agustín**, síntesis biográfica: https://www.vaticannews.va/es/santos/08/27/s--monica--madre-de-s--agustin--obispo.html
- San Juan Pablo II, **Augustinum Hipponensem**, carta apostólica sobre san Agustín, 26-08-1986: https://www.vatican.va/content/john-paul-ii/es/apost_letters/1986/documents/hf_jp-ii_apl_26081986_augustinum-hipponensem.html

### Cautelas de interpretación y contexto

- Las *Confesiones* son una obra autobiográfica y teológica de Agustín, escrita años después de los hechos. No son un diario contemporáneo de Mónica. Sus palabras llegan mediadas por la memoria, selección y propósito espiritual de su hijo.
- Los días 2, 3, 4, 5 y 7 son discursos directos que Agustín atribuye a Mónica; no se conservan como cartas ni escritos autógrafos.
- El día 1 y el día 6 son descripciones de Agustín, no citas de Mónica.
- El día 8 es una formulación de Agustín resumida por Benedicto XVI; no es una frase pronunciada por Mónica.
- El sueño del día 2 no se presenta como profecía general ni como método para conocer el futuro. Agustín destaca la interpretación lúcida de su madre.
- La perseverancia de Mónica no puede convertirse en exigencia de que una madre sea responsable de la conversión o las decisiones de sus hijos. La fe requiere libertad y un proceso personal.
- El relato de la vida matrimonial de Mónica refleja las estructuras sociales de la Antigüedad tardía. No usarlo para justificar infidelidad, maltrato, violencia conyugal ni sumisión ante abusos.
- La oración por un ser querido no garantiza un resultado concreto ni permite juzgar a quienes no viven la conversión que esperan sus familias.
- La confianza ante la muerte no elimina el duelo ni desprecia los ritos funerarios, el cuerpo o la necesidad de acompañamiento.
- La conversación de Ostia presenta a Mónica como interlocutora espiritual de Agustín, no solo como madre preocupada por su hijo.

### Duplicados, traducciones y derechos

Las nueve propuestas se compararon mediante normalización literal frente a las 405 propuestas anteriores y entre sí. No se detectaron duplicados literales. La revisión semántica transversal queda pendiente.

*Confesiones* es una obra antigua, pero las traducciones españolas modernas, ediciones críticas y transcripciones digitales pueden tener derechos propios. La traducción consultada en sitios digitales no se debe asumir automáticamente de dominio público ni reutilizar sin identificar traductor, edición y licencia. Se requiere seleccionar una traducción española de dominio público comprobable o gestionar permiso para los fragmentos. Los documentos pontificios se citan brevemente con atribución y enlace oficial.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, pendientes de aprobación editorial y de resolución de derechos de traducción.


## Santa Bernardita Soubirous — 9 jornadas preparadas (30-12-2026)

### Criterio específico frente a la novena de Nuestra Señora de Lourdes

Se cotejó la novena de Santa Bernardita con `data/virgen-de-lourdes.json`. La novena mariana ya trabaja oración, conversión, penitencia, confianza, enfermedad, Inmaculada Concepción, esperanza, servicio y perseverancia desde el mensaje de Lourdes. Para Bernardita se evitaron repetir sus textos marianos y se desplazó el foco a su camino personal: primera comunión, discernimiento vocacional, decisión de entrar en Nevers, correspondencia con el obispo, profesión religiosa, vida interior y amor en las tareas cotidianas.

Se conservan los temas e intenciones originales de la novena de Bernardita. La coincidencia temática en oración, servicio y fidelidad es inevitable por su vida espiritual, pero las fuentes y el enfoque son biográficos y no vuelven a narrar el mensaje de la advocación.

### Propuestas de lectura — nueve jornadas

| Día | Cita breve | Autoría / fuente | Localización |
|---:|---|---|---|
| 1 | «Jesús me da su corazón» | Santa Bernardita | *Cuaderno de notas íntimas*, reflexión sobre su primera comunión (03-06-1858), reproducida en el itinerario pastoral del Santuario de Lourdes |
| 2 | «Sé que debo ser religiosa, pero no sé dónde; la Santísima Virgen no me lo ha dicho: espero» | Bernardita, según relato pastoral del Santuario | *Bernadette, un chemin de vie*, apartado «Le discernement de Bernadette»; no localizado como manuscrito |
| 3 | «Me gusta cuidar a los pobres y a los enfermos; me quedaré con las Hermanas de Nevers» | Bernardita, según Congregación de Nevers | Página institucional «Sus palabras», apartado de su elección de vida |
| 4 | «quiero procurar hacerme cada vez más digna» | Santa Bernardita | Carta a monseñor Laurence, obispo de Tarbes, Lourdes, 26-06-1866; párrafo de agradecimiento |
| 5 | «donde disfruto de la alegría más dulce y más pura» | Santa Bernardita | Carta a monseñor Laurence, Nevers, 21-08-1866; párrafo inicial |
| 6 | «la alegría de mi alma desde el día en que tuve la dicha de hacer mi profesión religiosa» | Santa Bernardita | Carta a monseñor Laurence, 13-02-1868; escrita después de su profesión religiosa |
| 7 | «Dios habla al corazón sin ningún ruido de palabras» | Bernardita, según Congregación de Nevers | Apartado sobre su vida interior; sin fecha ni folio proporcionados |
| 8 | «No viviré un instante de mi vida sin amar» | Bernardita, según Congregación de Nevers | Apartado sobre su vida cotidiana como hermana; localización primaria pendiente |
| 9 | «No olvidaré a nadie» | Bernardita, según Congregación de Nevers | Palabras recogidas de algunos días antes de su muerte; sin fecha ni testigo individualizado |

### Fuentes principales

- Congregación de las Hermanas de la Caridad de Nevers, **Sus palabras**, versión española: https://congregation-soeurs-charite-nevers.fr/es/pages/bernardita/sus-palabras/
- Congregación de las Hermanas de la Caridad de Nevers, **Ses mots**, versión francesa: https://congregation-soeurs-charite-nevers.fr/fr/pages/bernadette/ses-mots/
- Santuario de Nuestra Señora de Lourdes, **Bernadette, un chemin de vie**, itinerario pastoral con transcripciones de cartas y notas íntimas: https://www.lourdes-france.com/wp-content/uploads/2023/03/Parcours-Bernadette-un-chemin-de-vie.pdf
- Santuario de Lourdes, **Bernadette Soubirous**, biografía y testimonio: https://www.lourdes-france.org/en/bernadette-soubirous/
- Archivo/congregación de Nevers, **Prière d'une pauvre mendiante à Jésus**, reproducción fotográfica y referencia de archivo Nevers Museo © Archivio, 6J1/CNI, publicada en el boletín CUI 515, diciembre de 2019: https://www.dehoniani.it/wp-content/uploads/2019/12/CUI515.pdf

### Cautelas de interpretación y autenticidad

- La fuente institucional de Nevers afirma que Bernardita aprendió a leer y escribir a los catorce años y que, entre sus escritos conservados, se cuentan el *carnet de notes intimes* de 1873–1874, apuntes dispersos y correspondencia familiar. No atribuirle diarios extensos ni discursos no localizados.
- El día 1 se cita desde una transcripción del cuaderno íntimo reproducida por el Santuario; verificar el manuscrito y la edición antes de publicación definitiva.
- El día 2 es una frase que el material pastoral atribuye a Bernardita en su proceso de discernimiento; la fuente no la identifica como autógrafa. Mantener esa reserva.
- El día 3 es una frase transmitida por la Congregación de Nevers, sin fecha o localización manuscrita en la página.
- Los días 4, 5 y 6 se basan en cartas fechadas y dirigidas a monseñor Laurence; son los testimonios documentales más localizables de esta selección. Las traducciones españolas son de trabajo desde el francés.
- Los días 7, 8 y 9 se recogen en la página institucional de Nevers, pero esta no da folio ni fecha exacta. Mantener atribución institucional provisional.
- El día 9 no debe denominarse «últimas palabras» ni «frase de agonía»: la fuente dice solamente que fue pronunciada algunos días antes de su muerte.
- No confundir la vida de Bernardita con la advocación de Lourdes. Su santidad se reconoce también por su vida religiosa posterior, el discernimiento, la Eucaristía, la caridad cotidiana y su respuesta personal a la vocación.
- No convertir el sufrimiento de Bernardita en ideal de enfermedad ni exigir a los enfermos soportar dolor sin tratamiento. La enfermedad no es mérito por sí misma y el cuidado sanitario sigue siendo necesario.
- La obediencia religiosa y el respeto expresado en sus cartas no justifican sumisión ante abusos ni eliminan el discernimiento personal.

### Duplicados, derechos y alcance

Las nueve propuestas se compararon mediante normalización literal frente a las 414 propuestas anteriores y entre sí. No se detectaron duplicados literales. También se cotejaron con las lecturas de la novena de Nuestra Señora de Lourdes para evitar repetir frases de la advocación. La revisión semántica global queda pendiente.

Los documentos y transcripciones del Santuario de Lourdes y de la Congregación de Nevers no se deben asumir como recursos de licencia abierta. Las traducciones españolas de las cartas son de trabajo desde el francés; verificar edición y derechos de las transcripciones y solicitar permiso cuando corresponda. El material de 2019 que reproduce el manuscrito de la oración indica referencia de archivo 6J1/CNI, pero su reproducción editorial también requiere verificar derechos. La preparación no equivale a autorización de publicación.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, pendientes de aprobación editorial y resolución de derechos.


## Santa Clara de Asís — 9 jornadas preparadas (30-12-2026)

### Criterio de selección

Se priorizaron escritos propios de Clara: el *Testamento*, la *Regla*, las cartas I, II y III a santa Inés de Praga y la *Bendición*. Se evita atribuirle a Clara palabras de san Francisco que ella incorpora o cita en su Testamento y Regla. La selección se concentra en su voz como autora, fundadora y responsable de comunidad.

### Propuestas de lectura — nueve jornadas

| Día | Cita breve | Fuente | Localización |
|---:|---|---|---|
| 1 | «El Hijo de Dios se ha hecho para nosotras camino» | Santa Clara | *Testamento*, §5; Clara presenta a Cristo como camino y reconoce que Francisco lo mostró con palabra y ejemplo |
| 2 | «¡Oh bienaventurada pobreza, que da riquezas eternas a quienes la aman y abrazan!» | Santa Clara | Primera carta a Inés de Praga, §15 |
| 3 | «retengas lo que tienes, hagas lo que haces, y no lo dejes» | Santa Clara | Segunda carta a Inés, §11; consejo sobre perseverar en su propósito |
| 4 | «fija tu mente en el espejo de la eternidad» | Santa Clara | Tercera carta a Inés, §12; contemplación de Cristo |
| 5 | «adhiérete a su Madre dulcísima» | Santa Clara | Tercera carta a Inés, §18; exhortación mariana cristocéntrica |
| 6 | «la abadesa sea sierva de todas las hermanas» | Santa Clara | *Regla*, capítulo X, §5; autoridad como servicio |
| 7 | «nuestra carne no es de bronce, ni nuestra fortaleza es la de la roca» | Santa Clara, con eco bíblico de Job 6,12 | Tercera carta a Inés, §38; contexto inmediato: advertencia contra una austeridad indiscreta |
| 8 | «mostrad exteriormente por las obras el amor que tenéis interiormente» | Santa Clara | *Testamento*, §59; caridad fraterna expresada en obras |
| 9 | «sed siempre amantes de Dios y de vuestras almas y de todas vuestras hermanas» | Santa Clara | *Bendición*, §14; exhortación a las hermanas presentes y futuras |

### Fuente textual y edición

- Directorio Franciscano, **Escritos completos de Santa Clara de Asís**, traducción de Joaquín M. Beltrán, O.F.M.; incluye Bendición, cuatro cartas a Inés de Praga, carta a Ermentrudis, Regla y Testamento: https://franciscanos.org/esscl/escritossc.html
- Índice de la edición y traductor: https://www.franciscanos.org/esscl/menud2.html
- Capuchin Franciscan Friars Australia, **Writings of Clare of Assisi**, traducción inglesa desde el latín y aparato de fuentes adaptado de Claudio Leonardi, *La letteratura francescana*, vol. I (2004). Su edición indica referencias críticas para las cartas: https://www.capdox.capuchin.org.au/francescanea/writings-of-clare-of-assisi/
- Columbia University, Epistolae, **cartas de Clara a Inés de Praga**, con metadatos de remitente, destinataria y fechas: https://epistolae.ctl.columbia.edu/letter/569.html y https://epistolae.ctl.columbia.edu/letter/572.html
- Benedicto XVI, **Audiencia general: Clara de Asís**, 15-09-2010; resume fuentes históricas, amistad con Francisco, pobreza y escritos de Clara: https://www.vatican.va/content/benedict-xvi/es/audiences/2010/documents/hf_ben-xvi_aud_20100915.html
- San Juan Pablo II, **Carta a las Religiosas Clarisas en el VIII Centenario del nacimiento de Santa Clara**, 11-08-1993: https://www.vatican.va/content/john-paul-ii/es/letters/1993/documents/hf_jp-ii_let_11081993_viii-cent-st-clare.html
- San Juan Pablo II, **Mensaje a las Clarisas por el 750 aniversario de la muerte de Santa Clara**, 09-08-2003: https://www.vatican.va/content/john-paul-ii/es/messages/pont_messages/2003/documents/hf_jp-ii_mes_20030811_santa-chiara.html

### Cautelas de interpretación y atribución

- El día 1 es formulación de Clara en su Testamento; la continuación reconoce que Francisco mostró y enseñó el camino de Cristo. No atribuir la frase a Francisco.
- El día 2 elogia la pobreza evangélica libremente elegida por Inés. No romantizar la pobreza material, la precariedad, el hambre ni la falta de vivienda.
- El día 3 aconseja a Inés sobre su propósito vocacional. No convertir la perseverancia en obligación de permanecer en situaciones abusivas, injustas o dañinas.
- El día 4 utiliza la imagen medieval del espejo para contemplar a Cristo; no es una invitación a evasión del mundo.
- El día 5 muestra cómo Clara integra la devoción mariana en una espiritualidad centrada en Cristo; no atribuir las palabras a María.
- El día 6 define la autoridad de la abadesa como servicio. No usar la obediencia religiosa para justificar abuso ni para evitar rendición de cuentas.
- El día 7 contiene una imagen que remite a Job 6,12; el contexto de la carta es especialmente importante: Clara advierte a Inés contra una abstinencia indiscreta e imposible. No promover ayunos extremos ni daño a la salud.
- El día 8 vincula la caridad interior con obras concretas. La caridad no exige encubrir injusticias ni renunciar a proteger a las personas vulnerables.
- El día 9 procede de la Bendición escrita por Clara para sus hermanas. El amor a Dios, a la propia alma y a las hermanas aparece unido, sin despreciar el cuidado personal.

### Duplicados y derechos

Las nueve propuestas se compararon mediante normalización literal frente a las 421 citas anteriores y entre sí. No se detectaron duplicados literales. La revisión semántica transversal queda pendiente.

Los escritos medievales de Clara son obras históricas, pero la traducción española de Joaquín M. Beltrán, O.F.M. y la transcripción digital del Directorio Franciscano no deben asumirse como dominio público ni licencia abierta. El uso en la PWA requiere verificar titularidad y permisos de reproducción de la traducción; se registran las referencias como material de cotejo, no como autorización de publicación. Las versiones críticas y traducciones modernas consultadas también tienen derechos editoriales. Los documentos pontificios se usan como fuentes de contexto y atribución.

No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, pendientes de aprobación editorial y resolución de derechos.


## San Chárbel Makhlouf — nueve jornadas preparadas (30-12-2026)

Se completaron 9/9 propuestas respetando los temas, intenciones y acciones originales de la novena. La fuente decisiva para el criterio de citas es la carta apostólica de canonización de Pablo VI, *Quamvis Libanus* (09-10-1977): el documento afirma expresamente que Chárbel no dejó escritos ni cartas («nullo scripto relicto aut litteris»). Por tanto, no se le atribuyen frases devocionales difundidas en Internet ni se inventa un corpus personal. Las nueve lecturas propuestas son bíblicas RVR1909, identificadas como tales y vinculadas a cada jornada.

| Día | Tema original | Lectura propuesta | Pertinencia editorial |
|---:|---|---|---|
| 1 | La llamada | Mc 10,28-30 | Seguimiento de Cristo y discernimiento vocacional, sin imponer renuncias. |
| 2 | Silencio | 1 R 19,11-13 | El encuentro de Elías con Dios en el silbo apacible; silencio no equivale a aislamiento. |
| 3 | Eucaristía | Lc 22,19-20 | Institución de la Eucaristía, centro de la vida sacerdotal y eremítica de Chárbel. |
| 4 | Trabajo | 1 Ts 4,11-12 | Trabajo cotidiano, responsabilidad y testimonio. |
| 5 | Pobreza | 2 Co 8,9 | La pobreza de Cristo y la generosidad; no romantizar la pobreza involuntaria. |
| 6 | Sufrimiento | 2 Co 1,3-4 | Dios como fuente de consuelo y llamado a acompañar a quienes sufren. |
| 7 | Obediencia | 1 Pe 2,21-23 | Cristo como modelo; no justificar obediencia ciega ni abusos. |
| 8 | Paz | Jn 14,27 | La paz de Cristo aplicada al Líbano y a los pueblos en conflicto. |
| 9 | Entrega | Jn 12,24 | La entrega de Cristo y la fecundidad de una vida de fe, sin glorificar el daño. |

**Cotejo transversal:** las nueve referencias seleccionadas no aparecen en las 432 jornadas previamente registradas. No se detectaron duplicados literales de referencia dentro del bloque. El análisis semántico global sigue pendiente y no se declara cerrado por una comparación de referencias solamente.

**Fuentes biográficas primarias:** Pablo VI, *Quamvis Libanus*, carta apostólica de canonización (09-10-1977), que documenta la vida monástica y declara que no dejó escritos ni cartas: https://www.vatican.va/content/paul-vi/la/apost_letters/documents/hf_p-vi_apl_19771009_quamvis-libanus.html ; Orden Libanesa Maronita, cronología oficial de San Chárbel: https://olm.org.lb/en/saints/1/%D8%A7%D9%84%D9%82%D8%AF%D9%8A%D8%B3-%D8%B4%D8%B1%D8%A8%D9%84 ; Dicasterio para las Causas de los Santos, ficha oficial y memoria litúrgica del 24 de julio: https://www.causesanti.va/it/santi-e-beati/charbel-makhluf.html .

**Cautelas y hallazgos:** la oración siríaca «O Padre de la Verdad» recordada en el relato de su agonía es una oración litúrgica, no una composición atribuible a Chárbel. No se identifica una advocación mariana específica que requiera cotejo cruzado con una novena propia; la devoción mariana de su contexto familiar y monástico no debe convertirse en una aparición o advocación inexistente. La ficha actual señala que el ataque durante la liturgia ocurrió el 16-12-1898; la cronología oficial de la Orden consultada lo sitúa en la semana anterior a Navidad, sin precisar ese día. Mantener la fecha exacta como pendiente de verificación, sin modificar el JSON.

**Derechos:** las citas se proponen desde la Reina-Valera 1909, texto histórico. Verificar la literalidad final y las condiciones aplicables a la transcripción antes de publicar. Las URLs de consulta no equivalen a licencia de reproducción. No se modificaron JSON, servicios ni contenido visible de `main`. Las nueve filas quedan en `PROPUESTA_PREPARADA`, pendientes de aprobación editorial y verificación final.


## Santa Marta de Betania — nueve jornadas cotejadas (30-12-2026)

**Fuente primaria y criterio de citas.** Marta de Betania es una figura bíblica; no se dispone de un corpus independiente de escritos personales. Por ello, se priorizan sus palabras tal como aparecen en los Evangelios, distinguiéndolas de las palabras de Jesús y de los demás autores bíblicos. En particular, Jn 11,27 conserva su profesión de fe: «Sí, Señor; yo he creído que tú eres el Cristo, el Hijo de Dios, que has venido al mundo» (RVR1909). No se presenta como una obra escrita por Marta, sino como su intervención en el relato evangélico. Se evita repetir la frase Jn 11,21 que ya figura en el campo `quote` del JSON.

| Día | Tema original | Lectura propuesta | Pertinencia |
|---:|---|---|---|
| 1 | Hospitalidad | Rom 12,9-13 | Incluye la práctica explícita de la hospitalidad. |
| 2 | Servicio | 1 Pe 4,8-11 | Los dones recibidos se ponen al servicio de los demás. |
| 3 | Escucha | Lc 10,38-42 | Relato propio de Marta y María; equilibrar servicio y escucha. |
| 4 | Fe | Jn 11,17-27 | Profesión de fe pronunciada por Marta ante Jesús. |
| 5 | Familia | Col 3,12-17 | Misericordia, paciencia, perdón y caridad en los vínculos. |
| 6 | Confianza | Flp 4,6-7 | Presentar las preocupaciones a Dios sin negar la necesidad de ayuda. |
| 7 | Servicio y oración | Jn 12,1-8 | Marta sirve en Betania; María unge a Jesús. No confundir a las hermanas. |
| 8 | Esperanza | Jn 11,28-44 | Lázaro, el duelo y la resurrección; Jesús también llora. |
| 9 | Amistad con Jesús | Jn 15,9-17 | Permanecer en el amor de Cristo y vivir la amistad como caridad. |

**Cotejo transversal:** las nueve referencias no aparecen en las 441 jornadas preparadas anteriormente. No se detectaron coincidencias literales de referencia dentro de esta novena. El cotejo semántico global sigue pendiente.

**Contexto litúrgico y mariano:** el decreto de la Congregación para el Culto Divino del 26-01-2021 establece la memoria conjunta de los santos Marta, María y Lázaro el 29 de julio y destaca hospitalidad, escucha, fe en la resurrección y amistad de Betania. No se identificó una advocación mariana particular asociada a Marta que justifique cruces de citas con una novena mariana; no forzar una asociación devocional. Evitar confundir a María de Betania con María Magdalena o con la mujer pecadora de Lc 7.

**Fuentes primarias y oficiales:** Biblia en español de la Santa Sede, Lc 10: https://www.vatican.va/content/bibbia/es/nuovo-testamento/vangeli/luca/capitolo-10.index.html ; Biblia en español de la Santa Sede, Jn 11: https://www.vatican.va/content/bibbia/es/nuovo-testamento/vangeli/giovanni/capitolo-11.index.html ; decreto litúrgico del 26-01-2021: https://www.vatican.va/content/dam/wss/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20210126_decreto-santi_sp.html ; Vatican News, «s. Marta, discípula del Señor»: https://www.vaticannews.va/es/santos/07/29/s--marta--discipula-del-senor.html . Para cotejo de literalidad de Jn 11,27 en RVR1909: https://es.wikisource.org/wiki/Biblia_Reina-Valera_1909/Juan/11 y https://biblias.com.co/biblia-online/r09/juan/11/27/ .

**Derechos:** se identifican las citas como RVR1909 y se verifica su literalidad en transcripciones históricas; confirmar condiciones de reproducción antes de publicar. Las páginas de consulta no equivalen a licencia de uso. No se modificó el JSON ni servicios ni contenido visible de `main`. Las nueve filas permanecen en `PROPUESTA_PREPARADA`, pendientes de aprobación editorial.

## Política obligatoria de citas bíblicas — 30-12-2026

- Traducción principal: **Biblia Latinoamericana** (edición concreta identificada en cada registro).
- Traducción alternativa autorizada: **Biblia. Libro del Pueblo de Dios** (Levoratti–Trusso; edición concreta identificada).
- Quedan excluidas las traducciones de tradición no católica, incluida Reina-Valera, como fuente de citas bíblicas.
- No basta con cambiar la etiqueta de versión: cada fragmento debe cotejarse literalmente contra la traducción católica indicada, con referencia, edición y enlace verificables.
- Toda cita con traducción desconocida, pendiente de cotejo o derechos sin aclarar queda sin aprobación y no se publica.
- Tras cada sustitución se ejecuta nuevamente el control de duplicados textuales y semánticos entre todas las novenas.

## Inventario de incompatibilidades detectadas — 30-12-2026

El barrido del CSV detectó **310 registros** cuya edición, localización o URL identifica Reina-Valera, distribuidos en **43 novenas**. Todos fueron marcados CORRECCION_BIBLICA_PENDIENTE y con decisión de no aprobación, para impedir que se interpreten como citas listas para publicar. Esta marca es una cuarentena editorial, **no una corrección textual**.

Además, hay citas bíblicas con traducción/edición sin identificar o pendiente de cotejo; deben pasar por la misma verificación antes de aprobarse. No se avanzará a nuevas novenas hasta completar el cotejo y la sustitución del corpus bíblico afectado.


## Bloque solicitado — 65. San Jerónimo, 66. San John Henry Newman y 67. San Juan María Vianney (31-12-2026)

Se prepararon las 27 filas de propuesta en el CSV v2, respetando el orden del catálogo maestro indicado por el responsable editorial. La numeración 65–67 se conserva como orden de trabajo del catálogo maestro; no se recalcula a partir de la posición de estos registros en `data/novenas.json`.

### 65. San Jerónimo — 9/9 propuestas

Criterio: se reconoce como fuente central su trabajo de traducción, exégesis y divulgación de la Escritura. La carta apostólica *Scripturae Sacrae affectus* de Francisco (30-09-2020) es fuente eclesial principal para contextualizar su legado. No se inventan frases ni se atribuyen al santo formulaciones devocionales sin localización verificable. Se propusieron nueve lecturas bíblicas distintas: Sal 119,9-16; Sal 119,33-40; Sal 119,97-105; 2 Tim 3,14-17; Esd 7,10; Sal 19,8-11; Lc 24,25-27; St 1,19-25; Jn 17,17-19.

La secuencia acompaña búsqueda de la verdad, conversión, amor a la Escritura, estudio, humildad, oración, servicio, perseverancia y transmisión de la fe. Se diferenciaron preguntas, intenciones, compromisos y oraciones diarias; no se reemplazaron los temas ni se alteraron las biografías existentes.

### 66. San John Henry Newman — 9/9 propuestas

Criterio: Newman dejó un corpus intelectual auténtico y amplio. Para no atribuirle frases de circulación popular ni copiar traducciones modernas sin permiso, se registran como fuentes de contexto sus escritos y los documentos oficiales sobre su reconocimiento como Doctor de la Iglesia. Las lecturas bíblicas propuestas son: Rom 12,1-2; Rom 2,14-16; Hch 17,10-12; Jn 8,31-32; 1 Cor 2,10-16; Flp 1,9-11; Ef 4,1-6; Rom 8,24-25; Flp 1,3-6.

La secuencia desarrolla búsqueda de la verdad, conciencia, conversión intelectual, libertad, relación entre fe y razón, comunión, vocación, esperanza y fidelidad. Se evitó presentar el discernimiento de conciencia como subjetivismo: exige formación, verdad y responsabilidad. Las preguntas, intenciones y compromisos se individualizaron por jornada.

### 67. San Juan María Vianney — 9/9 propuestas

Criterio: se priorizaron como fuentes eclesiales la audiencia de Benedicto XVI del 5-08-2009 y los textos pontificios sobre el ministerio sacerdotal. Se evita reproducir como cita literal cualquier frase popular atribuida al Cura de Ars sin una localización comprobable en una fuente primaria. Las lecturas bíblicas propuestas son: Lc 5,1-11; 2 Cor 12,7-10; Lc 11,1-4; Lc 15,1-7; 2 Cor 1,3-7; Mc 10,42-45; Jn 10,11-16; Gál 6,7-10; Jn 21,15-17.

La secuencia recorre vocación, perseverancia, oración, misericordia, acompañamiento del sufrimiento, servicio, anuncio, fidelidad y oración por los sacerdotes. Se añadió cautela pastoral: la misericordia no obliga a tolerar abusos; el servicio no justifica autoexplotación; la fidelidad incluye límites prudentes y descanso.

### Cotejo transversal del bloque

- Se asignaron 27 referencias bíblicas distintas; no hay duplicados de referencia dentro de las tres novenas.
- La búsqueda literal de las 27 referencias en el CSV previo no encontró coincidencias exactas.
- Esto no certifica ausencia de similitud semántica ni de fragmentos coincidentes en otras traducciones. El cotejo de texto completo queda condicionado a fijar una edición católica concreta.
- Para las citas bíblicas se mantiene la política vigente: Biblia Latinoamericana o Libro del Pueblo de Dios; quedan excluidas Reina-Valera y otras traducciones no católicas.
- En esta etapa no se copió texto bíblico literal. El CSV identifica cada lectura y marca expresamente que la transcripción queda pendiente de cotejo con la edición elegida. No se debe presentar el campo de referencia como una cita textual ya verificada.
- Los escritos de Newman y Jerónimo, así como las traducciones modernas de cualquier autor, requieren identificación de edición, traductor y licencia antes de reproducir fragmentos.
- Las fuentes oficiales de contexto no equivalen por sí mismas a autorización de reproducción.

### Fuentes principales

- Francisco, carta apostólica *Scripturae Sacrae affectus* (30-09-2020): https://www.vatican.va/content/francesco/es/apost_letters/documents/papa-francesco-lettera-ap_20200930_scripturae-sacrae-affectus.html
- Benedicto XVI, audiencia general sobre san Jerónimo (7-11-2007): https://www.vatican.va/content/benedict-xvi/es/audiences/2007/documents/hf_ben-xvi_aud_20071107.html
- Santa Sede, comentario del decreto de inscripción de Newman en el Calendario Romano General: https://www.vatican.va/content/romancuria/en/dicasteri/dicastero-culto-divino-e-disciplina-sacramenti/documenti/20260203-commento-decreto-iscrizione-newman.html
- Sala de Prensa de la Santa Sede, concesión del título de Doctor de la Iglesia a Newman (31-07-2025): https://press.vatican.va/content/salastampa/es/bollettino/pubblico/2025/07/31/310725c.html
- Benedicto XVI, audiencia general sobre san Juan María Vianney (5-08-2009): https://www.vatican.va/content/benedict-xvi/es/audiences/2009/documents/hf_ben-xvi_aud_20090805.html
- Benedicto XVI, oración para el Año Sacerdotal que incluye una oración atribuida al Cura de Ars: https://www.vatican.va/content/benedict-xvi/es/prayers/documents/hf_ben-xvi_20090619_prayer-anno-sac.html
- Biblia, Libro del Pueblo de Dios, edición consultable en el archivo de la Santa Sede: https://press.vatican.va/archive/ESL0506/_PJG.HTM

### Estado y alcance

Las 27 propuestas quedan en `PROPUESTA_PREPARADA`, no aprobadas para publicación. Se completó la preparación editorial de las preguntas, intenciones, compromisos y referencias. No se modificaron los JSON, servicios, catálogo de la aplicación ni `main`. Antes de implementar: cotejar la transcripción literal de cada pasaje en una edición católica definida, resolver derechos, revisar la similitud semántica y verificar cómo el servicio dinámico presenta cada lectura.
