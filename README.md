# Amigos del Cielo

**Camina junto a los santos cada día.**

Amigos del Cielo es una aplicación web progresiva (PWA) católica, en español, orientada a la oración, el conocimiento de los santos y beatos, las advocaciones marianas, las devociones y el acompañamiento del camino espiritual personal.

La aplicación busca presentar a los santos como personas reales que recorrieron un camino de fe: algunos comenzaron su entrega a Dios desde muy jóvenes; otros vivieron procesos de conversión; otros encontraron a Cristo en medio de la vida cotidiana, el sufrimiento, las dificultades o las responsabilidades de su época.

> La aplicación no pretende presentar a los santos como personas perfectas desde el comienzo, sino como testimonios de una vida orientada hacia Cristo.

## Objetivo

El objetivo de Amigos del Cielo es reunir en una sola herramienta digital contenidos de oración y formación católica que normalmente se encuentran dispersos entre páginas web, documentos y aplicaciones diferentes.

La aplicación está diseñada para:

- facilitar la oración de novenas;
- acompañar el progreso de una novena día a día;
- permitir conocer la vida, celebración, patronazgos y virtudes de santos y beatos;
- descubrir advocaciones marianas y devociones;
- ayudar a encontrar testimonios relacionados con una situación o una virtud que el usuario quiera cultivar;
- conservar favoritos y progreso de manera local;\n- exportar y restaurar copias de seguridad JSON desde Configuración;
- ofrecer una experiencia instalable como aplicación en dispositivos compatibles;
- funcionar parcialmente sin conexión gracias a su arquitectura PWA y Service Worker.

## Alcance actual

**Versión actual: 1.8.0**

La versión 1.5.0 consolida la experiencia de descubrimiento y continuidad: Mi Camino, exploración por virtudes e intenciones, descubrimiento variable del catálogo y adaptación responsive para pantallas móviles.

La versión actual integra:

- Biblioteca espiritual.
- Catálogo de santos.
- Catálogo de beatos.
- Catálogo de María y advocaciones marianas.
- Catálogo de devociones.
- Novenas de nueve días.
- Historias y fichas biográficas.
- Patronazgos y virtudes.
- Búsqueda y exploración.
- Favoritos.
- Mi Camino.
- Seguimiento del progreso de novenas.
- Mi amigo del año.
- Configuración de tema claro/oscuro y tamaño de texto.
- Compartir contenidos y la aplicación.
- Instalación como PWA.
- Soporte de funcionamiento offline mediante Service Worker.
- Sistema central de oraciones comunes mediante `data/oraciones.json`.
- Oraciones comunes compartidas entre las novenas mediante `prayerStructure`.
- Soporte de estructuras especiales para Divina Misericordia y Espíritu Santo.
- Selección de contexto regional hispanohablante como base para la expansión del catálogo.
- URLs internas con deep links mediante ?ruta=.
- Historial Atrás/Adelante integrado con el router.
- Pruebas E2E de navegación, deep links y offline en escritorio y Android emulado.

## Arquitectura

Amigos del Cielo utiliza una arquitectura web estática y modular.

No requiere un servidor backend propio ni una base de datos remota para las funciones principales.

### Tecnologías

- HTML5
- CSS3
- JavaScript
- JSON
- Progressive Web App (PWA)
- Service Worker
- Web Storage / localStorage
- GitHub Pages
- GitHub Actions
- CodeQL
- Dependabot
- Lighthouse CI

Se mantiene deliberadamente una arquitectura sencilla para reducir dependencias, facilitar el mantenimiento y permitir que la aplicación sea desplegada como sitio estático.

### Dirección tecnológica a medio plazo: PWA + TWA

La PWA seguirá siendo la aplicación principal y la fuente de verdad del proyecto. A medio plazo se contempla añadir una **Trusted Web Activity (TWA)** para distribuir Amigos del Cielo en Google Play.

Esta transición debe realizarse sobre el mismo proyecto:

- un solo repositorio;
- una sola base de código para la aplicación;
- sin duplicar la lógica de negocio;
- GitHub Pages/web como canal PWA;
- Google Play como canal adicional mediante la capa TWA.

Todas las decisiones estructurales futuras deben preservar esta posibilidad. La preparación de TWA no forma parte de la implementación inmediata de V1.5.

## Estructura del repositorio

