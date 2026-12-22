import { performance } from 'node:perf_hooks';

const baseValue = process.env.FKH_LOAD_BASE_URL || 'http://127.0.0.1:8080';
const concurrency = Math.max(1, Math.min(10, Number(process.env.FKH_LOAD_CONCURRENCY) || 5));
const requests = Math.max(concurrency, Math.min(80, Number(process.env.FKH_LOAD_REQUESTS) || 40));
const base = new URL(baseValue);
const allowedHosts = new Set(['127.0.0.1', 'localhost', '::1']);

if (base.protocol !== 'http:' || !allowedHosts.has(base.hostname)) {
  throw new Error('The Phase 12 load smoke test is restricted to local HTTP loopback hosts.');
}

const paths = ['/', '/api/health', '/api/assistant/status', '/policies.html'];
const durations = [];
const failures = [];
let nextIndex = 0;

async function worker() {
  while (nextIndex < requests) {
    const index = nextIndex;
    nextIndex += 1;
    const pathname = paths[index % paths.length];
    const started = performance.now();
    try {
      const response = await fetch(new URL(pathname, base), { signal: AbortSignal.timeout(10000) });
      const duration = performance.now() - started;
      durations.push(duration);
      if (response.status < 200 || response.status >= 400) {
        failures.push({ path: pathname, status: response.status });
      }
      await response.arrayBuffer();
    } catch (error) {
      failures.push({ path: pathname, error: String(error?.message || error) });
    }
  }
}

const batchStarted = performance.now();
await Promise.all(Array.from({ length: concurrency }, () => worker()));
const elapsedMs = performance.now() - batchStarted;
durations.sort((a, b) => a - b);
const percentile = (value) => durations.length
  ? Number(durations[Math.min(durations.length - 1, Math.ceil(value * durations.length) - 1)].toFixed(2))
  : null;
const report = {
  baseUrl: base.origin,
  requests,
  concurrency,
  completed: durations.length,
  failed: failures.length,
  elapsedMs: Number(elapsedMs.toFixed(2)),
  requestsPerSecond: Number((durations.length / (elapsedMs / 1000)).toFixed(2)),
  latencyMs: { p50: percentile(0.50), p95: percentile(0.95), max: durations.length ? Number(durations.at(-1).toFixed(2)) : null },
  failures
};

console.log(JSON.stringify(report, null, 2));
if (failures.length > 0 || durations.length !== requests) process.exitCode = 1;
