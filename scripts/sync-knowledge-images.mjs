import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const script = path.join(root, 'scripts', 'sync_knowledge_images.py');
const versionCheck = 'import sys; raise SystemExit(0 if sys.version_info >= (3, 10) else 1)';
const windows = process.platform === 'win32';
const pythonCandidates = windows ? ['py', 'python'] : ['python3', 'python'];
let result;
let selected;
for (const candidate of pythonCandidates) {
  const probeArgs = candidate === 'py' ? ['-3', '-c', versionCheck] : ['-c', versionCheck];
  const probe = spawnSync(candidate, probeArgs, { cwd: root, stdio: 'ignore', windowsHide: true });
  if (probe.error?.code === 'ENOENT') continue;
  if (probe.status !== 0) continue;
  const args = candidate === 'py' ? ['-3', script, ...process.argv.slice(2)] : [script, ...process.argv.slice(2)];
  result = spawnSync(candidate, args, { cwd: root, stdio: 'inherit', windowsHide: true });
  selected = candidate;
  break;
}
if (!selected) {
  process.stderr.write('Python 3.10 or newer was not found. Install Python 3.10+ and rerun the image synchronization.\n');
  process.exit(1);
}
if (result.error) {
  process.stderr.write(`Image synchronization could not start: ${result.error.message}\n`);
  process.exit(1);
}
process.exit(result.status ?? 1);
