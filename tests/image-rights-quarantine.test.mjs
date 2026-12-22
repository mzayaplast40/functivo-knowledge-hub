import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { createApplication, loadConfig } from '../server/server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PRIVATE_PREFIX = 'server/private/image-rights-quarantine/';

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relativePath), 'utf8'));
}

function collectObjectsWithRightsStatus(value, results = []) {
  if (Array.isArray(value)) {
    for (const item of value) collectObjectsWithRightsStatus(item, results);
    return results;
  }
  if (!value || typeof value !== 'object') return results;
  if (typeof value.rightsStatus === 'string') results.push(value);
  for (const item of Object.values(value)) collectObjectsWithRightsStatus(item, results);
  return results;
}

function temporaryDirectory() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'functivo-image-rights-'));
}

async function withServer(callback) {
  const temp = temporaryDirectory();
  const config = loadConfig({ HOST: '127.0.0.1', PORT: '0', NODE_ENV: 'test' }, ROOT);
  const { server } = createApplication({
    projectRoot: ROOT,
    config,
    usageFile: path.join(temp, 'assistant-usage.json'),
    settingsFile: path.join(temp, 'assistant-settings.json'),
    analyticsFile: path.join(temp, 'analytics-aggregate.json')
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;
  try {
    await callback({ baseUrl, server });
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(temp, { recursive: true, force: true });
  }
}

test('quarantine preserves every unverified owner-provided image and logo byte-for-byte', () => {
  const manifest = readJson('server/private/image-rights-quarantine/QUARANTINE-MANIFEST-SHA256.json');
  assert.equal(manifest.status, 'private-only-not-publicly-served');
  assert.equal(manifest.originalsPreserved, true);
  assert.equal(manifest.filesCount, manifest.items.length);
  assert.ok(manifest.items.length > 0);

  let totalBytes = 0;
  for (const item of manifest.items) {
    assert.equal(item.publicExposure, 'blocked');
    assert.equal(item.originalBytesPreserved, true);
    assert.equal(item.rightsStatus, 'owner-supplied-rights-unverified');
    assert.ok(item.originalPublicPath.startsWith('assets/knowledge-'));
    assert.ok(item.quarantinedPath.startsWith(PRIVATE_PREFIX));

    const publicFile = path.resolve(ROOT, item.originalPublicPath);
    const privateFile = path.resolve(ROOT, item.quarantinedPath);
    assert.ok(privateFile.startsWith(`${path.resolve(ROOT)}${path.sep}`));
    assert.equal(fs.existsSync(publicFile), false, `${item.originalPublicPath} must not remain publicly addressable`);
    assert.equal(fs.existsSync(privateFile), true, `${item.quarantinedPath} must be preserved privately`);

    const bytes = fs.readFileSync(privateFile);
    totalBytes += bytes.length;
    assert.equal(bytes.length, item.bytes, `${item.quarantinedPath} byte count`);
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), item.sha256, `${item.quarantinedPath} SHA-256`);
  }
  assert.equal(totalBytes, manifest.totalBytes);
});

test('unverified images and logos are explicitly withheld in private record data', () => {
  const data = readJson('server/private/records-data.json');
  const restricted = collectObjectsWithRightsStatus(data).filter((item) =>
    item.rightsStatus.includes('owner-supplied-rights-unverified')
  );
  assert.ok(restricted.length > 0);
  for (const item of restricted) {
    assert.equal(item.publicDisplayAllowed, false);
    assert.equal(item.reusePermissionType, 'not-cleared');
    assert.equal(item.rightsReviewDecision, 'withheld-until-permission-evidence');
    for (const key of ['assetPath', 'cardAssetPath', 'originalUrl', 'displayUrl', 'cardUrl']) {
      if (typeof item[key] === 'string') {
        assert.ok(item[key].startsWith(PRIVATE_PREFIX), `${key} must point to private quarantine`);
      }
    }
  }

  const studentRecord = data.records.find((record) => record.id === 'device-macbook-pro-14-m4');
  const studentPhoto = studentRecord?.imageGallery?.find((item) => item.id === 'laptop-use-context-2024');
  assert.ok(studentPhoto);
  assert.equal(studentPhoto.reusePermissionType, 'cc0');
  assert.equal(studentPhoto.publicDisplayAllowed, false);
  assert.match(studentPhoto.rightsStatus, /participant-release-not-verified/);
  assert.match(studentPhoto.rightsReviewDecision, /participant-release-or-privacy-review/);
});

