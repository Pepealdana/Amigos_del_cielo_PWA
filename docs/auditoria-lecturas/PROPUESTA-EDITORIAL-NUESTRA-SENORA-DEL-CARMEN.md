# Propuesta editorial integral — Nuestra Señora del Carmen (novena 79)

**Estado:** aprobada globalmente por el usuario el 2027-01-01.  
**JSON de aplicación:** sin modificar.  
**Matriz:** nueve filas como `aprobada_por_usuario`; 9/9 jornadas se suman al avance editorial aprobado.  
**Integración PWA:** `no_integrada` en las nueve jornadas.  
**Derechos:** `cita_por_evaluar` en las nueve jornadas; revisión jurídica transversal pendiente.

## 1. Diagnóstico integral

El hilo conductor propuesto es: **buscar a Dios en la oración → escuchar su Palabra → responder libremente → dejarse conducir a Cristo → caminar con prudencia → vivir el escapulario como compromiso → acompañar el sufrimiento → construir comunión → perseverar en Cristo**.

Se cotejaron las nueve jornadas del JSON vigente y sus nueve filas de matriz. Se detectó que el JSON contiene dos estructuras distintas que no deben confundirse: el arreglo raíz `intentions[]`, que alimenta la sección general «Intenciones» de la novena, y `days[].intention`, que se muestra como intención propia de cada jornada en la lectura diaria. Las intenciones generales no son una lista diaria asignada por posición. La matriz se corrigió para que `intencion_dia` registre el valor de `days[n].intention`; el texto del arreglo raíz se conserva en `observaciones` como dato independiente. Esta corrección es documental: no modifica ningún JSON.

Las intenciones diarias vigentes ya mantienen una relación general con sus respectivos temas. Las propuestas que siguen son ajustes editoriales de precisión y coherencia, no una reubicación de la lista general. El análisis de cada día se desarrolla a continuación:

- **Día 1:** 1 Reyes 18,36-39 se relaciona con Elías en el Monte Carmelo, pero el aprendizaje actual deriva hacia el silencio contemplativo sin explicar el vínculo. Se centra la lectura editorial en oración y contemplación. La lectura bíblica 1 Reyes 18,36-39 se conserva: el episodio transcurre en el monte Carmelo y presenta la oración de Elías. Se cotejó en *El libro del Pueblo de Dios* (traducción argentina, 1990). No se sustituye por 1 Reyes 19, que corresponde al Horeb.
- **Día 2:** Lucas 2,19 es pertinente a María como mujer que escucha y medita; se refuerza el vínculo entre escucha, memoria y discernimiento.
- **Día 3:** Lucas 1,38 es pertinente. Se conserva la respuesta de María, destacando libertad, discernimiento y disponibilidad.
- **Día 4:** se conserva Juan 2,1-11 como lectura bíblica vigente del JSON. Para la lectura editorial se sustituye la paráfrasis de Juan 2,5 por el Ángelus de san Juan Pablo II del 11-10-1987, n. 2, que presenta a María mostrando la senda que conduce a Cristo y evita repetir el pasaje ya trabajado en otra novena.
- **Día 5:** la intención diaria por conductores, transportadores, viajeros, marineros y pescadores corresponde a esta jornada. Se usa una fuente de la Conferencia Episcopal de Colombia que documenta celebraciones en carreteras, mares y ríos. No se promete inmunidad ante accidentes: la oración debe ir unida a prudencia y responsabilidad.
- **Día 6:** el contenido sobre el escapulario se mantiene aquí y se explica como signo de pertenencia, oración y compromiso cristiano, nunca como amuleto ni garantía automática.
- **Día 7:** la intención diaria por enfermos y personas que sufren corresponde a esta jornada; el aprendizaje se centra en presencia, escucha y compasión.
- **Día 8:** se desarrolla la oración comunitaria, la comunión y el servicio.
- **Día 9:** el cierre se centra en Cristo desde la Regla del Carmen, sin repetir el día 1 ni reutilizar Hebreos 12,1-3, ya presente en otra novena.

