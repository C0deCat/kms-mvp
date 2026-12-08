#!/usr/bin/env node
// Design workbench commands. Run through npm scripts, e.g. `npm run design:check`.
//
//   check                         static checks of the canvas and the design system copy
//   build [--page <id>] [--check] write generated boards from design/canvas/src/screen-NN.js
//   install-ds [--version <id>]   copy the design system into ds/kms of both canvases
//   export <canvas|phone|system> [--all] [--since <commit>]
//                                 list files to publish to Claude Design since the last publish;
//                                 canvas is design/canvas, phone is design/canvas-phone (ADR 0055)
//   export <canvas|phone|system> --mark <version> [--url <artifact url>]
//                                 record a finished publish in design/sync.json
//   import <dir> <canvas|phone|system> [--apply] [--delete]
//                                 compare files read from Claude Design with the repo
//   shots [--page <id>] [--board <id>] [--component <Name>] [--only canvas|system]
//                                 screenshots into design/.shots/
//   figma-html [--page <id>] [--board <id>] [--component <Name>] [--zip]
//                                 static HTML per board and component for html.to.design into
//                                 design/.figma/; --zip adds one zip per Figma page
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import {
  REPO, CANVAS_ROOT, CANVASES, SYSTEM_DIR, SYSTEM_ROOT, SYNC_FILE, SHOTS_DIR,
  DS_INSTALL_FILES, DS_INSTALL_DIR, DS_INSTALL_DIRS, canvasOf, toPosix,
} from './lib/paths.js';
import { readCanvas, readCanvasOf, artboardFiles, artboardPath, inspectArtboard } from './lib/canvas.js';
import { componentNames } from './lib/ds.js';
import { normalizeLegacyDatabaseNav } from './lib/artboard.js';
import { checkCatalog } from '../../packages/ui/build.mjs';

const ARTIFACTS = {
  canvas: CANVASES.canvas,
  phone: CANVASES.phone,
  system: { root: SYSTEM_ROOT, dir: SYSTEM_DIR, rootRel: 'design/system' },
};
// Files the Claude Design types serve themselves; never imported or published.
const TYPE_FILES = new Set(['project/support.js']);

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) { args[key] = next; i++; } else args[key] = true;
    } else args._.push(a);
  }
  return args;
}

const read = (f) => fs.readFileSync(f);
const sameBytes = (a, b) => fs.existsSync(a) && fs.existsSync(b) && read(a).equals(read(b));
const normalize = (buf) => buf.toString('utf8').replace(/\r\n/g, '\n');

function git(...args) {
  return execFileSync('git', args, { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
}

function readSync() {
  if (!fs.existsSync(SYNC_FILE)) return {};
  return JSON.parse(fs.readFileSync(SYNC_FILE, 'utf8'));
}

function writeSync(data) {
  fs.writeFileSync(SYNC_FILE, JSON.stringify(data, null, 2) + '\n');
}

function walk(dir, base = dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, base, out);
    else out.push(toPosix(path.relative(base, full)));
  }
  return out;
}

// ---- check ---------------------------------------------------------------

