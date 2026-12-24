# B4 — Protocolo de auditoría individual de novenas

## Objetivo y alcance

La biblioteca parte de 119 novenas publicadas. Cada una debe pasar por una revisión individual, con evidencia y resolución de hallazgos. La Novena de Aguinaldos se incorporará como la novena 120; las siguientes se numerarán de forma consecutiva y pasarán por el mismo control.

La auditoría automática es un detector de riesgos, no una aprobación doctrinal ni editorial. Ninguna novena se considerará revisada solo porque su JSON sea válido o porque no tenga repeticiones exactas.

## Ficha obligatoria por novena

1. **Identidad y tradición:** nombre, categoría, celebración, origen y tradición devocional.
2. **Fuentes:** referencias primarias y eclesiales pertinentes; distinguir fuentes oficiales, académicas, históricas y tradición popular.
3. **Vida o contexto:** hechos comprobables, cronología, vocación, contexto histórico y límites de lo que se conoce.
4. **Progresión de nueve días:** cada día desarrolla un aspecto propio y mantiene continuidad temática.
5. **Oraciones:** apertura, oración diaria, oración propia, oraciones comunes y cierre; verificar que correspondan a la tradición de la novena.
6. **Integridad textual:** detectar omisiones, duplicaciones, fragmentos, errores ortográficos y cambios involuntarios en oraciones tradicionales.
7. **Citas y referencias:** toda cita atribuida debe tener referencia rastreable; no presentar paráfrasis como cita literal.
8. **Aplicación espiritual:** intención y compromiso concretos, coherentes con el tema del día, sin sustituir la oración tradicional.
9. **Experiencia de lectura:** orden de secciones, accesibilidad, visualización móvil y funcionamiento offline.
10. **Pruebas:** validación de datos, E2E, accesibilidad, Lighthouse, seguridad y regresión.

## Clasificación de hallazgos

- **Bloqueante:** texto incompleto o corrupto, oración tradicional alterada sin fuente, atribución falsa, error doctrinal claro, día ausente, fuente esencial rota o fallo funcional.
- **Mayor:** repetición sustancial, progresión débil, contexto histórico impreciso, intención inconexa, falta de fuente para afirmaciones importantes.
- **Menor:** ortografía, estilo, metadatos, etiquetas o ajustes de presentación.
- **Observación:** decisión editorial que requiere fuente o criterio humano, sin afirmar que sea un error.

## Reglas de edición

- Conservar literalmente las oraciones tradicionales cuando se dispone de una fuente verificable.
- No inventar citas, milagros, episodios biográficos ni aprobaciones eclesiales.
- Separar texto fuente, adaptación editorial y reflexión pastoral.
- Las reflexiones complementarias deben identificarse como contenido editorial de Amigos del Cielo.
- No homogeneizar las novenas hasta borrar su identidad: algunas tienen secuencias tradicionales propias.
- Las excepciones estructurales deben declararse por tipo en `prayerStructure`, no ocultarse con condicionales basados solo en nombres.

## Novena de Aguinaldos — número 120

Fuente primaria de incorporación: `Novena_de_Aguinaldos_Colombiana_Completa_PDF.pdf`, compartido en el proyecto.

Alcance exacto acordado:
- Incorporar las consideraciones de los nueve días (páginas 7–15 del PDF).
- Incorporar las oraciones comunes (páginas 3–6).
- Incorporar los gozos al Niño Jesús (páginas 16–17).
- Excluir la tabla de contenido y los villancicos (páginas 18–19).
- No reconstruir de memoria ni reemplazar los textos del PDF por paráfrasis.
- Orden diario de la aplicación: consideración del día; oración para todos los días; oración a la Santísima Virgen María; oración a San José; gozos; oración al Niño Jesús.
- Conservar las indicaciones de Gloria, Avemaría y Padrenuestro tal como aparecen en la fuente. El día 9 indica expresamente que todo lo demás se reza como en el día primero.
- Mantener una estructura tradicional independiente del flujo general de novenas.

## Automatización

`npm run audit:novena-content` inspecciona todos los contenidos publicados y detecta:
- días faltantes o desordenados;
- oraciones de apertura o cierre ausentes;
- campos de oración común ausentes;
- falta de registro de fuentes;
- repeticiones textuales exactas entre días;
- contenidos demasiado breves que merecen revisión.

El resultado automático orienta el trabajo y no sustituye la lectura comparada con las fuentes.

## Estado de trabajo

- [x] Definir el protocolo de revisión individual.
- [x] Añadir auditoría automática inicial de los contenidos publicados.
- [ ] Ejecutar y analizar el informe de los 119 contenidos.
- [ ] Resolver hallazgos por lotes pequeños, con revisión de cada novena.
- [ ] Incorporar la Novena de Aguinaldos como número 120 desde el PDF.
- [ ] Mantener un registro de estado, fuentes y decisiones para cada novena.
