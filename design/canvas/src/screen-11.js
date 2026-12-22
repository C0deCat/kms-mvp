// Screen 11 · Audio Recording, Transcript, and Recap. Rebuild with `npm run design:build -- --page screen-11`.
import { board, phoneBoard, sidebar, mount as k, H2, ROW } from '../../../tools/design/lib/artboard.js';

export const page = 'screen-11';

const T = 'Сессия 14 · аудиозапись';
const rows = [
  { time: '00:18:42', speaker: 'Вика', text: 'У переправы вас ждёт смотритель.' },
  { time: '00:18:55', speaker: 'Ира', text: 'Я передаю ему письмо из Вейрмута.', current: true },
  { time: '00:19:10', speaker: 'Вика', text: 'Смотритель читает письмо и кивает: «Проведу через мост на рассвете».' },
  { time: '00:19:31', speaker: 'Олег', text: 'Тогда разбиваем лагерь у моста.' },
];
// A recording is an ordinary file (ADR 0038): file facts in the meta, linking pages under «Связанные страницы».
const rec = {
  crumbs: [{ text: 'Файлы', href: '#' }, { text: 'Аудиозаписи', href: '#' }, { text: T }],
  meta: ['M4A', '3 ч 12 мин', '184 МБ', 'транскрипт видите вы и владелец пространства'],
  rows, p10: 10,
  related: [{ title: 'Сессия 14', icon: 'database', context: 'Сессии · «Аудиозапись: Сессия 14 · аудиозапись»', href: '#artboard-DS-Session-RecordingLinked' }],
};
const PHONE_HINT = 'Черновик рекапа по исправленному транскрипту. Сохраните его как страницу, когда проверите. Нужен доступ к AI.';
const HINT = 'Страница с кратким содержанием по исправленному транскрипту. Сначала выберите инструкции, место и доступ. Нужен доступ к AI.';
// «Краткое содержание» is the header's main action, its conditions in a hint (ADR 0039).
const recHead = (extra = '') => `    <x-import component-from-global-scope="Kms.PageHeader" breadcrumbs="{{crumbs}}" title="${T}" access-label="Только вы" access-icon="lock" meta="{{meta}}">
      <x-import component-from-global-scope="Kms.Button" size="sm" icon="list" hint="{{hint}}"${extra.includes('unavailable') ? '' : ' href="#artboard-DS-Transcript-Settings"'}${extra}>Краткое содержание</x-import>
    </x-import>
`;
const player = `    <x-import component-from-global-scope="Kms.AudioPlayer" title="Сессия 14.m4a" position="00:18:55" duration="3:12:00" value="{{p10}}"></x-import>
`;
const transcript = (attrs) => `    <section aria-labelledby="tr" style="display: flex; flex-direction: column; gap: 12px; margin-top: 16px">
      <h2 id="tr" ${H2}>Транскрипт</h2>
      <x-import component-from-global-scope="Kms.TranscriptTable" rows="{{rows}}" ${attrs}></x-import>
    </section>
`;
const related = `    <x-import component-from-global-scope="Kms.Backlinks" title="Связанные страницы" items="{{related}}"></x-import>
`;
const R = { ...rec, hint: HINT };
const audio = { current: 'audio', width: 920 };

const draft = {
  crumbs: [{ text: 'Файлы', href: '#' }, { text: 'Аудиозаписи', href: '#' }, { text: T, href: '#' }, { text: 'Черновик рекапа' }],
  meta: ['Черновик AI', 'не сохранён', 'видите только вы'],
  text: 'У Северной переправы отряд передал смотрителю письмо из Вейрмута. Смотритель согласился провести отряд через мост на рассвете, и отряд разбил лагерь у моста.',
  parents: [{ value: 's', label: 'Сессия 14' }, { value: 'c', label: 'Хроника кампании' }, { value: 'o', label: 'Другая страница…' }],
  parentHint: 'Предложена страница, которая ссылается на эту аудиозапись.',
  acc: [{ value: 'p', label: 'Игроки · могут читать' }, { value: 'g', label: 'Только мастер' }],
  src: ['По исправленному транскрипту: ', { link: T, href: '#' }],
};
const saved = {
  crumbs: [{ text: 'Сессии', href: '#' }, { text: 'Сессия 14', href: '#' }, { text: 'Рекап мастера · Сессия 14' }],
  meta: ['Страница', 'создана AI', { text: 'Источник: ' + T, href: '#artboard-DS-Transcript-Recaps' }],
  body: 'У Северной переправы отряд передал смотрителю письмо из Вейрмута. Смотритель согласился провести отряд через мост на рассвете, и отряд разбил лагерь у моста.',
  links: [
    { title: 'Смотритель', icon: 'card', context: 'NPC: отметьте, что отряд ему знаком' },
    { title: 'Северная переправа', icon: 'card', context: 'Локация: мост открыт на рассвете' },
    { title: 'Письмо из Вейрмута', icon: 'page', context: 'Сюжетная зацепка: письмо доставлено' }],
  updates: [
    { heading: [{ link: 'Смотритель', href: '#' }], text: 'Отметьте, что отряд ему знаком.' },
    { heading: [{ link: 'Северная переправа', href: '#' }], text: 'Мост открыт для отряда на рассвете.' },
    { heading: [{ link: 'Письмо из Вейрмута', href: '#' }], text: 'Письмо доставлено, зацепка закрыта.' },
  ],
};

