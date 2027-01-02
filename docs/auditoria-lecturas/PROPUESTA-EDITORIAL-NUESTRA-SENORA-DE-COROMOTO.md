# Propuesta editorial integral — Nuestra Señora de Coromoto (novena 84)

**Fecha de auditoría:** 2027-01-01  
**Estado:** aprobada globalmente por el usuario el 2027-01-01; derechos e integración pendientes.  
**Repositorio:** `Pepealdana/Amigos_del_cielo_PWA`  
**Rama:** `audit/lecturas-diarias-matriz-base`  
**Catálogo:** `data/catalog/maria.json`, siguiente entrada tras Chiquinquirá; novena 84 del inventario general.  
**JSON vigente:** `data/virgen-de-coromoto.json`, SHA `15cf79ea138bc5246892a613bb1d6afb0e8aa6fa`; sin cambios.  
**Matriz:** nueve filas documentadas; propuesta no aprobada.  
**Derechos:** `cita_por_evaluar` en las nueve jornadas.  
**Integración PWA:** `no_integrada`.

---

## 1. Diagnóstico del JSON y del itinerario espiritual

El JSON contiene nueve jornadas con estos temas, títulos e intenciones. La matriz conserva literalmente el campo `days[n].intention.text`; no se toma el arreglo raíz `intentions[]` como sustituto.

| Día | Tema | Título | Intención vigente |
|---:|---|---|---|
| 1 | Fe | Acoger la fe y responder a Dios | Por quienes atraviesan dudas, dificultades o crisis de fe. |
| 2 | Conversión | Abrir el corazón a la llamada de Dios | Por quienes buscan a Dios y por quienes desean comenzar de nuevo. |
| 3 | Esperanza | Perseverar cuando llegan las pruebas | Por los enfermos, las familias en crisis y quienes viven situaciones de incertidumbre. |
| 4 | Familia | Cuidar la vida y la unidad del hogar | Por las familias, especialmente las que viven enfermedad, separación, pobreza o conflictos. |
| 5 | Unidad | Construir comunión en la diversidad | Por la unidad de las familias, comunidades y de todo el pueblo venezolano. |
| 6 | Servicio | Servir con misericordia y sencillez | Por quienes sirven a la Iglesia y por quienes acompañan a personas vulnerables. |
| 7 | Pueblos y culturas | Reconocer la dignidad de cada pueblo | Por los pueblos indígenas y por quienes trabajan por su dignidad y bienestar. |
| 8 | Evangelización | Anunciar a Cristo con la vida y la palabra | Por sacerdotes, religiosos, catequistas, misioneros y familias evangelizadoras. |
| 9 | Entrega | Permanecer en Cristo y vivir el Evangelio | Por todas las intenciones presentadas durante esta novena, por Venezuela y por sus hijos dentro y fuera del país. |

### Progresión propuesta

El recorrido mantiene la identidad del contenido vigente: fe, conversión, esperanza, familia, unidad, servicio, pueblos y culturas, evangelización y entrega. La progresión avanza desde la respuesta personal a Dios hacia la convivencia y la misión comunitaria, y concluye en un compromiso de vida cristiana.

### Solapamientos que requieren decisión editorial

- **Días 3 y 4:** las intenciones actuales incluyen familias en crisis y familias que viven enfermedad, separación, pobreza o conflictos. La propuesta recomienda, sin modificar el JSON, esta alternativa para el día 3: «Por las personas que enfrentan una prueba prolongada y necesitan fortaleza para seguir adelante.». El día 4 queda centrado en la protección, el cuidado y la seguridad del hogar.
- **Días 6 y 8:** las intenciones actuales se acercan porque ambas nombran personas y agentes eclesiales. La propuesta mantiene el día 6 centrado en servicio y atención a personas vulnerables, y el día 8 en testimonio y anuncio del Evangelio. Como alternativa para el día 8 se propone: «Por las comunidades que acogen a quienes buscan un sentido para su vida y acompañan su camino de fe.».
- **Día 8:** la intención vigente coincide literalmente con la intención del día 8 de Chiquinquirá (83). Se conserva en la matriz por fidelidad al JSON; la alternativa anterior reduce la repetición léxica y debe aprobarse antes de cualquier cambio del contenido publicado.
- No se modificó ningún JSON ni se reemplazó ninguna intención vigente.

## 2. Historia y contexto mariano: hechos, tradición y precisión cronológica

