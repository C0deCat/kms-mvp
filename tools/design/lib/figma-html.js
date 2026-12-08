// Writes boards and component previews as self-contained static HTML, one file
// per frame, for importing into Figma with the plugin in tools/figma-import (ADR 0073).
// Scripts are removed, local stylesheets and images are inlined, and the Google
// Fonts stylesheet stays a link, because the plugin loads fonts in the browser.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { REPO, toPosix } from './paths.js';
import { canvasIndex, readCanvasOf } from './canvas.js';
import { buildManifest, figmaPath } from './figma-manifest.js';
import { components } from './ds.js';

export const FIGMA_DIR = path.join(REPO, 'design/.figma');
// Style rounds are already in the Figma archive.
const SKIPPED_PAGES = new Set(['round-1', 'round-2']);

function folderName(name) {
  return String(name).replace(/[\\/:*?"<>|]/g, '-').trim();
}

// Everything to export, as { kind, id, side, folder, url, width, height }.
export function figmaTargets({ page, board, component } = {}) {
  const index = canvasIndex();
  const pageNames = new Map(index.pages.map((p) => [p.id, p.name]));
  const list = [];
  if (!component) {
    for (const b of index.boards) {
      if (!b.exists || SKIPPED_PAGES.has(b.page)) continue;
      if (page && b.page !== page) continue;
      if (board && b.id !== board) continue;
      list.push({
        kind: 'artboard', id: b.id, side: b.canvas === 'phone' ? 'phone' : 'desktop',
        folder: folderName(pageNames.get(b.page) || b.page), url: `/canvas/${b.file}`,
        width: b.w || 1440, height: b.h || 900, page: b.page, x: b.x || 0, y: b.y || 0,
      });
    }
  }
  if (!page && !board) {
    for (const c of components()) {
      if (!c.preview || (component && c.name !== component)) continue;
      list.push({
        kind: 'component', id: c.name, side: 'desktop', folder: 'KMS Catalog',
        url: `/system/${c.preview}`, width: 960, height: c.height,
      });
    }
  }
  return list;
}

// Runs inside the page: returns the document as one static HTML string.
async function serializeInPage({ width, height, title }) {
  const origin = location.origin;
  const toData = async (url) => {
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const blob = await res.blob();
      if (blob.size > 3_000_000) return null;
      return await new Promise((resolve) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.readAsDataURL(blob);
      });
    } catch { return null; }
  };
  const inlineUrls = async (css, base) => {
    const found = [...css.matchAll(/url\(\s*(['"]?)(?!data:)([^'")]+)\1\s*\)/g)];
    const seen = new Map();
    for (const m of found) {
      const abs = new URL(m[2], base).href;
      if (!abs.startsWith(origin) || seen.has(m[2])) continue;
      seen.set(m[2], await toData(abs));
    }
    return css.replace(/url\(\s*(['"]?)(?!data:)([^'")]+)\1\s*\)/g,
      (all, q, u) => (seen.get(u) ? `url("${seen.get(u)}")` : all));
  };

  const doc = document.documentElement.cloneNode(true);
  doc.querySelectorAll('script, noscript, link[rel=preload], link[rel=modulepreload]').forEach((n) => n.remove());
  for (const link of [...doc.querySelectorAll('link[rel=stylesheet]')]) {
    const abs = new URL(link.getAttribute('href'), location.href).href;
    if (!abs.startsWith(origin)) continue;
    const res = await fetch(abs);
    const style = document.createElement('style');
    style.textContent = await inlineUrls(await res.text(), abs);
    link.replaceWith(style);
  }
  for (const style of doc.querySelectorAll('style')) {
    if (style.textContent.includes('url(')) style.textContent = await inlineUrls(style.textContent, location.href);
  }
  for (const img of [...doc.querySelectorAll('img[src]')]) {
    const abs = new URL(img.getAttribute('src'), location.href).href;
    if (!abs.startsWith(origin)) continue;
    const data = await toData(abs);
    if (data) img.setAttribute('src', data);
  }
  doc.querySelectorAll('[data-dc-reload], #dc-reload').forEach((n) => n.remove());
  const head = doc.querySelector('head');
  const meta = document.createElement('meta');
  meta.name = 'viewport';
  meta.content = `width=${width}`;
  head.prepend(meta);
  const frame = document.createElement('style');
  frame.textContent = `html{min-width:${width}px}body{min-width:${width}px;min-height:${height}px}`;
  head.append(frame);
  doc.querySelector('title')?.remove();
  const t = document.createElement('title');
  t.textContent = title;
  head.prepend(t);
  return '<!doctype html>\n' + doc.outerHTML;
}

// Exports the targets into design/.figma and returns the manifest entries.
export async function exportFigmaHtml(context, baseUrl, list, { outDir = FIGMA_DIR } = {}) {
  const entries = [];
  for (const t of list) {
    const page = await context.newPage();
    await page.route('https://fonts.googleapis.com/**', (route) =>
      route.fulfill({ contentType: 'text/css', body: '' }));
    await page.setViewportSize({ width: t.width, height: t.height });
    await page.goto(baseUrl + t.url, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__dc && window.__dc.ready, null, { timeout: 20000 });
    const errors = await page.evaluate(() => window.__dc.errors || []);
    const size = await page.evaluate(() => ({
      width: Math.ceil(document.documentElement.scrollWidth),
      height: Math.ceil(document.documentElement.scrollHeight),
    }));
    const frame = { width: t.width, height: Math.max(t.height, size.height) };
    // The stylesheet is restored in the file; the route above only keeps the render offline-safe.
    // Viewport units would follow the plugin's viewport, so fix them to the height the board rendered at.
    const html = (await page.evaluate(serializeInPage, { ...frame, title: t.id }))
      .replace(/(\d*\.?\d+)(?:d|s|l)?vh\b/g, (_, n) => `${Math.round(t.height * Number(n) / 100 * 100) / 100}px`);
    const file = path.join(outDir, t.side, t.folder, `${t.id}.html`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    entries.push({
      side: t.side, folder: t.folder, id: t.id, kind: t.kind, width: frame.width, height: frame.height,
      bytes: Buffer.byteLength(html), errors: errors.length, file: toPosix(path.relative(REPO, file)),
    });
    await page.close();
  }
  return entries;
}

// Writes canvas-manifest.json for everything now in the output folder, so a
// partial export keeps the positions and sizes of earlier runs.
export function writeFigmaManifest(entries, { outDir = FIGMA_DIR } = {}) {
  const file = path.join(outDir, 'canvas-manifest.json');
  const sizes = new Map();
  if (fs.existsSync(file)) {
    for (const group of Object.values(JSON.parse(fs.readFileSync(file, 'utf8')).groups)) {
      for (const b of group.sections.flatMap((s) => s.boards)) sizes.set(b.file, { width: b.w, height: b.h });
    }
  }
  for (const e of entries) sizes.set(figmaPath(e), e);
  const manifest = buildManifest({
    targets: figmaTargets(),
    canvases: { desktop: readCanvasOf('canvas'), phone: readCanvasOf('phone') },
    sizes,
    exists: (f) => fs.existsSync(path.join(outDir, f)),
  });
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(file, JSON.stringify(manifest, null, 2) + '\n');
  return manifest;
}

// One zip per folder: design/.figma/zips/<side> - <folder>.zip
export function zipFolders(entries, { outDir = FIGMA_DIR } = {}) {
  const zips = [];
  const folders = new Map();
  for (const e of entries) folders.set(`${e.side}/${e.folder}`, { side: e.side, folder: e.folder });
  fs.mkdirSync(path.join(outDir, 'zips'), { recursive: true });
  for (const { side, folder } of folders.values()) {
    const zip = path.join(outDir, 'zips', `${side} - ${folder}.zip`);
    fs.rmSync(zip, { force: true });
    execFileSync('zip', ['-q', '-r', '-j', zip, path.join(outDir, side, folder)]);
    zips.push(zip);
  }
  return zips;
}
