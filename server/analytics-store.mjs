import fs from 'node:fs';
import path from 'node:path';

const EVENT_TYPES = new Set(['page_view', 'assistant_open', 'search_submit', 'search_result_open']);
const RESULT_KINDS = new Set(['category', 'topic', 'record', 'phase4', 'device', 'software', 'driver', 'os', 'other', 'unknown']);
const LOCALES = new Set(['ar', 'en']);
const MAX_DAYS = 90;

function safeLabel(value, allowed, fallback = 'unknown') {
  return typeof value === 'string' && allowed.has(value) ? value : fallback;
}

function safeRoute(value) {
  if (typeof value !== 'string') return '/';
  const route = value.split('?')[0].split('#')[0];
  const hasTraversalSegment = route.split('/').some(segment => segment === '.' || segment === '..');
  return /^\/[A-Za-z0-9._/-]{0,180}$/.test(route) && !hasTraversalSegment ? route : '/';
}

function freshDay(date) {
  return {
    date,
    events: { page_view: 0, assistant_open: 0, search_submit: 0, search_result_open: 0 },
    locales: { ar: 0, en: 0 },
    routes: {},
    resultKinds: {},
    resultCategories: {},
    searches: { zeroResult: 0, withResults: 0, filtersUsed: 0, queryLength: { short: 0, medium: 0, long: 0 } }
  };
}

export function createAnalyticsStore({ file, maxDays = MAX_DAYS, now = () => new Date() } = {}) {
  if (!file) throw new TypeError('An analytics aggregate file path is required.');
  const retention = Math.max(1, Math.min(MAX_DAYS, Math.floor(Number(maxDays) || MAX_DAYS)));
  let days = new Map();
  try {
    const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (saved?.schemaVersion === 1 && Array.isArray(saved.days)) {
      for (const item of saved.days) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(item?.date || '') && item.events && typeof item.events === 'object') days.set(item.date, item);
      }
    }
  } catch { /* Missing or unreadable aggregate starts empty. */ }

  function prune() {
    const dates = [...days.keys()].sort();
    while (dates.length > retention) days.delete(dates.shift());
  }

  function persist() {
    prune();
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const temporary = `${file}.${process.pid}.tmp`;
    fs.writeFileSync(temporary, JSON.stringify({ schemaVersion: 1, retentionDays: retention, updatedAt: now().toISOString(), days: [...days.values()].sort((a, b) => a.date.localeCompare(b.date)) }, null, 2), { encoding: 'utf8', mode: 0o600 });
    try { fs.chmodSync(temporary, 0o600); } catch { /* Windows may not expose POSIX mode bits. */ }
    fs.renameSync(temporary, file);
  }

  function record(input = {}) {
    const eventType = safeLabel(input.eventType, EVENT_TYPES, '');
    if (!eventType) return false;
    const timestamp = now();
    const date = timestamp.toISOString().slice(0, 10);
    const day = days.get(date) || freshDay(date);
    const locale = safeLabel(input.locale, LOCALES, 'ar');
    const route = safeRoute(input.route);
    day.events[eventType] = Math.max(0, Number(day.events[eventType]) || 0) + 1;
    day.locales[locale] = Math.max(0, Number(day.locales[locale]) || 0) + 1;
    day.routes[route] = Math.max(0, Number(day.routes[route]) || 0) + 1;

    if (eventType === 'search_submit') {
      const length = Math.max(0, Math.min(120, Math.floor(Number(input.queryLength) || 0)));
      const resultCount = Math.max(0, Math.min(10000, Math.floor(Number(input.resultCount) || 0)));
      day.searches.zeroResult += resultCount === 0 ? 1 : 0;
      day.searches.withResults += resultCount > 0 ? 1 : 0;
      day.searches.filtersUsed += input.filtersUsed === true ? 1 : 0;
      const bucket = length <= 20 ? 'short' : length <= 60 ? 'medium' : 'long';
      day.searches.queryLength[bucket] += 1;
      const kind = safeLabel(input.topResultKind, RESULT_KINDS, 'unknown');
      if (resultCount > 0) day.resultKinds[kind] = (day.resultKinds[kind] || 0) + 1;
      const category = typeof input.topResultCategory === 'string' && /^[a-z0-9_-]{1,64}$/i.test(input.topResultCategory) ? input.topResultCategory : 'unknown';
      if (resultCount > 0) day.resultCategories[category] = (day.resultCategories[category] || 0) + 1;
    }
    if (eventType === 'search_result_open') {
      const kind = safeLabel(input.resultKind, RESULT_KINDS, 'unknown');
      day.resultKinds[kind] = (day.resultKinds[kind] || 0) + 1;
      const category = typeof input.resultCategory === 'string' && /^[a-z0-9_-]{1,64}$/i.test(input.resultCategory) ? input.resultCategory : 'unknown';
      day.resultCategories[category] = (day.resultCategories[category] || 0) + 1;
    }
    days.set(date, day);
    persist();
    return true;
  }

  function snapshot(windowDays = 30) {
    const count = Math.max(1, Math.min(retention, Math.floor(Number(windowDays) || 30)));
    const cutoff = new Date(now().getTime() - (count - 1) * 86400000).toISOString().slice(0, 10);
    const selected = [...days.values()].filter(day => day.date >= cutoff).sort((a, b) => a.date.localeCompare(b.date));
    const sum = selector => selected.reduce((total, day) => total + Math.max(0, Number(selector(day)) || 0), 0);
    const sumMap = key => selected.reduce((total, day) => {
      for (const [name, value] of Object.entries(day[key] || {})) total[name] = (total[name] || 0) + Math.max(0, Number(value) || 0);
      return total;
    }, {});
    return {
      windowDays: count,
      from: cutoff,
      to: now().toISOString().slice(0, 10),
      pageViews: sum(day => day.events.page_view),
      assistantOpens: sum(day => day.events.assistant_open),
      searches: sum(day => day.events.search_submit),
      resultOpens: sum(day => day.events.search_result_open),
      zeroResultSearches: sum(day => day.searches.zeroResult),
      searchesWithResults: sum(day => day.searches.withResults),
      filteredSearches: sum(day => day.searches.filtersUsed),
      locales: sumMap('locales'),
      routes: sumMap('routes'),
      resultKinds: sumMap('resultKinds'),
      resultCategories: sumMap('resultCategories'),
      queryLength: selected.reduce((total, day) => {
        for (const key of ['short', 'medium', 'long']) total[key] += Math.max(0, Number(day.searches.queryLength[key]) || 0);
        return total;
      }, { short: 0, medium: 0, long: 0 })
    };
  }

  return Object.freeze({ record, snapshot, get retentionDays() { return retention; } });
}
