# Propuesta editorial integral — Nuestra Señora de Suyapa (novena 85)

**Fecha de auditoría:** 2027-01-01  
**Estado:** aprobada globalmente por el usuario el 2027-01-01.  
**Repositorio:** `Pepealdana/Amigos_del_cielo_PWA`  
**Rama:** `audit/lecturas-diarias-matriz-base`  
**Catálogo:** `data/catalog/maria.json`, posición 8 del catálogo mariano; novena 85 del inventario general, inmediatamente después de Coromoto.  
**JSON vigente:** `data/virgen-de-suyapa.json`, SHA `c4f9fb5641ff130be81cb95bcfc4fb2c91f9008c`; leído íntegramente y sin cambios.  
**Matriz:** nueve filas documentadas; propuesta no aprobada.  
**Derechos:** `cita_por_evaluar` en las nueve jornadas.  
**Integración PWA:** `no_integrada`.

---

## 1. Diagnóstico del JSON y progresión espiritual

El JSON contiene nueve jornadas. La matriz conserva exactamente el tema, el título y la intención diaria de `days[n]`; no sustituye estas intenciones por el arreglo raíz `intentions[]`.

| Día | Tema | Título | Intención vigente |
|---:|---|---|---|
| 1 | Fe | Confiar en Dios | Por quienes atraviesan dudas o dificultades de fe. |
| 2 | Misericordia | Acoger el amor de Dios | Por enfermos, personas solas y quienes necesitan experimentar misericordia. |
| 3 | Familia | Cuidar el hogar | Por las familias, especialmente las que viven enfermedad, separación o conflictos. |
| 4 | Unidad | Construir fraternidad | Por la unidad de las familias, comunidades y del pueblo hondureño. |
| 5 | Esperanza | Permanecer firmes en la dificultad | Por quienes viven enfermedad, pobreza, duelo o incertidumbre. |
| 6 | Caridad | Servir a los demás | Por quienes sirven a la Iglesia y acompañan a personas vulnerables. |
| 7 | Evangelización | Llevar a Cristo a los demás | Por sacerdotes, religiosos, catequistas, misioneros y familias evangelizadoras. |
| 8 | Paz | Ser instrumentos de reconciliación | Por Honduras y por todos los lugares donde existen violencia, división o conflicto. |
| 9 | Entrega | Caminar siempre hacia Cristo | Por todas las intenciones presentadas durante esta novena y por Honduras. |

### Hilo conductor

La novena comienza con la fe y la misericordia, pasa por la vida familiar y la unidad comunitaria, sostiene la esperanza en la dificultad, concreta la caridad en el servicio, abre la misión evangelizadora y concluye con una entrega que debe continuar después de la novena.

### Solapamiento de intenciones

- **Días 6 y 7:** la intención del día 6 («Por quienes sirven a la Iglesia y acompañan a personas vulnerables») se solapa con la del día 7, que nombra ministros, catequistas, misioneros y familias evangelizadoras. Se conserva la intención publicada del día 6, pero se propone como alternativa editorial: «Por quienes comparten sus dones y recursos para atender necesidades concretas.». La propuesta no cambia el JSON.
- Los días 2 y 6 distinguen misericordia recibida y perdón (d2) de caridad como hospitalidad y servicio con los dones (d6).
- Los días 4 y 8 distinguen la fraternidad y comunión entre comunidades (d4) de la construcción de paz frente a violencia, agresión y conflictos (d8).
- La intención vigente del día 6 se conserva literalmente en la matriz para mantener la correspondencia con el JSON. La alternativa requiere aprobación antes de cualquier cambio publicado.

## 2. Historia y precisión documental

