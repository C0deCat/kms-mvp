// Builds canvas-manifest.json: where every exported frame goes in Figma (ADR 0073).
// All geometry is decided here; the plugin in tools/figma-import only places it.
export const PADDING = 80;
export const SECTION_GAP = 200;
const COLUMNS = 5;
const NOTE_SIZE = 64;
const NOTE_HEIGHT = 200;

const PAGES = { desktop: 'Desktop', phone: 'Phone', components: 'KMS Catalog' };

export function groupOf(target) {
  return target.kind === 'component' ? 'components' : target.side;
}

export function figmaPath(target) {
  return `${target.side}/${target.folder}/${target.id}.html`;
}

// One canvas page: boards keep their canvas offsets, shifted so the section starts at 0,0.
function screenSection(name, boards, notes) {
  const right = Math.max(...boards.map((b) => b.x + b.w));
  const titles = notes.map((n) => ({
    name: `title:${n.id}`, text: n.text, x: n.x, y: n.y, size: NOTE_SIZE,
    w: Math.max(Math.min(n.maxW || right - n.x, right - n.x), 600),
  }));
  const all = [...boards, ...titles.map((t) => ({ ...t, h: NOTE_HEIGHT }))];
  const dx = PADDING - Math.min(...all.map((i) => i.x));
  const dy = PADDING - Math.min(...all.map((i) => i.y));
  const move = (i) => ({ ...i, x: i.x + dx, y: i.y + dy });
  return {
    name,
    w: Math.max(...all.map((i) => i.x + i.w)) + dx + PADDING,
    h: Math.max(...all.map((i) => i.y + i.h)) + dy + PADDING,
    boards: boards.map(move),
    notes: titles.map(move),
  };
}

// Components have no canvas position: a grid placed straight on the page.
function grid(boards) {
  const out = [];
  let y = 0;
  for (let i = 0; i < boards.length; i += COLUMNS) {
    const row = boards.slice(i, i + COLUMNS);
    let x = 0;
    for (const b of row) {
      out.push({ ...b, x, y });
      x += b.w + PADDING;
    }
    y += Math.max(...row.map((b) => b.h)) + PADDING;
  }
  return out;
}

// targets: every frame of the export (also those this run skipped, so positions stay put).
// canvases: { desktop: canvas.json, phone: canvas.json }.
// sizes: Map of figmaPath -> { width, height } as rendered. exists: is the file on disk.
export function buildManifest({ targets, canvases, sizes = new Map(), exists = () => true }) {
  const groups = {};
  for (const group of Object.keys(PAGES)) {
    const own = targets.filter((t) => groupOf(t) === group);
    if (!own.length) continue;
    const board = (t, x, y) => {
      const file = figmaPath(t);
      const size = sizes.get(file) || t;
      return { name: t.id, file, x, y, w: size.width, h: size.height };
    };
    let sections;
    if (group === 'components') {
      sections = [{ name: null, x: 0, y: 0, notes: [], boards: grid(own.map((t) => board(t, 0, 0))) }];
    } else {
      const canvas = canvases[group];
      let y = 0;
      sections = (canvas.pages || []).flatMap((page) => {
        const onPage = own.filter((t) => t.page === page.id);
        if (!onPage.length) return [];
        const notes = Object.entries(canvas.notes || {})
          .filter(([, n]) => n.page === page.id && n.text)
          .map(([id, n]) => ({ id, ...n }));
        const section = { x: 0, y, ...screenSection(page.name, onPage.map((t) => board(t, t.x, t.y)), notes) };
        y += section.h + SECTION_GAP;
        return [section];
      });
    }
    for (const s of sections) s.boards = s.boards.filter((b) => exists(b.file));
    groups[group] = { page: PAGES[group], sections };
  }
  return { version: 1, groups };
}
