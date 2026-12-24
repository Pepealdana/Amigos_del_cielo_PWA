# Auditoría editorial individual de las novenas

## Objetivo y regla de trabajo

Revisar individualmente cada contenido publicado. El inventario inicial confirmado en los catálogos contiene **119 novenas**: 68 Santos, 9 Beatos, 35 Advocaciones marianas y 7 Devociones. La Novena de Aguinaldos se incorporará como la número 120, sin desplazar ni sustituir las existentes. Las nuevas incorporaciones continuarán la numeración.

Cada novena pasa por dos niveles distintos:
1. **Auditoría estructural:** nueve jornadas, campos presentes, diversidad entre jornadas, apertura/cierre, oraciones configuradas, fuentes y excepciones litúrgicas.
2. **Revisión editorial y doctrinal:** exactitud histórica, fuentes primarias/eclesiales, citas, cronología, coherencia temática, progresión espiritual, redacción, intención y oración de cada día.

Una novena no se considera aprobada por tener nueve objetos JSON o textos distintos. La aprobación requiere revisar el contenido y sus fuentes.

## Inventario y progreso

| Categoría | Publicadas |
|---|---:|
| Santos | 68 |
| Beatos | 9 |
| Advocaciones marianas | 35 |
| Devociones | 7 |
| **Total actual** | **119** |
| Novena de Aguinaldos | **+1 (n.º 120)** |

- [x] Inventario de catálogos confirmado: 119.
- [x] Primera pasada estructural de 50 contenidos de Santos.
- [ ] Auditoría estructural de los 69 contenidos restantes.
- [ ] Revisión editorial y doctrinal profunda de las 119 novenas.
- [ ] Incorporación y validación de la Novena de Aguinaldos n.º 120.
- [ ] Establecer revisión recurrente para cada nueva novena.

## Primera pasada estructural: contenidos 1–30

El cribado automatizado verificó presencia de nueve jornadas, oración inicial, cierre, fuentes declaradas y diversidad textual en vida, aprendizaje, reflexión, intención, oración y compromiso. Los resultados son una señal de revisión, no un dictamen doctrinal.

| N.º | Contenido | Jornadas | Apertura | Fuentes | Resultado del cribado |
|---:|---|---:|---|---:|---|
| 1 | San José | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 2 | San Antonio de Padua | 9 | Sí | 7 | Sin repetición exacta en los campos diarios medidos |
| 3 | San Agustín de Hipona | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 4 | San Benito Abad | 9 | Sí | 7 | Sin repetición exacta en los campos diarios medidos |
| 5 | San Francisco de Asís | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 6 | San Ignacio de Loyola | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 7 | San Juan Bautista | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 8 | San Juan Bosco | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 9 | San Martín de Porres | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 10 | San Pío de Pietrelcina | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 11 | San Pedro Claver | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 12 | San Camilo de Lelis | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 13 | San Carlo Acutis | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 14 | San Cayetano | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 15 | San Expedito | 9 | Sí | 3 | Sin repetición exacta; verificar calidad y autoridad de las fuentes |
| 16 | San José Gregorio Hernández | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 17 | San Josemaría Escrivá | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 18 | San Judas Tadeo | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 19 | San Pier Giorgio Frassati | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 20 | Santa Rita de Casia | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 21 | Santa Rosa de Lima | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 22 | Santa Teresa de Ávila | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 23 | Santa Teresita de Lisieux | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 24 | Santa Catalina de Siena | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 25 | Santa Eduviges de Silesia | 9 | Sí | 3 | **Corregido en el primer lote:** aprendizaje diferenciado; revisión doctrinal pendiente |
| 26 | Santa Faustina Kowalska | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 27 | Santa Filomena | 9 | Sí | 2 | Sin repetición exacta; verificar cuidadosamente la base histórica y las fuentes |
| 28 | Santa Gemma Galgani | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 29 | Santa Laura Montoya | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 30 | Santa Margarita María de Alacoque | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |

