// canvas-manifest.json keeps the canvas arrangement (ADR 0073).
import { test, expect } from '@playwright/test';
import { buildManifest } from '../../tools/design/lib/figma-manifest.js';
import { figmaTargets } from '../../tools/design/lib/figma-html.js';
import { readCanvasOf } from '../../tools/design/lib/canvas.js';

const canvases = { desktop: readCanvasOf('canvas'), phone: readCanvasOf('phone') };
const targets = figmaTargets();
const overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

test('FI-2 boards keep their canvas offsets and sections do not overlap', () => {
  const { groups } = buildManifest({ targets, canvases });
  for (const side of ['desktop', 'phone']) {
    const boards = canvases[side].boards;
    let bottom = -Infinity;
    for (const section of groups[side].sections) {
      expect(section.y).toBeGreaterThan(bottom);
      bottom = section.y + section.h;
      const source = (b) => boards[`${b.name}.dc.html`];
      const [first] = section.boards;
      for (const b of section.boards) {
        expect(b.x - first.x, b.name).toBe(source(b).x - source(first).x);
        expect(b.y - first.y, b.name).toBe(source(b).y - source(first).y);
        expect(b.x >= 0 && b.y >= 0 && b.x + b.w <= section.w && b.y + b.h <= section.h, b.name).toBe(true);
      }
    }
  }
});

test('FI-2 components form a grid and skipped files do not move the rest', () => {
  const full = buildManifest({ targets, canvases });
  const grid = full.groups.components.sections[0].boards;
  expect(grid.some((a, i) => grid.slice(i + 1).some((b) => overlaps(a, b)))).toBe(false);
  const last = full.groups.desktop.sections.at(-1);
  const part = buildManifest({ targets, canvases, exists: (f) => f === last.boards[0].file });
  expect(part.groups.desktop.sections.at(-1)).toEqual({ ...last, boards: [last.boards[0]] });
});