```text
Amigos_del_cielo_PWA/
│
├── index.html
├── manifest.json
├── service-worker.js
│
├── assets/
│   ├── icons/
│   └── images/
│       └── santos/
│
├── css/
│   ├── style.css
│   ├── 01-base.css
│   ├── 02-layout.css
│   ├── 03-components.css
│   ├── 04-utilities.css
│   ├── 05-themes.css
│   ├── 06-pwa.css
│   ├── 07-design-system-v15.css
│   └── 08-visual-v15.css
│
├── data/
│   ├── catalog/
│   │   ├── santos.json
│   │   ├── beatos.json
│   │   ├── maria.json
│   │   ├── devociones.json
│   │   └── paises.json
│   │
│   └── *.json
│       └── contenidos detallados de santos,
│           beatos, advocaciones, devociones y novenas
│
├── js/
│   ├── app.js
│   ├── router.js
│   ├── config/
│   ├── state/
│   ├── services/
│   ├── utils/
│   └── render/
│       ├── home/
│       ├── novena/
│       └── shared/
│
├── scripts/
│   ├── validate-data.js
│   └── validate-app.js
│
├── docs/
│
├── .github/
│   ├── dependabot.yml
│   └── workflows/
│       ├── validate-data.yml
│       ├── codeql.yml
│       └── lighthouse.yml
│
├── .lighthouserc.js
├── CHANGELOG.md
├── SECURITY.md
└── README.md
```

## Cómo funciona

### 1. Catálogos

Los archivos de `data/catalog/` contienen los metadatos utilizados para construir el catálogo.

Cada contenido publicado utiliza un identificador y una referencia `sourceFile` hacia su archivo detallado.

Esto permite separar:

- información necesaria para listar y buscar;
- contenido completo que se carga cuando el usuario lo necesita.

### Catálogo actual

El catálogo actual contiene **119 registros publicados**:

- 68 santos.
- 9 beatos.
- 35 advocaciones marianas.
- 7 devociones.

Los 119 registros están distribuidos en los cuatro catálogos canónicos de la aplicación.

La distribución de estructuras de oración documentada en la matriz histórica v1.4 es:

- 105 `standard-novena`.
- 1 `divine-mercy`.
- 1 `holy-spirit`.
- 5 `devotion-novena`.

### 2. Contenido detallado

Los archivos JSON de `data/` contienen el contenido de cada santo, beato, advocación o devoción.

Las novenas incluyen sus días y elementos de oración correspondientes.

### 3. Estado de la aplicación

El estado se mantiene en módulos JavaScript y el almacenamiento local conserva información específica del usuario, como:

- favoritos;
- progreso de novenas;
- preferencias;
- configuraciones;
- santo elegido como amigo del año.

Los datos personales de uso no requieren una cuenta para las funciones actuales.

### 4. Navegación

`router.js` centraliza las rutas principales de la aplicación.

Entre ellas:

- Inicio
- Biblioteca
- Santos
- Beatos
- María
- Novenas
- Devociones
- Favoritos
- Mi Camino
- Progreso
- Configuración
- Participa
- Acerca de

### 5. Sistema central de oraciones

Las oraciones comunes se mantienen en `data/oraciones.json` para evitar duplicación de contenido entre las novenas.

El servicio `js/services/oracionesService.js` permite cargar y resolver las oraciones por identificador. Las novenas indican mediante `prayerStructure.closingPrayers` qué oraciones comunes utilizan.

Las oraciones propias de cada día continúan almacenadas en los archivos JSON de cada novena y se indican mediante `prayerStructure.dailyPrayerFields`.

Actualmente las oraciones comunes principales son:

- Padre Nuestro.
- Ave María.
- Gloria.

La matriz `docs/matriz-oraciones-v1.4.md` documenta la validación de las 112 estructuras de oración.

### 6. Service Worker

`service-worker.js` proporciona las funciones PWA y administra la caché.

La estrategia actual combina:

- precarga de recursos importantes;
- caché para recursos estáticos;
- actualización de determinados datos desde la red;
- recuperación desde caché cuando el dispositivo está sin conexión.

Cada actualización importante del Service Worker utiliza una nueva versión de caché para evitar que dispositivos con una versión anterior conserven recursos incompatibles.

## Calidad y validación

El repositorio incorpora validaciones automáticas mediante GitHub Actions.

### Validación de integridad

`validate-data.js` y `validate-app.js` comprueban, entre otros aspectos:

- JSON válido;
- sintaxis JavaScript;
- estructura de catálogos;
- identificadores;
- referencias `sourceFile`;
- rutas de imágenes;
- recursos locales;
- recursos del Service Worker;
- caché;
- acciones y rutas interactivas reconocibles.

### Code Scanning

CodeQL analiza el código JavaScript/TypeScript en busca de vulnerabilidades y problemas de seguridad.

### Dependabot