1. **Tradición de 1747.** San Juan Pablo II, en el Ángelus del 5 de julio de 1992, sitúa en 1747 el hallazgo de una pequeña imagen de la Virgen de la Concepción cerca de la aldea de Suyapa. El Papa indica que el hecho fue considerado milagroso por la comunidad y que se levantó una ermita que se convirtió en centro de piedad popular. Se presenta como tradición eclesial, no como un hecho probado por metodología histórica independiente. El texto pontificio no identifica al labrador por su nombre; por rigor, la propuesta no fija como hecho histórico los nombres que aparecen en versiones posteriores.  
   Fuente primaria: https://www.vatican.va/content/john-paul-ii/es/angelus/1992/documents/hf_jp-ii_ang_19920705.html
2. **Patronazgo pontificio.** El breve de Pío XII publicado en *Acta Apostolicae Sedis*, vol. 45 (1953), pp. 782-783, fechado el **25 de abril de 1953**, elige a Nuestra Señora de Suyapa como Patrona principal ante Dios de toda la República de Honduras. El documento primario resuelve la cronología del patronazgo.  
   Fuente primaria: https://www.vatican.va/archive/aas/documents/AAS-45-1953-ocr.pdf#page=783
3. **Corrección factual pendiente en el JSON.** El campo `history.extended` del JSON atribuye a Pío XI la declaración del patronazgo en 1925. Esa afirmación no coincide con el breve pontificio primario de Pío XII del 25 de abril de 1953. La documentación secundaria consultada distingue un acto litúrgico anterior de la declaración del patronazgo. No se ha establecido aquí con fuente primaria independiente el contenido exacto del acto de 1925; por tanto, no se debe afirmar que Pío XI declaró Patrona a Suyapa en ese año. Se registra esta discrepancia para una corrección futura autorizada. **El JSON no se modifica durante esta auditoría.**
4. **Peregrinación pontificia de 1983.** San Juan Pablo II peregrinó al santuario el 8 de marzo de 1983. En su homilía identificó a Suyapa como Patrona de Honduras y Madre de quienes profesan la fe en Jesucristo; desarrolló su significado para la comunión, la dignidad humana, la caridad y la evangelización.  
   Fuente primaria: https://www.vatican.va/content/john-paul-ii/es/homilies/1983/documents/hf_jp-ii_hom_19830308_tegucigalpa.html
5. **Fiesta y rango litúrgico.** El misal de la solemnidad reproduce el Calendario Litúrgico 2019 de la Comisión Nacional de Liturgia de Honduras (CONALITH), que establece el 3 de febrero como Solemnidad de Nuestra Señora de Suyapa en Honduras. El rango es propio del calendario hondureño; no se presenta como solemnidad universal.  
   Fuente: https://suyapamedios.hn/wp-content/uploads/2022/02/Misal-Nuestra-Se%C3%B1ora-de-Suyapa.pdf#page=9
6. **Día festivo civil.** El Decreto hondureño 188-2012 declara el 3 de febrero día festivo nacional. Es un acto civil y no la fuente del rango litúrgico.  
   Fuente: https://www.tsc.gob.hn/web/leyes/Decreto%20188-2012-dia-virgen-de-suyapa.pdf#page=1

**Criterio de rigor:** la tradición del hallazgo se identifica como tal. Se evita convertir relatos variables sobre el hallazgo en hechos probados, confundir un acto litúrgico con el patronazgo pontificio o extender la solemnidad particular hondureña al calendario universal.

## 3. Propuesta editorial de las nueve jornadas

Las frases identificadas como paráfrasis son redacción editorial original y no palabras literales de los autores. Las referencias bíblicas se cotejaron en *El libro del Pueblo de Dios* (traducción argentina, 1990), consultado en Vatican.va.

### Día 1. Fe — Confiar en Dios

**Lectura y reflexión del día**

Paráfrasis editorial original: san Juan Pablo II recuerda que la tradición de Suyapa se remonta a 1747 y que la veneración popular transformó el lugar en un centro de peregrinación mariana para Honduras y Centroamérica.

*Procedencia:* San Juan Pablo II, Ángelus, 5-07-1992, n. 1.  
*Localizador:* 5 de julio de 1992, n. 1  
*Edición:* Texto oficial de la Santa Sede  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/angelus/1992/documents/hf_jp-ii_ang_19920705.html

**Reflexión original**

