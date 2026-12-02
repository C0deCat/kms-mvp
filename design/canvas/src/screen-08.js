// Screen 8 · Session Plan. Run npm run design:build -- --page screen-08.
import { board, phoneBoard, mount as k, ROW } from '../../../tools/design/lib/artboard.js';
import { npcRows, playerNpcRows, npc, location, phoneDatabaseLinks } from './screen-04.js';

export const page = 'screen-08';

const to = (stem) => '#artboard-DS-Session-' + stem;
const db = (stem) => '#artboard-DS-Database-' + stem;
const recording = '#artboard-DS-Transcript-Server';
const session = 'Сессия 14';
const nextSession = 'Сессия 15';
const ownerNav = { npc: db('Table'), locations: db('Location'), factions: db('Faction'), sessions: to('Database'), random: db('Random') };
const playerNav = { npc: db('Player'), locations: db('PlayerLocation'), factions: db('PlayerFaction'), sessions: to('Player') };
const shell = { width: 1040, current: 'sessions', navLinks: ownerNav };
const playerShell = { ...shell, account: 'Борис', navLinks: playerNav };

const button = (text, props) => k('Button', props, text);
const block = (kind, content, props) => k('Block', { kind, ...(kind === 'ul' ? { items: content } : { content }), ...props });
const actions = (...controls) => '<div ' + ROW + '>' + controls.join('') + '</div>';
const inColumn = (content) => '<div style="max-width: 720px; display: flex; flex-direction: column; gap: 12px">' + content + '</div>';
const artboard = (stem, title, height, body, vals, opts = shell) => board('DS-Session-' + stem, title, height, body, vals, opts);
const heading = (title, props, children) => k('PageHeader', { title, breadcrumbs: '{{crumbs}}', menu: false, ...props }, children);
const recordTitle = (text, href) => ({ kind: 'title', text, href, icon: 'calendar' });
const sessionDate = { kind: 'date', text: '30 ноября 2026', dateTime: '2026-11-30' };
const relation = (text, href) => ({ kind: 'relation', text, href });
const status = (text, tone = 'neutral') => ({ kind: 'select', text, tone });
const person = (text) => ({ kind: 'person', text });

const planProperties = (player = false) => [
  { label: 'Дата', icon: 'calendar', value: sessionDate },
  { label: 'Место', icon: 'relation', value: relation(location, db(player ? 'PlayerLocation' : 'Location')) },
  { label: 'Статус', icon: 'select', value: status('Запланирована', 'info') },
  { label: 'Участники', icon: 'users', value: [person('Вика'), person('Борис'), person('Олег')] },
];
const templateProperties = [
  { label: 'Дата', icon: 'calendar', value: null },
  { label: 'Место', icon: 'relation', value: null },
  { label: 'Статус', icon: 'select', value: status('Запланирована', 'info') },
  { label: 'Участники', icon: 'users', value: [] },
];
const properties = k('PropertyList', { items: '{{properties}}' });
const crumbs = (name, player = false) => [{ text: 'Сессии', href: to(player ? 'Player' : 'Database') }, { text: name }];
const activeSession = [{ text: 'Базы' }, { text: 'Сессии' }];
const makeRecLink = (name, linked = false) => ['Аудиозапись: ', {
  page: name + ' · аудиозапись',
  icon: 'audio',
  ...(linked ? { href: recording } : { missing: true, href: to(name === nextSession ? 'RecordingNext' : 'Recording') }),
}];
const visibleScenes = ['Встреча у сторожки', 'Переход через мост на рассвете'];
const visibleEvents = ['Разбить лагерь у моста после разговора со смотрителем.'];
const visibleHooks = ['Узнать, кто отправил письмо из Вейрмута.'];
const audience = { names: ['Вика'] };
const privately = 'Если отряд покажет печать, Илмар попросит отнести ответ гильдии.';
const secretScene = 'Ночной дозорный знает про тайный ход под мостом.';
const dbColumns = [{ label: 'Имя', icon: 'text' }, { label: 'Локация', icon: 'relation' }, { label: 'Отношение', icon: 'select' }];
const linkedRows = (player) => (player ? playerNpcRows : npcRows).map((row) => [row[0], row[1], row[5]]);
const sourceTitle = 'НПС сессии 14';
const linkCardProps = (row) => [
  { label: 'Локация', value: row[1] },
  { label: 'Отношение', value: row[5] },
];
const card = (titleText, href, label, data) => k('Block', { kind: 'custom' },
  k('RecordCard', { callNumber: label, title: titleText, href, properties: data }));
