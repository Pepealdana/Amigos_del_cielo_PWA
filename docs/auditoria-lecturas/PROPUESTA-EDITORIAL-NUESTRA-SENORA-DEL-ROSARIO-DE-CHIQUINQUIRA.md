# Propuesta editorial integral — Nuestra Señora del Rosario de Chiquinquirá (novena 83)

**Fecha de auditoría:** 2027-01-01  
**Estado:** aprobada globalmente por el usuario el 2027-01-01; derechos e integración pendientes.  
**Repositorio:** `Pepealdana/Amigos_del_cielo_PWA`  
**Rama:** `audit/lecturas-diarias-matriz-base`  
**Catálogo:** `data/catalog/maria.json`, posición 6 del catálogo mariano; novena 83 del inventario general.  
**JSON vigente:** `data/virgen-de-chiquinquira.json`, SHA `205953631f5926f723c187c35de1ce5811ec80dc`; sin cambios.  
**Matriz:** nueve filas existentes, previamente vacías; se documentan con esta auditoría.  
**Derechos:** por evaluar individualmente; consulta pública no equivale a licencia de reproducción.  
**Integración PWA:** no integrada.

---

## 1. Diagnóstico y alcance

Se confirmó el orden en el catálogo maestro: después de Nuestra Señora de Luján (82) sigue Nuestra Señora del Rosario de Chiquinquirá (83). El JSON vigente contiene nueve jornadas y es la fuente de verdad para temas, títulos e intenciones.

### Cotejo exacto del JSON

| Día | Tema | Título | Intención vigente |
|---:|---|---|---|
| 1 | Fe | Creer y confiar en Dios | Por quienes atraviesan una crisis de fe o necesitan recuperar la esperanza. |
| 2 | Rosario | Contemplar a Cristo con María | Por las familias que rezan el Rosario y por quienes desean aprender a orar. |
| 3 | Esperanza | Permanecer firmes en la dificultad | Por enfermos, familias en crisis y personas que viven situaciones de incertidumbre. |
| 4 | Unidad | Construir comunión | Por la unidad de las familias, comunidades y de todo el pueblo colombiano. |
| 5 | Paz | Ser instrumentos de reconciliación | Por Colombia y por todos los lugares donde existen violencia, división o conflicto. |
| 6 | Servicio | Servir a los demás | Por quienes trabajan al servicio de la Iglesia y por quienes ayudan a personas vulnerables. |
| 7 | Familia | Cuidar el hogar | Por las familias, especialmente aquellas que viven enfermedad, pobreza, separación o conflictos. |
| 8 | Evangelización | Llevar a Cristo a los demás | Por sacerdotes, religiosos, catequistas, misioneros y familias evangelizadoras. |
| 9 | Entrega | Caminar siempre hacia Cristo | Por todas las intenciones presentadas durante esta novena y por Colombia. |

Los nueve temas, títulos e intenciones se transcriben desde `days[n].theme`, `days[n].title` y `days[n].intention.text`. No se confunden con el arreglo general `intentions[]`. No se modifica el JSON.

### Hallazgos del diagnóstico

- La novena tiene una progresión coherente: fe personal, oración del Rosario, esperanza, comunión, paz, servicio, vida familiar, misión evangelizadora y entrega.
- Los temas de unidad y paz se relacionan, pero no son idénticos: el día 4 aborda la comunión y diversidad de dones en la comunidad; el día 5 trata la paz social vinculada a justicia y reconciliación.
- Servicio y evangelización también se distinguen: el día 6 se centra en obras concretas de servicio; el día 8, en el testimonio y anuncio de Cristo.
- El día 9 funciona como síntesis cristocéntrica, sin repetir la función misionera del día 8.
- Las referencias bíblicas actuales del JSON (`Lc 1,38`, `Lc 1,46-49`, `Jn 2,1-11`, `Hch 1,14`, `Jn 19,25-27`) presentan solapamientos con otras jornadas de la matriz y varias son referencias marianas ampliamente reutilizadas. La propuesta las reemplaza por pasajes pertinentes y no repetidos en el registro actual, más dos fuentes pontificias específicas y oficiales.

## 2. Contexto histórico y mariano verificado