1. La Santa Sede, en el *Regina Caeli* del 31 de mayo de 1992, recoge la tradición de la manifestación a los indígenas coromotos el 8 de septiembre de 1652 y señala que desde entonces comenzó la veneración bajo el título de Nuestra Señora de Coromoto. El documento presenta la tradición en el marco de la devoción y la evangelización de Guanare.  
   Fuente: https://www.vatican.va/content/john-paul-ii/es/angelus/1992/documents/hf_jp-ii_reg_19920531.html
2. La Conferencia Episcopal Venezolana informa que el Episcopado venezolano la proclamó Patrona de Venezuela el 1 de mayo de 1942. La CEV y otras fuentes eclesiales registran la confirmación pontificia de Pío XII en 1944; no deben confundirse ambos actos.  
   Fuentes: https://conferenciaepiscopalvenezolana.com/84-anos-de-la-proclamacion-de-la-virgen-de-coromoto-como-patrona-de-venezuela/ ; https://conferenciaepiscopalvenezolana.com/nuestra-senora-de-coromoto-69-anos-de-la-coronacion-canonica-de-la-patrona-de-venezuela/
3. Pío XII dirigió un radiomensaje a los fieles venezolanos con motivo de la coronación solemne en septiembre de 1952. En el texto recuerda el patronazgo y encomienda a María la fe, la unidad familiar, la caridad social y la fraternidad. La coronación canónica se conmemora el 11 de septiembre de 1952.  
   Fuente: https://www.vatican.va/content/pius-xii/es/speeches/1952/documents/hf_p-xii_spe_19520912_coromoto.html
4. San Juan Pablo II inauguró el Santuario Nacional de Nuestra Señora de Coromoto en Guanare el 10 de febrero de 1996. Su homilía recuerda el 8 de septiembre de 1652 y presenta a María como acompañante de la fe del pueblo venezolano.  
   Fuente: https://www.vatican.va/content/john-paul-ii/es/homilies/1996/documents/hf_jp-ii_hom_19960210_shrine-coromoto.html
5. La Conferencia Episcopal Venezolana documenta la participación contemporánea de representantes de comunidades Cospes en celebraciones del Santuario. La memoria indígena no debe reducirse a un recurso narrativo de la evangelización: se aborda desde la dignidad, la voz y la cultura de los pueblos originarios.  
   Fuente: https://conferenciaepiscopalvenezolana.com/iglesia-en-venezuela-celebro-369-anos-de-la-aparicion-de-nuestra-senora-de-coromoto/
6. El JSON señala el 11 de septiembre como solemnidad en el calendario propio venezolano. No se presenta como solemnidad universal. El 8 de septiembre corresponde a la fecha tradicional de la manifestación y coincide con la Natividad de la Virgen María en el calendario universal; el 11 de septiembre es la celebración propia de Coromoto en Venezuela.

**Criterio histórico:** la aparición y la entrega de la reliquia se describen expresamente como tradición eclesial/devocional, no como un hecho verificado por metodología histórica independiente. Se evita reproducir como hechos probados los detalles narrativos no corroborados por fuentes primarias. También se evita presentar el bautismo como coerción o justificar los procesos coloniales.

## 3. Propuesta editorial de las nueve jornadas

Las lecturas y reflexiones se redactan para esta novena. Todas las frases identificadas como paráfrasis son redacción editorial original y no se presentan como palabras literales de los autores. Las referencias bíblicas se cotejan en *El libro del Pueblo de Dios* (traducción argentina, 1990), consultado en Vatican.va.

### Día 1. Fe — Acoger la fe y responder a Dios

**Lectura y reflexión del día**

Paráfrasis editorial original: san Juan Pablo II recuerda la tradición de Coromoto en Guanare y resume la misión de María como llevar a los pueblos de América hacia Jesucristo.

*Procedencia:* San Juan Pablo II, Regina Caeli, 31-05-1992, nn. 1-2.  
*Localizador:* 31 de mayo de 1992, nn. 1-2  
*Edición:* Texto oficial de la Santa Sede  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/angelus/1992/documents/hf_jp-ii_reg_19920531.html

**Reflexión original**

La fe del pueblo venezolano se expresa en una historia concreta de oración y peregrinación. Esa memoria no convierte una imagen en objeto mágico ni reemplaza el encuentro personal con Jesús. María señala el camino hacia su Hijo: escuchar su Palabra, confiar en Dios y vivir el Evangelio en las circunstancias reales de cada día.