// The Sessions template also links the session's GM screen board, created on first use (ADR 0048).
const makeGmLink = (name) => ['Экран мастера: ', name === nextSession
  ? { page: name + ' · экран мастера', icon: 'board', missing: true, missingNote: 'ещё не создан', href: '#artboard-DS-Board-Created' }
  : { page: name + ' · экран мастера', icon: 'board', href: '#artboard-DS-Board-Gm' }];
const lead = (player = false, actions = '', name = session) =>
  heading(name, { access: !player, save: player ? undefined : 'saved' }, actions)
  + inColumn(properties + (player ? '' : block('p', '{{recLink}}', { editable: true }) + block('p', makeGmLinkAttr(name), { editable: true })));
const makeGmLinkAttr = (name) => (name === nextSession ? '{{gmLinkNext}}' : '{{gmLink}}');
const gmButtonFor = (name) => button('Открыть экран мастера', { icon: 'board', size: 'sm', variant: 'secondary', href: name === nextSession ? '#artboard-DS-Board-Created' : '#artboard-DS-Board-Gm' });
const gmButton = gmButtonFor(session);
const gmButtonNext = gmButtonFor(nextSession);
const gmLinks = { gmLink: makeGmLink(session), gmLinkNext: makeGmLink(nextSession) };
const linkedView = (player) => k('LinkedView', {
  title: sourceTitle, href: db(player ? 'Player' : 'Table'), subtitle: '{{linkedSubtitle}}',
  columns: '{{linkedCols}}', rows: '{{linkedRows}}', minWidth: '{{tableWidth}}', editable: !player, footer: false,
});

const pickerItems = [{ title: 'Лена Край', path: 'НПС · Нижний город', icon: 'card' }];
const insertion = k('InsertMenu', { query: 'карточ', recordCards: true });
const picker = (empty = false) => k('PagePicker', {
  label: 'Вставить карточку записи', resultsLabel: 'Доступные записи', placeholder: 'Название записи', query: empty ? 'Ленна' : 'Лена',
  items: empty ? '{{noRecords}}' : '{{pickerItems}}', emptyText: 'Нет доступных записей с таким названием.',
  note: empty ? 'Исправьте запрос или очистите поле.' : '↑ ↓ выбрать · Enter вставить · Esc закрыть',
});
const linkedPicker = k('InsertMenu', { query: 'связанное', recordCards: true });
const filter = k('FilterBuilder', { group: '{{group}}', applyHref: to('Plan'), cancelHref: to('Plan') });
const activeBlock = (contents) => inColumn(block('p', null, { placeholder: 'Введите текст или «/» для выбора блока', editable: true, active: true }) + contents);

function plan(stem, label, options = {}) {
  const { player = false, inserted = false, panel, linked = false, configureView = false, height = player ? 1320 : 1610 } = options;
  const rows = player ? playerNpcRows : npcRows;
  const narrative = block('h2', 'Сцены') + block('ul', '{{scenes}}', { editable: !player }) +
    block('h2', 'НПС') + card(npc, db(player ? 'PlayerRecord' : 'Record'), 'NPC 017', '{{leadCard}}') +
    (inserted ? card('Лена Край', db('SecondRecord'), 'NPC 021', '{{addedCard}}') : '') +
    (panel ? activeBlock(panel) : '') + (configureView ? '' : linkedView(player)) +
    block('h2', 'События') + block('ul', '{{events}}', { editable: !player }) +
    (player ? '' : block('p', secretScene, { restricted: '{{audience}}', editable: true })) +
    block('h2', 'Сюжетные зацепки') + block('ul', '{{hooks}}', { editable: !player }) +
    (player ? '' : block('p', privately, { restricted: '{{audience}}', editable: true })) +
    k('Backlinks', { items: '{{links}}' });
  return artboard(stem, label, height,
    lead(player, player ? '' : gmButton) + inColumn(narrative), {
      ...(!player && gmLinks), crumbs: crumbs(session, player), properties: planProperties(player), ...(!player && { recLink: makeRecLink(session, linked) }),
      scenes: visibleScenes, events: visibleEvents, hooks: visibleHooks,
      ...(!player && { audience }), linkedCols: dbColumns, linkedRows: linkedRows(player), tableWidth: 670,
      linkedSubtitle: [{ text: 'База «НПС»', href: db(player ? 'Player' : 'Table') }, 'Сессия: Сессия 14'],
      leadCard: linkCardProps(rows[0]), addedCard: linkCardProps(rows[1]),
      ...(panel && { pickerItems, noRecords: [] }),
      ...(configureView && { group, databases: ['НПС', 'Локации', 'Фракции'] }),
      links: [],
    }, player ? playerShell : shell);
}