## 2. Cotejo de intenciones diarias: JSON vigente frente a propuesta

La columna «Intención diaria vigente» transcribe `days[].intention`, que es el campo presentado en cada jornada. El arreglo raíz `intentions[]` se presenta por separado en la sección general «Intenciones» y no se asigna a los días por índice. La matriz conserva ambos datos sin confundirlos.

| Día | Intención diaria vigente (`days[].intention`) | Intención diaria propuesta |
|---:|---|---|
| 1 | Por quienes necesitan recuperar una vida de oración y por quienes buscan a Dios. | Por quienes viven en medio de muchas preocupaciones y necesitan recuperar un espacio de silencio para encontrarse con Dios. |
| 2 | Por quienes necesitan discernir decisiones y aprender a escuchar antes de actuar. | Por quienes atraviesan cambios o noticias difíciles, para que puedan discernirlos a la luz de la Palabra y con serenidad. |
| 3 | Por quienes buscan discernir su vocación, trabajo, familia o servicio. | Por quienes temen responder a una llamada de servicio o asumir una responsabilidad que exige generosidad. |
| 4 | Por quienes desean renovar su vida cristiana y por nuestras familias. | Por quienes han perdido el rumbo de su vida o se han alejado de Cristo, para que encuentren acompañamiento y un camino de regreso a la fe. |
| 5 | Por conductores, transportadores, viajeros, marineros, pescadores y todos quienes trabajan en caminos y ríos. | Por conductores, transportadores, viajeros, marineros, pescadores y quienes atraviesan peligros o incertidumbre, para que cuiden responsablemente la vida. |
| 6 | Por todos los devotos del Carmen, para que vivan su fe con coherencia y caridad. | Por todos los devotos del Carmen, especialmente quienes reciben o llevan el escapulario, para que vivan su fe con coherencia, oración y caridad. |
| 7 | Por enfermos, personas en duelo y quienes atraviesan sufrimientos prolongados. | Por quienes cuidan a un familiar enfermo durante largo tiempo y por quienes viven un duelo que no han podido compartir. |
| 8 | Por nuestras parroquias, comunidades, familias y grupos de servicio. | Por las comunidades donde la devoción a Nuestra Señora del Carmen reúne a distintas generaciones, para que sus celebraciones se traduzcan en acogida y participación de todos. |
| 9 | Por todas nuestras intenciones y para que María nos ayude a permanecer cerca de Cristo. | Por quienes han vivido esta novena con una intención particular, para que encuentren en Cristo la fuerza de perseverar en el bien. |

La propuesta mantiene la distinción entre las intenciones generales de `intentions[]` y las intenciones diarias de `days[].intention`. No se propone reordenar ni sustituir el arreglo raíz como si fuera una lista de intenciones diarias. Los cambios de la tabla son propuestas editoriales para los nueve días; no se han integrado en el JSON.

## 3. Criterio histórico, carmelitano y doctrinal

El Monte Carmelo está vinculado a la tradición bíblica de Elías y a los orígenes de la familia carmelitana. Benedicto XVI, en el Ángelus del 16-07-2006, presenta a María del Monte Carmelo como modelo de oración, contemplación y entrega a Dios. La Regla del Carmen, atribuida a san Alberto de Jerusalén, es el texto fundacional de la forma de vida carmelitana; la Provincia Carmelita de San Juan de la Cruz indica que la versión vigente corresponde al texto aprobado por Inocencio IV en 1247, con modificaciones respecto de la carta original.

El escapulario es signo exterior de relación filial con María, oración y compromiso cristiano. El *Directorio sobre la piedad popular y la liturgia* (2002), n. 205, recuerda la primacía de la vida espiritual y la necesidad de la oración. San Juan Pablo II, en su mensaje a la Orden del Carmen de 2001, vincula su uso con una orientación permanente de la conducta cristiana. No debe presentarse como amuleto, mecanismo automático de salvación o garantía de ausencia de accidentes.

