// The plugin window of tools/figma-import, run outside Figma: the main thread is a stub.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test, expect } from '@playwright/test';
import { figmaTargets, exportFigmaHtml, writeFigmaManifest } from '../../tools/design/lib/figma-html.js';
import { REPO } from '../../tools/design/lib/paths.js';

const UI = pathToFileURL(path.join(REPO, 'tools/figma-import/ui.html')).href;

async function openPlugin(page) {
  await page.addInitScript(() => {
    window.sent = [];
    // Outside Figma the window is its own parent: record what the UI sends and answer it.
    window.postMessage = ({ pluginMessage: m }) => {
      window.sent.push(m);
      const reply = (data) => setTimeout(() => window.dispatchEvent(
        new MessageEvent('message', { data: { pluginMessage: data } })));
      if (m.type === 'batch-page') reply({ type: 'batch-page', current: 'Desktop' });
      if (m.type === 'batch-board' || m.type === 'batch-note') reply({ type: 'batch-done', id: m.id });
    };
  });
  await page.goto(UI);
}

const sent = (page, type) => page.evaluate((t) => window.sent.filter((m) => m.type === t).map((m) => ({
  section: m.section?.name, board: m.board, w: m.tree?.w, h: m.tree?.h, children: m.tree?.children.length,
})), type);

let out;
let section;

test.beforeAll(async ({ browser, baseURL }, info) => {
  out = info.outputPath('figma');
  const context = await browser.newContext();
  const entries = await exportFigmaHtml(context, baseURL, figmaTargets({ page: 'screen-13' }), { outDir: out });
  await context.close();
  section = writeFigmaManifest(entries, { outDir: out }).groups.desktop.sections.find((s) => s.boards.length);
});

test('FI-1 FI-4 the folder import draws every board and reports a failing one', async ({ page }) => {
  test.setTimeout(120000);
  const [missing, ...rest] = section.boards;
  // Listed in the manifest, gone from the folder.
  fs.renameSync(path.join(out, missing.file), path.join(out, 'moved.bak'));
  await openPlugin(page);
  await page.locator('#batch-folder').setInputFiles(out);
  await page.locator('#batch-run').click();
  await expect(page.locator('#batch-status')).toContainText(`Imported ${rest.length} of ${section.boards.length}.`, { timeout: 90000 });
  await expect(page.locator('#batch-status')).toContainText(`${missing.name}: file is not in the folder`);
  fs.renameSync(path.join(out, 'moved.bak'), path.join(out, missing.file));
  const boards = await sent(page, 'batch-board');
  expect(boards.map((b) => b.board.name)).toEqual(rest.map((b) => b.name));
  for (const [i, b] of boards.entries()) {
    expect([b.section, b.w, b.h, b.board.x, b.board.y]).toEqual([section.name, rest[i].w, rest[i].h, rest[i].x, rest[i].y]);
    expect(b.children).toBeGreaterThan(0);
  }
  expect(await sent(page, 'batch-note')).toHaveLength(section.notes.length);
});

test('FI-5 the single-file import still sends one page', async ({ page }) => {
  await openPlugin(page);
  await page.locator('#file').setInputFiles(path.join(out, section.boards[1].file));
  await page.locator('#convert').click();
  await expect.poll(async () => (await sent(page, 'convert')).length).toBe(1);
});
