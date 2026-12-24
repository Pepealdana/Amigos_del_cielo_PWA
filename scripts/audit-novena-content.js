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
  const issues = [];
  const source = readJson(item.sourceFile);
  if (source.error) {
    return {
      id: item.id,
      name: item.name,
      catalog: catalogName,
      sourceFile: item.sourceFile,
      days: 0,
      status: 'blocked',
      issues: [source.error + (source.message ? ': ' + source.message : '')]
    };
  }

  const days = Array.isArray(source.days) ? source.days : [];
  if (days.length !== 9) issues.push('days-count:' + days.length);
  if (!source.openingPrayer) issues.push('missing-opening-prayer');
  if (!source.closingPrayer) issues.push('missing-closing-prayer');
  if (!Array.isArray(item.prayerStructure?.dailyPrayerFields) ||
      item.prayerStructure.dailyPrayerFields.length === 0) {
    issues.push('missing-daily-prayer-fields');
  }
  if (!Array.isArray(item.prayerStructure?.closingPrayers) ||
      item.prayerStructure.closingPrayers.length === 0) {
    issues.push('missing-common-closing-prayers');
  }
  if (!Array.isArray(source.sources) || source.sources.length === 0) {
    issues.push('missing-source-register');
  }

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

  if (repetitions.length) issues.push('repeated-day-content:' + repetitions.length);
  // Only substantial narrative/prayer fields receive a minimum-length heuristic.
  // Reflections, intentions and actions are intentionally concise and are not
  // penalized merely for being short.
  const shortContent = ['life.text', 'learning.text', 'prayer.text'].flatMap(field =>
    (lengths[field] || [])
      .filter(entry => entry.words > 0 && entry.words < 35)
      .map(entry => ({ field, day: entry.day, words: entry.words }))
  );
  if (shortContent.length) issues.push('short-narrative-content:' + shortContent.length);

  const dayNumbers = days.map(day => Number(day?.day));
  if (new Set(dayNumbers).size !== dayNumbers.length) issues.push('duplicate-day-number');
  if (dayNumbers.some((day, index) => day !== index + 1)) issues.push('day-order-or-numbering');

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
    sourceCount: Array.isArray(source.sources) ? source.sources.length : 0,
    repetitions,
    shortContent,
    issues,
    status: issues.length ? 'editorial-review-required' : 'structurally-clear'
  };
}

function main() {
  const records = [];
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
      // La Novena de la Divina Misericordia conserva literalmente la secuencia
      // del Diario de Santa Faustina y queda fuera de esta normalización.
      if (item.id === 'divina-misericordia' ||
          item.prayerStructure?.type === 'divine-mercy') continue;
      // La Novena de Navidad se incorporará como contenido tradicional
      // independiente, no como una novena estándar de nueve días.
      if (item.id === 'novena-de-aguinaldos' || item.id === 'navidad') continue;
      records.push(analyzeNovena(item, catalogName));
    }
  }

  const report = {
    generatedAt: new Date().toISOString(),
    scope: 'published-standard-novenas-excluding-divine-mercy-and-christmas',
    totalPublished: records.length,
    structurallyClear: records.filter(item => item.status === 'structurally-clear').length,
    editorialReviewRequired: records.filter(item => item.status === 'editorial-review-required').length,
    blocked: records.filter(item => item.status === 'blocked').length,
    catalogErrors,
    novenas: records
  };

  console.log(JSON.stringify({
    generatedAt: report.generatedAt,
    scope: report.scope,
    totalPublished: report.totalPublished,
    structurallyClear: report.structurallyClear,
    editorialReviewRequired: report.editorialReviewRequired,
    blocked: report.blocked,
    catalogErrors: report.catalogErrors,
    novenas: records.map(item => ({
      id: item.id,
      name: item.name,
      catalog: item.catalog,
      sourceFile: item.sourceFile,
      days: item.days,
      status: item.status,
      issues: item.issues,
      repetitions: item.repetitions,
      shortContent: item.shortContent
    }))
  }, null, 2));
  if (catalogErrors.length || report.blocked) process.exitCode = 1;
}

main();
