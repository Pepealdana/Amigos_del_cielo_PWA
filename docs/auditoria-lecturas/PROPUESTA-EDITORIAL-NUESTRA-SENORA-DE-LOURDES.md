# Propuesta editorial integral — Nuestra Señora de Lourdes (novena 81)

**Fecha de auditoría:** 2027-01-01  
**Estado:** aprobada globalmente por el usuario el 2027-01-01. Aprobación editorial; no constituye autorización jurídica ni de integración.  
**Repositorio:** `Pepealdana/Amigos_del_cielo_PWA`  
**Rama:** `audit/lecturas-diarias-matriz-base`  
**JSON vigente:** `data/virgen-de-lourdes.json`, SHA `fbc79d3479f39a43bb71ed3255f00ed6cb0cbb8f`; sin cambios.  
**Matriz:** nueve filas completas; `revision_editorial=propuesta_en_revision`.  
**Verificación documental:** 9/9 filas `verificada`.  
**Derechos:** 9/9 filas `cita_por_evaluar`; revisión jurídica transversal pendiente.  
**Integración PWA:** 9/9 filas `no_integrada`.

---

## 1. Alcance, método y criterio doctrinal

Se auditó la novena 81, Nuestra Señora de Lourdes, confirmada en el orden de `data/catalog/maria.json`. Se cotejaron los nueve temas, títulos e intenciones diarias contra `days[n].theme`, `days[n].title` y `days[n].intention` del JSON vigente. Los nueve valores coinciden exactamente.

La novena se organiza alrededor de los ejes que ya propone el contenido vigente: oración, conversión, penitencia, confianza, cuidado de los enfermos, Inmaculada Concepción, esperanza, servicio y perseverancia. La propuesta conserva ese recorrido, pero precisa la reflexión, la pregunta, la intención alternativa y el compromiso de cada día.

**Criterio doctrinal:** las apariciones de Lourdes son una revelación privada, no forman parte de la Revelación pública ni añaden algo a la plenitud de Cristo. Se deben presentar como un testimonio sometido al discernimiento de la Iglesia y siempre subordinado al Evangelio. La frase atribuida a María en el testimonio de Bernardita no es el origen del dogma de la Inmaculada Concepción: Pío IX lo proclamó en 1854, cuatro años antes de las apariciones de 1858.

La penitencia se entiende como conversión y retorno a Dios, nunca como búsqueda del dolor, daño corporal o abandono de tratamientos. El agua de Lourdes es agua natural y no debe presentarse como objeto mágico ni como garantía de curación. La oración por los enfermos se une al respeto de su dignidad, al acompañamiento y a la atención sanitaria profesional.

## 2. Cotejo histórico e institucional de Lourdes

- El Santuario sitúa la primera aparición el 11-02-1858 y la última de las dieciocho el 16-07-1858. La cronología de las apariciones se presenta a partir del testimonio de Bernardita; el propio Santuario afirma que todo lo conocido sobre las apariciones y su mensaje llega por ella, la única vidente.
- El 18-01-1862, Mons. Bertrand-Sévère Laurence, obispo de Tarbes, emitió su juicio eclesial sobre las apariciones. El Santuario resume los criterios considerados: fiabilidad de la vidente, frutos espirituales y curaciones corporales.
- La Oficina de Constataciones Médicas fue fundada en 1883 para examinar rigurosamente las curaciones comunicadas. No todas las curaciones alegadas se reconocen como milagros; el proceso médico y eclesial es específico y exigente.
- Bernardita nació el 07-01-1844 y murió el 16-04-1879 en Nevers. Fue canonizada el 08-12-1933.
- El dogma de la Inmaculada Concepción fue proclamado por Pío IX el 08-12-1854. En el relato de la aparición del 25-03-1858, Bernardita dijo haber escuchado «Yo soy la Inmaculada Concepción». La cronología debe respetar ese orden.
- El 11 de febrero es la memoria litúrgica de Nuestra Señora de Lourdes y fue la fecha elegida por san Juan Pablo II para la Jornada Mundial del Enfermo.

**Fuentes institucionales e históricas:**

