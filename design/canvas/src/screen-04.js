// Screen 4 · Record Database and Entity Card. Run npm run design:build -- --page screen-04.
import { board, phoneBoard, mount as k, NOTE, ROW } from '../../../tools/design/lib/artboard.js';

export const page = 'screen-04';

const to = (stem) => '#artboard-DS-Database-' + stem;
const button = (text, props) => k('Button', props, text);
const field = (props) => k('Field', props);
const block = (kind, value, props) => k('Block', { kind, ...(kind === 'ul' ? { items: value } : { content: value }), ...props });
const empty = (title, description, icon, children) => k('EmptyState', { title, description, icon }, children);
const actions = (...controls) => '<div ' + ROW + '>' + controls.join('') + '</div>';
const cell = (kind, text, attrs) => ({ kind, text, ...attrs });
const title = (text, stem) => cell('title', text, { href: to(stem), icon: 'card' });
const relation = (text, stem) => stem ? cell('relation', text, { href: to(stem) }) : text;
const date = (text, day) => cell('date', text, { dateTime: '2026-11-' + day });
const rollup = (value) => cell('rollup', String(value));
const person = (name) => cell('person', name);
const disposition = (value, tone) => cell('select', value, { tone });

const npc = 'Илмар Ворс';
const location = 'Северная переправа';
const faction = 'Гильдия паромщиков';
const npcCols = [
  { label: 'Имя', icon: 'text' },
  { label: 'Локация', icon: 'relation', href: to('Property') },
  { label: 'Фракция', icon: 'relation' },
  { label: 'Сессии', icon: 'list' },
  { label: 'Ответственный', icon: 'user' },
  { label: 'Отношение', icon: 'select' },
  { label: 'Встреча', icon: 'calendar' },
  { label: 'Заметки мастера', icon: 'lock' },
];
const rows = [
  [title(npc, 'Peek'), relation(location, 'Location'), relation(faction, 'Faction'), rollup(3), person('Вика'), disposition('Союзник', 'success'), date('28 ноя', '28'), 'Ждёт ответ на письмо'],
  [title('Лена Край', 'SecondRecord'), relation('Нижний город'), relation(faction, 'Faction'), rollup(2), person('Борис'), disposition('Нейтральное', 'neutral'), date('28 ноя', '28'), ''],
  [title('Саль Тихий', 'ThirdRecord'), relation('Вейрмут'), relation('Орден Фонаря'), rollup(1), person('Олег'), disposition('Нейтральное', 'neutral'), date('29 ноя', '29'), ''],
  [title('Ночной дозорный', 'FourthRecord'), relation(location, 'Location'), null, rollup(1), person('Вика'), disposition('Враждебное', 'danger'), date('30 ноя', '30'), 'Знает про тайный ход'],
];
const playerCols = npcCols.slice(0, -1).map(({ label, icon }) => ({ label, icon }));
const playerCell = (value) => {
  if (value?.kind !== 'relation') return value;
  if (value.href === to('Location')) return relation(value.text, 'PlayerLocation');
  if (value.href === to('Faction')) return relation(value.text, 'PlayerFaction');
  return value;
};
const playerRecordStems = ['PlayerRecord', 'PlayerSecond', 'PlayerThird'];
const playerRows = rows.slice(0, 3).map((row, index) => {
  const visibleCells = row.slice(0, -1).map(playerCell);
  visibleCells[0] = title(row[0].text, playerRecordStems[index]);
  if (index === 0) visibleCells[3] = rollup(2);
  return visibleCells;
});

const tabs = [
  { label: 'Сессия 14', href: to('Table') },
  { label: 'Союзники', href: to('Allies') },
];
const tools = [
  { label: 'Поиск', icon: 'search', href: to('Search') },
  { label: 'Фильтр', icon: 'filter', href: to('Filter') },
  { label: 'Сортировка', icon: 'list', href: to('Sort') },
  { label: 'Вид', icon: 'settings', href: to('View') },
];
const selection = (clearHref) => ({ clearHref, actions: [{ label: 'Изменить свойство' }, { label: 'Дублировать' }] });
const sessionFilter = [{ label: 'Сессия: Сессия 14' }];
const advancedGroup = {
  operator: 'И', conditions: [
    { property: 'Сессия', properties: ['Сессия', 'Локация', 'Отношение'], operator: 'это', operators: ['это', 'не это'], value: 'Сессия 14' },
    { property: 'Локация', properties: ['Сессия', 'Локация', 'Отношение'], operator: 'содержит', operators: ['содержит', 'не содержит'], value: location },
    { operator: 'ИЛИ', conditions: [
      { property: 'Отношение', properties: ['Локация', 'Отношение'], operator: 'это', operators: ['это', 'не это'], value: 'Союзник', values: ['Союзник', 'Нейтральное', 'Враждебное'] },
      { property: 'Отношение', properties: ['Локация', 'Отношение'], operator: 'это', operators: ['это', 'не это'], value: 'Нейтральное', values: ['Союзник', 'Нейтральное', 'Враждебное'] },
    ] },
  ],
};
const templateItems = [{ name: 'НПС · базовый', createHref: to('NewRecord'), editHref: to('TemplateEdit') }];

