# Análisis integral — San Agustín de Hipona

**Estado:** investigación y propuesta integral preparadas; pendientes de aprobación editorial, derechos y control global de duplicados. No integrada.  
**Orden:** 3 de 119, confirmado en `data/catalog/santos.json`.  
**Archivo cotejado:** `data/san-agustin-de-hipona.json`.  
**SHA del JSON sin modificar:** `f0708bcfcae34bb02a700147f08902b72b99cbcd`.  
**Fecha de investigación:** 2026-12-31.

## 1. Corpus auténtico y fuentes

San Agustín dejó un corpus muy amplio. La audiencia de Benedicto XVI del 20-02-2008 resume el catálogo de Posidio: más de mil escritos y centenares de cartas y homilías conservadas. La propuesta prioriza textos auténticos de Agustín:
- *Confesiones* I,1,1; II,4,9; III,6,11; VIII,12,29; IX,9,22.
- *Sermo* 340,1; PL 38, col. 1483.
- *In Epistolam Ioannis ad Parthos*, Tractatus VII,8.

Las citas se cotejaron en original latino en ediciones CSEL/PL y repositorios patrísticos. Las traducciones españolas de trabajo son propias; no se presentan como traducciones publicadas. Se registraron las ubicaciones exactas y las URLs en `fuentes.json`.

La página de derechos de Bibliothek der Kirchenväter señala que, según su conocimiento, los textos accesibles no estarían sujetos a copyright, pero advierte que no sustituyen ediciones modernas. Esto no basta para resolver los derechos de una edición o transcripción digital concreta, ni la traducción propia. Derechos de todos los textos patrísticos: `cita_por_evaluar`.

## 2. Hilo conductor

**«Del corazón inquieto a una vida transformada por la verdad, la gracia y el servicio».**

Progresión:
1. Inquietud como comienzo de la búsqueda.
2. Examen de deseos, decisiones e influencias que nos alejan del bien.
3. Búsqueda intelectual de la verdad con humildad.
4. Respuesta concreta a la llamada de Cristo.
5. Acompañamiento, gratitud y comunidad.
6. Paso de la contemplación privada al servicio pastoral.
7. Caridad como raíz y criterio de la acción.
8. Oración y vida interior ante el Dios cercano y trascendente.
9. Perseverancia y esperanza.

Benedicto XVI insiste en que la conversión de Agustín no fue repentina ni quedó terminada con el bautismo: fue un camino que continuó hasta el final. Esta idea es central para no reducir la novena a un episodio del jardín.

## 3. Selección de lecturas y textos

| Día | Tema | Fuente | Referencia |
|---:|---|---|---|
| 1 | La inquietud del corazón | Agustín, *Confesiones* | I,1,1 |
| 2 | Las búsquedas que no llenan | Agustín, *Confesiones* | II,4,9 |
| 3 | La búsqueda de la verdad | Biblia: El libro del Pueblo de Dios | Proverbios 2,1-6 |
| 4 | La conversión | Agustín, *Confesiones*; Biblia | VIII,12,29; Romanos 13,13-14 |
| 5 | La gracia y la compañía | Agustín, *Confesiones* | IX,9,22 |
| 6 | El servicio | Agustín, *Sermo* | 340,1; PL 38,1483 |
| 7 | La caridad pastoral | Agustín, *In Epistolam Ioannis* | Tractatus VII,8 |
| 8 | La vida interior | Agustín, *Confesiones* | III,6,11 |
| 9 | La perseverancia y el legado | Biblia: El libro del Pueblo de Dios | 2 Corintios 4,16-18 |

Las tres referencias bíblicas nuevas (Proverbios 2,1-6; Romanos 13,13-14; 2 Corintios 4,16-18) se cotejaron en la traducción argentina de 1990. Romanos 13,13-14 ya está incluido dentro de la referencia general Romanos 13,11-14 del JSON actual; se propone normalizar la referencia, no duplicarla.

## 4. Decisiones editoriales y controles de contexto

- **Día 1:** la frase «Fecisti nos ad te...» abre las *Confesiones* como oración del obispo que mira retrospectivamente su vida; no es una declaración del joven Agustín en un episodio puntual.
- **Día 2:** el robo de las peras no se presenta como anécdota simpática. Se utiliza la reflexión adulta de Agustín sobre deseo, transgresión y presión del grupo.
- **Día 3:** el interés filosófico y el maniqueísmo se sitúan como etapas de búsqueda, no como caricatura de la razón ni como condena del estudio.
- **Día 4:** «Tolle lege» se presenta como relato e interpretación de Agustín. El pasaje bíblico que leyó fue Romanos 13,13-14. Se explica que la conversión continuó después del bautismo.
- **Día 5:** la frase sobre Mónica es un retrato de su hijo, no una cita de ella. Se incluye una advertencia para no convertir las convenciones matrimoniales patriarcales de otros pasajes del mismo capítulo en modelo normativo ni justificar violencia o sometimiento.
- **Día 6:** el texto de Sermo 340,1 se interpreta como humildad y responsabilidad pastoral. *Lumen gentium* 32 cita esta frase y confirma la referencia PL 38,1483.
- **Día 7:** «Dilige et quod vis fac» no es permiso para hacer cualquier cosa. El contexto inmediato explica que hablar, callar, corregir y perdonar deben nacer de la raíz de la caridad.
- **Día 8:** «Tu autem eras interior intimo meo...» no reduce a Dios a una parte del yo. Se conserva la tensión entre cercanía interior y trascendencia divina.
- **Día 9:** la perseverancia no se presenta como ausencia de sufrimiento; el texto bíblico trata de renovación interior y esperanza.

## 5. Control de repeticiones

- No se detectaron repeticiones entre las nueve jornadas.
- La búsqueda exacta en GitHub no devolvió coincidencias para las referencias nuevas, fragmentos latinos ni ubicaciones patrísticas consultadas.
- El día 4 usa Romanos 13,13-14, incluido en el recurso general Romanos 13,11-14 del JSON. Se normalizará al integrar, sin crear una duplicación.
- La cita general «Tarde te amé...» (Confesiones X,27,38) no se repite como lectura diaria.
- El control semántico global con las otras 116 novenas queda pendiente: la matriz todavía no contiene sus citas y reflexiones completas. No se declara ausencia absoluta de similitudes.

## 6. Derechos y estado

- Citas patrísticas: originales latinos cotejados; edición/transcripción digital y traducción propia pendientes de evaluación.
- Biblia: derechos de la traducción argentina de 1990 pendientes; no reproducir versículos completos hasta resolver permisos o excepción aplicable.
- Licencia del proyecto: CC BY-NC-SA 4.0. Cualquier fuente con licencia distinta o no identificada debe evaluarse antes de integrar.
- No se ha modificado `data/san-agustin-de-hipona.json`; no se ha integrado contenido ni validado la PWA.
- La propuesta completa, con vida, aprendizaje, contexto, reflexión, pregunta, intención, oración y acción para cada día, está en `PROPUESTA-EDITORIAL-SAN-AGUSTIN-DE-HIPONA.md`.

## 7. Estado cuantitativo

- Estructura (tema, título e intención) cotejada para San Agustín: 9/9.
- Auditoría editorial aprobada de San Agustín: 0/9; propuesta pendiente de aprobación.
- Derechos pendientes: 9/9.
- Integración: 0/9.
- Preparación estructural global tras este cotejo: 27/1.071 = 2,52%.
- Auditoría completa global: 0/1.071 = 0,00%.
- Novenas completamente cerradas: 0/119 = 0,00%.

No iniciar la cuarta novena hasta recibir la aprobación global de San Agustín.