1. La imagen venerada es un lienzo de Nuestra Señora del Rosario con el Niño Jesús y las figuras de san Antonio de Padua y san Andrés. La reseña de la Diócesis de Chiquinquirá atribuye la pintura a Alonso de Narváez y la sitúa entre 1560 y 1562, por encargo relacionado con el encomendero Antonio de Santana y la misión dominicana.
2. La tradición local relata que María Ramos rescató y dispuso el lienzo deteriorado en un oratorio. El acontecimiento de renovación se sitúa el 26 de diciembre de 1586. La reseña diocesana lo presenta como milagro; el Banco de la República describe el episodio como leyenda en la ficha de su colección. Por rigor editorial, se identifica como tradición devocional y acontecimiento reconocido en la memoria eclesial, sin presentarlo como prueba histórica científica.
3. La imagen fue coronada canónicamente el 9 de julio de 1919 y proclamada Reina y Patrona de Colombia, según la Diócesis de Chiquinquirá y la Conferencia Episcopal de Colombia.
4. La fiesta de la advocación en Colombia se celebra el 9 de julio. El 26 de diciembre corresponde a la conmemoración de la renovación del lienzo; son fechas distintas y no deben confundirse.
5. San Juan Pablo II celebró la Eucaristía en el Santuario de Chiquinquirá el 3 de julio de 1986, durante la peregrinación apostólica a Colombia y el cuarto centenario de la renovación. Su homilía presenta el Rosario como oración que conduce a contemplar los misterios de Cristo y sitúa la devoción dentro de la fe y la misión evangelizadora.
6. La devoción es cristocéntrica: María conduce a Jesucristo. No se presenta el lienzo como objeto con poder autónomo ni la peregrinación como garantía automática de favores.
7. La paz pedida para Colombia se relaciona con justicia, dignidad, diálogo y protección de las víctimas; no se reduce a ausencia de conflicto ni se exige reconciliación sin verdad o reparación.

### Fuentes históricas institucionales

- Diócesis de Chiquinquirá / Basílica de Nuestra Señora del Rosario, «Reseña histórica de la Virgen de Chiquinquirá»: https://www.diocesisdechiquinquira.org/bas%C3%ADlica-nuestra-se%C3%B1ora-del-rosario-chiquinquir%C3%A1-boyac%C3%A1
- Conferencia Episcopal de Colombia, información sobre el centenario de la coronación: https://cec.org.co/index.php/sistema-informativo/la-iglesia-en-colombia/el-papa-nombra-enviado-por-100-anos-de-coronacion-de-la
- Banco de la República, Colección de Arte, «Virgen de Chiquinquirá — Pintura», registro AP0332: https://colecciones.banrepcultural.org/en/document/virgen-de-chiquinquira-pintura/63a069015d96b8790f25a248
- San Juan Pablo II, homilía en el Santuario Mariano de Chiquinquirá, 3 de julio de 1986: https://www.vatican.va/content/john-paul-ii/es/homilies/1986/documents/hf_jp-ii_hom_19860703_chiquinquira.html
- San Juan Pablo II, oración a la Virgen del Rosario en la Basílica de Chiquinquirá, 3 de julio de 1986: https://www.vatican.va/content/john-paul-ii/es/speeches/1986/july/documents/hf_jp-ii_spe_19860703_vergine-chiquinquira.html

## 3. Propuesta editorial de las nueve jornadas

Las reflexiones, preguntas y compromisos siguientes son redacción original de Amigos del Cielo. Las paráfrasis bíblicas se identifican como tales y no se presentan como citas literales. Para las citas bíblicas se usa exclusivamente *El libro del Pueblo de Dios* (traducción argentina, 1990), consultado en Vatican.va.

### Día 1. Fe — Creer y confiar en Dios

**Lectura y reflexión del día**

Paráfrasis editorial original de Hebreos 11,1-6: la fe sostiene la esperanza aun cuando todavía no vemos lo que esperamos; los creyentes se acercan a Dios confiando en que él existe y sale al encuentro de quienes lo buscan.

*Procedencia:* Carta a los Hebreos, reflexión sobre la fe de los antepasados.  
*Localizador:* Hebreos 11,1-6.  
*Edición:* *El libro del Pueblo de Dios*, traducción argentina, 1990.  
*Fuente:* https://www.vatican.va/archive/ESL0506/_P109.HTM

**Reflexión original**

La historia de Chiquinquirá está vinculada a generaciones que han expresado su fe ante una imagen de María. Esa memoria puede animarnos, pero la confianza cristiana no depende de un objeto ni de la expectativa de un prodigio. La fe consiste en buscar a Dios, escuchar su Palabra y mantenernos disponibles para seguir a Cristo incluso cuando atravesamos incertidumbres.

