const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(process.cwd(), 'data');
const REQUIRED_FIELDS = ['id', 'slug', 'name', 'title', 'category', 'image', 'novena', 'status', 'days'];
const DAY_FIELDS = ['theme', 'title', 'virtue', 'reflection', 'intention', 'action'];
const V2_CATALOGS = ['paises', 'santos', 'beatos', 'maria', 'devociones'];
const TERRITORIAL_FIELDS = ['origin', 'historicalLinks', 'specialDevotion'];
const PRAYERS_PATH = path.join(DATA_DIR, 'oraciones.json');
let errors = 0;

function report(file, message) {
  errors++;
  console.error('✖ ' + file + ': ' + message);
}

function readJson(filePath, label) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    report(label, 'JSON inválido: ' + err.message);
    return null;
  }
}

function validateDays(data, file) {
  if (!Array.isArray(data.days) || data.days.length !== 9) {
    report(file, 'days debe contener exactamente 9 días.');
    return;
  }

  const seenDays = new Set();

  for (let index = 0; index < data.days.length; index++) {
    const day = data.days[index];
    const expected = index + 1;

    if (!day || typeof day !== 'object' || Array.isArray(day)) {
      report(file, 'el día ' + expected + ' no es un objeto válido.');
      continue;
    }

    if (Number(day.day) !== expected) {
      report(file, 'el día ' + expected + ' debe tener day=' + expected + '.');
    }

    if (seenDays.has(Number(day.day))) {
      report(file, 'día duplicado: ' + day.day + '.');
    }

    seenDays.add(Number(day.day));

    if (data.id === 'novena-de-aguinaldos') {
      if (typeof day.title !== 'string' || !day.title.trim() ||
          typeof day.consideration !== 'string' || !day.consideration.trim()) {
        report(file, 'el día ' + expected + ' debe conservar su título y consideración tradicional.');
      }
      if (expected === 9 && day.rubric !== 'Todo lo demás se reza como en el día primero.') {
        report(file, 'el día 9 debe conservar la indicación de repetir la estructura del día primero.');
      }
      continue;
    }

    if (data.id === 'divina-misericordia') {
      for (const field of ['theme', 'title', 'jesusText', 'prayerAdapted', 'eternalFather']) {
        if (typeof day[field] !== 'string' || !day[field].trim()) {
          report(file, 'el día ' + expected + ' no tiene "' + field + '" con contenido válido.');
        }
      }
      continue;
    }

    for (const field of DAY_FIELDS) {
      const value = day[field];
      const valido =
        typeof value === 'string'
          ? value.trim().length > 0
          : value &&
            typeof value === 'object' &&
            !Array.isArray(value) &&
            Object.values(value).some(item =>
              typeof item === 'string' && item.trim().length > 0
            );

      if (!valido) {
        report(file, 'el día ' + expected + ' no tiene "' + field + '" con contenido válido.');
      }
    }

    const tieneOracion =
      ['prayer', 'prayerAdapted', 'eternalFather'].some(field => {
        const value = day[field];

        if (typeof value === 'string') {
          return value.trim().length > 0;
        }

        return Boolean(
          value &&
          typeof value === 'object' &&
          !Array.isArray(value) &&
          Object.values(value).some(item =>
            typeof item === 'string' && item.trim().length > 0
          )
        );
      });

    if (!tieneOracion) {
      report(file, 'el día ' + expected + ' no tiene una oración válida.');
    }
  }
}

