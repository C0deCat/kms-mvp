// Screen 6 · PDF Viewer. Rebuild with `npm run design:build -- --page screen-06`.
import { board, ROW } from '../../../tools/design/lib/artboard.js';

export const page = 'screen-06';

const phbToc = [
  { text: 'Chapter 1: Playing the Game', page: 8, lang: 'en', collapsed: true, children: [{ text: 'x' }] },
  { text: 'Chapter 2: Creating a Character', page: 34, lang: 'en', collapsed: true, children: [{ text: 'x' }] },
  { text: 'Rules Glossary', page: 360, lang: 'en', children: [
    { text: 'Shove', page: 380, lang: 'en' }, { text: 'Short Rest', page: 381, lang: 'en', current: true }, { text: 'Speed', page: 382, lang: 'en' }] },
];
const phb = {
  crumbs: [{ text: 'Файлы', href: '#' }, { text: 'Правила', href: '#' }, { text: 'PHB 2024.pdf' }],
  meta: ['PDF', '384 страницы', 'доступ: участники пространства'],
  toc: phbToc,
  p181: 381, p384: 384,
  passage: 'A Short Rest is a 1-hour period of downtime, during which a character does nothing more strenuous than eating, drinking, reading, and tending to wounds.',
  comments: [{ author: 'Вика', audience: 'group', text: 'Для нашей кампании есть домашнее правило.', link: { text: 'Домашнее правило: короткий отдых', href: '#' } }],
};
const pdfHead = `    <x-import component-from-global-scope="Kms.PageHeader" breadcrumbs="{{crumbs}}" title="PHB 2024.pdf" meta="{{meta}}"></x-import>
    <div><x-import component-from-global-scope="Kms.Button" variant="secondary" size="sm" icon="chevronLeft">К результатам поиска «короткий отдых»</x-import></div>
`;
const viewerOpen = `    <x-import component-from-global-scope="Kms.PdfViewer" source="PHB 2024 · Rules Glossary" source-lang="en" heading="Short Rest" lang="en" passage="{{passage}}" page="{{p181}}" pages="{{p384}}" toc="{{toc}}">
`;
const wide = { current: 'rules', width: 1140 };

// The typical source: a long A4 campaign book with a three-level contents of 38 items.
const ch = (text, page, kids, collapsed) => {
  const d = { text, page };
  if (kids) d.children = kids;
  if (collapsed) d.collapsed = true;
  return d;
};
function bookToc(current, collapsed) {
  const has = (k) => collapsed.includes(k);
  return [
    ch('Введение', 5, [ch('Как пользоваться книгой', 6), ch('Вейрмут за пять минут', 8), ch('Безопасность за столом', 11)], has('intro')),
    ch('Глава 1. Соляная гавань', 15, [ch('Прибытие', 16), ch('Кварталы', 19, [ch('Причалы', 20), ch('Рынок пряностей', 23), ch('Маяк Отлива', 27)]), ch('Фракции гавани', 31), ch('Слухи и зацепки', 36)], has('c1')),
    ch('Глава 2. Пепельный круг', 41, [ch('История ордена', 42), ch('Иерархия', 45, [ch('Пепельные братья', 46), ch('Хранители углей', 48), ch('Магистр', 50)]), ch('Убежища', 53), ch('Ритуалы', 57)], has('c2')),
    ch('Глава 3. Северная переправа', 63, [ch('Дорога вдоль реки', 64), ch('Смотритель', 67), ch('Мост', 70, [ch('Ворота', 71), current === 73 ? { ...ch('Ловушки опор', 73), current: true } : ch('Ловушки опор', 73), ch('Ночной переход', 76)]), ch('Лагерь у моста', 79)], has('c3')),
    ch('Глава 4. Катакомбы', 85, [ch('Вход под рынком', 86), ch('Уровень первый', 90, [ch('Затопленная галерея', 91), ch('Склеп торговцев', 95)]), ch('Уровень второй', 99)], has('c4')),
    ch('Приложения', 180, [ch('Бестиарий', 181), ch('Таблицы встреч', 196), ch('Карты', 204)], has('app')),
  ];
}
const count = (items) => items.reduce((n, i) => n + 1 + count(i.children || []), 0);
if (count(bookToc(73, [])) !== 38) throw new Error('screen-06: the book contents must have 38 items');

const book = {
  crumbs: [{ text: 'Файлы', href: '#' }, { text: 'Правила', href: '#' }, { text: 'Хроники Вейрмута · книга мастера.pdf' }],
  meta: ['PDF', 'A4', '212 страниц', 'доступ: только мастер'],
  p73: 73, p212: 212, n38: 38,
  before: 'Опоры моста стоят на камнях, которые вода обнажает только в отлив. Пепельный круг заложил в три из них ловушки, рассчитанные на тех, кто пойдёт к воротам ночью.',
  passage: 'Каждая ловушка срабатывает, если на настил над опорой встать весом больше ста фунтов. Персонаж, который осматривает настил, замечает свежие следы смолы при успешной проверке Мудрости (Внимательность) Сл 14.',
  after: 'Сработавшая ловушка обрушивает пролёт: все на нём падают в реку и получают 3к6 дробящего урона. Смотритель знает безопасную тропу по левому краю и покажет её, если отряд передал ему письмо из Вейрмута.',
  next: '74 · Ночной переход. Если отряд решит идти ночью, бросьте по таблице встреч у переправы на каждый час пути.',
};
const bookHead = `    <x-import component-from-global-scope="Kms.PageHeader" breadcrumbs="{{crumbs}}" title="Хроники Вейрмута · книга мастера.pdf" access-label="Только мастер" access-icon="lock" meta="{{meta}}"></x-import>
`;
const bookViewer = (mode) => `    <x-import component-from-global-scope="Kms.PdfViewer" paper="a4" source="Хроники Вейрмута · книга мастера · Глава 3" heading="Ловушки опор" before="{{before}}" passage="{{passage}}" plain="{{yes}}" after="{{after}}" next="{{next}}" page="{{p73}}" pages="{{p212}}" toc="{{toc}}" toc-count="{{n38}}" toc-mode="${mode}"></x-import>
`;