const heading = (name, extra = {}) => k('PageHeader', { title: name, breadcrumbs: '{{crumbs}}', menu: false, ...extra });
const colsFor = (columns, readOnly) => readOnly ? columns.map(({ label, icon }) => ({ label, icon })) : columns;
const calculations = (data) => [
  { label: 'Количество', value: data.length }, null, null, { label: 'Сумма', value: data.reduce((total, row) => total + Number(row[3].text), 0) },
];
const dbConfig = ({ active = 'Сессия 14', activeTool, filters = sessionFilter, rows: data = rows, readOnly = false, ...extra } = {}) => ({
  label: 'Записи базы НПС',
  tabs: tabs.map((tab) => ({ ...tab, active: tab.label === active })),
  tools: tools.map((tool) => ({ ...tool, active: tool.label === activeTool })),
  selectable: true, addProperty: true, readOnly,
  newLabel: 'Новая', newHref: to('BlankRecord'), menuHref: to('Templates'),
  filters,
  calculations: calculations(data), ...extra,
});
const table = (extra) => k('DataTable', { columns: '{{columns}}', rows: '{{rows}}', database: '{{database}}', flush: false, ...extra });
const frame = (main, side) => side ? '<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start">' +
  '<div style="flex: 1 1 570px; min-width: 0">' + main + '</div><div style="flex: 0 1 350px; min-width: 0">' + side + '</div></div>' : main;
const body = (html) => '<div style="max-width: 720px; display: flex; flex-direction: column; gap: 12px">' + html + '</div>';
const crumbs = (name, database) => [{ text: 'Базы' }, ...(database ? [{ text: database, href: database === 'НПС' ? to('Table') : undefined }] : []), { text: name }];
const ownerNav = { npc: to('Table'), locations: to('Location'), factions: to('Faction'), sessions: '#artboard-DS-Session-Database', random: to('Random') };
const playerNav = { npc: to('Player'), locations: to('PlayerLocation'), factions: to('PlayerFaction'), sessions: '#artboard-DS-Session-Player' };
const shell = { current: 'npc', width: 1060, navLinks: ownerNav };
const playerShell = { ...shell, account: 'Борис', navLinks: playerNav };
const artboard = (name, label, height, html, values, opts = shell) => board('DS-Database-' + name, label, height, html, values, opts);

const npcProperties = [
  { icon: 'relation', label: 'Локация', value: relation(location, 'Location') },
  { icon: 'relation', label: 'Фракция', value: relation(faction, 'Faction') },
  { icon: 'list', label: 'Сессии', value: rollup(3) },
  { icon: 'user', label: 'Ответственный', value: person('Вика') },
  { icon: 'select', label: 'Отношение', value: disposition('Союзник', 'success') },
  { icon: 'calendar', label: 'Встреча', value: date('28 ноября 2026', '28') },
  { icon: 'lock', label: 'Заметки мастера', value: 'Ждёт ответ на письмо' },
];
const playerProps = npcProperties.slice(0, -1).map((property) =>
  ({ ...property, value: property.label === 'Сессии' ? rollup(2) : playerCell(property.value) }));
const summary = 'Илмар следит за мостом через Северную переправу. Он пропускает отряд после разговора у сторожки.';
const gmOnly = 'Попросит отряд передать ответ гильдии, если ему покажут печать.';
const propertyList = k('PropertyList', { items: '{{properties}}' });
const recordBody = (player = false) => block('h2', 'История') + block('p', summary, { editable: !player }) +
  (player ? '' : block('p', gmOnly, { editable: true, restricted: '{{gmOnly}}' })) + k('Backlinks', { items: '{{links}}' });
// The half-screen record peek is the editable record page (ADR 0046).
const peek = (close, { width, resizing, player = false, properties = '{{properties}}', body } = {}) => k('RecordPeek', {
  layout: 'split', title: npc, save: player ? undefined : 'saved', width, resizing,
  expandHref: to(player ? 'PlayerRecord' : 'Record'), closeHref: to(close),
}, k('PropertyList', { items: properties, editable: !player, addHref: player ? undefined : to('PeekEdit') }) + (body ?? recordBody(player)));
const insertBody = block('h2', 'История') + block('p', summary, { editable: true }) +
  block('p', '/', { editable: true, active: true, caret: true }) +
  '<div style="margin: -4px 0 0 28px">' + k('InsertMenu', { recordCards: true }) + '</div>';
const dispositionEditor = { label: 'Отношение', options: [
  { label: 'Союзник', tone: 'success', selected: true }, { label: 'Нейтральное', tone: 'neutral' }, { label: 'Враждебное', tone: 'danger' }] };
const npcValues = {
  properties: npcProperties,
  gmOnly: { names: ['Вика'] },
  links: [{ title: 'Сессия 14', icon: 'database', context: 'План встречи у Северной переправы', href: '#artboard-DS-Session-Plan' }],
};

function npcTable(stem, label, { height = 890, data = rows, columns = npcCols, db = {}, after = '', side, popover, alignProperty = false, values = {}, player = false } = {}) {
  return artboard(stem, label, height, heading('НПС', { access: !player }) +
    '<div style="position: relative">' + table() +
      (side ? '<p ' + NOTE + '>Прокрутите таблицу вправо, чтобы увидеть все свойства.</p>' : '') + (popover
      ? '<div style="position: absolute; z-index: 3; top: ' + (alignProperty ? '130px; left: min(20%, 180px)' : '50px; right: 0') +
        '; width: min(100%, 610px); display: flex; justify-content: ' + (alignProperty ? 'flex-start' : 'flex-end') + '">' + popover + '</div>' : '') + '</div>' + after, {
    crumbs: crumbs('НПС'), columns: colsFor(columns, player), rows: data, database: dbConfig({ rows: data, readOnly: player, ...db }),
    ...values,
  }, { ...(player ? playerShell : shell), width: null, padding: side ? '40px 24px 56px' : '40px 24px 56px 48px', aside: side });
}

