import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const DATA_FILES = [
  'src/data.js',
  'src/taxonomy.js',
  'src/phase4-data.js',
  'src/os-updates-data.js',
  'src/device-encyclopedia-data.js',
  'src/topic-details.js'
];

const ARABIC_STOP_WORDS = new Set([
  'في', 'من', 'على', 'الي', 'عن', 'ما', 'ماذا', 'هو', 'هي', 'هل', 'كيف', 'لماذا', 'متي',
  'هذا', 'هذه', 'ذلك', 'تلك', 'مع', 'او', 'ثم', 'قد', 'يمكن', 'يكون', 'تكون', 'بعد',
  'قبل', 'بين', 'كل', 'اي', 'ماهي', 'ماهو', 'لي', 'لدي', 'عند', 'ضمن', 'اشرح', 'وضح',
  'اخبرني', 'اريد', 'ابحث', 'الذي', 'التي', 'هناك', 'كانت', 'كان', 'بها', 'له', 'لها',
  'المقصود', 'مقصود', 'معني', 'معنى', 'الفرق', 'الثاني', 'الثانيه', 'الثانيه'
]);
const ENGLISH_STOP_WORDS = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'what', 'how', 'why', 'when', 'where',
  'which', 'who', 'for', 'from', 'with', 'about', 'into', 'and', 'or', 'to', 'of', 'in',
  'on', 'by', 'can', 'could', 'would', 'should', 'does', 'do', 'did', 'it', 'this', 'that',
  'used', 'please', 'tell', 'me', 'show', 'find', 'explain', 'define', 'definition', 'info',
  'latest', 'current', 'version', 'information'
]);

// Deliberately small, symmetric concept map. These are query expansions, not facts.
const QUERY_SYNONYMS = new Map([
  ['ai', ['ai', 'artificial', 'intelligence']],
  ['ذكاء', ['ذكاء', 'اصطناعي', 'artificial', 'intelligence']],
  ['اصطناعي', ['ذكاء', 'اصطناعي', 'artificial', 'intelligence']],
  ['printer', ['printer', 'طابعة']], ['طابعة', ['طابعة', 'printer']],
  ['driver', ['driver', 'تعريف']], ['تعريف', ['تعريف', 'driver']],
  ['cpu', ['cpu', 'processor', 'معالج']], ['processor', ['cpu', 'processor', 'معالج']],
  ['معالج', ['cpu', 'processor', 'معالج']],
  ['os', ['os', 'operating', 'system', 'نظام', 'تشغيل']],
  ['operating', ['operating', 'system', 'نظام', 'تشغيل']],
  ['company', ['company', 'شركة']], ['شركه', ['company', 'شركة']],
  ['software', ['software', 'برنامج']], ['برنامج', ['software', 'برنامج']],
  ['database', ['database', 'قاعدة', 'بيانات']],
  ['امن', ['امن', 'security', 'cybersecurity']],
  ['security', ['امن', 'security', 'cybersecurity']],
  ['cybersecurity', ['امن', 'security', 'cybersecurity']]
]);

