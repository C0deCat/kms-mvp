// Design workbench viewer. Routes use the canvas fragments:
//   #page-<id>  #artboard-<file id>  plus  #component-<Name>  #ds-readme  #ds-tokens
const $ = (sel) => document.querySelector(sel);
const state = { canvas: null, ds: null, tab: 'canvas', panel: 'components', filter: '', frame: null };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function load() {
  const [canvas, ds] = await Promise.all([
    fetch('/api/canvas').then((r) => r.json()),
    fetch('/api/ds').then((r) => r.json()),
  ]);
  state.canvas = canvas;
  state.ds = ds;
}

// ---- Navigation tree ---------------------------------------------------

function renderTree() {
  const f = state.filter.toLowerCase();
  const match = (...parts) => !f || parts.some((p) => String(p || '').toLowerCase().includes(f));
  const route = location.hash.slice(1);
  const cur = (r) => (r === route ? ' aria-current="page"' : '');
  let html = '';
  if (state.tab === 'canvas') {
    for (const page of state.canvas.pages) {
      const boards = state.canvas.boards.filter((b) => b.page === page.id && match(b.id, b.title, page.name));
      if (!boards.length && !match(page.name)) continue;
      const open = f || route === 'page-' + page.id || boards.some((b) => route === 'artboard-' + b.id);
      html += `<details${open ? ' open' : ''}><summary>${esc(page.name)}</summary>`;
      html += `<a href="#page-${esc(page.id)}"${cur('page-' + page.id)}>All boards <span class="sub">${boards.length} boards</span></a>`;
      for (const b of boards) {
        html += `<a href="#artboard-${esc(b.id)}"${cur('artboard-' + b.id)}>${esc(b.title || b.id)}<span class="sub${b.exists ? '' : ' warn'}">${esc(b.id)}${b.exists ? '' : ' · missing file'}</span></a>`;
      }
      html += '</details>';
    }
  } else {
    html += `<a class="flat" href="#ds-readme"${cur('ds-readme')}>Overview</a>`;
    html += `<a class="flat" href="#ds-tokens"${cur('ds-tokens')}>Tokens</a>`;
    const groups = new Map();
    for (const c of state.ds.components) {
      if (!match(c.name, c.group)) continue;
      if (!groups.has(c.group)) groups.set(c.group, []);
      groups.get(c.group).push(c);
    }
    for (const [group, list] of [...groups].sort((a, b) => a[0].localeCompare(b[0]))) {
      const open = f || list.some((c) => route === 'component-' + c.name);
      html += `<details${open ? ' open' : ''}><summary>${esc(group)} <span class="badge">${list.length}</span></summary>`;
      for (const c of list) html += `<a href="#component-${esc(c.name)}"${cur('component-' + c.name)}>${esc(c.name)}</a>`;
      html += '</details>';
    }
  }
  $('#tree').innerHTML = html || '<p class="empty" style="padding:8px">Nothing matches.</p>';
  document.querySelectorAll('.tabs [data-tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === state.tab)));
}

// ---- Frames ------------------------------------------------------------

function zoomFor(width) {
  const z = $('#zoom').value;
  if (z !== 'fit') return Number(z);
  const avail = $('#stage').clientWidth - 42;
  return Math.min(1, avail / width);
}

// A frame at its design width, scaled; its height follows the content.
function frame(url, width, height) {
  const wrap = document.createElement('div');
  wrap.className = 'frame-wrap';
  const box = document.createElement('div');
  box.className = 'frame-box';
  const iframe = document.createElement('iframe');
  iframe.src = url;
  iframe.width = width;
  iframe.height = height;
  iframe.title = url;
  box.appendChild(iframe);
  wrap.appendChild(box);
  const apply = () => {
    const z = zoomFor(width);
    box.style.width = width + 'px';
    box.style.height = iframe.height + 'px';
    wrap.style.transform = `scale(${z})`;
    wrap.style.width = width + 'px';
    wrap.style.height = iframe.height * z + 'px';
    wrap.style.marginBottom = -(iframe.height * (1 - z)) + 'px';
  };
  apply();
  iframe.addEventListener('load', () => {
    const win = iframe.contentWindow;
    const done = () => {
      try {
        const doc = win.document;
        doc.addEventListener('click', (event) => {
          if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          const href = event.target.closest('a')?.getAttribute('href');
          if (!href?.startsWith('#artboard-') || !state.canvas.boards.some((board) => board.id === href.slice(10))) return;
          event.preventDefault();
          location.hash = href;
        });
        const h = Math.max(height, doc.documentElement.scrollHeight, doc.body ? doc.body.scrollHeight : 0);
        iframe.height = h;
      } catch { /* cross-origin never happens here */ }
      apply();
      if (state.frame === iframe) renderInspector();
    };
    if (win.__dc) win.__dc.onReady(done); else done();
  });
  state.applyZoom = apply;
  return { wrap, iframe };
}

function setBar(crumbs, openUrl) {
  $('#crumbs').innerHTML = crumbs;
  const open = $('#open');
  if (openUrl) { open.href = openUrl; open.hidden = false; } else open.hidden = true;
}

// ---- Views -------------------------------------------------------------

function showPage(id) {
  const page = state.canvas.pages.find((p) => p.id === id);
  if (!page) return notFound();
  state.tab = 'canvas';
  state.frame = null;
  $('#inspector').hidden = true;
  const boards = state.canvas.boards.filter((b) => b.page === id);
  const notes = state.canvas.notes.filter((n) => n.page === id && n.text);
  setBar(`<strong>${esc(page.name)}</strong><span class="meta">${boards.length} boards · ${esc(id)}</span>`, null);
  const stage = $('#stage');
  stage.innerHTML = '';
  if (notes.length) {
    stage.insertAdjacentHTML('beforeend', '<ul class="notes">' + notes.map((n) => `<li>${esc(n.text)}</li>`).join('') + '</ul>');
  }
  const grid = document.createElement('div');
  grid.className = 'grid';
  for (const b of boards) {
    const scale = 380 / (b.w || 1440);
    const a = document.createElement('a');
    a.className = 'card';
    a.href = '#artboard-' + b.id;
    a.innerHTML = `<div class="thumb"><iframe loading="lazy" tabindex="-1" src="/canvas/${esc(b.file)}" width="${b.w}" height="${b.h}" style="transform:scale(${scale})"></iframe></div>
      <div class="cap">${esc(b.title || b.id)}<small>${esc(b.id)} · ${b.w}×${b.h}</small></div>`;
    grid.appendChild(a);
  }
  stage.appendChild(grid);
}

function showArtboard(id) {
  const b = state.canvas.boards.find((x) => x.id === id);
  if (!b) return notFound();
  state.tab = 'canvas';
  const page = state.canvas.pages.find((p) => p.id === b.page);
  const url = `/canvas/${b.file}`;
  setBar(`<a href="#page-${esc(b.page)}">${esc(page ? page.name : b.page)}</a> / <strong>${esc(b.title || b.id)}</strong><span class="meta">${esc(b.file)} · ${b.w}×${b.h}</span>`, url);
  const { wrap, iframe } = frame(url, b.w || 1440, b.h || 900);
  state.frame = iframe;
  $('#stage').replaceChildren(wrap);
  $('#inspector').hidden = false;
  renderInspector();
}

function showComponent(name) {
  const c = state.ds.components.find((x) => x.name === name);
  if (!c) return notFound();
  state.tab = 'system';
  const url = c.preview ? `/system/${c.preview}` : null;
  setBar(`<a href="#ds-readme">${esc(state.ds.title)}</a> / ${esc(c.group)} / <strong>${esc(c.name)}</strong><span class="meta">card height ${c.height}</span>`, url);
  const stage = $('#stage');
  stage.innerHTML = '';
  if (url) {
    const width = Math.max(600, Math.min(1200, stage.clientWidth - 42));
    const { wrap, iframe } = frame(url, width, c.height);
    state.frame = iframe;
    stage.appendChild(wrap);
    $('#inspector').hidden = false;
  } else {
    state.frame = null;
    $('#inspector').hidden = true;
    stage.insertAdjacentHTML('beforeend', '<p class="empty">This component has no preview.html.</p>');
  }
  if (c.readme) stage.insertAdjacentHTML('beforeend', `<article class="doc">${markdown(c.readme)}</article>`);
  renderInspector();
}

function showReadme() {
  state.tab = 'system';
  state.frame = null;
  $('#inspector').hidden = true;
  const lc = state.ds.lastChange;
  setBar(`<strong>${esc(state.ds.title)}</strong><span class="meta">${state.ds.components.length} components${lc ? ' · last change ' + esc(lc.at) : ''}</span>`, null);
  $('#stage').innerHTML = `<article class="doc">${markdown(state.ds.readme)}</article>`;
}

function showTokens() {
  state.tab = 'system';
  state.frame = null;
  $('#inspector').hidden = true;
  const t = state.ds.tokens;
  setBar(`<a href="#ds-readme">${esc(state.ds.title)}</a> / <strong>Tokens</strong><span class="meta">tokens.json v${esc(t.version)}</span>`, '/system/tokens.json');
  const rows = (list, sample) => list.map((x) => `<tr><td>${sample(x)}</td><td class="name">${esc(x.name)}</td><td class="name">${esc(x.value)}</td><td>${esc(x.usage || '')}</td></tr>`).join('');
  const head = '<tr><th></th><th>Token</th><th>Value</th><th>Usage</th></tr>';
  let html = '';
  html += `<h2>Color</h2><table class="tokens">${head}${rows(t.color.tokens, (x) => `<div class="swatch" style="background:${esc(x.value)}"></div>`)}</table>`;
  html += `<h2>Spacing</h2><table class="tokens">${head}${rows(t.spacing.tokens, (x) => `<div class="bar-sample" style="width:${esc(x.value)}"></div>`)}</table>`;
  html += `<h2>Radius</h2><table class="tokens">${head}${rows(t.radius.tokens, (x) => `<div class="box-sample" style="border-radius:${esc(x.value)}"></div>`)}</table>`;
  html += `<h2>Shadow</h2><table class="tokens">${head}${rows(t.shadow.tokens, (x) => `<div class="box-sample" style="box-shadow:${esc(x.value)}"></div>`)}</table>`;
  html += '<h2>Type</h2>';
  for (const g of t.type.groups || []) {
    const family = t.type.families[g.family] || 'inherit';
    html += `<h3>${esc(g.name)} <span class="meta">${esc(g.family)}</span></h3><table class="tokens"><tr><th>Sample</th><th>Token</th><th>Spec</th><th>Usage</th></tr>`;
    for (const s of g.styles || []) {
      const css = `font-family:${family};font-size:${s.fontSize};line-height:${s.lineHeight};font-weight:${s.fontWeight || 400};letter-spacing:${s.letterSpacing || 'normal'}`;
      html += `<tr><td style="${esc(css)};background:#fffdf8;color:#1e2430">${esc(s.sample || s.name)}</td><td class="name">${esc(s.name)}</td><td class="name">${esc(s.fontSize)} / ${esc(s.lineHeight)} · ${esc(s.fontWeight || 400)}</td><td>${esc(s.usage || '')}</td></tr>`;
    }
    html += '</table>';
  }
  $('#stage').innerHTML = html;
}

function notFound() {
  setBar('<strong>Not found</strong>', null);
  $('#stage').innerHTML = `<p class="empty">Nothing at ${esc(location.hash)}.</p>`;
  $('#inspector').hidden = true;
}

// ---- Inspector ---------------------------------------------------------

function fmtValue(v) {
  if (v === true || v === false || v == null || typeof v === 'number') return String(v);
  if (typeof v === 'string') return JSON.stringify(v.length > 80 ? v.slice(0, 80) + '…' : v);
  if (typeof v === 'function') return 'ƒ';
  if (Array.isArray(v)) return `[${v.length}]`;
  return '{' + Object.keys(v).slice(0, 4).join(', ') + (Object.keys(v).length > 4 ? ', …' : '') + '}';
}

function treeHtml(nodes, depth = 0) {
  return nodes.map((n) => {
    const open = depth < 2 ? ' open' : '';
    if (n.kind === 'component') {
      const props = Object.entries(n.props || {}).map(([k, p]) => `<div><b>${esc(k)}</b>=${esc(fmtValue(p.value))}${p.bound ? ` <span class="kind">${esc(p.bound)}</span>` : ''}</div>`).join('');
      const label = `<span class="cname">${esc(n.name)}</span> <span class="kind">:${n.line}</span>`;
      if (!n.children.length) return `<div style="margin-left:10px">${label}${props ? `<div class="props">${props}</div>` : ''}</div>`;
      return `<details${open}><summary>${label}</summary>${props ? `<div class="props">${props}</div>` : ''}${treeHtml(n.children, depth + 1)}</details>`;
    }
    const label = n.kind === 'for'
      ? `<span class="kind">sc-for ${esc(n.expr)} as ${esc(n.as)} · ${n.count} items (first shown)</span>`
      : `<span class="kind">sc-if ${esc(n.expr)} → ${n.value}</span>`;
    return `<details${open}><summary>${label}</summary>${treeHtml(n.children, depth + 1)}</details>`;
  }).join('');
}

function renderInspector() {
  const panel = $('#panel');
  document.querySelectorAll('.inspector [data-panel]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.panel === state.panel)));
  let dc = null;
  try { dc = state.frame && state.frame.contentWindow && state.frame.contentWindow.__dc; } catch { dc = null; }
  const errs = dc ? dc.errors : [];
  const badge = $('#errcount');
  badge.textContent = errs.length;
  badge.className = 'badge' + (errs.length ? ' bad' : '');
  if (!dc || !dc.ready) { panel.innerHTML = '<p class="empty">Loading…</p>'; return; }
  if (state.panel === 'components') {
    panel.innerHTML = dc.tree ? (treeHtml(dc.tree) || '<p class="empty">No components.</p>')
      : '<p class="empty">Component previews have no template tree. See the README below the preview.</p>';
  } else if (state.panel === 'data') {
    panel.innerHTML = dc.vals ? `<pre>${esc(JSON.stringify(dc.vals, (k, v) => (typeof v === 'function' ? 'ƒ' : v), 2))}</pre>`
      : '<p class="empty">No renderVals() data.</p>';
  } else {
    panel.innerHTML = errs.length
      ? errs.map((e) => `<div class="err"><b>${esc(e.kind)}</b> ${esc(e.message)}</div>`).join('')
      : '<p class="ok">No errors.</p>';
  }
}

// ---- Markdown (headings, lists, paragraphs, code, bold, links) ----------

function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}

function markdown(md) {
  const out = [];
  let list = null, para = [];
  const flush = () => {
    if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; }
    if (list) { out.push(`<ul>${list.map((i) => `<li>${inline(i)}</li>`).join('')}</ul>`); list = null; }
  };
  for (const line of String(md || '').split(/\r?\n/)) {
    const hm = /^(#{1,4})\s+(.*)$/.exec(line);
    const lm = /^\s*[-*]\s+(.*)$/.exec(line);
    if (hm) { flush(); out.push(`<h${hm[1].length + 1}>${inline(hm[2])}</h${hm[1].length + 1}>`); }
    else if (lm) { if (para.length) flush(); (list ||= []).push(lm[1]); }
    else if (!line.trim()) flush();
    else if (list) list[list.length - 1] += ' ' + line.trim();
    else para.push(line.trim());
  }
  flush();
  return out.join('\n');
}

// ---- Routing and events -------------------------------------------------

function route() {
  const r = location.hash.slice(1);
  if (r.startsWith('page-')) showPage(r.slice(5));
  else if (r.startsWith('artboard-')) showArtboard(r.slice(9));
  else if (r.startsWith('component-')) showComponent(r.slice(10));
  else if (r === 'ds-readme') showReadme();
  else if (r === 'ds-tokens') showTokens();
  else {
    const launch = state.canvas.launch && state.canvas.launch.page;
    location.replace('#page-' + (launch || state.canvas.pages[0].id));
    return;
  }
  renderTree();
}

document.querySelectorAll('.tabs [data-tab]').forEach((b) => b.addEventListener('click', () => {
  state.tab = b.dataset.tab;
  renderTree();
}));
document.querySelectorAll('.inspector [data-panel]').forEach((b) => b.addEventListener('click', () => {
  state.panel = b.dataset.panel;
  renderInspector();
}));
$('#filter').addEventListener('input', (e) => { state.filter = e.target.value; renderTree(); });
$('#zoom').addEventListener('change', () => state.applyZoom && state.applyZoom());
$('#reload').addEventListener('click', () => { if (state.frame) state.frame.contentWindow.location.reload(); else route(); });
window.addEventListener('resize', () => state.applyZoom && state.applyZoom());
window.addEventListener('hashchange', route);

// Frames reload themselves on change; the viewer refreshes its indexes.
const events = new EventSource('/__dc/events');
events.addEventListener('open', () => $('#live').classList.add('on'));
events.addEventListener('error', () => $('#live').classList.remove('on'));
events.addEventListener('change', async (e) => {
  const files = JSON.parse(e.data);
  await load();
  renderTree();
  if (!state.frame && files.some((f) => /canvas\.json|tokens\.json|README\.md|design-system\.json/.test(f))) route();
});

load().then(route).catch((err) => {
  $('#stage').innerHTML = `<pre>${esc(err.stack || err)}</pre>`;
});
