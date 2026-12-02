// Screen 12 · Settings. Rebuild with npm run design:build -- --page screen-12.
import { board, phoneBoard, mount as k, NOTE, ROW } from '../../../tools/design/lib/artboard.js';

export const page = 'screen-12';

const section = (title, body) => '    <section aria-label="' + title + '"><h4>' + title + '</h4>' + body + '</section>';
const setting = (label, description, control, attrs) => k('SettingRow', { label, description, ...attrs }, control);
const button = (label, attrs) => k('Button', attrs, label);
const field = (attributes) => k('Field', attributes);
const notice = (title, description, attrs, content) => k('Notice', { title, description, ...attrs }, content);
const option = (label, value = label) => ({ label, value });
const target = (name) => '#artboard-DS-Settings-' + name;

const workspace = 'Пепел Вейрмута';
const nextName = 'Хроники Вейрмута';
const description = 'Страницы игры, правила и записи сессий.';
const owner = { name: 'Вика', role: 'Владелец пространства', meta: 'Вы', you: true };
const members = [
  owner,
  { name: 'Борис', role: 'Участник', actionLabel: 'Отозвать доступ', danger: true },
  { name: 'Олег', role: 'Участник', actionLabel: 'Отозвать доступ', danger: true },
];
const invitation = [{ name: 'ira@example.test', meta: 'Ожидает ответа', pending: true, actionLabel: 'Отменить приглашение' }];
const devices = [
  { name: 'ПК Вики', status: 'online', statusText: 'На связи', current: true },
  { name: 'Ноутбук', status: 'offline', statusText: 'Не в сети', meta: 'был в сети вчера' },
];
const sources = [
  { title: 'Player’s Handbook', lang: 'en', description: 'Основные правила персонажей', version: '2024', versions: ['2024', '2014'] },
  { title: 'Basic Rules', lang: 'en', description: 'Базовые правила', version: '2024', versions: ['2024', '2014'] },
];
const settingsNavigation = [
  { items: [{ id: 'account', label: 'Аккаунт', href: target('Account') }, { id: 'kms', label: 'KMS', href: target('Kms') }] },
  { label: 'Пространство', items: [
    { id: 'workspace', label: 'Общие', href: target('Workspace') }, { id: 'members', label: 'Участники', href: target('Members') },
    { id: 'files', label: 'Доступ к файлам', href: target('Files') }, { id: 'export', label: 'Экспорт', href: target('ExportStart') },
    { id: 'module', label: 'Модуль НРИ', href: target('Module') },
  ] },
];
const memberNavigation = [
  { items: [{ id: 'account', label: 'Аккаунт', href: target('MemberAccount') }, { id: 'kms', label: 'KMS', href: target('MemberKms') }] },
  { label: 'Пространство', items: [
    { id: 'workspace', label: 'Общие', href: target('Member') },
    { id: 'members', label: 'Участники', href: target('MemberPeople') },
    { id: 'files', label: 'Доступ к файлам', href: target('MemberFiles') },
    { id: 'module', label: 'Модуль НРИ', href: target('MemberModule') },
  ] },
];

const home = (name = workspace) => k('PageHeader', { title: name, access: false, menu: false, meta: '{{homeMeta}}' });
const common = { navigation: settingsNavigation, homeMeta: ['Сессия 14 · Северная переправа'], language: ['Русский', 'English'], themes: ['Системная', 'Светлая', 'Тёмная'] };

const readOnly = notice('Только просмотр', 'Изменять настройки пространства может Вика, владелец пространства.', { icon: 'lock' });
const memberOpts = { current: 'settings', account: 'Борис' };
const memberValsBase = { navigation: memberNavigation };
const visiblePeople = members.map(({ name, role }) => ({ name, role, you: name === 'Борис', meta: name === 'Борис' ? 'Вы' : undefined }));

// One frame for every Settings board, so the window opens at the same place over the same backdrop (F-21).
const SETTINGS_HEIGHT = 1030;

function settings(stem, caption, active, heading, content, vals = {}, opts = {}) {
  const props = { title: 'Настройки', active, sectionLabel: heading, sections: '{{navigation}}', modal: false, placement: 'top', background: opts.confirm ? true : undefined };
  const body = home(opts.renamed ? nextName : workspace) + k('SettingsWindow', props, '<h3>' + heading + '</h3>' + content) + (opts.confirm || '');
  return board('DS-Settings-' + stem, caption, SETTINGS_HEIGHT, body,
    { ...common, ...vals }, { current: opts.current || 'home', account: opts.account || 'Вика', width: 920 });
}

const profile = (name, email) => section('Профиль',
  setting(name, email + ' · вход через Google', button('Выйти', { variant: 'secondary', icon: 'logout', href: target('SignedOut') })));
const ai = (state, extra = {}) => section('Доступ к AI', k('AiConnection', { state, editHref: target('KeyCompatible'), removeHref: target('Account'), ...extra }));
const account = (state, extra = {}) => profile('Вика', 'vika@example.test') + ai(state, extra);
const openaiModels = [
  { task: 'speech', value: 'gpt-4o-transcribe', options: ['gpt-4o-transcribe', 'whisper-1'] },
  { task: 'text', value: 'gpt-4.1-mini', options: ['gpt-4.1-mini', 'gpt-4.1'] },
  { task: 'search', value: 'text-embedding-3-small', options: ['text-embedding-3-small', 'text-embedding-3-large'] },
];
const anthropicModels = [
  { task: 'speech', unsupported: true, note: 'У Anthropic нет моделей распознавания речи. Записи можно распознавать локальным помощником.' },
  { task: 'text', value: 'claude-sonnet', options: ['claude-sonnet', 'claude-haiku'] },
  { task: 'search', unsupported: true, note: 'У Anthropic нет моделей для поиска по смыслу. Точный поиск работает.' },
];
const compatibleAddress = 'https://openrouter.ai/api/v1';