const sessionCols = [{ label: 'Название', icon: 'text' }, { label: 'Дата', icon: 'calendar' }, { label: 'Статус', icon: 'select' }];
const sessionRows = [
  [recordTitle(session, to('Peek')), sessionDate, status('Запланирована', 'info')],
];
const sessionTemplates = [{ name: 'Сессия · план', createHref: to('Empty') }];
const sessionTableVals = {
  crumbs: activeSession, columns: sessionCols, rows: sessionRows, tableWidth: 550, properties: planProperties(),
};
const sessionTable = () => k('DataTable', { columns: '{{columns}}', rows: '{{rows}}', database: '{{database}}', minWidth: '{{tableWidth}}', flush: false });
function list(stem, name, { peek = false, menu = false } = {}) {
  const title = heading('Сессии');
  const overlay = menu
    ? '<div style="position: absolute; z-index: 3; top: 48px; right: 0">' +
      k('TemplateMenu', { items: '{{templates}}' }) + '</div>' : '';
  const table = '<div style="position: relative; flex: 1 1 560px; min-width: 0">' + sessionTable() + overlay + '</div>';
  // The half-screen session peek is the editable session page (ADR 0046).
  const preview = !peek ? undefined : k('RecordPeek', { layout: 'split', title: session, save: 'saved', expandHref: to('Plan'), closeHref: to('Database') },
    k('PropertyList', { items: '{{properties}}', editable: true }) + block('p', '{{recLink}}') +
    block('h2', 'Сцены') + block('ul', '{{scenes}}', { editable: true }) +
    block('h2', 'События') + block('ul', '{{events}}', { editable: true }) +
    block('h2', 'Сюжетные зацепки') + block('ul', '{{hooks}}', { editable: true }) + k('Backlinks', { items: '{{links}}' }));
  return artboard(stem, name, menu || peek ? 900 : 890, title + table, {
      ...sessionTableVals, scenes: visibleScenes, events: visibleEvents, hooks: visibleHooks, links: [], recLink: makeRecLink(session), templates: sessionTemplates,
      database: {
        label: 'Сессии', tabs: [{ label: 'Предстоящие', href: to('Database'), active: true }],
        newLabel: 'Новая', newHref: to('Empty'), menuHref: to('Templates'), menuOpen: menu,
        selectable: true, openRow: peek ? 0 : undefined, calculations: [{ label: 'Количество', value: sessionRows.length }],
      },
    }, { ...shell, aside: preview });
}

const defaultSections = ['Сцены', 'НПС', 'События', 'Сюжетные зацепки'];
const emptyBody = defaultSections.map((title) =>
  block('h2', title) + block('p', null, { editable: true, placeholder: 'Введите текст или «/» для выбора блока' })).join('');
const modes = [
  { value: 'local', icon: 'monitor', title: 'На этом компьютере', description: 'Аудио останется на вашем компьютере. В KMS попадёт только транскрипт.',
    status: { status: 'online', text: 'Помощник ПК Вики на связи' } },
  { value: 'server', icon: 'server', title: 'На сервере KMS', description: 'Аудио загрузится в файлы. Распознавание оплачивается через ваш доступ к AI.' },
];
const createRecording = (name, returnTo, route) => k('Dialog', {
  title: 'Создать аудиозапись', description: 'Название файла в KMS: «' + name + ' · аудиозапись».', modal: false, width: '{{dialogWidth}}',
}, k('Field', { label: 'Аудиофайл', kind: 'file', accept: 'audio/*' }) + k('ModeChoice', { legend: 'Где распознать', options: '{{modes}}', value: route }) +
  actions(button('Создать и распознать', { unavailable: true, hint: 'Сначала выберите аудиофайл.' }),
    button('Отмена', { variant: 'secondary', href: to(returnTo) })));

