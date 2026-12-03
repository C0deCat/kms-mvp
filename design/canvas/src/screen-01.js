// Screen 1 · Workspace Home: switching and creating workspaces, the empty home, a new member's first home.
// Rebuild with `npm run design:build -- --page screen-01`. DS-Home, DS-Edit, DS-Menu, DS-Reset and DS-States stay hand-made.
import { board, phoneBoard, mount as k, ROW } from '../../../tools/design/lib/artboard.js';

export const page = 'screen-01';

const to = (name) => '#artboard-DS-Home-' + name;
const button = (label, attrs) => k('Button', attrs, label);
const actions = (...controls) => '<div ' + ROW + '>' + controls.join('') + '</div>';
const MAIN_PADDING = '40px clamp(20px, 4vw, 56px) 56px';
const HALF = 'flex: 1 1 calc(50% - 10px); min-width: min(100%, 400px)';
const FULL = 'flex: 1 1 100%; min-width: 0';

const nav = (icon, label, extra = '') => `      <x-import component-from-global-scope="Kms.NavItem" icon="${icon}" label="${label}"${extra}></x-import>\n`;
const group = (label, items) => `    <x-import component-from-global-scope="Kms.NavGroup" label="${label}">\n${items}    </x-import>\n`;
const footer = (account) => `    <x-import component-from-global-scope="Kms.SidebarFooter">
      <x-import component-from-global-scope="Kms.NavItem" as="button" icon="settings" label="Настройки" aria-label="Настройки пространства"></x-import>
      <x-import component-from-global-scope="Kms.NavItem" variant="account" label="${account}"></x-import>
    </x-import>
`;
const shell = (inner) => '  <x-import component-from-global-scope="Kms.Sidebar" style="flex: none; align-self: stretch">\n'
  + '    <x-import component-from-global-scope="Kms.NavItem" icon="home" label="Главная" current="{{yes}}"></x-import>\n' + inner + '  </x-import>\n';

// The campaign workspace as the hand-made home boards show it, for the GM or a player.
function campaignSidebar(player = false) {
  return shell(
    group('Страницы', nav('page', 'Мир Вейрмута') + nav('page', 'Нижний город', ' indent="{{yes}}"') + nav('page', 'Гильдии и ордена', ' indent="{{yes}}"')
      + nav('page', 'Персонажи игроков') + nav('page', 'Хроника кампании') + nav('page', 'Правила') + nav('page', 'Домашние правила', ' indent="{{yes}}"'))
    + group('Базы', nav('database', 'НПС', ` count="${player ? 31 : 48}"`) + nav('database', 'Локации', ` count="${player ? 22 : 31}"`) + nav('database', 'Фракции')
      + nav('database', 'Сессии', ' count="14"') + nav('database', 'Случайные встречи'))
    + group('Доски', (player ? '' : nav('lock', 'Сессия 14 · экран мастера')) + nav('board', 'Карта региона'))
    + group('Файлы', nav('files', 'Все файлы', ` count="${player ? 84 : 126}"`) + nav('folder', 'Правила', ' count="18"', '') + nav('folder', 'Аудиозаписи', ` count="${player ? 0 : 13}"`))
    + footer(player ? 'Борис' : 'Вика'));
}

// A workspace made from the TTRPG module's template (ADR 0005): its databases, the Rules page and folder, nothing else yet.
const templateSidebar = shell(
  group('Страницы', nav('page', 'Правила'))
  + group('Базы', nav('database', 'НПС', ' count="0"') + nav('database', 'Локации', ' count="0"') + nav('database', 'Фракции', ' count="0"')
    + nav('database', 'Сессии', ' count="0"') + nav('database', 'Случайные встречи', ' count="0"'))
  + group('Файлы', nav('files', 'Все файлы', ' count="0"') + nav('folder', 'Правила', ' count="0"'))
  + footer('Вика'));

const workspaces = [
  { name: 'Пепел Вейрмута', meta: 'Владелец · модуль НРИ', href: '#artboard-DS-Home', current: true },
  { name: 'Заметки по ваншотам', meta: 'Владелец · пустое', href: to('Blank') },
];

