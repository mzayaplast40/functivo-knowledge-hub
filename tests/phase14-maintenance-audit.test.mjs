import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { buildMaintenanceAudit } from '../scripts/phase14-maintenance-audit.mjs';

function makeFixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'fkh-phase14-audit-'));
  fs.mkdirSync(path.join(root, 'server/private'), { recursive: true });
  fs.mkdirSync(path.join(root, 'assets'), { recursive: true });
  fs.mkdirSync(path.join(root, 'assets/images'), { recursive: true });
  fs.writeFileSync(path.join(root, 'assets/images/example.webp'), 'image');
  const records = [
    {
      id: 'alpha',
      type: 'definition',
      title: 'ألفا', titleEn: 'Alpha',
      summary: 'ملخص', summaryEn: 'Summary',
      description: 'وصف', descriptionEn: 'Description',
      lastVerified: '2026-12-20',
      sources: [{ id: 'alpha-source', title: 'Alpha source', url: 'https://example.org/alpha', verifiedAt: '2026-12-20' }],
      sections: [{ title: 'قسم', titleEn: 'Section', body: 'نص', bodyEn: 'Text', sourceIds: ['alpha-source'] }],
      relatedIds: ['beta'],
      image: {
        assetPath: 'assets/images/example.webp',
        cardAssetPath: 'assets/images/example.webp',
        publicDisplayAllowed: true,
        reusePermissionType: 'cc0',
        licenseEvidenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/'
      }
    },
    {
      id: 'beta',
      type: 'definition',
      title: 'بيتا', titleEn: 'Beta',
      summary: 'ملخص', summaryEn: 'Summary',
      description: 'وصف', descriptionEn: 'Description',
      lastVerified: '2026-12-19',
      sources: [{ id: 'beta-source', title: 'Beta source', url: 'https://example.org/beta', verifiedAt: '2026-12-19' }],
      sections: [{ title: 'قسم', titleEn: 'Section', body: 'نص', bodyEn: 'Text', sourceIds: ['beta-source'] }],
      relatedIds: []
    }
  ];
  fs.writeFileSync(path.join(root, 'server/private/records-data.json'), JSON.stringify({ schemaVersion: 1, records }, null, 2));
  fs.writeFileSync(path.join(root, 'assets/knowledge-image-sync-status.json'), JSON.stringify({ failed: [], items: [] }));
  return root;
}

