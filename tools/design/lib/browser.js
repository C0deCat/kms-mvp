// Loads artboards and component previews in headless Chromium through the
// local server. Shared by the shots command and the render tests.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { canvasIndex } from './canvas.js';
import { components } from './ds.js';

// Everything that can be rendered, as { kind, id, url, width, height, page }.
export function targets({ page, board, component, only } = {}) {
  const list = [];
  if (only !== 'system') {
    for (const b of canvasIndex().boards) {
      if (!b.exists) continue;
      if (page && b.page !== page) continue;
      if (board && b.id !== board) continue;
      if (component) continue;
      list.push({
        kind: 'artboard', id: b.id, page: b.page, url: `/canvas/${b.file}`,
        width: b.w || 1440, height: b.h || 900,
      });
    }
  }
  if (only !== 'canvas' && !page && !board) {
    for (const c of components()) {
      if (!c.preview) continue;
      if (component && c.name !== component) continue;
      list.push({
        kind: 'component', id: c.name, url: `/system/${c.preview}`,
        width: 960, height: c.height,
      });
    }
  }
  return list;
}

// Opens one target and returns { errors, failedRequests, size }.
export async function loadTarget(context, baseUrl, target, { screenshot } = {}) {
  const page = await context.newPage();
  await page.setViewportSize({ width: target.width, height: target.height });
  const failedRequests = [];
  const origin = new URL(baseUrl).origin;
  page.on('requestfailed', (r) => {
    if (new URL(r.url()).origin === origin) failedRequests.push(`${r.url()} (${r.failure()?.errorText})`);
  });
  page.on('response', (r) => {
    if (new URL(r.url()).origin === origin && r.status() >= 400) failedRequests.push(`${r.url()} (${r.status()})`);
  });
  await page.goto(baseUrl + target.url, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__dc && window.__dc.ready, null, { timeout: 20000 });
  const result = await page.evaluate(() => {
    const root = document.getElementById('dc-root') || document.getElementById('root') || document.body;
    const rect = root.getBoundingClientRect();
    return {
      errors: window.__dc.errors,
      size: { width: Math.round(rect.width), height: Math.round(rect.height) },
      textLength: (root.innerText || '').trim().length,
    };
  });
  if (screenshot) {
    fs.mkdirSync(path.dirname(screenshot), { recursive: true });
    await page.screenshot({ path: screenshot, fullPage: true });
  }
  await page.close();
  return { ...result, failedRequests };
}

export async function withBrowser(fn) {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({ deviceScaleFactor: 1, locale: 'ru-RU' });
    return await fn(context);
  } finally {
    await browser.close();
  }
}
