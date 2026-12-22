// Screen 10 · Server audio recognition on a phone (ADR 0053). The desktop boards are hand-made.
import { phoneBoard, mount as k } from '../../../tools/design/lib/artboard.js';

export const page = 'screen-10';

const title = 'Сессия 14 · аудиозапись';
const audioFile = 'Сессия 14.m4a';
const standalone = 'Голоса NPC · заготовки';
const to = (state = '') => '#artboard-DS-Audio-Phone' + (state ? '-' + state : '');
const list = '#artboard-DS-Files-Phone-Recordings';
const session = '#artboard-DS-Session-Phone-Plan';
const transcript = '#artboard-DS-Transcript-Phone-Server';
const nested = (backHref = list, backLabel = 'К аудиозаписям') =>
  k('MobileBar', { title: 'Аудиозапись', backHref, backLabel, more: false });
const button = (label, props) => k('Button', props, label);
const actions = (...items) => k('SheetActions', {}, items.join(''));
const stacked = (...items) => k('SheetActions', { stack: true }, items.join(''));
const sheet = (name, backHref, body, props = {}) =>
  k('BottomSheet', { title: name, closeHref: backHref, modal: false, ...props }, body);

const available = [
  { value: 'server', title: 'На сервере KMS', icon: 'server', description: 'Аудио загрузится в «Файлы». Распознавание использует ваш доступ к AI.' },
  { value: 'local', title: 'На этом компьютере', icon: 'monitor', disabled: true, reason: 'Доступно на компьютере с помощником.' },
];
const noAI = [
  { ...available[0], disabled: true, reason: 'Подключите AI в Настройках › Аккаунт › Доступ к AI и вернитесь к аудиозаписи.' },
  available[1],
];
const selected = { file: audioFile + ' · 184 МБ', routes: available };
const invalid = {
  file: 'Сессия 14.wma', routes: available,
  error: 'Формат WMA не поддерживается. Выберите M4A, MP3, WAV или OGG. Файл не загружен.',
};
const tooLarge = {
  file: 'Сессия 15.m4a · 2,6 ГБ', routes: available,
  error: 'Лимит 2 ГБ на аудиозапись. Сожмите файл или разделите его на части. Файл не загружен.',
};
const entry = (returnTo) => k('PageHeader', { title: returnTo === session ? 'Сессия 14' : 'Аудиозаписи', menu: false, access: false }) +
  (returnTo === session
    ? k('Notice', { icon: 'audio', title: 'Аудиозапись ещё не создана' })
    : k('Notice', { icon: 'audio', title: 'Загрузить аудиозапись', description: 'Выберите аудиофайл размером до 2 ГБ.' }));
const creation = (returnTo, { unavailable, hint, next, aiRecovery } = {}) => sheet('Создать аудиозапись', returnTo,
  k('Field', { kind: 'file', label: 'Аудиофайл', value: '{{file}}', error: '{{error}}', accept: 'audio/*',
    buttonLabel: 'Выбрать аудиофайл', hint: 'M4A, MP3, WAV или OGG, до 2 ГБ.' }) +
  k('ModeChoice', { legend: 'Где распознать', options: '{{routes}}', value: '{{route}}' }) +
  (aiRecovery ? button('Подключить AI', { icon: 'key', variant: 'secondary', href: aiRecovery }) : '') +
  actions(button('Создать и распознать', { href: next, unavailable, hint }),
    button('Отменить', { variant: 'secondary', href: returnTo })),
{ full: true, description: '«' + (returnTo === session ? title : standalone) + '». Транскрипт видите вы и владелец пространства.' });

const related = [{ title: 'Сессия 14', icon: 'database', context: 'План сессии', href: '#artboard-DS-Session-Phone-RecordingLinked' }];
const info = { progress: 62, fileMeta: ['M4A', '184 МБ', 'Транскрипт видите вы и владелец пространства'], related };
const header = (status) => k('PageHeader', { title: '{{title}}', meta: '{{fileMeta}}', menu: false, access: false }) +
  button('Краткое содержание', { icon: 'list', unavailable: status !== 'done', hint: 'Доступно после распознавания.',
    href: status === 'done' ? '{{recapHref}}' : undefined });
const stopped = k('Notice', { icon: 'audio', title: 'Распознавание отменено', description: 'Частичный транскрипт удалён. Аудиозапись осталась в «Файлах».',
}, button('Распознать', { href: to('Status') }));
const job = (stage, name, description, controls, attrs = {}) => header(stage) +
  k('JobProgress', { stage, route: 'server', title: name, description, ...attrs }, controls) +
  k('Backlinks', { title: 'Связанные страницы', items: '{{related}}' });
const stopButton = button('Отменить распознавание', { href: to('Cancel'), variant: 'secondary' });
const busy = job('recognizing', 'Распознаётся речь · 62%',
  'Вы можете закрыть вкладку. Когда транскрипт будет готов, он появится на этой странице.', stopButton, { progress: '{{progress}}' });
const stopDialog = sheet('Отменить распознавание?', to('Status'),
  k('Notice', { tone: 'warning', title: 'Частичный транскрипт будет удалён', description: 'Загруженный аудиофайл останется в «Файлах».' }) +
  stacked(button('Отменить распознавание', { href: to('Cancelled'), variant: 'secondary', tone: 'danger' }),
    button('Продолжить распознавание', { href: to('Status') })), { role: 'alertdialog' });