**Para meditar**

¿Qué me ayuda a seguir buscando a Dios cuando no encuentro respuestas inmediatas?

**Intención del día vigente en el JSON**

Por quienes atraviesan una crisis de fe o necesitan recuperar la esperanza.

**Alternativa editorial recomendada (no integrada al JSON)**

Por quienes se acercan al Santuario de Chiquinquirá y por quienes, desde lejos, se unen a su oración. Se propone para evitar repetir literalmente la intención de Nuestra Señora de Luján (82), día 1. La matriz conserva el texto vigente del JSON hasta que el usuario autorice el cambio.

**Compromiso del día**

Dedica un momento a orar con un pasaje del Evangelio y da un paso responsable frente a una dificultad que estés viviendo.

### Día 2. Rosario — Contemplar a Cristo con María

**Lectura y reflexión del día**

Paráfrasis editorial original de la homilía de san Juan Pablo II en Chiquinquirá: el Papa presenta el Rosario como una oración que permite contemplar los misterios de Cristo, reconocer la obra de la Redención y llevar el Evangelio a la propia vida.

*Procedencia:* San Juan Pablo II, homilía en la Misa celebrada en el Santuario Mariano de Chiquinquirá.  
*Localizador:* 3 de julio de 1986, apartado 5.  
*Edición:* Texto oficial de la Santa Sede.  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/homilies/1986/documents/hf_jp-ii_hom_19860703_chiquinquira.html

**Reflexión original**

El Rosario no es una repetición vacía ni una forma de sustituir el Evangelio. Al recorrer sus misterios, acompañamos con María los acontecimientos de la vida de Jesús y aprendemos a reconocer su presencia en nuestra historia. La tradición de Chiquinquirá recuerda que la devoción mariana alcanza su sentido más profundo cuando nos acerca a Cristo y nos dispone a vivir su Palabra.

**Para meditar**

¿Qué actitud del Señor quiero aprender a vivir en mi familia al rezar el Rosario?

**Intención del día**

Por las familias que rezan el Rosario y por quienes desean aprender a orar.

**Compromiso del día**

Reza un misterio del Rosario con calma, meditando su pasaje evangélico y presentando una necesidad de tu familia.

### Día 3. Esperanza — Permanecer firmes en la dificultad

**Lectura y reflexión del día**

Paráfrasis editorial original de 2 Corintios 4,7-10: la vida apostólica conoce fragilidad, dificultades y sufrimiento, pero la fuerza de Dios sostiene a quienes no se dejan vencer por la adversidad.

*Procedencia:* Segunda carta de san Pablo a los Corintios.  
*Localizador:* 2 Corintios 4,7-10.  
*Edición:* *El libro del Pueblo de Dios*, traducción argentina, 1990.  
*Fuente:* https://press.vatican.va/archive/ESL0506/_PYJ.HTM

**Reflexión original**

La esperanza cristiana no niega el sufrimiento ni promete que desaparecerá de inmediato. Nos recuerda que la fragilidad no tiene la última palabra y que podemos buscar apoyo, acompañamiento y fortaleza para continuar. Quienes llegan a Chiquinquirá con sus preocupaciones pueden encontrar en la oración un espacio para confiar en Dios y renovar el compromiso de afrontar la realidad.

**Para meditar**

¿Qué dificultad me está haciendo perder ánimo y qué apoyo concreto puedo buscar para no afrontarla en soledad?

**Intención del día**

Por enfermos, familias en crisis y personas que viven situaciones de incertidumbre.

**Compromiso del día**

Visita, llama o escribe a una persona que esté pasando por una dificultad y ofrécele escucha respetuosa.

### Día 4. Unidad — Construir comunión

**Lectura y reflexión del día**

Paráfrasis editorial original de Filipenses 2,1-4: Pablo exhorta a la comunidad a permanecer unida en el amor, evitar la rivalidad y mirar también por los intereses de los demás, con humildad.

*Procedencia:* Primera carta de san Pablo a los Corintios, enseñanza sobre los dones espirituales.  
*Localizador:* Filipenses 2,1-4.  
*Edición:* *El libro del Pueblo de Dios*, traducción argentina, 1990.  
*Fuente:* https://www.vatican.va/archive/ESL0506/_PZ6.HTM

**Reflexión original**

La unidad no exige que todos pensemos, actuemos o tengamos las mismas capacidades. La comunidad cristiana se fortalece cuando cada persona pone sus dones al servicio de los demás y reconoce el valor de quienes realizan tareas distintas. La devoción compartida en Chiquinquirá puede inspirarnos a construir una comunión que respete las diferencias y busque el bien común de Colombia.

