# Informe inicial de auditoría automática — 119 novenas

**Ejecución:** 24 de diciembre de 2026  
**Alcance:** 119 contenidos publicados en los catálogos de Santos, Beatos, María y Devociones.  
**Herramienta:** `npm run audit:novena-content`.

## Resultado

| Indicador | Resultado |
|---|---:|
| Contenidos publicados inspeccionados | 119 |
| Sin alertas estructurales del detector | 3 |
| Requieren revisión editorial | 116 |
| Archivos bloqueados o JSON ilegible | 0 |
| Novenas con al menos una repetición textual exacta entre días | 34 |

El detector de contenido breve utiliza un umbral de 35 palabras únicamente en narración de vida, aprendizaje y oración. No penaliza reflexiones, intenciones ni compromisos por ser concisos. Una alerta no equivale automáticamente a un error: señala qué debe leer y decidir una persona.

## Repeticiones exactas detectadas

Estas 34 novenas contienen al menos un campo diario idéntico en dos o más jornadas. La revisión debe comprobar si la repetición es legítima (por ejemplo, una oración fija) o si sustituye indebidamente el contenido propio de cada día.

1. Santa Eduviges de Silesia
2. San Óscar Arnulfo Romero
3. Santo Domingo Savio
4. San Alfonso María de Ligorio
5. San Jerónimo
6. San John Henry Newman
7. San Juan María Vianney
8. San Nicolás de Tolentino
9. Beato Fulton J. Sheen
10. Nuestra Señora de la Caridad del Cobre
11. Nuestra Señora de El Quinche
12. Nuestra Señora de Caacupé
13. Nuestra Señora de la Merced
14. Nuestra Señora de la Altagracia
15. Nuestra Señora de Copacabana
16. Santa María la Antigua
17. Nuestra Señora Reina de la Paz
18. Nuestra Señora de los Ángeles
19. La Purísima
20. Inmaculada Concepción de la Santísima Virgen María
21. Nuestra Señora de la Divina Providencia
22. Virgen de los Treinta y Tres
23. Nuestra Señora del Pilar
24. Nuestra Señora de la Almudena
25. Nuestra Señora de los Desamparados
26. Nuestra Señora de la Candelaria
27. Nuestra Señora de Las Lajas
28. Nuestra Señora del Valle
29. Nuestra Señora del Rosario de Chiquinquirá de Maracaibo
30. Nuestra Señora de El Cisne
31. Nuestra Señora de Andacollo
32. Nuestra Señora de Covadonga
33. Nuestra Señora de Montserrat
34. Nuestra Señora del Rocío

## Primeros hallazgos confirmados al leer los archivos

- **Santa Eduviges:** `learning.text` se repite en los nueve días, aunque las consideraciones biográficas varían. Hay que escribir aprendizajes específicos de cada jornada, sin perder el hilo temático.
- **San Óscar Romero:** `life.text` y `intention.text` se repiten en los nueve días. Las intenciones deben corresponder a cada tema; las consideraciones deben apoyarse en el testimonio documentado y no en frases genéricas.
- **Santo Domingo Savio:** la intención se repite del día 1 al 8. Los días ya tienen temas distintos, por lo que se debe corregir esa plantilla común.
- **San Alfonso María de Ligorio:** la misma biografía breve aparece como `life.text` en los nueve días. Debe dividirse en episodios documentados y pertinentes a cada tema.
- **San Jerónimo:** la misma biografía aparece en los nueve días. Debe distribuirse el contenido histórico y espiritual por etapas, evitando atribuir episodios sin fuente.

## Prioridad de trabajo

1. Resolver primero las repeticiones exactas de campos narrativos.
2. Revisar las 116 alertas de contenido breve para distinguir síntesis válida de desarrollo insuficiente.
3. Contrastar cada novena con sus fuentes y con la tradición que le corresponde.
4. Registrar por novena qué se revisó, qué se modificó, qué se conservó y por qué.
5. Repetir la auditoría automática y las pruebas de la aplicación después de cada lote.

## Limitaciones

El análisis es textual y estructural. No comprueba por sí solo la fidelidad de una oración frente a una edición impresa, la autoridad de una fuente, la precisión histórica, ni la corrección doctrinal. Esas decisiones requieren cotejo documental y revisión editorial individual.