Dependabot supervisa las dependencias de GitHub Actions y puede proponer actualizaciones mediante Pull Requests.

En este proyecto se supervisan las Actions utilizadas por los workflows. No se añade npm como dependencia de la aplicación únicamente para utilizar Dependabot.

### Lighthouse CI

Lighthouse CI audita la aplicación en los eventos configurados (Pull Requests, cambios seleccionados en `main` y ejecución manual) en:

- rendimiento;
- accesibilidad;
- buenas prácticas;
- SEO.

Los umbrales actuales funcionan como advertencias para permitir observar primero el comportamiento real de la aplicación antes de convertir las métricas en bloqueos de despliegue.

## Despliegue

La aplicación está preparada para ejecutarse como sitio estático mediante GitHub Pages.

El flujo general es:

```text
Cambio en el repositorio
        ↓
GitHub Actions
        ↓
Validación de datos e integridad
        ↓
CodeQL
        ↓
Lighthouse CI
        ↓
GitHub Pages
        ↓
Usuario
```

La aplicación no necesita un backend para las funciones actualmente implementadas.

## Seguridad

La aplicación no solicita actualmente una cuenta de usuario ni almacena contraseñas.

Las preferencias y el progreso se almacenan localmente en el dispositivo.

La política y las consideraciones de seguridad se documentan adicionalmente en [SECURITY.md](SECURITY.md).

La ausencia de backend reduce la superficie de ataque asociada a autenticación, bases de datos y APIs privadas, pero no elimina riesgos propios de una aplicación web. Por ello se mantienen validaciones automáticas y análisis de código.

## Contenido

Amigos del Cielo busca mantener una línea editorial propia.

Los contenidos se redactan y adaptan para la aplicación y no se pretende reproducir literalmente textos protegidos de terceros.

Cuando una información, cita o dato requiere respaldo documental, debe procurarse una fuente adecuada y distinguir entre:

- cita textual;
- información histórica;
- tradición devocional;
- interpretación;
- contenido editorial de la aplicación.

## Alcance futuro

El proyecto contempla una evolución progresiva.

### V1.6 — constancia y camino

A partir de la sugerencia de usuarios jóvenes y de la necesidad de dar continuidad al uso de la aplicación, se contempla una evolución de **Mi Camino** centrada en la constancia de oración y los vínculos personales con los contenidos completados.

La primera etapa será deliberadamente sencilla:

- racha de oración y continuidad diaria;
- progreso personal;
- hitos de novenas completadas;
- reconocimientos o **méritos** relacionados con el camino, evitando convertir la oración en una competición;
- posibilidad de recuperar el camino después de un día sin actividad, evitando una experiencia de culpa o castigo.

Una segunda capa podrá desarrollar colecciones personales:

- **Mis amigos del cielo:** espacio donde aparecen santos y beatos con los que el usuario ha completado una novena.
- **Jardín de María:** espacio específico para las advocaciones marianas cuyas novenas haya completado el usuario.
- **Mis devociones:** espacio separado para las devociones cuyas novenas haya completado el usuario.

Estos espacios deben representar un camino personal de descubrimiento y amistad espiritual, no una puntuación de mérito religioso.

La función será transversal: debe resultar útil para jóvenes sin convertir toda la aplicación en una experiencia juvenil. Quien solamente quiera rezar una novena podrá hacerlo sin depender de la gamificación.

### Distribución futura: TWA / Google Play

La evolución tecnológica prevista mantiene la PWA como aplicación principal y contempla posteriormente una **Trusted Web Activity (TWA)** para Android.

La transición deberá:

- utilizar el mismo repositorio;
- conservar la misma base de código de la aplicación;
- evitar duplicar lógica de negocio;
- añadir únicamente la capa Android necesaria para distribución;
- permitir mantener simultáneamente la PWA y la versión distribuida mediante Google Play.

El detalle de esta transición se mantiene en [docs/roadmap.md](docs/roadmap.md).

### Internacionalización

La internacionalización y la expansión multilingüe se mantienen como una etapa posterior de mayor alcance.

## V1.5 — experiencia de descubrimiento

Esta versión incorpora:

- Mi Camino como espacio de favoritos, progreso y continuidad espiritual.
- Amigo del cielo para el año, con elección anual persistente.
- Círculo de amigos para santos y beatos con novena completada.
- Jardín de María para advocaciones marianas con novena completada.
- Colección separada de devociones completadas.
- Explorador de experiencias e intenciones integrado en Mi Camino.
- Cruce de las virtudes canónicas de las fichas con las virtudes y temas de los días de las novenas.
- Resultados variables de descubrimiento, sin presentarlos como ranking.
- Orden variable del catálogo al entrar en Santos, Beatos, María y Devociones.
- Navegación de categorías adaptada a pantallas móviles.
- Ajustes de contraste para modo oscuro y mejoras responsive.
- Validación manual en un segundo dispositivo Android con pantalla de menor tamaño.

