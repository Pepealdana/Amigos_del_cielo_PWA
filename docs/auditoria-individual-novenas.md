# Auditoría individual del catálogo de novenas

**Objetivo:** revisar y ajustar una por una todas las novenas publicadas. El registro se genera desde los catálogos V2 de la rama base y conserva sus IDs y archivos de origen.

## Alcance

- Catálogo actual: **119 novenas publicadas**.
- Nueva incorporación prevista: **120. Novena de Aguinaldos (Navidad)**, basada en el PDF de referencia entregado para este proyecto.
- Cada novena se cierra solo después de revisar contenido, fuentes, estructura de oración, nueve jornadas, lectura bíblica integrada, progresión, intención, compromiso, metadatos y funcionamiento en la PWA.
- Las devociones con estructura tradicional propia no se fuerzan al esquema estándar. En particular, Divina Misericordia conserva íntegra la secuencia del Diario de Santa Faustina.
- La Novena de Aguinaldos es una estructura especial: sin tabla de contenido ni villancicos; conservar sus oraciones comunes, consideraciones diarias y gozos según el orden editorial definido para la app.

## Ficha de aceptación por novena

- [ ] Identidad y categoría correctas; nombre, imagen, fiesta y patronazgos verificados.
- [ ] Historia breve y extendida fiel a fuentes; separar dato histórico, tradición y devoción.
- [ ] Fuentes primarias y eclesiales pertinentes, con enlaces válidos.
- [ ] Nueve días numerados y con títulos/temas coherentes.
- [ ] Consideraciones propias y progresivas; detectar repeticiones o relleno.
- [ ] Lectura bíblica del día integrada en la pantalla (texto y referencia, no solo “leer en la Biblia”).
- [ ] Enseñanza, reflexión, intención y compromiso relacionados con el tema del día.
- [ ] Oraciones tradicionales respetadas; oraciones comunes correctas y en el orden apropiado.
- [ ] Apertura/cierre y estructura especial verificadas.
- [ ] Ortografía, lenguaje pastoral, accesibilidad y renderizado móvil revisados.
- [ ] Validación de datos y pruebas de regresión aprobadas.

**Estados:** Pendiente · En revisión · Corregida · Validada · Bloqueada por fuente.

## Registro de las 119 novenas actuales

