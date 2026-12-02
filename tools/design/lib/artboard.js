// Shared shell for generated artboards (ADR 0040).
// A screen source in design/canvas/src/screen-NN.js describes its boards with `board()`;
// `npm run design:build` writes them to design/canvas/project/ and `design:check` compares them.

const HEAD = `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>%TITLE%</title>
<script src="./support.js">
</script>
<link rel="stylesheet" href="ds/kms/tokens.css">
<link rel="stylesheet" href="ds/kms/components/bundle.css">
<script src="ds/kms/components/bundle.js">
</script>
</head>
<body>
<x-dc>
<helmet>
<style>
body{margin:0;background:var(--ground)}
</style>
</helmet>
<x-import component-from-global-scope="Kms.Root">
<div style="min-height: 100vh; display: flex; flex-wrap: wrap; background: var(--ground)">
`;

// Layout snippets shared by screen sources.
export const CARD = 'style="display: flex; flex-direction: column; gap: 16px; padding: 24px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-card)"';
export const ROW = 'style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px"';
export const H2 = 'style="margin: 0; font: 600 19px/1.3 var(--font-serif)"';
export const NOTE = 'style="margin: 0; font-size: 14px; color: var(--ink-muted)"';

function nav(icon, label, { count, indent, current, href } = {}) {
  let a = `icon="${icon}" label="${label}"`;
  if (count !== undefined) a += ` count="${count}"`;
  if (href) a += ' href="' + htmlAttribute(href) + '"';
  if (indent) a += ' indent="{{yes}}"';
  if (current) a += ' current="{{yes}}"';
  return `      <x-import component-from-global-scope="Kms.NavItem" ${a}></x-import>\n`;
}

const DATABASES = [
  { id: 'npc', label: 'НПС', ownerCount: 48, playerCount: 31 },
  { id: 'locations', label: 'Локации', ownerCount: 31, playerCount: 22 },
  { id: 'factions', label: 'Фракции' },
  { id: 'sessions', label: 'Сессии', ownerCount: 14, playerCount: 14 },
  { id: 'random', label: 'Случайные встречи' },
];

export function databaseNav(current, player = false, links = {}) {
  let group = '    <x-import component-from-global-scope="Kms.NavGroup" label="Базы">\n';
  for (const { id, label, ownerCount, playerCount } of DATABASES) {
    group += nav('database', label, { count: player ? playerCount : ownerCount, current: current === id, href: links[id] });
  }
  return group + '    </x-import>\n';
}

// Preserve the hand-authored navigation around the shared database group.
export function normalizeLegacyDatabaseNav(html) {
  return html.replace(/^    <x-import component-from-global-scope="Kms.NavGroup" label="Базы">\n[\s\S]*?^    <\/x-import>\n/gm, (group) => {
    const active = group.split('\n').find((line) => line.includes(' current='));
    const current = DATABASES.find(({ label }) => active?.includes('label="' + label + '"'))?.id;
    const player = /label="(?:NPC|НПС)" count="31"/.test(group);
    return databaseNav(current, player);
  });
}

// The «Доски» group: the boards the member can open (screen 9 passes them; other screens leave it out).
function boardsNav(current, boards) {
  let group = '    <x-import component-from-global-scope="Kms.NavGroup" label="Доски">\n';
  for (const b of boards) group += nav(b.icon || 'board', b.label, { current: current === b.id, href: b.href });
  return group + '    </x-import>\n';
}

// The one sidebar fixture of the campaign workspace. `state`:
// full (campaign with files), imported (right after the Notion import), empty (new workspace).
export function sidebar(current, state = 'full', account = 'Вика', accountMenu = false, navLinks, boards) {
  let s = '  <x-import component-from-global-scope="Kms.Sidebar" style="flex: none; align-self: stretch">\n';
  s += nav('home', 'Главная', { current: current === 'home' });
  if (state === 'full' || state === 'imported') {
    s += '    <x-import component-from-global-scope="Kms.NavGroup" label="Страницы">\n';
    for (const p of ['Мир Вейрмута', 'Хроника кампании', 'Правила']) s += nav('page', p);
    s += '    </x-import>\n';
    s += databaseNav(current, account === 'Борис', navLinks);
    // Screen 9 passes the boards the member can open; other screens keep the group out.
    if (boards) s += boardsNav(current, boards);
    s += '    <x-import component-from-global-scope="Kms.NavGroup" label="Файлы">\n';
    s += nav('files', 'Все файлы', { count: state === 'imported' ? 6 : 9, current: current === 'files' });
    s += nav('folder', 'Правила', { count: 4, indent: true, current: current === 'rules' });
    s += nav('folder', 'Карты', { count: 2, indent: true, current: current === 'maps' });
    if (state !== 'imported') s += nav('folder', 'Аудиозаписи', { count: 3, indent: true, current: current === 'audio' });
    s += '    </x-import>\n';
  } else {
    if (boards) s += boardsNav(current, boards);
    s += '    <x-import component-from-global-scope="Kms.NavGroup" label="Файлы">\n';
    s += nav('files', 'Все файлы', { count: 0 });
    s += '    </x-import>\n';
  }
  s += `    <x-import component-from-global-scope="Kms.SidebarFooter">
      <x-import component-from-global-scope="Kms.NavItem" as="button" icon="settings" label="Настройки" aria-label="Настройки пространства"${current === 'settings' ? ' current="{{yes}}"' : ''}></x-import>
      <x-import component-from-global-scope="Kms.NavItem" variant="account" label="${account}"${accountMenu ? ' expanded="{{yes}}"' : ''}></x-import>${accountMenu ? '\n      <x-import component-from-global-scope="Kms.AccountMenu" name="' + account + '" email="vika@example.test" docked="{{yes}}"></x-import>' : ''}
    </x-import>
  </x-import>
`;
  return s;
}