const heading = (name, menu) => menu
  ? k('WorkspaceHeading', { workspace: name, expanded: true }, k('WorkspaceMenu', { items: '{{workspaces}}', focused: '{{one}}', createHref: to('Create') }))
  : k('WorkspaceHeading', { workspace: name });
const header = (name, menu) => '<header style="display: flex; flex-direction: column; gap: 16px">'
  + heading(name, menu) + k('SearchField', { label: 'Поиск в пространстве «' + name + '»' }) + '</header>';
const homeSection = (intro, widgets) => '<section aria-label="Главная" style="display: flex; flex-direction: column; gap: 14px">'
  + intro + '<div style="display: flex; flex-wrap: wrap; gap: 20px">' + widgets + '</div></section>';
const column = (...parts) => '<div style="display: flex; flex-direction: column; gap: 32px">' + parts.join('') + '</div>';

// The campaign home widgets, as on DS-Home.
const nextSession = (player) => k('Widget', { style: HALF, title: 'Ближайшая сессия', kind: 'Первая запись', subtitle: '{{nextSub}}' },
  k('RecordCard', { callNumber: 'СЕС 014', title: 'Сессия 14 · Затопленный архив', properties: '{{sessionProps}}' })
  + '<div class="kms-actions">' + button('Открыть сессию', { href: '#' }) + (player ? '' : button('Экран мастера', { variant: 'secondary', icon: 'board', href: '#artboard-DS-Board-Gm' })) + '</div>');
const recent = k('Widget', { style: HALF, appearance: 'inline', kind: 'Недавние материалы', subtitle: 'Все участники · все типы', actionLabel: 'Все изменения' }, k('CallNumberList', { items: '{{recent}}' }));
const npcTable = k('Widget', { style: FULL, appearance: 'inline', width: 'full', title: 'НПС сессии 14', kind: 'Представление базы', subtitle: '{{npcSub}}', toolsInHeader: true },
  '<div class="kms-widget__tools">' + k('Chip', { active: true, icon: 'filter' }, 'Сессия: Сессия 14') + k('Chip', {}, 'Сортировка: изменено') + k('SplitButton', {}, 'Новая') + '</div>'
  + k('DataTable', { columns: '{{cols}}', rows: '{{rows}}', count: '{{four}}' }));
const chronicle = k('Widget', { style: HALF, title: 'Хроника кампании', kind: 'Предпросмотр страницы', subtitle: 'Предпросмотр страницы · изменено 2 дня назад, Вика', actionLabel: 'Открыть страницу' },
  k('PagePreview', { heading: 'Сессия 13 · Соляные ворота', more: 'Ещё 3 раздела на странице' },
    '<p>Отряд добрался до Соляных ворот к закату. <a href="#">Илмар Ворс</a> согласился провести их в нижний город, но потребовал печать <a href="#">Гильдии соли</a> в обмен на молчание.</p>'));
const pins = (hidden) => k('Widget', { style: HALF, appearance: 'inline', title: 'Под рукой', kind: 'Закреплённые ссылки', subtitle: 'Закреплённые ссылки' },
  k('PinnedLinks', { items: '{{pins}}', hiddenCount: hidden ? '{{one}}' : undefined }));