const smallDialog = (titleText, children) => k('Dialog', { title: titleText, modal: false, scrim: false, closable: false }, children);
const done = (text) => actions(button(text, { href: to('Table') }), button('Отмена', { variant: 'secondary', href: to('Table') }));
const sort = smallDialog('Сортировка',
  field({ kind: 'select', label: 'Свойство', value: 'Встреча', options: '{{sortColumns}}' }) +
  field({ kind: 'select', label: 'Порядок', value: 'Сначала ближайшие', options: '{{sortOrders}}' }) +
  button('Добавить сортировку', { variant: 'text', icon: 'plus' }) + done('Готово'));
const view = smallDialog('Параметры представления',
  field({ label: 'Название', value: 'Сессия 14' }) +
  field({ kind: 'select', label: 'Свойства', value: 'Все доступные', options: '{{visibility}}' }) +
  field({ kind: 'select', label: 'Группировка', value: 'Без группировки', options: '{{groups}}' }) +
  field({ kind: 'select', label: 'Текст в строках', value: 'Переносить', options: '{{wrapping}}' }) + done('Сохранить'));
const propertyActions = [
  { label: 'Переименовать', icon: 'edit' },
  { label: 'Изменить тип', icon: 'settings' },
  { label: 'Фильтровать по свойству', icon: 'filter', href: to('Filter') },
  { label: 'Сортировать по свойству', icon: 'list', href: to('Sort') },
  { label: 'Скрыть в представлении', icon: 'eyeOff' },
  { label: 'Удалить свойство', icon: 'trash' },
];
const presetNotes = 'Добавьте, где найти персонажа, чего он хочет и что готов рассказать.';
const templateRecord = (name, create) => heading(name, { access: false, save: create ? undefined : 'saved' }) + body(
  (create ? k('Notice', { title: 'Запись из шаблона «НПС · базовый»', description: 'Локация, отношение и подсказка уже заполнены.', icon: 'page' }) : '') +
  field({ label: create ? 'Имя персонажа' : 'Название шаблона', value: create ? '' : name }) +
  field({ kind: 'select', label: 'Локация', value: location, options: '{{locations}}' }) +
  field({ kind: 'select', label: 'Отношение', value: 'Нейтральное', options: '{{dispositions}}' }) +
  block('h2', 'История') + block('p', presetNotes, { editable: true }) +
  done(create ? 'Создать запись' : 'Сохранить шаблон'));
const templateValues = { locations: [location, 'Вейрмут', 'Нижний город'], dispositions: ['Союзник', 'Нейтральное', 'Враждебное'] };

function secondaryRecord(stem, name, text, row, player = false, edit = false) {
  const columns = player ? playerCols : npcCols;
  const properties = columns.slice(1).map((column, index) => ({ label: column.label, icon: column.icon, value: row[index + 1] }));
  const breadcrumbs = player ? [{ text: 'НПС', href: to('Player') }, { text: name }] : crumbs(name, 'НПС');
  const content = propertyList + block('h2', 'История') + block('p', text, { editable: edit, active: edit });
  return artboard(stem, name, 900, heading(name, { access: !player, save: edit ? 'saved' : undefined }) + body(content),
    { crumbs: breadcrumbs, properties }, player ? playerShell : shell);
}

function playerRelated(stem, name, text, properties, current) {
  return artboard(stem, name, 900, heading(name, { access: false }) + body(propertyList + block('h2', 'Описание') + block('p', text)), {
    crumbs: [{ text: 'НПС', href: to('Player') }, { text: name }], properties,
  }, { ...playerShell, current });
}

const random = 'Случайные встречи';
const randomCols = [{ label: 'Встреча', icon: 'text' }, { label: 'Вес', icon: 'number' }, { label: 'Связанная карточка', icon: 'relation' }];
const randomRows = [
  ['Письмо у моста', '3', relation(npc, 'Record')],
  ['Торговцы на рассвете', '2', relation(location, 'Location')],
  ['Гильдейский обход', '1', relation(faction, 'Faction')],
];
function randomTable(stem, name, { drawn = false, emptyList = false } = {}) {
  const data = emptyList ? [] : randomRows;
  const calculations = [{ label: 'Количество', value: data.length }, { label: 'Сумма весов', value: emptyList ? 0 : 6 }];
  const header = k('PageHeader', { title: random, breadcrumbs: '{{crumbs}}', menu: false }, button('Бросить', {
    icon: 'dice', href: emptyList ? undefined : to('RandomDraw'), unavailable: emptyList,
    hint: emptyList ? 'Добавьте строку с положительным весом и связанной карточкой.' : 'Чем выше вес, тем вероятнее встреча.',
  }));
  const result = drawn ? k('Notice', { title: 'Выпало: Письмо у моста', description: 'Открыта связанная карточка «Илмар Ворс».', icon: 'check' }) : '';
  return artboard(stem, name, drawn ? 940 : 890,
    header + result + table() +
    (emptyList ? empty('Таблица пуста', 'Бросок появится после добавления строки с весом и связанной карточкой.', 'database') : ''), {
      ...npcValues, crumbs: crumbs(random), columns: randomCols, rows: data,
      database: { label: random, tabs: [{ label: 'Встречи', active: true, href: to('Random') }], calculations },
    }, { ...shell, current: 'random', aside: drawn ? peek('Random') : undefined });
}