const group = { operator: 'И', conditions: [{ property: 'Сессия', properties: ['Сессия'], operator: 'содержит', operators: ['содержит'], value: session }] };
function desktopBoards() {
  return [
    list('Database', 'Сессии · таблица'),
    list('Templates', 'Сессии · шаблон плана', { menu: true }),
    list('Peek', 'Сессия 14 · боковой просмотр', { peek: true }),
    plan('Plan', 'Сессия 14 · план мастера'),
    plan('Insert', 'Сессия 14 · меню вставки карточки', { panel: insertion, height: 1830 }),
    plan('Picker', 'Сессия 14 · выбор карточки', { panel: picker(), height: 1860 }),
    plan('PickerEmpty', 'Сессия 14 · поиск карточек без результатов', { panel: picker(true), height: 1840 }),
    plan('CardAdded', 'Сессия 14 · карточка добавлена', { inserted: true, height: 1720 }),
    plan('ViewInsert', 'Сессия 14 · вставка связанного представления', { panel: linkedPicker, configureView: true, height: 1600 }),
    plan('ViewSettings', 'Сессия 14 · фильтр связанного представления', {
      configureView: true, height: 1900,
      panel: k('Field', { label: 'Исходная база', kind: 'select', options: '{{databases}}', value: 'НПС' }) + filter,
    }),
    artboard('Recording', 'Сессия 14 · создание аудиозаписи', 960, lead(false, gmButton) + createRecording(session, 'Plan', 'server'), {
      ...gmLinks, crumbs: crumbs(session), properties: planProperties(), recLink: makeRecLink(session), modes, dialogWidth: 580,
    }),
    plan('RecordingLinked', 'Сессия 14 · ссылка на аудиозапись', { linked: true }),
    artboard('Empty', 'Сессия 15 · план из шаблона', 1080,
      lead(false, gmButtonNext, nextSession) + inColumn(emptyBody), {
        ...gmLinks, crumbs: crumbs(nextSession), properties: templateProperties, recLink: makeRecLink(nextSession),
      }),
    artboard('RecordingNext', 'Сессия 15 · создание аудиозаписи', 960,
      lead(false, gmButtonNext, nextSession) + createRecording(nextSession, 'Empty', 'local'), {
        ...gmLinks, crumbs: crumbs(nextSession), properties: templateProperties, recLink: makeRecLink(nextSession), modes, dialogWidth: 580,
      }),
    plan('Player', 'Сессия 14 · план игрока', { player: true }),
  ];
}

// ---- Phone layout (ADR 0053) ----
// A session row opens the plan as a full page: the phone has no side peek. Menus, pickers, the view setup and
// the recording dialog are bottom sheets. Recognition on this computer needs the helper, so the phone offers the server only.
const phoneTo = (stem) => '#artboard-DS-Session-Phone' + (stem ? '-' + stem : '');
const phoneBar = k('MobileBar', { workspace: 'Пепел Вейрмута', switcher: true });
const phoneCreatedRecording = '#artboard-DS-Transcript-Phone-Server';
const phoneRecLink = (name, linked = false) => {
  const [label, item] = makeRecLink(name, linked);
  return [label, { ...item, href: linked ? phoneCreatedRecording
    : name === session ? '#artboard-DS-Audio-Phone' : phoneTo('RecordingNext') }];
};
const phoneGmButton = (name) => button('Открыть экран мастера', { icon: 'board', variant: 'secondary', href: name === nextSession ? '#artboard-DS-Board-Phone-Created' : '#artboard-DS-Board-Phone-Gm' });
const phoneLead = (player = false, name = session) =>
  k('PageHeader', { title: name, breadcrumbs: '{{crumbs}}', menu: !player, access: !player, save: player ? undefined : 'saved' })
  + properties + (player ? '' : phoneGmButton(name) + block('p', '{{recLink}}', { editable: true }) + block('p', makeGmLinkAttr(name), { editable: true }));