La devoción a María debe conducir a Jesucristo. En Caná, María orienta a los servidores hacia Jesús; en la cruz recibe una misión materna respecto de los discípulos; en la primera comunidad aparece vinculada a la oración y a la comunión. No existe un corpus de escritos personales de María que pueda utilizarse como fuente de citas; se priorizan Escritura, documentos pontificios y fuentes oficiales carmelitanas o episcopales, identificando al autor real.

## 4. Arquitectura comparativa de fuentes

| Día | Fuente y localizador | Función |
|---:|---|---|
| 1 | 1 Reyes 18,36-39 (lectura bíblica del JSON, LPD 1990) y Benedicto XVI, Ángelus 16-07-2006 (cita editorial) | Elías en el monte Carmelo; oración, contemplación y búsqueda de Dios. |
| 2 | Lucas 2,19, *El libro del Pueblo de Dios* (1990) | María escucha, conserva y medita. |
| 3 | Lucas 1,38, *El libro del Pueblo de Dios* (1990) | Respuesta libre y disponibilidad. |
| 4 | Juan 2,1-11 (lectura vigente del JSON) y san Juan Pablo II, Ángelus 11-10-1987, n. 2 | María muestra la senda que conduce a Cristo y orienta hacia la voluntad del Hijo. |
| 5 | Conferencia Episcopal de Colombia, artículo del 22-07-2026 | Devoción colombiana en carreteras, mares y ríos. |
| 6 | San Juan Pablo II, Mensaje a la Orden del Carmen (2001), n. 5 | Escapulario como compromiso cristiano. |
| 7 | San Juan Pablo II, Audiencia general (23-04-1997), n. 3 | Maternidad espiritual y acompañamiento. |
| 8 | San Juan Pablo II, Audiencia general (29-01-1992), n. 5 | Oración compartida y comunión eclesial. |
| 9 | San Alberto de Jerusalén, Regla del Carmen, cap. 2 | Cristo como centro de la vida carmelitana. |

Las cuatro referencias bíblicas (1 Reyes 18,36-39, Lucas 2,19, Lucas 1,38 y Juan 2,5) se cotejaron en **El libro del Pueblo de Dios (traducción argentina, 1990)**, consultado en Vatican.va. Se utilizan paráfrasis editoriales originales, no citas literales. Se descartan como citas principales Salmo 121,1-8, Gálatas 3,27 y Hebreos 12,1-3 por antecedentes de repetición o solapamiento ya identificados.

**Nota de trazabilidad del registro de fuentes:** `fuentes.json` contiene una ficha reutilizable para Lucas 2, pero su localizador enumera Lucas 2,16 y 2,41, no Lucas 2,19. El versículo 2,19 sí está presente y fue cotejado en el capítulo oficial de *El libro del Pueblo de Dios*; queda pendiente sincronizar el localizador de esa ficha. La ficha existente de Juan 2,5 también está disponible. Además, la ficha `carmen79-jp2-angelus-1987` registra por ahora el n. 2, mientras que la reflexión del día 4 también parafrasea el n. 3; el localizador de esa ficha deberá ampliarse a nn. 2–3. No se modifica `fuentes.json` ni ningún JSON de la aplicación en esta fase.

**Nota de fecha documental:** la página oficial del Mensaje a la Orden del Carmen está catalogada como 26-03-2001, mientras que el texto termina con la firma «Vaticano, 25 de marzo de 2001». Se conservan ambas referencias para evitar ocultar la discrepancia.

## 5. Propuesta de las nueve jornadas

### Día 1. El Carmelo: buscar a Dios

**Título:** Subir al monte de la oración

**Lectura y reflexión del día**

