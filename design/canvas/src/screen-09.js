// Screen 9 · GM Screen and Group Canvas: a board per session (ADR 0048), the board chat with the TTRPG dice
// extension (ADR 0049, ADR 0052), and the dice block on pages (ADR 0050). Rebuild with `npm run design:build -- --page screen-09`.
import { board, phoneBoard, mount as k, sidebar, databaseNav } from '../../../tools/design/lib/artboard.js';

export const page = 'screen-09';

const to = (stem) => '#artboard-DS-Board-' + stem;
const session = (stem) => '#artboard-DS-Session-' + stem;
const db = (stem) => '#artboard-DS-Database-' + stem;
const button = (label, attrs) => k('Button', attrs, label);

const GM = 'Сессия 14 · экран мастера';
const NEXT_GM = 'Сессия 15 · экран мастера';
const GROUP = 'Карта региона';
const ownerNav = { npc: db('Table'), locations: db('Location'), factions: db('Faction'), sessions: session('Database'), random: db('Random') };
const playerNav = { npc: db('Player'), locations: db('PlayerLocation'), factions: db('PlayerFaction'), sessions: session('Player') };
const gmBoards = [
  { id: 'gm', label: GM, icon: 'lock', href: to('Gm') },
  { id: 'group', label: GROUP, href: to('Group') },
];
const playerBoards = [{ id: 'group', label: GROUP, href: to('Player') }];
const playerShell = (current) => ({ current, account: 'Борис', navLinks: playerNav, boards: playerBoards, width: 1400 });

