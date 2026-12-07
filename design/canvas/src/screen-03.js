// Screen 3 · Note Page and Editor, phone layout (ADR 0053).
// Rebuild with `npm run design:build -- --page screen-03`. The desktop boards (DS-Page, DS-Page-Editor, DS-Page-Reader,
// DS-Page-Access, DS-Page-Replaces, DS-Page-Private and DS-Page-States) stay hand-made.
import { phoneBoard, mount as k } from '../../../tools/design/lib/artboard.js';

export const page = 'screen-03';

const to = (name) => '#artboard-DS-Page-Phone' + (name ? '-' + name : '');
const bar = k('MobileBar', { workspace: 'Пепел Вейрмута', switcher: true });
const article = (inner) => '<article class="kms-page">' + inner + '</article>';
const pageBody = (inner) => '<div class="kms-page__body">' + inner + '</div>';
const block = (props) => k('Block', props);

// «Вейрмут», as the desktop boards show it.
const weirmut = {
  crumbs: [{ text: 'Мир Вейрмута', href: '#' }, { text: 'Вейрмут' }],
  meta: ['Локация', 'Изменила Вика 28 нояб.'],
  intro: ['Портовый город в устье Пепельной реки. Здесь отряд начал кампанию, и сюда он возвращается между экспедициями. Карта города — во вложении, кварталы — на ', { em: 'вложенных страницах' }, '.'],
  known: [
    ['Правит городом ', { page: 'Совет гильдий', href: '#' }, '. Решения объявляют на Соляной площади в полдень.'],
    ['В Нижний город ведут ', { page: 'Соляные ворота', href: '#' }, '. Стража пускает до заката.'],
    ['Лодку на север нанимают у ', { page: 'Илмар Ворс', href: '#' }, ' на третьем причале.'],
  ],
  mapMeta: ['PDF', '4,2 МБ', '3 с.'],
  // F-50: each child page is its own block in the body (ADR 0027).
  childLower: [{ title: 'Нижний город', meta: 'Изменена 18 нояб.' }],
  harbourText: 'У воды стоят порт и храм. Отряд ходит туда между экспедициями.',
  childPort: [{ title: 'Порт', meta: 'Изменена 21 нояб.' }],
  childTemple: [{ title: 'Храм Отлива', meta: 'Изменена 2 нояб.' }],
  npcSub: ['Связанное представление', { text: 'База «НПС»', href: '#' }, 'Локация: Вейрмут'],
  gmOnly: { names: ['Вы'] },
  gmAnya: { names: ['Вы', 'Аня'] },
  anyaView: { names: ['Вы', 'Вика'], canChange: false },
  gmSecret: ['Илмар Ворс — информатор ', { page: 'Пепельный круг', href: '#' }, '. Если отряд расскажет ему о карте архива, культисты будут ждать у затопленного входа.'],
  anyaSecret: ['Контрабандисты третьего причала узнают своих по словам «Соль помнит». Соня слышала их в детстве.'],
};
const sel = (text, tone) => ({ kind: 'select', text, tone });
// The GM sees every NPC. Аня and Борис do not see Брат Кельм or the hidden faction «Пепельный круг».
const npcCols = [{ label: 'Имя', icon: 'text' }, { label: 'Фракция', icon: 'relation' }, { label: 'Отношение', icon: 'select' }];
const row = (name, faction, relation) => [{ kind: 'title', text: name }, faction ? { kind: 'relation', text: faction } : { kind: 'muted', text: '—' }, relation];
const gmRows = [
  row('Илмар Ворс', 'Пепельный круг', sel('Нейтрален', 'neutral')),
  row('Марта Сол', 'Совет гильдий', sel('Союзница', 'success')),
  row('Брат Кельм', 'Храм Отлива', sel('Враждебен', 'danger')),
];
const readerRows = [
  row('Илмар Ворс', null, sel('Нейтрален', 'neutral')),
  row('Марта Сол', 'Совет гильдий', sel('Союзница', 'success')),
];
const gmBacklinks = [
  { title: 'Сессия 13 · Соляные ворота', icon: 'database', context: 'отряд вернулся в Вейрмут на закате' },
  { title: 'Пепельный круг', context: 'у круга есть люди в порту Вейрмута' },
  { title: 'Соня', context: 'выросла в Нижнем городе Вейрмута' },
];
const readerBacklinks = [gmBacklinks[0], gmBacklinks[2]];

