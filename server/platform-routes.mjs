import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const dataSchemas = require('../src/data-schemas.js');
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SLUG_RE = /^[a-z0-9][a-z0-9-]{1,159}$/;
const ENTITY_TYPES = new Set(['definition','device','company','brand','product','technology','article','category','software','driver','operating_system']);
const COMMUNITY_TARGETS = new Set(['definition','device','company','brand','product','article','topic','page']);
const ROLES = Object.freeze({
  admins: ['owner','content_admin'],
  managers: ['owner','content_admin','content_manager'],
  editors: ['owner','content_admin','content_manager','content_editor'],
  reviewers: ['owner','content_admin','content_manager','content_reviewer'],
  translators: ['owner','content_admin','content_manager','content_translator'],
  publishers: ['owner','content_admin','content_manager'],
  readers: ['owner','content_admin','content_manager','content_editor','content_reviewer','content_translator','viewer'],
  moderators: ['owner','community_admin','moderator'],
  analytics: ['owner','content_admin']
});
const CMS_ASSIGNABLE_ROLES = new Set(['content_admin','content_manager','content_editor','content_reviewer','content_translator','viewer']);

function send(response, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'content-length': Buffer.byteLength(body),
    'x-content-type-options': 'nosniff',
    ...extraHeaders
  });
  response.end(body);
  return true;
}

async function readBody(request, maxBytes = 64000) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBytes) {
      const error = new Error('Request body too large.');
      error.statusCode = 413;
      error.code = 'REQUEST_TOO_LARGE';
      throw error;
    }
    chunks.push(chunk);
  }
  if (!size) return {};
  try {
    const value = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('JSON body must be an object.');
    return value;
  } catch {
    const error = new Error('Invalid JSON body.');
    error.statusCode = 400;
    error.code = 'INVALID_JSON';
    throw error;
  }
}

function safeError(error) {
  const code = error?.code || 'PLATFORM_REQUEST_FAILED';
  const status = Number(error?.statusCode) || 503;
  const messages = {
    AUTH_NOT_CONFIGURED: 'Account services are not configured or the identity migration is not ready.',
    AUTH_SCHEMA_NOT_READY: 'The identity database is not ready. Apply the Phase 11-A migration first.',
    AUTH_ACCOUNT_INACTIVE: 'This account is not active.',
    AUTH_PROVIDER_UNAVAILABLE: 'The account provider is temporarily unavailable.',
    AUTH_DATABASE_UNAVAILABLE: 'The account database is temporarily unavailable.',
    DATA_NOT_CONFIGURED: 'The platform database settings are incomplete.',
    DATA_PROVIDER_UNAVAILABLE: 'The platform database is temporarily unavailable.',
    DATA_REQUEST_REJECTED: 'The database rejected this operation. Check required fields and permissions.',
    REQUEST_TOO_LARGE: 'The submitted data is too large.',
    INVALID_JSON: 'The submitted data is not valid JSON.',
    PLATFORM_NOT_READY: 'Apply the Functivo platform migration before using this feature.',
    FEATURE_DISABLED: 'This feature is not enabled in the server configuration.',
    SIGN_IN_REQUIRED: 'Sign in to continue.',
    ROLE_REQUIRED: 'Your account does not have permission to perform this action.',
    INVALID_INPUT: 'Check the submitted information and try again.',
    RATE_LIMITED: 'Too many requests. Try again shortly.',
    NOT_FOUND: 'The requested item was not found.',
    INVALID_STATE: 'This item is not in the required workflow state.',
    COMMUNITY_DISABLED: 'Community participation is not open yet.'
  };
  return { status, payload: { ok: false, code, error: messages[code] || 'The request could not be completed.' } };
}

function validateTranslations(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const result = [];
  for (const locale of ['ar','en']) {
    const entry = value[locale];
    if (!entry || typeof entry !== 'object') continue;
    const title = typeof entry.title === 'string' ? entry.title.trim() : '';
    const summary = typeof entry.summary === 'string' ? entry.summary.trim() : '';
    const body = typeof entry.body === 'string' ? entry.body.trim() : '';
    const slug = typeof entry.slug === 'string' && SLUG_RE.test(entry.slug) ? entry.slug : null;
    if (title.length < 2 || title.length > 180 || summary.length < 10 || summary.length > 700 || body.length > 50000) return null;
    result.push({ locale, slug: slug || null, title, summary, body, seo_title: typeof entry.seoTitle === 'string' ? entry.seoTitle.slice(0,180) : null, seo_description: typeof entry.seoDescription === 'string' ? entry.seoDescription.slice(0,320) : null });
  }
  return result;
}

function isValidDateOnly(value) {
  return dataSchemas.isValidDateOnly(String(value || ''));
}

function validateSources(value) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 20) return null;
  const sources = [];
  for (const source of value) {
    if (!source || typeof source !== 'object' || Array.isArray(source)) return null;
    const title = String(source.title || '').trim().slice(0,220);
    const publisher = String(source.publisher || '').trim().slice(0,160);
    const url = String(source.url || '').trim();
    const claimSupported = String(source.claimSupported || source.claim_supported || '').trim().slice(0,1200);
    const license = String(source.license || '').trim().slice(0,180);
    const publisherUrl = String(source.publisherUrl || source.publisher_url || '').trim();
    const sourceType = String(source.sourceType || source.source_type || 'reference');
    const sourcePublishedAt = String(source.sourcePublishedAt || source.source_published_at || '').trim();
    const accessedAtRaw = String(source.accessedAt || source.accessed_at || '').trim();
    if (!dataSchemas.isHttpsUrl(url)) return null;
    if (title.length < 2 || url.length > 2048 || (publisherUrl && !dataSchemas.isHttpsUrl(publisherUrl))
      || !['official','primary','independent','academic','reference','archive'].includes(sourceType)
      || (sourcePublishedAt && !isValidDateOnly(sourcePublishedAt))
      || (accessedAtRaw && !isValidDateOnly(accessedAtRaw))) return null;
    sources.push({ title, publisher, url, claim_supported:claimSupported, license,
      source_type:sourceType, publisher_url:publisherUrl || null,
      source_published_at:sourcePublishedAt || null,
      accessed_at: accessedAtRaw || new Date().toISOString().slice(0,10) });
  }
  return sources;
}

function validateSingleTranslation(locale, value, fallbackSlug = 'content') {
  if (!/^[a-z]{2,3}(-[A-Z]{2})?$/.test(locale) || !value || typeof value !== 'object' || Array.isArray(value)) return null;
  const title = typeof value.title === 'string' ? value.title.trim() : '';
  const summary = typeof value.summary === 'string' ? value.summary.trim() : '';
  const body = typeof value.body === 'string' ? value.body : '';
  const rawSlug = typeof value.slug === 'string' ? value.slug.trim().toLowerCase() : `${fallbackSlug}-${locale}`;
  if (title.length < 2 || title.length > 180 || summary.length < 10 || summary.length > 700 || body.length > 50000 || !SLUG_RE.test(rawSlug)) return null;
  const seoTitle = typeof value.seoTitle === 'string' ? value.seoTitle.trim() : '';
  const seoDescription = typeof value.seoDescription === 'string' ? value.seoDescription.trim() : '';
  if (seoTitle.length > 180 || seoDescription.length > 320) return null;
  return { locale, slug:rawSlug, title, summary, body, seo_title:seoTitle || null, seo_description:seoDescription || null };
}

