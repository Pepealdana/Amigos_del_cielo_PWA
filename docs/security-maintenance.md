# Seguridad, mantenimiento y compatibilidad

## Alcance

Este documento registra la línea base técnica de la etapa de seguridad y mantenimiento. No sustituye una auditoría externa ni certifica por sí solo la ausencia de vulnerabilidades.

## Estado de la línea base revisada

- [x] El repositorio usa `package-lock.json` y las dependencias directas están fijadas a versiones exactas.
- [x] El flujo de dependencias ejecuta `npm ci`, `npm audit --audit-level=high` y `npm audit signatures`.
- [x] La auditoría de dependencias se programa semanalmente y también se ejecuta en PR.
- [x] CodeQL analiza JavaScript/TypeScript en PR, cambios de código y ejecución programada.
- [x] El SBOM CycloneDX se genera en CI, valida su estructura y se publica como artefacto con retención de 30 días.
- [x] Los workflows declaran permisos mínimos `contents: read` en el nivel global y elevan `security-events: write` solo para CodeQL.
- [x] Checkout usa `persist-credentials: false`.
- [x] El Service Worker limita las peticiones interceptadas a GET del mismo origen.
- [x] La caché de imágenes dinámicas está limitada a 160 entradas.
- [x] El almacenamiento funcional usa cinco claves locales documentadas: favoritos, progreso, configuración, intenciones y patrono anual.
- [x] Existe una política de reporte responsable en `SECURITY.md`.

## Validaciones añadidas en esta etapa

- Pruebas de regresión de anchura en 320, 360, 375, 390 y 430 px para Inicio, Santos, Biblioteca, Rosario, Inspiración y Configuración.
- Pruebas de política de almacenamiento: claves locales permitidas, ausencia de claves de sesión y limpieza limitada a claves propias.

## Criterios de aceptación

1. Ninguna ruta probada genera desplazamiento horizontal involuntario en los anchos móviles cubiertos.
2. Las claves locales creadas por la aplicación coinciden con `STORAGE_KEYS`; no se guardan datos en `sessionStorage`.
3. Las operaciones de limpieza no eliminan claves ajenas al producto.
4. `npm audit`, verificación de firmas, CodeQL, E2E, Lighthouse y SBOM finalizan satisfactoriamente.
5. La instalación y actualización se verifican en los proyectos Chromium Android y WebKit iPhone; el emulador no sustituye la prueba en dispositivos físicos.

## Límites conocidos

- Playwright emula tamaños y motores, pero no demuestra por sí solo el comportamiento de todos los modelos Android ni de cada versión de iOS.
- La auditoría npm informa vulnerabilidades conocidas en el momento de ejecución; debe repetirse periódicamente.
- Los datos de progreso, favoritos, configuración e intenciones permanecen en el almacenamiento local del navegador. No se sincronizan entre dispositivos.
- No se debe guardar información sensible, credenciales ni secretos en el almacenamiento local.

## Procedimiento de recuperación

1. Antes de actualizar, conservar una copia exportada desde la función de respaldo de la aplicación cuando esté disponible.
2. Si una actualización falla, cerrar y volver a abrir la PWA con conexión para permitir que el Service Worker obtenga el App Shell vigente.
3. No borrar los datos del sitio como primer paso: esto puede eliminar progreso, favoritos y preferencias.
4. Si el problema persiste, registrar versión instalada, navegador, sistema operativo, ruta afectada y pasos de reproducción.
5. Restaurar el respaldo desde la función de recuperación de la aplicación solo después de comprobar que el archivo corresponde a Amigos del Cielo.
6. Ante una vulnerabilidad, no publicar detalles explotables en una issue pública; seguir el canal privado descrito en `SECURITY.md`.

## Verificación automatizada de instalabilidad

La suite `tests/pwa-installability.spec.js` comprueba que la página publique un único manifiesto accesible, que el modo sea `standalone`, que el inicio permanezca dentro del alcance declarado y que los iconos declarados (192×192 y 512×512) existan y se sirvan con tipo WebP. Estas comprobaciones verifican los metadatos y la disponibilidad de los recursos; no sustituyen la instalación manual desde Chrome o Safari ni certifican la experiencia de instalación en cada dispositivo.

## Próximas verificaciones

- Revisión visual manual en iPhone y Android físicos.
- Inspección de resultados de `npm audit` y alertas de Dependabot.
- Comprobación de instalación, actualización y rollback del Service Worker en dispositivos reales.
- Revisión de almacenamiento y permisos del navegador en las versiones soportadas.