// A small coastal map, drawn as an image asset (the colours are the image's, not the interface's).
const MAP = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">
<rect width="320" height="200" fill="#dcecf4"/>
<path d="M0 0h190c-10 30 18 46 4 72-14 26-50 22-44 58 5 30 40 34 34 70H0z" fill="#efe6cf"/>
<path d="M150 130c18-6 30 4 44-4" stroke="#7a6a4f" stroke-width="2" fill="none"/>
<path d="M60 40c20 10 40 6 60 20M40 120c24-8 44 2 70-6" stroke="#b9a47c" stroke-width="1.5" fill="none" stroke-dasharray="4 4"/>
<circle cx="120" cy="60" r="5" fill="#0d2c54"/><circle cx="150" cy="130" r="5" fill="#f6511d"/><circle cx="70" cy="150" r="5" fill="#0d2c54"/>
<text x="128" y="56" font-family="Georgia" font-size="11" fill="#1e2430">Вейрмут</text>
<text x="96" y="148" font-family="Georgia" font-size="11" fill="#1e2430">Сев. переправа</text>
<text x="40" y="172" font-family="Georgia" font-size="11" fill="#1e2430">Сторожка</text>
</svg>`);

// ---- Items ----
const gmItems = (selected = false, peeked = false) => [
  { kind: 'text', x: 90, y: 24, w: 600, text: 'Сессия 14 · Северная переправа' },
  { kind: 'note', x: 90, y: 72, w: 260, h: 122, tone: 'amber', text: 'Сцена 1. Смотритель у сторожки ждёт письмо до заката.', author: 'Вика', selected },
  { kind: 'arrow', x: 352, y: 132, x2: 394, y2: 132, label: 'Стрелка от сцены 1 к карточке Илмара' },
  { kind: 'page', x: 400, y: 72, w: 300, selected: peeked, title: 'Илмар Ворс', kindLabel: 'Запись · НПС', icon: 'card', href: to('Peek'), excerpt: 'Смотритель моста. Союзник, ждёт ответ на письмо.' },
  { kind: 'image', x: 90, y: 218, w: 260, src: MAP, alt: 'Карта побережья: Вейрмут, Северная переправа и сторожка', caption: 'Карта побережья.png' },
  { kind: 'page', x: 400, y: 218, w: 300, title: 'Захват (Grappled)', kindLabel: 'Фрагмент PDF · PHB 2024 с. 361', icon: 'pdf', href: '#artboard-DS-PDF-Passage', excerpt: 'Скорость схваченного существа становится 0.' },
  { kind: 'note', x: 400, y: 352, w: 300, h: 84, tone: 'moss', text: 'КС 13 на Проницательность — смотритель лжёт про ход.', author: 'Вика' },
  { kind: 'shape', x: 90, y: 440, w: 130, h: 76, text: 'Мост закрыт до рассвета', shape: 'rect' },
  { kind: 'arrow', x: 222, y: 478, x2: 256, y2: 478, label: 'Стрелка от моста к тайному ходу' },
  { kind: 'shape', x: 262, y: 440, w: 104, h: 76, text: 'Тайный ход', shape: 'ellipse' },
  { kind: 'note', x: 400, y: 456, w: 300, h: 76, tone: 'sky', text: 'Если отряд покажет печать — Илмар просит отнести ответ гильдии.' },
];
const groupItems = (peekTarget = 'GroupPeek', peeked = false) => [
  { kind: 'text', x: 90, y: 24, w: 600, text: 'Побережье · что знает отряд' },
  { kind: 'image', x: 90, y: 72, w: 300, src: MAP, alt: 'Карта побережья: Вейрмут, Северная переправа и сторожка', caption: 'Карта побережья.png' },
  { kind: 'page', x: 420, y: 72, w: 280, title: 'Вейрмут', kindLabel: 'Страница', icon: 'page', href: '#', excerpt: 'Портовый город гильдий.' },
  { kind: 'page', x: 420, y: 206, w: 280, title: 'Илмар Ворс', kindLabel: 'Запись · НПС', icon: 'card', href: to(peekTarget), selected: peeked, excerpt: 'Смотритель моста.' },
  { kind: 'page', x: 420, y: 340, w: 280, title: 'Ночной дозорный', kindLabel: 'Запись · НПС', icon: 'card', href: '#', excerpt: 'Видели у моста ночью.' },
  { kind: 'note', x: 90, y: 330, w: 300, h: 100, tone: 'sky', text: 'Встреча у сторожки на закате. Возьмите письмо из Вейрмута.', author: 'Вика' },
];
// A player sees the same board, with a placeholder where the GM pinned a card the player cannot open (ADR 0048).
const playerItems = (peeked = false) => groupItems('PlayerPeek', peeked).map((it) => (it.title === 'Ночной дозорный' ? { kind: 'hidden', x: it.x, y: it.y, w: it.w } : it));

// ---- Chat ----
const gmChat = [
  { kind: 'event', text: 'Вика создала доску', time: 'вчера, 21:05' },
  { kind: 'text', author: 'Вика', you: true, time: '19:02', text: 'Напомнить себе: Олег опаздывает к началу.' },
  { kind: 'roll', author: 'Вика', you: true, time: '19:31', label: 'Хиты Илмара', expression: '4d8+8', dice: [6, 3, 8, 5], modifier: 8, total: 30 },
  { kind: 'roll', author: 'Вика', you: true, time: '19:42', label: 'Проницательность смотрителя', expression: '1d20+3', dice: [11], modifier: 3, total: 14 },
];
const justRolled = [...gmChat, { kind: 'roll', author: 'Вика', you: true, time: '19:44', label: 'Бросок', expression: '2d20+5', dice: [14, 7], modifier: 5, total: 26 }];
const groupChat = [
  { kind: 'event', text: 'Вика открыла доску группе', time: '18:50' },
  { kind: 'text', author: 'Вика', you: true, time: '19:05', text: 'Карта и известные места — здесь. Броски на скрытность пишите в чат.' },
  { kind: 'roll', author: 'Борис', time: '19:12', label: 'Скрытность', expression: '1d20+6', dice: [9], modifier: 6, total: 15 },
  { kind: 'text', author: 'Олег', time: '19:13', text: 'Я страхую с берега.' },
  { kind: 'roll', author: 'Олег', time: '19:14', label: 'Внимательность', expression: '1d20+2', dice: [18], modifier: 2, total: 20 },
];
const forPlayer = groupChat.map((m) => ({ ...m, you: m.author === 'Борис' }));
const plainChat = [
  { kind: 'text', author: 'Вика', you: true, time: '10:12', text: 'Сюда складываю идеи для ваншота «Маяк».' },
  { kind: 'text', author: 'Аня', time: '10:20', text: 'Добавила две ссылки на референсы.' },
];
const PLOT = 'Схема сюжета';
const createdBoards = [{ id: 'gm15', label: NEXT_GM, icon: 'lock', href: to('Created') }, ...gmBoards];
const plotBoards = [{ id: 'plot', label: PLOT, href: to('Plain') }];
const crumb = (name, plan, title) => [{ text: 'Сессии', href: session('Database') }, { text: name, href: plan }, { text: title }];
const privacyNote = 'Карточки на доске проверяются отдельно: участник без доступа к карточке увидит «Нет доступа к материалу».';
const owner = { name: 'Вика', you: true, level: 'Владелец', fixed: true, hint: 'Создала доску' };

const gm = { title: GM, id: 'gm', base: 'Gm', nav: 'GmNav', chat: 'GmChat', access: 'GmAccess', private: true,
  peek: 'Peek', plan: session('Plan'), crumbs: crumb('Сессия 14', session('Plan'), GM), items: gmItems(), messages: gmChat };
const created = { title: NEXT_GM, id: 'gm15', base: 'Created', nav: 'CreatedNav', chat: 'CreatedChat', access: 'CreatedAccess', private: true,
  plan: session('Empty'), crumbs: crumb('Сессия 15', session('Empty'), NEXT_GM), items: [], messages: [], boards: createdBoards,
  empty: { emptyTitle: 'Доска пуста', emptyDescription: 'Добавьте заметки, карту, карточки НПС или правила. Инструменты — слева.' } };
const group = { title: GROUP, id: 'group', base: 'Group', nav: 'GroupNav', chat: 'GroupChat', access: 'Share', peek: 'GroupPeek',
  audience: 'Вика, Аня, Борис и Олег — все, кто может открыть доску', items: groupItems(), messages: groupChat };
const player = { ...group, base: 'Player', nav: 'PlayerNav', chat: 'PlayerChat', access: undefined, peek: 'PlayerPeek',
  readOnly: true, items: playerItems(), messages: forPlayer, boards: playerBoards };
const plain = { title: PLOT, id: 'plot', base: 'Plain', nav: 'PlainNav', chat: 'NoModule', access: 'PlainAccess',
  audience: 'Вика и Аня — все, кто может открыть доску', messages: plainChat, boards: plotBoards, noModule: true,
  items: [
    { kind: 'text', x: 96, y: 28, w: 300, text: 'Маяк Отлива' },
    { kind: 'note', x: 96, y: 84, w: 220, h: 110, tone: 'amber', text: 'Завязка: маяк погас.', author: 'Вика' },
    { kind: 'arrow', x: 316, y: 140, x2: 386, y2: 140 },
    { kind: 'note', x: 396, y: 84, w: 220, h: 110, tone: 'sky', text: 'Смотритель исчез три дня назад.', author: 'Аня' },
  ] };

function chatPanel(data, state) {
  return k('ChatPanel', { overlay: true, private: data.private, audience: data.private ? 'Видите только вы' : data.audience,
    messages: '{{messages}}', dice: data.noModule ? undefined : '{{dice}}',
    preferenceKey: data.noModule ? undefined : 'weyrmouth/' + (data.readOnly ? 'boris' : 'vika'),
    author: data.readOnly ? 'Борис' : 'Вика', conversationKey: 'screen-09/' + data.id + '/' + (data.readOnly ? 'boris' : 'vika'), closeHref: to(data.base), filter: state.filter,
    draft: state.draft, draftError: state.draftError,
    emptyDescription: data.private ? 'Здесь будут ваши заметки и броски во время игры. Этот чат видите только вы.' : undefined });
}

function accessPanel(data) {
  return k('AccessPanel', { title: 'Доступ к доске «' + data.title + '»', members: '{{members}}', general: '{{general}}',
    closeHref: to(data.base), footer: privacyNote });
}

function recordPeek(data, close) {
  return k('RecordPeek', { layout: 'split', title: 'Илмар Ворс', icon: 'card', save: data.readOnly ? undefined : 'saved',
    breadcrumbs: '{{peekCrumbs}}', expandHref: db(data.readOnly ? 'PlayerRecord' : 'Record'), closeHref: to(close || data.base) },
    k('PropertyList', { items: '{{peekProps}}', editable: !data.readOnly })
    + k('Block', { kind: 'p', content: 'Илмар следит за мостом через Северную переправу. Он пропускает отряд после разговора у сторожки.' }));
}

function boardView(data, stem, label = data.title, state = {}) {
  const overlay = state.overlay;
  const chatOpen = overlay === 'chat';
  const navOpen = overlay === 'nav';
  const accessOpen = overlay === 'access';
  const peekOpen = overlay === 'peek';
  const author = data.readOnly ? 'Борис' : 'Вика';
  const accessLabel = data.private ? 'Только вы' : data.noModule ? 'Вика и Аня' : 'Все участники · могут читать';
  const header = k('PageHeader', {
    layout: 'board', title: data.title, breadcrumbs: data.crumbs ? '{{crumbs}}' : undefined, backHref: data.plan,
    navigationHref: to(navOpen ? data.base : data.nav), navigationOpen: navOpen, save: data.readOnly ? undefined : 'saved',
    menu: false, modeLabel: data.readOnly ? 'Только просмотр' : undefined, access: !!data.access, accessLabel, accessIcon: data.private ? 'lock' : 'users',
    accessHref: data.access ? to(accessOpen ? data.base : data.access) : undefined, accessOpen,
  }, button('Чат', { variant: 'secondary', size: 'sm', icon: 'chat', expanded: chatOpen,
    ariaLabel: chatOpen ? 'Закрыть чат' : 'Открыть чат', href: to(chatOpen ? data.base : data.chat) }));
  const drawer = navOpen ? '<div class="kms-board-drawer">' +
    sidebar(data.id, data.noModule ? 'empty' : 'full', author, false, data.readOnly ? playerNav : ownerNav, data.boards || gmBoards) + '</div>' : '';
  const picker = state.picker ? '<div class="kms-board-picker">' + k('PagePicker', {
    label: 'Добавить на доску', resultsLabel: 'Страницы, записи и файлы', placeholder: 'Название', query: 'Лена',
    items: '{{picked}}', note: '↑ ↓ выбрать · Enter добавить · Esc закрыть',
  }) + '</div>' : '';
  const side = chatOpen ? '<div class="kms-board-chat">' + chatPanel(data, state) + '</div>'
    : accessOpen ? '<div class="kms-board-access">' + accessPanel(data) + '</div>'
    : peekOpen ? '<div class="kms-board-peek">' + recordPeek(data, state.peekClose) + '</div>' : '';
  const content = '<div class="kms-board-view' + (chatOpen ? ' kms-board-view--chat' : '') + (peekOpen ? ' kms-board-view--peek' : '') + '">'
    + '<div class="kms-board-header">' + header + '</div>'
    + k('BoardCanvas', { viewport: true, items: '{{items}}', tool: state.picker ? 'page' : undefined, readOnly: !!data.readOnly,
      ...data.empty })
    + (state.created ? '<div class="kms-board-status">' + k('StatusLine', {}, 'Доска создана.') + '</div>' : '')
    + drawer + picker + side + '</div>';
  const items = state.items || data.items;
  const visibleItems = chatOpen && data.peek ? items.map((item) =>
    item.href === to(data.peek) ? { ...item, href: to(data.peek + 'FromChat') } : item) : items;
  const vals = { crumbs: data.crumbs, items: visibleItems, messages: state.messages || data.messages, dice: state.dice || {},
    ...state.vals };
  return board('DS-Board-' + stem, label, 900, content, vals, { showSidebar: false, width: null, padding: 0 });
}

const privateAccess = { members: [owner], general: { label: 'Остальные участники', level: 'Нет доступа' } };
const sharedAccess = { members: [owner, { name: 'Аня', level: 'Может редактировать' }],
  general: { label: 'Остальные участники', hint: 'Борис, Олег и все, кто присоединится', level: 'Может читать' } };
const plainAccess = { members: sharedAccess.members, general: { label: 'Остальные участники', level: 'Нет доступа' } };
const badRoll = 'Нужен вид NdM+K, например 2d20+5. Укажите от 1 до 100 кубиков, от 2 до 1000 граней и целый модификатор.';

// ---- Dice block on a page ----
const npcCrumbs = [{ text: 'Базы', href: db('Table') }, { text: 'НПС', href: db('Table') }, { text: 'Илмар Ворс' }];
const npcProps = [
  { label: 'Локация', icon: 'relation', value: { kind: 'relation', text: 'Северная переправа' } },
  { label: 'Отношение', icon: 'select', value: { kind: 'select', text: 'Союзник', tone: 'success' } },
  { label: 'КД', icon: 'number', value: '15' },
];
const peek = { peekProps: npcProps, peekCrumbs: [{ text: 'Базы', href: db('Table') }, { text: 'НПС', href: db('Table') }] };
const playerPeek = { ...peek, peekCrumbs: [{ text: 'Базы', href: db('Player') }, { text: 'НПС', href: db('Player') }] };
const npcPage = (inner) => k('PageHeader', { title: 'Илмар Ворс', breadcrumbs: '{{crumbs}}', save: 'saved', accessLabel: 'Вика и Аня', accessIcon: 'users', menu: false })
  + '<div style="max-width: 760px; display: flex; flex-direction: column; gap: 14px">' + k('PropertyList', { items: '{{properties}}' }) + inner + '</div>';
const blockP = (content, extra) => k('Block', { kind: 'p', content, editable: true, ...extra });
const npcVals = (extra) => ({ crumbs: npcCrumbs, properties: npcProps, ...extra });
const hp = { label: 'Хиты Илмара', expression: '4d8+8', last: { dice: [6, 3, 8, 5], modifier: 8, total: 30, author: 'Вика', time: '19:31' },
  history: [{ author: 'Вика', time: '19:31', expression: '4d8+8', total: 30 }, { author: 'Вика', time: '18:02', expression: '4d8+8', total: 25 }, { author: 'Аня', time: 'вчера', expression: '4d8+8', total: 21 }] };
const insight = { label: 'Проницательность', expression: '1d20+3', last: { dice: [11], modifier: 3, total: 14, author: 'Вика', time: '19:42' },
  history: [{ author: 'Вика', time: '19:42', expression: '1d20+3', total: 14 }] };

function desktopBoards() {
  return [
    boardView(created, 'Created', NEXT_GM + ' · создана', { created: true }),
    boardView(created, 'CreatedChat', NEXT_GM + ' · пустой чат', { overlay: 'chat' }),
    boardView(created, 'CreatedAccess', NEXT_GM + ' · настройки доступа', { overlay: 'access', vals: privateAccess }),
    boardView(created, 'CreatedNav', NEXT_GM + ' · навигация', { overlay: 'nav' }),

    boardView(gm, 'Gm'),
    boardView(gm, 'GmNav', GM + ' · навигация', { overlay: 'nav' }),
    boardView(gm, 'GmAccess', GM + ' · настройки доступа', { overlay: 'access', vals: privateAccess }),
    boardView(gm, 'Edit', GM + ' · добавление карточки', { picker: true, items: gmItems(true),
      vals: { picked: [{ title: 'Лена Край', path: 'НПС · Нижний город', icon: 'card' }, { title: 'Ленточный мост', path: 'Локации', icon: 'card' }] } }),
    boardView(gm, 'Peek', GM + ' · карточка в боковом просмотре', { overlay: 'peek', vals: peek, items: gmItems(false, true) }),

    boardView(gm, 'GmChat', GM + ' · чат', { overlay: 'chat' }),
    boardView(gm, 'PeekFromChat', GM + ' · карточка из чата', { overlay: 'peek', vals: peek, items: gmItems(false, true), peekClose: gm.chat }),
    boardView(gm, 'ChatMenu', GM + ' · меню чата', { overlay: 'chat', dice: { menuOpen: true } }),
    boardView(gm, 'DiceOpen', GM + ' · форма броска', { overlay: 'chat', dice: { view: 'temporary' } }),
    boardView(gm, 'DicePinned', GM + ' · форма закреплена', { overlay: 'chat', dice: { view: 'pinned' } }),
    boardView(gm, 'Roll', GM + ' · бросок в чате', { overlay: 'chat', messages: justRolled }),
    boardView(gm, 'RollLog', GM + ' · только броски', { overlay: 'chat', messages: justRolled, filter: 'rolls' }),
    boardView(gm, 'RollError', GM + ' · ошибка в форме броска', { overlay: 'chat',
      dice: { view: 'temporary', expression: 'd0+x', error: badRoll } }),
    boardView(gm, 'RollCommandError', GM + ' · ошибка в команде', { overlay: 'chat', draft: '/roll d0+x', draftError: badRoll }),

    boardView(group, 'Group'),
    boardView(group, 'GroupNav', GROUP + ' · навигация', { overlay: 'nav' }),
    boardView(group, 'Share', GROUP + ' · доступ группе', { overlay: 'access', vals: sharedAccess }),
    boardView(group, 'GroupChat', GROUP + ' · чат', { overlay: 'chat' }),
    boardView(group, 'GroupPeek', GROUP + ' · карточка в боковом просмотре', { overlay: 'peek', vals: peek, items: groupItems('GroupPeek', true) }),
    boardView(group, 'GroupPeekFromChat', GROUP + ' · карточка из чата', { overlay: 'peek', vals: peek, items: groupItems('GroupPeek', true), peekClose: group.chat }),

    boardView(player, 'Player', GROUP + ' · вид игрока'),
    boardView(player, 'PlayerChat', GROUP + ' · чат игрока', { overlay: 'chat' }),
    boardView(player, 'PlayerNav', GROUP + ' · навигация игрока', { overlay: 'nav' }),
    boardView(player, 'PlayerPeek', GROUP + ' · боковой просмотр игрока', { overlay: 'peek', items: playerItems(true),
      vals: playerPeek }),
    boardView(player, 'PlayerPeekFromChat', GROUP + ' · карточка из чата игрока', { overlay: 'peek', vals: playerPeek, items: playerItems(true), peekClose: player.chat }),

    boardView(plain, 'Plain'),
    boardView(plain, 'PlainNav', PLOT + ' · навигация', { overlay: 'nav' }),
    boardView(plain, 'PlainAccess', PLOT + ' · настройки доступа', { overlay: 'access', vals: plainAccess }),
    boardView(plain, 'NoModule', 'Чат без модуля НРИ', { overlay: 'chat' }),

    // Boris follows a link to the GM screen: nothing about the board is shown (US-49).
    board('DS-Board-NoAccess', 'Ссылка на закрытую доску · вид игрока', 900,
      '<div style="display: flex; justify-content: center; padding-top: 96px">'
      + k('AuthCard', { brand: false, icon: 'lock', title: 'Нет доступа к этой доске', description: 'Доска закрыта для вас или удалена. Если она вам нужна, попросите доступ у владельца пространства.' },
        button('На главную', { href: '#artboard-DS-Home-Member' }) + button('Назад', { variant: 'secondary', icon: 'chevronLeft' }))
      + '</div>',
      {}, playerShell('none')),

    // The TTRPG block in the page insert menu (ADR 0050).
    board('DS-Board-DiceInsert', 'Илмар Ворс · вставка броска кубиков', 1240,
      npcPage(blockP('Смотритель моста через Северную переправу.') + k('Block', { kind: 'p', content: '/', editable: true, active: true })
        + '<div style="position: relative; height: 0; z-index: 4"><div style="position: absolute; left: 24px; top: -6px">' + k('InsertMenu', { moduleBlocks: true, focused: '{{lastItem}}' }) + '</div></div>'),
      npcVals({ lastItem: 9 }), { current: 'npc', navLinks: ownerNav, boards: gmBoards, width: 1040 }),

    // Dice blocks on the record page, with results and history.
    board('DS-Board-DiceBlock', 'Илмар Ворс · блоки броска', 1000,
      npcPage(blockP('Смотритель моста через Северную переправу.') + k('DiceBlock', hpAttrs()) + k('DiceBlock', insightAttrs())),
      npcVals({ hp, insight, hpLast: hp.last, hpHistory: hp.history, inLast: insight.last, inHistory: insight.history }),
      { current: 'npc', navLinks: ownerNav, boards: gmBoards, width: 1040 }),

    // Editing a block with an invalid expression.
    board('DS-Board-DiceEdit', 'Илмар Ворс · ошибка в выражении блока', 900,
      npcPage(blockP('Смотритель моста через Северную переправу.')
        + k('DiceBlock', { label: 'Урон копьём', expression: '1d8+', editing: true, error: 'После «+» нужно целое число, например 1d8+3.' })),
      npcVals(), { current: 'npc', navLinks: ownerNav, boards: gmBoards, width: 1040 }),
  ];
}
function hpAttrs() { return { label: hp.label, expression: hp.expression, last: '{{hpLast}}', history: '{{hpHistory}}' }; }
function insightAttrs() { return { label: insight.label, expression: insight.expression, last: '{{inLast}}', history: '{{inHistory}}' }; }

const phoneTo = (stem) => '#artboard-DS-Board-Phone-' + stem;
const phoneSession = (stem = '') => '#artboard-DS-Session-Phone' + (stem ? '-' + stem : '');
const phoneDatabase = (stem) => '#artboard-DS-Database-Phone-' + stem;
const homePhone = '#artboard-DS-Home-Phone';
const workspace = 'Пепел Вейрмута';
const sessionCamera = { x: -68, y: 38, scale: 1 };
const groupCamera = { x: -66, y: 38, scale: 1 };
const playerCamera = { x: -396, y: 32, scale: 1 };
const gmPhone = { ...gm, parent: phoneSession('Plan'), parentLabel: 'К плану сессии', camera: sessionCamera };
const createdPhone = { ...created, parent: phoneSession('Empty'), parentLabel: 'К плану сессии', camera: sessionCamera,
  empty: { emptyTitle: 'Доска создана', emptyDescription: 'Добавляйте элементы на компьютере. На телефоне доступен чат доски.' } };
const groupPhone = { ...group, parent: '#artboard-DS-Home-Phone-Drawer', parentLabel: 'К списку досок', camera: groupCamera };
const playerPhone = { ...player, parent: phoneSession('Player'), parentLabel: 'К плану сессии', camera: playerCamera };
const plainPhone = { ...plain, parent: '#artboard-DS-Home-Phone-Drawer', parentLabel: 'К списку досок', camera: groupCamera };

const sheet = (title, closeHref, content, options = {}) =>
  k('BottomSheet', { title, closeHref, modal: false, ...options }, content);
const actions = (...children) => k('SheetActions', {}, children.join(''));
const toolbar = (data) => k('MobileBar', {
  title: data.title, titleHeading: true, subtitle: workspace, more: false,
  backHref: data.parent, backLabel: data.parentLabel, actions: '{{headerActions}}',
});

function boardItems(data) {
  return data.items.map((item) => {
    if (item.title === 'Илмар Ворс') return { ...item, href: phoneTo(data.peek) };
    if (item.title === 'Захват (Grappled)') return { ...item, href: phoneTo('RulePeek') };
    if (item.title === 'Вейрмут') return { ...item, href: phoneTo(data.readOnly ? 'PlayerPagePeek' : 'GroupPagePeek') };
    if (item.title === 'Ночной дозорный') return { ...item, href: phoneTo('WatchPeek') };
    return item;
  });
}

function phoneChat(data, state) {
  return k('BottomSheet', { label: 'Чат доски', full: true, flush: true, modal: false },
    k('ChatPanel', { layout: 'phone', private: data.private, audience: data.private ? 'Видите только вы' : data.audience,
      messages: '{{messages}}', dice: data.noModule ? undefined : '{{dice}}', author: data.readOnly ? 'Борис' : 'Вика',
      preferenceKey: data.noModule ? undefined : 'weyrmouth/' + (data.readOnly ? 'boris' : 'vika'),
      conversationKey: 'screen-09/phone/' + data.id + '/' + (data.readOnly ? 'boris' : 'vika'),
      closeHref: phoneTo(data.base), filter: state.filter, draft: state.draft, draftError: state.draftError,
      emptyDescription: data.private ? 'Здесь будут ваши заметки и броски. Этот чат видите только вы.' : undefined }));
}

function phoneChatMessages(data, state) {
  const messages = state.messages || data.messages;
  if (!data.peek) return messages;
  const opening = [{ link: 'Открыть карточку «Илмар Ворс»', href: phoneTo(data.peek + 'FromChat') }];
  const entry = { kind: 'text', author: 'Вика', you: !data.readOnly, time: '19:43', text: opening };
  const later = messages.findIndex((message) => /^\d\d:\d\d$/.test(message.time) && message.time > entry.time);
  return later === -1 ? messages.concat(entry) : [...messages.slice(0, later), entry, ...messages.slice(later)];
}

function phoneDrawer(data) {
  const navItem = (icon, label, href, current) => k('NavItem', { icon, label, href, current });
  const player = data.readOnly;
  const boards = player ? [groupPhone] : data.noModule ? [plainPhone] : [gmPhone, groupPhone, ...(data === createdPhone ? [createdPhone] : [])];
  const nav = k('NavGroup', { label: 'Пространство' }, player
    ? navItem('calendar', 'Сессия 14', phoneSession('Player'))
    : navItem('home', 'Главная', homePhone) + navItem('search', 'Поиск', '#artboard-DS-Search-Phone')
      + navItem('chevronDown', 'Сменить пространство', '#artboard-DS-Home-Phone-Switch'));
  return k('MobileDrawer', { modal: false, create: false, closeHref: phoneTo(data.base) },
    k('NavGroup', { label: 'Доски' }, boards.map((entry) => navItem(entry.private ? 'lock' : 'board', entry.title,
      phoneTo(player ? 'Player' : entry.base), entry.id === data.id)).join(''))
    + nav + k('NavGroup', { label: 'Страницы' }, navItem('page', 'Вейрмут', '#artboard-DS-Page-Phone'))
    + databaseNav('', !!player, player
      ? { npc: phoneDatabase('Player'), locations: phoneDatabase('PlayerLocation'), sessions: phoneSession('Player') }
      : { npc: '#artboard-DS-Database-Phone', locations: phoneDatabase('Location'),
        sessions: phoneSession(), random: phoneDatabase('Random') })
    + k('NavGroup', { label: 'Файлы' }, player ? navItem('folder', 'Правила', '#artboard-DS-Files-Phone-Player')
      : navItem('files', 'Все файлы', '#artboard-DS-Files-Phone'))
    + k('SidebarFooter', {}, (player ? navItem('settings', 'Настройки', '#artboard-DS-Settings-Phone-MemberList') : '')
      + k('NavItem', { variant: 'account', label: player ? 'Борис' : 'Вика' })));
}

function phoneBoardInfo(data) {
  const editor = 'Элементы доски можно добавлять и редактировать на компьютере.';
  const reader = 'Вы можете перемещать полотно, менять масштаб и открывать доступные карточки.';
  const audience = data.private ? 'Эту доску видите только вы.' : data.audience + '.';
  return sheet('Только просмотр', phoneTo(data.base), k('Notice', {
    icon: data.private ? 'lock' : 'users', title: 'Доступ к доске', description: audience,
  }) + actions(button('К доске', { href: phoneTo(data.base), variant: 'secondary' })), {
    description: (data.readOnly ? reader + ' У вас доступ на чтение.' : editor) +
      (data.noModule ? ' На телефоне доступен чат.' : ' Чат и броски кубиков доступны на телефоне.'),
  });
}

function phoneBoardView(data, state = {}) {
  const overlay = state.overlay === 'chat' ? phoneChat(data, state)
    : state.overlay === 'nav' ? phoneDrawer(data)
    : state.overlay === 'info' ? phoneBoardInfo(data) : undefined;
  const member = data.readOnly ? 'boris' : 'vika';
  const board = k('BoardCanvas', {
    layout: 'phone', items: '{{items}}', camera: '{{camera}}', cameraKey: state.camera ? undefined : data.id + '/' + member,
    label: 'Доска', modeHref: phoneTo(data.base + 'Info'), startPanOpen: state.pan, ...data.empty,
  });
  const headerActions = [
    { icon: 'chat', label: 'Открыть чат', popup: true, expanded: state.overlay === 'chat', href: phoneTo(data.chat) },
    { icon: 'menu', label: 'Открыть навигацию пространства', popup: true, expanded: state.overlay === 'nav', href: phoneTo(data.nav) },
  ];
  const vals = { items: boardItems(data), camera: state.camera || data.camera, headerActions };
  if (state.overlay === 'chat') {
    vals.messages = phoneChatMessages(data, state);
    if (!data.noModule) vals.dice = state.dice || {};
  }
  return [{ bar: toolbar(data), body: board, overlay, fullViewport: true }, vals];
}

function phonePeek(data, backStem, expandHref) {
  return {
    bar: k('MobileBar', { title: 'Просмотр карточки', more: false, backHref: phoneTo(backStem),
      backLabel: backStem.endsWith('Chat') ? 'К чату' : 'К доске' }),
    body: k('PageHeader', { title: 'Илмар Ворс', access: false, menu: false, meta: 'Запись · НПС' })
      + k('PropertyList', { items: '{{properties}}' })
      + k('Block', { kind: 'p', content: 'Илмар следит за мостом через Северную переправу. Он пропускает отряд после разговора у сторожки.' })
      + button('Открыть запись', { variant: 'secondary', icon: 'externalLink',
        href: expandHref || phoneDatabase(data.readOnly ? 'PlayerRecord' : 'Record') }),
  };
}
function materialPeek(title, meta, excerpt, backStem, openHref) {
  return {
    bar: k('MobileBar', { title: 'Просмотр карточки', more: false, backHref: phoneTo(backStem), backLabel: 'К доске' }),
    body: k('PageHeader', { title, meta, access: false, menu: false }) + k('Block', { kind: 'p', content: excerpt })
      + (openHref ? button('Открыть страницу', { variant: 'secondary', icon: 'externalLink', href: openHref }) : ''),
  };
}

function phoneDicePage(inner, backStem = 'Peek', overlay) {
  return { bar: k('MobileBar', { title: 'Запись НПС', more: false, backHref: phoneTo(backStem), backLabel: 'К карточке' }),
    inertBackdrop: true,
    body: k('PageHeader', { title: 'Илмар Ворс', breadcrumbs: '{{crumbs}}', menu: false, access: false })
      + k('PropertyList', { items: '{{properties}}' }) + blockP('Смотритель моста через Северную переправу.') + inner, overlay };
}
const phoneNpcVals = (extra = {}) => ({
  crumbs: [{ text: 'НПС', href: '#artboard-DS-Database-Phone' }, { text: 'Илмар Ворс' }],
  properties: npcProps, ...extra,
});
const phoneDiceVals = phoneNpcVals({ hpLast: hp.last, hpHistory: hp.history, inLast: insight.last, inHistory: insight.history });
const newBlock = { label: 'Урон копьём', expression: '1d8+3' };
const diceButton = button('Добавить блок', { variant: 'secondary', icon: 'plus', href: phoneTo('DiceInsert') });
const damageBlock = (showImmediately) => k('DiceBlock', { layout: 'phone', ...newBlock, blockKey: 'ilmar/damage',
  editHref: phoneTo('DiceEdit'), onlyIfConfigured: !showImmediately });
const diceBlocks = k('DiceBlock', { layout: 'phone', ...hpAttrs(), blockKey: 'ilmar/hp', editHref: phoneTo('DiceHpEdit') }) +
  k('DiceBlock', { layout: 'phone', ...insightAttrs(), blockKey: 'ilmar/check' });
const diceInsert = sheet('Вставить блок', phoneTo('DiceBlock'),
  k('InsertMenu', { layout: 'phone', moduleBlocks: true, query: 'бросок', focused: '{{moduleIndex}}', diceHref: phoneTo('DiceSetup') }) +
  actions(button('Отменить', { variant: 'secondary', href: phoneTo('DiceBlock') })), { full: true });
const newDiceForm = (cancelTarget, error) => k('DiceBlock', { layout: 'phone', editing: true, ...newBlock, blockKey: 'ilmar/damage',
  expression: error ? '1d8+' : newBlock.expression, error, saveHref: phoneTo('DiceAdded'), cancelHref: phoneTo(cancelTarget) });
const editError = 'После «+» нужно целое число, например 1d8+3.';

function phoneBoards() {
  const pb = (stem, title, height, parts, vals) => phoneBoard('DS-Board-Phone-' + stem, title, height, parts, vals);
  const scene = (data, stem, title, state) => pb(stem, title, 844, ...phoneBoardView(data, state));
  return [
    scene(gmPhone, 'Gm', GM + ' · телефон'),
    scene(gmPhone, 'GmPan', GM + ' · кадр после перемещения', { camera: { x: -374, y: 40, scale: 1 } }),
    scene(gmPhone, 'GmZoom', GM + ' · увеличенный вид', { camera: { x: -84, y: 40, scale: 1.25 } }),
    scene(gmPhone, 'GmPanControls', GM + ' · кнопки перемещения', { pan: true }),
    scene(gmPhone, 'GmInfo', GM + ' · только просмотр', { overlay: 'info' }),
    scene(gmPhone, 'GmNav', GM + ' · навигация', { overlay: 'nav' }),
    scene(createdPhone, 'Created', NEXT_GM + ' · доска создана'),
    scene(createdPhone, 'CreatedInfo', NEXT_GM + ' · только просмотр', { overlay: 'info' }),
    scene(createdPhone, 'CreatedNav', NEXT_GM + ' · навигация', { overlay: 'nav' }),
    scene(createdPhone, 'CreatedChat', NEXT_GM + ' · пустой чат', { overlay: 'chat' }),

    scene(gmPhone, 'GmChat', GM + ' · чат', { overlay: 'chat' }),
    scene(gmPhone, 'ChatMenu', GM + ' · меню чата', { overlay: 'chat', dice: { menuOpen: true } }),
    scene(gmPhone, 'DiceOpen', GM + ' · форма броска', { overlay: 'chat', dice: { view: 'temporary' } }),
    scene(gmPhone, 'DicePinned', GM + ' · форма закреплена', { overlay: 'chat', dice: { view: 'pinned' } }),
    scene(gmPhone, 'Roll', GM + ' · результат броска', { overlay: 'chat', messages: justRolled }),
    scene(gmPhone, 'RollLog', GM + ' · журнал бросков', { overlay: 'chat', filter: 'rolls', messages: justRolled }),
    scene(gmPhone, 'RollError', GM + ' · ошибка в форме броска', { overlay: 'chat', dice: { view: 'temporary', expression: 'd0+x', error: badRoll } }),
    scene(gmPhone, 'RollCommandError', GM + ' · ошибка в команде', { overlay: 'chat', draft: '/roll d0+x', draftError: badRoll }),

    scene(groupPhone, 'Group', GROUP + ' · телефон'),
    scene(groupPhone, 'GroupInfo', GROUP + ' · только просмотр', { overlay: 'info' }),
    scene(groupPhone, 'GroupNav', GROUP + ' · навигация', { overlay: 'nav' }),
    scene(groupPhone, 'GroupChat', GROUP + ' · общий чат', { overlay: 'chat' }),
    scene(playerPhone, 'Player', GROUP + ' · вид игрока'),
    scene(playerPhone, 'PlayerInfo', GROUP + ' · режим игрока', { overlay: 'info' }),
    scene(playerPhone, 'PlayerNav', GROUP + ' · навигация игрока', { overlay: 'nav' }),
    scene(playerPhone, 'PlayerChat', GROUP + ' · чат игрока', { overlay: 'chat' }),
    scene(playerPhone, 'PlayerDice', GROUP + ' · бросок игрока', { overlay: 'chat', dice: { view: 'temporary' } }),
    scene(playerPhone, 'PlayerRollLog', GROUP + ' · журнал игрока', { overlay: 'chat', filter: 'rolls' }),
    scene(plainPhone, 'Plain', PLOT + ' · телефон'),
    scene(plainPhone, 'PlainInfo', PLOT + ' · только просмотр', { overlay: 'info' }),
    scene(plainPhone, 'PlainNav', PLOT + ' · навигация', { overlay: 'nav' }),
    scene(plainPhone, 'NoModule', 'Чат без модуля НРИ · телефон', { overlay: 'chat' }),

    pb('Peek', 'Илмар Ворс · карточка с доски', 844, phonePeek(gmPhone, 'Gm', phoneTo('DiceBlock')), { properties: npcProps }),
    pb('PeekFromChat', 'Илмар Ворс · карточка из личного чата', 844,
      phonePeek(gmPhone, 'GmChat', phoneTo('DiceBlockFromChat')), { properties: npcProps }),
    pb('GroupPeek', 'Илмар Ворс · карточка с общей доски', 844, phonePeek(groupPhone, 'Group'), { properties: npcProps }),
    pb('GroupPeekFromChat', 'Илмар Ворс · карточка из общего чата', 844, phonePeek(groupPhone, 'GroupChat'), { properties: npcProps }),
    pb('PlayerPeek', 'Илмар Ворс · карточка игрока', 844, phonePeek(playerPhone, 'Player'), { properties: npcProps }),
    pb('PlayerPeekFromChat', 'Илмар Ворс · карточка из чата игрока', 844, phonePeek(playerPhone, 'PlayerChat'), { properties: npcProps }),
    pb('GroupPagePeek', 'Вейрмут · страница с доски', 844, materialPeek('Вейрмут', 'Страница', 'Портовый город гильдий.',
      'Group', '#artboard-DS-Page-Phone-Gm'), {}),
    pb('PlayerPagePeek', 'Вейрмут · страница с доски игрока', 844, materialPeek('Вейрмут', 'Страница', 'Портовый город гильдий.',
      'Player', '#artboard-DS-Page-Phone'), {}),
    pb('WatchPeek', 'Ночной дозорный · карточка с доски', 844,
      materialPeek('Ночной дозорный', 'Запись · НПС', 'Видели у моста ночью.', 'Group'), {}),
    pb('RulePeek', 'Захват · фрагмент PDF с доски', 844,
      materialPeek('Захват (Grappled)', 'Фрагмент PDF · PHB 2024 с. 361', 'Скорость схваченного существа становится 0.', 'Gm'), {}),
    pb('NoAccess', 'Закрытая доска · телефон', 844, {
      bar: k('MobileBar', { title: 'Доски', titleHeading: true, backHref: phoneSession('Player'), backLabel: 'К плану сессии', more: false }),
      body: k('Notice', { icon: 'lock', title: 'Нет доступа к этой доске',
        description: 'Доска закрыта для вас или удалена. Если она вам нужна, попросите доступ у владельца пространства.' },
      button('К плану сессии', { variant: 'secondary', href: phoneSession('Player') })),
    }, {}),

    pb('DiceBlock', 'Илмар Ворс · блоки броска на странице', 1097, phoneDicePage(diceButton + damageBlock(false) + diceBlocks), phoneDiceVals),
    pb('DiceBlockFromChat', 'Илмар Ворс · запись из чата', 1033, phoneDicePage(damageBlock(false) + diceBlocks, 'PeekFromChat'), phoneDiceVals),
    pb('DiceInsert', 'Илмар Ворс · вставка броска кубиков', 844,
      phoneDicePage(diceButton + damageBlock(false) + diceBlocks, 'Peek', diceInsert), { ...phoneDiceVals, moduleIndex: 0 }),
    pb('DiceSetup', 'Илмар Ворс · новый блок броска', 844,
      phoneDicePage(newDiceForm('DiceBlock')), phoneNpcVals()),
    pb('DiceAdded', 'Илмар Ворс · блок броска добавлен', 1233,
      phoneDicePage(damageBlock(true) + diceBlocks), phoneDiceVals),
    pb('DiceHpEdit', 'Илмар Ворс · изменение блока хитов', 844,
      phoneDicePage(k('DiceBlock', { layout: 'phone', editing: true, label: hp.label, expression: hp.expression, blockKey: 'ilmar/hp',
        saveHref: phoneTo('DiceBlock'), cancelHref: phoneTo('DiceBlock') })), phoneNpcVals()),
    pb('DiceEdit', 'Илмар Ворс · изменение блока', 844,
      phoneDicePage(newDiceForm('DiceAdded')), phoneNpcVals()),
    pb('DiceEditError', 'Илмар Ворс · неверное выражение блока', 844,
      phoneDicePage(newDiceForm('DiceEdit', editError)), phoneNpcVals()),
  ];
}

export function boards() {
  return [...desktopBoards(), ...phoneBoards()];
}