// Every saved recap is one more linked page of the recording, with its own audience (ADR 0006, ADR 0085).
const withRecaps = [
  ...rec.related,
  { title: 'Рекап мастера · Сессия 14', icon: 'page', context: 'Рекап · только вы', href: '#artboard-DS-Transcript-Saved' },
  { title: 'Рекап игрока · Сессия 14', icon: 'page', context: 'Рекап · игроки могут читать', href: '#' },
];

// The settings page before a run (ADR 0085). Presets come from the core and from modules; edits last for one run.
const MASTER = `Составь подробный рекап для мастера: что произошло по сценам, какие решения принял отряд, какие тайны и планы НПС прозвучали.
В конце добавь раздел «Обновите вручную»: заголовки со ссылками на страницы НПС, локаций и зацепок и что в них изменить.`;
const PLAYER = `Составь короткий рекап для игроков: что произошло, кого встретил отряд, что решили делать дальше.
Не упоминай планы мастера, скрытые мотивы НПС и то, чего персонажи не знают.`;
const CORE_TEXT = 'Перечисли главные темы, принятые решения и открытые вопросы. Пиши коротко и нейтрально.';
// «Свои инструкции» is pinned; editing a preset switches to it.
const ownPreset = { value: 'own', title: 'Свои инструкции', description: 'Ваш текст, только на этот запуск.' };
const corePreset = { value: 'core', title: 'Краткое содержание', description: 'Темы, решения и открытые вопросы.', group: 'KMS' };
const ttrpg = (value, title, description) => ({ value, title, description, group: 'Модуль НРИ', module: true });
const presets = [
  ownPreset, corePreset,
  ttrpg('gm', 'Рекап мастера', 'Подробно, с тайнами и списком обновлений.'),
  ttrpg('player', 'Рекап игрока', 'Коротко и без секретов мастера.'),
];
// Invented presets that show how the list scales. They are not planned content.
const manyPresets = [
  ...presets,
  ttrpg('scenes', 'По сценам', 'Каждая сцена отдельно, с временем в записи.'),
  ttrpg('npc', 'Кто появился', 'НПС сессии и что о них узнал отряд.'),
  ttrpg('loot', 'Добыча и расходы', 'Предметы, деньги и кто что забрал.'),
  ttrpg('tale', 'Хроника от лица летописца', 'Художественный пересказ для игроков.'),
  ...[['tasks', 'Протокол встречи', 'Решения, задачи и ответственные.'], ['quotes', 'Цитаты', 'Яркие реплики с именами и временем.']]
    .map(([value, title, description]) => ({ value, title, description, group: 'Модуль «Редакция»', module: true })),
];
const CORE = {
  recording: 'Созвон редакции · 12 декабря', presets: [ownPreset, corePreset], preset: 'core', instructions: CORE_TEXT,
  title: 'Краткое содержание · Созвон редакции · 12 декабря', parent: '',
  parents: [{ value: '', label: 'Выберите страницу' }, { value: 'm', label: 'Встречи' }, { value: 'o', label: 'Другая страница…' }],
  parentHint: 'На эту запись пока не ссылается ни одна страница.',
  access: [{ value: 'p', label: 'Только вы' }, { value: 'r', label: 'Участники · могут читать' }],
};
// A workspace without the module has its own pages and no campaign databases.
const coreSidebar = sidebar('audio')
  .replace(/ {4}<x-import component-from-global-scope="Kms.NavGroup" label="Базы">[\s\S]*?<\/x-import>\n {4}<\/x-import>\n/, '')
  .replace('Мир Вейрмута', 'Редакция').replace('Хроника кампании', 'Встречи').replace('label="Правила"', 'label="План номера"')
  .replace('label="Правила"', 'label="Макеты"').replace('label="Карты"', 'label="Иллюстрации"');
