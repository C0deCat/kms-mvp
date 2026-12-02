// Screen 9 · GM Screen and Group Canvas: a board per session (ADR 0048), the board chat with the TTRPG dice
// extension (ADR 0049), and the dice block on pages (ADR 0050). Rebuild with `npm run design:build -- --page screen-09`.
import { board, mount as k } from '../../../tools/design/lib/artboard.js';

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
const shell = (current, aside, extra = {}) => ({ current, navLinks: ownerNav, boards: gmBoards, width: 1400, aside, ...extra });
const playerShell = (current, aside) => ({ current, account: 'Борис', navLinks: playerNav, boards: playerBoards, width: 1400, aside });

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
const groupItems = [
  { kind: 'text', x: 90, y: 24, w: 600, text: 'Побережье · что знает отряд' },
  { kind: 'image', x: 90, y: 72, w: 300, src: MAP, alt: 'Карта побережья: Вейрмут, Северная переправа и сторожка', caption: 'Карта побережья.png' },
  { kind: 'page', x: 420, y: 72, w: 280, title: 'Вейрмут', kindLabel: 'Страница', icon: 'page', href: '#', excerpt: 'Портовый город гильдий.' },
  { kind: 'page', x: 420, y: 206, w: 280, title: 'Илмар Ворс', kindLabel: 'Запись · НПС', icon: 'card', href: to('Peek'), excerpt: 'Смотритель моста.' },
  { kind: 'page', x: 420, y: 340, w: 280, title: 'Ночной дозорный', kindLabel: 'Запись · НПС', icon: 'card', href: '#', excerpt: 'Видели у моста ночью.' },
  { kind: 'note', x: 90, y: 330, w: 300, h: 100, tone: 'sky', text: 'Встреча у сторожки на закате. Возьмите письмо из Вейрмута.', author: 'Вика' },
];
// A player sees the same board, with a placeholder where the GM pinned a card the player cannot open (ADR 0048).
const playerItems = groupItems.map((it) => (it.title === 'Ночной дозорный' ? { kind: 'hidden', x: it.x, y: it.y, w: it.w } : it));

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
const gmPanel = (vals) => k('ChatPanel', { private: true, audience: 'Видите только вы', messages: '{{chat}}', dice: '{{dice}}', filter: vals?.filter,
  allHref: to('Gm'), rollsHref: to('RollLog'), closeHref: to('Edit') });
const groupPanel = (player) => k('ChatPanel', { audience: 'Вика, Аня, Борис и Олег — все, кто может открыть доску', messages: '{{chat}}', dice: '{{dice}}',
  allHref: to(player ? 'Player' : 'Group'), rollsHref: to(player ? 'Player' : 'Group'), closeHref: to(player ? 'Player' : 'Group') });

// ---- Header ----
const crumbs = (name) => [{ text: 'Сессии', href: session('Database') }, { text: 'Сессия 14', href: session('Plan') }, { text: name }];
const nextCrumbs = [{ text: 'Сессии', href: session('Database') }, { text: 'Сессия 15', href: session('Empty') }, { text: NEXT_GM }];
const chatToggle = (open, target) => button('Чат', { variant: 'secondary', size: 'sm', icon: 'chat', iconOnly: true, ariaLabel: open ? 'Закрыть чат' : 'Открыть чат', expanded: open, href: target });
const backToPlan = (target = session('Plan')) => button('К плану', { variant: 'secondary', size: 'sm', icon: 'chevronLeft', href: target, hint: 'Вернуться к плану сессии' });
const gmHeader = (title, { chat = true, chatTarget, back, open } = {}) =>
  k('PageHeader', { title, breadcrumbs: '{{crumbs}}', accessLabel: 'Только вы', accessIcon: 'lock', save: 'saved', menu: false, meta: '{{meta}}', accessOpen: open },
    backToPlan(back) + chatToggle(chat, chatTarget || to(chat ? 'Edit' : 'Gm')));
const canvas = (attrs) => k('BoardCanvas', { label: 'Доска', height: 600, items: '{{items}}', ...attrs });

const dice = (extra = {}) => ({ expression: '', ...extra });
const gmVals = (extra = {}) => ({ crumbs: crumbs(GM), meta: ['Доска', 'создана из плана «Сессия 14»'], items: gmItems(), chat: gmChat, dice: dice(), ...extra });