const phoneLinkedView = (player) => k('LinkedView', {
  title: sourceTitle, href: db(player ? 'Player' : 'Table'), subtitle: '{{linkedSubtitle}}', layout: 'phone',
  columns: '{{linkedCols}}', rows: '{{linkedRows}}', count: '{{linkedCount}}', editable: !player, footer: false,
});
function phoneNarrative({ player = false, inserted = false, active = '' } = {}) {
  const rows = player ? playerNpcRows : npcRows;
  return block('h2', 'Сцены') + block('ul', '{{scenes}}', { editable: !player })
    + block('h2', 'НПС') + card(npc, db(player ? 'PlayerRecord' : 'Record'), 'NPC 017', '{{leadCard}}')
    + (inserted ? card('Лена Край', db('SecondRecord'), 'NPC 021', '{{addedCard}}') : '')
    + active + phoneLinkedView(player)
    + block('h2', 'События') + block('ul', '{{events}}', { editable: !player })
    + (player ? '' : block('p', secretScene, { restricted: '{{audience}}', editable: true }))
    + block('h2', 'Сюжетные зацепки') + block('ul', '{{hooks}}', { editable: !player })
    + (player ? '' : block('p', privately, { restricted: '{{audience}}', editable: true }))
    + k('Backlinks', { items: '{{links}}' });
}
const phonePlanVals = (player = false, extra = {}) => ({
  ...(!player && gmLinks), crumbs: crumbs(session, player), properties: planProperties(player), ...(!player && { recLink: phoneRecLink(session) }),
  scenes: visibleScenes, events: visibleEvents, hooks: visibleHooks, ...(!player && { audience }),
  linkedCols: dbColumns, linkedRows: linkedRows(player), linkedCount: (player ? playerNpcRows : npcRows).length,
  linkedSubtitle: [{ text: 'База «НПС»', href: db(player ? 'Player' : 'Table') }, 'Сессия: Сессия 14'],
  leadCard: linkCardProps((player ? playerNpcRows : npcRows)[0]), addedCard: linkCardProps(npcRows[1]), links: [], ...extra,
});
const phonePlan = (opts) => phoneLead(opts && opts.player) + phoneNarrative(opts);
const phoneEmptyBody = defaultSections.map((title) =>
  block('h2', title) + block('p', null, { editable: true, placeholder: 'Введите текст или нажмите «+»' })).join('');
const phoneActive = block('p', null, { placeholder: 'Введите текст или нажмите «+»', editable: true, active: true, caret: true });

const phoneSessions = k('PageHeader', { title: 'Сессии', breadcrumbs: '{{crumbs}}', menu: false, access: false })
  + k('DataTable', { columns: '{{columns}}', rows: '{{rows}}', database: '{{database}}', layout: 'phone', flush: false });
const phoneSessionVals = (menuOpen = false) => ({
  ...sessionTableVals, rows: [[recordTitle(session, phoneTo('Plan')), sessionDate, status('Запланирована', 'info')]],
  database: {
    label: 'Сессии', tabs: [{ label: 'Предстоящие', href: phoneTo(), active: true }],
    newLabel: 'Новая', newHref: phoneTo('Empty'), menuHref: phoneTo('Templates'), menuOpen,
    calculations: [{ label: 'Количество', value: 1 }],
  },
  templates: sessionTemplates,
});

const phoneInsert = k('BottomSheet', { title: 'Вставить блок', full: true }, k('InsertMenu', { layout: 'phone', query: 'карточ', recordCards: true, focused: -1 }));
const phonePicker = (empty = false) => k('BottomSheet', { title: 'Вставить карточку записи', full: true, backLabel: 'К вставке блока' },
  k('PagePicker', { layout: 'phone', label: 'Название записи', resultsLabel: 'Доступные записи', placeholder: 'Название записи', query: empty ? 'Ленна' : 'Лена',
    items: empty ? '{{noRecords}}' : '{{pickerItems}}', emptyText: 'Нет доступных записей с таким названием. Исправьте запрос или очистите поле.' }));
const phoneViewSettings = k('BottomSheet', { title: 'Связанное представление', description: 'Таблица из базы со своим фильтром', full: true },
  k('Field', { label: 'Исходная база', kind: 'select', options: '{{databases}}', value: 'НПС' }) + k('FilterBuilder', { layout: 'phone', group: '{{group}}' })
  + k('SheetActions', {}, button('Отмена', { variant: 'secondary', href: phoneTo('Plan') }) + button('Применить', { href: phoneTo('Plan') })));
const phoneModes = [
  { ...modes[0], disabled: true, status: undefined, reason: 'Доступно на компьютере с помощником. На телефоне аудио распознаётся на сервере.' },
  modes[1],
];
const phoneRecording = k('BottomSheet', { title: 'Создать аудиозапись', description: 'Название файла в KMS: «' + session + ' · аудиозапись».', full: true },
  k('Field', { label: 'Аудиофайл', kind: 'file', accept: 'audio/*' }) + k('ModeChoice', { legend: 'Где распознать', options: '{{phoneModes}}', value: 'server' })
  + k('SheetActions', {}, button('Отмена', { variant: 'secondary', href: phoneTo('Plan') }) + button('Создать и распознать', { unavailable: true, hint: 'Сначала выберите аудиофайл.' })));