function settingsBoard(stem, state, height, options) {
  const o = {
    recording: T, presets, preset: 'gm', instructions: MASTER, title: 'Рекап мастера · Сессия 14', parent: 's', access: 'p',
    parents: [{ value: 's', label: 'Сессия 14' }, { value: 'c', label: 'Хроника кампании' }, { value: 'o', label: 'Другая страница…' }],
    parentHint: 'Предложена страница, которая ссылается на эту запись.', ...options,
  };
  const accessOptions = Array.isArray(o.access) ? o.access : [{ value: 'p', label: 'Только вы' }, { value: 'r', label: 'Игроки · могут читать' }];
  const access = Array.isArray(o.access) ? 'p' : o.access;
  return board('DS-Transcript-' + stem, 'Краткое содержание · ' + state, height, `    <x-import component-from-global-scope="Kms.PageHeader" breadcrumbs="{{crumbs}}" title="Краткое содержание" access="{{no}}" menu="{{no}}" meta="{{meta}}"></x-import>
    <form style="display: flex; flex-direction: column; gap: 24px" aria-label="Настройки краткого содержания">
      <x-import component-from-global-scope="Kms.PresetPicker" label="Пресет инструкций" options="{{presets}}" value="${o.preset}"${o.open ? ' open="{{yes}}"' : ''}></x-import>
${o.switched ? `      <x-import component-from-global-scope="Kms.StatusLine" undo-label="Вернуть мой текст">Ваши правки заменены инструкциями «Рекап игрока».</x-import>
` : ''}      <x-import component-from-global-scope="Kms.Field" kind="textarea" rows="5" label="Инструкции" value="{{instructions}}" ${o.instructionsError ? 'error="{{instructionsError}}"' : 'hint="{{instructionsHint}}"'}></x-import>
      <section aria-labelledby="pg" style="display: flex; flex-direction: column; gap: 16px">
        <h2 id="pg" ${H2}>Новая страница</h2>
        <x-import component-from-global-scope="Kms.Field" label="Название" value="{{title}}"${o.titleError ? ' error="{{titleError}}"' : ''}></x-import>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px">
          <x-import component-from-global-scope="Kms.Field" kind="select" label="Сохранить под страницей" value="{{parent}}" options="{{parents}}" ${o.parentError ? 'error="{{parentError}}"' : 'hint="{{parentHint}}"'}></x-import>
          <x-import component-from-global-scope="Kms.Field" kind="select" label="Кто может читать" value="${access}" options="{{accessOptions}}" hint="Запись и транскрипт сохранят свой доступ."></x-import>
        </div>
${access === 'r' ? `        <x-import component-from-global-scope="Kms.Notice" icon="eye" title="Игроки увидят текст раньше, чем вы его проверите" description="AI может включить в него секреты из транскрипта. Чтобы сначала проверить текст, выберите «Только вы» и откройте доступ на готовой странице."></x-import>
` : ''}      </section>
      <div ${ROW}>
        <x-import component-from-global-scope="Kms.Button" href="#artboard-DS-Transcript-Generating">Создать страницу</x-import>
        <x-import component-from-global-scope="Kms.Button" variant="secondary" href="#artboard-DS-Transcript-Server">Отмена</x-import>
      </div>
    </form>
`, {
    crumbs: [{ text: 'Файлы', href: '#' }, { text: 'Аудиозаписи', href: '#' }, { text: o.recording, href: '#artboard-DS-Transcript-Server' }, { text: 'Краткое содержание' }],
    meta: ['По исправленному транскрипту', 'обычно до минуты'],
    presets: o.presets, instructions: o.instructions, instructionsError: o.instructionsError,
    instructionsHint: o.instructionsHint || 'Если изменить текст, выбор переключится на «Свои инструкции». Сам пресет не изменится.', title: o.title, titleError: o.titleError,
    parent: o.parent, parents: o.parents, parentHint: o.parentHint, parentError: o.parentError, accessOptions,
  }, options.recording ? { ...audio, sidebarHtml: coreSidebar } : audio);
}
// The message reaches the member on any page of KMS, here on a location they are editing.
const toastBoard = (stem, state, toast) => board('DS-Transcript-' + stem, 'Северная переправа · ' + state, 900, `    <x-import component-from-global-scope="Kms.PageHeader" breadcrumbs="{{crumbs}}" title="Северная переправа" save="saved" access-label="Игроки · могут читать"></x-import>
    <div style="display: flex; flex-direction: column; gap: 8px">
      <x-import component-from-global-scope="Kms.Block" editable="{{yes}}" content="Каменный мост через Сизую у северной дороги. Ночью проход закрыт, ключи хранит смотритель."></x-import>
      <x-import component-from-global-scope="Kms.Block" editable="{{yes}}" kind="h2" content="Что здесь видно"></x-import>
      <x-import component-from-global-scope="Kms.Block" editable="{{yes}}" content="Сторожка у въезда, старый лагерь на берегу и столб с объявлениями."></x-import>
    </div>
    ${toast}
`, { crumbs: [{ text: 'Локации', href: '#' }, { text: 'Северная переправа' }] }, { current: 'locations', width: 920 });