const htmlAttribute = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function mount(name, attrs = {}, children = '') {
  const props = Object.entries(attrs).filter(([, value]) => value !== undefined && value !== null).map(([key, value]) => {
    const attr = key.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase());
    const text = typeof value === 'boolean' ? (value ? '{{yes}}' : '{{no}}') : htmlAttribute(value);
    return ' ' + attr + '="' + text + '"';
  }).join('');
  return '\n    <x-import component-from-global-scope="Kms.' + name + '"' + props + '>' + (children ?? '') + '</x-import>\n';
}

const strip = (s) => s.replace(/^\n+|\n+$/g, '');

// Returns { file, html } for one full-page artboard. `height` is the board's preview height:
// keep it equal to the rendered page so nothing is cut off.
export function board(name, title, height, body, vals, { current, state = 'full', width = 880, account = 'Вика', accountMenu = false, showSidebar = true, navLinks, aside, sidebarHtml, padding: pad, boards } = {}) {
  const all = Object.assign({ yes: true, no: false }, vals);
  let html = HEAD.replace('%TITLE%', title);
  // `sidebarHtml` replaces the shared fixture when a screen keeps its own navigation (screen 1 home); `padding` overrides the main padding.
  if (showSidebar) html += sidebarHtml ?? sidebar(current, state, account, accountMenu, navLinks, boards);
  const padding = pad !== undefined ? '; padding: ' + pad : !showSidebar ? '' : aside ? '; padding: 40px 32px 56px 40px' : '; padding: 40px clamp(20px, 4vw, 56px) 56px clamp(48px, 6vw, 96px)';
  // With an aside (the half-screen record peek, ADR 0046) main and aside share the space beside the sidebar.
  html += '  <main style="' + (aside ? 'flex: 1 1 0; min-width: 420px' : 'flex: 999 1 560px; min-width: 0') + '; box-sizing: border-box' + padding + '">\n';
  const measure = width === null ? '' : `max-width: ${width}px; `;
  html += `  <div style="${measure}display: flex; flex-direction: column; gap: 24px">\n`;
  html += strip(body) + '\n';
  html += '  </div>\n  </main>\n' + (aside ? strip(aside) + '\n' : '') + '</div>\n</x-import>\n</x-dc>\n';
  html += `<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":${height}}}'>\n`;
  html += 'class Component extends DCLogic {\n  renderVals() {\n    return ' + JSON.stringify(all, null, 2).replace(/\n/g, '\n    ') + ';\n  }\n}\n</script>\n</body>\n</html>\n';
  return { file: name + '.dc.html', html };
}

// Returns { file, html } for one phone artboard at 390 px (ADR 0053). `bar` is the MobileBar markup,
// `overlay` a drawer, sheet or keyboard bar over the screen. With an overlay the board is one screen tall
// and its content is clipped, as on a phone; `height` is then 844.
// `scroll` shows the page scrolled down by that many pixels under the bar, as when the keyboard or a sheet is open.
// `fullViewport` gives a spatial canvas the area under the bar and makes its backdrop inert when a sheet is open.
export function phoneBoard(name, title, height, { bar = '', body = '', overlay = '', after = '', scroll = 0, fullViewport = false, inertBackdrop = false, flushBody = false }, vals) {
  const all = Object.assign({ yes: true, no: false }, vals);
  let html = HEAD.replace('%TITLE%', title);
  if (fullViewport) html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">');
  html += '  <div class="kms-phone" style="position: relative; flex: 1 1 100%; min-width: 0; display: flex; flex-direction: column; '
    + (fullViewport ? 'height: 100dvh; overflow: clip' : overlay ? 'height: 100vh; overflow: hidden' : 'min-height: 100vh') + '">\n';
  const backdrop = fullViewport || (overlay && inertBackdrop);
  if (backdrop) html += '  <x-import component-from-global-scope="Kms.Root" class-name="kms-phone-board__backdrop"'
    + (overlay ? ' inert="{{yes}}"' : '') + '>\n';
  if (bar) html += strip(bar) + '\n';
  html += fullViewport
    ? '  <main style="display: flex; flex: 1 1 0; min-height: 0; min-width: 0">\n'
    : scroll
    ? '  <main style="flex: 1 1 0; min-height: 0; overflow: hidden; box-sizing: border-box; padding: 20px 16px 40px">\n'
    : '  <main style="flex: 1 0 auto; box-sizing: border-box' + (flushBody ? '' : '; padding: 20px 16px 40px') + '">\n';
  if (!fullViewport) html += '  <div style="display: flex; flex-direction: column; gap: 20px' + (scroll ? '; margin-top: -' + scroll + 'px' : '') + '">\n';
  html += strip(body) + '\n';
  if (!fullViewport) html += '  </div>\n';
  html += '  </main>\n';
  if (backdrop) html += '  </x-import>\n';
  if (after) html += strip(after) + '\n';
  if (overlay) html += strip(overlay) + '\n';
  html += '  </div>\n</div>\n</x-import>\n</x-dc>\n';
  html += `<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":390,"height":${height}}}'>\n`;
  html += 'class Component extends DCLogic {\n  renderVals() {\n    return ' + JSON.stringify(all, null, 2).replace(/\n/g, '\n    ') + ';\n  }\n}\n</script>\n</body>\n</html>\n';
  return { file: name + '.dc.html', html };
}