test('public image rendering and responsive generation require documented reuse permission', () => {
  const pages = fs.readFileSync(path.join(ROOT, 'src/pages.js'), 'utf8');
  assert.match(pages, /function recordPublicImage\(x\)[\s\S]*?image\.publicDisplayAllowed===true/);
  assert.match(pages, /function recordBrandIdentity\(x\)[\s\S]*?logo\.publicDisplayAllowed===true/);
  assert.match(pages, /function recordImageGallery\(x\)[\s\S]*?item\.publicDisplayAllowed===true/);

  const variantJs = fs.readFileSync(path.join(ROOT, 'src/image-variants.js'), 'utf8');
  assert.match(variantJs, /window\.FUNCTIVO_IMAGE_VARIANTS = Object\.freeze\(\{/);
  assert.doesNotMatch(variantJs, /user-provided|server\/private|hp-laserjet-pro-mfp-4100-series-official/i);

  const publicManifest = readJson('assets/knowledge-image-responsive-manifest.json');
  assert.equal(Object.keys(publicManifest).length, 16, 'sixteen approved display/card JPEG sources have responsive variants');
  const variantCount = Object.values(publicManifest).reduce((total, entry) => total + entry.variants.length, 0);
  assert.equal(variantCount, 72, 'all generated WebP variants are listed in the responsive manifest');
  for (const [source, entry] of Object.entries(publicManifest)) {
    assert.ok(source.startsWith('assets/'), `source is public: ${source}`);
    assert.ok(!/private|quarantine|user-provided/i.test(source), `source does not come from quarantine: ${source}`);
    for (const variant of entry.variants) {
      assert.ok(variant.path.startsWith('assets/'), `variant is public: ${variant.path}`);
      assert.ok(!/private|quarantine|user-provided/i.test(variant.path), `variant does not come from quarantine: ${variant.path}`);
      assert.ok(fs.existsSync(path.join(ROOT, variant.path)), `variant file exists: ${variant.path}`);
    }
  }

  const generator = fs.readFileSync(path.join(ROOT, 'scripts/build-responsive-images.py'), 'utf8');
  assert.match(generator, /def is_publicly_cleared/);
  assert.match(generator, /item\.get\("publicDisplayAllowed"\) is True/);
  assert.match(generator, /item\.get\("licenseEvidenceUrl"\)/);
  assert.match(generator, /"user-provided" in Path\(relative\)\.parts/);
});

test('legacy user-provided URLs and quarantine storage are blocked by the HTTP server', async () => {
  await withServer(async ({ baseUrl, server }) => {
    const deniedPrefixes = [
      '/assets/knowledge-images/user-provided/section-01-javascript-original.jpg',
      '/assets/knowledge-image-thumbs/user-provided/section-01-javascript-card.webp',
      '/assets/knowledge-logos/user-provided/section-02/apple-mark-white.png',
      '/server/private/image-rights-quarantine/QUARANTINE-MANIFEST-SHA256.json'
    ];

    for (const urlPath of deniedPrefixes) {
      const getResponse = await fetch(`${baseUrl}${urlPath}`);
      assert.equal(getResponse.status, 404, `${urlPath} GET must be hidden`);
      const headResponse = await fetch(`${baseUrl}${urlPath}`, { method: 'HEAD' });
      assert.equal(headResponse.status, 404, `${urlPath} HEAD must be hidden`);
    }

    assert.ok(server.listening);
  });
});