| N.º | Novena | Categoría | ID | Archivo | Estado |
|---:|---|---|---|---|---|
| 1 | San José | Santos | `san-jose` | data/san-jose.json | Corregida; pendiente CI |
| 2 | San Antonio de Padua | Santos | `san-antonio-de-padua` | data/san-antonio-de-padua.json | Corregida; pendiente CI |
| 3 | San Agustín de Hipona | Santos | `san-agustin-de-hipona` | data/san-agustin-de-hipona.json | Corregida; pendiente CI |
| 4 | San Benito Abad | Santos | `san-benito-abad` | data/san-benito-abad.json | Pendiente |
| 5 | San Francisco de Asís | Santos | `san-francisco-de-asis` | data/san-francisco-de-asis.json | Pendiente |
| 6 | San Ignacio de Loyola | Santos | `san-ignacio-de-loyola` | data/san-ignacio-de-loyola.json | Pendiente |
| 7 | San Juan Bautista | Santos | `san-juan-bautista` | data/san-juan-bautista.json | Pendiente |
| 8 | San Juan Bosco | Santos | `san-juan-bosco` | data/san-juan-bosco.json | Pendiente |
| 9 | San Martín de Porres | Santos | `san-martin-de-porres` | data/san-martin-de-porres.json | Pendiente |
| 10 | San Pío de Pietrelcina | Santos | `san-pio-de-pietrelcina` | data/san-pio-de-pietrelcina.json | Pendiente |
| 11 | San Pedro Claver | Santos | `san-pedro-claver` | data/san-pedro-claver.json | Pendiente |
| 12 | San Camilo de Lelis | Santos | `san-camilo-de-lelis` | data/san-camilo-de-lelis.json | Pendiente |
| 13 | San Carlo Acutis | Santos | `san-carlo-acutis` | data/san-carlo-acutis.json | Pendiente |
| 14 | San Cayetano | Santos | `san-cayetano` | data/san-cayetano.json | Pendiente |
| 15 | San Expedito | Santos | `san-expedito` | data/san-expedito.json | Pendiente |
| 16 | San José Gregorio Hernández | Santos | `san-jose-gregorio-hernandez` | data/san-jose-gregorio-hernandez.json | Pendiente |
| 17 | San Josemaría Escrivá | Santos | `san-josemaria-escriva` | data/san-josemaria-escriva.json | Pendiente |
| 18 | San Judas Tadeo | Santos | `san-judas-tadeo` | data/san-judas-tadeo.json | Pendiente |
| 19 | San Pier Giorgio Frassati | Santos | `san-pier-giorgio-frassati` | data/san-pier-giorgio-frassati.json | Pendiente |
| 20 | Santa Rita de Casia | Santos | `santa-rita-de-casia` | data/santa-rita-de-casia.json | Pendiente |
| 21 | Santa Rosa de Lima | Santos | `santa-rosa-de-lima` | data/santa-rosa-de-lima.json | Pendiente |
| 22 | Santa Teresa de Ávila | Santos | `santa-teresa-de-avila` | data/santa-teresa-de-avila.json | Pendiente |
| 23 | Santa Teresita de Lisieux | Santos | `santa-teresita-de-lisieux` | data/santa-teresita-de-lisieux.json | Pendiente |
| 24 | Santa Catalina de Siena | Santos | `santa-catalina-de-siena` | data/santa-catalina-de-siena.json | Pendiente |
| 25 | Santa Eduviges de Silesia | Santos | `santa-eduviges` | data/santa-eduviges.json | Pendiente |
| 26 | Santa Faustina Kowalska | Santos | `santa-faustina-kowalska` | data/santa-faustina-kowalska.json | Pendiente |
| 27 | Santa Filomena | Santos | `santa-filomena` | data/santa-filomena.json | Pendiente |
| 28 | Santa Gemma Galgani | Santos | `santa-gemma-galgani` | data/santa-gemma-galgani.json | Pendiente |
| 29 | Santa Laura Montoya | Santos | `santa-laura-montoya` | data/santa-laura-montoya.json | Pendiente |
| 30 | Santa Margarita María de Alacoque | Santos | `santa-margarita-maria-alacoque` | data/santa-margarita-maria-alacoque.json | Pendiente |
| 31 | Santo Tomás de Aquino | Santos | `santo-tomas-de-aquino` | data/santo-tomas-de-aquino.json | Pendiente |
| 32 | Santos Cosme y Damián | Santos | `santos-cosme-y-damian` | data/santos-cosme-y-damian.json | Pendiente |
| 33 | San Juan Diego | Santos | `san-juan-diego` | data/san-juan-diego.json | Pendiente |
| 34 | San José Sánchez del Río | Santos | `san-jose-sanchez-del-rio` | data/san-jose-sanchez-del-rio.json | Pendiente |
| 35 | San Pedro de San José de Betancur | Santos | `san-pedro-de-san-jose-de-betancur` | data/san-pedro-de-san-jose-de-betancur.json | Pendiente |
| 36 | San Óscar Arnulfo Romero | Santos | `san-oscar-romero` | data/san-oscar-romero.json | Pendiente |
| 37 | Santa Mariana de Jesús | Santos | `santa-mariana-de-jesus` | data/santa-mariana-de-jesus.json | Pendiente |
| 38 | Santo Toribio de Mogrovejo | Santos | `santo-toribio-de-mogrovejo` | data/santo-toribio-de-mogrovejo.json | Pendiente |
| 39 | San Juan Macías | Santos | `san-juan-macias` | data/san-juan-macias.json | Pendiente |
| 40 | Santa Teresa de Jesús de los Andes | Santos | `santa-teresa-de-jesus-de-los-andes` | data/santa-teresa-de-jesus-de-los-andes.json | Pendiente |
| 41 | San Alberto Hurtado | Santos | `san-alberto-hurtado` | data/san-alberto-hurtado.json | Pendiente |
| 42 | San José Gabriel del Rosario Brochero | Santos | `san-jose-gabriel-del-rosario-brochero` | data/san-jose-gabriel-del-rosario-brochero.json | Pendiente |
| 43 | Santa Carmen Rendiles Martínez | Santos | `santa-carmen-rendiles` | data/santa-carmen-rendiles-martinez.json | Pendiente |
| 44 | San Juan Pablo II | Santos | `san-juan-pablo-ii` | data/san-juan-pablo-ii.json | Pendiente |
| 45 | San Maximiliano María Kolbe | Santos | `san-maximiliano-maria-kolbe` | data/san-maximiliano-maria-kolbe.json | Pendiente |
| 46 | Santa Mónica | Santos | `santa-monica` | data/santa-monica.json | Pendiente |
| 47 | Santa Bernardita Soubirous | Santos | `santa-bernardita-soubirous` | data/santa-bernardita-soubirous.json | Pendiente |
| 48 | Santa Clara de Asís | Santos | `santa-clara-de-asis` | data/santa-clara-de-asis.json | Pendiente |
| 49 | San Chárbel Makhlouf | Santos | `san-charbel-makhlouf` | data/san-charbel-makhlouf.json | Pendiente |
| 50 | Santa Marta de Betania | Santos | `santa-marta-de-betania` | data/santa-marta-de-betania.json | Pendiente |
| 51 | Santa Teresa de Calcuta | Santos | `santa-teresa-de-calcuta` | data/santa-teresa-de-calcuta.json | Pendiente |
| 52 | San Francisco Javier | Santos | `san-francisco-javier` | data/san-francisco-javier.json | Pendiente |
| 53 | San Luis Gonzaga | Santos | `san-luis-gonzaga` | data/san-luis-gonzaga.json | Pendiente |
| 54 | Santa Lucía de Siracusa | Santos | `santa-lucia-de-siracusa` | data/santa-lucia-de-siracusa.json | Pendiente |
| 55 | Santa Cecilia | Santos | `santa-cecilia` | data/santa-cecilia.json | Pendiente |
| 56 | Santa Bárbara | Santos | `santa-barbara` | data/santa-barbara.json | Pendiente |
| 57 | San Roque | Santos | `san-roque` | data/san-roque.json | Pendiente |
| 58 | San Pancracio | Santos | `san-pancracio` | data/san-pancracio.json | Pendiente |
| 59 | San Patricio | Santos | `san-patricio` | data/san-patricio.json | Pendiente |
| 60 | San Pedro Apóstol | Santos | `san-pedro-apostol` | data/san-pedro-apostol.json | Pendiente |
| 61 | San Pablo Apóstol | Santos | `san-pablo-apostol` | data/san-pablo-apostol.json | Pendiente |
| 62 | Santiago Apóstol | Santos | `santiago-apostol` | data/santiago-apostol.json | Pendiente |
| 63 | Santo Domingo Savio | Santos | `santo-domingo-savio` | data/santo-domingo-savio.json | Pendiente |
| 64 | San Alfonso María de Ligorio | Santos | `san-alfonso-maria-de-ligorio` | data/san-alfonso-maria-de-ligorio.json | Pendiente |
| 65 | San Jerónimo | Santos | `san-jeronimo` | data/san-jeronimo.json | Pendiente |
| 66 | San John Henry Newman | Santos | `san-john-henry-newman` | data/san-john-henry-newman.json | Pendiente |
| 67 | San Juan María Vianney | Santos | `san-juan-maria-vianney` | data/san-juan-maria-vianney.json | Pendiente |
| 68 | San Nicolás de Tolentino | Santos | `san-nicolas-de-tolentino` | data/san-nicolas-de-tolentino.json | Pendiente |
| 69 | Beata Clara Fey | Beatos | `beata-clara-fey` | data/beata-clara-fey.json | Pendiente |
| 70 | Beata Chiara Luce Badano | Beatos | `beata-chiara-luce-badano` | data/beata-chiara-luce-badano.json | Pendiente |
| 71 | Beato Michael McGivney | Beatos | `beato-michael-mcgivney` | data/beato-michael-mcgivney.json | Pendiente |
| 72 | Beato Padre Marianito | Beatos | `beato-padre-marianito` | data/beato-padre-marianito.json | Pendiente |
| 73 | Beato Ceferino Namuncurá | Beatos | `beato-ceferino-namuncura` | data/beato-ceferino-namuncura.json | Pendiente |
| 74 | Beata Ana de los Ángeles Monteagudo | Beatos | `beata-ana-de-los-angeles-monteagudo` | data/beata-ana-de-los-angeles-monteagudo.json | Pendiente |
| 75 | Beata Laura Vicuña | Beatos | `beata-laura-vicuna` | data/beata-laura-vicuna.json | Pendiente |
| 76 | Beata Guadalupe Ortiz de Landázuri | Beatos | `beata-guadalupe-ortiz-de-landazuri` | data/beata-guadalupe-ortiz-de-landazuri.json | Pendiente |
| 77 | Beato Fulton J. Sheen | Beatos | `beato-fulton-j-sheen` | data/beato-fulton-j-sheen.json | Pendiente |
| 78 | Nuestra Señora de Guadalupe | Advocaciones marianas | `virgen-de-guadalupe` | data/virgen-de-guadalupe.json | Pendiente |
| 79 | Nuestra Señora del Carmen | Advocaciones marianas | `virgen-del-carmen` | data/virgen-del-carmen.json | Pendiente |
| 80 | Nuestra Señora de Fátima | Advocaciones marianas | `virgen-de-fatima` | data/virgen-de-fatima.json | Pendiente |
| 81 | Nuestra Señora de Lourdes | Advocaciones marianas | `virgen-de-lourdes` | data/virgen-de-lourdes.json | Pendiente |
| 82 | Nuestra Señora de Luján | Advocaciones marianas | `virgen-de-lujan` | data/virgen-de-lujan.json | Pendiente |
| 83 | Nuestra Señora del Rosario de Chiquinquirá | Advocaciones marianas | `virgen-de-chiquinquira` | data/virgen-de-chiquinquira.json | Pendiente |
| 84 | Nuestra Señora de Coromoto | Advocaciones marianas | `virgen-de-coromoto` | data/virgen-de-coromoto.json | Pendiente |
| 85 | Nuestra Señora de Suyapa | Advocaciones marianas | `virgen-de-suyapa` | data/virgen-de-suyapa.json | Pendiente |
| 86 | Nuestra Señora de la Caridad del Cobre | Advocaciones marianas | `virgen-de-la-caridad-del-cobre` | data/virgen-de-la-caridad-del-cobre.json | Pendiente |
| 87 | Nuestra Señora de El Quinche | Advocaciones marianas | `virgen-de-el-quinche` | data/virgen-de-el-quinche.json | Pendiente |
| 88 | Nuestra Señora de Caacupé | Advocaciones marianas | `virgen-de-caacupe` | data/virgen-de-caacupe.json | Pendiente |
| 89 | Nuestra Señora de la Merced | Advocaciones marianas | `virgen-de-la-merced` | data/virgen-de-la-merced.json | Pendiente |
| 90 | Nuestra Señora de la Altagracia | Advocaciones marianas | `virgen-de-la-altagracia` | data/virgen-de-la-altagracia.json | Pendiente |
| 91 | Nuestra Señora de Copacabana | Advocaciones marianas | `virgen-de-copacabana` | data/virgen-de-copacabana.json | Pendiente |
| 92 | Santa María la Antigua | Advocaciones marianas | `santa-maria-la-antigua` | data/santa-maria-la-antigua.json | Pendiente |
| 93 | Nuestra Señora Reina de la Paz | Advocaciones marianas | `nuestra-senora-reina-de-la-paz` | data/nuestra-senora-reina-de-la-paz.json | Pendiente |
| 94 | Nuestra Señora de los Ángeles | Advocaciones marianas | `nuestra-senora-de-los-angeles` | data/nuestra-senora-de-los-angeles.json | Pendiente |
| 95 | La Purísima | Advocaciones marianas | `la-purisima` | data/la-purisima.json | Pendiente |
| 96 | Inmaculada Concepción de la Santísima Virgen María | Advocaciones marianas | `inmaculada-concepcion` | data/inmaculada-concepcion.json | Pendiente |
| 97 | Nuestra Señora de la Divina Providencia | Advocaciones marianas | `nuestra-senora-de-la-divina-providencia` | data/nuestra-senora-de-la-divina-providencia.json | Pendiente |
| 98 | Virgen de los Treinta y Tres | Advocaciones marianas | `virgen-de-los-treinta-y-tres` | data/virgen-de-los-treinta-y-tres.json | Pendiente |
| 99 | Nuestra Señora del Pilar | Advocaciones marianas | `nuestra-senora-del-pilar` | data/nuestra-senora-del-pilar.json | Pendiente |
| 100 | Nuestra Señora de la Almudena | Advocaciones marianas | `nuestra-senora-de-la-almudena` | data/nuestra-senora-de-la-almudena.json | Pendiente |
| 101 | Nuestra Señora de los Desamparados | Advocaciones marianas | `nuestra-senora-de-los-desamparados` | data/nuestra-senora-de-los-desamparados.json | Pendiente |
| 102 | Nuestra Señora de la Candelaria | Advocaciones marianas | `nuestra-senora-de-la-candelaria` | data/nuestra-senora-de-la-candelaria.json | Pendiente |
| 103 | Nuestra Señora de Las Lajas | Advocaciones marianas | `nuestra-senora-de-las-lajas` | data/nuestra-senora-del-rosario-de-las-lajas.json | Pendiente |
| 104 | Nuestra Señora del Valle | Advocaciones marianas | `virgen-del-valle` | data/nuestra-senora-del-valle.json | Pendiente |
| 105 | Nuestra Señora del Rosario de Chiquinquirá de Maracaibo | Advocaciones marianas | `virgen-de-chiquinquira-de-maracaibo` | data/nuestra-senora-del-rosario-de-chiquinquira-de-maracaibo.json | Pendiente |
| 106 | Nuestra Señora de El Cisne | Advocaciones marianas | `virgen-del-cisne` | data/nuestra-senora-de-el-cisne.json | Pendiente |
| 107 | Nuestra Señora de Andacollo | Advocaciones marianas | `virgen-de-andacollo` | data/nuestra-senora-del-rosario-de-andacollo.json | Pendiente |
| 108 | Nuestra Señora de Covadonga | Advocaciones marianas | `nuestra-senora-de-covadonga` | data/nuestra-senora-de-covadonga.json | Pendiente |
| 109 | Nuestra Señora de Montserrat | Advocaciones marianas | `virgen-de-montserrat` | data/nuestra-senora-de-montserrat.json | Pendiente |
| 110 | Nuestra Señora del Rocío | Advocaciones marianas | `virgen-del-rocio` | data/nuestra-senora-del-rocio.json | Pendiente |
| 111 | Nuestra Señora del Perpetuo Socorro | Advocaciones marianas | `nuestra-senora-del-perpetuo-socorro` | data/nuestra-senora-del-perpetuo-socorro.json | Pendiente |
| 112 | Nuestra Señora de la Dulce Espera | Advocaciones marianas | `nuestra-senora-de-la-dulce-espera` | data/nuestra-senora-de-la-dulce-espera.json | Pendiente |
| 113 | Divina Misericordia | Devociones | `divina-misericordia` | data/divina-misericordia.json | Pendiente |
| 114 | Espíritu Santo | Devociones | `espiritu-santo` | data/espiritu-santo.json | Pendiente |
| 115 | Sagrado Corazón de Jesús | Devociones | `sagrado-corazon-de-jesus` | data/sagrado-corazon-de-jesus.json | Pendiente |
| 116 | Divino Niño Jesús | Devociones | `divino-nino-jesus` | data/divino-nino-jesus.json | Pendiente |
| 117 | Santos Arcángeles Miguel, Gabriel y Rafael | Devociones | `santos-arcangeles` | data/santos-arcangeles.json | Pendiente |
| 118 | Señor de los Milagros de Buga | Devociones | `senor-de-los-milagros-de-buga` | data/senor-de-los-milagros-de-buga.json | Pendiente |
| 119 | Señor de los Milagros del Perú | Devociones | `senor-de-los-milagros-peru` | data/senor-de-los-milagros-peru.json | Pendiente |
| 120 | Novena de Aguinaldos (Navidad) | Navidad | `novena-de-aguinaldos` | `data/novena-de-aguinaldos.json` | Pendiente de incorporación |

## Historial de revisión

| Fecha | Novena | Resultado | PR / commit | Observaciones |
|---|---|---|---|---|
| 2026-12-24 | San José | Corrección editorial inicial aplicada; pendiente CI | PR #162 | Corregida la frase iconográfica; precisión sobre el oficio de José y el pasaje referido a María; añadida fuente vaticana y lectura bíblica breve para cada jornada, integrada en la vista diaria. |
| 2026-12-24 | San Antonio de Padua | Corrección editorial inicial aplicada; pendiente CI | Rama `feature/b4-san-antonio-audit` | Se fortaleció el día 8 con datos documentados sobre la predicación a favor de los pobres y se integraron lecturas bíblicas específicas para los nueve días. |
| 2026-12-24 | San Agustín de Hipona | Corrección editorial inicial aplicada; pendiente CI | Rama `feature/b4-san-agustin-audit` | Se añadieron lecturas bíblicas específicas para las nueve jornadas y una fuente vaticana adicional para documentar sus últimos días y la oración con los salmos penitenciales. |