// role: 'gm' (Вика), 'editor' (Аня) or 'reader' (Борис). Restricted blocks are left out of the markup of those who may not see them.
function weirmutPage(role, { header = {}, anya = {}, extra = '' } = {}) {
  const gm = role === 'gm';
  const reader = role === 'reader';
  const editable = !reader;
  const head = k('PageHeader', { breadcrumbs: '{{crumbs}}', title: 'Вейрмут', meta: '{{meta}}',
    ...(reader ? { accessLabel: 'Может читать', accessIcon: 'page' } : { save: 'saved' }), ...header });
  return article(head + pageBody(
    block({ content: '{{intro}}', editable })
    + block({ kind: 'h2', content: 'Что известно всем', editable })
    + block({ kind: 'ul', items: '{{known}}', editable })
    + k('Attachment', { name: 'Карта Вейрмута.pdf', meta: '{{mapMeta}}', editable })
    + (gm ? block({ restricted: '{{gmOnly}}', content: '{{gmSecret}}', editable }) : '')
    + (reader ? '' : block({ restricted: gm ? '{{gmAnya}}' : '{{anyaView}}', content: '{{anyaSecret}}', editable, ...anya }))
    + extra
    + block({ kind: 'h2', content: 'Кварталы', editable })
    + k('ChildPages', { items: '{{childLower}}', label: 'Вложенная страница', editable })
    + block({ content: '{{harbourText}}', editable })
    + k('ChildPages', { items: '{{childPort}}', label: 'Вложенная страница', editable })
    + k('ChildPages', { items: '{{childTemple}}', label: 'Вложенная страница', editable })
    + k('LinkedView', { title: 'NPC в Вейрмуте', subtitle: '{{npcSub}}', layout: 'phone', columns: '{{npcCols}}', rows: '{{npcRows}}', count: '{{npcCount}}', footer: editable, editable })
    + k('Backlinks', { items: '{{backlinks}}' })));
}
// Each role's board carries only the data that role may see, so restricted text never reaches its markup (US-49).
function vals(role, extra) {
  const gm = role === 'gm';
  const { gmOnly, gmAnya, anyaView, gmSecret, anyaSecret, ...shared } = weirmut;
  return { ...shared, npcCols, npcRows: gm ? gmRows : readerRows, npcCount: gm ? 3 : 2, backlinks: gm ? gmBacklinks : readerBacklinks,
    ...(gm ? { gmOnly, gmAnya, gmSecret, anyaSecret } : {}), ...(role === 'editor' ? { anyaView, anyaSecret } : {}), ...extra };
}

// Editing in place: the keyboard and the editing bar replace the hover handles (ADR 0053).
const keyboard = k('KeyboardBar', {});

const pageAccess = k('BottomSheet', { title: 'Доступ к странице «Вейрмут»', full: true },
  k('AccessPanel', { layout: 'phone', inherited: 'Так же, как у «Мир Вейрмута». Изменения здесь касаются «Вейрмута» и его вложенных страниц.',
    members: '{{members}}', general: '{{general}}', footer: 'Скрытые блоки видят только участники, названные в блоке.' }));
const accessMembers = [
  { name: 'Вика', you: true, level: 'Владелец', fixed: true, hint: 'Создала страницу' },
  { name: 'Аня', level: 'Может редактировать' },
  { name: 'Дима', level: 'Нет доступа', hint: 'Новый участник' },
];
const accessGeneral = { label: 'Остальные участники', hint: 'Борис и все, кто присоединится', level: 'Может читать' };

const blockAccess = k('BottomSheet', { title: 'Кто видит этот блок' },
  k('BlockAccessPopover', { layout: 'phone', restricted: true, members: '{{blockMembers}}' }));
const blockMembers = [
  { name: 'Вика', you: true, youNote: 'вы, владелец страницы', checked: true },
  { name: 'Аня', checked: true },
  { name: 'Борис' },
  { name: 'Дима', noAccess: true },
];

const blockMenu = k('BottomSheet', { title: 'Блок «Только Вы, Аня»', flush: true }, k('BlockMenu', { layout: 'phone' }));

// Аня adds a block: «+» on the editing bar opens the insert sheet over the keyboard.
const insertSheet = k('BottomSheet', { title: 'Вставить блок', full: true }, k('InsertMenu', { layout: 'phone', moduleBlocks: true, focused: -1 }));