La historia de una devoción puede ayudarnos a reconocer cómo la fe se transmite y se hace vida en un pueblo. Pero la confianza cristiana no depende del tamaño de una imagen ni de esperar hechos extraordinarios: nace del encuentro con Dios y se expresa en la oración, la esperanza y las obras. La tradición de Suyapa invita a los hondureños a cuidar esa fe y a orientarla siempre hacia Jesucristo.

**Para meditar**

¿Qué experiencia de fe necesito cuidar para que mi confianza en Dios se traduzca en decisiones concretas?

**Intención del día vigente en el JSON**

Por quienes atraviesan dudas o dificultades de fe.

**Compromiso del día**

Dedica un momento a la oración y realiza una acción coherente con la fe que profesas.

---

### Día 2. Misericordia — Acoger el amor de Dios

**Lectura y reflexión del día**

Paráfrasis editorial original de Lucas 6,36-38: Jesús invita a reproducir la misericordia del Padre, renunciando al juicio condenatorio, ofreciendo perdón y dando con generosidad.

*Procedencia:* Evangelio según san Lucas 6,36-38; El libro del Pueblo de Dios (1990).  
*Localizador:* Capítulo 6, versículos 36-38  
*Edición:* El libro del Pueblo de Dios, traducción argentina, 1990  
*Fuente:* https://www.vatican.va/archive/ESL0506/_PVO.HTM

**Reflexión original**

La misericordia no consiste en negar el daño ni en permitir que continúe una injusticia. Consiste en evitar la condena precipitada, reconocer la dignidad de cada persona y buscar respuestas que unan verdad y compasión. Quien ha recibido el perdón de Dios puede aprender a perdonar y a ofrecer ayuda sin humillar.

**Para meditar**

¿A quién necesito mirar hoy con más compasión, sin ocultar la verdad ni justificar el daño?

**Intención del día vigente en el JSON**

Por enfermos, personas solas y quienes necesitan experimentar misericordia.

**Compromiso del día**

Evita una crítica hiriente y ofrece a alguien una respuesta concreta de comprensión o ayuda.

---

### Día 3. Familia — Cuidar el hogar

**Lectura y reflexión del día**

Paráfrasis editorial original de Colosenses 3,18-21: Pablo exhorta a los miembros del hogar a vivir sus relaciones con responsabilidad y respeto, y advierte a los padres que no exasperen a sus hijos.

*Procedencia:* Carta a los Colosenses 3,18-21; El libro del Pueblo de Dios (1990).  
*Localizador:* Capítulo 3, versículos 18-21  
*Edición:* El libro del Pueblo de Dios, traducción argentina, 1990  
*Fuente:* https://www.vatican.va/archive/ESL0506/_PZB.HTM

**Reflexión original**

La vida familiar no se construye con imposiciones ni con silencios forzados. Cada integrante necesita ser escuchado y tratado con dignidad. La lectura invita a revisar las responsabilidades dentro del hogar y a rechazar toda forma de maltrato; la fe debe hacer de la casa un espacio de cuidado, no de temor.

**Para meditar**

¿Qué cambio en mi manera de tratar a mi familia ayudaría a que nuestro hogar sea más respetuoso y seguro?

**Intención del día vigente en el JSON**

Por las familias, especialmente las que viven enfermedad, separación o conflictos.

**Compromiso del día**

Escucha sin interrumpir a un miembro de tu familia y asume una tarea concreta que alivie su carga.

---

### Día 4. Unidad — Construir fraternidad

**Lectura y reflexión del día**

Paráfrasis editorial original: san Juan Pablo II presenta a María como vínculo de comunión que reúne a los creyentes por encima de sus diferencias y los llama a formar una sola familia en Cristo, con especial atención a quienes más sufren.

*Procedencia:* San Juan Pablo II, Homilía en el Santuario de Nuestra Señora de Suyapa, Tegucigalpa, 8-03-1983, n. 3.  
*Localizador:* 8 de marzo de 1983, n. 3  
*Edición:* Texto oficial de la Santa Sede  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/homilies/1983/documents/hf_jp-ii_hom_19830308_tegucigalpa.html