async function check() {
  const errors = [];
  const warnings = [];
  try {
    for (const file of await checkCatalog()) {
      errors.push(file + ': differs from the catalog sources. Run "npm run ui:build".');
    }
  } catch (error) {
    errors.push('KMS Catalog build: ' + error.message);
  }
  let canvas;
  try {
    canvas = readCanvas();
  } catch (err) {
    console.error(`canvas.json: ${err.message}`);
    return 1;
  }
  const files = new Set(artboardFiles());
  const boards = canvas.boards || {};
  // Each canvas lists only its own boards, and each board file lives in the canvas it belongs to (ADR 0055).
  for (const id of Object.keys(CANVASES)) {
    const c = readCanvasOf(id);
    const rel = CANVASES[id].rootRel + '/project/canvas.json';
    const own = new Set(artboardFiles(id));
    const pages = new Set((c.pages || []).map((p) => p.id));
    for (const [file, b] of Object.entries(c.boards || {})) {
      if (canvasOf(file).id !== id) errors.push(`${rel}: board ${file} belongs to the ${canvasOf(file).id} canvas`);
      else if (!own.has(file)) errors.push(`${rel}: board ${file} has no file`);
      if (!pages.has(b.page)) errors.push(`${rel}: board ${file} is on unknown page ${b.page}`);
      if (!(c.order || []).includes(file)) warnings.push(`${rel}: board ${file} is missing from order`);
    }
    for (const file of own) {
      if (canvasOf(file).id !== id) errors.push(`${CANVASES[id].rootRel}/project/${file}: belongs in ${canvasOf(file).rootRel}/project`);
      else if (!(c.boards || {})[file]) errors.push(`${file}: not placed on the canvas (no boards entry in ${rel})`);
    }
  }

  const installed = path.join(DS_INSTALL_DIR, 'components/bundle.js');
  const known = new Set(fs.existsSync(installed) ? componentNames(installed) : []);
  for (const file of files) {
    const info = inspectArtboard(file);
    // The components-first lint applies to screen pages; the style rounds are an archive.
    const current = String((boards[file] || {}).page || '').startsWith('screen-');
    for (const p of info.problems) {
      if (current || !/native <|acts as a control/.test(p)) errors.push(`${file}: ${p}`);
    }
    if (current) for (const w of info.warnings) warnings.push(`${file}: ${w}`);
    for (const name of Object.keys(info.components)) {
      if (!info.loadsBundle) errors.push(`${file}: uses ${name} but does not load ds/kms/components/bundle.js`);
      else if (!known.has(name)) errors.push(`${file}: ${name} is not in the installed design system`);
    }
  }

  for (const dir of DS_INSTALL_DIRS) {
    const drift = DS_INSTALL_FILES.filter((f) => !sameBytes(path.join(SYSTEM_DIR, f), path.join(dir, f)));
    if (drift.length) {
      errors.push(`${toPosix(path.relative(REPO, dir))} differs from design/system/project in ${drift.join(', ')}. `
        + 'Run "npm run design:install-ds" after publishing the design system, or revert the canvas copy.');
    }
  }

  const sources = await screenSources();
  for (const b of legacyDatabaseBoards(sources)) {
    if (b.html !== readLf(artboardPath(b.file))) {
      errors.push(b.file + ': the database sidebar group differs from the fixture. Run "npm run design:build".');
    }
  }

  for (const diff of await generatedDrift(undefined, sources)) {
    errors.push(`${diff.file}: differs from its source ${diff.source}. Edit the source and run "npm run design:build", `
      + 'or remove the board from the source if it is now hand-made.');
  }

  for (const w of warnings) console.warn(`warning: ${w}`);
  for (const e of errors) console.error(`error: ${e}`);
  console.log(`design:check: ${files.size} artboards, ${known.size} components, `
    + `${errors.length} errors, ${warnings.length} warnings`);
  return errors.length ? 1 : 0;
}

// ---- build ---------------------------------------------------------------
// Screen sources in design/canvas/src/screen-NN.js export `page` and `boards()`,
// built with tools/design/lib/artboard.js (ADR 0040).

const SRC_DIR = path.join(CANVAS_ROOT, 'src');
// A checkout may convert line endings; generated boards are compared with LF.
const readLf = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');

async function screenSources(page) {
  if (!fs.existsSync(SRC_DIR)) return [];
  const out = [];
  for (const name of fs.readdirSync(SRC_DIR).filter((f) => /^screen-\d+\.js$/.test(f)).sort()) {
    const mod = await import(pathToFileURL(path.join(SRC_DIR, name)).href);
    if (page && mod.page !== page) continue;
    out.push({ source: `design/canvas/src/${name}`, page: mod.page, boards: mod.boards() });
  }
  return out;
}

function legacyDatabaseBoards(sources, page) {
  const generated = new Set(sources.flatMap((source) => source.boards.map((board) => board.file)));
  return Object.entries(readCanvas().boards).flatMap(([file, entry]) => {
    const target = artboardPath(file);
    if (!entry.page.startsWith('screen-') || (page && entry.page !== page)
      || generated.has(file) || !fs.existsSync(target)) return [];
    const html = readLf(target);
    return [{ file, html: normalizeLegacyDatabaseNav(html) }];
  });
}