function validateLegacyRootFiles() {
  const catalogPath = path.join(DATA_DIR, 'novenas.json');
  const catalog = readJson(catalogPath, 'novenas.json');

  if (!Array.isArray(catalog)) {
    report('novenas.json', 'el catálogo histórico debe ser un array.');
    return;
  }

  const ids = new Set();

  for (const item of catalog) {
    if (!item || !item.id || !item.file) {
      report('novenas.json', 'hay una entrada sin id o file.');
      continue;
    }

    if (ids.has(item.id)) {
      report('novenas.json', 'id duplicado: ' + item.id + '.');
    }

    ids.add(item.id);

    const relativePath = item.file.replace(/^\.\//, '');
    const referenced = path.join(process.cwd(), relativePath);

    if (!fs.existsSync(referenced)) {
      report('novenas.json', 'archivo no encontrado: ' + item.file + '.');
      continue;
    }

    const data = readJson(referenced, item.file);
    if (!data) continue;

    /*
     * novenas.json es histórico y ya no es la fuente de ejecución.
     * Algunos archivos referenciados son perfiles/contenidos antiguos
     * que no siguen el esquema V1 completo. Aquí solo verificamos que
     * sus referencias sigan siendo resolubles y que el JSON sea válido.
     */
    if (Array.isArray(data.days)) {
      validateDays(data, item.file);
    }

    const raw = fs.readFileSync(referenced, 'utf8');

    if (raw.includes('\\\\n')) {
      report(item.file, 'contiene saltos de línea doblemente escapados (\\\\n).');
    }

    if (raw.includes('cite')) {
      report(item.file, 'contiene un marcador de citación interno que no debe estar en los datos.');
    }
  }
}


const CALENDAR_EVENT_TYPES = [
  'liturgical',
  'public',
  'devotional',
  'pastoral',
  'legacy-unknown'
];
const CALENDAR_DATE_RULE_TYPES = ['fixed', 'easter-relative', 'nth-weekday'];
const CALENDAR_SCOPE_TYPES = [
  'universal',
  'particular',
  'diocesan',
  'local',
  'devotional',
  'unknown'
];
const STANDARD_LITURGICAL_RANKS = [
  'Solemnidad',
  'Fiesta',
  'Memoria',
  'Memoria obligatoria',
  'Memoria opcional',
  'Memoria facultativa',
  'Memoria libre'
];
let calendarWarnings = 0;

function warnCalendar(file, message) {
  calendarWarnings++;
  console.warn('⚠ ' + file + ': ' + message);
}

function validateDateRule(rule, file) {
  if (!rule || typeof rule !== 'object' || Array.isArray(rule)) {
    report(file, 'dateRule debe ser un objeto.');
    return;
  }

  if (!CALENDAR_DATE_RULE_TYPES.includes(rule.type)) {
    report(file, 'dateRule.type no está admitido: ' + String(rule.type) + '.');
    return;
  }

  if (rule.type === 'fixed') {
    const day = Number(rule.day);
    const month = Number(rule.month);
    const date = new Date(2000, month - 1, day);
    if (!Number.isInteger(day) || !Number.isInteger(month) ||
        month < 1 || month > 12 || day < 1 || day > 31 ||
        date.getFullYear() !== 2000 ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day) {
      report(file, 'dateRule fixed contiene una fecha inválida.');
    }
  }

  if (rule.type === 'easter-relative') {
    if (!Number.isInteger(rule.offsetDays) || Math.abs(rule.offsetDays) > 366) {
      report(file, 'easter-relative requiere offsetDays entero entre -366 y 366.');
    }
  }

  if (rule.type === 'nth-weekday') {
    if (!Number.isInteger(rule.month) || rule.month < 1 || rule.month > 12 ||
        !Number.isInteger(rule.weekday) || rule.weekday < 0 || rule.weekday > 6 ||
        !Number.isInteger(rule.occurrence) || rule.occurrence < 1 || rule.occurrence > 5 ||
        (rule.offsetDays !== undefined &&
          (!Number.isInteger(rule.offsetDays) || Math.abs(rule.offsetDays) > 31))) {
      report(file, 'nth-weekday contiene month, weekday, occurrence u offsetDays fuera de rango.');
    }
  }
}

function validateCalendarMetadata(item, file) {
  const feast = item?.feast;
  if (!feast || typeof feast !== 'object' || Array.isArray(feast)) {
    report(file, 'feast debe ser un objeto.');
    return;
  }

  if (typeof feast.movable !== 'boolean') {
    report(file, 'feast.movable debe ser booleano.');
  }

  if (feast.movable === true) {
    if (typeof feast.text !== 'string' || !feast.text.trim()) {
      report(file, 'una celebración móvil debe tener feast.text descriptivo.');
    }
    if (feast.month !== undefined && feast.month !== null &&
        (!Number.isInteger(feast.month) || feast.month < 1 || feast.month > 12)) {
      report(file, 'feast.month de una celebración móvil debe estar entre 1 y 12.');
    }
    if (feast.day !== undefined && feast.day !== null &&
        (!Number.isInteger(feast.day) || feast.day < 1 || feast.day > 31)) {
      report(file, 'feast.day de una celebración móvil debe estar entre 1 y 31.');
    }
  } else if (feast.movable === false) {
    const day = Number(feast.day);
    const month = Number(feast.month);
    const date = new Date(2000, month - 1, day);
    if (!Number.isInteger(day) || !Number.isInteger(month) ||
        month < 1 || month > 12 || day < 1 || day > 31 ||
        date.getFullYear() !== 2000 ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day) {
      report(file, 'una celebración fija requiere día y mes válidos.');
    }
  }

  if (feast.liturgicalRank !== undefined && feast.liturgicalRank !== null) {
    if (typeof feast.liturgicalRank !== 'string' || !feast.liturgicalRank.trim()) {
      report(file, 'feast.liturgicalRank debe ser texto no vacío o null.');
    } else if (!STANDARD_LITURGICAL_RANKS.includes(feast.liturgicalRank)) {
      warnCalendar(file, 'rango o etiqueta no normalizada: "' + feast.liturgicalRank +
        '". No se modifica automáticamente.');
    }
  } else {
    // El rango puede estar correctamente definido en un evento territorial
    // aunque no exista un rango universal en el campo heredado feast.
    const hasScopedLiturgicalRank = Array.isArray(item.calendarEvents) &&
      item.calendarEvents.some(event =>
        event && event.type === 'liturgical' &&
        typeof event.rank === 'string' && event.rank.trim()
      );
    if (!hasScopedLiturgicalRank) {
      warnCalendar(file, 'sin liturgicalRank; requiere revisión de fuente y ámbito, no inferir rango.');
    }
  }

  if (item.calendarEvents === undefined) return;
  if (!Array.isArray(item.calendarEvents) || item.calendarEvents.length === 0) {
    report(file, 'calendarEvents, cuando existe, debe ser un array no vacío.');
    return;
  }

  const ids = new Set();
  let schedulers = 0;

  item.calendarEvents.forEach((event, index) => {
    const label = file + '.calendarEvents[' + index + ']';
    if (!event || typeof event !== 'object' || Array.isArray(event)) {
      report(label, 'el evento debe ser un objeto.');
      return;
    }

    if (typeof event.id !== 'string' || !event.id.trim()) {
      report(label, 'id debe ser texto no vacío.');
    } else if (ids.has(event.id)) {
      report(label, 'id de evento duplicado: ' + event.id + '.');
    } else {
      ids.add(event.id);
    }

    if (!CALENDAR_EVENT_TYPES.includes(event.type)) {
      report(label, 'type no está admitido: ' + String(event.type) + '.');
    }
    if (typeof event.label !== 'string' || !event.label.trim()) {
      report(label, 'label debe ser texto no vacío.');
    }
    if (typeof event.displayInCalendar !== 'boolean') {
      report(label, 'displayInCalendar debe ser booleano.');
    }
    if (typeof event.schedulesNovena !== 'boolean') {
      report(label, 'schedulesNovena debe ser booleano.');
    }
    if (event.schedulesNovena === true) schedulers++;

    if (event.type === 'legacy-unknown') {
      if (!event.legacyFeast || typeof event.legacyFeast !== 'object' ||
          Array.isArray(event.legacyFeast)) {
        report(label, 'legacy-unknown requiere legacyFeast como objeto.');
      }
    } else {
      validateDateRule(event.dateRule, label);
    }

    if (!event.scope || typeof event.scope !== 'object' ||
        Array.isArray(event.scope) ||
        !CALENDAR_SCOPE_TYPES.includes(event.scope.type)) {
      report(label, 'scope.type debe declarar un ámbito admitido.');
    }

    if (event.rank !== undefined && event.rank !== null) {
      if (typeof event.rank !== 'string' || !event.rank.trim()) {
        report(label, 'rank debe ser texto no vacío o null.');
      } else if (!STANDARD_LITURGICAL_RANKS.includes(event.rank)) {
        report(label, 'rank no pertenece al vocabulario litúrgico normalizado: ' + event.rank + '.');
      } else if (event.type !== 'liturgical') {
        report(label, 'solo un evento de tipo liturgical puede declarar un rango litúrgico.');
      } else if (!event.scope || !['universal', 'particular', 'diocesan', 'local'].includes(event.scope.type)) {
        report(label, 'un evento litúrgico con rango requiere un ámbito eclesiástico explícito.');
      }
    }

    if (event.type === 'liturgical' && event.scope &&
        ['devotional', 'unknown'].includes(event.scope.type)) {
      report(label, 'un evento litúrgico no puede usar ámbito devotional o unknown.');
    }

    if (!Array.isArray(event.sourceIds)) {
      report(label, 'sourceIds debe ser un array.');
    } else if (event.type === 'liturgical' && event.sourceIds.length === 0) {
      report(label, 'un evento litúrgico requiere al menos un sourceId.');
    }
  });

  if (schedulers > 1) {
    report(file, 'calendarEvents no puede tener más de un evento schedulesNovena=true.');
  }
  if (item.status === 'published' && item.sourceFile && schedulers !== 1) {
    report(file, 'un contenido publicado con novena debe tener exactamente un evento programador.');
  }
}


function validateCatalogSourceCalendar(item, source, catalogFile) {
  const label = catalogFile + '#' + item.id + ' -> ' + item.sourceFile;

  if (source.id !== item.id) {
    warnCalendar(label, 'id de catálogo y contenido difieren; puede ser un alias histórico: "' +
      String(item.id) + '" / "' + String(source.id) + '".');
  }

  if (source.name !== item.name) {
    warnCalendar(label, 'name no coincide entre catálogo y contenido: "' +
      String(item.name) + '" / "' + String(source.name) + '".');
  }

  const catalogEvents = item.calendarEvents;
  const sourceEvents = source.calendarEvents;
  if (catalogEvents !== undefined || sourceEvents !== undefined) {
    if (!Array.isArray(catalogEvents) || !Array.isArray(sourceEvents)) {
      warnCalendar(label, 'calendarEvents no está presente como array en ambos archivos.');
    } else {
      const signature = event => JSON.stringify({
        id: event?.id ?? null,
        type: event?.type ?? null,
        label: event?.label ?? null,
        dateRule: event?.dateRule ?? null,
        legacyFeast: event?.legacyFeast ?? null,
        scope: event?.scope ?? null,
        rank: event?.rank ?? null,
        displayInCalendar: event?.displayInCalendar ?? null,
        schedulesNovena: event?.schedulesNovena ?? null,
        sourceIds: event?.sourceIds ?? null
      });
      const catalogSignatures = catalogEvents.map(signature).sort();
      const sourceSignatures = sourceEvents.map(signature).sort();

      if (JSON.stringify(catalogSignatures) !== JSON.stringify(sourceSignatures)) {
        warnCalendar(label, 'calendarEvents difiere entre catálogo y contenido; comparar IDs y reglas.');
      }
    }
  }

  const fields = ['day', 'month', 'text', 'movable', 'liturgicalRank', 'type'];
  const catalogFeast = item.feast && typeof item.feast === 'object' ? item.feast : null;
  const sourceFeast = source.feast && typeof source.feast === 'object' ? source.feast : null;

  if (!catalogFeast && !sourceFeast) {
    return;
  }

  if (!catalogFeast || !sourceFeast) {
    warnCalendar(label, 'feast existe solo en ' +
      (catalogFeast ? 'catálogo' : 'contenido') + '; revisar si la diferencia es intencional.');
    return;
  }

  for (const field of fields) {
    const catalogHas = Object.prototype.hasOwnProperty.call(catalogFeast, field);
    const sourceHas = Object.prototype.hasOwnProperty.call(sourceFeast, field);

    if (!catalogHas && !sourceHas) continue;

    if (catalogHas !== sourceHas) {
      warnCalendar(label, 'feast.' + field + ' está presente solo en ' +
        (catalogHas ? 'catálogo' : 'contenido') + '.');
      continue;
    }

    if (catalogFeast[field] !== sourceFeast[field]) {
      warnCalendar(label, 'feast.' + field + ' difiere: catálogo=' +
        JSON.stringify(catalogFeast[field]) + ', contenido=' +
        JSON.stringify(sourceFeast[field]) + '.');
    }
  }

}


function validateCalendarSourceRegistry() {
  const registryPath = path.join(DATA_DIR, 'calendar-sources.json');
  const registry = readJson(registryPath, 'data/calendar-sources.json');
  if (!registry) return;

  if (registry.version !== 1) {
    report('data/calendar-sources.json', 'version debe ser 1.');
  }
  if (!Array.isArray(registry.sources)) {
    report('data/calendar-sources.json', 'sources debe ser un array.');
    return;
  }

  const seenIds = new Set();
  const sourcesById = new Map();
  for (const [index, source] of registry.sources.entries()) {
    const label = 'data/calendar-sources.json#sources[' + index + ']';
    if (!source || typeof source !== 'object' || Array.isArray(source)) {
      report(label, 'la fuente debe ser un objeto.');
      continue;
    }
    if (typeof source.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(source.id)) {
      report(label, 'id ausente o con formato inválido.');
    } else if (seenIds.has(source.id)) {
      report(label, 'id de fuente duplicado: ' + source.id + '.');
    } else {
      seenIds.add(source.id);
    }
    if (typeof source.id === 'string' && !sourcesById.has(source.id)) {
      sourcesById.set(source.id, source);
    }
    for (const field of ['title', 'publisher', 'authorityType', 'scope', 'url', 'language', 'accessedAt', 'evidenceType', 'status']) {
      if (source[field] === undefined || source[field] === null || source[field] === '') {
        report(label, 'falta el campo obligatorio ' + field + '.');
      }
    }
    if (source.status === 'verified' && (!Array.isArray(source.supports) || source.supports.length === 0)) {
      report(label, 'una fuente verified debe declarar al menos un atributo en supports.');
    }
  }

  function validateEvents(events, label) {
    if (!Array.isArray(events)) {
      report(label, 'calendarEvents debe ser un array.');
      return;
    }
    const eventIds = new Set();
    for (const [eventIndex, event] of events.entries()) {
      const linkedSources = new Map();
      const eventLabel = label + '.calendarEvents[' + eventIndex + ']';
      if (!event || typeof event !== 'object' || Array.isArray(event)) {
        report(eventLabel, 'el evento debe ser un objeto.');
        continue;
      }
      if (typeof event.id !== 'string' || !event.id.trim() || eventIds.has(event.id)) {
        report(eventLabel, 'id de evento ausente o duplicado.');
      } else {
        eventIds.add(event.id);
      }
      if (!['liturgical', 'public', 'devotional', 'pastoral', 'legacy-unknown'].includes(event.type)) {
        report(eventLabel, 'type de evento inválido.');
      }
      if (event.type !== 'legacy-unknown' &&
          (!event.dateRule || typeof event.dateRule !== 'object')) {
        report(eventLabel, 'un evento tipado debe declarar dateRule.');
      }
      if (!event.scope || typeof event.scope !== 'object' || !event.scope.type) {
        report(eventLabel, 'el evento debe declarar scope.type.');
      }
      if (typeof event.displayInCalendar !== 'boolean' ||
          typeof event.schedulesNovena !== 'boolean') {
        report(eventLabel, 'displayInCalendar y schedulesNovena deben ser booleanos.');
      }
      if (!Array.isArray(event.sourceIds)) {
        report(eventLabel, 'sourceIds debe ser un array.');
        continue;
      }
      for (const sourceId of event.sourceIds) {
        const source = sourcesById.get(sourceId);
        if (!source) {
          report(eventLabel, 'sourceId inexistente: ' + sourceId + '.');
          continue;
        }
        if (source.status !== 'verified') {
          report(eventLabel, 'sourceId no verificado: ' + sourceId + '.');
          continue;
        }
        linkedSources.set(sourceId, source);
      }
      const sources = [...linkedSources.values()];
      const supports = capability => sources.some(source =>
        Array.isArray(source.supports) && source.supports.includes(capability)
      );
      const requiresDateEvidence = event.type !== 'legacy-unknown';
      if (requiresDateEvidence && !supports('event-date') && !supports('event-rule')) {
        report(eventLabel, 'las fuentes vinculadas no respaldan la fecha o regla del evento.');
      }
      if (event.type === 'liturgical' && event.rank && !supports('liturgical-rank')) {
        report(eventLabel, 'las fuentes vinculadas no respaldan el rango litúrgico.');
      }
    }
  }

  for (const catalogName of V2_CATALOGS.filter(name => name !== 'paises')) {
    const catalogPath = path.join(DATA_DIR, 'catalog', catalogName + '.json');
    const catalog = readJson(catalogPath, 'data/catalog/' + catalogName + '.json');
    for (const item of catalog?.items || []) {
      if (!Array.isArray(item.calendarEvents)) continue;
      const label = 'data/catalog/' + catalogName + '.json#' + item.id;
      validateEvents(item.calendarEvents, label);
      if (typeof item.sourceFile !== 'string') continue;
      const contentPath = path.resolve(process.cwd(), item.sourceFile);
      const content = readJson(contentPath, item.sourceFile);
      if (Array.isArray(content?.calendarEvents)) {
        validateEvents(content.calendarEvents, item.sourceFile + '#' + item.id);
      }
    }
  }
}

function validateV2Catalogs() {
  const catalogos = {};
  const allIds = new Map();
  const paisIds = new Set();

  for (const name of V2_CATALOGS) {
    const file = 'data/catalog/' + name + '.json';
    const fullPath = path.join(process.cwd(), file);

    if (!fs.existsSync(fullPath)) {
      report(file, 'catálogo requerido no encontrado.');
      continue;
    }

    const data = readJson(fullPath, file);
    if (!data) continue;

    if (!Array.isArray(data.items)) {
      report(file, 'items debe ser un array.');
      continue;
    }

    catalogos[name] = data.items;

    if (name === 'paises') {
      for (const item of data.items) {
        if (!item || !item.id || !item.name) {
          report(file, 'hay un país sin id o name.');
          continue;
        }

        if (paisIds.has(item.id)) {
          report(file, 'id de país duplicado: ' + item.id + '.');
        }

        paisIds.add(item.id);
      }

      continue;
    }

    for (const item of data.items) {
      const label = file + '#' + (item?.id || '?');

      if (!item || typeof item !== 'object') {
        report(file, 'contiene una entrada inválida.');
        continue;
      }

      for (const field of ['id', 'name', 'status', 'category']) {
        if (!item[field]) {
          report(label, 'falta el campo requerido "' + field + '".');
        }
      }

      validateCalendarMetadata(item, label);

      if (allIds.has(item.id)) {
        report(label, 'id duplicado también en ' + allIds.get(item.id) + '.');
      } else if (item.id) {
        allIds.set(item.id, label);
      }

      if (item.status === 'published') {
        if (!item.sourceFile) {
          report(label, 'un contenido publicado debe tener sourceFile.');
        } else {
          const sourcePath = path.join(process.cwd(), item.sourceFile.replace(/^\.\//, ''));

          if (!fs.existsSync(sourcePath)) {
            report(label, 'sourceFile no encontrado: ' + item.sourceFile + '.');
          } else {
            const source = readJson(sourcePath, item.sourceFile);

            if (source) {
              validateDays(source, item.sourceFile);
              validatePrayerStructure(item, source, item.sourceFile);
              validateCatalogSourceCalendar(item, source, label);

              const rawSource = fs.readFileSync(sourcePath, 'utf8');
              if (rawSource.includes('\\\\n')) {
                report(item.sourceFile, 'contiene saltos de línea doblemente escapados (\\\\n).');
              }

              if (rawSource.includes('cite')) {
                report(item.sourceFile, 'contiene un marcador de citación interno que no debe estar en los datos.');
              }
            }
          }
        }
      }

      const territorial = item.territorial;
      if (!territorial || typeof territorial !== 'object' || Array.isArray(territorial)) {
        report(label, 'territorial debe ser un objeto.');
        continue;
      }

      for (const field of TERRITORIAL_FIELDS) {
        if (!Array.isArray(territorial[field])) {
          report(label, 'territorial.' + field + ' debe ser un array.');
          continue;
        }

        for (const country of territorial[field]) {
          if (!paisIds.has(country)) {
            report(label, 'territorial.' + field + ' contiene país no definido: ' + country + '.');
          }
        }
      }
    }
  }

  const sourceFiles = new Set();
  for (const name of ['santos', 'beatos', 'maria', 'devociones']) {
    for (const item of catalogos[name] || []) {
      if (item.status === 'published' && item.sourceFile) {
        if (sourceFiles.has(item.sourceFile)) {
          report('data/catalog/' + name + '.json', 'sourceFile publicado duplicado: ' + item.sourceFile + '.');
        }
        sourceFiles.add(item.sourceFile);
      }
    }
  }
}


function obtenerValorOracion(valor) {
  if (typeof valor === 'string') return valor.trim().length > 0;
  return Boolean(
    valor &&
    typeof valor === 'object' &&
    !Array.isArray(valor) &&
    typeof valor.text === 'string' &&
    valor.text.trim().length > 0
  );
}

function validatePrayerStructure(item, source, file) {
  const structure = item?.prayerStructure;
  if (!structure || typeof structure !== 'object' || Array.isArray(structure)) {
    report(file, 'prayerStructure debe ser un objeto.');
    return;
  }

  const fields = Array.isArray(structure.dailyPrayerFields)
    ? structure.dailyPrayerFields
    : [];

  if (fields.length === 0) {
    report(file, 'prayerStructure.dailyPrayerFields debe contener al menos un campo.');
  }

  if (!Array.isArray(source?.days) || source.days.length !== 9) return;

  source.days.forEach((day, index) => {
    for (const field of fields) {
      if (!obtenerValorOracion(day?.[field])) {
        report(file, 'el día ' + (index + 1) + ' no contiene la oración requerida "' + field + '".');
      }
    }
  });

  if (structure.type === 'divine-mercy') {
    for (const field of ['prayerAdapted', 'eternalFather']) {
      if (!fields.includes(field)) {
        report(file, 'Divina Misericordia debe declarar "' + field + '" en dailyPrayerFields.');
      }
    }
  }
}

function validatePrayerBank() {
  const file = 'data/oraciones.json';
  const fullPath = path.join(process.cwd(), file);

  if (!fs.existsSync(fullPath)) {
    report(file, 'banco central de oraciones no encontrado.');
    return;
  }

  const data = readJson(fullPath, file);
  if (!data) return;

  if (!data.version || !data.language || !data.common || typeof data.common !== 'object') {
    report(file, 'debe declarar version, language y common.');
    return;
  }

  const ids = new Set();

  for (const [key, prayer] of Object.entries(data.common)) {
    if (!prayer || typeof prayer !== 'object') {
      report(file, 'oración inválida: ' + key + '.');
      continue;
    }

    if (!prayer.id || prayer.id !== key) {
      report(file, 'la oración ' + key + ' debe tener id coincidente.');
    }

    if (ids.has(prayer.id)) {
      report(file, 'id de oración duplicado: ' + prayer.id + '.');
    }

    ids.add(prayer.id);

    if (!prayer.title || !prayer.text || !String(prayer.text).trim()) {
      report(file, 'oración incompleta: ' + key + '.');
    }
  }

  for (const name of V2_CATALOGS.filter(item => item !== 'paises')) {
    const catalog = path.join(DATA_DIR, 'catalog', name + '.json');

    if (!fs.existsSync(catalog)) continue;

    const dataCatalog = readJson(catalog, 'data/catalog/' + name + '.json');
    for (const item of dataCatalog?.items || []) {
      const structure = item?.prayerStructure;
      if (!structure) continue;

      if (!structure.type) {
        report('data/catalog/' + name + '.json#' + item.id, 'prayerStructure debe declarar type.');
      }

      // dailyPrayerFields son nombres de campos dentro del JSON de la novena
      // (por ejemplo "prayer", "prayerAdapted" o "eternalFather"),
      // no IDs del banco central. Solo closingPrayers referencia el banco común.
      if (Array.isArray(structure.closingPrayers)) {
        for (const prayerId of structure.closingPrayers) {
          if (!ids.has(prayerId)) {
            report('data/catalog/' + name + '.json#' + item.id,
              'referencia de oración común inexistente: ' + prayerId + '.');
          }
        }
      }
    }
  }
}

validatePrayerBank();
validateLegacyRootFiles();
validateCalendarSourceRegistry();
validateV2Catalogs();

if (errors > 0) {
  console.error('\nValidación fallida: ' + errors + ' error(es).');
  process.exit(1);
}

console.log('✓ Validación correcta: catálogo legado, catálogos v2.1 y contenidos publicados.');
if (calendarWarnings > 0) {
  console.warn('Auditoría de calendario: ' + calendarWarnings + ' advertencia(s) editorial(es) pendientes; no se han inferido ni modificado rangos.');
}

// Validación CI solicitada: mantener este script ejecutable desde GitHub Actions.
