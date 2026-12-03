// Screen 5 · File Library on a phone (ADR 0053). The desktop boards are hand-made.
import { phoneBoard, mount as k } from '../../../tools/design/lib/artboard.js';

export const page = 'screen-05';

const to = (state = '') => '#artboard-DS-Files-Phone' + (state ? '-' + state : '');
const pdf = (state) => '#artboard-DS-PDF-Phone-' + state;
const audio = '#artboard-DS-Audio-Phone-FileStart';
const transcript = '#artboard-DS-Transcript-Phone-Server';
const bar = k('MobileBar', { workspace: 'Пепел Вейрмута', switcher: true });
const nested = (title, backHref, backLabel) => k('MobileBar', { title, backHref, backLabel, more: false });
const button = (text, props) => k('Button', props, text);
const actions = (...children) => k('SheetActions', {}, children.join(''));
const row = (...children) => '<div style="display: flex; flex-wrap: wrap; gap: 8px">' + children.join('') + '</div>';
const header = (title, meta) => k('PageHeader', { title, meta, menu: false, access: false });
const sheet = (title, closeHref, body, props = {}) =>
  k('BottomSheet', { title, closeHref, modal: false, ...props }, body);

const everyone = { label: 'Все участники' };
const pair = { label: 'Вы и Аня', restricted: true };
const owner = { label: 'Только вы', restricted: true };
const book = { name: 'PHB 2024.pdf', kind: 'Правила · PDF, 384 с.', state: { state: 'textLayer' }, access: everyone, href: to('Book') };
const map = { name: 'Карта побережья.png', icon: 'image', kind: 'Карты · 4096 × 3072', state: { state: 'done' }, access: pair, href: to('Map') };
const image = { name: 'Порт ночью.jpg', icon: 'image', kind: 'Карты · JPG', state: { state: 'none' }, access: everyone, href: to('Image') };
const scan = { name: 'Путевой журнал.pdf', kind: 'Карты · скан, 24 с.', state: { state: 'progress', progress: 35 }, access: everyone, href: to('OcrProgress') };
const badScan = { name: 'Заметки мастера, скан.pdf', kind: 'Правила · скан, 52 с.', state: { state: 'error' }, access: owner, href: to('OcrError') };
const standaloneRecording = { name: 'Голоса NPC · заготовки', icon: 'audio', kind: 'Аудиозаписи · M4A',
  state: { state: 'transcribed' }, access: owner, href: '#artboard-DS-Transcript-Phone-Standalone' };
const recording = { name: 'Сессия 14 · аудиозапись', icon: 'audio', kind: 'Аудиозаписи · M4A', state: { state: 'transcribed' }, access: owner, href: transcript };
const rows = [book, map, image, scan, badScan, recording, standaloneRecording];

const folderNames = [
  { icon: 'files', label: 'Все файлы', href: to() },
  { icon: 'folder', label: 'Правила', href: to('Rules') },
  { icon: 'folder', label: 'Карты', href: to('Maps') },
  { icon: 'folder', label: 'Аудиозаписи', href: to('Recordings') },
];
const folderLinks = (label) => folderNames.map((item) => ({ ...item, checked: item.label === label }));
const gmTools = (label, target, extras = '') => row(
  button('Загрузить', { icon: 'upload', href: to(target) }),
  button(label, { variant: 'secondary', icon: 'folder', href: to('Folders'), hasPopup: 'dialog' }),
  extras,
);
const list = (title, target, extras) => header(title) + gmTools(title, target, extras) + k('FileTable', { layout: 'phone', rows: '{{files}}' });
const filterLink = button('Тип файла', { icon: 'filter', variant: 'secondary', href: to('Filter'), hasPopup: 'dialog' });
const root = list('Все файлы', 'UploadAll', filterLink);
const fileTypes = [
  { label: 'Все', checked: true, href: to() }, { label: 'PDF', icon: 'pdf', checked: false, href: to('OnlyPdf') },
  { label: 'Изображения', icon: 'image', checked: false, href: to('OnlyImages') },
  { label: 'Аудио', icon: 'audio', checked: false, href: to('Recordings') },
];
const typeMenu = sheet('Тип файла', to(), k('SheetMenu', { label: 'Тип файла', items: '{{types}}' }), { flush: true });
const typed = (label) => header('Все файлы', label) + gmTools('Все файлы', 'UploadAll', filterLink) +
  k('FileTable', { layout: 'phone', rows: '{{files}}' });