function validateMedia(value) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 20) return null;
  const media = [];
  for (const asset of value) {
    if (!asset || typeof asset !== 'object' || Array.isArray(asset)) return null;
    const mediaUrl = String(asset.mediaUrl || '').trim();
    const sourceUrl = String(asset.sourceUrl || '').trim();
    const licenseUrl = String(asset.licenseUrl || '').trim();
    const role = String(asset.mediaRole || 'illustration');
    const alt = asset.altText && typeof asset.altText === 'object' && !Array.isArray(asset.altText) ? asset.altText : {};
    const altText = { ar:String(alt.ar || '').trim().slice(0,180), en:String(alt.en || '').trim().slice(0,180) };
    const validMediaUrl = dataSchemas.isHttpsUrl(mediaUrl) || /^\/assets\/[A-Za-z0-9_./-]+$/.test(mediaUrl);
    const validOptionalHttps = (v) => !v || dataSchemas.isHttpsUrl(v);
    if (!validMediaUrl || !validOptionalHttps(sourceUrl) || !validOptionalHttps(licenseUrl)
      || !['cover','gallery','illustration','logo','diagram'].includes(role)
      || (!altText.ar && !altText.en)) return null;
    media.push({ media_url:mediaUrl, source_url:sourceUrl || null, media_role:role, alt_text:altText,
      license_name:String(asset.licenseName || '').trim().slice(0,180), license_url:licenseUrl || null,
      attribution:String(asset.attribution || '').trim().slice(0,500) });
  }
  return media;
}

function validateCmsImportBundle(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || value.schemaVersion !== 'fkh-cms-bundle/1'
    || !Array.isArray(value.items) || value.items.length < 1 || value.items.length > 50) return null;
  const seen = new Set();
  const items = [];
  for (const item of value.items) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
    const entityType = String(item.entityType || '');
    const slug = String(item.slug || '').trim().toLowerCase();
    const category = String(item.category || 'general').trim();
    const metadata = item.metadata && typeof item.metadata === 'object' && !Array.isArray(item.metadata) ? item.metadata : {};
    if (!ENTITY_TYPES.has(entityType) || !SLUG_RE.test(slug) || category.length < 2 || category.length > 100 || seen.has(slug)) return null;
    seen.add(slug);
    if (!item.translations || typeof item.translations !== 'object' || Array.isArray(item.translations)) return null;
    const translations = {};
    for (const [locale, rawTranslation] of Object.entries(item.translations)) {
      const entry = validateSingleTranslation(locale, rawTranslation, slug);
      if (!entry || Object.keys(translations).length >= 12) return null;
      translations[locale] = { slug:entry.slug,title:entry.title,summary:entry.summary,body:entry.body,seoTitle:entry.seo_title,seoDescription:entry.seo_description };
    }
    if (!Object.hasOwn(translations,'ar') || !Object.hasOwn(translations,'en')) return null;
    const sourceRows = validateSources(item.sources);
    const mediaRows = validateMedia(item.media);
    if (sourceRows === null || mediaRows === null) return null;
    const sources = sourceRows.map(source => ({ title:source.title,publisher:source.publisher,url:source.url,claimSupported:source.claim_supported,license:source.license,accessedAt:source.accessed_at,sourceType:source.source_type,publisherUrl:source.publisher_url,sourcePublishedAt:source.source_published_at }));
    const media = mediaRows.map(asset => ({ mediaUrl:asset.media_url,sourceUrl:asset.source_url,mediaRole:asset.media_role,altText:asset.alt_text,licenseName:asset.license_name,licenseUrl:asset.license_url,attribution:asset.attribution }));
    items.push({ entityType, slug, category, metadata, translations, sources, media });
  }
  return items;
}

