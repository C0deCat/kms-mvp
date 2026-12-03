// Every artboard and component preview renders with the local runtime:
// no template, script, or console errors, no failed local requests, and
// something visible on the page.
import { test, expect } from '@playwright/test';
import { targets } from '../../tools/design/lib/browser.js';

for (const t of targets()) {
  test(`${t.kind} ${t.id}${t.page ? ` (${t.page})` : ''}`, async ({ page, baseURL }) => {
    // Keep render smoke tests independent of Google Fonts. Visual parity is
    // checked with the actual stylesheet in a separate screenshot run.
    await page.route('https://fonts.googleapis.com/**', (route) =>
      route.fulfill({ contentType: 'text/css', body: '' }),
    );
    const failed = [];
    const origin = new URL(baseURL).origin;
    page.on('requestfailed', (r) => {
      if (new URL(r.url()).origin === origin) failed.push(`${r.url()} (${r.failure()?.errorText})`);
    });
    page.on('response', (r) => {
      if (new URL(r.url()).origin === origin && r.status() >= 400) failed.push(`${r.url()} (${r.status()})`);
    });

    await page.setViewportSize({ width: t.width, height: t.height });
    await page.goto(t.url);
    await page.waitForFunction(() => window.__dc && window.__dc.ready, null, { timeout: 20000 });

    const result = await page.evaluate(() => {
      const root = document.getElementById('dc-root') || document.getElementById('root') || document.body;
      const rect = root.getBoundingClientRect();
      return { errors: window.__dc.errors, width: rect.width, height: rect.height };
    });

    expect(result.errors, 'runtime errors').toEqual([]);
    expect(failed, 'failed local requests').toEqual([]);
    expect(result.width, 'rendered width').toBeGreaterThan(0);
    expect(result.height, 'rendered height').toBeGreaterThan(0);
  });
}