function desktopBoards() {
  return [
    npcTable('Table', 'НПС · представление сессии'),
    npcTable('Allies', 'НПС · сохранённое представление', { data: rows.slice(0, 1), db: { active: 'Союзники', filters: [{ label: 'Отношение: Союзник' }] } }),
    npcTable('Search', 'НПС · поиск по таблице', { data: rows.slice(0, 1), db: { activeTool: 'Поиск', search: 'Илмар' } }),
    npcTable('Filter', 'НПС · расширенный фильтр', {
      height: 1080, db: { activeTool: 'Фильтр' },
      popover: k('FilterBuilder', { group: '{{group}}', applyHref: to('Filtered'), cancelHref: to('Table') }), values: { group: advancedGroup },
    }),
    npcTable('Filtered', 'НПС · фильтр применён', { data: rows.slice(0, 1), db: {
      filters: [{ label: 'Расширенный фильтр · 4 условия' }], clearHref: to('Table'),
    } }),
    npcTable('NoResults', 'НПС · фильтр без результатов', { data: [], db: { filters: [{ label: 'Локация: Старый маяк' }] },
      after: empty('Нет записей по этому фильтру', 'Измените условия или сбросьте фильтры, чтобы увидеть записи.', 'filter',
        button('Сбросить фильтры', { variant: 'secondary', href: to('Table') })) }),
    npcTable('Sort', 'НПС · сортировка', { height: 940, db: { activeTool: 'Сортировка' }, popover: sort,
      values: { sortColumns: ['Имя', 'Встреча', 'Сессии'], sortOrders: ['Сначала ближайшие', 'Сначала поздние'] } }),
    npcTable('View', 'НПС · параметры представления', { height: 940, db: { activeTool: 'Вид' }, popover: view,
      values: { visibility: ['Все доступные', 'Выбрать свойства'], groups: ['Без группировки', 'Локация', 'Отношение'], wrapping: ['Переносить', 'Одна строка'] } }),
    npcTable('Property', 'НПС · меню свойства', { height: 940,
      alignProperty: true, popover: k('PropertyMenu', { title: 'Локация', type: 'Связь', items: '{{propertyActions}}' }), values: { propertyActions } }),
    npcTable('Selected', 'НПС · выбранные строки', { db: { selectedRows: [0, 1], selection: selection(to('Table')) } }),
    npcTable('Peek', 'НПС · боковой просмотр', { height: 900, db: { openRow: 0 }, side: peek('Table'), values: npcValues }),
    npcTable('PeekEdit', 'НПС · боковой просмотр, изменение свойства', { height: 900, db: { openRow: 0 }, side: peek('Table', { properties: '{{editProperties}}' }),
      values: { ...npcValues, editProperties: npcProperties.map((p) => (p.label === 'Отношение' ? { ...p, editing: dispositionEditor } : p)) } }),
    npcTable('PeekInsert', 'НПС · боковой просмотр, вставка блока', { height: 1320, db: { openRow: 0 }, side: peek('Table', { body: insertBody }), values: npcValues }),
    npcTable('PeekResized', 'НПС · боковой просмотр уже', { height: 900, db: { openRow: 0 }, side: peek('Table', { width: 30, resizing: true }), values: npcValues }),
    npcTable('PlayerPeek', 'НПС · боковой просмотр игрока', { height: 900, player: true, data: playerRows, db: { openRow: 0 },
      side: peek('Player', { player: true, properties: '{{playerProperties}}' }), values: { ...npcValues, playerProperties: playerProps } }),
    artboard('Record', 'Илмар Ворс · карточка', 950, heading(npc, { save: 'saved' }) + body(propertyList + recordBody()),
      { ...npcValues, crumbs: crumbs(npc, 'НПС') }),
    secondaryRecord('SecondRecord', 'Лена Край', 'Выдаёт разрешения на перевозку у северных ворот.', rows[1]),
    secondaryRecord('ThirdRecord', 'Саль Тихий', 'Ведёт караван по северной дороге.', rows[2]),
    secondaryRecord('FourthRecord', 'Ночной дозорный', 'Охраняет мост после заката.', rows[3]),
    artboard('Location', 'Северная переправа · карточка', 900, heading(location) + body(propertyList + block('h2', 'Описание') +
      block('p', 'Мост через реку на северной дороге из Вейрмута. Перед мостом стоит сторожка.') + k('Backlinks', { items: '{{links}}' })),
    { crumbs: crumbs(location, 'Локации'), properties: [{ label: 'Смотритель', icon: 'relation', value: relation(npc, 'Record') }],
      links: [{ title: npc, href: to('Record'), context: 'Локация' }] }, { ...shell, current: 'locations' }),
    artboard('Faction', 'Гильдия паромщиков · карточка', 900, heading(faction) + body(propertyList + block('h2', 'Описание') +
      block('p', 'Гильдия обслуживает переправы по северной дороге.') + k('Backlinks', { items: '{{links}}' })),
    { crumbs: crumbs(faction, 'Фракции'), properties: [{ label: 'Смотритель', icon: 'relation', value: relation(npc, 'Record') },
      { label: 'Локация', icon: 'relation', value: relation(location, 'Location') }], links: [{ title: npc, href: to('Record'), context: 'Фракция' }] },
    { ...shell, current: 'factions' }),
    npcTable('Templates', 'НПС · меню шаблонов', { height: 940, db: { menuOpen: true },
      popover: k('TemplateMenu', { items: '{{items}}', blankHref: to('BlankRecord'), createTemplateHref: to('TemplateNew') }),
      values: { items: templateItems } }),
    artboard('NewRecord', 'НПС · запись из шаблона', 920, templateRecord('Новая запись', true), { ...templateValues, crumbs: crumbs('Новая запись', 'НПС') }),
    artboard('BlankRecord', 'НПС · пустая новая запись', 890, heading('Новая запись', { access: false }) + body(
      field({ label: 'Имя персонажа' }) + block('p', null, { editable: true, placeholder: 'Введите текст или «/» для выбора блока' }) + done('Создать запись')),
    { crumbs: crumbs('Новая запись', 'НПС') }),
    artboard('TemplateEdit', 'НПС · редактирование шаблона', 920, templateRecord('НПС · базовый', false), { ...templateValues, crumbs: crumbs('Редактирование шаблона', 'НПС') }),
    artboard('TemplateNew', 'НПС · новый шаблон', 920, templateRecord('Новый шаблон', false), { ...templateValues, crumbs: crumbs('Новый шаблон', 'НПС') }),
    randomTable('Random', 'Случайные встречи · взвешенные строки'),
    randomTable('RandomDraw', 'Случайные встречи · результат броска', { drawn: true }),
    randomTable('RandomEmpty', 'Случайные встречи · нет строк', { emptyList: true }),
    npcTable('Player', 'НПС · вид игрока', { data: playerRows, columns: playerCols, player: true,
      db: { tabs: [{ label: 'Сессия 14', href: to('Player'), active: true }], tools: [], clearHref: undefined } }),
    artboard('PlayerRecord', 'Илмар Ворс · вид игрока', 900,
      heading(npc, { access: false }) + body(propertyList + recordBody(true)), {
        properties: playerProps, links: [{ title: 'Сессия 14', icon: 'database', href: '#artboard-DS-Session-Player' }],
        crumbs: [{ text: 'Базы', href: to('Player') }, { text: 'НПС', href: to('Player') }, { text: npc }],
      }, playerShell),
    secondaryRecord('PlayerSecond', 'Лена Край', 'Выдаёт разрешения на перевозку у северных ворот.', playerRows[1], true, true),
    secondaryRecord('PlayerThird', 'Саль Тихий', 'Ведёт караван по северной дороге.', playerRows[2], true),
    playerRelated('PlayerLocation', location, 'Мост через реку на северной дороге из Вейрмута. Перед мостом стоит сторожка.',
      [{ label: 'Смотритель', icon: 'relation', value: relation(npc, 'PlayerRecord') }], 'locations'),
    playerRelated('PlayerFaction', faction, 'Гильдия обслуживает переправы по северной дороге.', [
      { label: 'Смотритель', icon: 'relation', value: relation(npc, 'PlayerRecord') },
      { label: 'Локация', icon: 'relation', value: relation(location, 'PlayerLocation') },
    ], 'factions'),
    npcTable('Empty', 'НПС · пустая база', { data: [], db: { filters: [], tabs: [{ label: 'Все записи', active: true }] },
      after: empty('В базе ещё нет записей', 'Создайте первую запись или выберите шаблон.', 'database',
        button('Выбрать шаблон', { variant: 'secondary', href: to('Templates') })) }),
  ];
}