function phoneBoards() {
  // Session links in the phone boards go to their phone boards.
  const phoneSessionLinks = (b) => ({ ...b, html: b.html.replace(/#artboard-DS-Session-(Database|Empty|Plan|Player)(?![A-Za-z-])/g,
    (m, stem) => phoneTo(stem === 'Database' ? '' : stem))
    .replace(/#artboard-DS-Board-(Gm|Created)(?![A-Za-z-])/g, '#artboard-DS-Board-Phone-$1') });
  const pb = (stem, title, height, parts, vals) => phoneSessionLinks(phoneDatabaseLinks(phoneBoard('DS-Session-Phone' + (stem ? '-' + stem : ''), title, height, { bar: phoneBar, ...parts }, vals)));
  return [
    pb('', 'Сессии · телефон, список', 844, { body: phoneSessions }, phoneSessionVals()),
    pb('Templates', 'Сессии · телефон, создание из шаблона', 844, { body: phoneSessions,
      overlay: k('BottomSheet', { title: 'Создать запись', flush: true }, k('TemplateMenu', { layout: 'phone', items: '{{templates}}' })) }, phoneSessionVals(true)),
    pb('Plan', 'Сессия 14 · телефон, план мастера', 2389, { body: phonePlan() }, phonePlanVals()),
    pb('Insert', 'Сессия 14 · телефон, вставка карточки', 844, { body: phonePlan({ active: phoneActive }), overlay: phoneInsert }, phonePlanVals()),
    pb('Picker', 'Сессия 14 · телефон, выбор карточки', 844, { body: phonePlan({ active: phoneActive }), overlay: phonePicker() }, phonePlanVals(false, { pickerItems })),
    pb('PickerEmpty', 'Сессия 14 · телефон, карточка не найдена', 844, { body: phonePlan({ active: phoneActive }), overlay: phonePicker(true) }, phonePlanVals(false, { noRecords: [] })),
    pb('CardAdded', 'Сессия 14 · телефон, карточка добавлена', 2527, { body: phonePlan({ inserted: true }) }, phonePlanVals()),
    pb('ViewSettings', 'Сессия 14 · телефон, фильтр связанного представления', 844, { body: phonePlan(), overlay: phoneViewSettings },
      phonePlanVals(false, { group, databases: ['НПС', 'Локации', 'Фракции'] })),
    pb('Recording', 'Сессия 14 · телефон, создание аудиозаписи', 844, { body: phonePlan(), overlay: phoneRecording }, phonePlanVals(false, { phoneModes })),
    pb('RecordingLinked', 'Сессия 14 · телефон, аудиозапись связана', 2363, { body: phonePlan() },
      phonePlanVals(false, { recLink: phoneRecLink(session, true) })),
    pb('RecordingNext', 'Сессия 15 · телефон, создание аудиозаписи', 844, { body: phoneLead(false, nextSession) + phoneEmptyBody,
      overlay: k('BottomSheet', { title: 'Создать аудиозапись', description: 'Сессия 15 · аудиозапись', full: true, closeHref: phoneTo('Empty') },
        k('Field', { label: 'Аудиофайл', kind: 'file', accept: 'audio/*' }) + k('ModeChoice', { legend: 'Где распознать', options: '{{phoneModes}}', value: 'server' }) +
        k('SheetActions', {}, button('Отменить', { variant: 'secondary', href: phoneTo('Empty') }) +
          button('Создать и распознать', { unavailable: true, hint: 'Сначала выберите аудиофайл.' }))) },
      { ...gmLinks, crumbs: crumbs(nextSession), properties: templateProperties, recLink: phoneRecLink(nextSession), phoneModes }),
    pb('Empty', 'Сессия 15 · телефон, план из шаблона', 1176, { body: phoneLead(false, nextSession) + phoneEmptyBody }, {
      ...gmLinks, crumbs: crumbs(nextSession), properties: templateProperties, recLink: phoneRecLink(nextSession) }),
    pb('Player', 'Сессия 14 · телефон, план игрока', 1710, { body: phonePlan({ player: true }) }, phonePlanVals(true)),
  ];
}

export function boards() {
  return [...desktopBoards(), ...phoneBoards()];
}