function desktopBoards() {
  return [
    board('DS-Transcript-Server', T, 1000, recHead(' hint-open="{{yes}}"') + player + related + transcript('seek="{{yes}}"'), R, audio),

    board('DS-Transcript-Local', T + ' · только транскрипт', 1000, recHead() + `    <x-import component-from-global-scope="Kms.AudioPlayer" local="{{yes}}" device="ПК Вики"></x-import>
` + related + transcript(''),
      { ...R, meta: ['Только транскрипт', '3 ч 12 мин', 'аудио осталось на ПК Вики', 'транскрипт видите вы и владелец пространства'] }, audio),

    board('DS-Transcript-Edit', T + ' · исправление', 1060, recHead() + player + related + transcript('seek="{{yes}}" editing="{{editing}}"'),
      { ...R, editing: { index: 1, value: 'Я передаю ему письмо из Вейрмута и печать гильдии.', error: 'Не удалось сохранить: нет связи. Текст остался в поле.' } }, audio),

    board('DS-Transcript-Generating', T + ' · рекап готовится', 1000, recHead(' unavailable="{{yes}}"') + `    <x-import component-from-global-scope="Kms.TaskProgress" title="Готовим страницу «Рекап мастера · Сессия 14»" description="Обычно до минуты. Можно работать на любой странице KMS: мы сообщим, когда краткое содержание сохранится. Транскрипт взят на момент запуска, новые исправления сохранятся, но сюда не войдут.">
      <x-import component-from-global-scope="Kms.Button" variant="secondary" size="sm">Отменить</x-import>
    </x-import>
` + player + related + transcript('seek="{{yes}}"'),
      { ...R, hint: 'Краткое содержание этой записи уже готовится. Дождитесь его или отмените, чтобы запустить другое.' }, audio),

    board('DS-Transcript-NoAI', T + ' · нет доступа к AI', 1000, recHead(' unavailable="{{yes}}" hint-open="{{yes}}"') + `    <x-import component-from-global-scope="Kms.Notice" icon="key" title="Краткое содержание недоступно: нет доступа к AI" description="Транскрипт сохранён. Подключите AI в Настройках › Аккаунт › Доступ к AI и вернитесь: запись и исправления останутся на месте.">
      <x-import component-from-global-scope="Kms.Button" variant="secondary" size="sm" icon="key">Подключить AI</x-import>
    </x-import>
` + player + related + transcript('seek="{{yes}}"'),
      { ...R, hint: 'Недоступно: нет доступа к AI. Подключите AI в Настройках › Аккаунт › Доступ к AI.' }, audio),

    board('DS-Transcript-Retry', T + ' · рекап не создан', 1000, recHead() + `    <x-import component-from-global-scope="Kms.Notice" tone="warning" title="Страница «Рекап мастера · Сессия 14» не создана: сервис AI не ответил" description="Исправления в транскрипте и настройки рекапа сохранены. Повтор запустится с теми же настройками.">
      <x-import component-from-global-scope="Kms.Button" variant="secondary" size="sm" icon="refresh">Повторить</x-import>
      <x-import component-from-global-scope="Kms.Button" variant="text" size="sm" href="#artboard-DS-Transcript-Settings">Изменить настройки</x-import>
    </x-import>
` + player + related + transcript('seek="{{yes}}"'), R, audio),

    settingsBoard('Settings', 'настройки', 900, {}),
    settingsBoard('SettingsList', 'список пресетов', 900, { open: true }),
    settingsBoard('SettingsMany', 'много пресетов', 900, { open: true, presets: manyPresets }),
    // Editing «Рекап мастера» switched the choice; the text and the title stay.
    settingsBoard('SettingsCustom', 'правка пресета', 930, { preset: 'own', instructions: MASTER + '\nОтдельно выпиши обещания, которые дал отряд.', instructionsHint: 'За основу взят «Рекап мастера». Сам пресет не изменился.' }),
    settingsBoard('SettingsCustomEmpty', 'свои инструкции', 900, { preset: 'own', instructions: '', title: 'Краткое содержание · Сессия 14', instructionsHint: 'Опишите, что включить, для кого текст и насколько он подробный.' }),
    settingsBoard('SettingsPlayer', 'другой пресет и игроки', 1060, { preset: 'player', instructions: PLAYER, title: 'Рекап игрока · Сессия 14', access: 'r', switched: true }),
    settingsBoard('SettingsCore', 'без модуля НРИ', 900, CORE),
    settingsBoard('SettingsErrors', 'не хватает данных', 900, { ...CORE, preset: 'own', instructions: '', instructionsError: 'Введите инструкции или выберите готовый пресет.', title: '', titleError: 'Введите название страницы.', parentError: 'Выберите страницу, под которой сохранить краткое содержание.' }),

    toastBoard('Toast', 'рекап сохранён', '<x-import component-from-global-scope="Kms.Toast" action-label="Открыть" action-href="#artboard-DS-Transcript-Saved">Краткое содержание записи «' + T + '» сохранено</x-import>'),
    toastBoard('ToastFailed', 'рекап не создан', '<x-import component-from-global-scope="Kms.Toast" tone="warning" action-label="К записи" action-href="#artboard-DS-Transcript-Retry">Краткое содержание записи «' + T + '» не создано: сервис AI не ответил</x-import>'),

    // The recap is an ordinary editable page: the follow-up part is plain headings and text, not a component (ADR 0085).
    board('DS-Transcript-Saved', 'Рекап мастера · Сессия 14', 1000, `    <x-import component-from-global-scope="Kms.PageHeader" breadcrumbs="{{crumbs}}" title="Рекап мастера · Сессия 14" save="saved" access-label="Только вы" access-icon="lock" meta="{{meta}}"></x-import>
    <div style="display: flex; flex-direction: column; gap: 8px">
      <x-import component-from-global-scope="Kms.Block" editable="{{yes}}" content="{{body}}"></x-import>
      <x-import component-from-global-scope="Kms.Block" editable="{{yes}}" kind="h2" content="Обновите вручную"></x-import>
      <sc-for list="{{updates}}" as="item">
        <x-import component-from-global-scope="Kms.Block" editable="{{yes}}" kind="h3" content="{{item.heading}}"></x-import>
        <x-import component-from-global-scope="Kms.Block" editable="{{yes}}" content="{{item.text}}"></x-import>
      </sc-for>
    </div>
`, saved, { current: 'sessions', width: 920 }),

    board('DS-Transcript-Recaps', T + ' · два рекапа', 1000, recHead() + player + related + transcript('seek="{{yes}}"'),
      { ...R, related: withRecaps }, audio),
  ];
}