// ---- Phone layout (ADR 0053) ----
// Records are a card list. View tabs scroll in one row; search, filter, sort and view are icon buttons beside «Новая».
// Filter, sort, view, the property menu, templates and value pickers open as bottom sheets. A record opens as a full page:
// a phone has no side peek. Column headers do not exist on a phone, so the property menu opens from the view sheet.
const pto = (stem) => '#artboard-DS-Database-Phone' + (stem ? '-' + stem : '');
const phoneBar = k('MobileBar', { workspace: 'Пепел Вейрмута', switcher: true });
const pTitle = (text, stem) => cell('title', text, { href: stem ? pto(stem) : undefined, icon: 'card' });
// A relation with no phone board of its own reads as plain text, as relations without a card do on desktop.
const pRelation = (text, stem) => stem ? cell('relation', text, { href: pto(stem) }) : text;
const pRecordStems = ['Record', 'SecondRecord', 'ThirdRecord', 'FourthRecord'];
const pRow = (row, index, player) => row.map((value, i) => {
  if (i === 0) return pTitle(value.text, player ? (index === 0 ? 'PlayerRecord' : undefined) : pRecordStems[index]);
  if (value?.kind !== 'relation' || !value.href) return value;
  if (value.href === to('Location')) return pRelation(value.text, player ? 'PlayerLocation' : 'Location');
  return pRelation(value.text);
});
const pRows = rows.map((row, i) => pRow(row, i));
const pPlayerRows = playerRows.map((row, i) => pRow(row, i, true));
const pTools = [
  { label: 'Поиск', icon: 'search', href: pto('Search') },
  { label: 'Фильтр', icon: 'filter', href: pto('Filter'), popup: true },
  { label: 'Сортировка', icon: 'list', href: pto('Sort'), popup: true },
  { label: 'Вид', icon: 'settings', href: pto('View'), popup: true },
];
const pDb = ({ active = 'Сессия 14', activeTool, filters = sessionFilter, data = pRows, readOnly = false, ...extra } = {}) => ({
  label: 'Записи базы НПС',
  tabs: [{ label: 'Сессия 14', href: pto() }, { label: 'Союзники', href: pto('Allies') }].map((tab) => ({ ...tab, active: tab.label === active })),
  tools: pTools.map((tool) => ({ ...tool, active: tool.label === activeTool })),
  readOnly, newLabel: 'Новая', newHref: pto('BlankRecord'), menuHref: pto('Templates'),
  filters, calculations: calculations(data), ...extra,
});
const pCrumbs = (name, database) => [{ text: 'Базы' }, ...(database ? [{ text: database, href: database === 'НПС' ? pto() : undefined }] : []), { text: name }];
const pList = k('DataTable', { columns: '{{columns}}', rows: '{{rows}}', database: '{{database}}', layout: 'phone', flush: false });
const pListVals = ({ data = pRows, player = false, ...db } = {}) => ({
  crumbs: pCrumbs('НПС'), columns: colsFor(player ? playerCols : npcCols, true), rows: data,
  database: pDb({ data, readOnly: player, ...db }),
});
const pListBody = (after = '', player = false) => heading('НПС', { access: !player }) + pList + after;
const pButton = (text, href, variant) => button(text, { href, variant });
const pActions = (primary, href = pto()) => k('SheetActions', {}, pButton('Отмена', href, 'secondary') + pButton(primary, href));