const rules = list('Правила', 'Upload', button('Тип файла', { icon: 'filter', variant: 'secondary', href: to('RulesFilter') }));
const ruleTypes = fileTypes.map((item) => ({
  ...item, href: item.label === 'Аудио' ? to('RulesNoAudio') : item.label === 'Изображения' ? to('RulesNoImages') : to('Rules'),
}));
const maps = list('Карты', 'UploadMaps', button('Доступ к папке', { variant: 'secondary', icon: 'users', href: to('FolderAccess') }));
const recordings = header('Аудиозаписи') + gmTools('Аудиозаписи', 'UploadAudio') + k('FileTable', { layout: 'phone', rows: '{{files}}' });
const playerRules = header('Правила') + k('FileTable', { layout: 'phone', rows: '{{files}}' });

const uploadItems = [
  { name: 'Правила кораблей.pdf', state: 'uploading', progress: 64 },
  { name: 'Таблица ветров.png', state: 'done', meta: 'Загружен · распознаётся текст' },
  { name: 'Атлас Вейрмута.pdf', state: 'error', error: '72 МБ при лимите 50 МБ. Уменьшите файл или разделите его на части.' },
  { name: 'Музыка для боя.zip', state: 'error', error: 'Архивы не поддерживаются. Распакуйте архив и выберите файлы.' },
];
const upload = (folder, backHref, queueHref, selected = false) => sheet('Загрузить в «' + folder + '»', backHref,
  k('Field', { kind: 'file', label: 'PDF и изображения', accept: '.pdf,image/*', multiple: true, value: selected ? 'Выбраны файлы' : undefined, hint: 'До 50 МБ на файл. Новые файлы получат доступ папки: все участники.' }) +
  button('Выбрать аудиофайл', { variant: 'text', icon: 'audio', href: audio }) +
  actions(button('Загрузить', { href: selected ? queueHref : undefined, unavailable: !selected, hint: selected ? undefined : 'Сначала выберите файлы.' }), button('Отменить', { variant: 'secondary', href: backHref })));
const queue = (backHref, queueTitle) => k('UploadQueue', { items: '{{uploads}}', title: queueTitle, closeHref: backHref });