const trTo = (state) => '#artboard-DS-Transcript-Phone-' + state;
const library = '#artboard-DS-Files-Phone-Recordings';
const session = '#artboard-DS-Session-Phone-Plan';
const nested = (title, backHref, backLabel) => k('MobileBar', { title, backHref, backLabel, more: false });
const bar = nested('Аудиозапись', library, 'К аудиозаписям');
const button = (label, props = {}) => k('Button', props, label);
const sheet = (title, closeHref, body, props = {}) =>
  k('BottomSheet', { title, closeHref, modal: false, ...props }, body);
const actions = (...children) => k('SheetActions', {}, children.join(''));
const noAiHint = 'Нет доступа к AI. Подключите его в Настройках › Аккаунт › Доступ к AI.';
const recPhoneHead = ({ next = trTo('Generating'), hint = PHONE_HINT, unavailable = false } = {}) =>
  k('PageHeader', { title: T.replace(' ·', '\u00a0·'), meta: '{{meta}}', menu: false, access: false }) +
  button('Краткое содержание', { icon: 'list', href: unavailable ? undefined : next, hint, unavailable });
const phoneRows = (state = 'Server', active = 1) => rows.map((row, index) => ({
  ...row,
  current: state !== 'Local' && index === active,
  editHref: index === 1 ? trTo(state === 'Local' ? 'LocalEdit' : 'Edit') : undefined,
  seekHref: state !== 'Local' && index === 0 ? trTo('Seek') : undefined,
}));
const commonPhone = { ...rec, related: rec.related.map((link) => ({ ...link, href: '#artboard-DS-Session-Phone-RecordingLinked' })) };
const serverPhone = { ...commonPhone, rows: phoneRows(), position: '00:18:55' };
const seekPhone = { ...serverPhone, rows: phoneRows('Server', 0), position: '00:18:42' };
const localPhone = {
  meta: ['Только транскрипт', '3 ч 12 мин', 'Транскрипт видите вы и владелец пространства'],
  rows: phoneRows('Local'), related: commonPhone.related,
};
const editingServer = {
  index: 1, value: 'Я передаю ему письмо из Вейрмута и печать гильдии.',
  saveHref: trTo('Corrected'), cancelHref: trTo('Server'),
};
const editingLocal = { ...editingServer, saveHref: trTo('LocalCorrected'), cancelHref: trTo('Local') };
const phoneTranscript = ({ local = false, edit = false } = {}) =>
  '<section aria-labelledby="phone-transcript" style="display: flex; flex-direction: column; gap: 12px">' +
  '<h2 id="phone-transcript" ' + H2 + '>Транскрипт</h2>' +
  k('TranscriptTable', { layout: 'phone', seek: !local, rows: '{{rows}}', editing: edit ? '{{editing}}' : undefined }) +
  '</section>';
const phonePlayer = (local) => local
  ? k('Notice', { icon: 'monitor', title: 'На телефоне доступен транскрипт',
    description: 'Аудио хранится на ПК Вики. Прослушать запись можно на том компьютере.' })
  : k('AudioPlayer', { title: 'Сессия 14.m4a', position: '{{position}}', duration: '3:12:00', value: '{{p10}}' });
