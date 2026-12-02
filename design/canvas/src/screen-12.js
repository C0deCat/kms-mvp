// Screen 12 · Settings. Rebuild with npm run design:build -- --page screen-12.
import { board, mount as k, NOTE, ROW } from '../../../tools/design/lib/artboard.js';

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

export function boards() {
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