**Para meditar**

¿Qué paso concreto me ayudaría hoy a confiar en Dios y acercarme más a Jesucristo?

**Intención del día vigente en el JSON**

Por quienes atraviesan dudas, dificultades o crisis de fe.

**Compromiso del día**

Reserva un momento para leer un pasaje del Evangelio y convierte una preocupación concreta en una oración confiada.

---

### Día 2. Conversión — Abrir el corazón a la llamada de Dios

**Lectura y reflexión del día**

Paráfrasis editorial original de Lucas 1,39-45: María acoge la palabra recibida y se pone en camino para visitar a Isabel; su presencia suscita alegría y bendición.

*Procedencia:* Evangelio según san Lucas 1,39-45; El libro del Pueblo de Dios (1990).  
*Localizador:* Capítulo 1, versículos 39-45; visitación de María a Isabel  
*Edición:* El libro del Pueblo de Dios, traducción argentina, 1990  
*Fuente:* https://press.vatican.va/archive/ESL0506/_PVJ.HTM

**Reflexión original**

Convertirse no es limitarse a lamentar los errores ni quedarse en una emoción pasajera. Es dejar que la Palabra de Dios oriente nuestras decisiones. María no se encierra en sí misma después de recibir el anuncio: se pone en camino y acompaña a Isabel. La fe renovada también nos mueve a salir al encuentro de quien necesita nuestra presencia.

**Para meditar**

¿Qué cambio concreto en mi manera de vivir puede mostrar que estoy respondiendo a Dios?

**Intención del día vigente en el JSON**

Por quienes buscan a Dios y por quienes desean comenzar de nuevo.

**Compromiso del día**

Reconoce una actitud que debas corregir y da hoy un paso concreto de reconciliación o servicio.

---

### Día 3. Esperanza — Perseverar cuando llegan las pruebas

**Lectura y reflexión del día**

Paráfrasis editorial original de Santiago 1,2-4: la fe puesta a prueba puede producir perseverancia, y esta ayuda a madurar en la vida cristiana.

*Procedencia:* Carta de Santiago 1,2-4; El libro del Pueblo de Dios (1990).  
*Localizador:* Capítulo 1, versículos 2-4  
*Edición:* El libro del Pueblo de Dios, traducción argentina, 1990  
*Fuente:* https://press.vatican.va/archive/ESL0506/_P10C.HTM

**Reflexión original**

La esperanza cristiana no exige negar el cansancio ni llamar bueno al sufrimiento. Nos invita a no afrontar las dificultades en soledad, a pedir ayuda y a sostener la confianza mientras buscamos caminos responsables. La perseverancia no significa aguantar abusos o renunciar a la atención necesaria; significa no abandonar el bien posible.

**Para meditar**

¿Qué verdad del Evangelio puede sostenerme cuando no encuentro una solución inmediata?

**Intención del día vigente en el JSON**

Por los enfermos, las familias en crisis y quienes viven situaciones de incertidumbre.

**Alternativa editorial recomendada (no integrada al JSON)**

Por las personas que enfrentan una prueba prolongada y necesitan fortaleza para seguir adelante.

**Compromiso del día**

Comunícate con una persona que esté pasando por una prueba y ofrécele escucha, compañía o ayuda concreta.

---

### Día 4. Familia — Cuidar la vida y la unidad del hogar

**Lectura y reflexión del día**

Paráfrasis editorial original: Pío XII encomienda a la intercesión de María la protección de la unidad familiar y pide que la caridad de Cristo transforme las relaciones sociales.

*Procedencia:* Pío XII, Radiomensaje a los fieles de Venezuela en la solemne coronación de Nuestra Señora de Coromoto, 12-09-1952.  
*Localizador:* 12 de septiembre de 1952, párrafo final que comienza «Pedidle que la Iglesia…»  
*Edición:* Texto oficial de la Santa Sede; AAS 44 (1952), pp. 739-742  
*Fuente:* https://www.vatican.va/content/pius-xii/es/speeches/1952/documents/hf_p-xii_spe_19520912_coromoto.html

**Reflexión original**

Cuidar el hogar exige más que compartir un espacio. Supone escuchar, distribuir responsabilidades, proteger a quienes son vulnerables y buscar ayuda cuando los conflictos superan nuestras capacidades. La oración mariana no reemplaza el diálogo ni justifica soportar violencia: debe animarnos a construir relaciones donde cada persona sea respetada y cuidada.

