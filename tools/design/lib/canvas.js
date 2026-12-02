// Reads the canvas index and summarizes artboards without a browser.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { CANVASES, canvasOf } from './paths.js';

const require = createRequire(import.meta.url);
import {
  parseHtml, artboardParts, findAll, attr, holeExpressions, expressionSyntaxError,
} from '../runtime/dc-core.js';

// One canvas index: 'canvas' (desktop) or 'phone' (ADR 0055).
export function readCanvasOf(id) {
  return JSON.parse(fs.readFileSync(path.join(CANVASES[id].dir, 'canvas.json'), 'utf8'));
}

// Both indexes as one: boards, order and notes of the desktop canvas, then the phone canvas.
// Pages are shared by id; board file names are unique across the two.
export function readCanvas() {
  const out = { ...readCanvasOf('canvas'), boards: {}, order: [], notes: {}, pages: [] };
  const pageIds = new Set();
  for (const id of Object.keys(CANVASES)) {
    const c = readCanvasOf(id);
    Object.assign(out.boards, c.boards || {});
    out.order.push(...(c.order || []));
    for (const [nid, n] of Object.entries(c.notes || {})) out.notes[id === 'canvas' ? nid : `${id}/${nid}`] = { ...n, canvas: id };
    for (const p of c.pages || []) if (!pageIds.has(p.id)) { pageIds.add(p.id); out.pages.push(p); }
  }
  return out;
}

// Artboard files of one canvas, or of both.
export function artboardFiles(id) {
  const ids = id ? [id] : Object.keys(CANVASES);
  return ids.flatMap((c) => (fs.existsSync(CANVASES[c].dir) ? fs.readdirSync(CANVASES[c].dir) : [])
    .filter((f) => f.endsWith('.dc.html'))).sort();
}

export function artboardPath(file) {
  return path.join(canvasOf(file).dir, file);
}

export function boardId(file) {
  return file.replace(/\.dc\.html$/, '');
}