### Hallazgos concretos que requieren corrección editorial

**Santa Eduviges de Silesia**
- Hallazgo inicial: `learning.text` estaba repetido exactamente en los nueve días.
- Corrección aplicada en esta rama: nueve enseñanzas diferenciadas, vinculadas con familia, caridad, pérdidas, reconciliación, vida consagrada, oración, responsabilidad y legado.
- Se incorporó Vatican News como fuente biográfica oficial adicional. La revisión histórica y doctrinal completa sigue pendiente.

**Nuestra Señora del Rosario de Andacollo**
- Hallazgo inicial: `life.text`, `learning.text` y `action` se repetían sin cambios en las nueve jornadas. Las reflexiones, intenciones y oraciones del día sí eran diferentes.
- Corrección aplicada en esta rama: se redactaron nueve consideraciones y aprendizajes progresivos, así como nueve compromisos específicos.
- Se añadieron referencias de la Arquidiócesis de La Serena, la Conferencia Episcopal de Chile, la Biblioteca Nacional y fuentes patrimoniales chilenas. El relato del hallazgo se identifica expresamente como tradición/leyenda, separado de datos históricos documentados.
- La invocación breve de cierre repetida («ruega por nosotros») se conserva como respuesta devocional común; no se considera repetición editorial defectuosa.

**Santa Filomena y San Expedito**
- La cantidad de fuentes declaradas es reducida (dos y tres, respectivamente). No implica por sí sola que el contenido sea incorrecto, pero exige revisar con especial rigor qué se puede afirmar históricamente, qué pertenece a la tradición y qué no está documentado.

## Segunda pasada estructural: contenidos 31–40

| N.º | Contenido | Jornadas | Apertura | Fuentes | Resultado del cribado |
|---:|---|---:|---|---:|---|
| 31 | Santo Tomás de Aquino | 9 | Sí | 2 | Campos diarios diferenciados; ambas fuentes declaradas son oficiales, revisar suficiencia temática |
| 32 | Santos Cosme y Damián | 9 | Sí | 5 | Usa estructura alternativa con citas bíblicas, intención y oración en texto simple; no exigir bloques `life`/`learning` |
| 33 | San Juan Diego | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 34 | San José Sánchez del Río | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 35 | San Pedro de San José de Betancur | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 36 | San Óscar Arnulfo Romero | 9 | Sí | 5 | **Corregido en esta rama:** biografía e intenciones repetidas sustituidas por etapas y peticiones diferenciadas |
| 37 | Santa Mariana de Jesús | 9 | Sí | 3 | Sin repetición exacta en los campos diarios medidos |
| 38 | Santo Toribio de Mogrovejo | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 39 | San Juan Macías | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 40 | Santa Teresa de Jesús de los Andes | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |

### Hallazgos del segundo lote

**San Óscar Arnulfo Romero**
- La biografía de los nueve días y la intención genérica estaban repetidas.
- Corrección aplicada: se distribuyeron etapas documentadas de su vida —formación, ministerio sacerdotal, servicio episcopal, Santiago de María, arzobispado, acompañamiento en la violencia, homilías y martirio— y se diferenciaron las intenciones.
- Se añadió la biografía del Dicasterio para las Causas de los Santos como fuente oficial. La revisión doctrinal completa de cada jornada permanece pendiente.

**Santos Cosme y Damián**
- El contenido utiliza una estructura distinta: cada día contiene cita bíblica, virtud, reflexión, intención, oración y compromiso.
- No tiene campos `life` y `learning`; esto no se clasifica como error porque la estructura es coherente con el enfoque de la novena. La revisión deberá comprobar la selección bíblica y la fidelidad de la tradición sobre los santos médicos.

**Santo Tomás de Aquino**
- Declara dos fuentes, ambas oficiales (Santa Sede y USCCB). La cantidad no constituye por sí misma una deficiencia; se revisará que cubran los hitos biográficos y las atribuciones intelectuales que se utilicen.