> «modelo de oración, de contemplación y de entrega a Dios»

*Procedencia:* Benedicto XVI, Ángelus del 16 de julio de 2006.  
*Localizador:* Ángelus 16-07-2006, párrafo sobre la espiritualidad carmelitana y María  
*Fuente:* https://www.vatican.va/content/benedict-xvi/es/angelus/2006/documents/hf_ben-xvi_ang_20060716.html  
*Relevancia:* Benedicto XVI vincula la devoción carmelitana con oración, contemplación y entrega a Dios.

**Reflexión original**

La experiencia del Carmelo recuerda que buscar a Dios requiere abrirle un espacio real en la vida. El silencio no es evasión de las responsabilidades: ayuda a escuchar, discernir y regresar a las tareas cotidianas con un corazón más disponible. La oración se reconoce por los frutos que produce en nuestras decisiones y relaciones.

**Para meditar**

¿Qué momento de silencio puedo proteger hoy para presentar a Dios aquello que más me inquieta?

**Intención del día**

Por quienes viven en medio de muchas preocupaciones y necesitan recuperar un espacio de silencio para encontrarse con Dios.

**Compromiso del día**

Aparta hoy diez minutos para orar sin distracciones y presenta a Dios una preocupación concreta.

**Estado documental y jurídico:** verificación documental registrada; derechos `cita_por_evaluar`. Documento pontificio contemporáneo; consulta pública no concede permiso de reproducción.


### Día 2. María escucha la Palabra

**Título:** Guardar la palabra en el corazón

**Lectura y reflexión del día**

> Paráfrasis editorial original: María guarda y medita en su corazón los acontecimientos que vive.

*Procedencia:* El libro del Pueblo de Dios, Lucas 2,19; traducción argentina (1990).  
*Localizador:* Lucas 2,19  
*Fuente:* https://press.vatican.va/archive/ESL0506/_PVK.HTM  
*Relevancia:* Lucas 2,19 describe expresamente la actitud de María ante los acontecimientos del nacimiento de Jesús.

**Reflexión original**

María no pasa de largo ante lo que sucede: conserva y medita. Escuchar la Palabra supone leer sin prisa, reconocer qué ilumina nuestra realidad y permitir que oriente nuestras decisiones. La escucha cristiana no es acumular información, sino dejarse transformar por aquello que se ha recibido.

**Para meditar**

¿Qué acontecimiento de mi vida necesito conservar y volver a mirar con calma delante de Dios?

**Intención del día**

Por quienes atraviesan cambios o noticias difíciles, para que puedan discernirlos a la luz de la Palabra y con serenidad.

**Compromiso del día**

Lee un pasaje breve del Evangelio, elige una frase y vuelve a ella antes de tomar una decisión importante.

**Estado documental y jurídico:** verificación documental registrada; derechos `cita_por_evaluar`. Paráfrasis original, no cita literal; titularidad y condiciones de uso de la edición para revisión transversal.


### Día 3. María dice sí

**Título:** Confiar y responder

**Lectura y reflexión del día**

> Paráfrasis editorial original: María acoge libremente la palabra recibida y se dispone a cumplir la misión que Dios le confía.

*Procedencia:* El libro del Pueblo de Dios, Lucas 1,38; traducción argentina (1990).  
*Localizador:* Lucas 1,38  
*Fuente:* https://press.vatican.va/archive/ESL0506/_PVJ.HTM  
*Relevancia:* La respuesta de María en la Anunciación constituye el fundamento bíblico directo del tema.

**Reflexión original**

El sí de María no es pasividad ni renuncia a la libertad: es una respuesta consciente a la iniciativa de Dios, abierta a una misión que se concreta en servicio. Discernir también exige preguntar, escuchar, buscar consejo prudente y asumir las consecuencias de una decisión.

**Para meditar**

¿Qué responsabilidad buena he reconocido como parte de mi vocación y qué primer paso puedo asumir hoy?

