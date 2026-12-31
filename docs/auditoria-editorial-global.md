# Auditoría editorial global de novenas

## Alcance

El catálogo vigente contiene **121 novenas publicadas**: 68 Santos, 9 Beatos, 35 advocaciones marianas y 9 devociones. La auditoría cubre las **121 novenas**: 119 siguen la estructura estándar y dos tienen estructuras especiales con validación propia:

- **Divina Misericordia:** conservar literalmente el texto y la secuencia del Diario de Santa Faustina. No aplicar reescritura, normalización ni ampliación editorial.
- **Novena de Navidad / Aguinaldos:** contenido tradicional colombiano independiente, con su orden y oraciones propias; no se somete al esquema estándar.

El total se calcula desde los cuatro catálogos maestros publicados, no desde una cifra codificada manualmente. El auditor informa el total de 121, separa 119 novenas estándar y 2 especiales, y valida los archivos y campos específicos de cada estructura.

## Política de traducción bíblica

La traducción de referencia para las novenas es **El libro del Pueblo de Dios (traducción argentina, 1990)**, de Armando J. Levoratti y Alfredo B. Trusso, consultada en el archivo oficial de la Santa Sede. Se prioriza su lenguaje contemporáneo y su canon católico completo de 73 libros. Torres Amat 1883–1884 deja de utilizarse como fuente para nuevas citas.

La consulta en Vatican.va no concede permiso de reproducción. El archivo identifica Copyright © Libreria Editrice Vaticana; la edición impresa identifica derechos del texto bíblico de Fundación Palabra de Vida y Editorial Verbo Divino y prohíbe la reproducción sin autorización expresa. Toda cita literal permanece `cita_por_evaluar` hasta documentar autorización o evaluación jurídica. Véase `docs/auditoria-lecturas/POLITICA-FUENTES-BIBLICAS.md`.

Se identificaron 37 citas de Torres Amat pendientes de migración individual en cinco novenas. No hacer reemplazos automáticos ni modificar JSON de la PWA sin autorización técnica explícita.

## Línea base del diagnóstico automático

La ejecución de CI debe encontrar 121 novenas publicadas: 119 estándar y 2 especiales validadas con sus propios criterios, sin archivos bloqueados ni errores de catálogo. La línea base detectó 13 casos de repetición exacta en `life.text`. Se realizó una intervención en las 13 fichas: cada uno de sus nueve días recibió un texto diferenciado, tomando como base el relato histórico ya registrado y añadiendo una aplicación espiritual coherente con el tema del día. La intervención no añade episodios históricos nuevos ni modifica la historia general. La revisión humana de contenido y oración se completó en las 13/13 fichas intervenidas: en todas se revisaron las nueve jornadas y sus oraciones, y las 66 referencias bibliográficas del grupo quedaron enlazadas directamente. Esta etapa no está pendiente ni se reabre. Se corrigieron fechas históricas, atribuciones y ámbitos litúrgicos. Permanecen únicamente observaciones documentales puntuales, no una revisión general de las novenas: se localizó y verificó el documento primario de la Santa Sede de 18 de mayo de 1920, publicado en Acta Apostolicae Sedis, vol. XIII (1921), que concede a la iglesia de San Juan de Dios de Maracaibo el título y dignidad de Basílica Menor y terminar de ajustar los rangos litúrgicos que deben quedar limitados a su calendario territorial. La aprobación de cada rango se registra solo cuando existe fuente eclesial explícita. El cribado de línea base detectó 2.389 campos con menos de 35 palabras. **La longitud se trata como señal para lectura, no como error ni criterio de aprobación**: una oración breve puede ser válida.

La comprobación de trazabilidad examinó 535 referencias declaradas: 451 tienen título y URL directa, mientras 84 son referencias sin enlace directo. Hay 18 novenas con al menos una referencia sin enlace y 20 sin ninguna fuente enlazada (incluidas 2 sin referencias declaradas). La validación de catálogos también emitió 63 advertencias de metadatos: 23 rangos litúrgicos ausentes, 7 diferencias de identificadores que pueden ser alias históricos, 6 diferencias de nombre y 26 discrepancias de campos `feast` (las categorías pueden solaparse). Son pendientes de reconciliación, no prueba automática de error doctrinal.

El diagnóstico automático no certifica fuentes ni fidelidad doctrinal.

## Recursos visuales y licencias