**Para meditar**

¿Qué actitud mía dificulta que personas diferentes colaboren por un mismo bien?

**Intención del día**

Por la unidad de las familias, comunidades y de todo el pueblo colombiano.

**Compromiso del día**

Colabora en una tarea común y reconoce de manera concreta el aporte de alguien que suele pasar inadvertido.

### Día 5. Paz — Ser instrumentos de reconciliación

**Lectura y reflexión del día**

Paráfrasis editorial original de Isaías 32,15-18: cuando el Espíritu renueva al pueblo, el derecho y la justicia encuentran lugar; la paz aparece como fruto de una convivencia justa y segura.

*Procedencia:* Libro del profeta Isaías.  
*Localizador:* Isaías 32,15-18.  
*Edición:* *El libro del Pueblo de Dios*, traducción argentina, 1990.  
*Fuente:* https://www.vatican.va/archive/ESL0506/_PAG.HTM

**Reflexión original**

La oración por Colombia no puede separarse del compromiso con la justicia y la dignidad humana. La paz no consiste en callar a quienes han sufrido ni en ocultar las causas de la violencia. Requiere verdad, escucha, reparación y decisiones que protejan la vida. Pedir la intercesión de Nuestra Señora de Chiquinquirá nos compromete a trabajar por una sociedad donde las personas puedan vivir sin miedo y con oportunidades dignas.

**Para meditar**

¿Qué actitud o decisión mía puede contribuir a una convivencia más justa en mi entorno?

**Intención del día**

Por Colombia y por todos los lugares donde existen violencia, división o conflicto.

**Compromiso del día**

Evita difundir una expresión de odio o desinformación y realiza un gesto concreto de diálogo, solidaridad o defensa de la dignidad humana.

### Día 6. Servicio — Servir a los demás

**Lectura y reflexión del día**

Paráfrasis editorial original de Marcos 10,42-45: Jesús enseña que la grandeza de sus discípulos no consiste en dominar, sino en hacerse servidores; él mismo ofrece su vida como ejemplo de entrega.

*Procedencia:* Evangelio según san Marcos, enseñanza de Jesús sobre el servicio.  
*Localizador:* Marcos 10,42-45.  
*Edición:* *El libro del Pueblo de Dios*, traducción argentina, 1990.  
*Fuente:* https://www.vatican.va/archive/ESL0506/_PVC.HTM

**Reflexión original**

La devoción mariana se vuelve fecunda cuando transforma nuestra manera de tratar a los demás. Servir no significa buscar reconocimiento ni colocarnos por encima de quien recibe ayuda. Significa reconocer la dignidad del otro, escuchar su necesidad y compartir con generosidad lo que está a nuestro alcance. La vida pastoral del Santuario recuerda que la fe se expresa también en acogida, acompañamiento y servicio.

**Para meditar**

¿Qué situación de mi entorno requiere que deje la comodidad y me ponga a disposición de otros?

**Intención del día**

Por quienes trabajan al servicio de la Iglesia y por quienes ayudan a personas vulnerables.

**Compromiso del día**

Realiza una obra concreta de servicio y procura que responda a una necesidad real de la persona acompañada.

### Día 7. Familia — Cuidar el hogar

**Lectura y reflexión del día**

Paráfrasis editorial original de la audiencia general de san Juan Pablo II sobre la Carta a los Efesios: el Papa explica que la vida cristiana se expresa en las relaciones de la familia, entre esposos y entre padres e hijos, mediante responsabilidades y deberes recíprocos.

*Procedencia:* San Juan Pablo II, audiencia general «Mirada general a la Carta de San Pablo a los Efesios».  
*Localizador:* 4 de agosto de 1982, apartados 3-5, especialmente el apartado 4.  
*Edición:* Texto oficial de la Santa Sede.  
*Fuente:* https://www.vatican.va/content/john-paul-ii/es/audiences/1982/documents/hf_jp-ii_aud_19820804.html

**Reflexión original**

El hogar se construye mediante cuidado, escucha y responsabilidad compartida. Cada integrante necesita ser tratado con dignidad y contar con un espacio seguro para expresar sus necesidades. La oración en familia no sustituye el diálogo ni resuelve por sí sola los conflictos; puede ayudarnos a reconocer lo que debemos cambiar y a dar pasos concretos de protección, acompañamiento y reconciliación.