export function boards() {
  return [
    board('DS-PDF-Passage', 'PHB 2024.pdf · с. 381', 1000, pdfHead + viewerOpen + `      <x-import component-from-global-scope="Kms.FragmentActions" comments="{{comments}}"></x-import>
    </x-import>
`, phb, wide),

    board('DS-PDF-Comment', 'PHB 2024.pdf · комментарий', 1220, pdfHead + viewerOpen + `      <x-import component-from-global-scope="Kms.FragmentActions" composing="{{yes}}" comments="{{comments}}">
        <div role="group" aria-label="Новый комментарий" style="display: flex; flex-direction: column; gap: 14px">
          <x-import component-from-global-scope="Kms.AudienceChoice" value="private"></x-import>
          <x-import component-from-global-scope="Kms.Field" kind="textarea" label="Комментарий" value="Уточнить длительность отдыха перед следующей игрой."></x-import>
          <div ${ROW}>
            <x-import component-from-global-scope="Kms.Button" size="sm" icon="check">Сохранить комментарий</x-import>
            <x-import component-from-global-scope="Kms.Button" variant="secondary" size="sm">Отменить</x-import>
          </div>
        </div>
      </x-import>
    </x-import>
`, phb, wide),

    board('DS-PDF-Copied', 'PHB 2024.pdf · ссылка скопирована', 1340, pdfHead + viewerOpen + `      <x-import component-from-global-scope="Kms.FragmentActions" copied="{{yes}}" comments="{{comments}}">
        <p style="margin: 4px 0 0; font-size: 13.5px; color: var(--ink-muted)">Так цитата появится на странице. Роль «Заменяет» мастер назначает в редакторе.</p>
        <x-import component-from-global-scope="Kms.QuoteBlock" excerpt="{{passage}}" lang="en" source="{{qsrc}}"></x-import>
      </x-import>
    </x-import>
`, { ...phb, qsrc: { kind: 'pdf', file: 'PHB 2024.pdf', page: 381, href: '#' } }, wide),

    board('DS-PDF-Region', 'Путевой журнал.pdf · с. 7', 1000, `    <x-import component-from-global-scope="Kms.PageHeader" breadcrumbs="{{crumbs}}" title="Путевой журнал.pdf" meta="{{meta}}"></x-import>
    <div><x-import component-from-global-scope="Kms.Button" variant="secondary" size="sm" icon="chevronLeft">К результатам поиска «переправа»</x-import></div>
    <x-import component-from-global-scope="Kms.PdfViewer" mode="region" source="Архив Вейрмута · путевой журнал" heading="Северная переправа" passage="{{passage}}" after="{{after}}" page="{{p7}}" pages="{{p24}}">
      <x-import component-from-global-scope="Kms.FragmentActions" kind="region" comments="{{comments}}"></x-import>
    </x-import>
`, {
      crumbs: [{ text: 'Файлы', href: '#' }, { text: 'Карты', href: '#' }, { text: 'Путевой журнал.pdf' }],
      meta: ['PDF · скан', '24 страницы', 'текст распознан'], p7: 7, p24: 24,
      passage: 'До переправы отряд шёл вдоль реки. У старого моста остановились на короткий отдых.',
      after: 'Наутро смотритель открыл ворота. До города оставался день пути.', comments: [],
    }, { current: 'maps', width: 1140 }),

    board('DS-PDF-Denied', 'Файл недоступен', 1000, `    <x-import component-from-global-scope="Kms.PageHeader" breadcrumbs="{{crumbs}}" title="Файл недоступен" access="{{no}}" menu="{{no}}"></x-import>
    <x-import component-from-global-scope="Kms.Notice" icon="lock" title="Нет доступа к этому файлу" description="Файл удалён или у вас нет к нему доступа. Если он нужен для игры, попросите мастера открыть доступ.">
      <x-import component-from-global-scope="Kms.Button" variant="secondary" size="sm" icon="chevronLeft">К результатам поиска «короткий отдых»</x-import>
      <x-import component-from-global-scope="Kms.Button" variant="text">Все файлы</x-import>
    </x-import>
`, { crumbs: [{ text: 'Файлы', href: '#' }, { text: 'Файл недоступен' }] }, { current: 'files', account: 'Ира' }),

    board('DS-PDF-Long', 'Книга мастера.pdf · оглавление поверх страницы', 2000, bookHead + bookViewer('overlay'),
      { ...book, toc: bookToc(73, ['intro', 'c1', 'c2', 'c4', 'app']) }, wide),

    board('DS-PDF-Long-Pinned', 'Книга мастера.pdf · оглавление закреплено', 1500, bookHead + bookViewer('pinned'),
      { ...book, toc: bookToc(73, ['intro']) }, wide),
  ];
}
