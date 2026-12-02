// Screen 11 · Audio Recording, Transcript, and Recap. Rebuild with `npm run design:build -- --page screen-11`.
import { board, H2 } from '../../../tools/design/lib/artboard.js';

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
const HINT = 'Черновик рекапа по исправленному транскрипту. Сохраните его как страницу, когда проверите. Нужен доступ к AI.';
// «Краткое содержание» is the header's main action, its conditions in a hint (ADR 0039).
const recHead = (extra = '') => `    <x-import component-from-global-scope="Kms.PageHeader" breadcrumbs="{{crumbs}}" title="${T}" access-label="Только вы" access-icon="lock" meta="{{meta}}">
      <x-import component-from-global-scope="Kms.Button" size="sm" icon="list" hint="{{hint}}"${extra}>Краткое содержание</x-import>
    </x-import>
`;
const player = `    <x-import component-from-global-scope="Kms.AudioPlayer" title="Сессия 14.m4a" position="00:18:55" duration="3:12:00" value="{{p10}}"></x-import>
`;
const transcript = (attrs) => `    <section aria-labelledby="tr" style="display: flex; flex-direction: column; gap: 12px">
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
  crumbs: [{ text: 'Сессии', href: '#' }, { text: 'Сессия 14', href: '#' }, { text: 'Рекап · Северная переправа' }],
  meta: ['Страница', 'создана из черновика AI', { text: 'Источник: ' + T, href: '#' }],
  body: 'У Северной переправы отряд передал смотрителю письмо из Вейрмута. Смотритель согласился провести отряд через мост на рассвете, и отряд разбил лагерь у моста.',
  links: [
    { title: 'Смотритель', icon: 'card', context: 'NPC: отметьте, что отряд ему знаком' },
    { title: 'Северная переправа', icon: 'card', context: 'Локация: мост открыт на рассвете' },
    { title: 'Письмо из Вейрмута', icon: 'page', context: 'Сюжетная зацепка: письмо доставлено' }],
};

export function boards() {
  return [
    board('DS-Transcript-Server', T, 1000, recHead(' hint-open="{{yes}}"') + player + transcript('seek="{{yes}}"') + related, R, audio),

    board('DS-Transcript-Local', T + ' · только транскрипт', 1000, recHead() + `    <x-import component-from-global-scope="Kms.AudioPlayer" local="{{yes}}" device="ПК Вики"></x-import>
` + transcript('') + related,
      { ...R, meta: ['Только транскрипт', '3 ч 12 мин', 'аудио осталось на ПК Вики', 'транскрипт видите вы и владелец пространства'] }, audio),

    board('DS-Transcript-Edit', T + ' · исправление', 1060, recHead() + player + transcript('seek="{{yes}}" editing="{{editing}}"') + related,
      { ...R, editing: { index: 1, value: 'Я передаю ему письмо из Вейрмута и печать гильдии.', error: 'Не удалось сохранить: нет связи. Текст остался в поле.' } }, audio),

    board('DS-Transcript-Generating', T + ' · черновик готовится', 1000, recHead(' unavailable="{{yes}}"') + `    <x-import component-from-global-scope="Kms.TaskProgress" title="Готовим черновик рекапа" description="По исправленному транскрипту. Обычно это занимает до минуты. Транскрипт можно читать и править дальше: черновик возьмёт сохранённые исправления.">
      <x-import component-from-global-scope="Kms.Button" variant="secondary" size="sm">Отменить</x-import>
    </x-import>
` + player + transcript('seek="{{yes}}"') + related,
      { ...R, hint: 'Черновик уже готовится. Дождитесь его или отмените подготовку.' }, audio),

    board('DS-Transcript-NoAI', T + ' · нет доступа к AI', 1000, recHead(' unavailable="{{yes}}" hint-open="{{yes}}"') + `    <x-import component-from-global-scope="Kms.Notice" icon="key" title="Краткое содержание недоступно: нет доступа к AI" description="Транскрипт сохранён. Подключите AI в Настройках › Аккаунт › Доступ к AI и вернитесь: запись и исправления останутся на месте.">
      <x-import component-from-global-scope="Kms.Button" variant="secondary" size="sm" icon="key">Открыть настройки ключа</x-import>
    </x-import>
` + player + transcript('seek="{{yes}}"') + related,
      { ...R, hint: 'Недоступно: нет доступа к AI. Подключите AI в Настройках › Аккаунт › Доступ к AI.' }, audio),

    board('DS-Transcript-Retry', T + ' · ошибка черновика', 1000, recHead() + `    <x-import component-from-global-scope="Kms.Notice" tone="warning" title="Не удалось подготовить черновик: сервис AI не ответил" description="Исправления в транскрипте сохранены. Повторите попытку: черновик подготовится заново.">
      <x-import component-from-global-scope="Kms.Button" variant="secondary" size="sm" icon="refresh">Повторить</x-import>
    </x-import>
` + player + transcript('seek="{{yes}}"') + related, R, audio),

    board('DS-Transcript-Draft', T + ' · черновик рекапа', 1000, `    <x-import component-from-global-scope="Kms.PageHeader" breadcrumbs="{{crumbs}}" title="Черновик рекапа" access="{{no}}" menu="{{no}}" meta="{{meta}}"></x-import>
    <x-import component-from-global-scope="Kms.RecapDraft" title="Северная переправа" source="{{src}}" text="{{text}}" parent="s" parents="{{parents}}" parent-hint="{{parentHint}}" access="p" access-options="{{acc}}"></x-import>
`, draft, audio),

    board('DS-Transcript-Saved', 'Рекап · Северная переправа', 1000, `    <x-import component-from-global-scope="Kms.PageHeader" breadcrumbs="{{crumbs}}" title="Рекап · Северная переправа" save="saved" access-label="Игроки · могут читать" meta="{{meta}}"></x-import>
    <x-import component-from-global-scope="Kms.Notice" icon="check" title="Рекап сохранён под страницей «Сессия 14»" description="Игроки могут его читать. Доступ к аудиозаписи и транскрипту не изменился."></x-import>
    <x-import component-from-global-scope="Kms.Block" content="{{body}}"></x-import>
    <x-import component-from-global-scope="Kms.Backlinks" title="Обновите вручную" items="{{links}}"></x-import>
`, saved, { current: 'sessions', width: 920 }),
  ];
}
