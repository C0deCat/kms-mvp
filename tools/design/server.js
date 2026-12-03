// Local design workbench server.
//   /                viewer
//   /canvas/*        design/canvas/project and design/canvas-phone/project (ADR 0055), artboards rendered by the local runtime
//   /system/*        design/system/project, component previews with React and the bundle
//   /api/canvas      canvas index      /api/ds   design system index
//   /__dc/*          runtime files and the live reload event stream
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSync } from 'esbuild';
import {
  REPO, RUNTIME_DIR, VIEWER_DIR, CANVAS_DIR, PHONE_DIR, SYSTEM_DIR, canvasOf, safeJoin, toPosix,
} from './lib/paths.js';
import { canvasIndex } from './lib/canvas.js';
import { dsIndex } from './lib/ds.js';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
};

let reactGlobal;

function readReact() {
  reactGlobal ??= buildSync({
    stdin: {
      contents: [
        'import * as React from "react";',
        'import * as ReactDOM from "react-dom";',
        'import { createRoot, hydrateRoot } from "react-dom/client";',
        'window.React = React;',
        'window.ReactDOM = { ...ReactDOM, createRoot, hydrateRoot };',
      ].join("\n"),
      resolveDir: REPO,
    },
    define: { "process.env.NODE_ENV": '"production"' },
    bundle: true,
    minify: true,
    format: "iife",
    write: false,
  }).outputFiles[0].text;
  return reactGlobal;
}

// support.js for artboards: probe, React, ReactDOM, then the runtime module.
function supportScript() {
  return [
    'window.__dcMode = "artboard";',
    fs.readFileSync(path.join(RUNTIME_DIR, 'probe.js'), 'utf8'),
    readReact(),
    'import("/__dc/dc-runtime.js").catch(function (e) { window.__dc.error("runtime", "Runtime failed to load: " + e.message); window.__dc.markReady(); });',
  ].join('\n;\n');
}

// What the design system host adds before a component preview runs.
function previewHead() {
  return [
    '<!doctype html>',
    '<meta charset="utf-8">',
    '<script>window.__dcMode = "preview";</script>',
    '<script src="/__dc/probe.js"></script>',
    '<script src="/__dc/react.js"></script>',
    '<link rel="stylesheet" href="/system/tokens.css">',
    '<link rel="stylesheet" href="/system/components/bundle.css">',
    '<script src="/system/components/bundle.js"></script>',
  ].join('\n');
}

const RELOAD_TAG = '<script src="/__dc/reload.js"></script>';

function injectReload(html) {
  return /<\/body>/i.test(html) ? html.replace(/<\/body>/i, RELOAD_TAG + '</body>') : html + RELOAD_TAG;
}

function send(res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

function sendJson(res, data) {
  send(res, 200, JSON.stringify(data), TYPES['.json']);
}

function serveFile(res, file, transform) {
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, 'Not found');
    const ext = path.extname(file).toLowerCase();
    const type = TYPES[ext] || 'application/octet-stream';
    if (transform && ext === '.html') return send(res, 200, transform(data.toString('utf8')), type);
    send(res, 200, data, type);
  });
}

export function createServer({ live = true } = {}) {
  const clients = new Set();
  const watchers = [];

  if (live) {
    let timer = null;
    const changed = new Set();
    const notify = (root) => (event, name) => {
      if (!name) return;
      changed.add(toPosix(path.join(path.relative(REPO, root), String(name))));
      clearTimeout(timer);
      timer = setTimeout(() => {
        const payload = JSON.stringify([...changed]);
        changed.clear();
        for (const res of clients) res.write(`event: change\ndata: ${payload}\n\n`);
      }, 120);
    };
    for (const root of [CANVAS_DIR, PHONE_DIR, SYSTEM_DIR]) {
      try {
        watchers.push(fs.watch(root, { recursive: true }, notify(root)));
      } catch (err) {
        console.warn(`Live reload is off for ${root}: ${err.message}`);
      }
    }
  }

  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const p = url.pathname;
    try {
      if (p === '/' || p === '/index.html') return serveFile(res, path.join(VIEWER_DIR, 'index.html'));
      if (p.startsWith('/viewer/')) {
        const file = safeJoin(VIEWER_DIR, p.slice('/viewer/'.length));
        return file ? serveFile(res, file) : send(res, 403, 'Forbidden');
      }
      if (p === '/api/canvas') return sendJson(res, canvasIndex());
      if (p === '/api/ds') return sendJson(res, dsIndex());
      if (p === '/__dc/events') {
        res.writeHead(200, {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-store',
          Connection: 'keep-alive',
        });
        res.write('retry: 1000\n\n');
        clients.add(res);
        req.on('close', () => clients.delete(res));
        return;
      }
      if (p === '/__dc/react.js') return send(res, 200, readReact(), TYPES['.js']);
      if (p.startsWith('/__dc/')) {
        const file = safeJoin(RUNTIME_DIR, p.slice('/__dc/'.length));
        return file ? serveFile(res, file) : send(res, 403, 'Forbidden');
      }
      if (p.startsWith('/canvas/')) {
        const rel = p.slice('/canvas/'.length);
        if (rel === 'support.js') return send(res, 200, supportScript(), TYPES['.js']);
        // Board names are unique across the two canvases, so one URL space serves both.
        const file = safeJoin(rel.endsWith('.dc.html') && !rel.includes('/') ? canvasOf(rel).dir : CANVAS_DIR, rel);
        return file ? serveFile(res, file, injectReload) : send(res, 403, 'Forbidden');
      }
      if (p.startsWith('/system/')) {
        const rel = p.slice('/system/'.length);
        const file = safeJoin(SYSTEM_DIR, rel);
        if (!file) return send(res, 403, 'Forbidden');
        const isPreview = /^components\/[^/]+\/preview\.html$/.test(rel);
        return serveFile(res, file, (html) => injectReload(isPreview ? previewHead() + '\n' + html : html));
      }
      send(res, 404, 'Not found');
    } catch (err) {
      send(res, 500, String(err && err.stack || err));
    }
  });

  server.on('close', () => {
    for (const w of watchers) w.close();
    for (const res of clients) res.end();
  });
  return server;
}

// Starts the server; resolves with its URL and a close function.
export function startServer({ port = 0, host = '127.0.0.1', live = true } = {}) {
  const server = createServer({ live });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => {
      const { port: actual } = server.address();
      resolve({
        url: `http://localhost:${actual}`,
        server,
        close: () => new Promise((done) => {
          server.closeAllConnections?.();
          server.close(() => done());
        }),
      });
    });
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 8791);
  const live = process.env.DC_LIVE !== '0';
  startServer({ port, live }).then(({ url }) => {
    console.log(`Design workbench: ${url}`);
  }).catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
