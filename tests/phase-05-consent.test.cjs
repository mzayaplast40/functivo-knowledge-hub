const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'analytics.js'), 'utf8');
const consentKey = 'functivo-knowledge-hub:privacy-consent-v1';

function createHarness({ enabled = true, existingConsent = null } = {}) {
  const calls = [];
  const listeners = {};
  const storage = new Map();
  if (existingConsent) storage.set(consentKey, JSON.stringify(existingConsent));
  let panel = null;
  const errorNode = { hidden: true };
  const doc = {
    visibilityState: 'visible',
    documentElement: { lang: 'ar' },
    body: { append(node) { panel = node; } },
    addEventListener(type, callback) { (listeners[type] ||= []).push(callback); },
    querySelector(selector) {
      if (selector === '#privacyConsentPanel') return panel;
      if (selector === '#privacyConsentError') return errorNode;
      return null;
    },
    createElement() {
      return {
        id: '', className: '', dir: '', innerHTML: '',
        setAttribute() {},
        querySelector() { return { focus() {} }; },
        remove() { if (panel === this) panel = null; }
      };
    }
  };
  const localStorage = {
    getItem(key) { return storage.has(key) ? storage.get(key) : null; },
    setItem(key, value) { storage.set(key, String(value)); }
  };
  const fetch = (url, options = {}) => {
    calls.push({ url, options });
    if (url === '/api/analytics/status') return Promise.resolve({ ok: true, json: () => Promise.resolve({ enabled }) });
    return Promise.resolve({ ok: true, json: () => Promise.resolve({ ok: true }) });
  };
  const context = {
    window: {}, document: doc, location: { pathname: '/index.html' }, localStorage,
    fetch, URL, URLSearchParams, Date, JSON, Promise, console
  };
  vm.runInNewContext(source, context, { filename: 'src/analytics.js' });
  const settle = () => new Promise(resolve => setImmediate(resolve));
  function click(action) {
    const handler = (listeners.click || [])[0];
    assert.ok(handler, 'delegated click handler should be registered');
    handler({
      preventDefault() {},
      target: {
        closest(selector) {
          if (selector === '[data-open-privacy-settings]') return null;
          if (selector === '[data-consent-action]' && action) return { dataset: { consentAction: action } };
          return null;
        }
      }
    });
  }
  return { calls, listeners, storage, get panel() { return panel; }, settle, click, context };
}

test('optional analytics asks first and sends no event before explicit acceptance', async () => {
  const h = createHarness({ enabled: true });
  await h.settle();
  assert.ok(h.panel, 'consent panel should be shown when analytics is enabled and no choice exists');
  assert.equal(h.calls.filter(call => call.url === '/api/analytics/event').length, 0);
  h.click('allow');
  assert.equal(JSON.parse(h.storage.get(consentKey)).analytics, true);
  assert.equal(JSON.parse(h.storage.get(consentKey)).advertising, false);
  assert.equal(h.calls.filter(call => call.url === '/api/analytics/event').length, 1);
  const pageView = JSON.parse(h.calls.find(call => call.url === '/api/analytics/event').options.body);
  assert.equal(pageView.eventType, 'page_view');
  assert.equal(pageView.route, '/index.html', 'analytics must preserve the page extension in route identifiers');
});

test('declining optional analytics persists essential-only and sends no events', async () => {
  const h = createHarness({ enabled: true });
  await h.settle();
  h.click('essential');
  assert.equal(JSON.parse(h.storage.get(consentKey)).analytics, false);
  assert.equal(h.calls.filter(call => call.url === '/api/analytics/event').length, 0);
  assert.equal(h.panel, null);
});

test('previous explicit acceptance is reused, while server-disabled analytics never starts', async () => {
  const accepted = createHarness({ enabled: true, existingConsent: { version: 1, analytics: true, advertising: false } });
  await accepted.settle();
  assert.equal(accepted.panel, null);
  assert.equal(accepted.calls.filter(call => call.url === '/api/analytics/event').length, 1);

  const disabled = createHarness({ enabled: false });
  await disabled.settle();
  assert.equal(disabled.panel, null);
  assert.equal(disabled.calls.filter(call => call.url === '/api/analytics/event').length, 0);
});