**Intención del día**

Por quienes temen responder a una llamada de servicio o asumir una responsabilidad que exige generosidad.

**Compromiso del día**

Después de orar y buscar consejo prudente, da un paso concreto hacia una decisión pendiente.

**Estado documental y jurídico:** verificación documental registrada; derechos `cita_por_evaluar`. Paráfrasis original, no cita literal; derechos de la traducción para revisión transversal.


### Día 4. María conduce a Cristo

**Título:** Hacer lo que Él nos diga

**Lectura y reflexión del día**

> «La Madre del Señor camina delante de nosotros para mostrarnos la senda que conduce a Cristo y hacérnosla accesible con su constante intercesión»

*Procedencia:* San Juan Pablo II, Ángelus, 11 de octubre de 1987, n. 2.  
*Localizador:* nn. 2–3; n. 2, María muestra la senda que conduce a Cristo; n. 3, justicia, amor y paz  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/angelus/1987/documents/hf_jp-ii_ang_19871011.html  
*Relevancia:* El Papa presenta a María como quien muestra la senda hacia Cristo y orienta a los fieles a cumplir la voluntad del Hijo; corresponde directamente al tema y evita repetir la paráfrasis de Juan 2,5 ya utilizada en otra novena.

**Reflexión original**

María camina delante de la Iglesia y muestra la senda hacia Cristo. Su intercesión no nos dispensa de responder: nos ayuda a reconocer qué exigencias del Evangelio debemos asumir para que la fe se traduzca en justicia, amor y paz. Seguir su ejemplo significa orientar nuestras decisiones hacia el bien concreto de quienes nos rodean.

**Para meditar**

¿Qué exigencia concreta del Evangelio necesito asumir para que mi manera de vivir señale a Cristo?

**Intención del día**

Por quienes han perdido el rumbo de su vida o se han alejado de Cristo, para que encuentren acompañamiento y un camino de regreso a la fe.

**Compromiso del día**

Comparte con alguien una palabra del Evangelio y acompáñala con un gesto concreto de servicio.

**Estado documental y jurídico:** verificación documental registrada; derechos `cita_por_evaluar`. Documento pontificio contemporáneo; consulta pública no concede permiso de reproducción.


### Día 5. María acompaña los caminos

**Título:** Caminar con prudencia y esperanza

**Lectura y reflexión del día**

> Paráfrasis editorial original: La solemnidad del Carmen en Colombia reúne celebraciones marítimas, fluviales y viales, con eucaristías, procesiones y bendiciones de vehículos.

*Procedencia:* Conferencia Episcopal de Colombia, artículo sobre las celebraciones nacionales de Nuestra Señora del Carmen, 22-07-2026.  
*Localizador:* Publicación 22-07-2026, párrafos iniciales sobre celebraciones en costas, ríos y carreteras  
*Fuente:* https://www.cec.org.co/sistema-informativo/actualidad/entre-el-mar-los-rios-y-las-carreteras-asi-celebraron-los  
*Relevancia:* La CEC documenta la expresión colombiana de la devoción en mares, ríos y carreteras; se usa paráfrasis factual, no promesa sobrenatural.

**Reflexión original**

La tradición de encomendar a María a quienes trabajan en carreteras, mares y ríos puede expresar esperanza y pertenencia. Pero la oración no reemplaza la responsabilidad: conducir con prudencia, respetar las normas, revisar las condiciones de seguridad y cuidar a los demás también son compromisos cristianos.

**Para meditar**

¿Qué conducta concreta puedo corregir para cuidar mi vida y la de quienes comparten el camino conmigo?

**Intención del día**

Por conductores, transportadores, viajeros, marineros, pescadores y quienes atraviesan peligros o incertidumbre, para que cuiden responsablemente la vida.

**Compromiso del día**

Antes de desplazarte, revisa las condiciones de seguridad y evita toda conducta que ponga vidas en riesgo; encomienda el viaje a Dios.