**Para meditar**

¿Qué necesita hoy mi familia para vivir con mayor respeto, escucha y seguridad?

**Intención del día vigente en el JSON**

Por las familias, especialmente las que viven enfermedad, separación, pobreza o conflictos.

**Compromiso del día**

Realiza un gesto concreto de cuidado en tu hogar y, si existe un conflicto serio, busca una conversación segura o acompañamiento adecuado.

---

### Día 5. Unidad — Construir comunión en la diversidad

**Lectura y reflexión del día**

Paráfrasis editorial original de Juan 17,20-23: Jesús pide al Padre que quienes crean en él vivan unidos, para que esa comunión dé testimonio de su misión.

*Procedencia:* Evangelio según san Juan 17,20-23; El libro del Pueblo de Dios (1990).  
*Localizador:* Capítulo 17, versículos 20-23; oración de Jesús por la unidad  
*Edición:* El libro del Pueblo de Dios, traducción argentina, 1990  
*Fuente:* https://press.vatican.va/archive/ESL0506/_PWN.HTM

**Reflexión original**

La unidad no consiste en pensar todos igual ni en esconder las diferencias. Se construye cuando reconocemos la dignidad del otro, dialogamos con verdad y buscamos el bien común. En un país marcado por distintas experiencias y opiniones, la oración de Jesús nos compromete a rechazar el desprecio y a trabajar por relaciones fraternas.

**Para meditar**

¿Qué diferencia o desacuerdo puedo abordar hoy con respeto, sin renunciar a la verdad ni a la caridad?

**Intención del día vigente en el JSON**

Por la unidad de las familias, comunidades y de todo el pueblo venezolano.

**Compromiso del día**

Da un paso concreto para acercar a dos personas o grupos, empezando por escuchar sin descalificar.

---

### Día 6. Servicio — Servir con misericordia y sencillez

**Lectura y reflexión del día**

Paráfrasis editorial original de Mateo 5,7-9: Jesús llama felices a quienes practican la misericordia y trabajan por la paz.

*Procedencia:* Evangelio según san Mateo 5,7-9; El libro del Pueblo de Dios (1990).  
*Localizador:* Capítulo 5, versículos 7-9; bienaventuranzas de la misericordia y la paz  
*Edición:* El libro del Pueblo de Dios, traducción argentina, 1990  
*Fuente:* https://press.vatican.va/archive/ESL0506/_PUF.HTM

**Reflexión original**

Servir no es decidir por los demás ni convertir la ayuda en una forma de control. Es reconocer una necesidad, preguntar qué apoyo resulta útil y actuar con respeto. La misericordia cristiana se hace visible en la cercanía con quien sufre, en la defensa de su dignidad y en la búsqueda de soluciones que no humillen.

**Para meditar**

¿Qué servicio pequeño puedo ofrecer hoy, preguntando primero qué resulta útil?

**Intención del día vigente en el JSON**

Por quienes sirven a la Iglesia y por quienes acompañan a personas vulnerables.

**Compromiso del día**

Realiza una obra de misericordia concreta, preguntando primero qué necesita la persona y evitando buscar reconocimiento.

---

### Día 7. Pueblos y culturas — Reconocer la dignidad de cada pueblo

**Lectura y reflexión del día**

Paráfrasis editorial original de Hechos 10,34-35: Pedro reconoce que Dios no hace distinciones arbitrarias y acoge a quienes lo respetan y practican la justicia, cualquiera que sea su pueblo.

*Procedencia:* Hechos de los Apóstoles 10,34-35; El libro del Pueblo de Dios (1990).  
*Localizador:* Capítulo 10, versículos 34-35; Pedro reconoce que Dios no hace acepción de personas  
*Edición:* El libro del Pueblo de Dios, traducción argentina, 1990  
*Fuente:* https://press.vatican.va/archive/ESL0506/_PX1.HTM

**Reflexión original**

La tradición de Coromoto está vinculada a la memoria del pueblo indígena de los Cospes. Recordarla con respeto implica reconocer a los pueblos originarios como sujetos de historia, cultura y dignidad, no como personajes secundarios. La fe no autoriza el desprecio ni la imposición; nos llama a escuchar, aprender y defender la justicia.

**Para meditar**

¿Qué puedo aprender de las comunidades indígenas y qué actitud debo revisar para tratarlas con mayor respeto?

**Intención del día vigente en el JSON**

