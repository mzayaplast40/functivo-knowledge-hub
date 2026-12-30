const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const htmlFiles = fs.readdirSync(root).filter((file) => file.endsWith('.html')).sort();

const publicPages = [
  'index.html',
  'catalog.html',
  'category.html',
  'topic.html',
  'record.html',
  'devices.html',
  'software.html',
  'software-release-notes.html',
  'drivers.html',
  'operating-systems.html',
  'os-updates.html',
  'policies.html',
  'technical-update-center.html'
];

const privatePages = [
  'account.html',
  'admin.html',
  'assistant-admin.html',
  'assistant.html',
  'card-showcase.html',
  'cms.html',
  'community-preview.html',
  'knowledge-explorer.html',
  'my-updates.html',
  'profile.html',
  'saved.html',
  'search.html'
];

function tagsFor(html, tagName) {
  return [...html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, 'gi'))].map((match) => match[0]);
}

function attribute(tag, name) {
  const match = tag.match(new RegExp(`(?:^|\\s)${name}=["']([^"']*)["']`, 'i'));
  return match ? match[1] : '';
}

function metaValue(html, key, attributeName = 'name') {
  return tagsFor(html, 'meta').map((tag) => {
    if (attribute(tag, attributeName).toLowerCase() === key.toLowerCase()) return attribute(tag, 'content');
    return '';
  }).find(Boolean) || '';
}

test('every HTML page has a unique title and a non-empty concise description', () => {
  const titles = new Map();

  for (const file of htmlFiles) {
    const html = read(file);
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    assert.ok(titleMatch, `${file} must include a title`);
    const title = titleMatch[1].replace(/\s+/g, ' ').trim();
    assert.ok(title.length >= 8, `${file} title is unexpectedly short`);
    assert.ok(!titles.has(title), `${file} duplicates title from ${titles.get(title)}`);
    titles.set(title, file);

    const description = metaValue(html, 'description');
    assert.ok(description.trim().length >= 40, `${file} must include a meaningful meta description`);
    assert.ok(description.length <= 160, `${file} meta description should remain concise`);
  }
});

test('public and conditionally indexable pages include static Open Graph and Twitter fallbacks', () => {
  for (const file of publicPages) {
    const html = read(file);
    const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s+/g, ' ').trim();
    const description = metaValue(html, 'description');

    assert.equal(metaValue(html, 'og:type', 'property'), 'website', `${file} og:type`);
    assert.equal(metaValue(html, 'og:title', 'property'), title, `${file} og:title must match its static title`);
    assert.equal(metaValue(html, 'og:description', 'property'), description, `${file} og:description must match its static description`);
    const expectedCard = ['index.html', 'catalog.html', 'category.html', 'topic.html', 'record.html'].includes(file)
      ? 'summary_large_image'
      : 'summary';
    assert.equal(metaValue(html, 'twitter:card'), expectedCard, `${file} twitter:card`);
    assert.equal(metaValue(html, 'twitter:title'), title, `${file} twitter:title must match its static title`);
    assert.equal(metaValue(html, 'twitter:description'), description, `${file} twitter:description must match its static description`);
  }
});

test('all JSON-LD blocks in HTML are valid JSON with Schema.org context and a type', () => {
  for (const file of htmlFiles) {
    const html = read(file);
    const blocks = [...html.matchAll(/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi)];

    for (const [index, block] of blocks.entries()) {
      let schema;
      try {
        schema = JSON.parse(block[1].trim());
      } catch (error) {
        assert.fail(`${file} JSON-LD block ${index + 1} is invalid: ${error.message}`);
      }
      assert.equal(schema['@context'], 'https://schema.org', `${file} JSON-LD context`);
      assert.ok(typeof schema['@type'] === 'string' && schema['@type'].trim(), `${file} JSON-LD type`);
    }
  }
});

test('private and personalized pages remain explicitly excluded from indexing', () => {
  for (const file of privatePages) {
    const html = read(file);
    const robots = metaValue(html, 'robots');
    assert.match(robots, /noindex/i, `${file} must retain noindex`);
  }
});
