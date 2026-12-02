// Check phone boards for small targets, unnamed controls and overflow (ADR 0053).
// Usage: node tools/design/phone/targets.mjs '<board id regex>'
// Prints each matching board with its frame and document size, then any interactive element under
// 44 × 44 px, any control without a name, anything wider than the frame, and overflow below the frame.
// Links inside running text are exempt (WCAG 2.5.8 inline), and checkboxes or radios inside a label count as the label.
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const { startServer } = await import(pathToFileURL(path.join(root, 'tools/design/server.js')));
const { targets, withBrowser } = await import(pathToFileURL(path.join(root, 'tools/design/lib/browser.js')));

const pattern = process.argv[2];
if (!pattern) { console.error('Usage: node tools/design/phone/targets.mjs <regex>'); process.exit(2); }
const re = new RegExp(pattern);
const list = targets({ only: 'canvas' }).filter((t) => re.test(t.id) && /-Phone/.test(t.id));
const server = await startServer({ live: false });
try {
  await withBrowser(async (ctx) => {
    for (const t of list) {
      const page = await ctx.newPage();
      await page.setViewportSize({ width: t.width, height: t.height });
      await page.goto(server.url + t.url, { waitUntil: 'load' });
      await page.waitForFunction(() => window.__dc && window.__dc.ready, null, { timeout: 20000 });
      const r = await page.evaluate(() => {
        const de = document.documentElement;
        const out = { sw: de.scrollWidth, sh: de.scrollHeight, small: [], unnamed: [], wide: [], tall: [] };
        const vw = window.innerWidth;
        const sel = 'a[href],button,input,select,textarea,[role=button],[role=menuitem],[role=option],[role=radio],[role=checkbox],[role=switch],[role=tab],summary,label';
        for (const el of document.querySelectorAll(sel)) {
          const b = el.getBoundingClientRect();
          if (!b.width || !b.height || getComputedStyle(el).visibility === 'hidden' || el.closest('[inert]')) continue;
          const camera = el.closest('[data-board-camera]');
          if (camera) {
            const clip = camera.getBoundingClientRect();
            if (b.right <= clip.left || b.left >= clip.right || b.bottom <= clip.top || b.top >= clip.bottom) continue;
          }
          const host = el.tagName === 'A' && el.closest('p,li');
          if (host && host.innerText.trim().length > el.innerText.trim().length + 3) continue;
          if (el.tagName === 'INPUT' && (el.type === 'checkbox' || el.type === 'radio') && el.closest('label')) continue;
          if (el.tagName === 'LABEL') continue;
          const labels = Array.from(el.labels || []);
          if (el.tagName === 'INPUT' && el.type === 'file' && labels.some((label) => {
            const target = label.getBoundingClientRect();
            return target.width >= 44 && target.height >= 44;
          })) continue;
          if (b.width < 44 || b.height < 44) {
            out.small.push(`${el.tagName.toLowerCase()} "${(el.innerText || el.getAttribute('aria-label') || el.value || '').trim().slice(0, 30)}" ${Math.round(b.width)}x${Math.round(b.height)} @${Math.round(b.top)}`);
          }
          const labelledBy = (el.getAttribute('aria-labelledby') || '').split(/\s+/)
            .map((id) => document.getElementById(id)?.textContent).filter(Boolean).join(' ');
          const name = (el.getAttribute('aria-label') || labelledBy ||
            labels.map((label) => label.textContent).join(' ') || el.innerText || el.title || '').trim();
          if (!name && el.tagName !== 'INPUT') out.unnamed.push(el.outerHTML.slice(0, 80));
          if (!camera && b.right > vw + 1) out.wide.push(el.outerHTML.slice(0, 60));
        }
        for (const el of document.querySelectorAll('body *')) {
          const b = el.getBoundingClientRect();
          if (b.bottom > de.clientHeight + 2 && b.height > 0 && getComputedStyle(el).position !== 'fixed') out.tall.push(`${el.tagName.toLowerCase()} bottom=${Math.round(b.bottom)}`);
        }
        out.tall = out.tall.slice(-4);
        return out;
      });
      console.log(`== ${t.id} frame ${t.width}x${t.height} doc ${r.sw}x${r.sh}`);
      if (r.small.length) console.log('  small:', r.small.join(' | '));
      if (r.unnamed.length) console.log('  unnamed:', r.unnamed.join(' | '));
      if (r.wide.length) console.log('  wide:', r.wide.join(' | '));
      if (r.sh > t.height) console.log('  overflow:', r.tall.join(' | '));
      await page.close();
    }
  });
} finally { await server.close?.(); }
process.exit(0);