async function generatedDrift(page, sources) {
  const drift = [];
  for (const src of sources || await screenSources(page)) {
    for (const b of src.boards) {
      const target = artboardPath(b.file);
      const current = fs.existsSync(target) ? readLf(target) : null;
      if (current !== b.html) drift.push({ file: b.file, source: src.source });
    }
  }
  return drift;
}

async function build(args) {
  if (args.check) {
    const drift = await generatedDrift(args.page);
    for (const d of drift) console.error(`differs: ${d.file} (source ${d.source})`);
    console.log(`design:build --check: ${drift.length} boards differ from their sources`);
    return drift.length ? 1 : 0;
  }
  const sources = await screenSources(args.page);
  const legacy = legacyDatabaseBoards(sources, args.page);
  if (!sources.length && !legacy.length) { console.error('No screen source matches.'); return 1; }
  let written = 0;
  for (const b of [...sources.flatMap((source) => source.boards), ...legacy]) {
    const target = artboardPath(b.file);
    if (fs.existsSync(target) && readLf(target) === b.html) continue;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, b.html);
    console.log('wrote  ' + toPosix(path.relative(REPO, target)));
    written++;
  }
  console.log(`design:build: ${sources.length} screen sources, ${written} boards written. `
    + 'Place new boards in canvas.json, then run design:check.');
  return 0;
}

// ---- install-ds ----------------------------------------------------------

