# Propuesta editorial integral — Nuestra Señora de Fátima (novena 80)

**Fecha de auditoría:** 2027-01-01  
**Estado:** aprobada globalmente por el usuario el 2027-01-01; nueve jornadas aprobadas en matriz.  
**Repositorio:** `Pepealdana/Amigos_del_cielo_PWA`  
**Rama:** `audit/lecturas-diarias-matriz-base`  
**JSON de aplicación:** `data/virgen-de-fatima.json`, consultado en SHA `6f374a6b237cda675ae6e802d150996b7adb322e`; permanece intacto.  
**Matriz:** nueve filas completas, `revision_editorial=propuesta_en_revision`.  
**Integración PWA:** `no_integrada` en las nueve jornadas.  
**Derechos:** `cita_por_evaluar` en las nueve jornadas; revisión jurídica transversal pendiente.

---

## 1. Alcance, método y criterio doctrinal

Se audita la novena 80, Nuestra Señora de Fátima, en el orden confirmado del catálogo mariano. Se cotejaron los nueve temas, títulos e intenciones diarias con `days[n].theme`, `days[n].title` y `days[n].intention` del JSON vigente. Se revisaron las nueve lecturas bíblicas frente a *El libro del Pueblo de Dios* (traducción argentina, 1990), así como las fuentes primarias o institucionales elegidas para la sección «Lectura y reflexión del día».

La propuesta no presenta las apariciones como parte de la Revelación pública ni como obligación de fe. El comentario teológico de la Congregación para la Doctrina de la Fe, preparado por el cardenal Joseph Ratzinger y publicado en 2000, explica que las revelaciones privadas no completan la Revelación definitiva de Cristo; pueden ayudar a vivirla más plenamente en una época concreta, y su criterio de valor es su orientación a Cristo. Por eso, toda referencia a Fátima en esta novena queda subordinada al Evangelio y a la centralidad de Jesucristo.

**Fuente doctrinal principal:** Congregación para la Doctrina de la Fe, *El mensaje de Fátima* (26-06-2000), comentario teológico, apartado «Revelación pública y revelaciones privadas», especialmente nn. 90–108.  
https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_con_cfaith_doc_20000626_message-fatima_sp.html

La penitencia se entiende como conversión libre, prudente y evangélica; nunca como búsqueda del dolor, daño al cuerpo, práctica compulsiva o sustitución de los cuidados médicos y psicológicos. La reparación se presenta como fruto de la misericordia y de la unión con Cristo, no como intento de completar su sacrificio ni de comprar el favor divino.

## 2. Cotejo histórico del contenido vigente

El Santuario de Fátima documenta en su cronología las tres manifestaciones del Ángel en 1916, la primera aparición de la Señora del Rosario el 13-05-1917 y la última del ciclo el 13-10-1917. La cronología se apoya en las Memorias de la Hermana Lucía y en la Documentación Crítica de Fátima; al narrar estos hechos, la novena debe distinguir expresamente entre el testimonio de los videntes, los documentos históricos y la interpretación eclesial.

- **1916:** el Santuario registra tres apariciones del Ángel a los niños, descritas en las memorias de Lucía.  
  https://www.fatima.pt/es/pages/cronologia
- **1917:** la primera aparición de la Señora del Rosario se sitúa el 13 de mayo; el ciclo concluye el 13 de octubre.  
  https://www.fatima.pt/es/pages/cronologia
- **Francisco y Jacinta:** el Santuario registra la enfermedad de Francisco desde octubre de 1918 y su muerte el 04-04-1919; Jacinta enfermó en otoño de 1918 y murió en Lisboa el 20-02-1920. Ambos fueron canonizados por el papa Francisco el 13-05-2017. La formulación del JSON («murieron siendo niños, después de enfermar durante la epidemia de gripe de 1918») es sustancialmente correcta; para una futura revisión de la biografía conviene conservar las fechas individuales y no dar a entender que murieron en el mismo año.  
  https://www.fatima.pt/es/pages/cronologia  
  https://www.fatima.pt/es/news/san-francisco-marto-nacio-hace-110-anos