const campaignVals = {
  one: 1,
  workspaces,
  nextSub: ['Первая запись', { text: 'База «Сессии»', href: '#' }, 'предстоящие, по дате'],
  npcSub: ['Представление базы', { text: 'База «НПС»', href: '#' }],
  four: 4,
  sessionProps: [
    { label: 'Дата', value: 'Сегодня, 19:00' },
    { label: 'Статус', value: { kind: 'select', text: 'Запланирована', tone: 'info' } },
    { label: 'Игроки', value: [{ kind: 'person', text: 'Аня' }, { kind: 'person', text: 'Дима' }, { kind: 'person', text: 'Лёша' }, { kind: 'person', text: 'Соня' }] },
    { label: 'Локации', value: [{ kind: 'relation', text: 'Соляные ворота' }, { kind: 'relation', text: 'Затопленный архив' }] },
    { label: 'NPC', value: '4 записи' },
  ],
  recent: [
    { callNumber: 'NPC 017', title: 'Илмар Ворс', kind: 'Запись базы «НПС»', meta: 'изменено вчера' },
    { callNumber: 'PHB 2024 с. 361', title: 'Захват (Grappled)', kind: 'Фрагмент PDF', meta: 'открыто сегодня в 12:40' },
    { callNumber: 'ДП 03', title: 'Отдых в пути', kind: 'Страница', meta: 'заменяет PHB 2024 с. 181' },
    { callNumber: 'АУД 013', title: 'Сессия 13 · аудиозапись', kind: 'Аудиозапись', meta: 'транскрипт готов' },
    { callNumber: 'ЛОК 004', title: 'Соляные ворота', kind: 'Запись базы «Локации»', meta: 'изменено 3 дня назад' },
  ],
  cols: [
    { label: 'Имя', icon: 'text' }, { label: 'Фракция', icon: 'relation' }, { label: 'Локация', icon: 'relation' },
    { label: 'Отношение', icon: 'select' }, { label: 'Связан с', icon: 'user' }, { label: 'Изменено', icon: 'clock' },
  ],
  rows: [
    [{ kind: 'title', text: 'Илмар Ворс' }, { kind: 'relation', text: 'Гильдия соли' }, { kind: 'relation', text: 'Соляные ворота' }, { kind: 'select', text: 'Нейтрален' }, { kind: 'person', text: 'Аня' }, { kind: 'muted', text: 'вчера' }],
    [{ kind: 'title', text: 'Мара Кельд' }, { kind: 'relation', text: 'Речные клинки' }, { kind: 'relation', text: 'Затопленный архив' }, { kind: 'select', text: 'Враждебна', tone: 'danger' }, { kind: 'empty' }, { kind: 'muted', text: '3 дня назад' }],
    [{ kind: 'title', text: 'Брат Отис' }, { kind: 'relation', text: 'Орден Пепла' }, { kind: 'relation', text: 'Часовня на сваях' }, { kind: 'select', text: 'Союзник', tone: 'success' }, { kind: 'person', text: 'Дима' }, { kind: 'muted', text: '21 нояб.' }],
    [{ kind: 'title', text: 'Тесса Вейл' }, { kind: 'empty' }, { kind: 'relation', text: 'Причал у Соляных ворот' }, { kind: 'select', text: 'Неизвестно' }, { kind: 'empty' }, { kind: 'muted', text: '21 нояб.' }],
  ],
  pins: [
    { title: 'Правила', kind: 'Страница', icon: 'page' },
    { title: 'Сессия 14 · экран мастера', kind: 'Доска · только вы', icon: 'lock' },
    { title: 'PHB 2024', kind: 'PDF · папка «Правила»', icon: 'pdf' },
    { title: 'Карта нижнего города', kind: 'PDF', icon: 'pdf' },
  ],
};

const campaign = { sidebarHtml: campaignSidebar(), width: 1120, padding: MAIN_PADDING };
const campaignHome = (menu) => column(header('Пепел Вейрмута', menu),
  homeSection(k('HomeIntro'), nextSession(false) + recent + npcTable + chronicle + pins()));

// Creating a workspace: a name and where to start. The TTRPG template is a module contribution (ADR 0005).
const templates = [
  { value: 'blank', icon: 'page', title: 'Пустое пространство', description: 'Главная и файлы. Страницы и базы вы создадите сами.' },
  { value: 'ttrpg', icon: 'dice', title: 'Кампания НРИ', description: 'Модуль НРИ создаст базы НПС, Локации, Фракции, Сессии и Случайные встречи, страницу и папку «Правила» и главную по умолчанию.' },
];
const createDialog = (state) => k('Dialog', {
  title: 'Новое пространство', width: 600, modal: false, closable: state !== 'creating',
  description: 'Вы станете владельцем пространства. Участников можно пригласить потом в Настройках › Участники.',
}, (state === 'creating'
  ? k('TaskProgress', { title: 'Создаём пространство «Маяк Отлива»', description: 'Модуль НРИ создаёт базы, страницу и папку «Правила» и главную по умолчанию. Обычно это занимает несколько секунд. Когда всё будет готово, откроется главная нового пространства.' })
  : (state === 'error'
    ? k('Notice', { tone: 'warning', icon: 'warning', title: 'Не удалось создать пространство: нет связи с сервером KMS', description: 'Название и шаблон сохранены. Проверьте подключение и повторите.' })
    : '')
    + k('Field', { label: 'Название', value: 'Маяк Отлива', hint: 'Его увидят участники. Название можно изменить в Настройках.' })
    + k('ModeChoice', { legend: 'С чего начать', options: '{{templates}}', value: 'ttrpg' }))
  // While the workspace is created nothing can be undone halfway, so the dialog has no close or cancel; it opens the new home when done.
  + (state === 'creating' ? '' : actions(
    button(state === 'error' ? 'Повторить' : 'Создать пространство', { icon: state === 'error' ? 'refresh' : 'plus', href: to('Creating') }),
    button('Отмена', { variant: 'secondary', href: to('Switch') }))));
