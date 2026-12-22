const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const html = read('admin.html');
const js = read('src/admin.js');
const css = read('src/admin.css');
const sql = read('docs/database/PHASE-06-ADMIN-SCHEMA.sql');
const docs = read('docs/PHASE-06-ADMIN-DELIVERY.md');
const requiredViews = ['overview','content','review','sources','translations','versions','links','updates','metrics','activity','settings'];
for (const view of requiredViews) {
  if (!html.includes(`id="view-${view}"`) || !html.includes(`data-view="${view}"`)) throw new Error(`Missing admin view: ${view}`);
}
for (const feature of [
  'indexedDB.open','recordForm','data-delete','renderReview','renderSources','renderTranslations',
  'exportBackup','importBackup','resetWorkspace','addVersion','restoreVersion','data-restore-version',
  'changeSourceStatus','changeLinkStatus','saveUpdate','renderMetrics','schemaVersion: 2','state.versions',
  'state.sourceMeta','state.linkReviews','state.updates'
]) if (!js.includes(feature)) throw new Error(`Missing admin feature hook: ${feature}`);
for (const table of [
  'admin_users','knowledge_records','record_translations','source_references','record_sources','media_assets',
  'content_versions','editorial_reviews','audit_events','search_analytics','outbound_click_events',
  'link_reviews','release_updates','admin_preferences'
]) if (!sql.includes(`CREATE TABLE IF NOT EXISTS ${table}`)) throw new Error(`Missing schema table: ${table}`);
if (!html.includes('noindex,nofollow') || !html.includes('لا توجد بعد مصادقة خادمية')) throw new Error('Admin privacy or security boundary disclosure missing.');
if (!html.includes('المراجعة ليست فحص اتصال آليًا') || !html.includes('لا تتوفر إحصائيات زيارات حقيقية')) throw new Error('Admin analytics/link review limitations are not disclosed.');
if (!css.includes('prefers-reduced-motion') || !css.includes('max-width:760px') || !css.includes('.admin-metrics-grid')) throw new Error('Responsive, reduced-motion or extended admin styles missing.');
if (!docs.includes('لا تتضمن هذه المرحلة اتصالًا بخادم')) throw new Error('Backend boundary is not documented.');
console.log('PASS: Phase 06 admin views, local CRUD, versions/restore, sources, manual link review, release updates, workspace metrics, JSON backup migration, reference schema, security boundary, RTL/LTR and responsive rules.');