const preferences = section('Интерфейс',
  setting('Язык интерфейса', null, field({ label: 'Язык интерфейса', kind: 'select', hideLabel: true, width: '180', options: '{{language}}', value: 'Русский' })) +
  setting('Тема', null, field({ label: 'Тема', kind: 'select', hideLabel: true, width: '180', options: '{{themes}}', value: 'Системная' })));
const helper = (empty) => section('Локальный помощник',
  '<p ' + NOTE + '>Помощник распознаёт записи на компьютере, где он запущен. Подключение действует для вашего аккаунта.</p>' +
  (empty ? k('EmptyState', { icon: 'monitor', title: 'Нет подключённых устройств', description: 'Откройте помощник на компьютере и подключите его один раз.' })
    : k('DeviceList', { items: '{{devices}}' })) +
  '<div ' + ROW + '>' + button('Подключить помощник', { variant: 'secondary', icon: 'monitor', href: '#artboard-DS-Audio-Pair' }) +
  button('Скачать помощник', { variant: 'text', icon: 'download', href: '#artboard-DS-Audio-Settings' }) + '</div>');

const moduleStatus = (readOnly) => setting('Модуль НРИ', 'Пак D&D 2024, источники правил и внешние справочники',
  readOnly ? k('Select', { tone: 'success' }, 'Включён') : button('Открыть настройки модуля', { variant: 'secondary', href: target('Module') }));
const workspaceDetail = (name = workspace, readOnly = false) => section('Сведения',
  setting('Название', name, readOnly ? null : button('Изменить', { variant: 'secondary', href: target('Rename') })) +
  setting('Описание', description)) + section('Подключённые модули', moduleStatus(readOnly));
const rename = section('Название и описание',
  field({ label: 'Название пространства', value: nextName }) + field({ kind: 'textarea', label: 'Описание пространства', value: description, rows: '2' }) +
  '<div ' + ROW + '>' + button('Сохранить', { href: target('Renamed') }) + button('Отмена', { variant: 'secondary', href: target('Workspace') }) + '</div>');

const memberList = k('MemberList', { label: 'Участники', items: '{{members}}' });
const pending = (empty = false) => section('Приглашения',
  k('MemberList', { label: 'Ожидающие приглашения', items: empty ? '{{empty}}' : '{{invitation}}',
    emptyTitle: 'Нет ожидающих приглашений', emptyDescription: 'Отправленные приглашения появятся здесь до ответа.' }));
const inviteButton = '<div ' + ROW + '>' + button('Пригласить участника', { icon: 'mail', href: target('InviteStart') }) + '</div>';
const memberHome = section('Участники пространства', memberList + inviteButton);
const memberVals = { members, invitation, empty: [] };
const inviteForm = (invalid) => section('Новое приглашение',
  field({ kind: 'email', label: 'Электронная почта', value: invalid ? 'ira@' : undefined, autoComplete: 'email', placeholder: 'name@example.test', error: invalid ? 'Введите полный адрес, например ira@example.test.' : undefined }) +
  '<div ' + ROW + '>' + button('Отправить приглашение', { icon: 'mail', href: target('InviteSent') }) + button('Отмена', { variant: 'secondary', href: target('Members') }) + '</div>');

const access = section('Правила доступа',
  field({ label: 'Доступ к файлам по умолчанию', kind: 'select', options: '{{accessOptions}}', value: 'read',
    hint: 'Свой доступ файла переопределяет доступ папки. Доступ папки переопределяет настройку пространства. Владелец пространства может открыть любой файл.' }) +
  field({ label: 'Папки без доступных файлов', kind: 'select', options: '{{folderOptions}}', value: 'creators',
    hint: 'Участники без права создавать папки видят только папки с файлами, к которым у них есть доступ.' }) +
  '<div ' + ROW + '>' + button('Сохранить правила') + '</div>');
const exportDescription = 'В архив входят страницы, записи и связи между ними. Записи сохраняют свои идентификаторы.';
const exportIntro = section('Архив пространства', '<p ' + NOTE + '>' + exportDescription + '</p>');
const module = (state) => section('Пак игровой системы',
  setting('D&D 2024', null, k('Select', { tone: 'success' }, 'Активен'), { lang: 'en' })) +
  section('Источники правил', k('SourceVersionList', { items: state === 'empty' ? '{{empty}}' : '{{sources}}',
    emptyDescription: 'Добавьте источник, чтобы выбрать его версию.' }) +
    (state === 'empty' ? button('Добавить источник', { variant: 'secondary' }) : button('Сохранить версии', { variant: 'secondary' }))) +
  section('Внешние справочники',
    setting('5etools', 'Поиск по заголовкам статей. Статьи открываются по ссылке.', field({
      kind: 'select', label: '5etools', hideLabel: true, width: '160', options: '{{serviceOptions}}', value: 'Включён',
    })) +
    (state === 'offline' ? notice('5etools недоступен', 'Справочник не ответил. Проверьте подключение и повторите. Поиск по материалам пространства доступен.', { tone: 'warning', icon: 'warning' },
      button('Проверить ещё раз', { variant: 'secondary', icon: 'refresh' })) : k('StatusLine', {}, '5etools доступен')));

