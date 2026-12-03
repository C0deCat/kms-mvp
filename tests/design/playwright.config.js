import { defineConfig } from '@playwright/test';

const PORT = Number(process.env.DESIGN_TEST_PORT || 8792);

export default defineConfig({
  testDir: '.',
  outputDir: '../../test-results/design',
  fullyParallel: true,
  reporter: [['list']],
  timeout: 30000,
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: 'ru-RU',
    deviceScaleFactor: 1,
  },
  webServer: {
    command: 'node tools/design/server.js',
    cwd: '../..',
    url: `http://localhost:${PORT}/api/canvas`,
    env: { PORT: String(PORT), DC_LIVE: '0' },
    reuseExistingServer: !process.env.CI,
  },
});