Por los pueblos indígenas y por quienes trabajan por su dignidad y bienestar.

**Compromiso del día**

Infórmate hoy a partir de una fuente indígena o institucional fiable y evita repetir estereotipos sobre los pueblos originarios.

---

### Día 8. Evangelización — Anunciar a Cristo con la vida y la palabra

**Lectura y reflexión del día**

Paráfrasis editorial original: Pablo VI enseña que la evangelización comienza con el testimonio de vida y requiere también un anuncio claro de Jesucristo, integrado con la comunidad y el servicio.

*Procedencia:* San Pablo VI, Evangelii nuntiandi, 8-12-1975, nn. 21-22.  
*Localizador:* 8 de diciembre de 1975, nn. 21-22  
*Edición:* Texto oficial de la Santa Sede  
*Fuente:* https://www.vatican.va/content/paul-vi/es/apost_exhortations/documents/hf_p-vi_exh_19751208_evangelii-nuntiandi.html

**Reflexión original**

Evangelizar no es imponer una respuesta ni ganar una discusión. Es vivir de modo que nuestras obras hagan creíble la esperanza y, cuando sea oportuno, anunciar con claridad a Jesucristo. La palabra debe estar acompañada por respeto, escucha y servicio; de lo contrario, pierde coherencia con el Evangelio que pretende comunicar.

**Para meditar**

¿En qué momento de esta semana puedo ofrecer un testimonio cristiano sin imponer mi fe?

**Intención del día vigente en el JSON**

Por sacerdotes, religiosos, catequistas, misioneros y familias evangelizadoras.

**Alternativa editorial recomendada (no integrada al JSON)**

Por las comunidades que acogen a quienes buscan un sentido para su vida y acompañan su camino de fe.

**Compromiso del día**

Comparte tu fe mediante un gesto de servicio y una conversación respetuosa, sin presionar a quien piensa distinto.

---

### Día 9. Entrega — Permanecer en Cristo y vivir el Evangelio

**Lectura y reflexión del día**

Paráfrasis editorial original de Colosenses 3,12-17: quienes pertenecen a Cristo están llamados a revestirse de compasión, bondad, humildad, paciencia y perdón, y a vivirlo todo en el amor y la gratitud.

*Procedencia:* Carta a los Colosenses 3,12-17; El libro del Pueblo de Dios (1990).  
*Localizador:* Capítulo 3, versículos 12-17; vida nueva en Cristo  
*Edición:* El libro del Pueblo de Dios, traducción argentina, 1990  
*Fuente:* https://press.vatican.va/archive/ESL0506/_PZB.HTM

**Reflexión original**

La novena termina, pero la entrega cristiana continúa en decisiones pequeñas y perseverantes. La devoción a Nuestra Señora de Coromoto encuentra su sentido cuando nos ayuda a permanecer unidos a Jesús y a tratar a los demás con compasión, paciencia y gratitud. La oración por Venezuela se vuelve compromiso cuando cuidamos la vida y servimos al bien común.

**Para meditar**

¿Qué decisión sencilla puedo sostener cada semana para vivir con más compasión y gratitud?

**Intención del día vigente en el JSON**

Por todas las intenciones presentadas durante esta novena, por Venezuela y por sus hijos dentro y fuera del país.

**Compromiso del día**

Elige un compromiso realista para las próximas semanas, fija cuándo lo realizarás y pide a alguien de confianza que te acompañe.


## 4. Control documental de las fuentes

| Día | Fuente | Tipo y nivel | Resultado |
|---:|---|---|---|
| 1 | Regina Caeli, 31 de mayo de 1992 | documento pontificio; A_primaria_oficial | Verificada en fuente oficial directa; paráfrasis original. |
| 2 | Evangelio según san Lucas; Lucas 1,39-45 | bíblica; A_primaria_oficial | Verificada en fuente oficial directa; paráfrasis original. |
| 3 | Carta de Santiago; Santiago 1,2-4 | bíblica; A_primaria_oficial | Verificada en fuente oficial directa; paráfrasis original. |
| 4 | Radiomensaje a los fieles de Venezuela con motivo de la coronación de Nuestra Señora de Coromoto | documento pontificio; A_primaria_oficial | Verificada en fuente oficial directa; paráfrasis original. |
| 5 | Evangelio según san Juan; Juan 17,20-23 | bíblica; A_primaria_oficial | Verificada en fuente oficial directa; paráfrasis original. |
| 6 | Evangelio según san Mateo; Mateo 5,7-9 | bíblica; A_primaria_oficial | Verificada en fuente oficial directa; paráfrasis original. |
| 7 | Hechos de los Apóstoles; Hechos 10,34-35 | bíblica; A_primaria_oficial | Verificada en fuente oficial directa; paráfrasis original. |
| 8 | Exhortación apostólica Evangelii nuntiandi | documento pontificio; A_primaria_oficial | Verificada en fuente oficial directa; paráfrasis original. |
| 9 | Carta a los Colosenses; Colosenses 3,12-17 | bíblica; A_primaria_oficial | Verificada en fuente oficial directa; paráfrasis original. |