function desktopBoards() {
  return [
    board('DS-Settings-Entry', 'Вход из меню аккаунта', 900, home(), common, { current: 'home', accountMenu: true }),
    settings('Account', 'Аккаунт · AI не подключён', 'account', 'Аккаунт', account('empty')),
    settings('KeyCompatible', 'Аккаунт · совместимый провайдер', 'account', 'Аккаунт', account('empty', { provider: 'compatible', address: compatibleAddress, value: 'sk-or-пример', cancelHref: target('KeyConnected') })),
    settings('KeyChecking', 'Аккаунт · проверка подключения', 'account', 'Аккаунт', account('checking', { provider: 'openai', value: 'sk-пример-ключа' })),
    settings('KeyInvalid', 'Аккаунт · ключ отклонён', 'account', 'Аккаунт', account('invalid', { provider: 'openai', value: 'sk-пример-ключа', error: 'Провайдер отклонил ключ. Проверьте, что ключ скопирован полностью и не отозван.' })),
    settings('KeyUnreachable', 'Аккаунт · адрес не отвечает', 'account', 'Аккаунт', account('unreachable', { provider: 'compatible', address: compatibleAddress + '/', value: 'sk-or-пример', cancelHref: target('KeyConnected'),
      error: 'Адрес не отвечает. Уберите косую черту в конце адреса и проверьте, что сервер доступен.' })),
    settings('KeyConnected', 'Аккаунт · AI подключён, модели по задачам', 'account', 'Аккаунт', account('connected', { provider: 'openai', suffix: '9F2A', models: '{{models}}' }), { models: openaiModels }),
    settings('ModelManual', 'Аккаунт · модель введена вручную', 'account', 'Аккаунт', account('connected', { provider: 'compatible', address: compatibleAddress, suffix: '4B8E', models: '{{models}}' }),
      { models: [{ task: 'speech', value: 'openai/whisper-large-v3', manual: true }, { task: 'text', value: 'meta-llama/llama-3.3-70b-instruct', options: ['meta-llama/llama-3.3-70b-instruct'] },
        { task: 'search', value: 'openai/text-embedding-3-small', options: ['openai/text-embedding-3-small'] }] }),
    settings('ModelUnsupported', 'Аккаунт · у провайдера нет модели для задачи', 'account', 'Аккаунт', account('connected', { provider: 'anthropic', suffix: '7C1D', models: '{{models}}' }), { models: anthropicModels }),
    board('DS-Settings-SignedOut', 'Аккаунт · выход и вход через Google', 900,
      k('AuthCard', { title: 'Вход в KMS', description: 'Вы вышли из аккаунта. Войдите через Google, чтобы открыть свои пространства.' }, k('GoogleButton')), {}, { showSidebar: false, width: 1440 }),
    settings('Kms', 'KMS · устройства', 'kms', 'KMS', preferences + helper(false), { devices }),
    settings('KmsEmpty', 'KMS · нет устройств', 'kms', 'KMS', preferences + helper(true)),
    settings('Workspace', 'Пространство · общие настройки', 'workspace', 'Общие настройки', workspaceDetail(), {}, { current: 'settings' }),
    settings('Rename', 'Пространство · переименование', 'workspace', 'Общие настройки', rename),
    settings('Renamed', 'Пространство · имя сохранено', 'workspace', 'Общие настройки', notice('Изменения сохранены', 'Новое название видно участникам пространства.', { icon: 'check' }) + workspaceDetail(nextName), {}, { renamed: true }),
    settings('Members', 'Участники и ожидающие приглашения', 'members', 'Участники', memberHome + pending(true), memberVals),
    settings('InviteStart', 'Приглашение · новый участник', 'members', 'Участники', inviteForm(false) + pending(true), memberVals),
    settings('Invite', 'Приглашение · адрес с ошибкой', 'members', 'Участники', inviteForm(true) + pending(true), memberVals),
    settings('InviteSent', 'Приглашение отправлено', 'members', 'Участники', notice('Приглашение отправлено', 'ira@example.test получит письмо со ссылкой для входа.', { icon: 'check' }) + memberHome + pending(), memberVals),
    settings('InviteCancelled', 'Приглашение отменено', 'members', 'Участники', notice('Приглашение отменено', 'Ссылка из письма больше не даёт доступа.', { icon: 'check' }) + memberHome + pending(true), memberVals),
    settings('Revoke', 'Отзыв доступа · подтверждение', 'members', 'Участники', memberHome + pending(true), memberVals, { confirm: k('ConfirmDialog', {
      title: 'Отозвать доступ у Бориса?', description: 'Борис больше не сможет открыть материалы пространства. Его личные заметки останутся в пространстве.',
      confirmLabel: 'Отозвать доступ', cancelLabel: 'Отмена', tone: 'danger', modal: false,
    }) }),
    settings('Revoked', 'Доступ отозван', 'members', 'Участники',
      notice('Доступ Бориса отозван', 'Его личные заметки остались в пространстве.', { icon: 'check' }) + memberHome + pending(true),
      { ...memberVals, members: members.filter((member) => member.name !== 'Борис') }),
    settings('Files', 'Доступ к файлам и видимость папок', 'files', 'Доступ к файлам', access, {
      accessOptions: [option('Участники могут читать', 'read'), option('Участники могут редактировать', 'edit'), option('Только владелец', 'owner')],
      folderOptions: [option('Показывать тем, кто может создавать папки', 'creators'), option('Скрывать для всех без доступа к файлам', 'hide')],
    }),
    settings('ExportStart', 'Экспорт пространства · начать', 'export', 'Экспорт', exportIntro + button('Подготовить архив', { icon: 'download', href: target('Export') })),
    settings('Export', 'Экспорт пространства · подготовка', 'export', 'Экспорт', exportIntro + k('TaskProgress', { title: 'Готовим архив', description: 'Собираем записи и проверяем связи. Можно закрыть настройки и вернуться позже.', progress: '{{progress}}' }), { progress: 60 }),
    settings('ExportError', 'Экспорт пространства · ошибка', 'export', 'Экспорт', exportIntro + notice('Не удалось подготовить архив', 'Нет связи с сервером. Данные пространства сохранены. Повторите, когда связь восстановится.', { tone: 'warning', icon: 'warning' }, button('Повторить', { variant: 'secondary', icon: 'refresh', href: target('Export') }))),
    settings('ExportDone', 'Экспорт пространства · архив готов', 'export', 'Экспорт', exportIntro + notice('Архив готов', workspace + ' · ZIP', { icon: 'check' }, button('Скачать архив', { icon: 'download' }))),
    settings('Module', 'Модуль НРИ · пак и источники', 'module', 'Модуль НРИ', module('online'), { sources, serviceOptions: ['Включён', 'Выключен'] }),
    settings('ModuleOffline', 'Модуль НРИ · справочник недоступен', 'module', 'Модуль НРИ', module('offline'), { sources, serviceOptions: ['Включён', 'Выключен'] }),
    settings('Member', 'Пространство · вид участника', 'workspace', 'Общие настройки',
      readOnly + workspaceDetail(workspace, true), memberValsBase, memberOpts),
    settings('MemberPeople', 'Участники · только просмотр', 'members', 'Участники',
      readOnly + section('Участники пространства', k('MemberList', { label: 'Участники', items: '{{people}}', readOnly: true })),
      { ...memberValsBase, people: visiblePeople }, memberOpts),
    settings('MemberFiles', 'Доступ к файлам · только просмотр', 'files', 'Доступ к файлам',
      readOnly + section('Правила доступа',
        setting('Доступ к файлам по умолчанию', 'Участники могут читать') +
        setting('Папки без доступных файлов', 'Показываются участникам с правом создавать папки.')),
      memberValsBase, memberOpts),
    settings('MemberModule', 'Модуль НРИ · только просмотр', 'module', 'Модуль НРИ',
      readOnly + section('Пак игровой системы', setting('D&D 2024', null, k('Select', { tone: 'success' }, 'Активен'), { lang: 'en' })) +
      section('Источники правил', k('SourceVersionList', { items: '{{sources}}', readOnly: true })) +
      section('Внешние справочники', setting('5etools', 'Включён')), { ...memberValsBase, sources }, memberOpts),
    settings('MemberAccount', 'Аккаунт участника', 'account', 'Аккаунт',
      profile('Борис', 'boris@example.test') + ai('empty', { provider: 'google', editHref: target('MemberAccount'), removeHref: target('MemberAccount') }), memberValsBase,
      { account: 'Борис' }),
    settings('MemberKms', 'KMS · настройки участника', 'kms', 'KMS', preferences + helper(true), memberValsBase, { account: 'Борис' }),
    settings('ModuleEmpty', 'Модуль НРИ · источников нет', 'module', 'Модуль НРИ', module('empty'), { empty: [], serviceOptions: ['Включён', 'Выключен'] }),
  ];
}

