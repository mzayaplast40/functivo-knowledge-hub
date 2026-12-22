import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const verifyScript = path.join(ROOT, 'scripts/verify-supabase-backup.sh');

function createFixture(directory, files) {
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(directory, name), content, { mode: 0o600 });
  }
}

test('backup verifier accepts a complete SQL archive with a matching SHA-256 sidecar', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'fkh-backup-valid-'));
  try {
    const source = path.join(directory, 'source');
    fs.mkdirSync(source);
    createFixture(source, { 'schema.sql': 'create table fkh_test(id integer);\n', 'public-data.sql': 'insert into fkh_test values (1);\n' });
    const archive = path.join(directory, 'functivo-test.tar.gz');
    const packed = spawnSync('tar', ['-czf', archive, '-C', source, 'schema.sql', 'public-data.sql'], { encoding: 'utf8' });
    assert.equal(packed.status, 0, packed.stderr);
    const digest = createHash('sha256').update(fs.readFileSync(archive)).digest('hex');
    fs.writeFileSync(`${archive}.sha256`, `${digest}  ${path.basename(archive)}\n`);
    const verified = spawnSync('bash', [verifyScript, archive], { encoding: 'utf8' });
    assert.equal(verified.status, 0, verified.stderr || verified.stdout);
    assert.match(verified.stdout, /Backup structure verified/);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test('backup verifier rejects incomplete or checksum-mismatched archives', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'fkh-backup-invalid-'));
  try {
    const source = path.join(directory, 'source');
    fs.mkdirSync(source);
    createFixture(source, { 'schema.sql': 'create table fkh_test(id integer);\n' });
    const archive = path.join(directory, 'functivo-incomplete.tar.gz');
    const packed = spawnSync('tar', ['-czf', archive, '-C', source, 'schema.sql'], { encoding: 'utf8' });
    assert.equal(packed.status, 0, packed.stderr);
    const incomplete = spawnSync('bash', [verifyScript, archive], { encoding: 'utf8' });
    assert.equal(incomplete.status, 2);
    assert.match(incomplete.stderr, /public-data\.sql is missing/);

    createFixture(source, { 'public-data.sql': 'insert into fkh_test values (1);\n' });
    const completeArchive = path.join(directory, 'functivo-checksum.tar.gz');
    const repacked = spawnSync('tar', ['-czf', completeArchive, '-C', source, 'schema.sql', 'public-data.sql'], { encoding: 'utf8' });
    assert.equal(repacked.status, 0, repacked.stderr);
    fs.writeFileSync(`${completeArchive}.sha256`, `${'0'.repeat(64)}  ${path.basename(completeArchive)}\n`);
    const badDigest = spawnSync('bash', [verifyScript, completeArchive], { encoding: 'utf8' });
    assert.notEqual(badDigest.status, 0);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test('backup scripts persist SHA-256 sidecars and keep backup output private', () => {
  const bash = fs.readFileSync(path.join(ROOT, 'scripts/backup-supabase.sh'), 'utf8');
  const powershell = fs.readFileSync(path.join(ROOT, 'scripts/backup-supabase.ps1'), 'utf8');
  assert.match(bash, /sha256sum/);
  assert.match(bash, /chmod 600 "\$ARCHIVE\.sha256"/);
  assert.match(powershell, /Get-FileHash -Algorithm SHA256/);
  assert.match(powershell, /\.sha256/);
});

test('Phase 12 load smoke script rejects non-loopback targets', () => {
  const result = spawnSync(process.execPath, [path.join(ROOT, 'scripts/phase12-load-smoke.mjs')], {
    cwd: ROOT,
    env: { ...process.env, FKH_LOAD_BASE_URL: 'https://example.com' },
    encoding: 'utf8',
    timeout: 10000
  });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /restricted to local HTTP loopback hosts/i);
});