test('Phase 14 audit accepts valid bilingual content, source links and internal relationships', () => {
  const root = makeFixture();
  try {
    const report = buildMaintenanceAudit({ root, asOfDate: '2026-12-21' });
    assert.equal(report.readOnly, true);
    assert.equal(report.summary.records, 2);
    assert.equal(report.summary.sources, 2);
    assert.deepEqual(report.summary.sectionSourceReferences, { total: 2, valid: 2 });
    assert.deepEqual(report.summary.relatedRecordReferences, { total: 1, valid: 1 });
    assert.equal(report.summary.bilingual.recordsWithIncompleteCoreFields, 0);
    assert.equal(report.summary.images.missingLocalAssetReferences, 0);
    assert.equal(report.findings.invalidSourceUrls.length, 0);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('Phase 14 audit reports missing image assets and image rights without modifying the project', () => {
  const root = makeFixture();
  try {
    const recordsPath = path.join(root, 'server/private/records-data.json');
    const payload = JSON.parse(fs.readFileSync(recordsPath, 'utf8'));
    payload.records[0].image.assetPath = 'assets/images/missing.webp';
    payload.records[0].image.publicDisplayAllowed = false;
    payload.records[0].image.reusePermissionType = 'not-cleared';
    fs.writeFileSync(recordsPath, JSON.stringify(payload, null, 2));
    const report = buildMaintenanceAudit({ root, asOfDate: '2026-12-21' });
    assert.equal(report.findings.missingLocalImageAssets.length, 1);
    assert.equal(report.findings.imageRightsNotCleared.length, 1);
    assert.equal(fs.existsSync(path.join(root, 'assets/images/missing.webp')), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('Phase 14 audit detects invalid source references, bad dates and broken record links', () => {
  const root = makeFixture();
  try {
    const recordsPath = path.join(root, 'server/private/records-data.json');
    const payload = JSON.parse(fs.readFileSync(recordsPath, 'utf8'));
    payload.records[0].sources[0].url = 'http://example.org/insecure';
    payload.records[0].sources[0].verifiedAt = '2026-02-31';
    payload.records[0].sections[0].sourceIds.push('unknown-source');
    payload.records[0].relatedIds.push('missing-record');
    fs.writeFileSync(recordsPath, JSON.stringify(payload, null, 2));
    const report = buildMaintenanceAudit({ root, asOfDate: '2026-12-21' });
    assert.equal(report.findings.invalidSourceUrls.length, 1);
    assert.equal(report.findings.invalidSourceVerificationDates.length, 1);
    assert.equal(report.findings.brokenSectionSourceReferences.length, 1);
    assert.equal(report.findings.brokenRelatedRecordReferences.length, 1);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('Phase 14 audit rejects local image paths that escape the project root', () => {
  const root = makeFixture();
  try {
    const recordsPath = path.join(root, 'server/private/records-data.json');
    const payload = JSON.parse(fs.readFileSync(recordsPath, 'utf8'));
    payload.records[0].image.assetPath = '../../outside.webp';
    fs.writeFileSync(recordsPath, JSON.stringify(payload, null, 2));
    const report = buildMaintenanceAudit({ root, asOfDate: '2026-12-21' });
    assert.equal(report.findings.unsafeLocalImagePaths.length, 1);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});


test('Phase 14 audit separates a formerly failed gallery download from a current rights/privacy hold', () => {
  const root = makeFixture();
  try {
    const recordsPath = path.join(root, 'server/private/records-data.json');
    const payload = JSON.parse(fs.readFileSync(recordsPath, 'utf8'));
    payload.records[0].imageGallery = [{
      id: 'people-context',
      kind: 'photograph',
      generated: false,
      reusePermissionType: 'cc0',
      licenseEvidenceUrl: 'https://commons.wikimedia.org/wiki/File:People_context.jpg',
      publicDisplayAllowed: false,
      rightsStatus: 'license-verified-cc0; participant-release-not-verified; public-display-withheld',
      rightsReviewDecision: 'withheld-until-participant-release-or-privacy-review'
    }];
    fs.writeFileSync(recordsPath, JSON.stringify(payload, null, 2));
    fs.writeFileSync(path.join(root, 'assets/knowledge-image-sync-status.json'), JSON.stringify({
      failed: [{ id: 'alpha::gallery::people-context', error: 'Network unavailable on historical attempt' }],
      items: [{ id: 'alpha::gallery::people-context', recordId: 'alpha', status: 'failed' }]
    }));

    const report = buildMaintenanceAudit({ root, asOfDate: '2026-12-21' });
    assert.equal(report.summary.images.syncFailures, 0);
    assert.equal(report.summary.images.syncWithheldByRightsGate, 1);
    assert.equal(report.summary.images.galleryImagesWithPublicDisplayWithheld, 1);
    assert.equal(report.findings.imageSyncFailures.length, 0);
    assert.equal(report.findings.imageSyncWithheldByRightsGate.length, 1);
    assert.equal(report.findings.imageGalleryPublicDisplayWithheld.length, 1);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('Phase 14 audit resolves contextual gallery failures through their parent record IDs', () => {
  const root = makeFixture();
  try {
    const syncPath = path.join(root, 'assets/knowledge-image-sync-status.json');
    fs.writeFileSync(syncPath, JSON.stringify({
      failed: [{ id: 'alpha::gallery::context-photo', error: 'Network unavailable' }],
      items: [{ id: 'alpha::gallery::context-photo', recordId: 'alpha', status: 'failed' }]
    }));
    const report = buildMaintenanceAudit({ root, asOfDate: '2026-12-21' });
    assert.equal(report.findings.imageSyncFailures.length, 1);
    assert.equal(report.findings.imageSyncEntriesForUnknownRecords.length, 0);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('Phase 14 CLI supports JSON output and stays read-only', () => {
  const root = makeFixture();
  try {
    const script = path.resolve('scripts/phase14-maintenance-audit.mjs');
    const result = spawnSync(process.execPath, [script, '--json', '--as-of=2026-12-21', `--root=${root}`], {
      encoding: 'utf8',
      timeout: 10000
    });
    assert.equal(result.status, 0, result.stderr);
    const report = JSON.parse(result.stdout);
    assert.equal(report.readOnly, true);
    assert.equal(report.summary.records, 2);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