const settingsTo = (stem = '') => '#artboard-DS-Settings-Phone' + (stem ? '-' + stem : '');
const homeDrawer = '#artboard-DS-Home-Phone-Drawer';
const signIn = '#artboard-DS-Auth-Phone-SignIn';
const settingsNav = (member = false) => {
  const item = (id, label, icon, stem) => ({ id, label, icon, href: settingsTo(stem) });
  return [
    { items: [item('account', 'Аккаунт', 'user', member ? 'MemberAccount' : 'Account'), item('kms', 'KMS', 'settings', member ? 'MemberKms' : 'Kms')] },
    { label: 'Пространство «' + workspace + '»', items: [
      item('workspace', 'Общие', 'layout', member ? 'MemberWorkspace' : 'Workspace'),
      item('members', 'Участники', 'users', member ? 'MemberPeople' : 'Members'),
      item('files', 'Доступ к файлам', 'files', member ? 'MemberFiles' : 'Files'),
      ...(!member ? [item('export', 'Экспорт', 'download', 'ExportStart')] : []),
      item('module', 'Модуль НРИ', 'puzzle', member ? 'MemberModule' : 'Module'),
    ] },
  ];
};
const phoneBar = (title, backHref, backLabel, subtitle) => k('MobileBar', {
  title, titleHeading: true, backHref, backLabel, subtitle, more: false,
});
const subgroup = (title, body) => '<section aria-label="' + title + '"><h2>' + title + '</h2>' + body + '</section>';
const linkButton = (label, href, icon) => button(label, { href, icon, variant: 'secondary' });
const doneNotice = (title, description) => notice(title, description, { icon: 'check' });
const phoneActions = (...items) => k('SheetActions', { stack: true }, items.join(''));
const confirmation = (title, description, label, href, backHref, content = '') =>
  k('BottomSheet', { title, description, closeHref: backHref, modal: false, role: 'alertdialog' },
    content + phoneActions(button(label, { href, variant: 'secondary', tone: 'danger' }), button('Отменить', { href: backHref })));

const profilePhone = (name, email, aiStem) =>
  subgroup('Профиль', setting(name, email + ' · вход через Google', linkButton('Выйти', settingsTo('SignedOut'), 'logout'))) +
  subgroup('Доступ к AI', setting('Подключение и модели', 'Личное подключение для распознавания, текстов и поиска.',
    linkButton('Открыть настройки AI', settingsTo(aiStem), 'key')));
const compatibleModels = [
  { task: 'speech', value: 'openai/whisper-large-v3', manual: true },
  { task: 'text', value: 'meta-llama/llama-3.3-70b-instruct', options: ['meta-llama/llama-3.3-70b-instruct'] },
  { task: 'search', value: 'openai/text-embedding-3-small', options: ['openai/text-embedding-3-small'] },
];
const phonePresets = {
  openai: openaiModels, compatible: compatibleModels,
  anthropic: anthropicModels.map((model) => model.task === 'speech'
    ? { ...model, note: 'Для распознавания речи на телефоне выберите провайдера с моделью для речи.' } : model),
  google: [
    { task: 'speech', value: 'gemini-2.5-flash', manual: true },
    { task: 'text', value: 'gemini-2.5-flash', options: ['gemini-2.5-flash'] },
    { task: 'search', value: 'gemini-embedding-001', options: ['gemini-embedding-001'] },
  ],
};
const phoneAI = (attrs = {}) => k('AiConnection', { layout: 'phone', state: 'empty', presets: '{{presets}}', ...attrs });
const aiVals = (extra = {}) => ({ presets: phonePresets, ...extra });
const aiBack = settingsTo('Account');
const disconnectDescription = 'Распознавание на сервере, краткое содержание и поиск по смыслу станут недоступны. Сохранённые записи и страницы останутся.';
const aiDone = { state: 'connected', models: '{{models}}', suffix: '9F2A', disconnectDescription, cancelHref: aiBack };
const disconnectSample = '<p class="kms-settingrow__detail">OpenAI</p>';
const recovery = (origin, destination, task, successLabel, returnDescription) => ({
  cancelHref: origin, successHref: destination, recoveryTask: task, successLabel, returnDescription,
});
const memberAIDone = { ...aiDone, cancelHref: settingsTo('MemberAccount') };
const audioRecovery = recovery('#artboard-DS-Audio-Phone-NoAI', '#artboard-DS-Audio-Phone-Start', 'speech',
  'Вернуться к аудиофайлу', 'Файл «Сессия 14.m4a» остался выбран.');
