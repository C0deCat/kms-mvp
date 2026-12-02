// Compare phone board frames with their content height (ADR 0053).
// Usage: node tools/design/phone/heights.mjs '<board id regex>' [--fix]
// Renders each matching board at 390 px and prints «id frame content» for every board whose frame
// differs from its content (at least 844). --fix writes the content height into the screen source
// (phoneBoard('<id>', '<title>', <h> or pb('<stem>', '<title>', <h>) and into canvas.json.
// After --fix, run `npm run design:build -- --page <screen>` and this script again.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const { startServer } = await import(pathToFileURL(path.join(root, 'tools/design/server.js')));
const { targets } = await import(pathToFileURL(path.join(root, 'tools/design/lib/browser.js')));
const { chromium } = await import(pathToFileURL(path.join(root, 'node_modules/@playwright/test/index.mjs')));

const pattern = process.argv[2];
const fix = process.argv.includes('--fix');
if (!pattern) { console.error('Usage: node tools/design/phone/heights.mjs <regex> [--fix]'); process.exit(2); }
const re = new RegExp(pattern);
const list = targets({}).filter((t) => t.kind === 'artboard' && re.test(t.id) && /-Phone/.test(t.id));
const server = await startServer({ live: false });
const browser = await chromium.launch();
const ctx = await browser.newContext({ deviceScaleFactor: 1 });
const changes = [];
for (const t of list) {
  const page = await ctx.newPage();
  // Measure at a short viewport to get the natural height, then grow the viewport until the page
  // fits it: some layouts (centered auth cards) get taller with the viewport.
  let viewport = 600;
  let content = 0;
  for (let i = 0; i < 8; i++) {
    await page.setViewportSize({ width: 390, height: viewport });
    await page.goto(server.url + t.url, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__dc && window.__dc.ready, null, { timeout: 20000 });
    content = Math.max(844, await page.evaluate(() => document.documentElement.scrollHeight));
    if (content <= viewport) break;
    viewport = content;
  }
  if (content !== t.height) { console.log(t.id, t.height, content); changes.push([t.id, content]); }
  await page.close();
}
await browser.close();
await server.close();

if (fix && changes.length) {
  const srcDir = path.join(root, 'design/canvas/src');
  const canvasPath = path.join(root, 'design/canvas-phone/project/canvas.json');
  const canvas = JSON.parse(readFileSync(canvasPath, 'utf8'));
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const [id, h] of changes) {
    const stem = id.replace(/^DS-[A-Za-z]+-Phone-?/, '');
    const patterns = [new RegExp("(phoneBoard\\('" + esc(id) + "', '[^']*', )\\d+"), new RegExp("(pb\\('" + esc(stem) + "', '[^']*', )\\d+")];
    const board = canvas.boards[id + '.dc.html'];
    const source = path.join(srcDir, board.page + '.js');
    const text = existsSync(source) ? readFileSync(source, 'utf8') : '';
    const pattern = patterns.find((p) => p.test(text));
    if (pattern) {
      writeFileSync(source, text.replace(pattern, (match, head) => head + h));
      board.h = h;
      console.log('fixed', id, '->', h, 'in', path.basename(source));
    } else {
      console.log('not found in source:', id, '(set the height by hand)');
    }
  }
  writeFileSync(canvasPath, JSON.stringify(canvas, null, 2) + '\n');
}
process.exit(0);
