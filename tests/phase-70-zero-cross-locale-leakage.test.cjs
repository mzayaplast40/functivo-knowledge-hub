const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const LOCALES_16 = ['en', 'ar', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'];
const NON_AR_UR = LOCALES_16.filter((l) => l !== 'ar' && l !== 'ur');
const ARABIC_SCRIPT_RE = /[\u0600-\u06FF]/;
const ARABIC_ONLY_LETTERS_RE = /[أإةىيك]/;

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('Phase 70: zero cross-locale leakage across all 16 locales in audit-i18n-leakage.mjs', async () => {
  const mod = await import('../scripts/audit-i18n-leakage.mjs');
  const report = mod.runAudit(ROOT);
  assert.equal(report.checkedLocales, 16);
  assert.equal(report.checkedRecords, 682);
  assert.equal(report.checkedDrivers, 43);
  assert.equal(report.totalFindings, 0, `Expected 0 leaks, found ${report.totalFindings}: ${JSON.stringify(report.findings.slice(0, 5))}`);
});

test('Phase 70: Community pre-launch keys exist in all 16 locales in src/i18n.js and src/phase11-community.js without Arabic fallback', () => {
  const i18nCtx = { window: {} };
  vm.runInNewContext(read('src/i18n.js'), i18nCtx);
  const I18N = i18nCtx.window.FUNCTIVO_I18N;
  const required = ['communityEyebrow', 'communityTitle', 'communityBody', 'communityCta', 'communityStatus', 'communityStatusLabel', 'communityMember'];
  for (const lang of LOCALES_16) {
    assert.ok(I18N[lang], `Missing locale ${lang} in i18n.js`);
    for (const k of required) {
      assert.equal(typeof I18N[lang][k], 'string', `Missing ${lang}.${k}`);
      assert.ok(I18N[lang][k].trim().length > 0, `Empty ${lang}.${k}`);
      if (NON_AR_UR.includes(lang)) {
        assert.equal(ARABIC_SCRIPT_RE.test(I18N[lang][k]), false, `Arabic leak in i18n.${lang}.${k}`);
      }
      if (lang === 'ur') {
        assert.equal(ARABIC_ONLY_LETTERS_RE.test(I18N[lang][k]), false, `Arabic-only letter in i18n.ur.${k}`);
      }
    }
  }
  const comm = read('src/phase11-community.js');
  assert.equal(/return COPY\[l\] \? l : 'ar'/.test(comm), false, 'phase11-community.js must not fall back to Arabic');
  assert.match(comm, /return COPY\[l\] \? l : 'en'/);
  for (const l of ['bn', 'tr', 'id', 'ur']) {
    assert.match(comm, new RegExp(`\\b${l}:\\s*\\{`), `Missing ${l} in phase11-community.js COPY`);
    assert.match(comm, new RegExp(`\\b${l}:'${l}-`), `Missing ${l} in phase11-community.js DATE_LOCALES`);
  }
  assert.equal(/link\.href='community-preview\.html'/.test(comm), false, 'community-preview link must preserve ?lang=');
});

test('Phase 70: zero bilingual or unlocalized skip-links across all HTML pages', () => {
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  assert.ok(htmlFiles.length >= 24);
  for (const file of htmlFiles) {
    const html = read(file);
    assert.equal(/تجاوز إلى المحتوى الرئيسي\s*\/\s*Skip to main content/.test(html), false, `${file} contains bilingual skip-link`);
    const skipMatch = html.match(/<a[^>]*class="[^"]*fkh-skip-link[^"]*"[^>]*>/);
    if (skipMatch) {
      assert.match(skipMatch[0], /data-i18n="skipToContent"/, `${file} skip-link missing data-i18n="skipToContent"`);
    }
  }
});

test('Phase 70: localizeRecordTags emits zero foreign-script leaks across all 682 records × 16 locales (including olympic-charter-2026)', () => {
  const pagesSrc = read('src/pages.js');
  const start = pagesSrc.indexOf('const AR_TAG_MAP=');
  const end = pagesSrc.indexOf('window.FUNCTIVO_LOCALIZE_RECORD_TAGS=localizeRecordTags;') + 'window.FUNCTIVO_LOCALIZE_RECORD_TAGS=localizeRecordTags;'.length;
  assert.ok(start > 0 && end > start);

  const dataCtx = { window: {} };
  vm.runInNewContext(read('src/data.js'), dataCtx);
  const trCtx = { window: {} };
  vm.runInNewContext(read('src/records-tr.js'), trCtx);
  const cats = dataCtx.window.FUNCTIVO_DATA.categories;
  const priv = JSON.parse(read('server/private/records-data.json'));
  const norm = (v) => String(v || '').toLocaleLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670]/g, '').replace(/[\u0300-\u036f]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[ـ]/g, '').replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, ' ').replace(/\s+/g, ' ').trim();

  const ctx = {
    window: { FUNCTIVO_RECORDS_TR: trCtx.window.FUNCTIVO_RECORDS_TR },
    state: { lang: 'en' },
    norm,
    cat: (id) => cats.find((c) => c.id === id),
    catName: (c) => ctx.state.lang === 'ar' ? (c?.name || '') : ctx.state.lang === 'ur' ? (c?.nameUr || c?.en || '') : ctx.state.lang === 'id' ? (c?.nameId || c?.en || '') : (c?.[ctx.state.lang] || c?.en || ''),
    typeLabel: (t) => ctx.state.lang === 'ar' ? 'تعريف' : ctx.state.lang === 'ur' ? 'تعریف' : (t || 'Definition')
  };
  vm.runInNewContext(pagesSrc.slice(start, end), ctx);

  for (const rec of priv.records) {
    for (const lang of LOCALES_16) {
      ctx.state.lang = lang;
      const tags = ctx.window.FUNCTIVO_LOCALIZE_RECORD_TAGS(rec);
      assert.ok(Array.isArray(tags) && tags.length > 0, `Empty tags for ${rec.id} in ${lang}`);
      for (const tag of tags) {
        if (NON_AR_UR.includes(lang)) {
          assert.equal(ARABIC_SCRIPT_RE.test(tag), false, `Arabic tag leak in ${lang}/${rec.id}: ${tag}`);
        }
        if (lang === 'ur') {
          assert.equal(ARABIC_ONLY_LETTERS_RE.test(tag), false, `Arabic-only letter in ur/${rec.id}: ${tag}`);
        }
      }
    }
  }

  const oly = priv.records.find((r) => r.id === 'olympic-charter-2026');
  assert.ok(oly);
  ctx.state.lang = 'bn';
  const bnTags = ctx.window.FUNCTIVO_LOCALIZE_RECORD_TAGS(oly);
  assert.ok(bnTags.includes('অলিম্পিক সনদ'));
  assert.ok(bnTags.includes('আন্তর্জাতিক ক্রীড়া'));
  assert.equal(bnTags.some((t) => ARABIC_SCRIPT_RE.test(t)), false);
});