**Para meditar**

¿Qué hábito mío contribuye a la armonía del hogar y cuál debería corregir?

**Intención del día**

Por las familias, especialmente aquellas que viven enfermedad, pobreza, separación o conflictos.

**Compromiso del día**

Realiza un gesto de cuidado o escucha en tu hogar, respetando la dignidad y los límites de cada persona.

### Día 8. Evangelización — Llevar a Cristo a los demás

**Lectura y reflexión del día**

Paráfrasis editorial original de 1 Pedro 3,15-16: el creyente está llamado a dar razón de su esperanza, pero debe hacerlo con suavidad, respeto y una conducta coherente.

*Procedencia:* Primera carta de san Pedro.  
*Localizador:* 1 Pedro 3,15-16.  
*Edición:* *El libro del Pueblo de Dios*, traducción argentina, 1990.  
*Fuente:* https://www.vatican.va/archive/ESL0506/_P10J.HTM

**Reflexión original**

Evangelizar no es imponer una creencia ni ganar discusiones. Es dar testimonio de Cristo mediante palabras respetuosas y obras coherentes con el Evangelio. La historia de Chiquinquirá está ligada a la misión de la Iglesia en Colombia; hoy esa misión continúa cuando acompañamos, escuchamos y compartimos la esperanza sin desconocer la libertad de conciencia de los demás.

**Para meditar**

¿Qué conversación respetuosa puedo iniciar para compartir la esperanza que nace de mi fe?

**Intención del día**

Por sacerdotes, religiosos, catequistas, misioneros y familias evangelizadoras.

**Compromiso del día**

Comparte una palabra de esperanza o una acción de servicio, sin presionar ni juzgar a quien la recibe.

### Día 9. Entrega — Caminar siempre hacia Cristo

**Lectura y reflexión del día**

Paráfrasis editorial original de Santiago 1,22-25: escuchar la Palabra no basta; el discípulo está llamado a ponerla en práctica y a vivir con libertad aquello que ha reconocido como voluntad de Dios.

*Procedencia:* Carta de Santiago.  
*Localizador:* Santiago 1,22-25.  
*Edición:* *El libro del Pueblo de Dios*, traducción argentina, 1990.  
*Fuente:* https://www.vatican.va/archive/ESL0506/_P10C.HTM

**Reflexión original**

La novena concluye, pero el camino de la fe continúa. La imagen de Chiquinquirá nos recuerda una historia de oración y peregrinación; su sentido espiritual se realiza cuando nuestra vida se orienta hacia Jesucristo y se traduce en decisiones concretas. Entregarse a Dios es escuchar su Palabra, practicar el bien y perseverar en el servicio a Colombia y a quienes nos rodean.

**Para meditar**

¿Qué decisión de esta semana demostrará que he acogido el Evangelio y quiero vivirlo con constancia?

**Intención del día**

Por todas las intenciones presentadas durante esta novena y por Colombia.

**Compromiso del día**

Elige una práctica de oración o servicio que puedas sostener durante las próximas semanas y define cuándo comenzarás.

---

## 4. Control de citas y repetición

### Asignación final propuesta

| Día | Fuente | Referencia |
|---:|---|---|
| 1 | Biblia | Hebreos 11,1-6 |
| 2 | San Juan Pablo II, homilía en Chiquinquirá (1986) | Apartado 5 |
| 3 | Biblia | 2 Corintios 4,7-10 |
| 4 | Biblia | 1 Corintios 12,4-11 |
| 5 | Biblia | Isaías 32,15-18 |
| 6 | Biblia | Marcos 10,42-45 |
| 7 | San Juan Pablo II, audiencia general (1982) | Apartados 3-5 |
| 8 | Biblia | 1 Pedro 3,15-16 |
| 9 | Biblia | Santiago 1,22-25 |

Se cotejaron las siete referencias bíblicas propuestas contra las 1.071 filas de la matriz vigente. No se encontraron coincidencias exactas en otras novenas para esos localizadores. Las nueve fuentes no se repiten dentro de la novena; los dos documentos pontificios son distintos y específicos para los enfoques asignados.

La selección reemplaza las referencias actuales del JSON que ya aparecen en otras jornadas de la matriz: Lucas 1,38; Lucas 1,46-49; Juan 2,1-11; Hechos 1,14 y Juan 19,25-27. No se cambió el JSON. El cotejo de similitud de reflexiones y preguntas debe quedar registrado con el resultado cuantitativo una vez completadas todas las filas de la matriz.