// ---- Dice block on a page ----
const npcCrumbs = [{ text: 'Базы', href: db('Table') }, { text: 'НПС', href: db('Table') }, { text: 'Илмар Ворс' }];
const npcProps = [
  { label: 'Локация', icon: 'relation', value: { kind: 'relation', text: 'Северная переправа' } },
  { label: 'Отношение', icon: 'select', value: { kind: 'select', text: 'Союзник', tone: 'success' } },
  { label: 'КД', icon: 'number', value: '15' },
];
const npcPage = (inner) => k('PageHeader', { title: 'Илмар Ворс', breadcrumbs: '{{crumbs}}', save: 'saved', accessLabel: 'Вика и Аня', accessIcon: 'users', menu: false })
  + '<div style="max-width: 760px; display: flex; flex-direction: column; gap: 14px">' + k('PropertyList', { items: '{{properties}}' }) + inner + '</div>';
const blockP = (content, extra) => k('Block', { kind: 'p', content, editable: true, ...extra });
const npcVals = (extra) => ({ crumbs: npcCrumbs, properties: npcProps, ...extra });
const hp = { label: 'Хиты Илмара', expression: '4d8+8', last: { dice: [6, 3, 8, 5], modifier: 8, total: 30, author: 'Вика', time: '19:31' },
  history: [{ author: 'Вика', time: '19:31', expression: '4d8+8', total: 30 }, { author: 'Вика', time: '18:02', expression: '4d8+8', total: 25 }, { author: 'Аня', time: 'вчера', expression: '4d8+8', total: 21 }] };
const insight = { label: 'Проницательность', expression: '1d20+3', last: { dice: [11], modifier: 3, total: 14, author: 'Вика', time: '19:42' },
  history: [{ author: 'Вика', time: '19:42', expression: '1d20+3', total: 14 }] };

