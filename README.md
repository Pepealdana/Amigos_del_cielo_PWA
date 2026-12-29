# Amigos del Cielo

**Camina junto a los santos cada día.**

Amigos del Cielo es una aplicación web progresiva (PWA) católica en español, orientada a la oración, el conocimiento de santos y beatos, las advocaciones marianas, las devociones y el acompañamiento del camino espiritual personal.

La aplicación reúne contenidos de oración y formación en una experiencia instalable, adaptable a teléfonos, tabletas y computadores. Su propósito es apoyar la vida de oración y el conocimiento de la fe; no sustituye la participación sacramental, el acompañamiento pastoral ni el discernimiento personal.

## Estado de la versión

- **Versión de la aplicación:** 1.9.6 (fuente: `js/config/appConfig.js`).
- **Novenas disponibles:** 121.
- **Service Worker:** caché `amigos-del-cielo-v509`.
- **Estado de desarrollo:** etapa 1.9.6 preparada para publicación; mantenimiento correctivo y mejoras futuras se gestionan mediante PR.
- **Plataforma:** GitHub Pages.
- **Idioma principal:** español.
- **Licencia del código:** MIT (`LICENSE`). Los textos, imágenes y otros recursos pueden tener condiciones propias; la licencia del código no los convierte automáticamente en contenido abierto.

## Funcionalidades

- Biblioteca espiritual y catálogo de santos, beatos, advocaciones marianas y devociones.
- 121 novenas, con seguimiento individual del progreso.
- Novenas en curso, pausadas y completadas; posibilidad de continuar, pausar, reanudar o abandonar una sesión.
- Modo oración, controles de tamaño de texto y espaciado, y recuperación de la última posición de lectura.
- Novena de Aguinaldos con secuencia de oración y gozos organizada conforme al orden tradicional incorporado al proyecto.
- Historias, celebraciones, patronazgos, virtudes e intenciones.
- Búsqueda, filtros, favoritos y sección Inspiración / Mi Camino.
- Rosario y contenidos de oración complementarios.
- Temas claro y oscuro, preferencias de lectura y ajustes de accesibilidad.
- Exportación y restauración de copias de seguridad locales en JSON.
- Instalación como PWA y disponibilidad offline de los recursos y contenidos almacenados en caché.

## Arquitectura

La aplicación utiliza una arquitectura web estática y modular. No necesita un backend propio ni una base de datos remota para sus funciones principales.

### Tecnologías

- HTML5, CSS3 y JavaScript.
- JSON para catálogos y contenidos.
- Progressive Web App y Service Worker.
- Web Storage / `localStorage` para preferencias y progreso local.
- GitHub Pages para publicación.
- GitHub Actions para validación, pruebas y seguridad.
- Playwright para pruebas E2E.
- CodeQL, npm audit, SBOM y Lighthouse CI.

La PWA es la fuente de verdad del producto. La dirección tecnológica contempla una futura distribución Android mediante Trusted Web Activity (TWA), sin duplicar la lógica de negocio ni mantener una aplicación Android independiente.

## Organización del repositorio

```text
/
├── index.html
├── manifest.json
├── service-worker.js
├── assets/                 # iconos, identidad e imágenes
├── css/                    # estilos modulares y temas
├── data/
│   ├── catalog/            # catálogos maestros
│   └── *.json              # fichas y contenidos
├── js/
│   ├── config/             # configuración de aplicación
│   ├── state/              # estado
│   ├── services/           # datos, progreso, copias y servicios
│   ├── render/             # vistas y componentes
│   ├── utils/              # utilidades
│   └── router.js
├── scripts/                # validadores y controles estáticos
├── tests/                  # pruebas automatizadas
├── docs/                   # documentación técnica y operativa
├── .github/workflows/      # CI, seguridad, E2E y Lighthouse
├── CHANGELOG.md
├── SECURITY.md
└── README.md
```

## Datos, progreso y privacidad

Los catálogos de `data/catalog/` contienen los metadatos necesarios para listar y localizar contenidos. Los archivos JSON individuales almacenan las fichas y el contenido detallado.

Las preferencias, favoritos y progreso de oración se conservan localmente en el dispositivo. La aplicación no requiere una cuenta para las funciones principales y no incorpora sincronización remota de esos datos. La exportación e importación de copias de seguridad permite al usuario trasladar manualmente sus datos.

Las oraciones comunes se centralizan en `data/oraciones.json` y se resuelven mediante el servicio correspondiente. Las estructuras especiales —como Divina Misericordia, Espíritu Santo y la Novena de Aguinaldos— conservan sus reglas específicas.

## Funcionamiento PWA y caché

`service-worker.js` administra el App Shell y los recursos offline. La caché vigente es `amigos-del-cielo-v509`.

La estrategia combina:
- recursos principales precargados;
- caché de recursos estáticos;
- actualización desde la red cuando hay conexión;
- recuperación desde caché para navegación y recursos compatibles cuando no hay conexión;
- migración controlada de imágenes y datos JSON desde cachés anteriores.

Cuando se modifican recursos precargados o el comportamiento del Service Worker, se debe revisar el App Shell, incrementar la versión de caché y validar instalación, actualización y funcionamiento offline. La versión funcional de la aplicación y la versión de caché son identificadores diferentes.

## Calidad, seguridad y publicación

El repositorio utiliza GitHub Actions para validar datos e integridad, ejecutar pruebas E2E, analizar código con CodeQL, revisar dependencias, generar un SBOM, validar workflows y ejecutar Lighthouse CI.

La rama `main` está protegida mediante Pull Request y checks requeridos. **No se deben fusionar cambios si falta algún check requerido o si está fallido, pendiente, cancelado o ausente.** Después de fusionar, también deben revisarse las ejecuciones disparadas por el push a `main` y el despliegue aplicable.

Las pruebas automatizadas cubren los flujos implementados; no reemplazan las comprobaciones exploratorias en dispositivos físicos. Para cambios de interfaz, PWA o accesibilidad, se deben complementar con revisión móvil y offline.

Documentos operativos:
- [Mantenimiento y continuidad](docs/maintenance.md)
- [CI/CD y seguridad](docs/ci-cd-security.md)
- [Lista de verificación de cambios y publicaciones](docs/release-checklist.md)
- [Roadmap](docs/roadmap.md)
- [Historial de cambios](CHANGELOG.md)
- [Política de seguridad](SECURITY.md)

## Principios del proyecto

1. **Cristocéntrico:** los santos se presentan como testigos que orientan hacia Cristo.
2. **Fiel y respetuoso:** los contenidos procuran respetar la doctrina, la tradición y el contexto histórico.
3. **Responsable con las fuentes:** distinguir citas textuales, datos históricos, tradición devocional e interpretación editorial.
4. **Mantenible:** preferir soluciones sencillas y dependencias justificadas.
5. **Accesible:** cuidar contraste, navegación, foco, movimiento reducido y adaptación a pantallas.
6. **Progresivo:** incorporar cambios después de validar los flujos existentes.
7. **No competitivo:** la constancia y los reconocimientos acompañan el camino personal, sin establecer jerarquías entre usuarios.

## Dirección futura

La siguiente evolución se organizará como una nueva etapa y no como una modificación informal de la versión cerrada. Las líneas previstas incluyen auditoría editorial continua, mejoras de calendario regional, accesibilidad, rendimiento y eventual preparación de TWA para Google Play. Cada iniciativa deberá contar con alcance, criterios de aceptación y validación propios.

---

**Repositorio:** [Pepealdana/Amigos_del_cielo_PWA](https://github.com/Pepealdana/Amigos_del_cielo_PWA)