export function boards() {
  const pb = (stem, label, height, parts, vals) => phoneBoard(to(stem).slice(10), label, height, { bar: nested(), ...parts }, { title: title.replace(' ·', '\u00a0·'), recapHref: '#artboard-DS-Transcript-Phone-Settings', file: null, error: null, route: null, ...vals });
  const standaloneInfo = {
    ...info, title: standalone, fileMeta: ['M4A', '22 МБ', 'Транскрипт видите вы и владелец пространства'], related: [],
    recapHref: '#artboard-DS-Transcript-Phone-StandaloneSettings',
  };
  const start = (returnTo, settings) => ({
    bar: nested(returnTo, returnTo === session ? 'К сессии' : 'К аудиозаписям'), body: entry(returnTo), overlay: creation(returnTo, settings),
  });
  return [
    pb('', 'Аудиозапись · выбор файла из сессии', 844, start(session, { unavailable: true, hint: 'Сначала выберите аудиофайл.' }),
      { routes: available, route: 'server' }),
    pb('Start', 'Аудиозапись · сервер выбран', 844, start(session, { next: to('Uploading') }), { ...selected, route: 'server' }),
    pb('FileStart', 'Аудиозапись · создание из библиотеки', 844, start(list, { next: to('StandaloneUploading') }), { routes: available, route: 'server', file: 'Голоса NPC.m4a · 22 МБ' }),
    pb('FormatError', 'Аудиозапись · неподдерживаемый формат', 844, start(session, { unavailable: true, hint: 'Выберите файл поддерживаемого формата.' }),
      { ...invalid, route: 'server' }),
    pb('TooLarge', 'Аудиозапись · превышен размер', 844, start(session, { unavailable: true, hint: 'Выберите файл не больше 2 ГБ.' }),
      { ...tooLarge, route: 'server' }),
    pb('NoAI', 'Аудиозапись · нет доступа к AI', 844, start(session, { unavailable: true, hint: 'Подключите AI, чтобы распознать аудио на телефоне.', aiRecovery: '#artboard-DS-Settings-Phone-AudioAI' }),
      { ...selected, routes: noAI }),
    pb('FileNoAI', 'Аудиозапись из библиотеки · нет доступа к AI', 844, start(list, {
      unavailable: true, hint: 'Подключите AI, чтобы распознать аудио на телефоне.', aiRecovery: '#artboard-DS-Settings-Phone-FileAI',
    }), { file: 'Голоса NPC.m4a · 22 МБ', routes: noAI }),
    pb('Uploading', 'Аудиозапись · загрузка', 844, { body: job('uploading', 'Загружается аудиофайл · 62%',
      'Распознавание начнётся, когда аудио загрузится.', button('К состоянию распознавания', { href: to('Status'), variant: 'secondary' }),
      { progress: '{{progress}}' }) }, info),
    pb('Status', 'Аудиозапись · распознавание', 844, { body: busy }, info),
    pb('Cancel', 'Аудиозапись · подтверждение отмены', 844, { body: busy, overlay: stopDialog }, info),
    pb('Cancelled', 'Аудиозапись · распознавание отменено', 844, { body: header() + stopped +
      k('Backlinks', { title: 'Связанные страницы', items: '{{related}}' }) }, info),
    pb('Retry', 'Аудиозапись · сбой сервера', 844, { body: job('error', 'Сервис распознавания не ответил',
      'Аудиозапись сохранена. Повторная попытка использует тот же загруженный файл и ваш доступ к AI.',
      button('Повторить', { href: to('Status'), icon: 'refresh' })) }, info),
    pb('StandaloneUploading', 'Аудиозапись из файлов · загрузка', 844, { body: job('uploading', 'Загружается аудиофайл · 62%',
      'Распознавание начнётся после загрузки.', button('К состоянию распознавания', { href: to('StandaloneStatus'), variant: 'secondary' }),
      { progress: '{{progress}}' }) }, standaloneInfo),
    pb('StandaloneStatus', 'Аудиозапись из файлов · распознавание', 844, { body: job('recognizing', 'Распознаётся речь · 62%',
      'После распознавания транскрипт появится здесь.', button('Отменить распознавание', { variant: 'secondary', href: to('StandaloneCancel') }),
      { progress: '{{progress}}' }) }, standaloneInfo),
    pb('StandaloneCancel', 'Аудиозапись из файлов · подтверждение отмены', 844, { body: job('recognizing', 'Распознаётся речь · 62%', 'Распознавание продолжается.'),
      overlay: sheet('Отменить распознавание?', to('StandaloneStatus'),
        k('Notice', { tone: 'warning', title: 'Частичный транскрипт будет удалён', description: 'Аудиофайл останется в «Файлах».' }) +
        stacked(button('Отменить распознавание', { href: to('StandaloneCancelled'), variant: 'secondary', tone: 'danger' }),
          button('Продолжить распознавание', { href: to('StandaloneStatus') })), { role: 'alertdialog' }) }, standaloneInfo),
    pb('StandaloneCancelled', 'Аудиозапись из файлов · отменено', 844, { body: header() +
      k('Notice', { icon: 'audio', title: 'Распознавание отменено', description: 'Аудиозапись осталась в «Файлах».' },
        button('Распознать', { href: to('StandaloneStatus') })) }, standaloneInfo),
    pb('StandaloneDone', 'Аудиозапись из файлов · транскрипт готов', 844, { body: job('done', 'Транскрипт готов',
      'В транскрипте есть реплики, имена и время.', button('Открыть транскрипт', { href: '#artboard-DS-Transcript-Phone-Standalone' })) }, standaloneInfo),
    pb('Done', 'Аудиозапись · транскрипт готов', 844, { body: job('done', 'Транскрипт готов',
      'В транскрипте есть реплики, имена и время.', button('Открыть транскрипт', { href: transcript })) }, info),
  ];
}