const mapDetails = {
  name: map.name, icon: 'image', meta: ['PNG', '4096 × 3072', '12 МБ', '28 нояб.'],
  text: { state: 'done', description: 'Текст на карте распознан и доступен в поиске.' },
  links: [{ text: 'Вейрмут' }],
  access: { ...pair, description: 'Для файла задан свой доступ. Он заменяет доступ папки «Карты».' },
  menuHref: to('MapMenu'), linkHref: to('LinkMap'), accessHref: to('Access'),
};
const imageDetails = {
  name: image.name, icon: 'image', meta: ['JPG', '2400 × 1600', '3,1 МБ', '28 нояб.'],
  text: { state: 'none', description: 'На изображении не найден текст для поиска.' },
  access: { ...everyone, description: 'Как у папки «Карты».' },
  menuHref: to('ImageMenu'), linkHref: to('Link'), accessHref: to('ImageAccess'),
};
const phbDetails = {
  name: book.name, meta: ['PDF', '384 страницы', '46 МБ', '12 нояб.'],
  text: { state: 'textLayer', description: 'Текст всех 384 страниц доступен в поиске.' },
  href: pdf('Library'),
  links: [{ text: 'Отдых в пути', href: '#artboard-DS-Page-Phone', context: 'цитата, с. 181' }],
  menuHref: to('BookMenu'), accessHref: to('BookAccess'), linkHref: to('LinkBook'),
  access: { ...everyone, description: 'Как у папки «Правила».' },
};
const scanDetails = {
  name: scan.name, meta: ['PDF', '24 страницы'], href: pdf('Region'),
  text: { state: 'progress', progress: 35, description: 'Первые 8 из 24 страниц уже доступны в поиске.' },
  access: everyone, menuHref: to('ScanMenu'), accessHref: to('ScanAccess'), linkHref: to('LinkScan'),
};
const errorDetails = {
  name: badScan.name, meta: ['PDF', '52 страницы', '22 МБ'],
  canOpen: false,
  text: { state: 'error', description: 'PDF защищён паролем. Замените его копией без пароля.',
    buttons: [{ label: 'Заменить файл', icon: 'upload', href: to('Replace') }] },
  access: owner, menuHref: to('ErrorMenu'), accessHref: to('ErrorAccess'), linkHref: to('LinkError'),
};
const details = (notice = '') => notice + k('FilePeek', { layout: 'phone', ...Object.fromEntries(
  ['name', 'icon', 'meta', 'text', 'access', 'links', 'href', 'canEdit', 'canOpen', 'menuHref', 'linkHref', 'accessHref'].map((key) => [key, '{{file.' + key + '}}']),
) });
const detailBar = (backHref) => nested('Файл', backHref, 'К файлам');
const fileAccess = (title, returnTo) => sheet(title, to(returnTo), k('AccessPanel', {
  layout: 'phone', members: '{{members}}', general: '{{general}}', modal: false, inherited: '{{inherited}}', footer: '{{accessNote}}',
}) + actions(button('Готово', { href: to(returnTo) })), { full: true });
const manager = [{ name: 'Вика', level: 'Владелец', you: true }];
const narrowed = {
  members: [...manager, { name: 'Аня', level: 'Может читать' }],
  general: { label: 'Остальные участники', level: 'Нет доступа' },
  inherited: 'В папке «Карты» все могут читать. У этого файла свой доступ.',
  accessNote: 'Борис и Дима не увидят файл в папке, на связанных страницах и в поиске.',
};
const defaultAccess = {
  members: manager,
  general: { label: 'Участники пространства', level: 'Могут читать' },
  inherited: 'Доступ получен от папки.', accessNote: null,
};
const picker = (back) => sheet('Привязать к странице', to(back),
  k('PagePicker', { layout: 'phone', label: 'Название страницы', query: 'гав', items: '{{pages}}',
    note: 'Файл на странице увидят те, у кого есть доступ и к файлу, и к странице.' }) +
  actions(button('Отменить', { variant: 'secondary', href: to(back) })), { full: true });
const pages = (result) => [
  { title: 'Соляная гавань', path: 'Кампания › Локации', href: to(result) },
  { title: 'Гавань · заметка Ани', disabled: true, note: 'Эту страницу нельзя редактировать.' },
];
const linked = (file) => ({ ...file, links: [...(file.links || []), { text: 'Соляная гавань' }] });
const linkNotice = k('Notice', { icon: 'check', title: 'Файл привязан к странице «Соляная гавань»' });
const menuItems = (file) => [
  { icon: 'link', label: 'Привязать к странице', href: file.linkHref },
  { icon: 'users', label: 'Изменить доступ', href: file.accessHref },
  ...(file === mapDetails ? [{ icon: 'undo', label: 'Вернуть доступ папки', href: to('MapInherited') }] : []),
];
const menu = (back) => sheet('Действия с файлом', to(back), k('SheetMenu', { label: 'Действия с файлом', items: '{{menuItems}}' }), { flush: true });