const withDialog = (dialog) => campaignHome(false) + dialog;

// The workspace default of the new campaign workspace, as the TTRPG template sets it up.
const newVals = {
  pins: [{ title: 'Правила', kind: 'Страница', icon: 'page' }, { title: 'Сессии', kind: 'База', icon: 'database' }],
  nextSub: ['Первая запись', { text: 'База «Сессии»', href: '#' }, 'предстоящие, по дате'],
};
const created = k('Notice', { icon: 'check', dismissible: true, title: 'Пространство «Маяк Отлива» создано', description: 'Это главная по умолчанию из шаблона «Кампания НРИ». Пригласите участников, когда будете готовы.' },
  button('Пригласить участников', { variant: 'secondary', icon: 'users', href: '#artboard-DS-Settings-InviteStart' }));
const newHome = column(created, header('Маяк Отлива'),
  homeSection(k('HomeIntro'),
    k('Widget', { style: HALF, title: 'Ближайшая сессия', kind: 'Первая запись', subtitle: '{{nextSub}}' },
      k('EmptyState', { icon: 'calendar', title: 'Нет предстоящих сессий', description: 'Здесь появится первая сессия с датой позже сегодняшней.' }, button('Новая сессия', { icon: 'plus' })))
    + k('Widget', { style: HALF, appearance: 'inline', kind: 'Недавние материалы', subtitle: 'Все участники · все типы' },
      k('EmptyState', { icon: 'clock', title: 'Пока пусто', description: 'Здесь появятся страницы, записи и файлы, которые участники открывают или меняют.' }))
    + pins()));

// A blank workspace: nothing to show yet, so the home says how to start.
const start = '<section aria-labelledby="start" style="display: flex; flex-direction: column; gap: 16px; padding: 28px; border: 1px dashed var(--line-control); border-radius: var(--radius-card)">'
  + '<h2 id="start" style="margin: 0; font: 600 22px/1.25 var(--font-serif)">Пространство пока пустое</h2>'
  + '<p style="margin: 0; max-width: 62ch; color: var(--ink-muted)">Создайте первую страницу или базу, загрузите файлы или перенесите заметки из Notion. Когда материалы появятся, их можно будет вывести на главную виджетами.</p>'
  + actions(button('Новая страница', { icon: 'page' }), button('Новая база', { variant: 'secondary', icon: 'database' }),
    button('Загрузить файлы', { variant: 'secondary', icon: 'upload' }), button('Импорт из Notion', { variant: 'secondary', icon: 'download', href: '#artboard-DS-Import-Archive' }))
  + '</section>';
const blankHome = column(header('Заметки по ваншотам'), start);

// A new member's first home: the workspace default, with what the member may open (ADR 0016, ADR 0028).
const welcome = k('Notice', { icon: 'users', dismissible: true, title: 'Вы в пространстве «Пепел Вейрмута»',
  description: 'Это главная по умолчанию. Настройте её под себя: изменения увидите только вы. Владелец пространства может открыть любые его материалы, в том числе личные заметки.' });
const memberHome = column(welcome, header('Пепел Вейрмута'),
  homeSection(k('HomeIntro'), nextSession(true) + recent + chronicle + pins(1)));
const memberVals = {
  ...campaignVals,
  pins: [{ title: 'Правила', kind: 'Страница', icon: 'page' }, { title: 'Карта региона', kind: 'Доска', icon: 'board' }, { title: 'PHB 2024', kind: 'PDF · папка «Правила»', icon: 'pdf' }],
  recent: campaignVals.recent.filter((item) => item.callNumber !== 'АУД 013'),
};