const pFilter = k('BottomSheet', { title: 'Расширенный фильтр', description: 'Условия текущего представления', full: true },
  k('FilterBuilder', { layout: 'phone', group: '{{group}}' }) + k('SheetActions', {}, pButton('Отмена', pto(), 'secondary') + pButton('Применить', pto('Filtered'))));
const pSort = k('BottomSheet', { title: 'Сортировка' },
  field({ kind: 'select', label: 'Свойство', value: 'Встреча', options: '{{sortColumns}}' }) +
  field({ kind: 'select', label: 'Порядок', value: 'Сначала ближайшие', options: '{{sortOrders}}' }) +
  button('Добавить сортировку', { variant: 'text', icon: 'plus' }) + pActions('Готово'));
// The view sheet also lists the properties: on a phone it replaces the column headers.
const pViewProperties = [{ heading: 'Свойства' }, ...npcCols.slice(1).map((column) => ({ icon: column.icon, label: column.label, chevron: true, href: column.label === 'Локация' ? pto('Property') : undefined })),
  { icon: 'plus', label: 'Добавить свойство' }];
const pView = k('BottomSheet', { title: 'Параметры представления', full: true },
  field({ label: 'Название', value: 'Сессия 14' }) +
  field({ kind: 'select', label: 'Группировка', value: 'Без группировки', options: '{{groups}}' }) +
  field({ kind: 'select', label: 'Текст в строках', value: 'Переносить', options: '{{wrapping}}' }) +
  k('SheetMenu', { label: 'Свойства представления', items: '{{viewProperties}}' }) + pActions('Сохранить'));
const pViewVals = { groups: ['Без группировки', 'Локация', 'Отношение'], wrapping: ['Переносить', 'Одна строка'], viewProperties: pViewProperties };
const pProperty = k('BottomSheet', { title: 'Локация', description: 'Свойство · Связь', backLabel: 'К параметрам представления', backHref: pto('View'), closeHref: pto() },
  k('PropertyMenu', { layout: 'phone', title: 'Локация', items: '{{propertyActions}}' }));

// The record page. The GM's notes and the GM-only block are in the GM's markup only.
// Relations link to the phone boards that exist; the others stay plain relation values.
const pProps = (list, locationStem) => list.map((p) => p.value?.kind !== 'relation' ? p
  : { ...p, value: pRelation(p.value.text, p.label === 'Локация' ? locationStem : undefined) });
const pRecordProps = pProps(npcProperties, 'Location').map((p) => p.label === 'Отношение' ? { ...p, editHref: pto('RecordEdit') } : p);
const pPlayerProps = pProps(playerProps, 'PlayerLocation');
const pRecordHead = (player, extra = {}) => heading(npc, { access: !player, save: player ? undefined : 'saved', ...extra });
const pRecord = (player = false, notice = '') => pRecordHead(player) + notice +
  k('PropertyList', { items: '{{properties}}', editable: !player, addHref: player ? undefined : pto('View'), layout: 'phone' }) + recordBody(player);
const pRecordVals = (extra = {}) => ({ ...npcValues, links: [{ ...npcValues.links[0], href: '#artboard-DS-Session-Phone-Plan' }], properties: pRecordProps, crumbs: pCrumbs(npc, 'НПС'), ...extra });
const pValueSheet = k('BottomSheet', { title: 'Отношение', description: 'Значение для «Илмар Ворс»', closeHref: pto('Record') },
  field({ kind: 'search', label: 'Найдите или создайте вариант', hideLabel: true, placeholder: 'Найдите или создайте вариант' }) +
  k('SheetMenu', { label: 'Варианты отношения', items: '{{dispositionItems}}' }));
const pDispositions = dispositionEditor.options.map((o) => ({ label: o.label, checked: !!o.selected, href: pto('Record') }));
const pSecondary = (stem, name, text, row) => {
  const properties = npcCols.slice(1).map((column, index) => ({ label: column.label, icon: column.icon, value: row[index + 1] }));
  return [stem, name + ' · телефон, карточка', heading(name, { save: 'saved' }) + k('PropertyList', { items: '{{properties}}', editable: true, layout: 'phone' }) +
    block('h2', 'История') + block('p', text, { editable: true }), { crumbs: pCrumbs(name, 'НПС'), properties }];
};