// Static summary of one artboard: components used, template tags, and
// problems that can be found without rendering.
export function inspectArtboard(file) {
  const source = fs.readFileSync(artboardPath(file), 'utf8');
  const tree = parseHtml(source);
  const parts = artboardParts(tree);
  const problems = [];
  const components = new Map();

  if (!parts.xdc) problems.push('no <x-dc> root');
  if (!parts.headScripts.includes('./support.js')) problems.push('does not load ./support.js');
  if (parts.scriptText && !/class\s+Component\s+extends\s+DCLogic/.test(parts.scriptText)) {
    problems.push('x-dc script has no "class Component extends DCLogic"');
  }
  if (parts.scriptText) {
    try {
      new Function('DCLogic', parts.scriptText);
    } catch (err) {
      problems.push(`x-dc script does not parse: ${err.message}`);
    }
  }

  const els = findAll(tree, (n) => n.type === 'el');
  for (const el of els) {
    if (el.tag === 'x-import') {
      const name = attr(el, 'component-from-global-scope');
      if (!name) problems.push(`line ${el.line}: x-import without component-from-global-scope`);
      else components.set(name, (components.get(name) || 0) + 1);
    } else if (el.tag === 'sc-for') {
      if (!attr(el, 'list')) problems.push(`line ${el.line}: sc-for without list`);
      if (!attr(el, 'as')) problems.push(`line ${el.line}: sc-for without as`);
    } else if (el.tag === 'sc-if') {
      if (attr(el, 'value') == null) problems.push(`line ${el.line}: sc-if without value`);
    }
    for (const [, value] of el.attrs) {
      for (const expr of holeExpressions(value)) {
        const err = expressionSyntaxError(expr);
        if (err) problems.push(`line ${el.line}: {{${expr}}} is not a valid expression (${err})`);
      }
    }
    for (const child of el.children) {
      if (child.type !== 'text' || child.raw) continue;
      for (const expr of holeExpressions(child.value)) {
        const err = expressionSyntaxError(expr);
        if (err) problems.push(`line ${el.line}: {{${expr}}} is not a valid expression (${err})`);
      }
    }
  }

  // Run renderVals() in Node (it only returns data) and check that every
  // simple hole path starts with a known name in its scope.
  let vals = null;
  if (parts.scriptText) {
    try {
      class DCLogic { renderVals() { return {}; } }
      // Scripts may build elements with window.React and window.Kms.*.
      const Kms = new Proxy({}, { get: (_, name) => Object.defineProperty(function () { return null; }, 'name', { value: String(name) }) });
      const window = { React: require('react'), Kms };
      const C = new Function('DCLogic', 'window', 'React', parts.scriptText + '\n;return typeof Component !== "undefined" ? Component : null;')(DCLogic, window, window.React);
      vals = C ? new C().renderVals() || {} : {};
    } catch (err) {
      problems.push(`renderVals() failed in Node: ${err.message}`);
    }
  }
  if (vals && parts.xdc) {
    const reported = new Set();
    const checkText = (text, scope, line) => {
      for (const expr of holeExpressions(text)) {
        const m = /^([A-Za-z_$][\w$]*)(\.[\w$]+)*$/.exec(expr);
        if (!m || ['true', 'false', 'null', 'undefined'].includes(m[1])) continue;
        if (!scope.has(m[1]) && !reported.has(expr + line)) {
          reported.add(expr + line);
          problems.push(`line ${line}: {{${expr}}} names "${m[1]}", which renderVals() does not return`);
        }
      }
    };
    const walk = (node, scope) => {
      if (node.type !== 'el') return;
      for (const [, value] of node.attrs) checkText(value, scope, node.line);
      let inner = scope;
      if (node.tag === 'sc-for') {
        const as = attr(node, 'as') || 'item';
        inner = new Set([...scope, as, as + 'Index']);
      }
      for (const child of node.children) {
        if (child.type === 'text' && !child.raw) checkText(child.value, inner, node.line);
        else walk(child, inner);
      }
    };
    const scope = new Set(Object.keys(vals));
    for (const node of parts.body) walk(node, scope);
  }

  // Components first (ADR 0040): controls come from KMS Catalog components, and local markup
  // only lays the page out. Native controls and scripted divs are errors; local styling is a warning.
  const warnings = [];
  const styleText = findAll(tree, (n) => n.type === 'el' && n.tag === 'style')
    .map((n) => n.children.map((c) => c.value || '').join('')).join('\n');
  const ruleBlocks = (styleText.match(/\{/g) || []).length;
  if (ruleBlocks > 2) {
    warnings.push(`local <style> has ${ruleBlocks} rule blocks; keep page layout only and move component styling into KMS Catalog`);
  }
  const localClasses = new Set((styleText.match(/\.[A-Za-z_][\w-]*/g) || []).map((s) => s.slice(1)));
  for (const el of els) {
    if (['input', 'select', 'textarea', 'button'].includes(el.tag)) {
      problems.push(`line ${el.line}: native <${el.tag}> in artboard markup; use a KMS Catalog component (add one with $design-system-component)`);
    }
    if ((el.tag === 'div' || el.tag === 'span') && (attr(el, 'role') === 'button' || attr(el, 'onClick') != null)) {
      problems.push(`line ${el.line}: <${el.tag}> acts as a control; use Kms.Button or another component`);
    }
    for (const cls of String(attr(el, 'class') || '').split(/\s+/).filter(Boolean)) {
      if (!cls.startsWith('kms-') && !localClasses.has(cls)) {
        warnings.push(`line ${el.line}: class "${cls}" is neither a KMS Catalog class nor defined in this artboard`);
      }
    }
  }

  return {
    file,
    id: boardId(file),
    preview: parts.preview,
    loadsBundle: parts.headScripts.some((s) => s.endsWith('components/bundle.js')),
    components: Object.fromEntries([...components].sort()),
    problems,
    warnings,
  };
}

// The canvas index joined with board summaries, as the viewer needs it.
export function canvasIndex() {
  const canvas = readCanvas();
  const files = new Set(artboardFiles());
  const boards = Object.entries(canvas.boards || {}).map(([file, b]) => ({
    file,
    id: boardId(file),
    exists: files.has(file),
    canvas: canvasOf(file).id,
    ...b,
  }));
  // Reading order within a page: desktop boards, then phone boards; rows top to bottom, then left to right.
  boards.sort((a, b) => String(a.page).localeCompare(String(b.page)) || a.canvas.localeCompare(b.canvas)
    || (a.y - b.y) || (a.x - b.x));
  // A page title note exists on both canvases; show it once.
  const seen = new Set();
  const notes = Object.entries(canvas.notes || {}).map(([id, n]) => ({ id, ...n }))
    .filter((n) => { const k = `${n.page}|${n.text}`; if (seen.has(k)) return false; seen.add(k); return true; });
  return {
    title: canvas.title,
    pages: canvas.pages || [],
    boards,
    notes,
    designSystems: canvas.designSystems || [],
    launch: canvas.launch || null,
  };
}