**Reflexión original**

La unidad no exige que todos piensen igual ni que oculten sus diferencias. Se hace posible cuando las personas se reconocen como hermanos, escuchan con respeto y buscan el bien común. La devoción a Suyapa puede ser un punto de encuentro para Honduras si se traduce en solidaridad concreta, especialmente con quienes viven exclusión o sufrimiento.

**Para meditar**

¿Qué diferencia puedo aprender a tratar con respeto para contribuir a una convivencia más fraterna?

**Intención del día vigente en el JSON**

Por la unidad de las familias, comunidades y del pueblo hondureño.

**Compromiso del día**

Busca un gesto de colaboración con alguien de otra comunidad, generación o manera de pensar.

---

### Día 5. Esperanza — Permanecer firmes en la dificultad

**Lectura y reflexión del día**

Paráfrasis editorial original de Romanos 8,24-27: la esperanza cristiana se orienta hacia lo que aún no vemos y enseña a esperar con perseverancia, mientras el Espíritu viene en ayuda de nuestra debilidad.

*Procedencia:* Carta a los Romanos 8,24-27; El libro del Pueblo de Dios (1990).  
*Localizador:* Capítulo 8, versículos 24-27  
*Edición:* El libro del Pueblo de Dios, traducción argentina, 1990  
*Fuente:* https://www.vatican.va/archive/ESL0506/_PXR.HTM

**Reflexión original**

Esperar en Dios no significa negar la gravedad de una enfermedad, una pérdida o una crisis. Significa reconocer nuestros límites, buscar ayuda y perseverar en el bien posible. Incluso cuando no sabemos cómo orar, la fe nos recuerda que no estamos abandonados y que el Espíritu sostiene nuestra debilidad.

**Para meditar**

¿Qué puedo seguir haciendo con esperanza mientras atravieso una situación que todavía no tiene solución?

**Intención del día vigente en el JSON**

Por quienes viven enfermedad, pobreza, duelo o incertidumbre.

**Compromiso del día**

Pide acompañamiento cuando lo necesites y ofrece presencia a alguien que esté viviendo una dificultad.

---

### Día 6. Caridad — Servir a los demás

**Lectura y reflexión del día**

Paráfrasis editorial original de 1 Pedro 4,8-10: la comunidad cristiana está llamada a amarse, practicar la hospitalidad y poner sus dones al servicio de los demás.

*Procedencia:* Primera carta de Pedro 4,8-10; El libro del Pueblo de Dios (1990).  
*Localizador:* Capítulo 4, versículos 8-10  
*Edición:* El libro del Pueblo de Dios, traducción argentina, 1990  
*Fuente:* https://www.vatican.va/archive/ESL0506/_P10K.HTM

**Reflexión original**

La caridad no se mide solo por lo que sentimos, sino por la manera como ponemos nuestros dones al servicio de otros. A veces será compartir tiempo, escuchar, enseñar o ayudar con recursos. La hospitalidad cristiana acoge sin humillar y reconoce que cada persona tiene algo valioso que aportar.

**Para meditar**

¿Qué habilidad puedo compartir esta semana para apoyar a una persona o comunidad?

**Intención del día vigente en el JSON**

Por quienes sirven a la Iglesia y acompañan a personas vulnerables.

**Alternativa editorial recomendada (no integrada al JSON)**

Por quienes comparten sus dones y recursos para atender necesidades concretas.

**Compromiso del día**

Comparte un don, conocimiento, tiempo o recurso de manera concreta y respetuosa.

---

### Día 7. Evangelización — Llevar a Cristo a los demás

**Lectura y reflexión del día**

Paráfrasis editorial original: san Juan Pablo II pide que la Iglesia hondureña fortalezca el sentido de comunión y el ardor apostólico para que la nueva evangelización llegue a las personas, culturas y pueblos.