El repositorio contiene 124 imágenes bajo `assets/images/`. Se generó el inventario `docs/asset-licensing-audit.csv`; los 124 recursos quedan pendientes de verificar en cuanto a origen, autoría, licencia y atribución. La licencia MIT del repositorio cubre el código, no concede automáticamente derechos sobre imágenes ni textos. Los metadatos CC BY-NC-SA 4.0 presentes en los JSON describen el contenido declarado, pero no constituyen por sí solos evidencia de licencia de cada imagen.

## Secuencia diaria objetivo

Para cada novena estándar, salvo particularidades legítimas documentadas; Divina Misericordia y Aguinaldos se revisan con sus estructuras protegidas propias:

1. Señal de la cruz: «En el nombre del Padre, del Hijo y del Espíritu Santo. Amén».
2. Oración inicial o «todos los días», común a los nueve días y adecuada a la advocación, santo o devoción.
3. Consideración propia del día: relato histórico, episodio biográfico, contexto bíblico o desarrollo espiritual, con mayor amplitud y progresión real entre días.
4. Puente narrativo breve que conecte la consideración con la enseñanza y la reflexión.
5. Reflexión espiritual y propósito concreto, sin fragmentos inconexos ni frases de relleno.
6. Intención del día y oración propia del día, relacionadas con el contenido y sin repetir plantillas.
7. Oraciones complementarias tradicionales (Padre Nuestro, Ave María, Gloria, Salve u otras) en el lugar que corresponda según la tradición de esa novena.
8. Acción para marcar el día como rezado, después de que el usuario haya podido recorrer toda la secuencia.

No se debe inventar una oración tradicional ni atribuirla a una fuente sin evidencia. Cuando la novena tenga una estructura histórica distinta, se documenta y se respeta.

## Criterios de auditoría por novena

- Integridad: archivo JSON válido, identificador coherente y duración declarada.
- Secuencia: oración inicial, nueve consideraciones y oración final cuando corresponda.
- Progresión: cada día aporta un episodio, enseñanza o aspecto diferente; no se acepta copiar y pegar para completar longitud.
- Continuidad: transiciones que permitan una oración guiada fluida de principio a fin.
- Profundidad: consideración suficientemente desarrollada y reflexión conectada con ella.
- Oración: texto diario propio y adecuado; no confundir la oración del día con oraciones complementarias.
- Tradición: orden y ubicación de oraciones adicionales documentados para cada novena.
- Fuentes: citas, referencias bíblicas, historia y documentos eclesiales verificables, con atribución precisa.
- Fidelidad doctrinal: no atribuir a santos palabras, episodios o enseñanzas no sustentadas.
- Experiencia: comprobar visualización, navegación, accesibilidad, modo oscuro y persistencia del marcado.

## Niveles de estado

- **Inventariada:** archivo localizado y asociado a un registro publicado.
- **Diagnóstico estructural:** el auditor automático ha comprobado archivos, campos, numeración y estructura; las repeticiones se informan como señales editoriales independientes.
- **Intervención editorial:** se han corregido los hallazgos de contenido y secuencia.
- **Verificación de fuentes:** las afirmaciones y citas tienen respaldo comprobable.
- **Validación funcional:** pruebas de la experiencia de oración superadas.
- **Cerrada:** todos los criterios aplicables aprobados y cambio integrado en main.

Un resultado automático «sin incidencias estructurales» no equivale a auditoría doctrinal o editorial cerrada. Las métricas deben informar cada nivel por separado.

## Eficiencia y control de cambios

- Ejecutar primero el diagnóstico automático sobre el catálogo completo.
- Priorizar por gravedad: archivos ausentes/JSON inválido, secuencia incompleta, repeticiones, fuentes y calidad narrativa.
- Trabajar lotes de hasta diez novenas, agrupando cambios coherentes en PRs.
- Ejecutar validación rápida por lote y regresión funcional por grupo; ejecutar la batería completa antes de integrar.
- Mantener un registro por novena con hallazgos, cambios, fuentes, nivel alcanzado y commit/PR.
- No actualizar contadores de cierre por cambios parciales ni por la mera apertura de un PR.

## Exclusiones protegidas

La automatización no debe excluir del contador ninguna novena publicada. Divina Misericordia (prayerStructure.type = divine-mercy) y Novena de Aguinaldos (traditional-christmas) se incluyen en el total de 121 y se validan con reglas especiales, sin aplicarles el esquema estándar.