const fileRecovery = recovery('#artboard-DS-Audio-Phone-FileNoAI', '#artboard-DS-Audio-Phone-FileStart', 'speech',
  'Вернуться к аудиофайлу', 'Файл «Голоса NPC.m4a» остался выбран.');
const recapRecovery = recovery('#artboard-DS-Transcript-Phone-NoAI', '#artboard-DS-Transcript-Phone-AIRestored', 'text',
  'Вернуться к транскрипту', 'Вы вернётесь к той же аудиозаписи с сохранёнными исправлениями.');
const searchRecovery = recovery('#artboard-DS-Search-Phone-NoAI', '#artboard-DS-Search-Phone', 'search',
  'Вернуться к поиску', 'Запрос «короткий отдых» сохранён.');
const aiRecovery = (props) => phoneAI(props);

const phonePreferences = subgroup('Интерфейс',
  setting('Язык интерфейса', null, field({ label: 'Язык интерфейса', kind: 'select', hideLabel: true, options: '{{language}}', value: 'Русский' }))
  + setting('Тема', null, field({ label: 'Тема', kind: 'select', hideLabel: true, options: '{{themes}}', value: 'Системная' })));
const helperRow = (member) => subgroup('Распознавание',
  setting('Локальный помощник', 'Доступно на компьютере с помощником.',
    linkButton('Подробнее о помощнике', settingsTo(member ? 'MemberHelper' : 'Helper'), 'monitor')));
const helperDetails = notice('Доступно на компьютере с помощником',
  'На телефоне аудиозаписи распознаются на сервере KMS. Подключайте помощник в KMS на компьютере, где он запущен.',
  { icon: 'monitor' });
const workspacePhone = (name = workspace, member = false) => (member ? readOnly : '')
  + subgroup('Сведения', setting('Название', name, member ? null : linkButton('Изменить', settingsTo('Rename'), 'edit'), { preview: '{{workspaceName}}' })
    + setting('Описание', description, null, { preview: '{{workspaceDescription}}' }))
  + subgroup('Модули', setting('Модуль НРИ', 'Пак D&D 2024, источники правил и внешние справочники',
    member ? k('Select', { tone: 'success' }, 'Включён') : linkButton('Открыть настройки модуля', settingsTo('Module'))));
const renamePhone = () => form('workspace', 'Сохранить', 'check', 'Renamed', 'Workspace', [
  { id: 'title', label: 'Название пространства', value: workspace, required: true },
  { id: 'description', label: 'Описание пространства', value: description, kind: 'textarea' },
]);
const ownerPeople = members.map((item) => item.you ? item : {
  ...item, actionHref: settingsTo(item.name === 'Борис' ? 'Revoke' : 'RevokeOleg'),
});
const inviteRows = invitation.map((item) => ({ ...item, actionHref: settingsTo('InviteCancelledAsk') }));
const roster = (readOnly = false) => k('MemberList', { label: 'Участники пространства', items: '{{people}}', readOnly });
const invitePreview = { key: 'weyrmouth/invite', cancelHref: settingsTo('InviteCancelledAsk') };
const invited = (cancelled) => subgroup('Приглашения', k('MemberList', { label: 'Ожидающие приглашения', items: '{{pending}}',
  invitePreview: cancelled ? undefined : '{{invitePreview}}', emptyTitle: 'Нет ожидающих приглашений',
  emptyDescription: 'Они появятся здесь после отправки.' }));
const peoplePage = (notice = '', cancelled = false) => notice + button('Пригласить участника', { icon: 'mail', href: settingsTo('InviteStart') }) + roster() + invited(cancelled);
const peopleVals = (people = ownerPeople, pending = []) => ({ people, pending, invitePreview });
const form = (key, submitLabel, icon, submit, cancel, fields) => ({
  key: 'weyrmouth/' + key, submitLabel, icon, submitHref: settingsTo(submit), cancelHref: settingsTo(cancel), fields,
});
const inviteFormPhone = (invalid = false) => ({ ...form('invite', 'Отправить приглашение', 'mail', 'InviteSent', 'Members', [
  { id: 'email', kind: 'email', label: 'Электронная почта', autoComplete: 'email', placeholder: 'name@example.test',
    value: invalid ? 'ira@' : '', error: invalid ? 'Введите полный адрес, например ira@example.test.' : undefined },
]), prefill: false });
const revokedCopy = {
  'Борис': 'Борис больше не сможет открыть материалы пространства. Его личные заметки останутся в пространстве.',
  'Олег': 'Олег больше не сможет открыть материалы пространства. Его личные заметки останутся в пространстве.',
};
const revoke = (name, stem) => confirmation('Отозвать доступ у ' + (name === 'Борис' ? 'Бориса' : 'Олега') + '?', revokedCopy[name],
  'Отозвать доступ', settingsTo(stem), settingsTo('Members'));
const ruleVals = {
  accessOptions: [option('Участники могут читать', 'read'), option('Участники могут редактировать', 'edit'), option('Только владелец', 'owner')],
  folderOptions: [option('Тем, кто может создавать папки', 'creators'), option('Только при доступе к файлам', 'hide')],
};
const fileRules = form('files', 'Сохранить правила', 'check', 'FilesSaved', '', [
  { id: 'access', label: 'Доступ к файлам по умолчанию', kind: 'select', options: ruleVals.accessOptions, value: 'read',
    hint: 'Доступ отдельного файла переопределяет доступ папки. Доступ папки переопределяет настройку пространства.' },
  { id: 'folder', label: 'Кому показывать папки', kind: 'select', options: ruleVals.folderOptions, value: 'creators',
    hint: 'Эта настройка применяется к папкам, в которых у участника нет доступных файлов.' },
]);
const memberFileRules = readOnly + setting('Доступ к файлам по умолчанию', 'Участники могут читать', null, { preview: '{{fileAccess}}' })
  + setting('Папки без доступных файлов', 'Показываются участникам с правом создавать папки.', null, { preview: '{{folderAccess}}' });