*Procedencia:* San Juan Pablo II, Ángelus, 5-07-1992, n. 3.  
*Localizador:* 5 de julio de 1992, n. 3  
*Edición:* Texto oficial de la Santa Sede  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/angelus/1992/documents/hf_jp-ii_ang_19920705.html

**Reflexión original**

Anunciar el Evangelio no es presionar ni descalificar a quien piensa distinto. Es ofrecer el testimonio de una vida coherente, compartir la esperanza de Cristo y escuchar a las personas en su realidad. La misión evangelizadora se fortalece cuando la comunidad vive la comunión y sirve, especialmente, a quienes están en los márgenes.

**Para meditar**

¿Qué conversación o gesto puede abrir un espacio para compartir la esperanza de Cristo con respeto?

**Intención del día vigente en el JSON**

Por sacerdotes, religiosos, catequistas, misioneros y familias evangelizadoras.

**Compromiso del día**

Comparte una palabra de esperanza acompañada de un gesto de servicio, respetando la libertad de la otra persona.

---

### Día 8. Paz — Ser instrumentos de reconciliación

**Lectura y reflexión del día**

Paráfrasis editorial original de 1 Tesalonicenses 5,14-18: Pablo anima a sostener a los débiles, tener paciencia, buscar siempre el bien, vivir en alegría, orar y dar gracias.

*Procedencia:* Primera carta a los Tesalonicenses 5,14-18; El libro del Pueblo de Dios (1990).  
*Localizador:* Capítulo 5, versículos 14-18  
*Edición:* El libro del Pueblo de Dios, traducción argentina, 1990  
*Fuente:* https://www.vatican.va/archive/ESL0506/_PZH.HTM

**Reflexión original**

La paz no consiste en evitar toda conversación difícil ni en exigir silencio a quien ha sufrido una injusticia. Requiere frenar la agresión, escuchar, proteger a las personas vulnerables y buscar caminos justos de reconciliación. La oración sostiene ese trabajo, pero no sustituye las decisiones que hacen posible una convivencia segura.

**Para meditar**

¿Qué respuesta pacífica y justa puedo elegir ante un conflicto que estoy viviendo?

**Intención del día vigente en el JSON**

Por Honduras y por todos los lugares donde existen violencia, división o conflicto.

**Compromiso del día**

Renuncia a una reacción agresiva y da un paso concreto para resolver un desacuerdo sin humillar ni amenazar.

---

### Día 9. Entrega — Caminar siempre hacia Cristo

**Lectura y reflexión del día**

Paráfrasis editorial original de Filipenses 2,1-5: Pablo exhorta a cultivar una misma disposición comunitaria, sin rivalidad ni vanagloria, y a mirar por el bien ajeno según el ejemplo de Cristo.

*Procedencia:* Carta a los Filipenses 2,1-5; El libro del Pueblo de Dios (1990).  
*Localizador:* Capítulo 2, versículos 1-5  
*Edición:* El libro del Pueblo de Dios, traducción argentina, 1990  
*Fuente:* https://www.vatican.va/archive/ESL0506/_PZ6.HTM

**Reflexión original**

Terminar una novena no significa cerrar el compromiso espiritual. La oración nos invita a revisar si buscamos solo nuestros intereses o si aprendemos a considerar también las necesidades de los demás. La entrega cristiana no es perder la dignidad ni permitir abusos: es elegir libremente el servicio, la humildad y la comunión que nacen de Cristo.

**Para meditar**

¿Qué decisión concreta puede mostrar que estoy poniendo el bien de los demás junto al mío?

**Intención del día vigente en el JSON**

Por todas las intenciones presentadas durante esta novena y por Honduras.

**Compromiso del día**

Elige un compromiso de servicio que puedas sostener durante las próximas semanas y concreta hoy el primer paso.


## 4. Fuentes bíblicas y control de repetición