- Santuario de Lourdes, [Las apariciones](https://www.lourdes-france.org/es/apariciones/).
- Santuario de Lourdes, [Bernardita Soubirous](https://www.lourdes-france.org/es/bernardita-soubirous/).
- Santuario de Lourdes, [Nuestra misión: acoger a los peregrinos](https://www.lourdes-france.org/es/las-peregrinaciones-de-lourdes/acoger-a-los-peregrinos/).
- Santuario de Lourdes, [La Oficina de las Constataciones Médicas](https://www.lourdes-france.org/es/oficina-constataciones-medicas-lourdes/).
- San Juan Pablo II, [XII Jornada Mundial del Enfermo, 2004](https://www.vatican.va/content/john-paul-ii/es/messages/sick/documents/hf_jp-ii_mes_20031203_world-day-of-the-sick-2004.html).

## 3. Lecturas bíblicas vigentes y traducción

Las nueve referencias bíblicas que ya contiene el JSON fueron cotejadas en *El libro del Pueblo de Dios* (traducción argentina, 1990), en el archivo bíblico oficial de la Santa Sede. No se cambió ninguna referencia ni se modificó el JSON.

| Día | Referencia vigente | Localizador |
|---:|---|---|
| 1 | Lucas 11,1-4 | [Lucas 11](https://www.vatican.va/archive/ESL0506/_PVT.HTM) |
| 2 | Marcos 1,14-15 | [Marcos 1](https://www.vatican.va/archive/ESL0506/_PV3.HTM) |
| 3 | Romanos 12,1-2 | [Romanos 12](https://www.vatican.va/archive/ESL0506/_PXV.HTM) |
| 4 | Juan 14,27 | [Juan 14](https://www.vatican.va/archive/ESL0506/_PWK.HTM) |
| 5 | Romanos 12,15 | [Romanos 12](https://www.vatican.va/archive/ESL0506/_PXV.HTM) |
| 6 | Lucas 1,46-49 | [Lucas 1](https://www.vatican.va/archive/ESL0506/_PVJ.HTM) |
| 7 | Romanos 5,3-5 | [Romanos 5](https://www.vatican.va/archive/ESL0506/_PXO.HTM) |
| 8 | 2 Corintios 1,3-4 | [2 Corintios 1](https://www.vatican.va/archive/ESL0506/_PYG.HTM) |
| 9 | Hebreos 12,1-3 | [Hebreos 12](https://www.vatican.va/archive/ESL0506/_P10A.HTM) |

La consulta pública del texto bíblico no concede automáticamente permiso de reproducción. Los derechos de la traducción de 1990 siguen pendientes de evaluación jurídica.

## 4. Intenciones generales y diarias: separación de datos

El arreglo raíz `intentions[]` del JSON es la lista general de intenciones. No se asigna por posición a las nueve jornadas. La matriz conserva literalmente `days[n].intention` en `intencion_dia`. Las intenciones alternativas propuestas para la nueva edición se consignan por separado en esta propuesta y en `observaciones`; no se presentan como contenido actualmente publicado.

Las nueve intenciones generales del JSON se mantienen sin cambios:

1. Por los enfermos y por quienes viven con una discapacidad o un sufrimiento prolongado.
2. Por las familias que acompañan a personas enfermas y por quienes las cuidan.
3. Por quienes necesitan reconciliarse con Dios y comenzar de nuevo.
4. Por los peregrinos y por quienes buscan consuelo en medio de sus dificultades.
5. Por los sacerdotes, religiosos, religiosas y servidores que acompañan a los que sufren.
6. Por quienes atraviesan duelo, soledad, miedo o angustia.
7. Por los niños y jóvenes que necesitan crecer en esperanza y fe.
8. Por nuestros familiares y amigos difuntos, confiándolos a la misericordia de Dios.
9. Por nuestras intenciones personales y para que perseveremos en la oración y el servicio.

---

## 5. Propuesta editorial de las nueve jornadas

### Día 1. Oración — Aprender a orar con sencillez

**Lectura y reflexión del día**

> «Oh María, da a aquella que se atreve a llamarse tu hija, la preciosa virtud de la humildad.»

*Procedencia:* Santa Bernardita Soubirous, *Oración a la Reina del Cielo*, texto reproducido por el Santuario de Lourdes.  
*Localizador:* texto de la oración; el Santuario indica que fue escrita en mayo de 1866, antes de que Bernardita partiera hacia Nevers.  
*Fuente:* https://www.lourdes-france.org/es/celebraciones/  
*Calidad de la fuente:* reproducción institucional trazable; la página no identifica manuscrito autógrafo ni edición crítica. La traducción española y sus derechos deben revisarse.

**Reflexión original**

La oración de Bernardita a la Reina del Cielo no busca privilegios ni reconocimiento: pide aprender la humildad de María y orientar la vida hacia su Hijo. Orar con sencillez supone presentarse ante Dios con verdad, escuchar su Palabra y dejar que transforme nuestras actitudes. La oración adquiere profundidad cuando nos vuelve más disponibles para amar y servir.

**Para meditar**

¿Qué palabra de la oración que Jesús enseñó necesito llevar hoy a una decisión concreta?

**Intención del día propuesta**

Por quienes han dejado de orar y por quienes buscan volver a Dios, para que descubran en la oración sencilla un encuentro cercano con el Padre.

**Compromiso del día**

Dedica un momento tranquilo a hablar con Dios y termina identificando una actitud que quieras vivir con mayor humildad.

### Día 2. Conversión — Dejar que Dios transforme el corazón

**Lectura y reflexión del día**

> «para escuchar el mensaje de conversión y esperanza»

*Procedencia:* Benedicto XVI, Homilía en la Santa Misa por el 150 aniversario de las apariciones de Lourdes, 14-09-2008.  
*Localizador:* párrafo inicial sobre el mensaje recibido por Bernardita y la peregrinación a la Gruta de Massabielle.  
*Fuente:* https://www.vatican.va/content/benedict-xvi/es/homilies/2008/documents/hf_ben-xvi_hom_20080914_lourdes-apparizioni.html  
*Nota:* fragmento de una frase del Papa; no se atribuye como palabras literales de María.

**Reflexión original**

La conversión cristiana no consiste en vivir bajo el miedo ni en buscar señales extraordinarias. Es volver a Dios con sinceridad, reconocer lo que necesita cambiar y confiar en la gracia de Cristo. La historia de Lourdes invita a escuchar esa llamada con libertad y prudencia: una experiencia religiosa se discierne por sus frutos y por su coherencia con el Evangelio.

**Para meditar**

¿Qué verdad sobre mí necesito reconocer para dar un paso sincero de conversión?

**Intención del día propuesta**

Por quienes desean reconciliarse con Dios y por nosotros mismos, para que la conversión se traduzca en decisiones concretas de bien.

**Compromiso del día**

Haz un examen de conciencia y, si es oportuno, busca el sacramento de la Reconciliación o da un paso concreto para reparar una relación.

### Día 3. Penitencia — Ofrecer con amor

**Lectura y reflexión del día**

> «María nos ofrece su corazón y su mirada para contemplar la vida de su Hijo, Jesucristo.»

*Procedencia:* Benedicto XVI, Homilía durante la procesión con antorchas en la Plaza del Rosario, Lourdes, 13-09-2008.  
*Localizador:* párrafo sobre la oración del Rosario y su carácter cristocéntrico.  
*Fuente:* https://www.vatican.va/content/benedict-xvi/es/homilies/2008/documents/hf_ben-xvi_hom_20080913_lourdes-processione.html

**Reflexión original**

En Lourdes, Bernardita aparece rezando el Rosario, no ocupando el centro del mensaje. La oración mariana cristiana conduce a Jesucristo y ayuda a recorrer sus misterios con atención. Contemplar la vida de Jesús con María implica dejar que el Evangelio ilumine nuestras relaciones, el modo de afrontar las dificultades y la manera de servir.

**Para meditar**

¿Qué escena del Evangelio quiero contemplar con María y llevar a mis decisiones de hoy?

**Intención del día propuesta**

Por quienes encuentran en el Rosario un apoyo para atravesar pruebas familiares, para que la contemplación de Jesús los impulse a gestos concretos de paciencia y reconciliación.

**Compromiso del día**

Reza un misterio del Rosario y elige una enseñanza de Jesús que puedas practicar hoy en casa o en tu comunidad.

### Día 4. Confianza — No tener miedo

**Lectura y reflexión del día**

> «La Gruta era mi cielo.»

*Procedencia:* Santuario de Lourdes, *El nuevo camino de los peregrinos*, frase atribuida a Bernardita por el Santuario.  
*Localizador:* sección 2, «Rezar en silencio». La página no identifica manuscrito ni edición primaria de la expresión.  
*Fuente:* https://www.lourdes-france.org/es/nuevo-camino-de-los-peregrinos/  
*Calidad de la fuente:* atribución institucional trazable, no cita autógrafa directamente localizada.

**Reflexión original**

La confianza no significa que desaparezcan el miedo o la incertidumbre. Bernardita vivió dificultades reales, y su experiencia en la Gruta fue descrita por el Santuario como un lugar de encuentro y oración. La fe permite llevar a Dios lo que nos inquieta, buscar ayuda adecuada y dar el siguiente paso posible sin convertir los signos religiosos en garantías mágicas.

**Para meditar**

¿Qué paso de confianza puedo dar hoy, aunque todavía no conozca el resultado de lo que me preocupa?

**Intención del día propuesta**

Por quienes viven miedo, ansiedad, soledad o incertidumbre, para que encuentren acompañamiento, serenidad y ayuda concreta.

**Compromiso del día**

Nombra ante Dios un temor que te preocupa y comparte con alguien de confianza el paso concreto que puedes dar para afrontarlo.

### Día 5. Los enfermos — Acompañar al que sufre

**Lectura y reflexión del día**

> «detenerse, escuchar, establecer una relación directa y personal con el otro»

*Procedencia:* Papa Francisco, Mensaje para la XXIX Jornada Mundial del Enfermo, 20-12-2020.  
*Localizador:* n. 1, reflexión sobre la actitud de Jesús ante la necesidad del prójimo.  
*Fuente:* https://www.vatican.va/content/francesco/es/messages/sick/documents/papa-francesco_20201220_giornata-malato.html

**Reflexión original**

La persona enferma no se reduce a un diagnóstico ni a una situación que otros deben resolver. Necesita ser escuchada, respetada y acompañada; también conserva su voz, sus decisiones y su dignidad. La devoción a Nuestra Señora de Lourdes invita a acercarnos al sufrimiento sin invadirlo, ofreciendo presencia y apoyo, y respetando siempre la atención sanitaria profesional.

**Para meditar**

¿A quién estoy llamado a acompañar sin reducir su enfermedad a un problema que debo resolver?

**Intención del día propuesta**

Por las personas enfermas que afrontan tratamientos prolongados y por quienes las acompañan en casa, para que reciban escucha, respeto y cuidado digno.

**Compromiso del día**

Comunícate con una persona enferma o cuidadora, escucha lo que necesita y ofrece una ayuda concreta que puedas cumplir.

### Día 6. La Inmaculada Concepción — Cuidar la vida interior

**Lectura y reflexión del día**

> «Yo soy la Inmaculada Concepción.»

*Procedencia:* San Juan Pablo II, Audiencia general con ocasión de la XII Jornada Mundial del Enfermo, 11-02-2004.  
*Localizador:* n. 1; el Papa cita el testimonio de Bernardita sobre la identificación de la Señora el 25-03-1858.  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/audiences/2004/documents/hf_jp-ii_aud_20040211.html  
*Nota doctrinal:* es la frase que Bernardita dijo haber escuchado; el dogma ya había sido proclamado por Pío IX en 1854.

**Reflexión original**

La Iglesia enseña que María fue preservada del pecado original por una gracia singular de Dios y en atención a los méritos de Jesucristo. El dogma fue proclamado en 1854, antes de los acontecimientos de Lourdes. Por eso, las palabras que Bernardita dijo haber escuchado en 1858 se comprenden dentro de la fe recibida por la Iglesia y siempre remiten a la obra salvadora de Cristo.

**Para meditar**

¿Qué espacio de mi vida necesita abrirse a la gracia para responder a Dios con libertad y humildad?

**Intención del día propuesta**

Por niños, jóvenes y adultos que buscan crecer en una vida interior sana, para que se abran a la gracia y vivan con libertad y responsabilidad.

**Compromiso del día**

Identifica un hábito o actitud que te aleja del bien y decide un cambio pequeño que te ayude a vivir con mayor coherencia cristiana.

### Día 7. Esperanza — Esperar aun en la dificultad

**Lectura y reflexión del día**

> «sólo en ti pongo mi fuerza, mi esperanza y mi alegría»

*Procedencia:* Santa Bernardita Soubirous, *Carnet de notes intimes*, p. 20; cita reproducida por san Juan Pablo II en el discurso con ocasión de la IX Jornada Mundial del Enfermo, 11-02-2001.  
*Localizador consultado:* discurso pontificio, n. 4, que identifica el cuaderno y la página.  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/speeches/2001/february/documents/hf_jp-ii_spe_20010211_giornata-malato.html  
*Reserva documental:* el discurso cita el cuaderno, pero no proporciona la edición francesa completa ni los datos de la traducción española; conservar la trazabilidad y completar la ficha bibliográfica si se obtiene la edición original.

**Reflexión original**

La esperanza cristiana no obliga a ocultar el dolor ni a considerar la enfermedad como castigo. Bernardita expresa su confianza dirigiéndola a Cristo, y la enseñanza de la Iglesia invita a luchar contra la enfermedad, recibir los cuidados necesarios y no dejar solo a quien sufre. La cruz se contempla desde el amor de Jesús, no como una invitación a buscar el sufrimiento.

**Para meditar**

¿Qué sufrimiento puedo vivir acompañado por Cristo sin negar mi dolor ni aislarme de quienes pueden ayudarme?

**Intención del día propuesta**

Por quienes atraviesan enfermedad, duelo, pobreza, soledad o dificultades prolongadas, para que reciban ayuda real y una esperanza que los sostenga.

**Compromiso del día**

Pide apoyo cuando lo necesites y ofrece compañía a alguien que atraviesa una prueba, sin minimizar su dolor.

### Día 8. Servicio — Ser consuelo para otros

**Lectura y reflexión del día**

> «Lourdes es también un prodigio de generosidad, de altruismo, de servicio»

*Procedencia:* San Juan Pablo II, Homilía en la concelebración eucarística de la festividad de Nuestra Señora de Lourdes, 11-02-1980.  
*Localizador:* n. 4, párrafo sobre los servidores del Santuario y el cuidado de los enfermos.  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/homilies/1980/documents/hf_jp-ii_hom_19800211_apparizione-lourdes.html

**Reflexión original**

La historia de Lourdes no se entiende solo por las peregrinaciones, las velas o el agua: también por el trabajo de quienes acogen y cuidan a los enfermos. El servicio cristiano no busca protagonismo; reconoce a cada persona, alivia una necesidad y colabora con otros. La oración se vuelve creíble cuando se traduce en atención respetuosa y generosa.

**Para meditar**

¿Qué servicio concreto puede aliviar hoy la carga de una persona enferma o vulnerable?

**Intención del día propuesta**

Por quienes trabajan al servicio de enfermos y personas vulnerables, para que realicen su tarea con competencia, respeto y caridad.

**Compromiso del día**

Realiza una obra de servicio que responda a una necesidad concreta y respete la dignidad de quien la recibe.

### Día 9. Perseverancia — Caminar con María hacia Cristo

**Lectura y reflexión del día**

> «Él está con nosotros en toda situación difícil.»

*Procedencia:* San Juan Pablo II, Homilía en el Jubileo de los enfermos y de los agentes sanitarios, 11-02-2000.  
*Localizador:* n. 2, reflexión sobre la presencia de Dios en la dificultad.  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/homilies/2000/documents/hf_jp-ii_hom_20000211_jubilee-sick.html

**Reflexión original**

La novena termina, pero la vida cristiana continúa. La memoria de Lourdes invita a mantener la oración, la confianza en Cristo y la cercanía a quienes sufren. Perseverar no significa esperar que todo cambie de inmediato; significa continuar haciendo el bien, pedir ayuda cuando sea necesario y sostener la fe en comunidad.

**Para meditar**

¿Qué práctica sencilla de fe y cuidado del prójimo deseo convertir en parte estable de mi semana?

**Intención del día propuesta**

Por quienes han peregrinado a Lourdes y por quienes no pueden hacerlo, para que encuentren en Cristo compañía, esperanza y ánimo para seguir sirviendo.

**Compromiso del día**

Elige una práctica semanal de oración o servicio, anota cuándo la realizarás y revisa tu compromiso dentro de un mes.

---

## 6. Control de repetición y similitud transversal

Se compararon las nueve propuestas con las otras 1.062 jornadas de la matriz, usando coincidencia literal y similitud léxica Jaccard sobre citas, reflexiones, preguntas e intenciones alternativas.

- No se encontraron citas literales duplicadas.
- Similitud máxima de citas: **0,286**, día 2 frente a Nuestra Señora de Fátima (80), día 4.
- Similitud máxima de reflexiones: **0,212**, día 9 frente a San John Henry Newman (66), día 9.
- Similitud máxima de preguntas: **0,400**, día 1 frente a San Antonio de Padua (2), día 2.
- Similitud máxima de intenciones alternativas: **0,385**, día 7 frente a Santa Cecilia (55), día 8.

Todos los máximos quedan por debajo del umbral de revisión 0,45. El filtro léxico es un mecanismo de detección, no una prueba definitiva de ausencia de similitud semántica; los pares más cercanos deben leerse humanamente antes de aprobar.

## 7. Estado documental, derechos y calidad de fuentes

- 9/9 temas, títulos e intenciones diarias cotejados literalmente con el JSON.
- 9/9 lecturas bíblicas vigentes cotejadas con *El libro del Pueblo de Dios* (1990).
- 9 fuentes distintas y trazables; no se reutiliza una misma cita textual dentro de la novena.
- Niveles de fuente: 6 registros `A_primaria_oficial` y 3 registros `C_secundaria_trazable` (días 1, 4 y 7), porque las páginas institucionales o la cita papal no proporcionan el manuscrito o la edición primaria completa.
- 9/9 derechos `cita_por_evaluar`. La consulta pública de Vatican.va o del Santuario de Lourdes no equivale a una licencia de reproducción.
- 9/9 `revision_editorial=propuesta_en_revision`.
- 9/9 `integracion_app=no_integrada`.
- Las reflexiones, preguntas, intenciones alternativas y compromisos son redacción original de esta propuesta; no se copian de una novena externa.

## 8. Observaciones técnicas y de contenido

- El JSON conserva las preguntas breves en `days[n].reflection`; la propuesta editorial desarrolla una reflexión original y separa «Para meditar».
- El campo `action` vigente contiene el compromiso actual. Los compromisos nuevos se proponen aquí, pero no se integran en el JSON.
- El arreglo raíz `intentions[]` permanece como lista general independiente; la matriz copia `days[n].intention` en `intencion_dia`.
- El agua de Lourdes no se describe como agua bendita ni como agua milagrosa por naturaleza. El Santuario la presenta como agua común y aclara que las curaciones no se deben atribuir a una propiedad física del agua.
- El reconocimiento eclesial de las apariciones y el reconocimiento médico de curaciones son procesos distintos. No se afirma que toda curación comunicada sea milagrosa.
- No se presenta la penitencia como castigo corporal ni se invita a suspender cuidados o tratamientos.
- La frase «La Gruta era mi cielo» y la oración de la Reina del Cielo se atribuyen con prudencia a través de la publicación del Santuario; la fuente primaria completa no está identificada en la página.
- El fragmento del *Carnet de notes intimes* se registra como cita de Bernardita reproducida por san Juan Pablo II, con la referencia a p. 20 que aparece en el discurso; queda pendiente completar los datos de la edición original.
- No se modificó `data/virgen-de-lourdes.json`, ningún otro JSON ni `fuentes.json`.

## 9. Decisión solicitada y restricciones

Esta es una **propuesta editorial integral pendiente de aprobación global del usuario**. La matriz conserva las nueve jornadas en `propuesta_en_revision`.

No modificar `data/virgen-de-lourdes.json`, no integrar contenido en la PWA y no fusionar el PR #246. La revisión jurídica transversal continúa siendo obligatoria antes de integrar o publicar. También debe resolverse, con autorización y pruebas, la incidencia general del renderizador que consulta `dia.intention?.text` mientras los JSON guardan `days[n].intention` como texto simple.



## 10. Registro de aprobación editorial

El usuario aprobó globalmente las nueve jornadas el 2027-01-01. Las nueve filas de `matriz-lecturas.csv` se actualizaron a `revision_editorial=aprobada_por_usuario` en el commit `69f8b15b62f0b0ca75cb15b3dc8b127fee76880b`. Se mantienen sin cambios `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. No se modificó el JSON de aplicación. La revisión jurídica transversal continúa pendiente y bloquea cualquier integración o fusión.