function installDs(args) {
  for (const dir of DS_INSTALL_DIRS) {
    for (const f of DS_INSTALL_FILES) {
      const from = path.join(SYSTEM_DIR, f);
      const to = path.join(dir, f);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      const changed = !sameBytes(from, to);
      fs.copyFileSync(from, to);
      console.log(`${changed ? 'updated' : 'same   '} ${toPosix(path.relative(REPO, to))}`);
    }
  }
  if (args.version) {
    // Targeted edit keeps the rest of each canvas.json byte for byte.
    const now = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
    const re = /("designSystems"\s*:\s*\[[\s\S]*?"copiedAt"\s*:\s*")[^"]*("[\s\S]*?"version"\s*:\s*")[^"]*(")/;
    for (const c of Object.values(CANVASES)) {
      const file = path.join(c.dir, 'canvas.json');
      const text = fs.readFileSync(file, 'utf8');
      if (!re.test(text)) {
        console.error(`${c.rootRel}/project/canvas.json: no designSystems entry with copiedAt and version; update it by hand.`);
        return 1;
      }
      fs.writeFileSync(file, text.replace(re, `$1${now}$2${args.version}$3`));
      console.log(`${c.rootRel}/project/canvas.json: designSystems version ${args.version}, copiedAt ${now}`);
    }
  } else {
    console.log('Pass --version <published design system version> to update designSystems in canvas.json.');
  }
  return 0;
}

// ---- export --------------------------------------------------------------

function exportFiles(args) {
  const which = args._[1];
  const target = ARTIFACTS[which];
  if (!target) { console.error('Usage: export <canvas|phone|system> [--all] [--since <commit>] [--mark <version>]'); return 2; }
  const sync = readSync();
  const rec = sync[which] || {};

  if (args.mark) {
    const dirty = git('status', '--porcelain', '--', target.rootRel);
    if (dirty) console.warn(`warning: ${target.rootRel} has uncommitted changes; the recorded commit does not include them.`);
    sync[which] = {
      ...rec,
      url: typeof args.url === 'string' ? args.url : rec.url,
      version: String(args.mark),
      commit: git('rev-parse', '--short', 'HEAD'),
      publishedAt: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
    };
    writeSync(sync);
    console.log(`design/sync.json: ${which} published as ${sync[which].version} at ${sync[which].commit}`);
    return 0;
  }

  const prefix = target.rootRel + '/project/';
  let changed;
  let deleted = [];
  const since = typeof args.since === 'string' ? args.since : rec.commit;
  if (args.all || !since) {
    changed = walk(target.dir).map((f) => 'project/' + f);
  } else {
    const lines = [
      ...git('diff', '--name-status', since, '--', target.rootRel + '/project').split('\n'),
      ...git('status', '--porcelain', '--untracked-files=all', '--', target.rootRel + '/project').split('\n')
        .map((l) => (l.startsWith('??') ? 'A\t' + l.slice(3) : (l[0] === 'D' || l[1] === 'D' ? 'D\t' : 'M\t') + l.slice(3))),
    ].filter(Boolean);
    const set = new Map();
    for (const line of lines) {
      const parts = line.split('\t');
      const status = parts[0][0];
      const file = (parts[2] || parts[1] || '').trim();
      if (!file.startsWith(prefix)) continue;
      if (status === 'R' && parts[1].startsWith(prefix)) set.set(parts[1].slice(target.rootRel.length + 1), 'D');
      set.set(file.slice(target.rootRel.length + 1), status);
    }
    for (const [file, status] of set) {
      const exists = fs.existsSync(path.join(target.root, file));
      if (status === 'D' && !exists) deleted.push(file);
    }
    changed = [...set.keys()].filter((f) => fs.existsSync(path.join(target.root, f)));
  }
  changed = changed.filter((f) => !TYPE_FILES.has(f));
  changed = changed.sort();
  deleted = deleted.sort();

  console.log(`# ${which}: ${rec.url || '(artifact url not recorded in design/sync.json)'}`);
  console.log(`# since: ${args.all || !since ? 'everything' : since}; last published version: ${rec.version || 'unknown'}`);
  if (!changed.length && !deleted.length) {
    console.log('Nothing to publish.');
    return 0;
  }
  const files = {};
  for (const f of changed) files[f] = f;
  for (const f of deleted) files[f] = null;
  console.log(JSON.stringify({ url: rec.url, root: target.rootRel, files }, null, 2));
  console.log(`# ${changed.length} files, ${deleted.length} removals. Publish with the Artifact tool: url and root as above, "files" as listed.`);
  console.log('# A call takes at most 255 paths: send the boards in several calls and the index with the last.');
  console.log(`# Then commit and run: npm run design:export -- ${which} --mark <published version>`);
  return 0;
}

// ---- import --------------------------------------------------------------

// Line diff by longest common subsequence; repo side "-", incoming side "+".
function lineDiff(a, b, max = 16) {
  const al = a.split('\n'), bl = b.split('\n');
  let start = 0;
  while (start < al.length && start < bl.length && al[start] === bl[start]) start++;
  let ea = al.length, eb = bl.length;
  while (ea > start && eb > start && al[ea - 1] === bl[eb - 1]) { ea--; eb--; }
  const A = al.slice(start, ea), B = bl.slice(start, eb);
  const out = [];
  let total = 0;
  if (A.length * B.length > 4e6) {
    total = A.length + B.length;
    out.push(`  ${start + 1}: ${A.length} lines replaced by ${B.length} lines`);
  } else {
    const n = A.length, m = B.length;
    const L = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
      }
    }
    let i = 0, j = 0;
    const push = (s) => { total++; if (out.length < max) out.push(s); };
    while (i < n || j < m) {
      if (i < n && j < m && A[i] === B[j]) { i++; j++; }
      else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) { push(`  ${start + j + 1}+ ${B[j].slice(0, 140)}`); j++; }
      else { push(`  ${start + i + 1}- ${A[i].slice(0, 140)}`); i++; }
    }
  }
  if (total > out.length) out.push(`  … ${total - out.length} more`);
  return { text: out.join('\n'), total };
}

