// Reads the KMS Catalog design system source in design/system/project.
import fs from 'node:fs';
import path from 'node:path';
import { SYSTEM_DIR } from './paths.js';

// The bundle starts with /* @ds-bundle: {...} */ listing its components.
export function bundleManifest(bundlePath = path.join(SYSTEM_DIR, 'components/bundle.js')) {
  const head = fs.readFileSync(bundlePath, 'utf8').slice(0, 20000);
  const m = /\/\*\s*@ds-bundle:\s*(\{[\s\S]*?\})\s*\*\//.exec(head);
  if (!m) throw new Error(`${bundlePath}: no @ds-bundle header`);
  return JSON.parse(m[1]);
}

export function componentNames(bundlePath) {
  const manifest = bundleManifest(bundlePath);
  return (manifest.components || []).map((c) => `${manifest.namespace}.${c.name}`);
}

// Parses <!-- @dsCard group="Actions" height=150 --> from a preview.
export function parseCard(html) {
  const m = /<!--\s*@dsCard([^>]*?)-->/.exec(html);
  if (!m) return {};
  const card = {};
  for (const a of m[1].matchAll(/([a-zA-Z]+)=(?:"([^"]*)"|([^\s]+))/g)) {
    const v = a[2] ?? a[3];
    card[a[1]] = /^\d+$/.test(v) ? Number(v) : v;
  }
  return card;
}

export function components() {
  const dir = path.join(SYSTEM_DIR, 'components');
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => {
      const base = path.join(dir, d.name);
      const previewPath = path.join(base, 'preview.html');
      const readmePath = path.join(base, 'README.md');
      const hasPreview = fs.existsSync(previewPath);
      const card = hasPreview ? parseCard(fs.readFileSync(previewPath, 'utf8')) : {};
      return {
        name: d.name,
        group: card.group || 'Other',
        height: card.height || 240,
        preview: hasPreview ? `components/${d.name}/preview.html` : null,
        readme: fs.existsSync(readmePath) ? fs.readFileSync(readmePath, 'utf8') : null,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function dsIndex() {
  const meta = JSON.parse(fs.readFileSync(path.join(SYSTEM_DIR, 'design-system.json'), 'utf8'));
  const tokens = JSON.parse(fs.readFileSync(path.join(SYSTEM_DIR, 'tokens.json'), 'utf8'));
  const readmePath = path.join(SYSTEM_DIR, 'README.md');
  return {
    title: meta.title,
    namespace: meta.namespace,
    lastChange: meta.lastChange || null,
    manifest: bundleManifest(),
    components: components(),
    tokens,
    readme: fs.existsSync(readmePath) ? fs.readFileSync(readmePath, 'utf8') : '',
  };
}