export function normalizeText(value) {
  return String(value ?? '')
    .toLocaleLowerCase()
    .normalize('NFKD')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[ـ]/g, '')
    .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[^\p{L}\p{N}\s._+-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function flatten(value, output = []) {
  if (value == null) return output;
  if (typeof value === 'string' || typeof value === 'number') {
    const text = String(value).trim();
    if (text) output.push(text);
  } else if (Array.isArray(value)) {
    for (const item of value) flatten(item, output);
  } else if (typeof value === 'object') {
    for (const item of Object.values(value)) flatten(item, output);
  }
  return output;
}

function safeInternalHref(kind, item) {
  const id = encodeURIComponent(item.id || '');
  if (kind === 'category') return `category.html?id=${id}`;
  if (kind === 'topic') return `topic.html?id=${id}`;
  if (kind === 'record') return `record.html?type=${encodeURIComponent(item.type || '')}&id=${encodeURIComponent(item.slug || item.id || '')}`;
  if (kind === 'device') return `devices.html#device-${id}`;
  const page = ['software', 'drivers', 'operating-systems', 'os-updates'].includes(item.page) ? item.page : 'catalog';
  return `${page}.html?id=${id}`;
}

function sourceFor(item, kind) {
  const sources = Array.isArray(item.sources) ? item.sources : [];
  const normalized = sources
    .filter(source => typeof source?.url === 'string' && /^https:\/\//i.test(source.url))
    .slice(0, 6)
    .map((source, index) => ({
      id: `SRC-${index + 1}`,
      title: String(source.title || source.publisher || 'Official source').slice(0, 180),
      publisher: String(source.publisher || '').slice(0, 120),
      url: source.url,
      verifiedAt: String(source.verifiedAt || item.lastVerified || '').slice(0, 20),
      usedFor: String(source.usedFor || '').slice(0, 300)
    }));

  if (!normalized.length) {
    return [{
      id: 'SRC-1',
      title: 'Functivo Knowledge Hub',
      publisher: 'Functivo',
      url: safeInternalHref(kind, item),
      verifiedAt: String(item.lastVerified || ''),
      usedFor: 'صفحة المحتوى الداخلي في الموسوعة'
    }];
  }
  return normalized;
}

function makeDocument(kind, item, categoryName = '', details = null) {
  const titleAr = String(item.title || item.name || '');
  const titleEn = String(item.titleEn || item.en || titleAr);
  const summaryAr = String(item.summary || item.description || '');
  const summaryEn = String(item.summaryEn || item.descriptionEn || summaryAr);
  const descriptionAr = String(item.description || item.content || item.detail || '');
  const descriptionEn = String(item.descriptionEn || item.contentEn || item.detailEn || descriptionAr);
  const sectionsAr = flatten(item.sections?.map(section => [section.title, section.body]));
  const sectionsEn = flatten(item.sections?.map(section => [section.titleEn, section.bodyEn]));
  const fieldsAr = flatten(item.fields?.map(field => [field.label, field.value]));
  const fieldsEn = flatten(item.fields?.map(field => [field.labelEn, field.valueEn]));
  const detailAr = details ? flatten([details.overviewAr, details.pointsAr, details.usesAr, details.noteAr]) : [];
  const detailEn = details ? flatten([details.overviewEn, details.pointsEn, details.usesEn, details.noteEn]) : [];
  const keywords = flatten([item.aliases, item.tags, item.keywords, item.topics, item.topicsEn, item.version, item.build, item.manufacturer, item.manufacturerEn, item.publisher, item.publisherEn, item.device, item.deviceEn, item.hardwareIds, item.hardwareId, item.partNumber, item.partNumbers, item.model, item.modelNumber, item.sku, item.mpn, item.productCode, item.updateId, item.kb, item.kbNumber, item.affectedBuilds, item.osReleaseIds]);
  const bodyAr = flatten([descriptionAr, sectionsAr, fieldsAr, detailAr, item.notes, item.requirements, item.compatibility, item.affectedBuilds, item.updateId, item.updateType, item.classification, item.osReleaseIds, item.hardwareIds, item.hardwareId]).join(' ');
  const bodyEn = flatten([descriptionEn, sectionsEn, fieldsEn, detailEn, item.notesEn, item.requirementsEn, item.compatibilityEn, item.affectedBuilds, item.updateId, item.updateType, item.classification, item.osReleaseIds, item.hardwareIds, item.hardwareId]).join(' ');
  const category = String(item.category || item.id || '');
  const allAr = normalizeText([titleAr, summaryAr, bodyAr, keywords, categoryName].flat(Infinity).join(' '));
  const allEn = normalizeText([titleEn, summaryEn, bodyEn, keywords].flat(Infinity).join(' '));
  const page = item.page || (kind === 'phase4' ? 'catalog' : '');
  const href = safeInternalHref(kind, { ...item, page });
  return {
    id: String(item.id),
    kind,
    type: String(item.type || kind),
    category,
    categoryNameAr: categoryName,
    titleAr,
    titleEn,
    summaryAr,
    summaryEn,
    bodyAr: bodyAr.slice(0, 7200),
    bodyEn: bodyEn.slice(0, 7200),
    keywords: [...new Set(keywords)].slice(0, 60),
    searchAr: allAr,
    searchEn: allEn,
    href,
    date: String(item.lastVerified || item.releaseDate || ''),
    sources: sourceFor(item, kind)
  };
}

export function loadKnowledgeBase(projectRoot) {
  const sandbox = { window: {} };
  const context = vm.createContext(sandbox);
  for (const relativeFile of DATA_FILES) {
    const absoluteFile = path.join(projectRoot, relativeFile);
    if (!fs.existsSync(absoluteFile)) throw new Error(`Knowledge data file is missing: ${relativeFile}`);
    const source = fs.readFileSync(absoluteFile, 'utf8');
    vm.runInContext(source, context, { filename: relativeFile, timeout: 1500 });
  }

  const { FUNCTIVO_DATA, FUNCTIVO_TAXONOMY, FUNCTIVO_PHASE4, FUNCTIVO_DEVICE_SECTIONS, FUNCTIVO_TOPIC_DETAILS } = sandbox.window;
  const privateRecordsPath = path.join(projectRoot, 'server', 'private', 'records-data.json');
  if (!fs.existsSync(privateRecordsPath)) throw new Error('The private Functivo records source is missing.');
  const FUNCTIVO_RECORDS = JSON.parse(fs.readFileSync(privateRecordsPath, 'utf8'));
  if (!FUNCTIVO_DATA?.categories || !FUNCTIVO_TAXONOMY?.topics || !Array.isArray(FUNCTIVO_RECORDS?.records) || !FUNCTIVO_PHASE4 || !Array.isArray(FUNCTIVO_DEVICE_SECTIONS)) {
    throw new Error('The Functivo knowledge schema is incomplete.');
  }

  const categoryNames = new Map(FUNCTIVO_DATA.categories.map(category => [category.id, category.name]));
  const documents = [];
  for (const category of FUNCTIVO_DATA.categories) documents.push(makeDocument('category', category, category.name));
  for (const topic of FUNCTIVO_TAXONOMY.topics) documents.push(makeDocument('topic', topic, categoryNames.get(topic.category) || '', FUNCTIVO_TOPIC_DETAILS?.[topic.id] || null));
  for (const record of FUNCTIVO_RECORDS.records) {
    if (record?.contentStatus !== 'Published') continue;
    documents.push(makeDocument('record', record, categoryNames.get(record.category) || ''));
  }

  const phase4Sets = [
    ['software', FUNCTIVO_PHASE4.software || []],
    ['driver', FUNCTIVO_PHASE4.drivers || []],
    ['os', FUNCTIVO_PHASE4.operatingSystems || []]
  ];
  for (const [type, records] of phase4Sets) {
    const page = type === 'software' ? 'software' : type === 'driver' ? 'drivers' : 'operating-systems';
    for (const record of records) documents.push(makeDocument('phase4', { ...record, type, page }, categoryNames.get(record.category) || ''));
  }
  for (const update of FUNCTIVO_PHASE4.osUpdates || []) {
    documents.push(makeDocument('phase4', { ...update, type: 'os-update', page: 'os-updates', category: update.category || 'operating-systems' }, categoryNames.get(update.category || 'operating-systems') || ''));
  }
  for (const section of FUNCTIVO_DEVICE_SECTIONS) {
    documents.push(makeDocument('device', {
      id: section.id,
      type: 'device',
      title: section.title,
      titleEn: section.titleEn,
      summary: section.summary,
      summaryEn: section.summaryEn,
      description: (section.categories || []).map(entry => entry[0]).join('، '),
      descriptionEn: (section.categories || []).map(entry => entry[1]).join(', '),
      keywords: section.keywords || [],
      tags: (section.categories || []).flat(),
      page: 'devices'
    }, 'موسوعة الأجهزة'));
  }

  const ids = new Set();
  for (const document of documents) {
    const key = `${document.kind}:${document.id}`;
    if (!document.id || ids.has(key)) throw new Error(`Duplicate or empty knowledge document id: ${key}`);
    ids.add(key);
  }
  return Object.freeze(documents);
}

function normalizeToken(token) {
  let value = normalizeText(token);
  if (/^[وفبكل][a-z0-9]/iu.test(value) && value.length > 2) value = value.slice(1);
  if (/^[\u0600-\u06ff]+$/u.test(value) && /^(?:و|ف|ب|ك|ل)ال/u.test(value) && value.length > 5) value = value.slice(1);
  if (/^[\u0600-\u06ff]+$/u.test(value) && value.startsWith('ال') && value.length > 4) value = value.slice(2);
  if (/^[a-z]+$/i.test(value) && value.length > 4 && value.endsWith('s') && !value.endsWith('ss')) value = value.slice(0, -1);
  return value;
}

function tokenize(query, language) {
  const stopWords = language === 'en' ? ENGLISH_STOP_WORDS : ARABIC_STOP_WORDS;
  const rawTokens = normalizeText(query).split(' ').flatMap(token => token.split(/[_\\&]+/u)).filter(Boolean);
  const concepts = [];
  const seen = new Set();
  for (const rawToken of rawTokens) {
    const token = normalizeToken(rawToken);
    if (!token || stopWords.has(rawToken) || stopWords.has(token) || token.length < 2 || seen.has(token)) continue;
    seen.add(token);
    const alternatives = QUERY_SYNONYMS.get(token) || [token];
    concepts.push({ token, alternatives: [...new Set(alternatives.map(normalizeToken))] });
  }
  return concepts.slice(0, 12);
}

function makeTokenSet(value) {
  const rawTokens = normalizeText(value).split(' ').filter(Boolean);
  const expanded = rawTokens.flatMap(token => [token, ...token.split(/[_\\&]+/u)]);
  return new Set(expanded.map(normalizeToken).filter(Boolean));
}

function hasAny(tokens, alternatives) {
  return alternatives.filter(token => tokens.has(token));
}

function oneEditAway(left, right) {
  if (left === right || Math.abs(left.length - right.length) > 1) return left === right;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < left.length && j < right.length) {
    if (left[i] === right[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (left.length > right.length) i++;
    else if (right.length > left.length) j++;
    else { i++; j++; }
  }
  if (i < left.length || j < right.length) edits++;
  return edits <= 1;
}

function phraseScore(field, query) {
  const phrase = normalizeText(query);
  if (phrase.length < 4 || phrase.split(' ').length < 2) return 0;
  return normalizeText(field).includes(phrase) ? 1 : 0;
}

export function retrieveKnowledge(documents, query, language = 'ar', limit = 5) {
  const concepts = tokenize(query, language);
  if (!concepts.length) return [];
  const normalizedQuery = normalizeText(query);
  const scored = [];
  for (const doc of documents) {
    const titleText = language === 'en' ? doc.titleEn : doc.titleAr;
    const summaryText = language === 'en' ? doc.summaryEn : doc.summaryAr;
    const bodyText = language === 'en' ? doc.searchEn : doc.searchAr;
    const titleTokens = makeTokenSet(titleText);
    const summaryTokens = makeTokenSet(summaryText);
    const bodyTokens = makeTokenSet(bodyText);
    const keywordTokens = makeTokenSet((doc.keywords || []).join(' '));
    let score = 0;
    let coverage = 0;
    let fuzzyTitleHit = false;
    for (const concept of concepts) {
      const titleHits = hasAny(titleTokens, concept.alternatives);
      const summaryHits = hasAny(summaryTokens, concept.alternatives);
      const bodyHits = hasAny(bodyTokens, concept.alternatives);
      const keywordHits = hasAny(keywordTokens, concept.alternatives);
      if (titleHits.length || summaryHits.length || bodyHits.length || keywordHits.length) coverage++;
      else if (concepts.length === 1 && concept.token.length >= 6 && [...titleTokens].some(token => token.length >= 6 && oneEditAway(concept.token, token))) {
        // A conservative one-edit fallback is limited to single-term title searches.
        coverage++;
        fuzzyTitleHit = true;
        score += 10;
      }
      if (titleHits.length) score += 16 + Math.min(8, (titleHits.length - 1) * 4);
      else if (summaryHits.length) score += 8 + Math.min(3, (summaryHits.length - 1) * 1.5);
      else if (keywordHits.length) score += 10 + Math.min(4, (keywordHits.length - 1) * 2);
      else if (bodyHits.length) score += 2.2;
    }
    const titlePhrase = phraseScore(titleText, normalizedQuery);
    const summaryPhrase = phraseScore(summaryText, normalizedQuery);
    if (titlePhrase) score += 20;
    else if (summaryPhrase) score += 8;

    const coverageRatio = coverage / concepts.length;
    // Multi-entity questions (e.g. RAM vs SSD) should retrieve each matching entity.
    // Require at least one strong title/summary hit; weak body-only overlap is insufficient.
    const minimumCoverage = concepts.length === 1 ? 1 : concepts.length === 2 ? 0.5 : concepts.length <= 4 ? 0.6 : 0.68;
    const hasStrongHit = fuzzyTitleHit || concepts.some(concept => hasAny(titleTokens, concept.alternatives).length || hasAny(summaryTokens, concept.alternatives).length || hasAny(keywordTokens, concept.alternatives).length);
    const hasTitleOrKeywordHit = concepts.some(concept => hasAny(titleTokens, concept.alternatives).length || hasAny(keywordTokens, concept.alternatives).length);
    const minimumScore = concepts.length === 1 ? 7 : concepts.length === 2 ? 7 : 11;
    if (coverageRatio < minimumCoverage || score < minimumScore || !hasStrongHit) continue;
    // For two-concept comparisons, retain an item that names either side in its title/keywords,
    // while rejecting incidental body-only mentions (e.g. 'cloud' inside a phone summary).
    if (concepts.length === 2 && coverage < 2 && !hasTitleOrKeywordHit) continue;
    scored.push({ doc, score, coverage: coverageRatio });
  }
  const kindPriority = { category: 4, topic: 3, device: 2, record: 1, phase4: 0 };
  scored.sort((a, b) =>
    b.score - a.score
    || b.coverage - a.coverage
    || (kindPriority[b.doc.kind] || 0) - (kindPriority[a.doc.kind] || 0)
    || a.doc.titleAr.localeCompare(b.doc.titleAr)
  );
  return scored.slice(0, Math.max(1, Math.min(8, Number(limit) || 5))).map(({ doc, score, coverage }, index) => ({
    id: `S${index + 1}`,
    documentId: doc.id,
    kind: doc.kind,
    type: doc.type,
    title: language === 'en' ? doc.titleEn : doc.titleAr,
    summary: language === 'en' ? doc.summaryEn : doc.summaryAr,
    excerpt: (language === 'en' ? doc.bodyEn : doc.bodyAr || doc.bodyEn).slice(0, 1700),
    category: language === 'en' ? doc.category : doc.categoryNameAr,
    href: doc.href,
    score: Number(score.toFixed(2)),
    coverage: Number(coverage.toFixed(2)),
    date: doc.date,
    sources: doc.sources.map((source, sourceIndex) => ({ ...source, id: `${index + 1}.${sourceIndex + 1}` }))
  }));
}

export function validateCitationIds(ids, sources) {
  if (!Array.isArray(ids)) return [];
  const allowed = new Set(sources.map(source => source.id));
  return [...new Set(ids.filter(id => typeof id === 'string' && allowed.has(id)))].slice(0, 8);
}

export function sourceContext(sources, language) {
  const labels = language === 'en'
    ? ['Title', 'Summary', 'Content excerpt', 'Local page', 'External references']
    : ['العنوان', 'الملخص', 'مقتطف من المحتوى', 'صفحة الموسوعة', 'المراجع الخارجية'];
  return sources.map(source => [
    `[${source.id}] ${labels[0]}: ${source.title}`,
    `${labels[1]}: ${source.summary}`,
    `${labels[2]}: ${source.excerpt}`,
    `${labels[3]}: ${source.href}`,
    `${labels[4]}: ${source.sources.map(item => `${item.id} ${item.title} | ${item.publisher} | ${item.url} | ${item.usedFor}`).join('\n')}`
  ].join('\n')).join('\n\n---\n\n').slice(0, 11500);
}