// ---- Phone (ADR 0053) ----
// The root bar names the workspace and switches it; the drawer holds the sidebar; widgets stack in one column.
const phoneTo = (name) => '#artboard-DS-Home-Phone' + (name ? '-' + name : '');
const phoneBar = (extra = {}) => k('MobileBar', { workspace: 'Пепел Вейрмута', switcher: true, drawerHref: phoneTo('Drawer'), ...extra });
const phoneField = k('SearchField', { layout: 'phone', label: 'Поиск в пространстве «Пепел Вейрмута»' });
const W = 'flex: 1 1 100%; min-width: 0';
const phoneNext = k('Widget', { style: W, title: 'Ближайшая сессия', kind: 'Первая запись', subtitle: '{{nextSub}}' },
  k('RecordCard', { callNumber: 'СЕС 014', title: 'Сессия 14 · Затопленный архив', properties: '{{sessionProps}}' })
  + '<div class="kms-actions">' + button('Открыть сессию', { href: '#' }) + button('Экран мастера', { variant: 'secondary', icon: 'board', href: '#artboard-DS-Board-Phone-Gm' }) + '</div>');
const phoneRecent = k('Widget', { style: W, appearance: 'inline', kind: 'Недавние материалы', subtitle: 'Все участники · все типы', actionLabel: 'Все изменения' }, k('CallNumberList', { items: '{{recent}}' }));
const phoneNpc = k('Widget', { style: W, appearance: 'inline', width: 'full', title: 'НПС сессии 14', kind: 'Представление базы', subtitle: '{{npcSub}}', toolsInHeader: true },
  '<div class="kms-widget__tools">' + k('Chip', { active: true, icon: 'filter' }, 'Сессия: Сессия 14') + k('Chip', {}, 'Сортировка: изменено') + k('SplitButton', {}, 'Новая') + '</div>'
  + k('DataTable', { layout: 'phone', columns: '{{cols}}', rows: '{{rows}}', count: '{{four}}' }));
const phoneChronicle = k('Widget', { style: W, title: 'Хроника кампании', kind: 'Предпросмотр страницы', subtitle: 'Предпросмотр страницы · изменено 2 дня назад, Вика', actionLabel: 'Открыть страницу' },
  k('PagePreview', { heading: 'Сессия 13 · Соляные ворота', more: 'Ещё 3 раздела на странице' },
    '<p>Отряд добрался до Соляных ворот к закату. <a href="#">Илмар Ворс</a> согласился провести их в нижний город, но потребовал печать <a href="#">Гильдии соли</a> в обмен на молчание.</p>'));
const phonePins = k('Widget', { style: W, appearance: 'inline', title: 'Под рукой', kind: 'Закреплённые ссылки', subtitle: 'Закреплённые ссылки' }, k('PinnedLinks', { layout: 'phone', items: '{{pins}}' }));
const phoneHome = phoneField + homeSection(k('HomeIntro'), phoneNext + phoneRecent + phoneNpc + phoneChronicle + phonePins);

// Edit mode in one column: no width control; reorder through the widget's sheet or by dragging the handle.
const phoneEditing = (attrs, inner) => k('Widget', { style: W, editing: true, layout: 'phone', ...attrs }, inner);
const phoneEdit = (menuOpen) => '<section aria-labelledby="pe-home" style="display: flex; flex-direction: column; gap: 14px">'
  + k('EditBar', { id: 'pe-home', layout: 'phone', moreOpen: menuOpen === 'bar' })
  + k('StatusLine', { undoLabel: 'Вернуть' }, 'Виджет «Хроника кампании» убран.')
  + '<ol aria-label="Виджеты главной" style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 16px">'
  + phoneEditing({ title: 'Ближайшая сессия', kind: 'Первая запись', subtitle: '{{nextSub}}', first: true },
    k('RecordCard', { callNumber: 'СЕС 014', title: 'Сессия 14 · Затопленный архив', properties: '{{sessionProps}}' }))
  + phoneEditing({ appearance: 'inline', kind: 'Недавние материалы', subtitle: 'Все участники · все типы', actionLabel: 'Все изменения' }, k('CallNumberList', { items: '{{recent}}' }))
  + phoneEditing({ appearance: 'inline', width: 'full', title: 'НПС сессии 14', kind: 'Представление базы', subtitle: '{{npcSub}}', menuOpen: menuOpen === 'widget' },
    k('DataTable', { layout: 'phone', columns: '{{cols}}', rows: '{{rows}}', count: '{{four}}' }))
  + phoneEditing({ appearance: 'inline', title: 'Под рукой', kind: 'Закреплённые ссылки', subtitle: 'Закреплённые ссылки', last: true }, k('PinnedLinks', { layout: 'phone', items: '{{pins}}' }))
  + '</ol>' + k('AddWidgetPanel') + '</section>';