const recordingPage = ({ local = false, edit = false, notice = '', head } = {}) =>
  recPhoneHead({ next: trTo(local ? 'LocalGenerating' : 'Generating'), ...head }) + notice + phonePlayer(local) + phoneTranscript({ local, edit }) + related;
const correctedRows = (from, editing) => from.rows.map((r, i) => i === editing.index ? { ...r, text: editing.value } : r);
const status = k('Notice', { icon: 'check', title: 'Исправление сохранено' });
const making = (backHref) => k('TaskProgress', { title: 'Готовим черновик рекапа',
  description: 'Обычно до минуты. Черновик строится по сохранённым исправлениям. Транскрипт можно читать и редактировать.' },
button('Отменить', { href: backHref, variant: 'secondary' }));
const noAi = k('Notice', { icon: 'key', title: 'Для краткого содержания нужен доступ к AI',
  description: 'Транскрипт и исправления сохранены.' }, button('Подключить AI', { icon: 'key', variant: 'secondary', href: '#artboard-DS-Settings-Phone-RecapAI' }));
const failed = k('Notice', { tone: 'warning', title: 'Сервис AI не ответил', description: 'Исправления в транскрипте сохранены.' },
button('Повторить', { href: trTo('Generating'), variant: 'secondary', icon: 'refresh' }));
const draftPhone = {
  meta: draft.meta, parents: draft.parents, parentHint: draft.parentHint, accessOptions: draft.acc,
  source: ['По исправленному транскрипту: ', { link: T, href: trTo('Corrected') }],
  draftText: 'У Северной переправы отряд передал смотрителю письмо из Вейрмута и печать гильдии. Смотритель согласился провести отряд через мост на рассвете, и отряд разбил лагерь у моста.',
};
const draftPage = (backHref = trTo('Corrected'), savedHref = trTo('Saved'), discardHref = trTo('DraftDiscard')) => k('PageHeader', { title: 'Черновик рекапа', meta: '{{meta}}', menu: false, access: false }) +
  k('RecapDraft', { title: 'Северная переправа', text: '{{draftText}}', rows: '{{draftRows}}', parent: 's', parents: '{{parents}}',
    parentHint: '{{parentHint}}', access: 'p', accessOptions: '{{accessOptions}}', source: '{{source}}',
    saveHref: savedHref, backHref, deleteHref: discardHref });
const recapTitle = 'Рекап · Северная переправа';
const recapBody = k('Block', { content: '{{body}}' });
const recap = (meta) => k('PageHeader', { title: recapTitle, menu: false, access: false, meta });
const recapVals = {
  body: draftPhone.draftText,
  links: [
    { ...saved.links[0], href: '#artboard-DS-Database-Phone-Record' },
    { ...saved.links[1], href: '#artboard-DS-Database-Phone-Location' },
    saved.links[2],
  ],
};