const workspacePreview = {
  workspaceName: { key: 'weyrmouth/workspace', field: 'title' },
  workspaceDescription: { key: 'weyrmouth/workspace', field: 'description' },
};
const filePreview = {
  fileAccess: { key: 'weyrmouth/files', field: 'access', labels: Object.fromEntries(ruleVals.accessOptions.map((item) => [item.value, item.label])) },
  folderAccess: { key: 'weyrmouth/files', field: 'folder', labels: Object.fromEntries(ruleVals.folderOptions.map((item) => [item.value, item.label])) },
};
const exportText = 'В ZIP-архив входят страницы, записи и связи между ними. Записи сохраняют свои идентификаторы.';
const exportPhone = (status = '') => '<p ' + NOTE + '>' + exportText + '</p>' + status;
const moduleForm = { key: 'weyrmouth/versions', submitHref: settingsTo('ModuleSaved'), cancelHref: settingsTo('Module') };
const moduleVals = { sources, empty: [], serviceOptions: ['Включён', 'Выключен'], moduleForm };
const sourceItems = sources.map((source, index) => ({
  label: source.title, icon: 'page', hint: source.description, href: settingsTo(index === 0 ? 'ModuleAddedBook' : 'ModuleAddedBasic'),
}));
const phoneModule = (state = 'online') => subgroup('Пак игровой системы',
  setting('D&D 2024', null, k('Select', { tone: 'success' }, 'Активен'), { lang: 'en' }))
  + subgroup('Источники правил', k('SourceVersionList', { items: state === 'empty' ? '{{empty}}' : '{{sources}}',
    readOnly: state === 'reader', moduleForm: state === 'reader' ? undefined : '{{moduleForm}}',
    emptyDescription: 'Добавьте источник, чтобы выбрать его версию.' })
    + (state === 'empty' ? linkButton('Добавить источник', settingsTo('ModuleSource'), 'plus') : ''))
  + subgroup('Внешние справочники', setting('5etools', 'Поиск по заголовкам статей.',
    state === 'reader' ? k('Select', { tone: 'success' }, 'Включён') : field({ kind: 'select', label: '5etools', hideLabel: true, options: '{{serviceOptions}}', value: 'Включён' }))
    + (state === 'offline' ? notice('5etools недоступен', 'Поиск по материалам пространства доступен.', { tone: 'warning', icon: 'warning' },
      linkButton('Проверить ещё раз', settingsTo('Module'), 'refresh')) : ''));