const phoneWorkspaces = [
  { label: 'Пепел Вейрмута', hint: 'Владелец · модуль НРИ', checked: true },
  { label: 'Заметки по ваншотам', hint: 'Владелец · пустое', checked: false },
  { separator: true },
  { icon: 'plus', label: 'Создать пространство' },
];
const navItem = (icon, label, extra = {}) => k('NavItem', { icon, label, ...extra });
const drawer = k('MobileDrawer', { closeHref: phoneTo() },
  k('NavGroup', { label: 'Пространство' }, navItem('home', 'Главная', { current: true }) + navItem('search', 'Поиск', { href: '#artboard-DS-Search-Phone' }))
  + k('NavGroup', { label: 'Страницы' }, navItem('page', 'Мир Вейрмута') + navItem('page', 'Хроника кампании') + navItem('page', 'Правила'))
  + k('NavGroup', { label: 'Базы' }, navItem('database', 'НПС', { count: 48 }) + navItem('database', 'Локации', { count: 31 }) + navItem('database', 'Фракции')
    + navItem('database', 'Сессии', { count: 14 }) + navItem('database', 'Случайные встречи'))
  + k('NavGroup', { label: 'Доски' }, navItem('lock', 'Сессия 14 · экран мастера', { href: '#artboard-DS-Board-Phone-Gm' })
    + navItem('board', 'Карта региона', { href: '#artboard-DS-Board-Phone-Group' }))
  + k('NavGroup', { label: 'Файлы' }, navItem('files', 'Все файлы', { count: 126, href: '#artboard-DS-Files-Phone' })
    + navItem('folder', 'Правила', { count: 18, indent: true, href: '#artboard-DS-Files-Phone-Rules' })
    + navItem('folder', 'Аудиозаписи', { count: 13, indent: true, href: '#artboard-DS-Files-Phone-Recordings' }))
  + k('SidebarFooter', {}, k('NavItem', { icon: 'settings', label: 'Настройки', href: '#artboard-DS-Settings-Phone' }) + k('NavItem', { variant: 'account', label: 'Вика' })));

const phoneCreate = k('BottomSheet', { title: 'Новое пространство', full: true,
  description: 'Вы станете владельцем пространства. Участников можно пригласить потом в Настройках › Участники.' },
  '<div style="display: flex; flex-direction: column; gap: 16px">'
  + k('Field', { label: 'Название', value: 'Маяк Отлива', hint: 'Его увидят участники. Название можно изменить в Настройках.' })
  + k('ModeChoice', { legend: 'С чего начать', options: '{{templates}}', value: 'ttrpg' }) + '</div>'
  + k('SheetActions', {}, button('Отмена', { variant: 'secondary', href: phoneTo('Switch') }) + button('Создать пространство', { icon: 'plus' })));

const widgetSheet = k('BottomSheet', { title: 'Виджет «НПС сессии 14»', description: 'Представление базы', flush: true },
  k('SheetMenu', { label: 'Действия с виджетом «НПС сессии 14»', items: '{{widgetActions}}' }));
const widgetActions = [
  { icon: 'arrowUp', label: 'Переместить выше' },
  { icon: 'arrowDown', label: 'Переместить ниже' },
  { icon: 'settings', label: 'Параметры виджета…', chevron: true },
  { separator: true },
  { icon: 'close', label: 'Убрать виджет', hint: 'Вернуть его можно, пока открыта настройка', danger: true },
];
const editMore = k('BottomSheet', { title: 'Настройка главной', description: 'Изменения сохраняются сразу и видны только вам.', flush: true },
  k('SheetMenu', { label: 'Настройка главной', items: '{{editActions}}' }));