function phoneBoards() {
  const pb = (stem, title, height, parts, vals) => phoneBoard('DS-Transcript-Phone-' + stem, title, height, { bar, ...parts }, vals);
  const draftBar = nested('Черновик рекапа', trTo('Corrected'), 'К транскрипту');
  const recapBar = nested('Страница', session, 'К сессии');
  const standaloneTitle = 'Голоса NPC · заготовки';
  const standaloneDraft = trTo('StandaloneDraft');
  const standaloneRecording = trTo('Standalone');
  const standaloneFacts = ['M4A', '24 мин', '22 МБ', 'Транскрипт видите вы и владелец пространства'];
  const standaloneRecap = (destination) =>
    k('PageHeader', { title: 'Голоса и манеры NPC', access: false, menu: false, meta: 'Доступ задан при сохранении' }) +
    k('Notice', { icon: 'check', title: 'Рекап сохранён ' + destination }) +
    k('Block', { content: 'Смотритель говорит негромко и делает паузы.' });
  return [
    pb('Server', 'Транскрипт · аудио на сервере', 1041, { body: recordingPage() }, serverPhone),
    pb('Seek', 'Транскрипт · к началу реплики', 1041, { body: recordingPage() }, seekPhone),
    pb('Local', 'Транскрипт · аудио на компьютере', 1031, { body: recordingPage({ local: true }) }, localPhone),
    pb('Edit', 'Транскрипт · исправление', 1155, { body: recordingPage({ edit: true }) }, { ...serverPhone, editing: editingServer }),
    pb('EditRetry', 'Транскрипт · исправление не сохранено', 1182, { body: recordingPage({ edit: true }) }, {
      ...serverPhone, editing: { ...editingServer, error: 'Связь прервалась. Текст остался в поле.' },
    }),
    pb('Corrected', 'Транскрипт · исправление сохранено', 1163, { body: recordingPage({ notice: status }) },
      { ...serverPhone, rows: correctedRows(serverPhone, editingServer) }),
    pb('LocalEdit', 'Транскрипт без аудио · исправление', 1123, { body: recordingPage({ local: true, edit: true }) },
      { ...localPhone, editing: editingLocal }),
    pb('LocalCorrected', 'Транскрипт без аудио · исправление сохранено', 1153, { body: recordingPage({ local: true, notice: status }) },
      { ...localPhone, rows: correctedRows(localPhone, editingLocal) }),
    pb('Generating', 'Транскрипт · готовится рекап', 1291, { body: recordingPage({
      notice: making(trTo('Corrected')), head: { unavailable: true, hint: 'Черновик уже готовится. Дождитесь его или отмените подготовку.' },
    }) }, { ...serverPhone, rows: correctedRows(serverPhone, editingServer) }),
    pb('LocalGenerating', 'Транскрипт без аудио · готовится рекап', 1281, { body: recordingPage({
      local: true, notice: making(trTo('LocalCorrected')),
      head: { unavailable: true, hint: 'Черновик уже готовится. Дождитесь его или отмените подготовку.' },
    }) }, { ...localPhone, rows: correctedRows(localPhone, editingLocal) }),
    pb('LocalReady', 'Транскрипт без аудио · черновик готов', 1207, { body: recordingPage({
      local: true, head: { next: trTo('LocalDraft'), hint: 'Открыть подготовленный черновик.' },
      notice: k('Notice', { icon: 'check', title: 'Черновик рекапа готов' }, button('Открыть черновик', { href: trTo('LocalDraft') })),
    }) }, { ...localPhone, rows: correctedRows(localPhone, editingLocal) }),
    pb('LocalDraft', 'Рекап · черновик из транскрипта без аудио', 958, {
      bar: nested('Черновик рекапа', trTo('LocalCorrected'), 'К транскрипту'),
      body: draftPage(trTo('LocalCorrected'), trTo('LocalSaved'), trTo('LocalDraftDiscard')),
    }, { ...draftPhone, draftRows: 7, source: ['По исправленному транскрипту: ', { link: T, href: trTo('LocalCorrected') }] }),
    pb('LocalDraftDiscard', 'Рекап · удалить черновик из транскрипта без аудио', 844, {
      bar: nested('Черновик рекапа', trTo('LocalCorrected'), 'К транскрипту'),
      body: draftPage(trTo('LocalCorrected'), trTo('LocalSaved'), trTo('LocalDraftDiscard')),
      overlay: sheet('Удалить черновик?', trTo('LocalDraft'),
        k('Notice', { tone: 'warning', title: 'Черновик будет удалён', description: 'Исправления в транскрипте сохранятся.' }) +
        actions(button('Отменить', { href: trTo('LocalDraft'), variant: 'secondary' }),
          button('Удалить черновик', { href: trTo('LocalDraftDeleted'), tone: 'danger' })), { role: 'alertdialog' }),
    }, { ...draftPhone, draftRows: 7, source: ['По исправленному транскрипту: ', { link: T, href: trTo('LocalCorrected') }] }),
    pb('LocalDraftDeleted', 'Рекап из транскрипта без аудио · черновик удалён', 1207, { body: recordingPage({
      local: true, notice: k('Notice', { icon: 'check', title: 'Черновик удалён' }, button('Вернуть', { href: trTo('LocalDraft'), variant: 'text', icon: 'undo' })),
    }) }, { ...localPhone, rows: correctedRows(localPhone, editingLocal) }),
    pb('LocalSaved', 'Рекап из транскрипта без аудио · сохранён', 871, { bar: recapBar,
      body: recap('{{meta}}') + k('Notice', { icon: 'check', title: 'Рекап сохранён под страницей «Сессия 14»',
        description: 'Игроки могут читать рекап. Доступ к транскрипту не изменился.' }) +
        recapBody + k('Backlinks', { title: 'Обновите вручную', items: '{{links}}' }),
    }, { ...recapVals, meta: ['Игроки · могут читать', { text: 'Источник: ' + T, href: trTo('LocalCorrected') }] }),
    pb('Ready', 'Транскрипт · черновик готов', 1217, { body: recordingPage({
      head: { next: trTo('Draft'), hint: 'Открыть подготовленный черновик.' },
      notice: k('Notice', { icon: 'check', title: 'Черновик рекапа готов' }, button('Открыть черновик', { href: trTo('Draft') })),
    }) }, { ...serverPhone, rows: correctedRows(serverPhone, editingServer) }),
    pb('NoAI', 'Транскрипт · нет доступа к AI', 1240, { body: recordingPage({ notice: noAi, head: { unavailable: true, hint: noAiHint } }) },
      { ...serverPhone, rows: correctedRows(serverPhone, editingServer) }),
    pb('AIRestored', 'Транскрипт · AI подключён', 1207, { body: recordingPage({ notice: k('Notice', {
      icon: 'check', title: 'Доступ к AI настроен', description: 'Можно подготовить краткое содержание по сохранённым исправлениям.',
    }) }) }, { ...serverPhone, rows: correctedRows(serverPhone, editingServer) }),
    pb('Retry', 'Транскрипт · сбой подготовки рекапа', 1240, { body: recordingPage({ notice: failed }) },
      { ...serverPhone, rows: correctedRows(serverPhone, editingServer) }),
    pb('Draft', 'Рекап · проверка черновика', 958, { bar: draftBar, body: draftPage() }, { ...draftPhone, draftRows: 7 }),
    pb('DraftDiscard', 'Рекап · удалить черновик', 844, { bar: draftBar, body: draftPage(),
      overlay: sheet('Удалить черновик?', trTo('Draft'),
        k('Notice', { tone: 'warning', title: 'Черновик будет удалён', description: 'Исправления в транскрипте сохранятся.' }) +
        actions(button('Отменить', { href: trTo('Draft'), variant: 'secondary' }), button('Удалить черновик', { href: trTo('DraftDeleted'), tone: 'danger' })),
      { role: 'alertdialog' }),
    }, { ...draftPhone, draftRows: 7 }),
    pb('DraftDeleted', 'Рекап · черновик удалён', 1217, { body: recordingPage({ notice: k('Notice', {
      icon: 'check', title: 'Черновик удалён',
    }, button('Вернуть', { href: trTo('Draft'), variant: 'text', icon: 'undo' })) }) }, { ...serverPhone, rows: correctedRows(serverPhone, editingServer) }),
    pb('Saved', 'Рекап · сохранённая страница', 871, { bar: recapBar,
      body: recap('{{meta}}') +
        k('Notice', { icon: 'check', title: 'Рекап сохранён под страницей «Сессия 14»',
          description: 'Игроки могут читать рекап. Доступ к аудиозаписи и транскрипту не изменился.' }) +
        recapBody + k('Backlinks', { title: 'Обновите вручную', items: '{{links}}' }),
    }, { ...recapVals, meta: ['Игроки · могут читать', { text: 'Источник: ' + T, href: trTo('Corrected') }] }),
    pb('Standalone', 'Транскрипт · из библиотеки', 844, { body:
      k('PageHeader', { title: standaloneTitle, meta: '{{meta}}', access: false, menu: false }) +
      button('Краткое содержание', { icon: 'list', href: standaloneDraft, hint: PHONE_HINT }) +
      k('AudioPlayer', { title: 'Голоса NPC.m4a', position: '00:02:10', duration: '00:24:00', value: '{{progress}}' }) +
      phoneTranscript() + k('Backlinks', { title: 'Связанные страницы', items: '{{related}}', emptyText: 'На эту аудиозапись пока нет ссылок.' }),
    }, { meta: standaloneFacts, rows: [{ time: '00:02:10', speaker: 'Вика', text: 'Для смотрителя говорю негромко, с паузами.' }], progress: 9, related: [] }),
    pb('StandaloneDraft', 'Рекап · выбор страницы для файла из библиотеки', 844, {
      bar: nested('Черновик рекапа', standaloneRecording, 'К транскрипту'),
      body: k('PageHeader', { title: 'Черновик рекапа', access: false, menu: false }) +
        k('RecapDraft', { title: 'Голоса и манеры NPC', text: '{{draftText}}', parent: '', parents: '{{parents}}',
          parentHint: 'На аудиозапись пока нет ссылок. Выберите страницу или сохраните рекап в корне.',
          access: 'g', accessOptions: '{{access}}', saveByParent: '{{destinations}}', backHref: standaloneRecording }),
    }, {
      draftText: 'Смотритель говорит негромко и делает паузы.', access: draft.acc,
      destinations: { root: trTo('StandaloneSaved'), notes: trTo('StandaloneSavedNotes') },
      parents: [{ value: '', label: 'Выберите страницу' }, { value: 'root', label: 'Страницы (корень)' }, { value: 'notes', label: 'Хроника кампании' }],
    }),
    pb('StandaloneSaved', 'Рекап · сохранён в корне', 844, { body: standaloneRecap('в «Страницах»') }, {}),
    pb('StandaloneSavedNotes', 'Рекап · сохранён в хронике', 844, {
      body: standaloneRecap('под страницей «Хроника кампании»'),
    }, {}),
    pb('Player', 'Рекап · страница игрока', 844, { body: recap('Страница') + recapBody, bar: nested('Страница', '#artboard-DS-Session-Phone-Player', 'К сессии') }, { body: recapVals.body }),
  ];
}

export function boards() {
  return [...desktopBoards(), ...phoneBoards()];
}