**Estado documental y jurídico:** verificación documental registrada; derechos `cita_por_evaluar`. Paráfrasis de información institucional; no se presume licencia de reutilización.


### Día 6. El escapulario como compromiso

**Título:** Vestir la fe con la vida

**Lectura y reflexión del día**

> «debe constituir un “hábito”, es decir, una orientación permanente de la conducta cristiana»

*Procedencia:* San Juan Pablo II, Mensaje a la Orden del Carmen, n. 5 (página oficial catalogada el 26-03-2001; firma del documento: 25-03-2001).  
*Localizador:* n. 5, explicación del escapulario como síntesis de espiritualidad mariana  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/messages/pont_messages/2001/documents/hf_jp-ii_mes_20010326_ordine-carmelo.html  
*Relevancia:* El mensaje pontificio vincula el escapulario con una orientación estable de la conducta cristiana y evita interpretaciones mágicas.

**Reflexión original**

El escapulario es un signo de devoción y pertenencia, no un amuleto ni una garantía automática de salvación o ausencia de peligros. Su sentido se expresa en una vida coherente: oración, participación sacramental, seguimiento de Cristo y obras concretas de misericordia.

**Para meditar**

¿Qué aspecto de mi vida necesita corresponder mejor con la fe que profeso y los signos religiosos que llevo?

**Intención del día**

Por todos los devotos del Carmen, especialmente quienes reciben o llevan el escapulario, para que vivan su fe con coherencia, oración y caridad.

**Compromiso del día**

Realiza una obra de misericordia que traduzca tu devoción en servicio concreto.

**Estado documental y jurídico:** verificación documental registrada; derechos `cita_por_evaluar`. Documento pontificio contemporáneo; consulta pública no concede permiso de reproducción.


### Día 7. María junto al que sufre

**Título:** Acompañar con compasión

**Lectura y reflexión del día**

> «En el Calvario ese amor se manifiesta al entregar una madre, la suya, que así se convierte también en madre nuestra»

*Procedencia:* San Juan Pablo II, Audiencia general, 23-04-1997, n. 3.  
*Localizador:* n. 3, reflexión sobre la maternidad espiritual de María  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/audiences/1997/documents/hf_jp-ii_aud_23041997.html  
*Relevancia:* El texto desarrolla la entrega de María al discípulo y su maternidad espiritual, sin prometer que la fe elimine el dolor.

**Reflexión original**

Al pie de la cruz, María permanece en el dolor y recibe una misión materna que se extiende a los discípulos. Su presencia no elimina el sufrimiento ni promete soluciones inmediatas; enseña a acompañar con fidelidad, ternura y respeto, sin imponer respuestas a quien está herido.

**Para meditar**

¿He preguntado a quien sufre qué necesita, en lugar de suponerlo o imponerle mis propias respuestas?

**Intención del día**

Por quienes cuidan a un familiar enfermo durante largo tiempo y por quienes viven un duelo que no han podido compartir.

**Compromiso del día**

Escucha y acompaña hoy a una persona enferma, sola o en duelo, respetando sus necesidades.

**Estado documental y jurídico:** verificación documental registrada; derechos `cita_por_evaluar`. Documento pontificio contemporáneo; consulta pública no concede permiso de reproducción.


### Día 8. María y la comunidad

**Título:** Servir y construir fraternidad

**Lectura y reflexión del día**

> «expresa y está al servicio de la “comunión” espiritual y, al mismo tiempo, la crea, profundiza y consolida»

*Procedencia:* San Juan Pablo II, Audiencia general, 29-01-1992, n. 5.  
*Localizador:* n. 5, significado comunitario de la oración  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/audiences/1992/documents/hf_jp-ii_aud_19920129.html  
*Relevancia:* El párrafo interpreta el sentido eclesial de la oración comunitaria; no se reutiliza como cita el texto de Hechos 1,14 ya empleado en otra novena.

