import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const REPO = path.resolve(here, '../../..');
export const TOOLS = path.resolve(here, '..');
export const RUNTIME_DIR = path.join(TOOLS, 'runtime');
export const VIEWER_DIR = path.join(TOOLS, 'viewer');

export const CANVAS_ROOT = path.join(REPO, 'design/canvas');
export const CANVAS_DIR = path.join(CANVAS_ROOT, 'project');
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

export function toPosix(p) {
  return p.split(path.sep).join('/');
}

// Resolves a URL path inside a base directory, or null if it escapes it.
export function safeJoin(base, urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  const full = path.resolve(base, '.' + path.posix.normalize('/' + decoded));
  return full === base || full.startsWith(base + path.sep) ? full : null;
}