const pTemplateRecord = (name, create) => heading(name, { access: false, save: create ? undefined : 'saved' }) +
  (create ? k('Notice', { title: 'Запись из шаблона «НПС · базовый»', description: 'Локация, отношение и подсказка уже заполнены.', icon: 'page' }) : '') +
  field({ label: create ? 'Имя персонажа' : 'Название шаблона', value: create ? '' : name }) +
  field({ kind: 'select', label: 'Локация', value: location, options: '{{locations}}' }) +
  field({ kind: 'select', label: 'Отношение', value: 'Нейтральное', options: '{{dispositions}}' }) +
  block('h2', 'История') + block('p', presetNotes, { editable: true }) +
  actions(pButton(create ? 'Создать запись' : 'Сохранить шаблон', pto()), pButton('Отмена', pto(), 'secondary'));

const pRandomRows = [
  ['Письмо у моста', '3', pRelation(npc, 'Record')],
  ['Торговцы на рассвете', '2', pRelation(location, 'Location')],
  ['Гильдейский обход', '1', pRelation(faction)],
];
const pRandom = (emptyList = false) => k('PageHeader', { title: random, breadcrumbs: '{{crumbs}}', menu: false }, button('Бросить', {
  icon: 'dice', href: emptyList ? undefined : pto('RandomDraw'), unavailable: emptyList,
  hint: emptyList ? 'Добавьте строку с положительным весом и связанной карточкой.' : 'Чем выше вес, тем вероятнее встреча.',
})) + pList + (emptyList ? empty('Таблица пуста', 'Бросок появится после добавления строки с весом и связанной карточкой.', 'database') : '');
const pRandomVals = (emptyList = false) => {
  const data = emptyList ? [] : pRandomRows;
  return { crumbs: pCrumbs(random), columns: randomCols, rows: data,
    database: { label: random, tabs: [{ label: 'Встречи', active: true, href: pto('Random') }], newHref: pto('Random'),
      calculations: [{ label: 'Количество', value: data.length }, { label: 'Сумма весов', value: emptyList ? 0 : 6 }] } };
};