- Las seis referencias bíblicas propuestas son distintas entre sí: Lucas 1,39-45; Santiago 1,2-4; Juan 17,20-23; Mateo 5,7-9; Hechos 10,34-35; Colosenses 3,12-17.
- Se cotejaron en la edición autorizada *El libro del Pueblo de Dios* (traducción argentina, 1990). La matriz conserva URL directa a cada capítulo.
- Las fuentes pontificias son documentos oficiales de la Santa Sede. La fuente sobre la memoria contemporánea de los Cospes es institucional (CEV).
- La autenticidad de las fuentes y la pertinencia editorial están documentadas; esto no equivale a permiso de reproducción.
- No se atribuyen escritos propios a Nuestra Señora ni se fabrican palabras del cacique Coromoto o de miembros de los pueblos Cospes.

## 5. Control transversal de similitudes

Se compararon las nueve propuestas con las otras 1.062 jornadas existentes en la matriz. Se utilizó Jaccard léxico sobre reflexiones, preguntas, paráfrasis e intenciones. Es un filtro de coincidencias de vocabulario, no un detector concluyente de similitud semántica.

- Máximo Jaccard de reflexiones: 0.306 (día 3, frente a 53 san-luis-gonzaga d8).
- Máximo Jaccard de preguntas: 0.368 (día 4, frente a 37 santa-mariana-de-jesus d4).
- Máximo Jaccard de paráfrasis: 0.375 (día 9, frente a 51 santa-teresa-de-calcuta d8).
- La intención vigente del día 8 coincide literalmente con Chiquinquirá 83, día 8 (Jaccard 1,000). Se conserva en la matriz por fidelidad al JSON, y se propone una alternativa cuya máxima similitud es 0.429 frente a 41 san-alberto-hurtado d7.
- La alternativa de intención del día 3 alcanza máximo Jaccard 0.444 frente a 8 san-juan-bosco d8.
- Los máximos se mantienen como alertas para lectura humana. No se afirma ausencia absoluta de semejanza semántica.

## 6. Derechos, integración y decisiones pendientes

- Las nueve jornadas se registran `verificacion_documental=verificada` y `revision_editorial=propuesta_en_revision`.
- Derechos: `cita_por_evaluar` en las nueve filas. Consultar Vatican.va o un documento institucional no concede automáticamente licencia de reproducción.
- Integración: `no_integrada`. No modificar JSON, `fuentes.json`, renderizadores ni otros archivos de aplicación sin autorización expresa.
- Las dos alternativas de intención propuestas requieren aprobación editorial antes de sustituir cualquier texto del JSON.
- Pendiente de aprobación global del usuario de las nueve jornadas.
- PR #246 permanece abierto como Draft; no fusionar ni cambiar su estado sin autorización.

## 7. Resultado del cotejo

- JSON leído íntegramente: nueve jornadas, SHA `15cf79ea138bc5246892a613bb1d6afb0e8aa6fa`; sin cambios.
- Catálogo: posición 7 del catálogo mariano, inmediatamente después de Chiquinquirá; novena 84 del inventario.
- Matriz: nueve filas documentadas; 9/9 verificadas documentalmente, 9/9 en propuesta editorial, 9/9 con derechos por evaluar y 9/9 no integradas.
- No se modificó ningún archivo JSON de la aplicación.


## Aprobación global del usuario — 2027-01-01

El usuario aprobó las nueve jornadas de Nuestra Señora de Coromoto, incluidas las alternativas editoriales de intención propuestas para los días 3 y 8. La matriz registra `revision_editorial=aprobada_por_usuario` en las nueve filas. Se mantienen `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`. El JSON `data/virgen-de-coromoto.json` no se modificó; PR #246 no se fusiona ni cambia de estado.