- **Lucía:** el Santuario registra su muerte el 13-02-2005 en el Carmelo de Santa Teresa, en Coimbra.  
  https://www.fatima.pt/es/pages/cronologia

La propuesta conserva la distinción entre el testimonio de Lucía y la comprobación documental. No se incorporan como hechos históricos demostrados interpretaciones especulativas del llamado secreto ni lecturas apocalípticas de acontecimientos actuales.

## 3. Lecturas bíblicas vigentes: verificación católica

Las nueve referencias bíblicas ya presentes en el JSON fueron cotejadas en *El libro del Pueblo de Dios* (traducción argentina, 1990), sin cambiar ninguna lectura:

| Día | Referencia vigente | Localizador cotejado |
|---:|---|---|
| 1 | Lucas 11,1-4 | [Lucas 11](https://www.vatican.va/archive/ESL0506/_PVT.HTM) |
| 2 | Marcos 1,14-15 | [Marcos 1](https://www.vatican.va/archive/ESL0506/_PV3.HTM) |
| 3 | Lucas 2,19 | [Lucas 2](https://www.vatican.va/archive/ESL0506/_PVK.HTM) |
| 4 | Romanos 12,1-2 | [Romanos 12](https://www.vatican.va/archive/ESL0506/_PXV.HTM) |
| 5 | Romanos 12,21 | [Romanos 12](https://www.vatican.va/archive/ESL0506/_PXV.HTM) |
| 6 | Filipenses 4,8-9 | [Filipenses 4](https://www.vatican.va/archive/ESL0506/_PZ8.HTM) |
| 7 | Romanos 5,3-5 | [Romanos 5](https://www.vatican.va/archive/ESL0506/_PXO.HTM) |
| 8 | Mateo 5,9 | [Mateo 5](https://www.vatican.va/archive/ESL0506/_PUF.HTM) |
| 9 | Hebreos 12,1-3 | [Hebreos 12](https://www.vatican.va/archive/ESL0506/_P10A.HTM) |

La edición electrónica consultada identifica expresamente la traducción como *El libro del Pueblo de Dios*, Biblia (traducción argentina), 1990. La consulta en el archivo de la Santa Sede no implica autorización de reproducción; los derechos de las citas siguen pendientes.

## 4. Intenciones generales del JSON y su separación

El arreglo raíz `intentions[]` es la lista general de intenciones de la novena. No equivale a `days[n].intention` y no se asigna a los días por posición. Se conserva sin cambios y se transcribe aquí para trazabilidad:

1. Por la conversión de nuestros corazones y por quienes están alejados de Dios.
2. Por las familias, para que encuentren en la oración un camino de unidad y esperanza.
3. Por la paz del mundo y por quienes sufren las consecuencias de la guerra y la violencia.
4. Por los enfermos y por quienes los acompañan.
5. Por los niños y jóvenes, para que crezcan en la fe y el bien.
6. Por los sacerdotes, religiosos y religiosas, y por las vocaciones cristianas.
7. Por quienes han perdido la esperanza o atraviesan momentos de angustia.
8. Por nuestros familiares y amigos difuntos, confiándolos a la misericordia de Dios.
9. Por nuestras intenciones personales y para que aprendamos a vivir con una fe perseverante.

Las intenciones diarias vigentes se copian de `days[n].intention` en la matriz. Las intenciones alternativas de esta propuesta se presentan aparte para aprobación y no sustituyen el JSON.

---

## 5. Propuesta editorial de las nueve jornadas

### Día 1. Oración — Aprender a orar con confianza

**Lectura y reflexión del día**

> «perdona nuestros pecados, porque también nosotros perdonamos a aquellos que nos ofenden»

*Procedencia:* Evangelio según san Lucas 11,1-4, *El libro del Pueblo de Dios* (1990).  
*Localizador:* Lucas 11,4.  
*Fuente:* https://www.vatican.va/archive/ESL0506/_PVT.HTM  
*Relevancia:* Jesús enseña a sus discípulos a orar y ofrece el contenido básico de una relación filial con el Padre; el perdón recibido y ofrecido es parte de esa oración.

**Reflexión original**

Los discípulos no piden una fórmula para repetir sin pensar: desean aprender de Jesús una relación confiada con el Padre. La oración cristiana ordena los deseos, nos enseña a pedir el pan, a reconocer el perdón recibido y a ofrecerlo a los demás. En Fátima, la invitación a rezar debe llevarnos a una vida más cercana al Evangelio y no a una repetición vacía.

**Para meditar**

¿En qué momento del día mi atención se dispersa y qué pausa breve puedo dedicar al encuentro con Dios?

**Intención del día propuesta**

Por quienes desean volver a la oración y no encuentran tiempo, silencio o constancia, para que descubran un camino sencillo de encuentro con Dios.

**Compromiso del día**

Reserva hoy un momento concreto para una oración pausada; si rezas el Rosario, medita un misterio centrado en Cristo.

**Estado documental y jurídico:** lectura bíblica cotejada; derechos de la traducción pendientes de evaluación.

### Día 2. Conversión — Dejar que Dios transforme el corazón

**Lectura y reflexión del día**

> «Conviértanse y crean en la Buena Noticia»

*Procedencia:* Evangelio según san Marcos 1,14-15, *El libro del Pueblo de Dios* (1990).  
*Localizador:* Marcos 1,15.  
*Fuente:* https://www.vatican.va/archive/ESL0506/_PV3.HTM  
*Relevancia:* El anuncio inicial de Jesús une la llegada del Reino con la conversión y la fe en la Buena Noticia.

**Reflexión original**

La llamada de Jesús no conduce a la culpa estéril ni al miedo, sino a volver la vida hacia Dios y confiar en el Evangelio. Convertirse implica reconocer aquello que nos aparta del bien, pedir ayuda cuando hace falta y elegir un paso concreto de cambio. El mensaje de Fátima debe leerse desde esta llamada de Cristo, no como curiosidad sobre el futuro ni como amenaza.

**Para meditar**

¿Qué actitud o decisión necesita convertirse hoy en un paso verificable hacia el bien?

**Intención del día propuesta**

Por quienes necesitan reconciliarse con Dios y con otras personas, para que puedan reconocer el daño, pedir perdón y comenzar de nuevo.

**Compromiso del día**

Reconoce hoy una conducta que necesita cambiar y da un primer paso prudente hacia la reconciliación.

**Estado documental y jurídico:** lectura bíblica cotejada; derechos de la traducción pendientes de evaluación.

### Día 3. Rosario — Contemplar a Cristo con María

**Lectura y reflexión del día**

> «La oración del Rosario tiene su modelo precisamente en María»

*Procedencia:* Benedicto XVI, Audiencia general, 28 de diciembre de 2011, «La oración y la Sagrada Familia de Nazaret».  
*Localizador:* apartado sobre la contemplación de Cristo y la oración del Rosario.  
*Fuente:* https://www.vatican.va/content/benedict-xvi/es/audiences/2011/documents/hf_ben-xvi_aud_20111228.html  
*Relevancia:* El Papa explica que María es modelo de contemplación de Cristo y relaciona expresamente el Rosario con la meditación de sus misterios.

**Reflexión original**

Contemplar con María no significa detenerse en ella como fin: su mirada permanece en Cristo. El Rosario reúne la repetición de la oración y la meditación de los misterios evangélicos. Cuando se reza con atención, ayuda a recordar la vida de Jesús y a traducirla en decisiones de servicio, paciencia y caridad.

**Para meditar**

¿Qué misterio de la vida de Jesús necesito contemplar hoy para imitarlo en una situación concreta?

**Intención del día propuesta**

Por las familias y comunidades que rezan el Rosario, para que la contemplación de Cristo las impulse a servir y acompañar.

**Compromiso del día**

Reza hoy un misterio del Rosario y conviértelo en un gesto concreto de servicio.

**Estado documental y jurídico:** fuente pontificia primaria cotejada; derechos pendientes de evaluación.

### Día 4. Penitencia — Ofrecer el sacrificio con amor

**Lectura y reflexión del día**

> «Es un mensaje centrado en la oración, en la penitencia y en la conversión»

*Procedencia:* Benedicto XVI, Audiencia general, 19 de mayo de 2010, durante el viaje apostólico a Portugal.  
*Localizador:* párrafo sobre el mensaje de Fátima.  
*Fuente:* https://www.vatican.va/content/benedict-xvi/es/audiences/2010/documents/hf_ben-xvi_aud_20100519.html  
*Relevancia:* El Papa sintetiza el mensaje de Fátima como llamado a la oración, penitencia y conversión, en dirección al Evangelio y a la esperanza.

**Reflexión original**

La penitencia cristiana no es castigo autoimpuesto ni búsqueda del dolor. Es conversión del corazón, renuncia libre a lo que nos aparta del bien y reparación concreta del daño. Benedicto XVI sitúa el mensaje de Fátima dentro de la oración, la penitencia y la conversión, siempre en dirección al Evangelio y a la esperanza.

**Para meditar**

¿Qué renuncia libre y prudente puede ayudarme a dejar una conducta que daña mi relación con Dios o con los demás?

**Intención del día propuesta**

Por quienes desean cambiar de vida y por quienes necesitan sanar las consecuencias del mal recibido, para que encuentren misericordia y apoyo.

**Compromiso del día**

Elige una renuncia libre, saludable y proporcionada que te ayude a corregir un hábito y hacer el bien.

**Estado documental y jurídico:** fuente pontificia primaria cotejada; derechos pendientes de evaluación.

### Día 5. Reparación — Responder al mal con amor

**Lectura y reflexión del día**

> «tiene el poder de conseguir el perdón y de procurar la reparación»

*Procedencia:* San Juan Pablo II, Acto de consagración del mundo al Corazón Inmaculado de María, 25 de marzo de 1984, reproducido en *El mensaje de Fátima* (2000).  
*Localizador:* párrafo que comienza «He aquí que, encontrándonos hoy ante ti...», sección sobre el acto de consagración.  
*Fuente:* https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_con_cfaith_doc_20000626_message-fatima_sp.html  
*Relevancia:* El texto del Papa vincula la reparación con la consagración redentora de Cristo y evita presentarla como práctica mágica o autosuficiente.

**Reflexión original**

La reparación cristiana no pretende completar la obra de Cristo ni comprar el favor de Dios. Nace de la misericordia recibida y se expresa en reconocer el daño, buscar la verdad, pedir perdón y restituir lo que sea posible. La consagración de Juan Pablo II presenta esta reparación dentro de la unión con Cristo y de la responsabilidad por el mundo.

**Para meditar**

¿Qué daño puedo reconocer y qué acción reparadora está realmente a mi alcance?

**Intención del día propuesta**

Por quienes han sufrido injusticias y por quienes deben reparar el daño causado, para que haya verdad, justicia y reconciliación.

**Compromiso del día**

Si has causado un daño, reconoce tu responsabilidad y realiza un paso concreto para repararlo, respetando a la persona afectada.

**Estado documental y jurídico:** texto pontificio reproducido en una publicación de la Santa Sede; derechos pendientes de evaluación.

### Día 6. Inmaculado Corazón — Guardar a Dios en el corazón

**Lectura y reflexión del día**

> «El Corazón Inmaculado es icono de los designios de misericordia que Dios tiene sobre su pueblo»

*Procedencia:* Santuario de Fátima, página institucional «Corazón Inmaculado».  
*Localizador:* sección principal, párrafo sobre la centralidad de Dios y la misericordia.  
*Fuente:* https://www.fatima.pt/es/pages/palabra-clave-corazon-inmaculado-  
*Relevancia:* La página del Santuario explica el Corazón Inmaculado como camino hacia Dios, centralidad de la misericordia y llamada a dejarse convertir.

**Reflexión original**

En el lenguaje bíblico, el corazón expresa el centro de la persona: pensamiento, voluntad y afectos. La explicación del Santuario presenta el Corazón Inmaculado como signo de una vida orientada a Dios y abierta a su misericordia. La devoción no es un amuleto ni sustituye a Cristo; invita a aprender de María una respuesta interior coherente con el Evangelio.

**Para meditar**

¿Qué decisión puede expresar hoy un corazón más unificado y disponible a la voluntad de Dios?

**Intención del día propuesta**

Por quienes buscan unidad interior y fidelidad a Dios, especialmente quienes atraviesan decisiones o conflictos que los dividen.

**Compromiso del día**

Haz un examen sincero de tus decisiones y elige una que exprese mayor coherencia con el Evangelio.

**Estado documental y jurídico:** página institucional cotejada; el Santuario indica que sus contenidos están sujetos a licencia. Se requiere revisar condiciones y permiso.

### Día 7. Esperanza — Confiar en medio de las dificultades

**Lectura y reflexión del día**

> «la esperanza no quedará defraudada»

*Procedencia:* Carta a los Romanos 5,3-5, *El libro del Pueblo de Dios* (1990).  
*Localizador:* Romanos 5,5.  
*Fuente:* https://www.vatican.va/archive/ESL0506/_PXO.HTM  
*Relevancia:* El pasaje enlaza tribulación, constancia, esperanza y amor de Dios; sustenta el tema sin negar el sufrimiento ni prometer su desaparición.

**Reflexión original**

La esperanza cristiana no niega el sufrimiento ni promete que toda dificultad desaparecerá pronto. Pablo la vincula con la perseverancia y con el amor de Dios derramado en nuestros corazones. La esperanza de Fátima solo puede vivirse de modo cristiano cuando nos acerca a Jesús y nos hace capaces de acompañar a quienes atraviesan pruebas.

**Para meditar**

¿A quién puedo acompañar hoy para que no enfrente su sufrimiento en soledad?

**Intención del día propuesta**

Por quienes viven enfermedad, duelo, pobreza o incertidumbre, para que reciban apoyo real y una esperanza que no los deje solos.

**Compromiso del día**

Contacta hoy a alguien que atraviesa una dificultad y ofrécele escucha o ayuda concreta, sin imponer explicaciones.

**Estado documental y jurídico:** lectura bíblica cotejada; derechos de la traducción pendientes de evaluación.

### Día 8. Paz — Ser constructores de paz

**Lectura y reflexión del día**

> «alabo a Cristo, nuestra paz, y le imploro para el mundo la concordia entre todos los pueblos»

*Procedencia:* Papa Francisco, Oración a la Virgen de Fátima durante la visita a la Capilla de las Apariciones, 12 de mayo de 2017.  
*Localizador:* estrofa «Peregrino de la Paz».  
*Fuente:* https://www.vatican.va/content/francesco/es/prayers/documents/papa-francesco_preghiere_20170512_fatima.html  
*Relevancia:* La oración fue pronunciada en Fátima y pide expresamente a Cristo la concordia entre los pueblos, en relación directa con la jornada por la paz.

**Reflexión original**

La paz evangélica no consiste solo en evitar discusiones: requiere justicia, escucha y decisiones que protejan la dignidad humana. En su oración en la Capilla de las Apariciones, Francisco dirige la súplica a Cristo, nuestra paz, y pide concordia entre los pueblos. La oración debe traducirse también en palabras y acciones que desarmen la hostilidad.

**Para meditar**

¿Qué conversación o conflicto puedo orientar hacia la concordia sin renunciar a la verdad y la justicia?

**Intención del día propuesta**

Por los pueblos en guerra, las víctimas de la violencia y quienes trabajan por la concordia, para que se abran caminos de justicia y paz.

**Compromiso del día**

Contribuye hoy a la paz en una situación cercana mediante una palabra respetuosa, escucha y una acción justa.

**Estado documental y jurídico:** oración pontificia primaria cotejada; derechos pendientes de evaluación.

### Día 9. Perseverancia — Caminar con esperanza hacia Cristo

**Lectura y reflexión del día**

> «Una esperanza que nos sostenga siempre, hasta el último suspiro»

*Procedencia:* Papa Francisco, Homilía en la Santa Misa y canonización de san Francisco y santa Jacinta Marto, Fátima, 13 de mayo de 2017.  
*Localizador:* párrafo sobre la esperanza que sostiene la vida.  
*Fuente:* https://www.vatican.va/content/francesco/es/homilies/2017/documents/papa-francesco_20170513_omelia-pellegrinaggio-fatima.html  
*Relevancia:* La homilía del centenario relaciona la esperanza con Cristo y con la fidelidad sostenida hasta el final; es un cierre propio del itinerario.

**Reflexión original**

El cierre de la novena no termina el camino. En Fátima, Francisco recuerda que la esperanza cristiana se apoya en Jesús y debe sostener la vida entera. La devoción solo da fruto cuando continúa en la oración, la conversión, la caridad y el trabajo por la paz; no cuando alimenta curiosidad por secretos o temor a predicciones.

**Para meditar**

¿Qué elección cotidiana me ayudará a permanecer junto a Cristo cuando termine esta novena?

**Intención del día propuesta**

Por quienes han terminado esta novena y por quienes buscan perseverar en la fe, para que sostengan en la vida diaria la oración, la caridad y la paz.

**Compromiso del día**

Escribe un compromiso realista de oración, caridad o reconciliación y fija cuándo lo revisarás dentro de cuatro semanas.

**Estado documental y jurídico:** homilía pontificia primaria cotejada; derechos pendientes de evaluación.

---

## 6. Cotejo semántico transversal

Se compararon las nueve propuestas con las otras 1.062 jornadas de la matriz maestra, mediante coincidencia literal y similitud léxica Jaccard sobre citas, reflexiones, preguntas e intenciones. No se encontraron duplicados literales exactos en los cuatro campos revisados.

Los máximos de similitud observados fueron:

| Campo | Máximo | Par más cercano |
|---|---:|---|
| Cita | 0,222 | Carmen 79, día 1 |
| Reflexión | 0,192 | San Francisco de Asís 5, día 6 |
| Pregunta | 0,333 | Santa Clara de Asís 48, día 4 |
| Intención propuesta | 0,364 | San José Sánchez del Río 34, día 5 |

Todos quedan por debajo del umbral de revisión léxica 0,45. Este filtro es una ayuda para detectar proximidades textuales; no demuestra por sí solo ausencia absoluta de similitud semántica. Se requiere lectura humana final de los pares temáticamente cercanos.

Los localizadores documentales propuestos para las nueve jornadas no presentan coincidencias exactas con localizadores ya registrados en otras novenas.

## 7. Estado de verificación, derechos e integración

- 9/9 fuentes de lectura/reflexión verificadas documentalmente.
- 9/9 referencias bíblicas vigentes cotejadas en *El libro del Pueblo de Dios* (1990).
- 9/9 registros con `revision_editorial=propuesta_en_revision`.
- 9/9 registros con `estado_derechos=cita_por_evaluar`.
- 9/9 registros con `integracion_app=no_integrada`.
- Las reflexiones, preguntas, intenciones alternativas y compromisos son textos originales de esta propuesta; no se copian de una novena externa.
- No se modificó el JSON de aplicación ni el registro `fuentes.json`.

La consulta pública de un documento pontificio o institucional no equivale a licencia de reproducción. La traducción bíblica de 1990, los textos pontificios contemporáneos y el contenido del Santuario de Fátima requieren una revisión jurídica transversal antes de cualquier integración o publicación.

## 8. Observaciones técnicas y de contenido

- Las nueve intenciones diarias de la matriz reproducen literalmente `days[n].intention`; el arreglo raíz `intentions[]` se conserva como bloque general independiente.
- Las lecturas bíblicas existentes se mantienen. No se cambió ningún pasaje del JSON.
- El día 4 conserva la idea de sacrificio, pero la reflexión propuesta aclara que la penitencia no es búsqueda del dolor ni práctica dañina.
- El día 5 distingue la reparación cristiana de la idea de completar la obra redentora de Cristo.
- El día 6 evita una interpretación mágica del Corazón Inmaculado.
- El día 7 conserva la referencia histórica a la enfermedad de Francisco y Jacinta en 1918, pero recomienda indicar en una futura revisión biográfica sus fechas de muerte diferenciadas: Francisco, 04-04-1919; Jacinta, 20-02-1920.
- El día 9 evita presentar Fátima como fuente de predicciones o como motivo de temor escatológico.

## 9. Decisión solicitada y restricciones

Esta es una **propuesta editorial integral pendiente de aprobación global del usuario**. La matriz conserva las nueve jornadas como `propuesta_en_revision`. La aprobación editorial, cuando se reciba, deberá registrarse en las nueve filas.

No modificar `data/virgen-de-fatima.json`, no integrar contenido en la PWA y no fusionar el PR #246. La revisión jurídica transversal continúa siendo obligatoria antes de integrar o publicar. La resolución de incidencias técnicas de renderizado y QA también debe preceder a cualquier integración.



## 10. Auditoría de la estructura actual del JSON y de la presentación en la PWA

- En los nueve objetos `days[]`, el campo `reflection` vigente contiene una pregunta de meditación breve, no una reflexión desarrollada. La propuesta separa correctamente la reflexión original y la pregunta «Para meditar»; este ajuste editorial no se integra en el JSON durante esta fase.
- El campo `action` vigente contiene el compromiso o acción diaria. La propuesta ofrece compromisos más concretos y verificables, pero el contenido publicado no se reemplaza hasta contar con autorización expresa de integración.
- El arreglo raíz `intentions[]` es la lista general de intenciones y permanece separado de `days[n].intention`, que es la intención mostrada en la jornada. La matriz conserva el campo diario literal del JSON y registra la alternativa editorial por separado.
- Se verificó una incidencia técnica que afecta también a Fátima: `js/render/novena/dia.js` consulta `dia.intention?.text`, pero `days[n].intention` en `data/virgen-de-fatima.json` es texto simple. Con el contrato actual, la intención diaria no se presenta por esa condición. No se modificó el JSON ni el renderizador. Debe decidirse y autorizarse una corrección compatible y ejecutar pruebas de regresión antes de integrar.
- El resto de los bloques `learning` y `life` del JSON conserva contenido educativo e histórico que no se modifica en esta auditoría. Sus datos principales fueron contrastados con la cronología y la documentación del Santuario de Fátima; las propuestas de lectura/reflexión no sustituyen esos bloques.



## 11. Registro de aprobación editorial global

**Aprobación:** el usuario aprobó globalmente la propuesta integral de Nuestra Señora de Fátima el 2027-01-01. La aprobación comprende las nueve jornadas de la novena 80, en su versión registrada en esta propuesta.

- Las nueve filas de `matriz-lecturas.csv` quedaron en `revision_editorial=aprobada_por_usuario` en un mismo commit.
- Se conserva `verificacion_documental=verificada` en las nueve filas.
- Se conserva `estado_derechos=cita_por_evaluar` en las nueve filas; la aprobación editorial no resuelve derechos de reproducción.
- Se conserva `integracion_app=no_integrada` en las nueve filas; no se modificó el JSON ni se autorizó integración, publicación o fusión.
- El arreglo raíz `intentions[]` y los nueve campos diarios del JSON permanecen intactos.
- La aprobación no elimina los pendientes técnicos del renderizador ni la revisión jurídica transversal descritos en esta propuesta y en `ESTADO-ACTUAL.md`.