function phoneBoards() {
  const pb = (stem, label, height, parts, vals) => phoneBoard(settingsTo(stem).slice(10), label, height, parts, vals);
  const index = (member = false) => ({
    bar: phoneBar('Настройки', member ? '#artboard-DS-Board-Phone-PlayerNav' : homeDrawer, 'К навигации'),
    body: k('SettingsWindow', { layout: 'phone', sections: '{{navigation}}' }),
  });
  const leaf = (title, content, { member = false, back, backLabel, subtitle, overlay, form, clearPreview } = {}) => ({
    bar: phoneBar(title, back || settingsTo(member ? 'MemberList' : ''), backLabel || 'К настройкам', subtitle),
    body: (form ? content || '' : '') + k('SettingsWindow', { layout: 'phone', sectionLabel: title, form: form ? '{{form}}' : undefined, clearPreview }, form ? undefined : content), overlay, inertBackdrop: !!overlay,
  });
  const accountLeaf = (content, member = false) => leaf('Доступ к AI', content, {
    member, back: settingsTo(member ? 'MemberAccount' : 'Account'), backLabel: 'К аккаунту', subtitle: 'Аккаунт',
  });
  const recoverLeaf = (props, state = {}) => ({ body: aiRecovery({ ...props, ...state }), flushBody: true });
  const prefsVals = { language: common.language, themes: common.themes };
  return [
    pb('', 'Настройки · разделы', 844, index(), { navigation: settingsNav() }),
    pb('MemberList', 'Настройки участника · разделы', 844, index(true), { navigation: settingsNav(true) }),
    pb('Account', 'Аккаунт · профиль и AI', 844, leaf('Аккаунт', profilePhone('Вика', 'vika@example.test', 'AI')), {}),
    pb('MemberAccount', 'Аккаунт · профиль участника', 844, leaf('Аккаунт', profilePhone('Борис', 'boris@example.test', 'MemberAI'), { member: true }), {}),
    pb('SignedOut', 'Выход из аккаунта', 844, { body: k('AuthCard', { title: 'Вход в KMS', description: 'Вы вышли из аккаунта.' },
      button('Ко входу', { href: signIn, icon: 'arrowRight' })) }, {}),
    pb('AI', 'Аккаунт · подключение AI', 844, accountLeaf(phoneAI({ cancelHref: aiBack, disconnectDescription })), aiVals()),
    pb('KeyCompatible', 'Аккаунт · совместимый провайдер', 844,
      accountLeaf(phoneAI({ provider: 'compatible', address: compatibleAddress, cancelHref: aiBack })), aiVals()),
    pb('KeyChecking', 'Аккаунт · проверка подключения', 844,
      accountLeaf(phoneAI({ state: 'checking', cancelHref: aiBack })), aiVals()),
    pb('KeyInvalid', 'Аккаунт · ключ отклонён', 844,
      accountLeaf(phoneAI({ state: 'invalid', error: 'Провайдер отклонил ключ. Проверьте, что он скопирован полностью и не отозван.', cancelHref: aiBack })), aiVals()),
    pb('KeyUnreachable', 'Аккаунт · адрес не отвечает', 844,
      accountLeaf(phoneAI({ state: 'unreachable', provider: 'compatible', address: 'https://provider.example.invalid/v1',
        error: 'Адрес не отвечает. Проверьте адрес API и повторите.', cancelHref: aiBack })), aiVals()),
    pb('KeyConnected', 'Аккаунт · AI подключён', 844, accountLeaf(phoneAI(aiDone)), aiVals({ models: phonePresets.openai })),
    pb('ModelManual', 'Аккаунт · ручной ввод модели', 844,
      accountLeaf(phoneAI({ ...aiDone, provider: 'compatible', address: compatibleAddress })), aiVals({ models: phonePresets.compatible })),
    pb('ModelUnsupported', 'Аккаунт · задача недоступна', 844,
      accountLeaf(phoneAI({ ...aiDone, provider: 'anthropic' })), aiVals({ models: phonePresets.anthropic })),
    pb('AIDisconnect', 'Аккаунт · подтвердить отключение AI', 844,
      leaf('Доступ к AI', phoneAI(aiDone), { back: aiBack, backLabel: 'К аккаунту', subtitle: 'Аккаунт',
        overlay: confirmation('Отключить AI?', disconnectDescription,
          'Отключить AI', settingsTo('AI'), settingsTo('KeyConnected'), disconnectSample) }), aiVals({ models: phonePresets.openai })),
    pb('MemberAI', 'Аккаунт участника · подключение AI', 844,
      accountLeaf(phoneAI({ cancelHref: memberAIDone.cancelHref, disconnectDescription }), true), aiVals()),
    pb('MemberAIConnected', 'Аккаунт участника · AI подключён', 844,
      accountLeaf(phoneAI(memberAIDone), true), aiVals({ models: phonePresets.openai })),
    pb('MemberAIDisconnect', 'Аккаунт участника · подтвердить отключение AI', 844,
      leaf('Доступ к AI', phoneAI(memberAIDone), { member: true, back: settingsTo('MemberAccount'), backLabel: 'К аккаунту', subtitle: 'Аккаунт',
        overlay: confirmation('Отключить AI?', disconnectDescription, 'Отключить AI',
          settingsTo('MemberAI'), settingsTo('MemberAIConnected'), disconnectSample) }), aiVals({ models: phonePresets.openai })),
    pb('AudioAI', 'AI · переход из аудиозаписи сессии', 844, recoverLeaf(audioRecovery), aiVals()),
    pb('AudioAIConnected', 'AI · возвращение к аудиозаписи сессии', 865,
      recoverLeaf(audioRecovery, { state: 'connected', models: '{{models}}', suffix: '9F2A' }), aiVals({ models: phonePresets.openai })),
    pb('FileAI', 'AI · переход из выбранного файла', 844, recoverLeaf(fileRecovery), aiVals()),
    pb('RecapAI', 'AI · переход из транскрипта', 844, recoverLeaf(recapRecovery), aiVals()),
    pb('RecapAIConnected', 'AI · возвращение к транскрипту', 886,
      recoverLeaf(recapRecovery, { state: 'connected', models: '{{models}}', suffix: '9F2A' }), aiVals({ models: phonePresets.openai })),
    pb('SearchAI', 'AI · переход из поиска', 844, recoverLeaf(searchRecovery), aiVals()),
    pb('Kms', 'KMS · настройки интерфейса', 844, leaf('KMS', phonePreferences + helperRow(false)), prefsVals),
    pb('MemberKms', 'KMS · настройки участника', 844, leaf('KMS', phonePreferences + helperRow(true), { member: true }), prefsVals),
    pb('Helper', 'KMS · локальный помощник', 844, leaf('Локальный помощник', helperDetails, { back: settingsTo('Kms'), backLabel: 'К настройкам KMS' }), {}),
    pb('MemberHelper', 'KMS · локальный помощник участника', 844,
      leaf('Локальный помощник', helperDetails, { back: settingsTo('MemberKms'), backLabel: 'К настройкам KMS' }), {}),
    pb('Workspace', 'Пространство · общие настройки', 844, leaf('Общие настройки', workspacePhone()), workspacePreview),
    pb('Rename', 'Пространство · название и описание', 844,
      leaf('Название и описание', '', { back: settingsTo('Workspace'), backLabel: 'К общим настройкам', form: true }), { form: renamePhone() }),
    pb('Renamed', 'Пространство · имя сохранено', 844, leaf('Общие настройки',
      doneNotice('Изменения сохранены', 'Новое название видно участникам пространства.') + workspacePhone(nextName)), workspacePreview),
    pb('MemberWorkspace', 'Пространство · вид участника', 844, leaf('Общие настройки', workspacePhone(workspace, true), { member: true }), workspacePreview),
    pb('Members', 'Участники и приглашения', 844, leaf('Участники', peoplePage()), peopleVals()),
    pb('InviteStart', 'Участники · новое приглашение', 844,
      leaf('Пригласить участника', '', { back: settingsTo('Members'), backLabel: 'К участникам', form: true }), { form: inviteFormPhone() }),
    pb('InviteError', 'Участники · адрес с ошибкой', 844,
      leaf('Пригласить участника', '', { back: settingsTo('Members'), backLabel: 'К участникам', form: true }), { form: inviteFormPhone(true) }),
    pb('InviteSent', 'Участники · приглашение отправлено', 861,
      leaf('Участники', peoplePage(doneNotice('Приглашение отправлено', 'Письмо со ссылкой получает участник по указанному адресу.'))), peopleVals(ownerPeople, inviteRows)),
    pb('InviteCancelledAsk', 'Участники · отменить приглашение', 844,
      leaf('Участники', peoplePage(), { overlay: confirmation('Отменить приглашение?', 'Ссылка из письма перестанет действовать.',
        'Отменить приглашение', settingsTo('InviteCancelled'), settingsTo('InviteSent'),
        k('MemberList', { label: 'Адрес приглашения', items: '{{pending}}', invitePreview: '{{invitePreview}}', readOnly: true }))
      }), peopleVals(ownerPeople, inviteRows)),
    pb('InviteCancelled', 'Участники · приглашение отменено', 844,
      leaf('Участники', peoplePage(doneNotice('Приглашение отменено', 'Ссылка из письма больше не действует.'), true), { clearPreview: invitePreview.key }), peopleVals()),
    pb('Revoke', 'Участники · подтвердить отзыв доступа Бориса', 844,
      leaf('Участники', peoplePage(), { overlay: revoke('Борис', 'Revoked') }), peopleVals()),
    pb('Revoked', 'Участники · доступ Бориса отозван', 844,
      leaf('Участники', peoplePage(doneNotice('Доступ Бориса отозван', 'Его личные заметки остались в пространстве.'))),
      peopleVals(ownerPeople.filter((item) => item.name !== 'Борис'))),
    pb('RevokeOleg', 'Участники · подтвердить отзыв доступа Олега', 844,
      leaf('Участники', peoplePage(), { overlay: revoke('Олег', 'RevokedOleg') }), peopleVals()),
    pb('RevokedOleg', 'Участники · доступ Олега отозван', 844,
      leaf('Участники', peoplePage(doneNotice('Доступ Олега отозван', 'Его личные заметки остались в пространстве.'))),
      peopleVals(ownerPeople.filter((item) => item.name !== 'Олег'))),
    pb('MemberPeople', 'Участники · только просмотр', 844, leaf('Участники', readOnly + roster(true), { member: true }),
      { people: visiblePeople }),
    pb('Files', 'Пространство · доступ к файлам', 844, leaf('Доступ к файлам', '', { form: true }), { form: fileRules }),
    pb('FilesSaved', 'Пространство · правила доступа сохранены', 844,
      leaf('Доступ к файлам', doneNotice('Правила доступа сохранены'), { form: true }), { form: fileRules }),
    pb('MemberFiles', 'Доступ к файлам · только просмотр', 844, leaf('Доступ к файлам', memberFileRules, { member: true }), filePreview),
    pb('ExportStart', 'Экспорт · начать', 844,
      leaf('Экспорт', exportPhone(button('Подготовить архив', { icon: 'download', href: settingsTo('Export') }))), {}),
    pb('Export', 'Экспорт · подготовка', 844,
      leaf('Экспорт', exportPhone(k('TaskProgress', { title: 'Готовим архив', description: 'Можно закрыть настройки и вернуться позже.', progress: '{{progress}}' }))), { progress: 60 }),
    pb('ExportError', 'Экспорт · ошибка', 844, leaf('Экспорт', exportPhone(notice('Не удалось подготовить архив',
      'Нет связи с сервером. Данные пространства сохранены.', { icon: 'warning', tone: 'warning' },
      linkButton('Повторить', settingsTo('Export'), 'refresh')))), {}),
    pb('ExportDone', 'Экспорт · архив готов', 844, leaf('Экспорт', exportPhone(notice('Архив готов',
      workspace + ' · ZIP', { icon: 'check' }, button('Скачать архив', { icon: 'download' })))), {}),
    pb('Module', 'Модуль НРИ · пак и источники', 844, leaf('Модуль НРИ', phoneModule()), moduleVals),
    pb('ModuleSaved', 'Модуль НРИ · версии сохранены', 844,
      leaf('Модуль НРИ', doneNotice('Версии источников сохранены') + phoneModule()), moduleVals),
    pb('ModuleSource', 'Модуль НРИ · выбор источника', 844,
      leaf('Добавить источник', k('SheetMenu', { label: 'Источники правил', items: '{{items}}' }),
        { back: settingsTo('ModuleEmpty'), backLabel: 'К источникам' }), { items: sourceItems }),
    pb('ModuleAddedBook', 'Модуль НРИ · добавлена книга правил', 844,
      leaf('Модуль НРИ', doneNotice('Источник добавлен') + phoneModule()),
      { ...moduleVals, sources: [sources[0]], moduleForm: { ...moduleForm, submitHref: settingsTo('ModuleBookSaved'), cancelHref: settingsTo('ModuleAddedBook') } }),
    pb('ModuleAddedBasic', 'Модуль НРИ · добавлены базовые правила', 844,
      leaf('Модуль НРИ', doneNotice('Источник добавлен') + phoneModule()),
      { ...moduleVals, sources: [sources[1]], moduleForm: { ...moduleForm, submitHref: settingsTo('ModuleBasicSaved'), cancelHref: settingsTo('ModuleAddedBasic') } }),
    pb('ModuleBookSaved', 'Модуль НРИ · версия книги сохранена', 844,
      leaf('Модуль НРИ', doneNotice('Версия источника сохранена') + phoneModule()),
      { ...moduleVals, sources: [sources[0]], moduleForm: { ...moduleForm, submitHref: settingsTo('ModuleBookSaved'), cancelHref: settingsTo('ModuleAddedBook') } }),
    pb('ModuleBasicSaved', 'Модуль НРИ · версия базовых правил сохранена', 844,
      leaf('Модуль НРИ', doneNotice('Версия источника сохранена') + phoneModule()),
      { ...moduleVals, sources: [sources[1]], moduleForm: { ...moduleForm, submitHref: settingsTo('ModuleBasicSaved'), cancelHref: settingsTo('ModuleAddedBasic') } }),
    pb('ModuleEmpty', 'Модуль НРИ · источников нет', 844, leaf('Модуль НРИ', phoneModule('empty')), moduleVals),
    pb('ModuleOffline', 'Модуль НРИ · справочник недоступен', 873, leaf('Модуль НРИ', phoneModule('offline')), moduleVals),
    pb('MemberModule', 'Модуль НРИ · только просмотр', 844,
      leaf('Модуль НРИ', readOnly + phoneModule('reader'), { member: true }), moduleVals),
  ];
}

export function boards() {
  return [...desktopBoards(), ...phoneBoards()];
}