| Día | Referencia | Localizador directo |
|---:|---|---|
| 2 | Lucas 6,36-38 | https://www.vatican.va/archive/ESL0506/_PVO.HTM |
| 3 | Colosenses 3,18-21 | https://www.vatican.va/archive/ESL0506/_PZB.HTM |
| 5 | Romanos 8,24-27 | https://www.vatican.va/archive/ESL0506/_PXR.HTM |
| 6 | 1 Pedro 4,8-10 | https://www.vatican.va/archive/ESL0506/_P10K.HTM |
| 8 | 1 Tesalonicenses 5,14-18 | https://www.vatican.va/archive/ESL0506/_PZH.HTM |
| 9 | Filipenses 2,1-5 | https://www.vatican.va/archive/ESL0506/_PZ6.HTM |

- Las seis referencias son distintas dentro de esta novena y no aparecen como localizadores exactos en las otras 1.062 jornadas de la matriz consultada.
- Se utilizaron dos documentos pontificios directamente vinculados a Suyapa: Ángelus de 1992 y homilía en el santuario de 1983. Los números citados son diferentes y se identifican con precisión.
- No se atribuyen palabras a la imagen, a la Virgen ni al labrador del relato.
- La literalidad de los pasajes bíblicos se cotejó con la edición indicada. Los textos incorporados en la matriz son paráfrasis editoriales originales.

## 5. Control transversal de similitudes

Se compararon las nueve jornadas con las otras 1.062 jornadas de la matriz mediante Jaccard léxico para reflexiones, preguntas, paráfrasis e intenciones. Este indicador detecta coincidencias de vocabulario; no es una conclusión automática de similitud semántica.

- Máximo Jaccard de reflexiones: 0.288 (día 4, frente a 70 beata-chiara-luce-badano d3).
- Máximo Jaccard de preguntas: 0.391 (día 9, frente a 30 santa-margarita-maria-alacoque d9).
- Máximo Jaccard de paráfrasis: 0.348 (día 5, frente a 54 santa-lucia-de-siracusa d9).
- Máximo Jaccard de intenciones vigentes: 1.000 (día 6, frente a 84 virgen-de-coromoto d6).
- Alternativa propuesta para intención d6: Jaccard máximo 0.267 frente a 73 beato-ceferino-namuncura d6; la intención vigente se conserva por fidelidad al JSON.

La pregunta del día 6 y la paráfrasis del día 9 se ajustaron después de detectar coincidencias léxicas elevadas. Se mantienen los máximos como alertas para revisión humana; no se afirma ausencia absoluta de semejanza semántica.

## 6. Derechos, integración y decisiones pendientes

- Las nueve jornadas se registran `verificacion_documental=verificada` y `revision_editorial=propuesta_en_revision`.
- Derechos: `cita_por_evaluar` en las nueve filas. Consultar Vatican.va o una fuente eclesial no concede automáticamente licencia de reproducción.
- Integración: `no_integrada`. No modificar JSON, `fuentes.json`, renderizadores ni otros archivos de aplicación sin autorización expresa.
- La alternativa de intención del día 6 requiere aprobación editorial antes de sustituir cualquier texto publicado.
- Se deja documentada una corrección histórica necesaria en `history.extended` del JSON, pero no se modifica el archivo en esta fase.
- Aprobación global del usuario registrada el 2027-01-01 en las nueve jornadas; derechos e integración permanecen pendientes.
- PR #246 permanece abierto como Draft; no fusionar ni cambiar su estado sin autorización.

## 7. Resultado del cotejo

- JSON leído íntegramente: nueve jornadas, SHA `c4f9fb5641ff130be81cb95bcfc4fb2c91f9008c`; sin cambios.
- Catálogo: posición 8 del catálogo mariano; novena 85 del inventario, inmediatamente después de Coromoto.
- Matriz: nueve filas documentadas; 207/207 campos obligatorios del esquema completados; vacíos: 0.
- Seis referencias bíblicas únicas en el bloque; ninguna coincide exactamente con las referencias bíblicas registradas en las otras novenas.
- Estados de Suyapa: 9/9 verificadas documentalmente; 9/9 propuestas en revisión; 9/9 derechos por evaluar; 9/9 no integradas.
- No se modificó ningún archivo JSON de la aplicación.