**Reflexión original**

La comunidad apostólica se reúne en oración, con María presente. La oración compartida no borra las diferencias: ayuda a crear comunión y prepara para la misión. La vida comunitaria necesita escucha, reconciliación, participación y disposición para servir a quienes quedan al margen.

**Para meditar**

¿Quién está quedando al margen de mi comunidad y qué paso concreto puedo dar para integrarlo?

**Intención del día**

Por las comunidades donde la devoción a Nuestra Señora del Carmen reúne a distintas generaciones, para que sus celebraciones se traduzcan en acogida y participación de todos.

**Compromiso del día**

Promueve hoy un gesto concreto de encuentro, reconciliación o ayuda dentro de tu comunidad.

**Estado documental y jurídico:** verificación documental registrada; derechos `cita_por_evaluar`. Documento pontificio contemporáneo; consulta pública no concede permiso de reproducción.


### Día 9. Llegar a Cristo

**Título:** Perseverar en el camino

**Lectura y reflexión del día**

> «vivir en obsequio de Jesucristo y servirle fielmente con corazón puro y buena conciencia»

*Procedencia:* San Alberto de Jerusalén, Regla del Carmen, cap. 2; versión de la Provincia Carmelita de San Juan de la Cruz.  
*Localizador:* capítulo 2  
*Fuente:* https://www.carmelitas.es/historia/regla  
*Relevancia:* La Regla es texto fundacional carmelitano y su capítulo 2 centra el camino en Jesucristo.

**Reflexión original**

La Regla carmelitana coloca a Jesucristo en el centro: vivir en su obsequio significa ordenar la vida para seguirlo con fidelidad. El final de la novena no cierra el camino; convierte la oración en perseverancia, fraternidad y servicio cotidiano. María acompaña a los discípulos para que permanezcan cerca de su Hijo.

**Para meditar**

Al terminar la novena, ¿qué práctica concreta de oración, fraternidad o servicio voy a sostener durante las próximas cuatro semanas?

**Intención del día**

Por quienes han vivido esta novena con una intención particular, para que encuentren en Cristo la fuerza de perseverar en el bien.

**Compromiso del día**

Escribe un compromiso sencillo y medible de oración o servicio y revísalo dentro de una semana.

**Estado documental y jurídico:** verificación documental registrada; derechos `cita_por_evaluar`. La traducción española y las condiciones del sitio deben confirmarse; mantener derechos pendientes.



## 6. Revisión transversal de repeticiones

Se compararon localizadores, citas, reflexiones, preguntas e intenciones de las nueve jornadas con la matriz completa de 1.071 registros. La primera pasada detectó proximidades que exigían ajustes: la paráfrasis de Juan 2,5 del día 4 se aproximaba a la jornada 3 de San Juan Pablo II (novena 44); la intención vigente del día 9 coincide literalmente con Nuestra Señora de Guadalupe (novena 78, día 9); la intención vigente del día 8 compartía estructura con San Cayetano (14, día 4) y Santa Cecilia (55, día 7); además, algunas preguntas de los días 1, 2, 3, 7, 8 y 9 tenían formulaciones cercanas a otras novenas. Se resolvieron sustituyendo la fuente editorial del día 4 y reformulando las preguntas e intenciones propuestas de los días 1–4 y 7–9. Las intenciones originales del JSON se conservan en la matriz como dato vigente; las alternativas se presentan separadamente para aprobación. La revisión semántica humana de conjunto, realizada el 2027-01-01 sobre la versión actualizada de las nueve jornadas, confirma que sus funciones pastorales son diferenciadas y que no queda una duplicación sustancial que obligue a descartar la propuesta. La comparación léxica es orientativa y complementa, pero no sustituye, el juicio editorial.

