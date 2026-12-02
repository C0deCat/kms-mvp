import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const REPO = path.resolve(here, '../../..');
export const TOOLS = path.resolve(here, '..');
export const RUNTIME_DIR = path.join(TOOLS, 'runtime');
export const VIEWER_DIR = path.join(TOOLS, 'viewer');

// Two local canvases mirror the two published ones (ADR 0055): desktop boards in design/canvas/project,
// phone boards in design/canvas-phone/project. Screen sources for both stay in design/canvas/src.
export const CANVAS_ROOT = path.join(REPO, 'design/canvas');
export const CANVAS_DIR = path.join(CANVAS_ROOT, 'project');
export const PHONE_ROOT = path.join(REPO, 'design/canvas-phone');
export const PHONE_DIR = path.join(PHONE_ROOT, 'project');
export const CANVASES = {
  canvas: { id: 'canvas', root: CANVAS_ROOT, dir: CANVAS_DIR, rootRel: 'design/canvas' },
  phone: { id: 'phone', root: PHONE_ROOT, dir: PHONE_DIR, rootRel: 'design/canvas-phone' },
};

// A phone board is an artboard whose file name has a `-Phone` segment (ADR 0053, ADR 0055).
export function isPhoneBoard(file) {
  return /-Phone(?:[-.]|$)/.test(path.posix.basename(String(file)).replace(/\.dc\.html$/, '.'));
}

// The canvas that holds an artboard file.
export function canvasOf(file) {
  return isPhoneBoard(file) ? CANVASES.phone : CANVASES.canvas;
}
export const SYSTEM_ROOT = path.join(REPO, 'design/system');
export const SYSTEM_DIR = path.join(SYSTEM_ROOT, 'project');
export const SYNC_FILE = path.join(REPO, 'design/sync.json');
export const SHOTS_DIR = path.join(REPO, 'design/.shots');

// The four files of the design system that the canvas installs into ds/kms/.
export const DS_INSTALL_FILES = [
  'tokens.json',
  'tokens.css',
  'components/bundle.css',
  'components/bundle.js',
];
export const DS_INSTALL_DIR = path.join(CANVAS_DIR, 'ds/kms');
export const DS_INSTALL_DIRS = Object.values(CANVASES).map((c) => path.join(c.dir, 'ds/kms'));

export function toPosix(p) {
  return p.split(path.sep).join('/');
}

// Resolves a URL path inside a base directory, or null if it escapes it.
export function safeJoin(base, urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  const full = path.resolve(base, '.' + path.posix.normalize('/' + decoded));
  return full === base || full.startsWith(base + path.sep) ? full : null;
}