// «Отдых в пути», the house rule.
const rest = {
  crumbs: [{ text: 'Правила', href: '#' }, { text: 'Домашние правила', href: '#' }, { text: 'Отдых в пути' }],
  meta: ['ДП 03', 'Изменила Вика 30 нояб.'],
  rule: { text: 'PHB 2024 с. 181 · Short Rest', href: '#', lang: 'en' },
  p1: ['В пути ', { strong: 'короткий отдых' }, ' длится полчаса, если отряд не сходит с дороги и никто не стоит в дозоре. Кости Хитов тратятся как обычно. В остальном действует правило книги.'],
  p2: ['Правило заменяет текст книги и статью 5etools. В поиске по «Пепел Вейрмута» оно стоит первым, а оригиналы открываются из цитат ниже.'],
  q1: 'A Short Rest is a 1-hour period of downtime, during which a character does nothing more strenuous than eating, drinking, reading, and tending to wounds.',
  src1: { kind: 'pdf', file: 'PHB 2024.pdf', page: 181, href: '#' },
  q2: 'A Short Rest takes about an hour of light activity: eating, reading, tending wounds.',
  src2: { kind: 'reference', service: '5etools', title: 'Short Rest · XPHB', lang: 'en', href: '#' },
  back: [{ title: 'Сессия 13 · Соляные ворота', icon: 'database', context: 'короткий отдых у причала по ДП 03' }],
};
const restPage = (active = false) => article(
  k('PageHeader', { breadcrumbs: '{{crumbs}}', title: 'Отдых в пути', meta: '{{meta}}', save: 'saved', houseRule: '{{rule}}' })
  + pageBody(
    block({ content: '{{p1}}', editable: true })
    + block({ content: '{{p2}}', editable: true })
    + block({ kind: 'h3', content: 'Что заменяет', editable: true })
    + k('QuoteBlock', { excerpt: '{{q1}}', lang: 'en', source: '{{src1}}', role: 'replaces', editable: true })
    + k('QuoteBlock', { excerpt: '{{q2}}', lang: 'en', source: '{{src2}}', role: 'none', editable: true, active })
    + k('Backlinks', { items: '{{back}}' })));
const roleSheet = k('BottomSheet', { title: 'Роль ссылки', description: 'Цитата из 5etools · Short Rest · XPHB' }, k('RoleMenu', { layout: 'phone', value: 'none', focusChecked: false }));

// Аня's personal note.
const note = {
  crumbs: [{ text: 'Персонажи игроков', href: '#' }, { text: 'Соня', href: '#' }, { text: 'Подозрения Сони' }],
  meta: ['Личная заметка', 'Создала Аня 29 нояб.'],
  p1: ['Что Соня думает, но пока не говорит отряду.'],
  list: [
    ['Илмар Ворс слишком много знает о карте архива. Спросить у ', { page: 'Марта Сол', href: '#' }, ', кому он продаёт лодки.'],
    ['Пароль «Соль помнит» — проверить на третьем причале ночью.'],
    ['Брат Кельм видел Соню в детстве? Он назвал её по фамилии матери.'],
  ],
  members: [
    { name: 'Аня', you: true, level: 'Владелец', fixed: true, hint: 'Создала заметку' },
    { name: 'Вика', level: 'Может читать', fixed: true, hint: 'Владелец пространства' },
  ],
  general: { label: 'Остальные участники', hint: 'Все, кроме вас и владельца пространства', level: 'Нет доступа' },
};
const notePage = article(
  k('PageHeader', { breadcrumbs: '{{crumbs}}', title: 'Подозрения Сони', meta: '{{meta}}', save: 'saved', accessLabel: 'Личная', accessIcon: 'lock' })
  + pageBody(block({ content: '{{p1}}', editable: true }) + block({ kind: 'ul', items: '{{list}}', editable: true })));
const noteAccess = k('BottomSheet', { title: 'Доступ к заметке «Подозрения Сони»', full: true },
  k('AccessPanel', { layout: 'phone', inherited: 'Личная заметка: её видите вы и владелец пространства. Другим участникам откройте её сами.',
    members: '{{members}}', general: '{{general}}', addLabel: 'Открыть заметку участнику', addPlaceholder: 'Имя участника' }));

// The states of the desktop DS-Page-States, one under another.
const stateSection = (title, inner) => '<section style="display: flex; flex-direction: column; gap: 14px; padding-top: 18px; border-top: 1px dashed var(--line-strong)">'
  + '<h2 style="margin: 0; font: 500 13px/1.3 var(--font-sans); color: var(--ink-muted)">' + title + '</h2>' + inner + '</section>';