export function boards() {
  const pb = (stem, title, height, parts, vals) => phoneBoard(to(stem).slice(10), title, height, { bar, ...parts }, vals);
  const overlay = (body, content, extra = {}) => ({ body, overlay: content, ...extra });
  const basic = (backHref, notice) => ({ bar: detailBar(backHref), body: details(notice) });
  const detailOverlay = (backHref, content) => ({ ...basic(backHref), overlay: content });
  return [
    pb('', 'Файлы · телефон', 937, { body: root }, { files: rows }),
    pb('Folders', 'Файлы · папки', 844, overlay(root,
      sheet('Папки', to(), k('SheetMenu', { label: 'Папки', items: '{{folders}}' }), { flush: true })), { files: rows, folders: folderLinks('Все файлы') }),
    pb('Filter', 'Файлы · фильтр типа', 844, overlay(root, typeMenu), { files: rows, types: fileTypes }),
    pb('OnlyPdf', 'Файлы · PDF', 844, { body: typed('Тип файла: PDF') }, { files: [book, scan, badScan] }),
    pb('OnlyImages', 'Файлы · изображения', 844, { body: typed('Тип файла: Изображения') }, { files: [map, image] }),
    pb('Rules', 'Файлы · Правила', 844, { body: rules }, { files: [book, badScan] }),
    pb('RulesFilter', 'Правила · тип файла', 844, overlay(rules,
      sheet('Тип файла', to('Rules'), k('SheetMenu', { label: 'Тип файла', items: '{{types}}' }), { flush: true })),
    { files: [book, badScan], types: ruleTypes }),
    pb('RulesNoAudio', 'Правила · нет аудио', 844, { body: header('Правила', 'Тип файла: Аудио') +
      k('EmptyState', { icon: 'filter', title: 'В папке «Правила» нет аудио', description: 'Выберите другой тип файла или сбросьте фильтр.' },
        button('Сбросить фильтр', { href: to('Rules') })) }, {}),
    pb('RulesNoImages', 'Правила · нет изображений', 844, { body: header('Правила', 'Тип файла: Изображения') +
      k('EmptyState', { icon: 'filter', title: 'В папке «Правила» нет изображений', description: 'Выберите другой тип файла или сбросьте фильтр.' },
        button('Сбросить фильтр', { href: to('Rules') })) }, {}),
    pb('Maps', 'Файлы · Карты', 844, { body: maps }, { files: [map, image, scan] }),
    pb('Recordings', 'Файлы · Аудиозаписи', 844, { body: recordings }, { files: [recording, standaloneRecording] }),
    pb('UploadAll', 'Файлы · загрузка в корень', 844, overlay(root, upload('Все файлы', to(), to('QueueAll'))), { files: rows }),
    pb('QueueAll', 'Файлы · ход загрузки в корень', 1320, { body: queue(to(), 'Загрузки') + root },
      { files: rows, uploads: uploadItems }),
    pb('Upload', 'Файлы · выбор файла', 844, overlay(rules, upload('Правила', to('Rules'), to('Queue'))), { files: [book, badScan] }),
    pb('UploadSelected', 'Файлы · выбраны файлы', 844, overlay(rules, upload('Правила', to('Rules'), to('Queue'), true)), { files: [book, badScan] }),
    pb('UploadMaps', 'Файлы · загрузка в Карты', 844, overlay(maps, upload('Карты', to('Maps'), to('QueueMaps'))), { files: [map, image, scan] }),
    pb('Queue', 'Файлы · ход загрузки и ошибки', 908, { body: queue(to('Rules'), 'Загрузки в «Правила»') + rules },
      { files: [book, badScan], uploads: uploadItems }),
    pb('QueueInterrupted', 'Файлы · загрузка прервана', 844, { body: queue(to('Rules'), 'Загрузки в «Правила»') + rules },
      { files: [book, badScan], uploads: [{ name: 'Правила кораблей.pdf', state: 'error', actionLabel: 'Отменить',
        error: 'Связь прервалась на 64%. Как только связь вернётся, загрузка продолжится.' }] }),
    pb('QueueMaps', 'Файлы · загрузка изображения', 844, { body: queue(to('Maps'), 'Загрузки в «Карты»') + maps },
      { files: [map, image, scan], uploads: [{ name: 'Порт ночью.jpg', state: 'done' }] }),
    pb('UploadAudio', 'Файлы · выбор аудиофайла', 844, overlay(recordings, sheet('Загрузить аудиозапись', to('Recordings'),
      k('Notice', { icon: 'audio', title: 'Аудио до 2 ГБ', description: 'M4A, MP3, WAV или OGG. Выбор файла откроет настройку распознавания.' }) +
      actions(button('Выбрать аудиофайл', { icon: 'upload', href: audio })))), { files: [recording] }),
    pb('Map', 'Файл · Карта побережья.png', 844, basic(to('Maps')), { file: mapDetails }),
    pb('Image', 'Файл · Порт ночью.jpg', 844, basic(to('Maps')), { file: imageDetails }),
    pb('Book', 'Файл · PHB 2024.pdf', 844, basic(to('Rules')), { file: phbDetails }),
    pb('BookMenu', 'PHB 2024.pdf · действия с файлом', 844, detailOverlay(to('Rules'), menu('Book')),
      { file: phbDetails, menuItems: menuItems(phbDetails) }),
    pb('BookAccess', 'PHB 2024.pdf · доступ', 844, detailOverlay(to('Rules'), fileAccess('Доступ к файлу', 'Book')),
      { file: phbDetails, ...defaultAccess }),
    pb('LinkBook', 'PHB 2024.pdf · привязка к странице', 844, detailOverlay(to('Rules'), picker('Book')),
      { file: phbDetails, pages: pages('BookLinked') }),
    pb('BookLinked', 'PHB 2024.pdf · страница привязана', 844, basic(to('Rules'), linkNotice),
      { file: linked(phbDetails) }),
    pb('Access', 'Файл · свой доступ', 844, detailOverlay(to('Maps'), fileAccess('Доступ к файлу', 'Map')), { file: mapDetails, ...narrowed }),
    pb('FolderAccess', 'Файлы · доступ к папке', 844, overlay(maps, fileAccess('Доступ к папке «Карты»', 'Maps')), {
      files: [map, image, scan], members: [...manager, { name: 'Аня', level: 'Может редактировать' }],
      general: { label: 'Остальные участники', level: 'Могут читать' },
      inherited: 'Доступ действует для новых файлов и для файлов без собственной настройки.',
      accessNote: 'Свой доступ сохранит 1 файл: «Карта побережья.png».',
    }),
    pb('ImageAccess', 'Файл JPG · доступ', 844, detailOverlay(to('Maps'), fileAccess('Доступ к файлу', 'Image')), { file: imageDetails, ...defaultAccess }),
    pb('ScanAccess', 'Путевой журнал · доступ', 844, detailOverlay(to('Maps'), fileAccess('Доступ к файлу', 'OcrProgress')), { file: scanDetails, ...defaultAccess }),
    pb('ErrorAccess', 'Заметки мастера · доступ', 844, detailOverlay(to('Rules'), fileAccess('Доступ к файлу', 'OcrError')), {
      file: errorDetails, ...narrowed, members: manager, inherited: 'У файла свой доступ: только владелец.', accessNote: 'Участники не видят файл в папке, на страницах или в поиске.',
    }),
    pb('Link', 'Файл · привязка к странице', 844, detailOverlay(to('Maps'), picker('Image')), { file: imageDetails, pages: pages('Linked') }),
    pb('Linked', 'Файл · страница привязана', 844, basic(to('Maps'), linkNotice), { file: linked(imageDetails) }),
    pb('LinkMap', 'Карта · привязка к странице', 844, detailOverlay(to('Maps'), picker('Map')), { file: mapDetails, pages: pages('MapLinked') }),
    pb('MapLinked', 'Карта · страница привязана', 844, basic(to('Maps'), linkNotice), { file: linked(mapDetails) }),
    pb('LinkScan', 'Скан · привязка к странице', 844, detailOverlay(to('Maps'), picker('OcrProgress')), { file: scanDetails, pages: pages('ScanLinked') }),
    pb('ScanLinked', 'Скан · страница привязана', 844, basic(to('Maps'), linkNotice), { file: linked(scanDetails) }),
    pb('LinkError', 'Заметки мастера · привязка к странице', 844, detailOverlay(to('Rules'), picker('OcrError')), { file: errorDetails, pages: pages('ErrorLinked') }),
    pb('ErrorLinked', 'Заметки мастера · страница привязана', 844, basic(to('Rules'), linkNotice), { file: linked(errorDetails) }),
    pb('MapMenu', 'Карта · действия с файлом', 844, detailOverlay(to('Maps'), menu('Map')), { file: mapDetails, menuItems: menuItems(mapDetails) }),
    pb('ImageMenu', 'Изображение · действия с файлом', 844, detailOverlay(to('Maps'), menu('Image')), { file: imageDetails, menuItems: menuItems(imageDetails) }),
    pb('ScanMenu', 'Путевой журнал · действия с файлом', 844, detailOverlay(to('Maps'), menu('OcrProgress')), { file: scanDetails, menuItems: menuItems(scanDetails) }),
    pb('ErrorMenu', 'Заметки мастера · действия с файлом', 844, detailOverlay(to('Rules'), menu('OcrError')), { file: errorDetails, menuItems: menuItems(errorDetails) }),
    pb('MapInherited', 'Карта · восстановлен доступ папки', 844, basic(to('Maps'),
      k('Notice', { icon: 'check', title: 'Восстановлен доступ папки «Карты»' })),
    { file: { ...mapDetails, access: { ...everyone, description: 'Как у папки «Карты».' } } }),
    pb('OcrProgress', 'Файл · распознаётся текст', 844, basic(to('Maps')), { file: scanDetails }),
    pb('OcrError', 'Файл · ошибка распознавания', 844, basic(to('Rules')), { file: errorDetails }),
    pb('Replace', 'Файл · заменить защищённый PDF', 844, detailOverlay(to('Rules'), sheet('Заменить файл', to('OcrError'),
      k('Field', { kind: 'file', label: 'PDF без пароля', accept: '.pdf', hint: 'До 50 МБ. Доступ и связи останутся у файла.' }) +
      actions(button('Заменить', { unavailable: true, hint: 'Выберите PDF без пароля.' }), button('Отменить', { variant: 'secondary', href: to('OcrError') })))),
    { file: errorDetails }),
    pb('Player', 'Правила · файлы игрока', 844, { body: playerRules }, {
      files: [{ ...book, href: to('PlayerBook') }, { name: 'Бестиарий побережья, скан.pdf', kind: 'Скан, 96 с.', state: { state: 'progress', progress: 40 }, access: everyone, href: to('PlayerGuide') }],
    }),
    pb('PlayerBook', 'PHB 2024.pdf · игрок', 844, basic(to('Player')), {
      file: { name: book.name, meta: phbDetails.meta, text: phbDetails.text, links: phbDetails.links,
        access: phbDetails.access, canEdit: false, href: pdf('Player') },
    }),
    pb('PlayerGuide', 'Бестиарий побережья · игрок', 844, basic(to('Player')), {
      file: { name: 'Бестиарий побережья, скан.pdf', meta: ['PDF', '96 страниц', '38 МБ'], canEdit: false, access: everyone, text: { state: 'progress', progress: 40 } },
    }),
  ];
}