function importFiles(args) {
  const dir = args._[1];
  const which = args._[2];
  const target = ARTIFACTS[which];
  if (!dir || !target) { console.error('Usage: import <dir> <canvas|phone|system> [--apply] [--delete]'); return 2; }
  const src = path.resolve(dir);
  if (!fs.existsSync(src)) { console.error(`${src} does not exist`); return 2; }
  // Accept either <dir>/project/... or <dir> being the project folder itself.
  const base = fs.existsSync(path.join(src, 'project')) ? src : path.dirname(src);
  const incoming = walk(base).filter((f) => {
    if (TYPE_FILES.has(f)) return false;
    if (!f.startsWith('project/')) { console.warn(`skip   ${f} (outside project/)`); return false; }
    return true;
  });

  let changed = 0, added = 0, same = 0;
  for (const f of incoming) {
    const from = path.join(base, f);
    const to = path.join(target.root, f);
    if (!fs.existsSync(to)) {
      added++;
      console.log(`new    ${f}`);
    } else if (read(from).equals(read(to))) {
      same++;
      continue;
    } else if (normalize(read(from)) === normalize(read(to))) {
      same++;
      console.log(`same   ${f} (line endings only)`);
      continue;
    } else {
      changed++;
      const d = lineDiff(normalize(read(to)), normalize(read(from)));
      console.log(`change ${f} (${d.total} lines)\n${d.text}`);
    }
    if (args.apply) {
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
    }
  }
  const incomingSet = new Set(incoming);
  const missing = walk(target.dir).map((f) => 'project/' + f)
    .filter((f) => !incomingSet.has(f) && !TYPE_FILES.has(f));
  for (const f of missing) {
    console.log(`${args.delete ? 'delete' : 'absent'} ${f}`);
    if (args.apply && args.delete) fs.rmSync(path.join(target.root, f));
  }
  console.log(`import ${which}: ${added} new, ${changed} changed, ${same} same, ${missing.length} not in the import`
    + (missing.length && !args.delete ? ' (kept; pass --delete when the import is a full read)' : ''));
  if (!args.apply && (added || changed || (args.delete && missing.length))) console.log('Dry run. Pass --apply to write.');
  return 0;
}

// ---- shots ---------------------------------------------------------------

async function shots(args) {
  const { startServer } = await import('./server.js');
  const { targets, loadTarget, withBrowser } = await import('./lib/browser.js');
  const list = targets({ page: args.page, board: args.board, component: args.component, only: args.only });
  if (!list.length) { console.error('Nothing matches.'); return 1; }
  const server = await startServer({ live: false });
  let failed = 0;
  try {
    await withBrowser(async (context) => {
      for (const t of list) {
        const file = path.join(SHOTS_DIR, t.kind === 'artboard' ? 'canvas' : 'system', `${t.id}.png`);
        const r = await loadTarget(context, server.url, t, { screenshot: file });
        const problems = r.errors.length + r.failedRequests.length;
        if (problems) failed++;
        console.log(`${problems ? 'issues' : 'ok    '} ${toPosix(path.relative(REPO, file))}`
          + (problems ? ` (${[...r.errors.map((e) => e.message), ...r.failedRequests].join('; ').slice(0, 300)})` : ''));
      }
    });
  } finally {
    await server.close();
  }
  console.log(`${list.length} screenshots, ${failed} with issues`);
  return failed ? 1 : 0;
}

// ---- figma-html ----------------------------------------------------------

async function figmaHtml(args) {
  const { startServer } = await import('./server.js');
  const { withBrowser } = await import('./lib/browser.js');
  const { figmaTargets, exportFigmaHtml, zipFolders, FIGMA_DIR } = await import('./lib/figma-html.js');
  const list = figmaTargets({ page: args.page, board: args.board, component: args.component });
  if (!list.length) { console.error('Nothing matches.'); return 1; }
  const server = await startServer({ live: false });
  let entries;
  try {
    entries = await withBrowser((context) => exportFigmaHtml(context, server.url, list));
  } finally {
    await server.close();
  }
  fs.mkdirSync(FIGMA_DIR, { recursive: true });
  fs.writeFileSync(path.join(FIGMA_DIR, 'manifest.json'), JSON.stringify(entries, null, 2) + '\n');
  const withErrors = entries.filter((e) => e.errors);
  for (const e of withErrors) console.log(`issues ${e.file} (${e.errors} runtime errors)`);
  if (args.zip) for (const z of zipFolders(entries)) console.log(`zip    ${toPosix(path.relative(REPO, z))}`);
  console.log(`${entries.length} files in ${toPosix(path.relative(REPO, FIGMA_DIR))}, ${withErrors.length} with issues`);
  return withErrors.length ? 1 : 0;
}

// ---- main ----------------------------------------------------------------

const args = parseArgs(process.argv.slice(2));
const commands = { check, build, 'install-ds': installDs, export: exportFiles, import: importFiles, shots, 'figma-html': figmaHtml };
const cmd = commands[args._[0]];
if (!cmd) {
  console.error('Commands: check | build | install-ds | export | import | shots | figma-html. See the header of tools/design/cli.js.');
  process.exit(2);
}
Promise.resolve(cmd(args)).then((code) => process.exit(code || 0), (err) => {
  console.error(err && err.stack || err);
  process.exit(1);
});