const states = {
  crumbs: weirmut.crumbs,
  crumbsNew: [{ text: 'Мир Вейрмута', href: '#' }, { text: 'Без названия' }],
  deleted: ['Старый рынок перенесли в ', { deleted: 'Старая гавань' }, ' после пожара. Подробности — у ', { page: 'Марта Сол', href: '#' }, '.'],
  secretSub: ['Связанное представление', { text: 'База «Фракции»', href: '#' }, 'Тайные: да'],
  secretCols: [{ label: 'Название', icon: 'text' }, { label: 'Отношение', icon: 'select' }],
  secretRows: [
    [{ kind: 'title', text: 'Пепельный круг', icon: 'card' }, sel('Враждебен', 'danger')],
    [{ kind: 'title', text: 'Братство Отлива', icon: 'card' }, sel('Нейтрален', 'neutral')],
  ],
  two: 2,
  p62: 62,
};
const statesBody = stateSection('Новая страница',
    k('PageHeader', { breadcrumbs: '{{crumbsNew}}', placeholder: 'Без названия', save: 'saved' })
    + block({ placeholder: 'Начните писать или нажмите «+» на панели над клавиатурой, чтобы вставить блок', caret: true, editable: true, active: true }))
  + stateSection('Страница недоступна по ссылке',
    k('EmptyState', { icon: 'lock', title: 'Эта страница вам недоступна', description: 'Её нет, или у вас нет к ней доступа. Если ссылку прислал участник, попросите его открыть вам страницу.' },
      k('Button', { variant: 'secondary', href: '#artboard-DS-Home-Phone' }, 'На главную')))
  + stateSection('Ссылка на удалённую страницу', block({ content: '{{deleted}}' }))
  + stateSection('Загрузка файла и ошибка',
    k('Attachment', { name: 'Порт ночью.jpg', state: 'uploading', progress: '{{p62}}' })
    + k('Attachment', { name: 'Таблица слухов.xlsx', state: 'error', error: 'Не загружено: файл больше 50 МБ. Уменьшите его или загрузите по частям.' }))
  + stateSection('Представление скрыто от части участников',
    k('LinkedView', { title: 'Тайные союзники', subtitle: '{{secretSub}}', layout: 'phone', columns: '{{secretCols}}', rows: '{{secretRows}}', count: '{{two}}', footer: false,
      hiddenFor: 'Борис не видит это представление: у него нет доступа к базе «Фракции». Для него на странице его нет.' }))
  + stateSection('Нет связи',
    k('PageHeader', { breadcrumbs: '{{crumbs}}', title: 'Вейрмут', save: 'offline' })
    + block({ content: 'Правит городом Совет гильдий. Решения объявляют на Соляной площади в полдень, кроме дней шторма.', caret: true, editable: true }));

export function boards() {
  return [
    phoneBoard('DS-Page-Phone', 'Страница · телефон, читатель', 1603, { bar, body: weirmutPage('reader') }, vals('reader')),
    phoneBoard('DS-Page-Phone-Gm', 'Страница · телефон, мастер', 2236, { bar, body: weirmutPage('gm') }, vals('gm')),
    phoneBoard('DS-Page-Phone-Edit', 'Страница · телефон, редактирование блока', 844, {
      bar, body: weirmutPage('gm', { anya: { active: true, caret: true } }), overlay: keyboard, scroll: 705,
    }, vals('gm')),
    phoneBoard('DS-Page-Phone-BlockMenu', 'Страница · телефон, действия с блоком', 844, {
      bar, body: weirmutPage('gm', { anya: { selected: true } }), overlay: blockMenu, scroll: 705,
    }, vals('gm')),
    phoneBoard('DS-Page-Phone-BlockAccess', 'Страница · телефон, кто видит блок', 844, {
      bar, body: weirmutPage('gm', { anya: { accessOpen: true } }), overlay: blockAccess, scroll: 705,
    }, vals('gm', { blockMembers })),
    phoneBoard('DS-Page-Phone-Access', 'Страница · телефон, доступ к странице', 844, {
      bar, body: weirmutPage('gm', { header: { accessOpen: true } }), overlay: pageAccess,
    }, vals('gm', { members: accessMembers, general: accessGeneral })),
    phoneBoard('DS-Page-Phone-Insert', 'Страница · телефон, вставка блока', 844, {
      bar, body: weirmutPage('editor', { extra: block({ editable: true, active: true, caret: true, placeholder: 'Введите текст или нажмите «+»' }) }), overlay: insertSheet,
    }, vals('editor')),
    phoneBoard('DS-Page-Phone-Replaces', 'Страница · телефон, домашнее правило', 1278, { bar, body: restPage() }, rest),
    phoneBoard('DS-Page-Phone-Role', 'Страница · телефон, роль ссылки', 844, { bar, body: restPage(true), overlay: roleSheet, scroll: 550 }, rest),
    phoneBoard('DS-Page-Phone-Private', 'Страница · телефон, личная заметка', 844, { bar, body: notePage }, note),
    phoneBoard('DS-Page-Phone-PrivateAccess', 'Страница · телефон, доступ к личной заметке', 844, { bar, body: notePage, overlay: noteAccess }, note),
    phoneBoard('DS-Page-Phone-States', 'Страница · телефон, состояния', 1903, { bar, body: statesBody }, states),
  ];
}