function phoneBoards() {
  const pb = (stem, label, height, parts, vals) => phoneBoard('DS-Database-Phone' + (stem ? '-' + stem : ''), label, height, { bar: phoneBar, ...parts }, vals);
  const second = [pSecondary('SecondRecord', 'Лена Край', 'Выдаёт разрешения на перевозку у северных ворот.', pRows[1]),
    pSecondary('ThirdRecord', 'Саль Тихий', 'Ведёт караван по северной дороге.', pRows[2]),
    pSecondary('FourthRecord', 'Ночной дозорный', 'Охраняет мост после заката.', pRows[3])];
  return [
    pb('', 'НПС · телефон, представление сессии', 1560, { body: pListBody() }, pListVals()),
    pb('Allies', 'НПС · телефон, сохранённое представление', 844, { body: pListBody() },
      pListVals({ data: pRows.slice(0, 1), active: 'Союзники', filters: [{ label: 'Отношение: Союзник' }] })),
    pb('Search', 'НПС · телефон, поиск по базе', 844, { body: pListBody() }, pListVals({ data: pRows.slice(0, 1), activeTool: 'Поиск', search: 'Илмар' })),
    pb('Filter', 'НПС · телефон, расширенный фильтр', 844, { body: pListBody(), overlay: pFilter }, { ...pListVals({ activeTool: 'Фильтр' }), group: advancedGroup }),
    pb('Filtered', 'НПС · телефон, фильтр применён', 844, { body: pListBody() },
      pListVals({ data: pRows.slice(0, 1), filters: [{ label: 'Расширенный фильтр · 4 условия' }], clearHref: pto() })),
    pb('NoResults', 'НПС · телефон, фильтр без результатов', 844, { body: pListBody(empty('Нет записей по этому фильтру',
      'Измените условия или сбросьте фильтры, чтобы увидеть записи.', 'filter', button('Сбросить фильтры', { variant: 'secondary', href: pto() }))) },
    pListVals({ data: [], filters: [{ label: 'Локация: Старый маяк' }] })),
    pb('Sort', 'НПС · телефон, сортировка', 844, { body: pListBody(), overlay: pSort },
      { ...pListVals({ activeTool: 'Сортировка' }), sortColumns: ['Имя', 'Встреча', 'Сессии'], sortOrders: ['Сначала ближайшие', 'Сначала поздние'] }),
    pb('View', 'НПС · телефон, параметры представления', 844, { body: pListBody(), overlay: pView }, { ...pListVals({ activeTool: 'Вид' }), ...pViewVals }),
    pb('Property', 'НПС · телефон, меню свойства', 844, { body: pListBody(), overlay: pProperty }, { ...pListVals({ activeTool: 'Вид' }), propertyActions: propertyActions.map(({ label, icon }) => ({ label, icon })) }),
    pb('Selected', 'НПС · телефон, выбранные записи', 1722, { body: pListBody() }, pListVals({ selectedRows: [0, 1], selection: selection('#artboard-DS-Database-Phone') })),
    pb('Record', 'Илмар Ворс · телефон, карточка', 1103, { body: pRecord() }, pRecordVals()),
    pb('RecordEdit', 'Илмар Ворс · телефон, изменение свойства', 844, { body: pRecord(), overlay: pValueSheet }, pRecordVals({ dispositionItems: pDispositions })),
    ...second.map(([stem, label, html, vals]) => pb(stem, label, 844, { body: html }, vals)),
    pb('Location', 'Северная переправа · телефон, карточка', 844, { body: heading(location) + propertyList + block('h2', 'Описание') +
      block('p', 'Мост через реку на северной дороге из Вейрмута. Перед мостом стоит сторожка.') + k('Backlinks', { items: '{{links}}' }) }, {
      crumbs: pCrumbs(location, 'Локации'), properties: [{ label: 'Смотритель', icon: 'relation', value: pRelation(npc, 'Record') }],
      links: [{ title: npc, href: pto('Record'), context: 'Локация' }] }),
    pb('Templates', 'НПС · телефон, создание из шаблона', 844, { body: pListBody(),
      overlay: k('BottomSheet', { title: 'Создать запись', flush: true }, k('TemplateMenu', { layout: 'phone', items: '{{items}}', blankHref: pto('BlankRecord'), editHref: pto('TemplateEdit') })) },
    { ...pListVals({ menuOpen: true }), items: [{ name: 'НПС · базовый', createHref: pto('NewRecord'), editHref: pto('TemplateEdit') }] }),
    pb('NewRecord', 'НПС · телефон, запись из шаблона', 844, { body: pTemplateRecord('Новая запись', true) }, { ...templateValues, crumbs: pCrumbs('Новая запись', 'НПС') }),
    pb('BlankRecord', 'НПС · телефон, пустая новая запись', 844, { body: heading('Новая запись', { access: false }) + field({ label: 'Имя персонажа' }) +
      block('p', null, { editable: true, placeholder: 'Введите текст или нажмите «+»' }) +
      actions(pButton('Создать запись', pto()), pButton('Отмена', pto(), 'secondary')) }, { crumbs: pCrumbs('Новая запись', 'НПС') }),
    pb('TemplateEdit', 'НПС · телефон, редактирование шаблона', 844, { body: pTemplateRecord('НПС · базовый', false) },
      { ...templateValues, crumbs: pCrumbs('Редактирование шаблона', 'НПС') }),
    pb('Random', 'Случайные встречи · телефон, взвешенные строки', 844, { body: pRandom() }, pRandomVals()),
    pb('RandomDraw', 'Случайные встречи · телефон, результат броска', 1225, { body: pRecord(false,
      k('Notice', { title: 'Выпало: Письмо у моста', description: 'Открыта связанная карточка «Илмар Ворс».', icon: 'check' })) },
    pRecordVals({ crumbs: [{ text: 'Базы' }, { text: random, href: pto('Random') }, { text: npc }] })),
    pb('RandomEmpty', 'Случайные встречи · телефон, нет строк', 844, { body: pRandom(true) }, pRandomVals(true)),
    pb('Player', 'НПС · телефон, вид игрока', 1120, { body: pListBody('', true) },
      pListVals({ data: pPlayerRows, player: true, tabs: [{ label: 'Сессия 14', href: pto('Player'), active: true }], tools: [] })),
    pb('PlayerRecord', 'Илмар Ворс · телефон, вид игрока', 844, { body: pRecord(true) }, {
      properties: pPlayerProps, links: [{ title: 'Сессия 14', icon: 'database', href: '#artboard-DS-Session-Phone-Player' }],
      crumbs: [{ text: 'Базы', href: pto('Player') }, { text: 'НПС', href: pto('Player') }, { text: npc }] }),
    pb('PlayerLocation', 'Северная переправа · телефон, вид игрока', 844, { body: heading(location, { access: false }) + propertyList +
      block('h2', 'Описание') + block('p', 'Мост через реку на северной дороге из Вейрмута. Перед мостом стоит сторожка.') }, {
      crumbs: [{ text: 'НПС', href: pto('Player') }, { text: location }], properties: [{ label: 'Смотритель', icon: 'relation', value: pRelation(npc, 'PlayerRecord') }] }),
    pb('Empty', 'НПС · телефон, пустая база', 844, { body: pListBody(empty('В базе ещё нет записей', 'Создайте первую запись или выберите шаблон.', 'database',
      button('Выбрать шаблон', { variant: 'secondary', href: pto('Templates') }))) }, pListVals({ data: [], filters: [], tabs: [{ label: 'Все записи', active: true, href: pto('Empty') }] })),
  ];
}

export function boards() {
  return [...desktopBoards(), ...phoneBoards()];
}

// Phone boards of other screens link to these phone boards instead of the desktop ones.
const phoneStems = { Table: '', Peek: '-Record', Record: '-Record', SecondRecord: '-SecondRecord', ThirdRecord: '-ThirdRecord', FourthRecord: '-FourthRecord',
  Location: '-Location', Player: '-Player', PlayerRecord: '-PlayerRecord', PlayerSecond: '-Player', PlayerThird: '-Player', PlayerLocation: '-PlayerLocation' };
export const phoneDatabaseLinks = (board) => ({ ...board, html: board.html.replace(/#artboard-DS-Database-([A-Za-z]+)/g,
  (match, stem) => stem in phoneStems ? '#artboard-DS-Database-Phone' + phoneStems[stem] : match) });

export { rows as npcRows, playerRows as playerNpcRows, npc, location, faction };