test('Phase 70: technical-update-center.js has localized kickers and no raw Arabic s.usedFor leak', () => {
  const tuc = read('src/technical-update-center.js');
  assert.equal(/ar:\{kicker:type==="os"\?"OPERATING SYSTEMS/.test(tuc), false);
  assert.equal(/<div class="rn-kicker">OFFICIAL WEBSITE · OFFICIAL DOWNLOAD<\/div>/.test(tuc), false);
  assert.equal(/<div class="rn-kicker">OFFICIAL UPDATE HISTORY<\/div>/.test(tuc), false);
  assert.equal(/<div class="rn-kicker">RECORD COMPARISON<\/div>/.test(tuc), false);
  assert.equal(/<div class="rn-kicker">OFFICIAL REFERENCES<\/div>/.test(tuc), false);
  assert.equal(/<div class="rn-kicker">RELATED KNOWLEDGE<\/div>/.test(tuc), false);
  assert.equal(/<span>\$\{esc\(s\.usedFor\|\|""\)\}<\/span>/.test(tuc), false);
});

test('Phase 70: pages.js, app.js, phase8.js, record-reader.js do not fall back to Arabic for non-Arabic locales', () => {
  const pages = read('src/pages.js');
  assert.equal(/I18N\[state\.lang\]\?\.\[key\]\?\?I18N\.ar\[key\]/.test(pages), false);
  assert.equal(/c\?\.nameUr\|\|c\?\.en\|\|c\?\.name/.test(pages), false);
  assert.equal(/c\?\.nameId\|\|c\?\.en\|\|c\?\.name/.test(pages), false);

  const app = read('src/app.js');
  assert.equal(/ur \?\? ar \?\? en/.test(app), false);

  const p8 = read('src/phase8.js');
  assert.equal(/ur \?\? ar \?\? en/.test(p8), false);
  assert.equal(/NAV_COPY\[getCurrentLang\(\)\] \|\| NAV_COPY\.ar/.test(p8), false);

  const rr = read('src/record-reader.js');
  assert.equal(/COPY\[code\] \? code : "ar"/.test(rr), false);
});