## Tercera pasada estructural: contenidos 41–50

| N.º | Contenido | Jornadas | Apertura | Fuentes | Resultado del cribado |
|---:|---|---:|---|---:|---|
| 41 | San Alberto Hurtado | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 42 | San José Gabriel del Rosario Brochero | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 43 | Santa Carmen Rendiles Martínez | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 44 | San Juan Pablo II | 9 | Sí | 6 | Sin repetición exacta en los campos diarios medidos |
| 45 | San Maximiliano María Kolbe | 9 | Sí | 5 | Sin repetición exacta en los campos diarios medidos |
| 46 | Santa Mónica | 9 | Sí | 3 | Sin repetición exacta en los campos diarios medidos |
| 47 | Santa Bernardita Soubirous | 9 | Sí | 4 | Sin repetición exacta en los campos diarios medidos |
| 48 | Santa Clara de Asís | 9 | Sí | 3 | Sin repetición exacta en los campos diarios medidos |
| 49 | San Chárbel Makhlouf | 9 | Sí | 3 | Sin repetición exacta en los campos diarios medidos |
| 50 | Santa Marta de Betania | 9 | Sí | 2 | Sin repetición exacta; revisar suficiencia de fuentes para distinguir los datos evangélicos de la tradición |

En este lote, los nueve días y los campos medidos presentan contenido diferenciado. Esto no equivale a aprobación doctrinal: se mantiene pendiente contrastar las afirmaciones con las fuentes declaradas, especialmente en los contenidos con dos o tres referencias.

## Novena de Aguinaldos — n.º 120

Fuente de referencia: `Novena_de_Aguinaldos_Colombiana_Completa_PDF.pdf`, documento de 20 páginas.

- Páginas 3–6: oración para todos los días, oración a la Santísima Virgen, oración a San José y oración al Niño Jesús.
- Páginas 7–15: consideraciones de los nueve días.
- Páginas 16–17: gozos al Niño Jesús.
- Página 18 en adelante: villancicos tradicionales, que se excluyen de la app.
- No incorporar la tabla de contenido.
- Conservar literalmente el texto de la fuente, incluidos los gozos y las indicaciones de Padrenuestros, Avemarías y Glorias.
- Orden diario acordado para la experiencia: consideración del día; oración para todos los días; oración a la Santísima Virgen; oración a San José; gozos; oración al Niño Jesús, respetando las indicaciones de rezos que correspondan.
- Día 9: la fuente indica que lo demás se reza como en el día primero; no duplicar ni inventar una versión alternativa.
- No aplicarle el renderizado genérico de las otras 119 novenas.

## Hallazgos de validación técnica posterior al PR #156

El workflow E2E terminó con conclusión `success`, pero el reporte adjunto conserva trazas de intentos fallidos:
- `calendar-agenda.spec.js`: no encontró la tarjeta de celebración del día en una prueba de Biblioteca.
- `accessibility-audit.spec.js`: se detectaron contrastes inferiores a WCAG AA, incluidos textos pequeños y el botón «Rezar» sobre fondo azul claro.

Deben corregirse y revalidarse; el estado verde del workflow no borra estos hallazgos del reporte.

## Criterio de cierre por novena

Una novena solo pasa a «revisada» cuando:
- [ ] Las nueve jornadas tienen progresión temática real.
- [ ] No hay bloques repetidos por copia accidental.
- [ ] Las afirmaciones históricas están respaldadas por fuentes suficientes.
- [ ] Las citas y atribuciones son exactas y verificables.
- [ ] Las oraciones tradicionales se conservan fielmente y se distinguen de textos editoriales nuevos.
- [ ] Las intenciones, compromisos y oraciones corresponden al tema de cada día.
- [ ] La estructura litúrgica/devocional propia se respeta.
- [ ] El JSON y la vista de la app pasan validación y pruebas.
- [ ] Se revisan accesibilidad, lectura móvil y funcionamiento sin conexión.
