# Roadmap — Amigos del Cielo

## Estado de referencia

- **Versión funcional:** 1.9.6, definida en `js/config/appConfig.js`.
- **Novenas publicadas:** 121.
- **Service Worker:** `amigos-del-cielo-v509`.
- **Rama principal:** `main`.
- **Estado:** etapa 1.9.6 en cierre de estabilización; las siguientes mejoras deben planificarse como una etapa nueva.

La versión funcional identifica el producto. El identificador de caché del Service Worker controla la renovación de recursos en los dispositivos. No deben confundirse ni actualizarse de forma automática al mismo ritmo.

## Etapa 1.9.6 — estabilización y cierre

La etapa actual consolida la experiencia de oración, el progreso de novenas y la confiabilidad de la PWA.

- [x] Mantener 121 novenas publicadas en el catálogo.
- [x] Integrar la Novena de Aguinaldos y respetar su secuencia tradicional.
- [x] Verificar el orden de oraciones y gozos, incluidas sus doce estrofas.
- [x] Reforzar el guardado atómico de la finalización de novenas.
- [x] Informar sobre migraciones de progreso que no se hayan podido completar.
- [x] Mejorar contraste y accesibilidad de componentes de interfaz.
- [x] Actualizar el Service Worker a caché v509 con migración desde v508.
- [x] Mantener validaciones E2E, seguridad, CodeQL, Lighthouse y controles de dependencias.
- [x] Actualizar README, historial de cambios y documentación operativa.

La etapa se considera cerrada cuando los checks de PR y las ejecuciones posteriores a la fusión en `main` finalizan correctamente y se completa la comprobación funcional de la PWA publicada.

## Dirección tecnológica permanente: PWA + TWA

La PWA seguirá siendo el producto principal y la fuente de verdad. A medio plazo se contempla distribuirla también mediante Trusted Web Activity (TWA) en Google Play.

Principios:
- [x] Mantener una sola base de código web.
- [x] Mantener GitHub Pages como canal web.
- [ ] Confirmar una URL de producción estable para TWA.
- [ ] Configurar Digital Asset Links (`/.well-known/assetlinks.json`).
- [ ] Definir identidad Android y firma de publicación.
- [ ] Generar y validar Android App Bundle (AAB).
- [ ] Ejecutar pruebas específicas de TWA.
- [ ] Preparar ficha y requisitos de Google Play.

No crear una aplicación Android independiente ni duplicar lógica de negocio sin una decisión arquitectónica justificada.

## Próximas líneas de evolución

Estas líneas son propuestas, no compromisos incluidos en la versión 1.9.6. Cada una requiere priorización, alcance y criterios de aceptación.

### Calidad editorial y contenido
- [ ] Mantener auditoría de las 121 novenas: estructura, fuentes, citas, fechas y coherencia doctrinal.
- [ ] Revisar progresivamente la exactitud de celebraciones y calendarios por país, con fuentes eclesiales apropiadas.
- [ ] Mejorar trazabilidad de fuentes y diferenciar datos históricos, tradición devocional y redacción editorial.

### Experiencia y accesibilidad
- [ ] Completar auditoría WCAG con revisión manual y pruebas en dispositivos reales.
- [ ] Continuar pruebas físicas en Android e iOS, especialmente instalación, actualización y modo offline.
- [ ] Medir rendimiento real y optimizar imágenes o recursos solo cuando la auditoría lo justifique.
- [ ] Revisar la experiencia de lectura y navegación con usuarios.

### Funciones futuras
- [ ] Evaluar notificaciones locales o push, considerando permisos y privacidad.
- [ ] Evaluar audio y lectura por voz.
- [ ] Diseñar sincronización entre dispositivos solo si existe una necesidad clara y un modelo de privacidad adecuado.
- [ ] Planificar internacionalización y otros idiomas después de consolidar la experiencia en español.

## Reglas para iniciar una nueva etapa

1. Definir el problema y el resultado esperado antes de programar.
2. Establecer criterios de aceptación y pruebas de regresión.
3. Mantener cambios acotados y revisables mediante PR.
4. No fusionar con checks requeridos ausentes, pendientes, cancelados o fallidos.
5. Actualizar la versión funcional solo cuando corresponda a un cambio de producto.
6. Actualizar la caché del Service Worker cuando cambien recursos cacheados o el App Shell.
7. Verificar las ejecuciones posteriores al merge y el despliegue.
8. Actualizar README, CHANGELOG y documentos afectados.