## Principios del proyecto

1. **Cristocéntrico:** los santos se presentan como testigos que orientan hacia Cristo.
2. **Realista:** las biografías muestran procesos de conversión, lucha, servicio y crecimiento, no una imagen de perfección humana inicial.
3. **Católico:** el contenido procura respetar la doctrina, la tradición y el calendario de la Iglesia.
4. **Original:** se evita reproducir literalmente contenido de terceros.
5. **Simple:** se prioriza una arquitectura mantenible y con pocas dependencias.
6. **Accesible:** la aplicación busca ser usable desde teléfonos, tabletas y computadores.
7. **Progresivo:** las nuevas funciones se incorporan después de validar las existentes.
8. **No competitivo:** los sistemas de constancia y reconocimiento acompañan el camino personal y no establecen jerarquías entre usuarios.

## Calidad y estado de publicación

La versión 1.5.0 consolida la experiencia de descubrimiento y continuidad, incorpora el primer modelo de camino personal y mantiene el sistema central de oraciones y la estabilidad de la PWA. Se han revisado la estructura de los 112 registros de aquella etapa, las referencias de contenido, las estructuras de oración, el renderizado diario, el progreso de las novenas, la navegación, la instalación PWA, el funcionamiento offline y la experiencia de lectura.

Las validaciones automáticas de integridad, CodeQL, Lighthouse CI y el despliegue de GitHub Pages se ejecutan mediante GitHub Actions. La revisión funcional manual complementa estas verificaciones.

La interfaz de las oraciones comunes utiliza un componente compartido, por lo que las mejoras de lectura se aplican a todas las novenas que utilizan esta estructura.

La navegación interna mantiene el contexto en la URL y permite utilizar Atrás/Adelante sin recargar la aplicación. Los enlaces ?novena= existentes siguen siendo compatibles.

## Estado del proyecto

**Versión de aplicación:** 1.8.0

**Estado:** V1.8.0 — evolución incremental de navegación, lectura y estabilidad de la PWA

**Catálogo:** 119 registros publicados (68 santos, 9 beatos, 35 advocaciones marianas y 7 devociones)

**Service Worker:** caché v484

**Tipo:** Progressive Web App

**Idioma principal:** español

**Plataforma de despliegue:** GitHub Pages

**Licencia del código:** MIT, indicada en el archivo `LICENSE`.

**Contenido y recursos:** los archivos de contenido pueden indicar condiciones específicas, por lo que la licencia del código no implica automáticamente una licencia abierta para textos, imágenes u otros recursos.

## Autoría y propósito

Amigos del Cielo nace como un proyecto de software orientado a reunir oración, conocimiento de los santos y acompañamiento espiritual en una herramienta digital sencilla.

El propósito de la aplicación es servir como apoyo para la vida de oración y el conocimiento de la fe, no sustituir la participación en la vida sacramental, el acompañamiento pastoral ni el discernimiento personal.


## Seguridad — Fase 1

El proyecto mantiene una arquitectura estática sin cuentas ni contraseñas, y ya dispone de `SECURITY.md`, CodeQL y Dependabot. En esta fase se añade además un control estático automatizado que detecta patrones de alto riesgo como `eval()`, `new Function()`, URLs `javascript:` y scripts externos servidos por HTTP.

El uso de `innerHTML` continúa permitido únicamente en los renderizadores que construyen HTML controlado por el propio proyecto y aplican `escaparHTML()` a los valores dinámicos. La validación de seguridad no sustituye la revisión de los renderizadores cuando se incorporen nuevas fuentes externas.


## Mantenimiento, CI/CD y continuidad

El mantenimiento del proyecto, la descripción de los controles de CI/CD y el procedimiento de publicación se conservan en documentos específicos:

- [Mantenimiento y continuidad](docs/maintenance.md): rutina de mantenimiento, reanudación después de periodos de inactividad y principios que deben preservarse.
- [CI/CD y seguridad](docs/ci-cd-security.md): workflows, checks obligatorios de main, permisos y alcance de los controles.
- [Lista de verificación de cambios y publicaciones](docs/release-checklist.md): validación previa, criterios de fusión y comprobaciones posteriores al merge.

La documentación describe la configuración conocida del repositorio; los workflows y el ruleset de GitHub son la referencia operativa y deben verificarse cuando se realicen cambios.
