/**
 * The service-mode test servers (ADR 0074): a test database, the real embedder that tests can stop
 * and restart, the index built from the corpus, and the API, which tests can stop as well. Vite runs as a
 * Playwright web server.
 */
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../../../', import.meta.url));
export const ports = { web: 4183, api: 8020, embedder: 8021 };
export const databaseUrl = 'postgresql://kms:kms@127.0.0.1:5433/kms_e2e';
export const embedderUrl = 'http://127.0.0.1:' + ports.embedder;
export const slowQuery = 'медленный ответ';
const pidFiles = { embedder: root + 'test-results/e2e-service/embedder.pid', api: root + 'test-results/e2e-service/api.pid' };

const uv = (args: string[], env: Record<string, string> = {}) =>
  execFileSync('uv', ['run', '--project', 'services/search', ...args], {
    cwd: root,
    env: { ...process.env, ...env },
    stdio: 'pipe',
    encoding: 'utf8',
  });

const python =
  root + (process.platform === 'win32' ? 'services/search/.venv/Scripts/python.exe' : 'services/search/.venv/bin/python');

async function healthy(url: string, timeout: number) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    try {
      if ((await fetch(url)).ok) return true;
    } catch {
      /* not up yet */
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  return false;
}

const processes = {
  embedder: {
    args: ['kms-search', 'embedder', '--port', String(ports.embedder)],
    env: {},
    health: embedderUrl + '/health',
  },
  api: {
    args: ['kms-search', 'serve', '--demo-signin', '--port', String(ports.api)],
    env: { KMS_DATABASE_URL: databaseUrl, KMS_EMBEDDER_URL: embedderUrl, KMS_TEST_SLOW_QUERY: slowQuery },
    health: 'http://127.0.0.1:' + ports.api + '/openapi.json',
  },
};

async function start(name: keyof typeof processes) {
  const { args, env, health } = processes[name];
  if (await healthy(health, 200)) return;
  mkdirSync(root + 'test-results/e2e-service', { recursive: true });
  // The venv's Python directly, so the pid is the server itself: killing a uv wrapper can orphan it on Windows.
  const child = spawn(python, ['-m', 'kms_search.cli', ...args.slice(1)], {
    cwd: root,
    env: { ...process.env, ...env },
    detached: process.platform !== 'win32',
    stdio: 'ignore',
    windowsHide: true,
  });
  child.unref();
  writeFileSync(pidFiles[name], String(child.pid));
  if (!(await healthy(health, 90_000))) throw new Error('The ' + name + ' did not start: ' + health);
}

async function stop(name: keyof typeof processes) {
  const file = pidFiles[name];
  if (!existsSync(file)) return;
  const pid = Number(readFileSync(file, 'utf8'));
  rmSync(file);
  try {
    if (process.platform === 'win32') execFileSync('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore' });
    else process.kill(-pid);
  } catch {
    /* already gone */
  }
  const end = Date.now() + 15_000;
  while (Date.now() < end && (await healthy(processes[name].health, 200)))
    await new Promise((resolve) => setTimeout(resolve, 300));
}

export const startEmbedder = () => start('embedder');
export const stopEmbedder = () => stop('embedder');
export const startApi = () => start('api');
export const stopApi = () => stop('api');

export default async function globalSetup() {
  execFileSync('docker', ['compose', '-f', 'services/search/compose.yaml', 'up', '-d', '--wait'], { cwd: root, stdio: 'pipe' });
  execFileSync(
    'docker',
    ['compose', '-f', 'services/search/compose.yaml', 'exec', '-T', 'db', 'sh', '-c',
      'psql -U kms -d kms -tc "SELECT 1 FROM pg_database WHERE datname = \'kms_e2e\'" | grep -q 1 || psql -U kms -d kms -c "CREATE DATABASE kms_e2e"'],
    { cwd: root, stdio: 'pipe' },
  );
  await startEmbedder();
  // A fresh index each run, so comments and changes from earlier runs do not leak in.
  execFileSync('docker', ['compose', '-f', 'services/search/compose.yaml', 'exec', '-T', 'db', 'psql', '-U', 'kms', '-d', 'kms_e2e', '-c',
    'DROP TABLE IF EXISTS fragments, index_meta, comments'], { cwd: root, stdio: 'pipe' });
  uv(['kms-search', 'index'], { KMS_DATABASE_URL: databaseUrl, KMS_EMBEDDER_URL: embedderUrl });
  await startApi();
  return async () => {
    await stopApi();
    await stopEmbedder();
  };
}