export function createPlatformRouter({ auth, data, config, fetchImpl = fetch } = {}) {
  const counters = new Map();
  let schemaCache = { at: 0, ready: false };
  let cmsSchemaCache = { at: 0, ready: false };

  function rateLimit(key, maximum = 30) {
    const now = Date.now();
    const previous = counters.get(key) || { start: now, count: 0 };
    if (now - previous.start >= 60000) { previous.start = now; previous.count = 0; }
    previous.count += 1;
    counters.set(key, previous);
    if (counters.size > 5000) {
      for (const [k, v] of counters) if (now - v.start > 60000) counters.delete(k);
    }
    return previous.count <= maximum;
  }

  async function platformReady() {
    if (Date.now() - schemaCache.at < 15000) return schemaCache.ready;
    try {
      schemaCache.ready = await data.rpc('fkh_platform_schema_ready', {}, '') === true;
    } catch { schemaCache.ready = false; }
    schemaCache.at = Date.now();
    return schemaCache.ready;
  }

  async function cmsWorkflowReady() {
    if (Date.now() - cmsSchemaCache.at < 15000) return cmsSchemaCache.ready;
    try {
      cmsSchemaCache.ready = (await platformReady())
        && await data.rpc('fkh_cms_schema_ready', {}, '') === true;
    } catch { cmsSchemaCache.ready = false; }
    cmsSchemaCache.at = Date.now();
    return cmsSchemaCache.ready;
  }

  function fail(status, code, error) { return { status, payload: { ok: false, code, error } }; }

  async function withUser(request, response) {
    if (!(await auth.isConfigured())) return { error: fail(503, 'AUTH_NOT_CONFIGURED', 'Account services are not ready.') };
    const context = await auth.getSessionContext(request);
    if (context.cookies?.length) response.setHeader('set-cookie', context.cookies);
    if (!context.authenticated || !context.user) return { error: fail(401, 'SIGN_IN_REQUIRED', 'Sign in to continue.') };
    return { context };
  }

  function requireRoles(context, allowed) {
    return context.user.roles.some(role => allowed.includes(role));
  }

  function writeGuard(request, scope, max = 20) {
    if (!auth.originIsAllowed(request)) return fail(403, 'AUTH_ORIGIN_REJECTED', 'The request origin is not allowed.');
    if (!auth.verifyCsrf(request)) return fail(403, 'AUTH_CSRF_INVALID', 'Refresh the page and try again.');
    if (!rateLimit(`${request.socket.remoteAddress || 'unknown'}:${scope}`, max)) return fail(429, 'RATE_LIMITED', 'Too many requests.');
    return null;
  }

  async function handle(request, response, pathname, searchParams = new URLSearchParams()) {
    const routeFamily = pathname.startsWith('/api/cms/') || pathname.startsWith('/api/community/') || pathname.startsWith('/api/analytics/');
    if (!routeFamily) return false;
    const method = request.method || 'GET';
    const client = request.socket.remoteAddress || 'unknown';

    try {
      if (pathname === '/api/cms/status' && method === 'GET') {
        const platformSchemaReady = await platformReady();
        const cmsWorkflowSchemaReady = platformSchemaReady ? await cmsWorkflowReady() : false;
        let user = null;
        let sessionReady = false;
        if (await auth.isConfigured()) {
          const context = await auth.getSessionContext(request);
          if (context.cookies?.length) response.setHeader('set-cookie', context.cookies);
          user = context.user || null;
          sessionReady = context.authenticated;
        }
        return send(response, 200, {
          ok: true,
          phase: 12,
          schemaReady: platformSchemaReady,
          enabled: Boolean(config.cmsEnabled && platformSchemaReady && cmsWorkflowSchemaReady),
          cmsSchemaReady: cmsWorkflowSchemaReady,
          sessionReady,
          user: user ? { id: user.id, displayName: user.displayName, roles: user.roles } : null,
          capabilities: {
            view: Boolean(user && requireRoles({ user }, ROLES.readers)),
            edit: Boolean(user && requireRoles({ user }, ROLES.editors)),
            translate: Boolean(user && requireRoles({ user }, ROLES.translators)),
            review: Boolean(user && requireRoles({ user }, ROLES.reviewers)),
            publish: Boolean(user && requireRoles({ user }, ROLES.publishers)),
            manageUsers: Boolean(user && requireRoles({ user }, ROLES.admins)),
            manageWorkflow: Boolean(user && requireRoles({ user }, ROLES.managers)),
            audit: Boolean(user && requireRoles({ user }, ROLES.managers)),
            exportImport: Boolean(user && requireRoles({ user }, ROLES.managers)),
            moderation: Boolean(user && config.communityEnabled && platformSchemaReady && requireRoles({ user }, ROLES.moderators)),
            analytics: Boolean(user && config.analyticsEnabled && requireRoles({ user }, ROLES.analytics)),
            quality: Boolean(user && requireRoles({ user }, ROLES.reviewers)),
            graph: Boolean(config.knowledgeGraphEnabled && platformSchemaReady && cmsWorkflowSchemaReady)
          },
          missingRequirements: [!config.cmsEnabled ? 'CMS_ENABLED=true' : null, !platformSchemaReady ? 'PHASE_11B_20_MIGRATION' : null, (platformSchemaReady && !cmsWorkflowSchemaReady) ? 'PHASE_02_CMS_WORKFLOW_MIGRATION' : null, !sessionReady ? 'SIGN_IN' : null].filter(Boolean)
        });
      }

      if (pathname === '/api/cms/users' && method === 'GET') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok:false, code:'FEATURE_DISABLED' });
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.admins)) return send(response, 403, fail(403,'ROLE_REQUIRED','Administrator role required.').payload);
        const search = String(searchParams.get('q') || '').slice(0,80);
        const limit = Math.min(100, Math.max(1, Number(searchParams.get('limit')) || 50));
        const users = await data.rpc('fkh_cms_list_users', { p_search:search, p_limit:limit }, result.context.accessToken);
        return send(response, 200, { ok:true, users:Array.isArray(users) ? users : [] });
      }

      if (pathname === '/api/cms/reviewers' && method === 'GET') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok:false, code:'FEATURE_DISABLED' });
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.managers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Content manager role required.').payload);
        const reviewers = await data.rpc('fkh_cms_list_reviewers', { p_limit:100 }, result.context.accessToken);
        return send(response, 200, { ok:true, reviewers:Array.isArray(reviewers) ? reviewers : [] });
      }

      const cmsUserRoleMatch = pathname.match(/^\/api\/cms\/users\/([0-9a-f-]{36})\/roles$/i);
      if (cmsUserRoleMatch && method === 'PATCH') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok:false, code:'FEATURE_DISABLED' });
        const guarded = writeGuard(request, pathname, 10); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.admins)) return send(response, 403, fail(403,'ROLE_REQUIRED','Administrator role required.').payload);
        const body = await readBody(request, 2000);
        if (!CMS_ASSIGNABLE_ROLES.has(String(body.role || '')) || typeof body.granted !== 'boolean') return send(response, 400, fail(400,'INVALID_INPUT','Invalid role assignment.').payload);
        if (body.role === 'content_admin' && !result.context.user.roles.includes('owner')) return send(response, 403, fail(403,'ROLE_REQUIRED','Only the Super Admin may grant or revoke Administrator.').payload);
        const value = await data.rpc('fkh_cms_set_user_role', { p_user_id:cmsUserRoleMatch[1], p_role:body.role, p_granted:body.granted }, result.context.accessToken);
        return send(response, 200, value || { ok:true });
      }

      if (pathname === '/api/cms/audit' && method === 'GET') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok:false, code:'FEATURE_DISABLED' });
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.managers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Content manager role required.').payload);
        const limit = Math.min(250, Math.max(1, Number(searchParams.get('limit')) || 100));
        const beforeRaw = searchParams.get('before');
        const before = beforeRaw && !Number.isNaN(Date.parse(beforeRaw)) ? new Date(beforeRaw).toISOString() : null;
        const events = await data.rpc('fkh_cms_audit_history', { p_limit:limit, p_before:before }, result.context.accessToken);
        return send(response, 200, { ok:true, events:Array.isArray(events) ? events : [] });
      }

      const reviewAssignMatch = pathname.match(/^\/api\/cms\/review-tasks\/([0-9a-f-]{36})\/assign$/i);
      if (reviewAssignMatch && method === 'POST') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok:false, code:'FEATURE_DISABLED' });
        const guarded = writeGuard(request, pathname, 10); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.managers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Content manager role required.').payload);
        const body = await readBody(request, 2000);
        if (!UUID_RE.test(String(body.reviewerId || ''))) return send(response, 400, fail(400,'INVALID_INPUT','Invalid reviewer ID.').payload);
        const value = await data.rpc('fkh_assign_review_task', { p_task_id:reviewAssignMatch[1], p_reviewer_id:body.reviewerId }, result.context.accessToken);
        return send(response, 200, value || { ok:true });
      }

      if (pathname === '/api/community/status' && method === 'GET') {
        const ready = await platformReady();
        const enabled = Boolean(config.communityEnabled && ready && config.authEnabled);
        return send(response, 200, {
          ok: true, phase: 11, state: enabled ? 'enabled' : 'prelaunch', schemaReady: ready,
          requestedEnabled: Boolean(config.communityEnabled), enabled, launchBlocked: !enabled,
          prerequisites: { authProviderConfigured: Boolean(config.authEnabled || (config.communityAuthProvider && config.communityAuthProvider !== 'none')), databaseConfigured: Boolean(data.isConfigured() || config.communityDatabaseUrl), identityMigrationReady: Boolean(await auth.isConfigured()), authenticationAdapterIntegrated: Boolean(await auth.isConfigured()), persistentStorageReady: ready, persistentCommunityStorageIntegrated: ready, roleAuthorizationIntegrated: ready, moderationWorkflowIntegrated: ready },
          features: { comments: enabled, replies: enabled, reactions: enabled, ratings: false, reports: enabled, profiles: enabled, badges: false },
          message: enabled ? 'Community features are enabled. New comments are held for moderation before publication.' : 'Community features are implemented but remain closed until the platform migration and server feature flag are ready.'
        });
      }

      if (pathname === '/api/analytics/status' && method === 'GET') {
        return send(response, 200, { ok: true, enabled: config.analyticsEnabled === true && await platformReady() });
      }
      if (pathname === '/api/analytics/event' && method === 'POST') {
        if (!config.analyticsEnabled) return send(response, 503, { ok: false, code: 'FEATURE_DISABLED', error: 'Analytics collection is disabled.' });
        if (request.headers.origin && !auth.originIsAllowed(request)) return send(response, 403, { ok: false, code: 'AUTH_ORIGIN_REJECTED', error: 'Origin rejected.' });
        if (!rateLimit(`analytics:${client}`, 45)) return send(response, 429, { ok: false, code: 'RATE_LIMITED', error: 'Too many analytics events.' });
        if (!(await platformReady())) return send(response, 503, { ok: false, code: 'PLATFORM_NOT_READY', error: 'Platform schema is not ready.' });
        const body = await readBody(request, 4000);
        const type = String(body.eventType || '');
        const route = String(body.route || '');
        const locale = body.locale === 'en' ? 'en' : 'ar';
        const validEvents = new Set(['page_view','search_submit','assistant_open','content_feedback']);
        const hasTraversalSegment = route.split('/').some(segment => segment === '.' || segment === '..');
        if (!validEvents.has(type) || !/^\/[A-Za-z0-9._/-]{1,200}$/.test(route) || hasTraversalSegment) {
          return send(response, 400, { ok: false, code: 'INVALID_INPUT', error: 'Invalid event.' });
        }
        const metadata = {
          ...(Number.isFinite(Number(body.queryLength)) ? { queryLength: Math.min(1000, Math.max(0, Math.floor(Number(body.queryLength)))) } : {}),
          ...(Number.isFinite(Number(body.resultsCount)) ? { resultsCount: Math.min(10000, Math.max(0, Math.floor(Number(body.resultsCount)))) } : {})
        };
        await data.rpc('fkh_log_public_event', { p_event_type: type, p_route: route, p_locale: locale, p_metadata: metadata }, '');
        return send(response, 202, { ok: true });
      }

      if (pathname === '/api/community/comments' && method === 'GET') {
        const enabled = Boolean(config.communityEnabled && await platformReady() && config.authEnabled);
        if (!enabled) return send(response, 503, { ok: false, code: 'COMMUNITY_PRELAUNCH', error: 'Community participation is not open yet.' }, { 'retry-after': '3600' });
        const targetType = String(searchParams.get('targetType') || '');
        const targetSlug = String(searchParams.get('targetSlug') || '');
        if (!COMMUNITY_TARGETS.has(targetType) || !SLUG_RE.test(targetSlug)) return send(response, 400, { ok: false, code: 'INVALID_INPUT', error: 'Invalid content target.' });
        const comments = await data.select('fkh_community_comments', {
          select: 'id,target_type,target_slug,parent_id,author_display_name,body,created_at',
          target_type: `eq.${targetType}`, target_slug: `eq.${targetSlug}`, status: 'eq.approved', order: 'created_at.desc', limit: '50'
        });
        const ids = comments.map(item => item.id);
        let reactions = [];
        if (ids.length) reactions = await data.select('fkh_community_reactions', { select: 'comment_id,reaction', comment_id: `in.(${ids.join(',')})` });
        const counts = new Map();
        for (const reaction of reactions) {
          const key = `${reaction.comment_id}:${reaction.reaction}`;
          counts.set(key, (counts.get(key) || 0) + 1);
        }
        return send(response, 200, { ok: true, enabled: true, comments: comments.map(item => ({ ...item, reactions: { like: counts.get(`${item.id}:like`) || 0, useful: counts.get(`${item.id}:useful`) || 0, insightful: counts.get(`${item.id}:insightful`) || 0 } })) });
      }

      if (pathname === '/api/community/comments' && method === 'POST') {
        if (!config.communityEnabled || !config.authEnabled || !(await platformReady())) return send(response, 503, { ok: false, code: 'COMMUNITY_PRELAUNCH', error: 'Community participation is not open yet.' }, { 'retry-after': '3600' });
        const guarded = writeGuard(request, pathname, 6); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ['owner','community_admin','moderator','member'])) return send(response, 403, fail(403,'ROLE_REQUIRED','Community member role required.').payload);
        const body = await readBody(request, 6000);
        const targetType = String(body.targetType || '');
        const targetSlug = String(body.targetSlug || '');
        const text = typeof body.body === 'string' ? body.body.trim() : '';
        if (!COMMUNITY_TARGETS.has(targetType) || !SLUG_RE.test(targetSlug) || text.length < 3 || text.length > 2000) return send(response, 400, fail(400,'INVALID_INPUT','Invalid comment content.').payload);
        const row = { target_type: targetType, target_slug: targetSlug, parent_id: UUID_RE.test(String(body.parentId || '')) ? body.parentId : null, author_display_name: result.context.user.displayName.slice(0,60), body: text };
        const inserted = await data.insert('fkh_community_comments', row, result.context.accessToken);
        return send(response, 201, { ok: true, id: inserted?.[0]?.id || null, status: 'pending', message: 'Your comment was received and is awaiting moderation.' });
      }

      const reactionMatch = pathname.match(/^\/api\/community\/comments\/([0-9a-f-]{36})\/reactions$/i);
      if (reactionMatch && ['POST','DELETE'].includes(method)) {
        if (!config.communityEnabled || !config.authEnabled || !(await platformReady())) return send(response, 503, { ok: false, code: 'COMMUNITY_PRELAUNCH', error: 'Community participation is not open yet.' }, { 'retry-after': '3600' });
        const guarded = writeGuard(request, pathname, 20); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        const commentId = reactionMatch[1];
        if (method === 'POST') {
          const body = await readBody(request, 2000);
          const reaction = String(body.reaction || '');
          if (!['like','useful','insightful'].includes(reaction)) return send(response, 400, fail(400,'INVALID_INPUT','Invalid reaction type.').payload);
          await data.upsert('fkh_community_reactions', { comment_id: commentId, reaction }, result.context.accessToken, { onConflict: 'comment_id,user_id,reaction', returning: 'minimal', resolution: 'ignore-duplicates' });
          return send(response, 201, { ok: true });
        }
        const reaction = String(searchParams.get('reaction') || '');
        if (!['like','useful','insightful'].includes(reaction)) return send(response, 400, fail(400,'INVALID_INPUT','Invalid reaction type.').payload);
        await data.remove('fkh_community_reactions', { comment_id: `eq.${commentId}`, reaction: `eq.${reaction}`, user_id: `eq.${result.context.user.id}` }, result.context.accessToken);
        return send(response, 200, { ok: true });
      }

      const reportMatch = pathname.match(/^\/api\/community\/comments\/([0-9a-f-]{36})\/reports$/i);
      if (reportMatch && method === 'POST') {
        if (!config.communityEnabled || !config.authEnabled || !(await platformReady())) return send(response, 503, { ok: false, code: 'COMMUNITY_PRELAUNCH', error: 'Community participation is not open yet.' }, { 'retry-after': '3600' });
        const guarded = writeGuard(request, pathname, 8); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        const body = await readBody(request, 3000);
        const reason = String(body.reason || '');
        const details = typeof body.details === 'string' ? body.details.trim().slice(0,1200) : '';
        if (!['spam','abuse','misinformation','copyright','privacy','other'].includes(reason)) return send(response, 400, fail(400,'INVALID_INPUT','Invalid report reason.').payload);
        await data.insert('fkh_community_reports', { comment_id: reportMatch[1], reason, details }, result.context.accessToken);
        return send(response, 201, { ok: true, status: 'open' });
      }

      if (pathname === '/api/community/profile/me' && ['GET','PATCH'].includes(method)) {
        if (!(await platformReady())) return send(response, 503, { ok: false, code: 'PLATFORM_NOT_READY' });
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (method === 'GET') {
          const rows = await data.select('fkh_user_profiles', { select: 'id,display_name,username,bio,profile_visibility,allow_mentions,account_status,created_at,updated_at', id: `eq.${result.context.user.id}`, limit: '1' }, result.context.accessToken);
          return send(response, 200, { ok: true, profile: rows[0] || null, roles: result.context.user.roles });
        }
        const guarded = writeGuard(request, pathname, 8); if (guarded) return send(response, guarded.status, guarded.payload);
        const body = await readBody(request, 3000);
        const patch = {};
        if (body.displayName !== undefined) {
          const displayName = String(body.displayName || '').trim();
          if (displayName.length < 2 || displayName.length > 60) return send(response, 400, fail(400,'INVALID_INPUT','Display name must contain 2 to 60 characters.').payload);
          patch.display_name = displayName;
        }
        if (body.username !== undefined) {
          const username = String(body.username || '').trim().toLowerCase();
          if (username && !/^[a-z0-9_]{3,30}$/.test(username)) return send(response, 400, fail(400,'INVALID_INPUT','Username must contain 3 to 30 lowercase letters, numbers or underscores.').payload);
          patch.username = username || null;
        }
        if (body.bio !== undefined) {
          const bio = String(body.bio || '').trim();
          if (bio.length > 280) return send(response, 400, fail(400,'INVALID_INPUT','Bio must not exceed 280 characters.').payload);
          patch.bio = bio;
        }
        if (body.profileVisibility !== undefined) {
          if (!['public','members','private'].includes(body.profileVisibility)) return send(response, 400, fail(400,'INVALID_INPUT','Invalid profile visibility.').payload);
          patch.profile_visibility = body.profileVisibility;
        }
        if (body.allowMentions !== undefined) patch.allow_mentions = body.allowMentions === true;
        if (!Object.keys(patch).length) return send(response, 400, fail(400,'INVALID_INPUT','No profile fields were provided.').payload);
        const rows = await data.update('fkh_user_profiles', { id: `eq.${result.context.user.id}` }, patch, result.context.accessToken);
        return send(response, 200, { ok: true, profile: rows[0] || { id: result.context.user.id, ...patch } });
      }

      if (pathname === '/api/community/moderation/queue' && method === 'GET') {
        if (!config.communityEnabled || !(await platformReady())) return send(response, 503, { ok: false, code: 'COMMUNITY_PRELAUNCH', error: 'Community participation is not open yet.' }, { 'retry-after': '3600' });
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.moderators)) return send(response, 403, fail(403,'ROLE_REQUIRED','Moderator role required.').payload);
        const [comments, reports] = await Promise.all([
          data.select('fkh_community_comments', { select: 'id,target_type,target_slug,author_display_name,body,created_at', status: 'eq.pending', order: 'created_at.asc', limit: '100' }, result.context.accessToken),
          data.select('fkh_community_reports', { select: 'id,comment_id,reason,details,status,created_at', status: 'eq.open', order: 'created_at.asc', limit: '100' }, result.context.accessToken)
        ]);
        return send(response, 200, { ok: true, comments, reports });
      }

      const moderationMatch = pathname.match(/^\/api\/community\/moderation\/([0-9a-f-]{36})$/i);
      if (moderationMatch && method === 'POST') {
        if (!config.communityEnabled || !(await platformReady())) return send(response, 503, { ok: false, code: 'COMMUNITY_PRELAUNCH', error: 'Community participation is not open yet.' }, { 'retry-after': '3600' });
        const guarded = writeGuard(request, pathname, 20); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.moderators)) return send(response, 403, fail(403,'ROLE_REQUIRED','Moderator role required.').payload);
        const body = await readBody(request, 3000);
        const action = String(body.action || '');
        const note = typeof body.note === 'string' ? body.note.slice(0,1000) : '';
        const value = await data.rpc('fkh_moderate_comment', { p_comment_id: moderationMatch[1], p_action: action, p_note: note }, result.context.accessToken);
        return send(response, 200, value || { ok: true });
      }

      const reportResolveMatch = pathname.match(/^\/api\/community\/reports\/([0-9a-f-]{36})\/resolve$/i);
      if (reportResolveMatch && method === 'POST') {
        if (!config.communityEnabled || !(await platformReady())) return send(response, 503, { ok: false, code: 'COMMUNITY_PRELAUNCH', error: 'Community participation is not open yet.' }, { 'retry-after': '3600' });
        const guarded = writeGuard(request, pathname, 12); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.moderators)) return send(response, 403, fail(403,'ROLE_REQUIRED','Moderator role required.').payload);
        const body = await readBody(request, 3000);
        if (!['dismiss_report','action_report'].includes(body.action)) return send(response, 400, fail(400,'INVALID_INPUT','Invalid report action.').payload);
        const resolved = await data.rpc('fkh_resolve_report', { p_report_id: reportResolveMatch[1], p_action: body.action, p_note: String(body.note || '').slice(0,1200) }, result.context.accessToken);
        return send(response, 200, resolved || { ok: true });
      }

      const publicProfileMatch = pathname.match(/^\/api\/community\/profiles\/([a-z0-9_]{3,30})$/i);
      if (publicProfileMatch && method === 'GET') {
        if (!(await platformReady())) return send(response, 503, { ok: false, code: 'PLATFORM_NOT_READY' });
        const profile = await data.rpc('fkh_public_profile_by_username', { p_username: publicProfileMatch[1].toLowerCase() }, '');
        return send(response, 200, { ok: true, profile: Array.isArray(profile) ? profile[0] || null : profile || null });
      }

      if (pathname === '/api/cms/items' && ['GET','POST'].includes(method)) {
        if (!(await config.cmsEnabled) || !(await cmsWorkflowReady())) return send(response, 503, { ok: false, code: 'FEATURE_DISABLED', error: 'CMS is disabled or the CMS workflow migration is missing.' });
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, method === 'GET' ? ROLES.readers : ROLES.editors)) return send(response, 403, fail(403,'ROLE_REQUIRED','Editorial role required.').payload);
        if (method === 'GET') {
          const status = String(searchParams.get('status') || '');
          const allowedStatuses = new Set(['draft','in_review','approved','published','needs_update','rejected','archived']);
          const query = { select: 'id,entity_type,slug,category,status,metadata,author_id,reviewed_by,published_at,created_at,updated_at', order: 'updated_at.desc', limit: String(Math.min(100, Math.max(1, Number(searchParams.get('limit')) || 50))) };
          if (allowedStatuses.has(status)) query.status = `eq.${status}`;
          const items = await data.select('fkh_content_items', query, result.context.accessToken);
          const ids = items.map(item => item.id);
          let translations = [];
          if (ids.length) translations = await data.select('fkh_content_translations', { select: 'content_id,locale,slug,title,summary,body,seo_title,seo_description', content_id: `in.(${ids.join(',')})`, order: 'locale.asc' }, result.context.accessToken);
          const byId = new Map();
          for (const row of translations) { if (!byId.has(row.content_id)) byId.set(row.content_id, {}); byId.get(row.content_id)[row.locale] = row; }
          return send(response, 200, { ok: true, items: items.map(item => ({ ...item, translations: byId.get(item.id) || {} })) });
        }
        const guarded = writeGuard(request, pathname, 12); if (guarded) return send(response, guarded.status, guarded.payload);
        const body = await readBody(request, 64000);
        const entityType = String(body.entityType || '');
        const slug = String(body.slug || '').trim().toLowerCase();
        const category = String(body.category || 'general').trim().slice(0,100);
        const translations = validateTranslations(body.translations);
        const sources = validateSources(body.sources);
        const hasRequiredLocales = translations?.some(entry => entry.locale === 'ar') && translations?.some(entry => entry.locale === 'en');
        const schemaEntityType = entityType === 'operating_system' ? 'os' : entityType;
        const validSchemaType = ['technology','article','category'].includes(schemaEntityType) || Boolean(dataSchemas.resolveSchema(schemaEntityType));
        if (!ENTITY_TYPES.has(entityType) || !validSchemaType || !SLUG_RE.test(slug) || category.length < 2 || !translations || !hasRequiredLocales || sources === null) return send(response, 400, fail(400,'INVALID_INPUT','A valid item, Arabic and English translations, and valid source data are required.').payload);
        const metadata = body.metadata && typeof body.metadata === 'object' && !Array.isArray(body.metadata) ? body.metadata : {};
        const created = await data.rpc('fkh_cms_create_content_item', {
          p_entity_type: entityType, p_slug: slug, p_category: category, p_metadata: metadata,
          p_translations: translations, p_sources: sources
        }, result.context.accessToken);
        if (!created?.id) throw Object.assign(new Error('Atomic content creation did not return its ID.'), { statusCode: 503, code: 'DATA_PROVIDER_UNAVAILABLE' });
        return send(response, 201, { ok: true, item: created, status: 'draft' });
      }

      const translationWriteMatch = pathname.match(/^\/api\/cms\/items\/([0-9a-f-]{36})\/translations$/i);
      if (translationWriteMatch && method === 'PUT') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok:false, code:'FEATURE_DISABLED' });
        const guarded = writeGuard(request, pathname, 10); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.translators)) return send(response, 403, fail(403,'ROLE_REQUIRED','Translator role required.').payload);
        const body = await readBody(request, 56000);
        const locale = String(body.locale || '');
        const entry = validateSingleTranslation(locale, body.translation, String(body.slug || 'content'));
        if (!entry) return send(response, 400, fail(400,'INVALID_INPUT','Invalid translation.').payload);
        const resultValue = await data.rpc('fkh_translate_content', {
          p_content_id:translationWriteMatch[1],p_locale:locale,p_slug:entry.slug,
          p_title:entry.title,p_summary:entry.summary,p_body:entry.body,p_seo_title:entry.seo_title,p_seo_description:entry.seo_description
        }, result.context.accessToken);
        return send(response, 200, resultValue || { ok:true });
      }

      const claimWriteMatch = pathname.match(/^\/api\/cms\/items\/([0-9a-f-]{36})\/claims$/i);
      if (claimWriteMatch && method === 'POST') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok:false, code:'FEATURE_DISABLED' });
        const guarded = writeGuard(request, pathname, 8); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.editors)) return send(response, 403, fail(403,'ROLE_REQUIRED','Editor role required.').payload);
        const body = await readBody(request, 12000);
        const fieldKey = String(body.fieldKey || '').trim(); const claimText = String(body.claimText || '').trim();
        const sourceIds = Array.isArray(body.sourceIds) ? [...new Set(body.sourceIds.map(String))] : [];
        if (fieldKey.length < 2 || fieldKey.length > 120 || claimText.length < 2 || claimText.length > 4000
          || sourceIds.length < 1 || sourceIds.length > 10 || sourceIds.some(id => !UUID_RE.test(id))) {
          return send(response, 400, fail(400,'INVALID_INPUT','A claim, field key and 1–10 source IDs are required.').payload);
        }
        const value = await data.rpc('fkh_add_content_claim', { p_content_id:claimWriteMatch[1],p_field_key:fieldKey,p_claim_text:claimText,p_source_ids:sourceIds }, result.context.accessToken);
        return send(response, 201, value || { ok:true });
      }

      const claimVerifyMatch = pathname.match(/^\/api\/cms\/claims\/([0-9a-f-]{36})\/verify$/i);
      if (claimVerifyMatch && method === 'POST') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok:false, code:'FEATURE_DISABLED' });
        const guarded = writeGuard(request, pathname, 8); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.reviewers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Reviewer role required.').payload);
        const body = await readBody(request, 2000);
        const value = await data.rpc('fkh_verify_content_claim', { p_claim_id:claimVerifyMatch[1],p_verified:body.verified !== false,p_note:String(body.note || '').slice(0,2000) }, result.context.accessToken);
        return send(response, 200, value || { ok:true });
      }

      const workflowActionMatch = pathname.match(/^\/api\/cms\/items\/([0-9a-f-]{36})\/(needs-update|archive|schedule)$/i);
      if (workflowActionMatch && method === 'POST') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok:false, code:'FEATURE_DISABLED' });
        const guarded = writeGuard(request, pathname, 8); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        const action = workflowActionMatch[2];
        const allowed = action === 'needs-update' ? ROLES.reviewers : ROLES.managers;
        if (!requireRoles(result.context, allowed)) return send(response, 403, fail(403,'ROLE_REQUIRED','Workflow role required.').payload);
        const body = await readBody(request, 3000);
        let rpc, args;
        if (action === 'needs-update') { rpc='fkh_mark_content_needs_update'; args={p_content_id:workflowActionMatch[1],p_note:String(body.note || '').slice(0,2000)}; }
        else if (action === 'archive') { rpc='fkh_archive_content'; args={p_content_id:workflowActionMatch[1],p_note:String(body.note || '').slice(0,2000)}; }
        else {
          const publishAt = Date.parse(String(body.publishAt || ''));
          if (!Number.isFinite(publishAt) || publishAt < Date.now() + 5 * 60 * 1000 || publishAt > Date.now() + 90 * 86400000) {
            return send(response, 400, fail(400,'INVALID_INPUT','Choose a publication time between five minutes and 90 days from now.').payload);
          }
          rpc='fkh_schedule_content'; args={p_content_id:workflowActionMatch[1],p_publish_at:new Date(publishAt).toISOString()};
        }
        const value = await data.rpc(rpc,args,result.context.accessToken);
        return send(response, 200, value || { ok:true });
      }

      const mediaCreateMatch = pathname.match(/^\/api\/cms\/items\/([0-9a-f-]{36})\/media$/i);
      if (mediaCreateMatch && method === 'POST') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok: false, code: 'FEATURE_DISABLED' });
        const guarded = writeGuard(request, pathname, 10); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.editors)) return send(response, 403, fail(403,'ROLE_REQUIRED','Editor role required.').payload);
        const body = await readBody(request, 5000);
        const mediaUrl = String(body.mediaUrl || '').trim();
        const sourceUrl = String(body.sourceUrl || '').trim();
        const licenseUrl = String(body.licenseUrl || '').trim();
        const role = String(body.mediaRole || 'illustration');
        const altText = body.altText && typeof body.altText === 'object' && !Array.isArray(body.altText) ? body.altText : {};
        const alt = { ar: String(altText.ar || '').trim().slice(0,180), en: String(altText.en || '').trim().slice(0,180) };
        const validMediaUrl = /^https:\/\/[^\s]+$/i.test(mediaUrl) || /^\/assets\/[A-Za-z0-9_./-]+$/.test(mediaUrl);
        const validOptionalHttps = (value) => !value || /^https:\/\/[^\s]+$/i.test(value);
        if (!validMediaUrl || !validOptionalHttps(sourceUrl) || !validOptionalHttps(licenseUrl) || !['cover','gallery','illustration','logo','diagram'].includes(role) || (!alt.ar && !alt.en)) return send(response, 400, fail(400,'INVALID_INPUT','Invalid media URL, source, role or alt text.').payload);
        const rows = await data.insert('fkh_content_media', {
          content_id: mediaCreateMatch[1], media_url: mediaUrl, source_url: sourceUrl || null,
          media_role: role, alt_text: alt, license_name: String(body.licenseName || '').trim().slice(0,180),
          license_url: licenseUrl || null, attribution: String(body.attribution || '').trim().slice(0,500)
        }, result.context.accessToken);
        return send(response, 201, { ok: true, media: rows?.[0] || null, verificationStatus: 'unverified' });
      }

      const revisionRestoreMatch = pathname.match(/^\/api\/cms\/revisions\/(\d+)\/restore$/i);
      if (revisionRestoreMatch && method === 'POST') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok: false, code: 'FEATURE_DISABLED' });
        const guarded = writeGuard(request, pathname, 6); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.editors)) return send(response, 403, fail(403,'ROLE_REQUIRED','Editor role required.').payload);
        const restored = await data.rpc('fkh_restore_content_revision', { p_revision_id: Number(revisionRestoreMatch[1]) }, result.context.accessToken);
        return send(response, 200, restored || { ok: true });
      }

      const cmsItemMatch = pathname.match(/^\/api\/cms\/items\/([0-9a-f-]{36})(?:\/(submit|review|publish))?$/i);
      if (cmsItemMatch && (['GET','PATCH','POST'].includes(method))) {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok: false, code: 'FEATURE_DISABLED', error: 'CMS is disabled or the CMS workflow migration is missing.' });
        const id = cmsItemMatch[1];
        const action = cmsItemMatch[2] || '';
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (action === 'submit' && method === 'POST') {
          const guarded = writeGuard(request, pathname, 10); if (guarded) return send(response, guarded.status, guarded.payload);
          if (!requireRoles(result.context, ROLES.editors)) return send(response, 403, fail(403,'ROLE_REQUIRED','Editor role required.').payload);
          return send(response, 200, await data.rpc('fkh_submit_content', { p_content_id: id }, result.context.accessToken));
        }
        if (action === 'review' && method === 'POST') {
          const guarded = writeGuard(request, pathname, 10); if (guarded) return send(response, guarded.status, guarded.payload);
          if (!requireRoles(result.context, ROLES.reviewers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Reviewer role required.').payload);
          const body = await readBody(request, 3000);
          if (!['approve','reject'].includes(body.decision)) return send(response, 400, fail(400,'INVALID_INPUT','Invalid review decision.').payload);
          return send(response, 200, await data.rpc('fkh_review_content', { p_content_id: id, p_decision: body.decision, p_note: String(body.note || '').slice(0,2000) }, result.context.accessToken));
        }
        if (action === 'publish' && method === 'POST') {
          const guarded = writeGuard(request, pathname, 10); if (guarded) return send(response, guarded.status, guarded.payload);
          if (!requireRoles(result.context, ROLES.publishers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Publisher role required.').payload);
          return send(response, 200, await data.rpc('fkh_publish_content', { p_content_id: id }, result.context.accessToken));
        }
        if (!action && method === 'GET') {
          if (!requireRoles(result.context, ROLES.readers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Editorial read role required.').payload);
          const items = await data.select('fkh_content_items', { select: '*', id: `eq.${id}`, limit: '1' }, result.context.accessToken);
          const item = items[0]; if (!item) return send(response, 404, fail(404,'NOT_FOUND','Content item not found.').payload);
          const [translations,sources,media,revisions,relations,claims] = await Promise.all([
            data.select('fkh_content_translations', { select: '*', content_id: `eq.${id}`, order: 'locale.asc' }, result.context.accessToken),
            data.select('fkh_content_sources', { select: '*', content_id: `eq.${id}`, order: 'created_at.desc' }, result.context.accessToken),
            data.select('fkh_content_media', { select: '*', content_id: `eq.${id}`, order: 'created_at.desc' }, result.context.accessToken),
            data.select('fkh_content_revisions', { select: 'id,revision_kind,changed_by,created_at', content_id: `eq.${id}`, order: 'created_at.desc', limit: '25' }, result.context.accessToken),
            data.select('fkh_entity_relationships', { select: '*', source_item_id: `eq.${id}`, order: 'created_at.desc' }, result.context.accessToken),
            data.select('fkh_content_claims', { select: '*', content_id: `eq.${id}`, order: 'created_at.asc' }, result.context.accessToken)
          ]);
          const claimIds = claims.map(claim => claim.id);
          const claimSources = claimIds.length ? await data.select('fkh_claim_sources', { select:'claim_id,source_id,evidence_note', claim_id:`in.(${claimIds.join(',')})` }, result.context.accessToken) : [];
          return send(response, 200, { ok: true, item, translations, sources, media, revisions, relationships: relations, claims, claimSources });
        }
        if (!action && method === 'PATCH') {
          const guarded = writeGuard(request, pathname, 10); if (guarded) return send(response, guarded.status, guarded.payload);
          if (!requireRoles(result.context, ROLES.editors)) return send(response, 403, fail(403,'ROLE_REQUIRED','Editor role required.').payload);
          const body = await readBody(request, 64000);
          const translations = validateTranslations(body.translations);
          const sources = validateSources(body.sources);
          const hasRequiredLocales = translations?.some(entry => entry.locale === 'ar') && translations?.some(entry => entry.locale === 'en');
          if (!translations || !hasRequiredLocales || sources === null) return send(response, 400, fail(400,'INVALID_INPUT','Valid Arabic and English translations and source data are required.').payload);
          const slug = body.slug === undefined ? null : String(body.slug || '').trim().toLowerCase();
          const category = body.category === undefined ? null : String(body.category || '').trim().slice(0,100);
          if ((slug !== null && !SLUG_RE.test(slug)) || (category !== null && category.length < 2)) return send(response, 400, fail(400,'INVALID_INPUT','Invalid slug or category.').payload);
          const metadata = body.metadata && typeof body.metadata === 'object' && !Array.isArray(body.metadata) ? body.metadata : null;
          const updated = await data.rpc('fkh_cms_update_content_item', {
            p_content_id: id, p_slug: slug, p_category: category, p_metadata: metadata,
            p_translations: translations, p_sources: sources
          }, result.context.accessToken);
          return send(response, 200, { ok: true, id: updated?.id || id, saved: true });
        }
      }

      if (pathname === '/api/cms/export' && method === 'GET') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok:false, code:'FEATURE_DISABLED' });
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.managers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Content manager role required.').payload);
        const fetchedItems = await data.select('fkh_content_items',{select:'id,entity_type,slug,category,metadata,status,created_at,updated_at',order:'created_at.asc',limit:'1001'},result.context.accessToken);
        const truncated = fetchedItems.length > 1000;
        const items = fetchedItems.slice(0,1000);
        const ids = items.map(item=>item.id);
        const [translations,sources,media] = ids.length ? await Promise.all([
          data.select('fkh_content_translations',{select:'content_id,locale,slug,title,summary,body,seo_title,seo_description',content_id:`in.(${ids.join(',')})`,order:'locale.asc'},result.context.accessToken),
          data.select('fkh_content_sources',{select:'content_id,title,publisher,url,claim_supported,accessed_at,license,source_type,publisher_url,source_published_at',content_id:`in.(${ids.join(',')})`,order:'created_at.asc'},result.context.accessToken),
          data.select('fkh_content_media',{select:'content_id,media_url,source_url,media_role,alt_text,license_name,license_url,attribution',content_id:`in.(${ids.join(',')})`,order:'created_at.asc'},result.context.accessToken)
        ]) : [[],[],[]];
        const byContent = new Map(items.map(item=>[item.id,{entityType:item.entity_type,slug:item.slug,category:item.category,metadata:item.metadata||{},translations:{},sources:[],media:[]}]));
        for(const row of translations){const target=byContent.get(row.content_id);if(target)target.translations[row.locale]={slug:row.slug,title:row.title,summary:row.summary,body:row.body,seoTitle:row.seo_title,seoDescription:row.seo_description};}
        for(const row of sources){const target=byContent.get(row.content_id);if(target)target.sources.push({title:row.title,publisher:row.publisher,url:row.url,claimSupported:row.claim_supported,accessedAt:row.accessed_at,license:row.license,sourceType:row.source_type,publisherUrl:row.publisher_url,sourcePublishedAt:row.source_published_at});}
        for(const row of media){const target=byContent.get(row.content_id);if(target)target.media.push({mediaUrl:row.media_url,sourceUrl:row.source_url,mediaRole:row.media_role,altText:row.alt_text,licenseName:row.license_name,licenseUrl:row.license_url,attribution:row.attribution});}
        const bundle={schemaVersion:'fkh-cms-bundle/1',exportedAt:new Date().toISOString(),count:items.length,limit:1000,truncated,items:[...byContent.values()]};
        return send(response,200,{ok:true,bundle});
      }

      if (pathname === '/api/cms/import' && method === 'POST') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok:false, code:'FEATURE_DISABLED' });
        const guarded = writeGuard(request, pathname, 2); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.managers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Content manager role required.').payload);
        const body = await readBody(request, 5 * 1024 * 1024);
        const normalized = validateCmsImportBundle(body);
        if (!normalized) return send(response, 400, fail(400,'INVALID_INPUT','Invalid CMS bundle. Expected schemaVersion fkh-cms-bundle/1 and 1–50 complete records.').payload);
        const imported = await data.rpc('fkh_import_content_bundle',{p_items:normalized},result.context.accessToken);
        return send(response,201,{ok:true,import:imported||{imported:normalized.length},note:'All imported records are created as drafts; evidence and media start unverified.'});
      }

      if (pathname === '/api/cms/review-queue' && method === 'GET') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok: false, code: 'FEATURE_DISABLED' });
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.reviewers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Reviewer role required.').payload);
        const tasks = await data.select('fkh_review_tasks', { select: '*', status: 'eq.open', order: 'created_at.asc', limit: '100' }, result.context.accessToken);
        const ids = tasks.map(task => task.content_id);
        const items = ids.length ? await data.select('fkh_content_items', { select: 'id,entity_type,slug,category,status,author_id,created_at', id: `in.(${ids.join(',')})` }, result.context.accessToken) : [];
        return send(response, 200, { ok: true, tasks, items });
      }

      if (pathname === '/api/cms/quality' && method === 'GET') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok: false, code: 'FEATURE_DISABLED' });
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.reviewers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Reviewer role required.').payload);
        const issues = await data.select('fkh_content_quality_issues', { select: '*', order: 'priority.asc,slug.asc', limit: '500' }, result.context.accessToken);
        return send(response, 200, { ok: true, issues });
      }

      if (pathname === '/api/cms/relationships' && ['GET','POST'].includes(method)) {
        if (!config.knowledgeGraphEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok: false, code: 'FEATURE_DISABLED' });
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (method === 'GET') {
          if (!requireRoles(result.context, ROLES.readers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Editorial read role required.').payload);
          const rows = await data.select('fkh_entity_relationships', { select: '*', order: 'created_at.desc', limit: '250' }, result.context.accessToken);
          return send(response, 200, { ok: true, relationships: rows });
        }
        const guarded = writeGuard(request, pathname, 10); if (guarded) return send(response, guarded.status, guarded.payload);
        if (!requireRoles(result.context, ROLES.editors)) return send(response, 403, fail(403,'ROLE_REQUIRED','Editor role required.').payload);
        const body = await readBody(request, 3000);
        if (!UUID_RE.test(String(body.sourceItemId || '')) || !UUID_RE.test(String(body.targetItemId || '')) || !['manufactures','owns_brand','contains_component','uses_technology','belongs_to_category','related_term','explained_by','produced_by','part_of','compatible_with'].includes(body.relationshipType)) return send(response, 400, fail(400,'INVALID_INPUT','Invalid relationship.').payload);
        const rows = await data.insert('fkh_entity_relationships', { source_item_id: body.sourceItemId, target_item_id: body.targetItemId, relationship_type: body.relationshipType, source_id: UUID_RE.test(String(body.sourceId || '')) ? body.sourceId : null }, result.context.accessToken);
        return send(response, 201, { ok: true, relationship: rows?.[0] || null });
      }

      const verifyMatch = pathname.match(/^\/api\/cms\/(sources|media|relationships)\/([0-9a-f-]{36})\/verify$/i);
      if (verifyMatch && method === 'POST') {
        if (!config.cmsEnabled || !(await cmsWorkflowReady())) return send(response, 503, { ok: false, code: 'FEATURE_DISABLED' });
        const guarded = writeGuard(request, pathname, 10); if (guarded) return send(response, guarded.status, guarded.payload);
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.reviewers)) return send(response, 403, fail(403,'ROLE_REQUIRED','Reviewer role required.').payload);
        const body = await readBody(request, 2000);
        const rpc = verifyMatch[1] === 'sources' ? 'fkh_verify_source' : verifyMatch[1] === 'media' ? 'fkh_verify_media' : 'fkh_verify_relationship';
        const value = await data.rpc(rpc, { [rpc === 'fkh_verify_source' ? 'p_source_id' : rpc === 'fkh_verify_media' ? 'p_media_id' : 'p_relationship_id']: verifyMatch[2], p_verified: body.verified !== false }, result.context.accessToken);
        return send(response, 200, value || { ok: true });
      }

      if (pathname === '/api/analytics/summary' && method === 'GET') {
        if (!config.analyticsEnabled || !(await platformReady())) return send(response, 503, { ok: false, code: 'FEATURE_DISABLED' });
        const result = await withUser(request, response); if (result.error) return send(response, result.error.status, result.error.payload);
        if (!requireRoles(result.context, ROLES.analytics)) return send(response, 403, fail(403,'ROLE_REQUIRED','Analytics administrator role required.').payload);
        const since = new Date(Date.now() - 30 * 86400000).toISOString();
        const rows = await data.select('fkh_analytics_events', { select: 'event_type,route,locale,created_at', created_at: `gte.${since}`, order: 'created_at.desc', limit: '10000' }, result.context.accessToken);
        const byType = {}; const byRoute = {}; const byLocale = { ar: 0, en: 0 };
        for (const row of rows) { byType[row.event_type] = (byType[row.event_type] || 0) + 1; byRoute[row.route] = (byRoute[row.route] || 0) + 1; byLocale[row.locale] = (byLocale[row.locale] || 0) + 1; }
        return send(response, 200, { ok: true, periodDays: 30, totalEvents: rows.length, byType, byLocale, topRoutes: Object.entries(byRoute).sort((a,b) => b[1]-a[1]).slice(0,15).map(([route,count]) => ({route,count})) });
      }

      if (pathname.startsWith('/api/community/')) {
        const ready = await platformReady();
        if (!config.communityEnabled || !config.authEnabled || !ready) return send(response, 503, { ok: false, code: 'COMMUNITY_PRELAUNCH', error: 'Community participation is not open yet.' }, { 'retry-after': '3600' });
      }
      return send(response, 404, { ok: false, code: 'NOT_FOUND', error: 'Not found.' });
    } catch (error) {
      const safe = safeError(error);
      return send(response, safe.status, safe.payload);
    }
  }

  return Object.freeze({ handle });
}
