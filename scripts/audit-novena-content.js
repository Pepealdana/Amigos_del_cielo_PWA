#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = process.cwd();
const CATALOGS = ['santos', 'beatos', 'maria', 'devociones'];
const TEXT_FIELDS = [
  ['life.text', day => day?.life?.text],
  ['learning.text', day => day?.learning?.text],
  ['reflection', day => day?.reflection],
  ['intention.text', day => day?.intention?.text || day?.intention],
  ['action', day => day?.action],
  ['prayer.text', day => day?.prayer?.text || day?.prayer]
];

function normalize(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function wordCount(value) {
  return String(value || '').trim().split(/\s+/).filter(Boolean).length;
}

function readJson(relativePath) {
  const absolutePath = path.resolve(ROOT, relativePath);
  if (!fs.existsSync(absolutePath)) return { error: 'missing-file' };
  try {
    return JSON.parse(fs.readFileSync(absolutePath, 'utf8'));
  } catch (error) {
    return { error: 'invalid-json', message: error.message };
  }
}

function analyzeNovena(item, catalogName) {
  const structuralIssues = [];
  const editorialFlags = [];
  const source = readJson(item.sourceFile);
  if (source.error) {
    return {
      id: item.id,
      name: item.name,
      catalog: catalogName,
      sourceFile: item.sourceFile,
      days: 0,
      status: 'blocked',
      structuralIssues: [source.error + (source.message ? ': ' + source.message : '')],
      editorialFlags: [],
      qualitySignals: []
    };
  }

  const days = Array.isArray(source.days) ? source.days : [];
  if (days.length !== 9) structuralIssues.push('days-count:' + days.length);
  if (!source.openingPrayer) structuralIssues.push('missing-opening-prayer');
  if (!source.closingPrayer) structuralIssues.push('missing-closing-prayer');
  if (!Array.isArray(item.prayerStructure?.dailyPrayerFields) ||
      item.prayerStructure.dailyPrayerFields.length === 0) {
    structuralIssues.push('missing-daily-prayer-fields');
  }
  if (!Array.isArray(item.prayerStructure?.closingPrayers) ||
      item.prayerStructure.closingPrayers.length === 0) {
    structuralIssues.push('missing-common-closing-prayers');
  }
  if (!Array.isArray(source.sources) || source.sources.length === 0) {
    structuralIssues.push('missing-source-register');
  }

  const sourceEntries = Array.isArray(source.sources) ? source.sources : [];
  const sourceAudit = {
    total: sourceEntries.length,
    linked: sourceEntries.filter(entry => entry && typeof entry === 'object' &&
      typeof entry.title === 'string' && entry.title.trim() &&
      typeof entry.url === 'string' && (entry.url.startsWith('https://') || entry.url.startsWith('http://'))).length,
    unlinked: sourceEntries.filter(entry => !(entry && typeof entry === 'object' &&
      typeof entry.title === 'string' && entry.title.trim() &&
      typeof entry.url === 'string' && (entry.url.startsWith('https://') || entry.url.startsWith('http://')))).length
  };
  const sourceFlags = sourceAudit.unlinked ? ['unlinked-source-references:' + sourceAudit.unlinked] : [];

  const repetitions = [];
  const lengths = {};
  for (const [field, getter] of TEXT_FIELDS) {
    const entries = days.map((day, index) => ({
      day: Number(day?.day) || index + 1,
      text: getter(day)
    })).filter(entry => typeof entry.text === 'string' && entry.text.trim());
    lengths[field] = entries.map(entry => ({
      day: entry.day,
      words: wordCount(entry.text)
    }));
    const groups = new Map();
    for (const entry of entries) {
      const key = normalize(entry.text);
      if (!key) continue;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(entry.day);
    }
    for (const [normalized, repeatedDays] of groups) {
      if (repeatedDays.length > 1) {
        repetitions.push({
          field,
          days: repeatedDays,
          exact: true,
          sample: normalized.slice(0, 180)
        });
      }
    }
  }

  if (repetitions.length) editorialFlags.push('repeated-day-content:' + repetitions.length);
  // La longitud es una señal de lectura, no un criterio de error: una oración
  // breve puede ser correcta y una extensa puede ser repetitiva o inexacta.
  const qualitySignals = ['life.text', 'learning.text', 'prayer.text'].flatMap(field =>
    (lengths[field] || [])
      .filter(entry => entry.words > 0 && entry.words < 35)
      .map(entry => ({ field, day: entry.day, words: entry.words }))
  );

  const dayNumbers = days.map(day => Number(day?.day));
  if (new Set(dayNumbers).size !== dayNumbers.length) structuralIssues.push('duplicate-day-number');
  if (dayNumbers.some((day, index) => day !== index + 1)) structuralIssues.push('day-order-or-numbering');

  return {
    id: item.id,
    name: item.name,
    catalog: catalogName,
    sourceFile: item.sourceFile,
    days: days.length,
    openingPrayer: Boolean(source.openingPrayer),
    closingPrayer: Boolean(source.closingPrayer),
    prayerType: item.prayerStructure?.type || null,
    dailyPrayerFields: item.prayerStructure?.dailyPrayerFields || [],
    commonPrayers: item.prayerStructure?.closingPrayers || [],
    sourceCount: sourceEntries.length,
    sourceAudit,
    sourceFlags,
    repetitions,
    qualitySignals,
    structuralIssues,
    editorialFlags,
    status: structuralIssues.length ? 'structural-review-required' :
      editorialFlags.length ? 'editorial-review-required' :
      sourceFlags.length ? 'source-review-required' : 'structurally-clear'
  };
}

function analyzeSpecialNovena(item, catalogName) {
  const source = readJson(item.sourceFile);
  const issues = [];
  if (source.error) {
    return { id: item.id, name: item.name, catalog: catalogName, sourceFile: item.sourceFile,
      type: item.prayerStructure?.type || 'special', days: 0, status: 'blocked',
      structuralIssues: [source.error + (source.message ? ': ' + source.message : '')] };
  }

  const days = Array.isArray(source.days) ? source.days : [];
  if (days.length !== 9) issues.push('days-count:' + days.length);
  const numbers = days.map(day => Number(day?.day));
  if (new Set(numbers).size !== numbers.length) issues.push('duplicate-day-number');
  if (numbers.some((day, index) => day !== index + 1)) issues.push('day-order-or-numbering');

  const type = item.prayerStructure?.type || 'special';
  if (type === 'divine-mercy') {
    for (const field of ['sourceReference', 'theme', 'title', 'jesusText', 'prayerAdapted', 'eternalFather']) {
      if (days.some(day => typeof day?.[field] !== 'string' || !day[field].trim())) {
        issues.push('missing-divine-mercy-field:' + field);
      }
    }
    if (!Array.isArray(source.sources) || source.sources.length === 0) issues.push('missing-source-register');
  } else if (type === 'traditional-christmas') {
    for (const field of ['consideration']) {
      if (days.some(day => typeof day?.[field] !== 'string' || !day[field].trim())) {
        issues.push('missing-christmas-field:' + field);
      }
    }
    for (const field of ['daily', 'mary', 'joseph', 'child']) {
      if (typeof source.prayers?.[field] !== 'string' || !source.prayers[field].trim()) {
        issues.push('missing-christmas-prayer:' + field);
      }
    }
    if (!Array.isArray(source.sources) || source.sources.length === 0) issues.push('missing-source-register');
  } else {
    issues.push('unrecognized-special-structure:' + type);
  }

  return {
    id: item.id, name: item.name, catalog: catalogName, sourceFile: item.sourceFile,
    type, days: days.length, status: issues.length ? 'special-structure-review-required' : 'special-structure-clear',
    structuralIssues: issues
  };
}

function main() {
  const records = [];
  const specialRecords = [];
  const catalogErrors = [];
  for (const catalogName of CATALOGS) {
    const relativePath = 'data/catalog/' + catalogName + '.json';
    const catalog = readJson(relativePath);
    if (catalog.error || !Array.isArray(catalog.items)) {
      catalogErrors.push(relativePath + ': ' + (catalog.error || 'items-not-array'));
      continue;
    }
    for (const item of catalog.items) {
      if (item?.status !== 'published' || !item.sourceFile) continue;
      if (item.prayerStructure?.type === 'divine-mercy' ||
          item.prayerStructure?.type === 'traditional-christmas') {
        specialRecords.push(analyzeSpecialNovena(item, catalogName));
      } else {
        records.push(analyzeNovena(item, catalogName));
      }
    }
  }

  const allRecords = [...records, ...specialRecords];
  const report = {
    generatedAt: new Date().toISOString(),
    scope: 'all-published-novenas-with-standard-and-special-structure-validation',
    totalNovenas: allRecords.length,
    totalPublished: allRecords.length,
    standardNovenas: records.length,
    specialNovenas: specialRecords.length,
    specialStructureClear: specialRecords.filter(item => item.status === 'special-structure-clear').length,
    specialStructureReviewRequired: specialRecords.filter(item => item.status === 'special-structure-review-required').length,
    structurallyClear: records.filter(item => item.status === 'structurally-clear').length,
    structuralReviewRequired: records.filter(item => item.status === 'structural-review-required').length,
    editorialReviewRequired: records.filter(item => item.status === 'editorial-review-required').length,
    manualEditorialReviewPending: allRecords.length,
    sourceReviewRequired: records.filter(item => item.sourceFlags?.length).length,
    blocked: allRecords.filter(item => item.status === 'blocked').length,
    shortContentSignals: records.reduce((total, item) => total + (item.qualitySignals?.length || 0), 0),
    catalogErrors,
    novenas: allRecords
  };

  console.log(JSON.stringify({
    generatedAt: report.generatedAt,
    scope: report.scope,
    totalNovenas: report.totalNovenas,
    totalPublished: report.totalPublished,
    standardNovenas: report.standardNovenas,
    specialNovenas: report.specialNovenas,
    specialStructureClear: report.specialStructureClear,
    specialStructureReviewRequired: report.specialStructureReviewRequired,
    structurallyClear: report.structurallyClear,
    structuralReviewRequired: report.structuralReviewRequired,
    editorialReviewRequired: report.editorialReviewRequired,
    manualEditorialReviewPending: report.manualEditorialReviewPending,
    sourceReviewRequired: report.sourceReviewRequired,
    shortContentSignals: report.shortContentSignals,
    blocked: report.blocked,
    catalogErrors: report.catalogErrors,
    novenas: allRecords.map(item => ({
      id: item.id, name: item.name, catalog: item.catalog, sourceFile: item.sourceFile,
      type: item.type || null, days: item.days, status: item.status,
      structuralIssues: item.structuralIssues, editorialFlags: item.editorialFlags,
      sourceFlags: item.sourceFlags, sourceAudit: item.sourceAudit,
      repetitions: item.repetitions, qualitySignals: item.qualitySignals
    }))
  }, null, 2));
  if (catalogErrors.length || report.blocked ||
      report.specialStructureReviewRequired) process.exitCode = 1;
}

main();