La jornada 8 utiliza una catequesis sobre la comunión eclesial, pero no vuelve a presentar como cita el texto de Hechos 1,14 ya empleado en otra novena. La jornada 9 evita Hebreos 12,1-3; la jornada 6 evita Gálatas 3,27; la jornada 5 no recicla Salmo 121,1-8.

## 7. Derechos de autor

Los documentos pontificios contemporáneos, la publicación de la CEC, la traducción bíblica de 1990 y la versión española de la Regla carmelitana tienen condiciones de uso que deben revisarse. La atribución y la brevedad no equivalen por sí solas a permiso. Las nueve filas quedan con `estado_derechos=cita_por_evaluar`. La incertidumbre no impide aprobación editorial, pero sí impide integrar o publicar hasta la revisión jurídica transversal.

## 8. Cambios propuestos frente al JSON actual

- Afinar las intenciones de `days[].intention` para reforzar su vínculo con los temas diarios; conservar `intentions[]` como lista general independiente y no tratarla como una secuencia diaria.
- Reescribir los aprendizajes de los días 2, 5, 6, 7 y 8 por desalineación temática.
- Ajustar reflexiones y preguntas para evitar generalidades y solapamientos.
- Mantener el escapulario en el día 6 y los caminos en el día 5.
- Conservar 1 Reyes 18,36-39 como lectura bíblica del día 1: se cotejó en El libro del Pueblo de Dios (1990) y su relación con el monte Carmelo es directa. La cita editorial breve del día es complementaria: Benedicto XVI, Ángelus del 16-07-2006.
- No cambiar JSON, estructura, recursos ni metadatos de aplicación en esta fase.

## 9. Estado y decisión solicitada

Esta propuesta editorial integral fue **aprobada globalmente por el usuario el 2027-01-01**. Las nueve jornadas quedaron registradas en la matriz como `aprobada_por_usuario`; la verificación documental permanece separada de la revisión jurídica. El JSON permanece intacto y las nueve jornadas continúan `no_integrada`. Los derechos siguen `cita_por_evaluar`; la revisión jurídica transversal es obligatoria antes de integrar en la PWA o fusionar el PR #246.


## 10. Correcciones de la revisión semántica complementaria — 2027-01-01

- Día 4: la fuente editorial se cambió a San Juan Pablo II, Ángelus del 11-10-1987, n. 2. Se conserva Juan 2,1-11 como lectura vigente del JSON; la cita editorial ya no repite la paráfrasis de Juan 2,5 detectada en la novena 44.
- Día 8: la cita del n. 5 de la audiencia del 29-01-1992 se ajustó a un fragmento continuo y literal. Se reformularon la intención y la pregunta propuestas para evitar proximidad con San Cayetano 14 d4, Santa Cecilia 55 d7 y Santa Carmen Rendiles 43 d8.
- Día 9: se propuso una intención propia para evitar la coincidencia literal de la intención vigente con Guadalupe 78 d9; la pregunta se reformuló frente a Santa Marta 50 d9 y San Patricio 59 d9.
- Días 1–3 y 7: se diferenciaron preguntas e intenciones propuestas frente a las coincidencias léxicas señaladas en la matriz; la pregunta del día 7 se afinó también frente a Santa Teresita de Lisieux 23 d8. Las intenciones originales de `days[].intention` se mantienen intactas en la matriz y en el JSON.
- Estado: las nueve jornadas siguen en `propuesta_en_revision`; no se ha aprobado ni integrado contenido.


## 11. Aprobación global del usuario — 2027-01-01

El usuario aprobó globalmente las nueve jornadas de Nuestra Señora del Carmen. Se registró `revision_editorial=aprobada_por_usuario` en las nueve filas de la matriz maestra. Esta aprobación es exclusivamente editorial: no autoriza cambios en JSON, integración de contenido, publicación ni fusión del PR #246. Los nueve registros conservan `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. La revisión jurídica transversal y la resolución de la incidencia técnica del renderizador permanecen pendientes.