export function boards() {
  return [
    // 1. Following the Session 15 link creates its empty GM screen, private to the GM (ADR 0048).
    board('DS-Board-Created', NEXT_GM + ' · создана', 960,
      gmHeader(NEXT_GM, { back: session('Empty'), chatTarget: to('Created') })
      + k('StatusLine', {}, 'Доска «' + NEXT_GM + '» создана. Её видите только вы.')
      + canvas({ items: '{{noItems}}', emptyTitle: 'Доска пуста', emptyDescription: 'Соберите здесь то, что нужно под рукой во время игры: заметки, карту, карточки НПС и правила. Инструменты — слева.' },
        ),
      { crumbs: nextCrumbs, meta: ['Доска', 'создана из плана «Сессия 15»'], noItems: [], chat: [], dice: dice() },
      shell('gm', k('ChatPanel', { private: true, audience: 'Видите только вы', messages: '{{chat}}', dice: '{{dice}}', emptyTitle: 'Сообщений пока нет',
        emptyDescription: 'Здесь будут ваши заметки и броски во время игры. Этот чат видите только вы.' }),
        { current: 'gm15', boards: [{ id: 'gm15', label: NEXT_GM, icon: 'lock', href: to('Created') }, ...gmBoards] })),

    // 2. The GM screen in use, with the chat and the roll history.
    board('DS-Board-Gm', GM, 900, gmHeader(GM) + canvas(), gmVals(), shell('gm', gmPanel())),

    // 3. Editing with the chat closed: a selected note, and adding a record preview.
    board('DS-Board-Edit', GM + ' · добавление карточки', 900,
      gmHeader(GM, { chat: false, chatTarget: to('Gm') })
      + '<div style="position: relative">' + canvas({ tool: 'page' })
      + '<div style="position: absolute; left: 76px; top: 300px; z-index: 3">'
      + k('PagePicker', { label: 'Добавить на доску', resultsLabel: 'Страницы, записи и файлы', placeholder: 'Название', query: 'Лена',
        items: '{{picked}}', note: '↑ ↓ выбрать · Enter добавить · Esc закрыть' }) + '</div></div>',
      gmVals({ items: gmItems(true), picked: [{ title: 'Лена Край', path: 'НПС · Нижний город', icon: 'card' }, { title: 'Ленточный мост', path: 'Локации', icon: 'card' }] }),
      shell('gm')),

    // 4. A record preview opens in the half-screen side peek (ADR 0046); the board stays behind it.
    board('DS-Board-Peek', GM + ' · карточка в боковом просмотре', 900, gmHeader(GM, { chat: false }) + canvas(), gmVals({ peekProps: npcProps, items: gmItems(false, true), peekCrumbs: [{ text: 'Базы', href: db('Table') }, { text: 'НПС', href: db('Table') }] }),
      shell('gm', k('RecordPeek', { layout: 'split', title: 'Илмар Ворс', icon: 'card', save: 'saved', breadcrumbs: '{{peekCrumbs}}', expandHref: db('Record'), closeHref: to('Gm') },
        k('PropertyList', { items: '{{peekProps}}', editable: true }) + k('Block', { kind: 'p', content: 'Илмар следит за мостом через Северную переправу. Он пропускает отряд после разговора у сторожки.' })))
        ),

    // 5. A roll in the chat: 2d20+5 just posted.
    board('DS-Board-Roll', GM + ' · бросок в чате', 900, gmHeader(GM) + canvas(), gmVals({ chat: justRolled, dice: dice({ expression: '2d20+5' }) }), shell('gm', gmPanel())),

    // 6. The roll log: the chat filtered to rolls.
    board('DS-Board-RollLog', GM + ' · только броски', 900, gmHeader(GM) + canvas(), gmVals({ chat: justRolled }), shell('gm', gmPanel({ filter: 'rolls' }))),

    // 7. An invalid expression is explained, not posted; what was typed stays.
    board('DS-Board-RollError', GM + ' · ошибка в выражении', 900, gmHeader(GM) + canvas(),
      gmVals({ dice: dice({ expression: 'd0+x', error: 'Нужен вид NdM+K, например 2d20+5. У кубика должно быть от 2 граней, модификатор — целое число.' }) }),
      shell('gm', gmPanel())),

    // 8. Without the TTRPG module the chat is plain: no dice strip, no roll filter (ADR 0049).
    board('DS-Board-NoModule', 'Чат без модуля НРИ', 900,
      k('PageHeader', { title: 'Схема сюжета', breadcrumbs: '{{crumbs}}', accessLabel: 'Вы и Аня', accessIcon: 'users', save: 'saved', menu: false },
        chatToggle(true, to('NoModule')))
      + canvas({ items: '{{items}}' }),
      { crumbs: [{ text: 'Доски' }, { text: 'Схема сюжета' }], chat: plainChat,
        items: [
          { kind: 'text', x: 96, y: 28, w: 300, text: 'Маяк Отлива' },
          { kind: 'note', x: 96, y: 84, w: 220, h: 110, tone: 'amber', text: 'Завязка: маяк погас.', author: 'Вика' },
          { kind: 'arrow', x: 316, y: 140, x2: 386, y2: 140 },
          { kind: 'note', x: 396, y: 84, w: 220, h: 110, tone: 'sky', text: 'Смотритель исчез три дня назад.', author: 'Аня' },
        ] },
      { current: 'plot', state: 'empty', width: 1400, boards: [{ id: 'plot', label: 'Схема сюжета', href: to('NoModule') }],
        aside: k('ChatPanel', { audience: 'Вика и Аня — все, кто может открыть доску', messages: '{{chat}}' }) }),

    // 9. Sharing a group board: the GM opens access to the group.
    board('DS-Board-Share', GROUP + ' · доступ группе', 900,
      k('PageHeader', { title: GROUP, breadcrumbs: '{{crumbs}}', accessLabel: 'Все участники · могут читать', accessIcon: 'users', accessOpen: true, save: 'saved', menu: false },
        chatToggle(false, to('Group')))
      + '<div style="position: relative; height: 0; z-index: 6"><div style="position: absolute; right: 0; top: -8px">'
      + k('AccessPanel', { title: 'Доступ к доске «' + GROUP + '»', members: '{{members}}', general: '{{general}}',
        footer: 'Карточки на доске проверяются отдельно: участник без доступа к карточке увидит «Нет доступа к материалу».' })
      + '</div></div>' + canvas({ items: '{{items}}' }),
      { crumbs: [{ text: 'Доски' }, { text: GROUP }], items: groupItems,
        members: [{ name: 'Вика', you: true, level: 'Владелец', fixed: true, hint: 'Создала доску' }, { name: 'Аня', level: 'Может редактировать' }],
        general: { label: 'Остальные участники', hint: 'Борис, Олег и все, кто присоединится', level: 'Может читать' } },
      shell('group')),

    // 10. The group board as the GM sees it, with the shared chat.
    board('DS-Board-Group', GROUP, 900,
      k('PageHeader', { title: GROUP, breadcrumbs: '{{crumbs}}', accessLabel: 'Все участники · могут читать', accessIcon: 'users', save: 'saved', menu: false }, chatToggle(true, to('Share')))
      + canvas({ items: '{{items}}' }),
      { crumbs: [{ text: 'Доски' }, { text: GROUP }], items: groupItems, chat: groupChat, dice: dice() },
      shell('group', groupPanel(false))),

    // 11. Boris reads the group board: no tools, a placeholder for the card he cannot open, the same chat.
    board('DS-Board-Player', GROUP + ' · вид игрока', 900,
      k('PageHeader', { title: GROUP, breadcrumbs: '{{crumbs}}', access: false, menu: false, meta: '{{meta}}' }, chatToggle(true, to('Player')))
      + canvas({ items: '{{items}}', readOnly: true, modeLabel: 'Только просмотр · вы можете читать' }),
      { crumbs: [{ text: 'Доски' }, { text: GROUP }], meta: ['Доска', 'открыла Вика'], items: playerItems, chat: forPlayer, dice: dice({ expression: '1d20+6' }) },
      playerShell('group', groupPanel(true))),

    // 12. Boris follows a link to the GM screen: nothing about the board is shown (US-49).
    board('DS-Board-NoAccess', 'Ссылка на закрытую доску · вид игрока', 900,
      '<div style="display: flex; justify-content: center; padding-top: 96px">'
      + k('AuthCard', { brand: false, icon: 'lock', title: 'Нет доступа к этой доске', description: 'Доска закрыта для вас или удалена. Если она вам нужна, попросите доступ у владельца пространства.' },
        button('На главную', { href: '#artboard-DS-Home-Member' }) + button('Назад', { variant: 'secondary', icon: 'chevronLeft' }))
      + '</div>',
      {}, playerShell('none')),

    // 13. The TTRPG block in the page insert menu (ADR 0050).
    board('DS-Board-DiceInsert', 'Илмар Ворс · вставка броска кубиков', 1240,
      npcPage(blockP('Смотритель моста через Северную переправу.') + k('Block', { kind: 'p', content: '/', editable: true, active: true })
        + '<div style="position: relative; height: 0; z-index: 4"><div style="position: absolute; left: 24px; top: -6px">' + k('InsertMenu', { moduleBlocks: true, focused: '{{lastItem}}' }) + '</div></div>'),
      npcVals({ lastItem: 9 }), { current: 'npc', navLinks: ownerNav, boards: gmBoards, width: 1040 }),

    // 14. Dice blocks on the record page, with results and history.
    board('DS-Board-DiceBlock', 'Илмар Ворс · блоки броска', 1000,
      npcPage(blockP('Смотритель моста через Северную переправу.') + k('DiceBlock', hpAttrs()) + k('DiceBlock', insightAttrs())),
      npcVals({ hp, insight, hpLast: hp.last, hpHistory: hp.history, inLast: insight.last, inHistory: insight.history }),
      { current: 'npc', navLinks: ownerNav, boards: gmBoards, width: 1040 }),

    // 15. Editing a block with an invalid expression.
    board('DS-Board-DiceEdit', 'Илмар Ворс · ошибка в выражении блока', 900,
      npcPage(blockP('Смотритель моста через Северную переправу.')
        + k('DiceBlock', { label: 'Урон копьём', expression: '1d8+', editing: true, error: 'После «+» нужно целое число, например 1d8+3.' })),
      npcVals(), { current: 'npc', navLinks: ownerNav, boards: gmBoards, width: 1040 }),
  ];
}
function hpAttrs() { return { label: hp.label, expression: hp.expression, last: '{{hpLast}}', history: '{{hpHistory}}' }; }
function insightAttrs() { return { label: insight.label, expression: insight.expression, last: '{{inLast}}', history: '{{inHistory}}' }; }
