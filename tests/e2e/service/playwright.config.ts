import { fileURLToPath } from 'node:url';
import { defineConfig, devices } from '@playwright/test';
import { ports } from './servers';

const baseURL = 'http://127.0.0.1:' + ports.web;

/** Service-mode acceptance (PW4 plan): the real service, the real model, Chromium and Firefox. */
export default defineConfig({
  testDir: '.',
  workers: 1,
  timeout: 90_000,
  outputDir: '../../../test-results/e2e-service',
  globalSetup: './servers.ts',
  reporter: [
    ['list'],
    ['json', { outputFile: fileURLToPath(new URL('../../../test-results/e2e-service-report.json', import.meta.url)) }],
  ],
  use: { baseURL, locale: 'ru-RU', trace: 'on', viewport: { width: 1440, height: 900 } },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 900 } } },
  ],
  webServer: [
    {
      command: 'npm run dev -w @kms/web -- --mode service --host 127.0.0.1 --port ' + ports.web + ' --strictPort',
      cwd: '../../..',
      url: baseURL,
      env: { KMS_SEARCH_URL: 'http://127.0.0.1:' + ports.api },
    },
  ],
});
