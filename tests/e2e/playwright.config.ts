import { fileURLToPath } from 'node:url';
import { defineConfig, devices } from '@playwright/test';

const port = 4173;
const baseURL = 'http://127.0.0.1:' + port;

export default defineConfig({
  testDir: '.',
  // Service-mode tests have their own config and servers (ADR 0074).
  testIgnore: 'service/**',
  workers: 2,
  outputDir: '../../test-results/e2e',
  reporter: [
    ['list'],
    [
      'json',
      { outputFile: fileURLToPath(new URL('../../test-results/e2e-report.json', import.meta.url)) },
    ],
  ],
  use: { baseURL, locale: 'ru-RU', trace: 'on' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, grep: /@firefox/ },
  ],
  webServer: {
    command: 'npm run web -- --host 127.0.0.1 --port ' + port + ' --strictPort',
    cwd: '../..',
    url: baseURL,
  },
});
