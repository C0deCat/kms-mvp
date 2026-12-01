// Screen 2 · Notion Import Wizard. Rebuild with `npm run design:build -- --page screen-02`.
import { board, CARD, ROW, H2, NOTE } from '../../../tools/design/lib/artboard.js';

export const page = 'screen-02';

const crumbs = [{ text: 'Пепел Вейрмута', href: '#' }, { text: 'Импорт из Notion' }];
const steps = ['Архив', 'Сопоставление', 'Отчёт'];
const spaces = [{ value: 'w', label: 'Пепел Вейрмута' }, { value: 's', label: 'Хроники Сарта' }];
const head = `    <x-import component-from-global-scope="Kms.PageHeader" breadcrumbs="{{crumbs}}" title="Импорт из Notion" access="{{no}}" menu="{{no}}" meta="{{meta}}"></x-import>
    <x-import component-from-global-scope="Kms.Stepper" label="Шаги импорта" steps="{{steps}}" current="{{step}}"></x-import>
`;
const meta = ['Один раз переносит страницы, базы и файлы из экспорта Notion'];
const archiveForm = (buttonLabel, value, note) => `    <section aria-labelledby="pick" ${CARD}>
      <h2 id="pick" ${H2}>Архив кампании</h2>
      <x-import component-from-global-scope="Kms.Field" kind="select" label="Куда импортировать" value="w" options="{{spaces}}" width="{{w320}}" hint="Страницы, базы и файлы появятся в этом пространстве."></x-import>
      <x-import component-from-global-scope="Kms.Field" kind="file" label="ZIP-архив из Notion" accept=".zip" button-label="${buttonLabel}" value="${value}" hint="В Notion: Settings › Export, формат Markdown &amp; CSV, с вложенными страницами и файлами."></x-import>
    </section>
    <div ${ROW}>
      <x-import component-from-global-scope="Kms.Button" disabled="{{yes}}">Проверить архив</x-import>
      <span ${NOTE}>${note}</span>
    </div>
`;
const base = { crumbs, steps, meta, spaces, w320: 320 };
const empty = { current: 'home', state: 'empty' };

const rel = (db) => [{ value: 'rel', label: `Связь с базой «${db}»` }, { value: 'text', label: 'Текст' }];
const mapping = {
  summary: 'Вейрмут.zip → «Пепел Вейрмута»: 12 страниц, 3 базы, 6 файлов.',
  dbs: [
    { name: 'NPC', meta: '48 записей', rows: [
      { field: 'Имя', type: 'Заголовок', value: 'Название записи', hint: 'Всегда переносится в название' },
      { field: 'Фракция', type: 'Связь', value: 'rel', options: rel('Фракции') },
      { field: 'Статус', type: 'Выбор', value: 'select', options: [{ value: 'select', label: 'Выбор' }, { value: 'text', label: 'Текст' }] }] },
    { name: 'Сессии', meta: '14 записей', rows: [
      { field: 'Название', type: 'Заголовок', value: 'Название записи', hint: 'Всегда переносится в название' },
      { field: 'Дата', type: 'Дата', value: 'date', options: [{ value: 'date', label: 'Дата' }, { value: 'text', label: 'Текст' }] },
      { field: 'NPC', type: 'Связь', value: 'rel', options: rel('NPC') }] },
    { name: 'Фракции', meta: '6 записей', rows: [
      { field: 'Название', type: 'Заголовок', value: 'Название записи', hint: 'Всегда переносится в название' }] }],
  skipped: [
    { item: 'NPC › Влияние', reason: 'Вычисляемое поле «Формула»: значения не переносятся' },
    { item: 'NPC › По фракциям', reason: 'Представление «Доска»: записи перенесутся, вид — нет' },
    { item: 'Сессии › Новая сессия', reason: 'Кнопка Notion: в KMS нет кнопок' }],
};
const report = {
  checks: [
    { label: 'Вложенные страницы и файлы', description: 'Карта переправы.png на странице «Северная переправа»', link: 'Мир Вейрмута › Северная переправа' },
    { label: 'Записи и связи', description: 'У NPC связь «Фракция» ведёт в базу «Фракции»', link: 'База «NPC»', icon: 'database' },
    { label: 'Файлы', description: '6 файлов в папках «Правила» и «Карты»', link: 'Все файлы', icon: 'files' }],
  skipped: mapping.skipped,
};

export function boards() {
  return [
    board('DS-Import-Archive', 'Импорт из Notion', 1000,
      head + archiveForm('Выбрать ZIP-файл', 'Файл не выбран', 'Кнопка станет доступна, когда выбран ZIP-файл.'),
      { ...base, step: 0 }, empty),

    board('DS-Import-Reading', 'Импорт из Notion · чтение архива', 1000, head + `    <x-import component-from-global-scope="Kms.TaskProgress" title="Читаем Вейрмут.zip" description="Ищем страницы, базы, файлы и связи между ними. В пространство пока ничего не записано: отмена ничего не изменит.">
      <x-import component-from-global-scope="Kms.Button" variant="secondary" size="sm">Отменить</x-import>
    </x-import>
`, { ...base, step: 0 }, empty),

    board('DS-Import-Error', 'Импорт из Notion · ошибка архива', 1000, head + `    <x-import component-from-global-scope="Kms.Notice" tone="warning" title="Не удалось прочитать Вейрмут.zip" description="Архив повреждён или это не экспорт Notion. Экспортируйте пространство из Notion заново и выберите новый файл. Пространство для импорта осталось выбранным."></x-import>
` + archiveForm('Выбрать другой ZIP-файл', 'Вейрмут.zip · не прочитан', 'Выберите другой ZIP-файл, чтобы проверить его.'),
      { ...base, step: 0 }, empty),

    board('DS-Import-Mapping', 'Импорт из Notion · сопоставление', 1400, head + `    <p style="margin: 0; font-size: 15px">{{summary}}</p>
    <section aria-label="Сопоставление полей" ${CARD}>
      <x-import component-from-global-scope="Kms.FieldMapping" databases="{{dbs}}" skipped="{{skipped}}" skipped-description="Эти объекты будут пропущены. Остальное содержимое страниц и баз перенесётся."></x-import>
    </section>
    <div ${ROW}>
      <x-import component-from-global-scope="Kms.Button" variant="secondary">Назад</x-import>
      <x-import component-from-global-scope="Kms.Button" icon="download">Импортировать</x-import>
    </div>
`, { ...base, step: 1, ...mapping }, empty),

    board('DS-Import-Progress', 'Импорт из Notion · перенос', 1000, head + `    <x-import component-from-global-scope="Kms.TaskProgress" title="Переносим материалы · 8 из 12 страниц" progress="{{p67}}" description="Базы и файлы перенесутся после страниц. Если импорт прервётся, перенесённое останется, а отчёт покажет, на чём он остановился."></x-import>
`, { ...base, step: 1, p67: 67 }, empty),

    board('DS-Import-Report', 'Импорт из Notion · отчёт', 1080, head + `    <section aria-label="Отчёт об импорте" ${CARD}>
      <x-import component-from-global-scope="Kms.ImportReport" summary="Перенесено в «Пепел Вейрмута»: 12 страниц, 3 базы, 6 файлов. Пропущено 3 объекта." checks="{{checks}}" skipped="{{skipped}}"></x-import>
    </section>
    <div ${ROW}>
      <x-import component-from-global-scope="Kms.Button" variant="secondary" icon="home">На главную</x-import>
    </div>
`, { ...base, step: 2, ...report }, { current: 'home', state: 'imported' }),
  ];
}