const editActions = [
  { icon: 'home', label: 'Установить как главную по умолчанию', hint: 'Её получат новые участники и те, кто вернёт главную' },
  { icon: 'undo', label: 'Вернуть главную по умолчанию', hint: 'Заменит ваши виджеты и их порядок' },
];
const resetSheet = k('BottomSheet', { role: 'alertdialog', title: 'Вернуть главную по умолчанию?', closable: false,
  description: 'Ваши виджеты и их порядок заменятся главной по умолчанию пространства «Пепел Вейрмута». Отменить это действие будет нельзя.' },
  k('SheetActions', { stack: true }, button('Отмена', { variant: 'secondary' }) + button('Вернуть главную', { variant: 'danger' })));

// Phone boards link only to phone boards (ADR 0053), so they leave out the desktop workspace links.
const { workspaces: _desktopWorkspaces, ...campaignPhoneVals } = campaignVals;
const phoneVals = { ...campaignPhoneVals, pins: campaignVals.pins.concat([{ title: 'Квесты', kind: 'База', icon: 'database' }, { title: 'Персонажи игроков', kind: 'Страница', icon: 'page' }]) };
const phoneEditBody = (menuOpen) => phoneField + phoneEdit(menuOpen);

export function boards() {
  return [
    board('DS-Home-Switch', 'Смена пространства · меню', 1560, campaignHome(true), campaignVals, campaign),
    board('DS-Home-Blank', 'Пустое пространство', 900, blankHome, { one: 1, workspaces }, { current: 'home', state: 'empty', width: 1120, padding: MAIN_PADDING }),
    board('DS-Home-Create', 'Новое пространство · название и шаблон', 1560, withDialog(createDialog('form')), { ...campaignVals, templates }, campaign),
    board('DS-Home-Creating', 'Новое пространство · создаётся', 1560, withDialog(createDialog('creating')), { ...campaignVals, templates }, campaign),
    board('DS-Home-CreateError', 'Новое пространство · ошибка', 1560, withDialog(createDialog('error')), { ...campaignVals, templates }, campaign),
    board('DS-Home-New', 'Новое пространство · главная из шаблона', 900, newHome, newVals, { sidebarHtml: templateSidebar, width: 1120, padding: MAIN_PADDING }),
    board('DS-Home-Member', 'Первая главная участника', 1060, memberHome, memberVals, { sidebarHtml: campaignSidebar(true), width: 1120, padding: MAIN_PADDING }),
    phoneBoard('DS-Home-Phone', 'Главная · телефон', 3163, { bar: phoneBar(), body: phoneHome }, phoneVals),
    phoneBoard('DS-Home-Phone-Drawer', 'Главная · телефон, боковая панель', 844, { bar: phoneBar({ drawerOpen: true }), body: phoneHome, overlay: drawer }, phoneVals),
    phoneBoard('DS-Home-Phone-Switch', 'Главная · телефон, смена пространства', 844, { bar: phoneBar({ switcherOpen: true }), body: phoneHome,
      overlay: k('BottomSheet', { title: 'Пространства', flush: true }, k('SheetMenu', { label: 'Ваши пространства', items: '{{phoneWorkspaces}}' })) }, { ...phoneVals, phoneWorkspaces }),
    phoneBoard('DS-Home-Phone-Create', 'Главная · телефон, новое пространство', 844, { bar: phoneBar(), body: phoneHome, overlay: phoneCreate }, { ...phoneVals, templates }),
    phoneBoard('DS-Home-Phone-Edit', 'Главная · телефон, настройка', 3679, { bar: phoneBar(), body: phoneEditBody() }, phoneVals),
    phoneBoard('DS-Home-Phone-Widget', 'Главная · телефон, действия с виджетом', 844, { bar: phoneBar(), body: phoneEditBody('widget'), overlay: widgetSheet }, { ...phoneVals, widgetActions }),
    phoneBoard('DS-Home-Phone-EditMore', 'Главная · телефон, главная по умолчанию', 844, { bar: phoneBar(), body: phoneEditBody('bar'), overlay: editMore }, { ...phoneVals, editActions }),
    phoneBoard('DS-Home-Phone-Reset', 'Главная · телефон, вернуть главную', 844, { bar: phoneBar(), body: phoneEditBody(), overlay: resetSheet }, phoneVals),
  ];
}
