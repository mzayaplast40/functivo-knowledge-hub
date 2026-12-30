'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const { normalizeOrigin } = require('./site-origin.cjs');

const ROOT = path.resolve(__dirname, '..');
const LOCALE_EVIDENCE = path.join(ROOT, 'docs', 'phase11', 'APPROVED-LOCALE-SOURCE.json');

function readBrowserObject(relativePath, globalName) {
  const context = { window: {} };
  const filename = path.join(ROOT, relativePath);
  const source = fs.readFileSync(filename, 'utf8');
  vm.runInNewContext(source, context, { filename: relativePath, timeout: 5000 });
  const value = context.window[globalName];
  if (!value || typeof value !== 'object') {
    throw new Error(`Unable to load ${globalName} from ${relativePath}`);
  }
  return value;
}

function fileContains(relativePath, pattern) {
  const filename = path.join(ROOT, relativePath);
  return fs.existsSync(filename) && pattern.test(fs.readFileSync(filename, 'utf8'));
}

function collectReadiness(options = {}) {
  const siteConfig = readBrowserObject('src/site-config.js', 'FUNCTIVO_SITE_CONFIG');
  const translations = readBrowserObject('src/i18n.js', 'FUNCTIVO_I18N');
  const suppliedOrigin = options.origin || process.env.FUNCTIVO_SITE_ORIGIN || siteConfig.origin || '';
  const origin = normalizeOrigin(suppliedOrigin);
  const configuredLocales = Array.isArray(siteConfig.supportedLocales)
    ? [...new Set(siteConfig.supportedLocales.map(String))]
    : [];
  const translationLocales = Object.keys(translations);
  const localeKeys = configuredLocales.map((locale) => Object.keys(translations[locale] || {}));
  const localeKeySet = localeKeys.length ? new Set(localeKeys[0]) : new Set();
  const localeParity = configuredLocales.length > 0
    && configuredLocales.every((locale, index) => {
      const dictionary = translations[locale];
      return dictionary
        && typeof dictionary === 'object'
        && Object.keys(dictionary).length === localeKeySet.size
        && Object.keys(dictionary).every((key) => localeKeySet.has(key)
          && typeof dictionary[key] === 'string'
          && dictionary[key].trim().length > 0);
    });

  let localeEvidence = null;
  if (fs.existsSync(LOCALE_EVIDENCE)) {
    try {
      localeEvidence = JSON.parse(fs.readFileSync(LOCALE_EVIDENCE, 'utf8'));
    } catch {
      localeEvidence = { invalid: true };
    }
  }
  let localeSourceFileVerified = false;
  if (localeEvidence && !localeEvidence.invalid && typeof localeEvidence.sourceFile === 'string') {
    const sourcePath = path.resolve(ROOT, localeEvidence.sourceFile);
    const relativeSourcePath = path.relative(ROOT, sourcePath);
    const sourcePathIsInternal = relativeSourcePath
      && !relativeSourcePath.startsWith(`..${path.sep}`)
      && relativeSourcePath !== '..'
      && !path.isAbsolute(relativeSourcePath);
    if (sourcePathIsInternal && fs.existsSync(sourcePath) && fs.statSync(sourcePath).isFile()) {
      const actualHash = crypto.createHash('sha256').update(fs.readFileSync(sourcePath)).digest('hex');
      localeSourceFileVerified = actualHash === String(localeEvidence.sourceSha256 || '').toLowerCase();
    }
  }
  const localeCodesValid = Boolean(
    Array.isArray(localeEvidence?.locales)
    && localeEvidence.locales.length === 12
    && new Set(localeEvidence.locales).size === 12
    && localeEvidence.locales.every((item) => typeof item === 'string' && /^[a-z]{2,3}(-[A-Z]{2})?$/.test(item))
  );
  const localeSourceVerified = Boolean(
    localeEvidence
    && !localeEvidence.invalid
    && typeof localeEvidence.sourceFile === 'string'
    && localeEvidence.sourceFile.trim()
    && /^[a-f0-9]{64}$/i.test(String(localeEvidence.sourceSha256 || ''))
    && localeSourceFileVerified
    && localeCodesValid
    && !Number.isNaN(Date.parse(localeEvidence.verifiedAt || ''))
  );
  const twelveLocalesImplemented = localeSourceVerified
    && configuredLocales.length >= 12
    && localeEvidence.locales.every((locale) => configuredLocales.includes(locale)
      && translations[locale]
      && Object.keys(translations[locale]).length > 0);

  const policiesSource = fs.readFileSync(path.join(ROOT, 'src', 'policies.js'), 'utf8');
  const hasConfiguredEmail = /mailto:[^"'\s<>]+@[^"'\s<>]+/i.test(policiesSource);
  const hasOwnerIdentity = /data-controller-name|data-legal-entity/i.test(policiesSource);
  const hasCmpApi = fileContains('index.html', /__tcfapi|consent-management-platform/i)
    || fileContains('src/analytics.js', /__tcfapi|consent-management-platform/i);
  const hasPublisherId = fileContains('index.html', /ca-pub-[0-9]{10,}/i)
    || fileContains('.env', /^ADSENSE_PUBLISHER_ID=pub-[0-9]+/m);
  const hasAdsTxt = fs.existsSync(path.join(ROOT, 'ads.txt'));
  const hasStagingEvidence = fs.existsSync(path.join(ROOT, 'docs', 'phase11', 'STAGING-VERIFICATION.json'));

  const checks = [
    {
      id: 'site-origin',
      label: 'HTTPS origin syntax and ownership review',
      status: origin.valid ? 'review' : 'blocked',
      detail: origin.valid
        ? `${origin.value} has an acceptable public HTTPS origin format. Domain ownership, DNS, TLS certificate and deployed response still require external verification.`
        : origin.reason
    },
    {
      id: 'locale-dictionaries',
      label: 'Configured interface locales',
      status: configuredLocales.length && localeParity ? 'ready' : 'blocked',
      detail: `${configuredLocales.join(', ') || 'none'} configured; ${translationLocales.join(', ') || 'no dictionaries'} found; dictionary keys must be complete and non-empty.`
    },
    {
      id: 'original-locale-source',
      label: 'Original Functivo 12-locale source evidence',
      status: localeSourceVerified ? 'ready' : 'blocked',
      detail: localeSourceVerified
        ? 'The original source file exists in the project, its SHA-256 matches, and the locale evidence contains 12 unique locale codes.'
        : 'The original Functivo source and its approved 12-locale list are not included. Do not infer locale names from unrelated data.'
    },
    {
      id: 'twelve-locale-implementation',
      label: 'Implementation of all 12 approved locales',
      status: twelveLocalesImplemented ? 'ready' : 'blocked',
      detail: twelveLocalesImplemented
        ? `All ${configuredLocales.length} configured interface dictionaries include the 12 source-approved locales.`
        : configuredLocales.length >= 12
          ? `${configuredLocales.length} locales are configured; original Functivo source locale evidence is still required before claiming source-approved multilingual coverage.`
          : `Only ${configuredLocales.length} locale(s) are configured. Implement and review all 12 approved interface dictionaries before claiming full multilingual support.`
    },
    {
      id: 'legal-owner-contact',
      label: 'Data controller identity and contact',
      status: hasOwnerIdentity && hasConfiguredEmail ? 'review' : 'blocked',
      detail: 'A legal owner/controller identity and a working privacy contact must be supplied and reviewed before public launch.'
    },
    {
      id: 'advertising-cmp',
      label: 'Advertising consent platform',
      status: hasCmpApi ? 'review' : 'blocked',
      detail: 'The current analytics preference is not an advertising CMP. A suitable certified CMP must be selected, integrated and tested for the target regions.'
    },
    {
      id: 'publisher-authorization',
      label: 'Ad publisher authorization',
      status: hasPublisherId && hasAdsTxt ? 'review' : 'blocked',
      detail: 'No verified Publisher ID and production ads.txt authorization line are configured. Keep ads disabled.'
    },
    {
      id: 'staging-verification',
      label: 'Staging and external verification',
      status: hasStagingEvidence ? 'review' : 'blocked',
      detail: 'Browser, Lighthouse/Core Web Vitals, Search Console and Staging evidence have not been supplied in the project.'
    }
  ];

  const blockers = checks.filter((item) => item.status === 'blocked');
  const reviewItems = checks.filter((item) => item.status === 'review');
  return {
    generatedAt: new Date().toISOString(),
    launchReady: blockers.length === 0 && reviewItems.length === 0,
    productionDeploymentPermitted: blockers.length === 0 && reviewItems.length === 0,
    configuredLocales,
    origin: origin.valid ? origin.value : null,
    analyticsDefaultOff: /ANALYTICS_ENABLED=false/i.test(fs.readFileSync(path.join(ROOT, '.env.example'), 'utf8')),
    advertisingCodePresent: fileContains('index.html', /adsbygoogle|pagead2\.googlesyndication\.com/i),
    checks,
    blockers: blockers.map((item) => item.id),
    reviewRequired: reviewItems.map((item) => item.id)
  };
}

if (require.main === module) {
  const originArg = process.argv.find((item) => item.startsWith('--origin='));
  const report = collectReadiness({ origin: originArg ? originArg.slice('--origin='.length) : '' });
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  process.exitCode = report.launchReady ? 0 : 2;
}

module.exports = { collectReadiness, normalizeOrigin };