## 5. Derechos y advertencias

- Las paráfrasis bíblicas son redacción editorial original, no transcripciones literales. La edición consultada es *El libro del Pueblo de Dios* (1990), pero la traducción y su reproducción deben evaluarse jurídicamente.
- Los documentos pontificios consultados en Vatican.va son fuentes oficiales; su disponibilidad pública no concede automáticamente una licencia para reproducirlos.
- Las páginas de la Diócesis de Chiquinquirá y del Banco de la República se usan como fuentes de verificación histórica. No se copia su redacción.
- Todas las nueve filas permanecen con `estado_derechos=cita_por_evaluar` hasta la revisión jurídica transversal.
- La propuesta no autoriza la integración en la PWA. Se conserva `integracion_app=no_integrada`.
- No se modificaron `data/virgen-de-chiquinquira.json`, catálogos ni `fuentes.json`.

## 6. Decisión solicitada

Esta propuesta integral de nueve jornadas queda **pendiente de aprobación global del usuario**. La aprobación editorial se registrará únicamente tras recibir su aceptación expresa. Los derechos, la integración y la validación técnica se mantienen como estados independientes.

No modificar JSON, no integrar contenido en la PWA y no fusionar PR #246.


## 7. Control de similitud transversal y ajustes

El control se ejecutó sobre las nueve jornadas de Chiquinquirá frente a las otras 1.062 filas de la matriz. Las alertas detectadas y corregidas fueron: intención del día 1 (idéntica a Luján 82 d1; se conserva el JSON y se propone una intención específica de Chiquinquirá); pregunta del día 1 (proximidad con Santa Teresa de Jesús de los Andes 40 d2); pregunta del día 2 (proximidad con Fátima 80 d3); paráfrasis del día 4 (proximidad con Santa Cecilia 55 d1; se sustituyó 1 Corintios 12,4-11 por Filipenses 2,1-4); pregunta del día 4 (proximidad con San Juan Diego 33 d4); pregunta del día 5 (proximidad con Luján 82 d8); paráfrasis del día 6 (proximidad con Santa Teresa de Jesús de los Andes 40 d5); pregunta del día 6 (proximidad con San Josemaría Escrivá 17 d8); pregunta del día 7 (proximidad con San Óscar Arnulfo Romero 36 d2); pregunta del día 8 (proximidad con San Antonio de Padua 2 d5 y Santa Marta de Betania 50 d5); y pregunta del día 9 (proximidad con San Juan Diego 33 d9).

Los máximos Jaccard finales, después de estos ajustes, se registran en la sección siguiente. Son alertas léxicas y no sustituyen el juicio semántico humano.

## 8. Resultado cuantitativo del control transversal

La matriz contiene 1.071 registros y 1.071 claves únicas. Se compararon las nueve jornadas de Chiquinquirá con las otras 1.062. Máximos Jaccard finales: reflexiones 0,184 (día 5 frente a Fátima 80 d8), preguntas 0,222 (día 5 frente a San Martín de Porres 9 d7), paráfrasis/citas 0,333 (día 4 frente a San José Gabriel del Rosario Brochero 42 d8). La intención literal vigente del día 1 coincide exactamente con Luján 82 d1 (1,000). Se conserva en matriz por fidelidad al JSON, pero se propone como alternativa específica: «Por quienes se acercan al Santuario de Chiquinquirá y por quienes, desde lejos, se unen a su oración»; esta alternativa alcanza un máximo Jaccard de 0,125 frente a San Pedro de San José de Betancur 35 d5. Las siete referencias bíblicas seleccionadas aparecen una sola vez en la matriz y no se repiten en otra novena. Los valores Jaccard son indicadores de similitud léxica, no conclusiones automáticas de duplicación semántica.


## Aprobación global de Nuestra Señora del Rosario de Chiquinquirá (83)

- El usuario aprobó expresamente las nueve jornadas el 2027-01-01.
- Las nueve filas de la matriz quedaron en `revision_editorial=aprobada_por_usuario` en el mismo commit de actualización de la matriz.
- Se mantienen `verificacion_documental=verificada`, `estado_derechos=cita_por_evaluar` e `integracion_app=no_integrada`.
- El JSON `data/virgen-de-chiquinquira.json` permanece intacto (SHA `205953631f5926f723c187c35de1ce5811ec80dc`). Esta aprobación no autoriza integración, publicación ni fusión del PR #246.
