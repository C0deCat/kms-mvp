// Screen 6 · PDF Viewer. Rebuild with `npm run design:build -- --page screen-06`.
import { board, phoneBoard, mount as k, ROW } from '../../../tools/design/lib/artboard.js';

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

function desktopBoards() {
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

const pdfTo = (state) => '#artboard-DS-PDF-Phone-' + state;
const library = '#artboard-DS-Files-Phone';
const search = '#artboard-DS-Search-Phone';
const button = (label, props = {}) => k('Button', props, label);
const head = (name) => k('PageHeader', { title: name, meta: '{{facts}}', access: false, menu: false });
const pdfBar = (backHref, backLabel) => k('MobileBar', { title: 'Просмотр PDF', backHref, backLabel, more: false, light: true });
const sheet = (title, closeHref, body, props = {}) =>
  k('BottomSheet', { title, closeHref, modal: false, ...props }, body);
const actions = (...children) => k('SheetActions', {}, children.join(''));
const mainView = (view) => k('PdfViewer', {
  layout: 'phone', page: '{{pageNumber}}', pages: '{{pageTotal}}', source: '{{source}}', sourceLang: '{{lang}}', lang: '{{lang}}',
  heading: '{{heading}}', passage: '{{passage}}', before: '{{before}}', after: '{{after}}', paper: '{{paper}}',
  plain: !view.selected, mode: view.region ? 'region' : 'text',
  previousHref: view.previousHref, nextHref: view.nextHref, tocHref: view.tocHref, tocOpen: !!view.tocOpen,
  modeHref: view.modeHref,
}, view.children);

const title = 'PHB 2024.pdf';
const publicPhb = {
  facts: ['PDF', '384 страницы'], pageNumber: 381, pageTotal: 384, source: 'PHB 2024 · Rules Glossary',
  heading: 'Short Rest', lang: 'en', passage: phb.passage,
  comments: [{ ...phb.comments[0], link: { text: 'Отдых в пути', href: '#artboard-DS-Page-Phone' } }],
};
const phbPhoneToc = [
  { text: 'Rules Glossary', page: 360, lang: 'en', children: [
    { text: 'Shove', page: 380, lang: 'en', href: pdfTo('Previous') },
    { text: 'Short Rest', page: 381, lang: 'en', current: true, href: pdfTo('Passage') },
    { text: 'Speed', page: 382, lang: 'en', href: pdfTo('Next') },
  ] },
];
const outlineAt = (items, page) => items.map((item) => ({
  ...item, current: item.page === page,
  ...(item.children ? { children: outlineAt(item.children, page) } : {}),
}));
const otherPage = (number, heading, excerpt) => ({ ...publicPhb, pageNumber: number, heading, passage: excerpt, comments: [] });
const readerPhb = {
  ...publicPhb, comments: [{ author: 'Вика', audience: 'group', text: 'В кампании есть правило короткого отдыха.' }],
};
const readerToc = [{ ...phbPhoneToc[0], children: phbPhoneToc[0].children.map((item) => ({
  ...item, href: item.current ? pdfTo('Player') : undefined,
})) }];
const sourceBook = {
  facts: ['PDF', 'A4', '212 страниц', 'Только мастер'], pageNumber: 73, pageTotal: 212, paper: 'a4',
  source: 'Хроники Вейрмута · Глава 3', heading: 'Ловушки опор', before: book.before, passage: book.passage, after: book.after,
};
const bookTitle = 'Хроники Вейрмута · книга мастера.pdf';
const markCurrent = (items) => items.map((item) => ({
  ...item, ...(item.current ? { href: pdfTo('Book') } : {}), ...(item.children ? { children: markCurrent(item.children) } : {}),
}));
const outline = (back, description) => sheet('Оглавление', pdfTo(back),
  k('PdfViewer', { layout: 'phone', contentsOnly: true, page: '{{pageNumber}}', pages: '{{pageTotal}}', toc: '{{toc}}' }) +
  actions(button('К документу', { href: pdfTo(back), variant: 'secondary' })), { full: true, description });
const frag = (props, children) => k('FragmentActions', { comments: '{{comments}}', ...props }, children);
const fragmentLinks = { commentHref: pdfTo('Comment'), copyHref: pdfTo('Copied') };
const selection = sheet('Фрагмент', pdfTo('Passage'),
  frag(fragmentLinks) + actions(button('Готово', { href: pdfTo('Passage'), variant: 'secondary' })));
const compose = sheet('Комментарий к фрагменту', pdfTo('Fragment'), frag({ composing: true },
  k('AudienceChoice', { value: 'private' }) + k('Field', { kind: 'textarea', rows: '{{commentRows}}', label: 'Комментарий', value: '{{note}}' })) +
  actions(button('Сохранить', { href: pdfTo('CommentSaved'), icon: 'check' }), button('Отменить', { href: pdfTo('Fragment'), variant: 'secondary' })),
{ full: true });
const copied = sheet('Ссылка на фрагмент', pdfTo('Passage'), frag({ ...fragmentLinks, copied: true },
  k('QuoteBlock', { excerpt: '{{passage}}', lang: 'en', source: '{{quote}}' }))
 + actions(button('Готово', { href: pdfTo('Passage') })), { full: true });
const scanTitle = 'Путевой журнал.pdf';
const phoneScan = {
  facts: ['PDF · скан', '24 страницы'], pageNumber: 7, pageTotal: 24, source: 'Архив Вейрмута · путевой журнал',
  heading: 'Северная переправа', passage: 'До переправы отряд шёл вдоль реки. У старого моста остановились на короткий отдых.',
  after: 'Наутро смотритель открыл ворота. До города оставался день пути.', comments: [],
};
const regionHelp = 'Перетащите угол рамки для уточнения границ. С клавиатуры используйте стрелки и Enter.';
const scanLinks = { kind: 'region', regionHint: regionHelp, adjustHref: pdfTo('Adjust'), commentHref: pdfTo('ScanComment'), copyHref: pdfTo('ScanCopied') };
const scanBar = pdfBar('#artboard-DS-Files-Phone-OcrProgress', 'К файлу');
const libraryProps = { previousHref: pdfTo('LibraryPrevious'), nextHref: pdfTo('LibraryNext'), tocHref: pdfTo('LibraryContents') };
const libraryToc = [{ ...phbPhoneToc[0], children: phbPhoneToc[0].children.map((item, index) => ({
  ...item, href: pdfTo(['LibraryPrevious', 'Library', 'LibraryNext'][index]),
})) }];
const phbRegionLinks = { kind: 'region', regionHint: regionHelp, adjustHref: pdfTo('PhbAdjust'),
  commentHref: pdfTo('PhbAreaComment'), copyHref: pdfTo('PhbAreaCopied') };
const phbProps = { previousHref: pdfTo('Previous'), nextHref: pdfTo('Next'), tocHref: pdfTo('Contents'), modeHref: pdfTo('PhbRegion') };

function phoneBoards() {
  const pb = (stem, title, height, parts, vals) => phoneBoard('DS-PDF-Phone-' + stem, title, height, parts, { before: null, after: null, paper: null, lang: null, ...vals });
  const searchBar = pdfBar(search, 'К результатам поиска «короткий отдых»');
  const fileBar = pdfBar('#artboard-DS-Files-Phone-Book', 'К файлу');
  const playerBar = pdfBar('#artboard-DS-Files-Phone-PlayerBook', 'К файлу');
  const bookBar = pdfBar(library, 'К файлам');
  const peek = (name, bar, view = {}, overlay) => ({ bar, body: head(name) + mainView(view), overlay });
  return [
    pb('Passage', 'PHB 2024.pdf · фрагмент из поиска', 844, peek(title, searchBar,
      { ...phbProps, selected: true, children: button('Действия с фрагментом', { icon: 'text', href: pdfTo('Fragment') }) }), publicPhb),
    pb('Library', 'PHB 2024.pdf · открыт из библиотеки', 844, peek(title, fileBar, { ...libraryProps, modeHref: pdfTo('LibraryRegion') }), publicPhb),
    pb('LibraryPrevious', 'PHB 2024.pdf · предыдущая страница из библиотеки', 844, peek(title, fileBar, { nextHref: pdfTo('Library'), tocHref: pdfTo('LibraryContentsPrevious') }),
      otherPage(380, 'Shove', 'A shove can push a creature away or knock it prone.')),
    pb('LibraryNext', 'PHB 2024.pdf · следующая страница из библиотеки', 844, peek(title, fileBar, { previousHref: pdfTo('Library'), tocHref: pdfTo('LibraryContentsNext') }),
      otherPage(382, 'Speed', 'A creature’s Speed determines how far it can move on its turn.')),
    pb('LibraryContents', 'PHB 2024.pdf · оглавление из библиотеки', 844, peek(title, fileBar, { ...libraryProps, tocOpen: true },
      outline('Library', '384 страницы')), { ...publicPhb, toc: libraryToc }),
    pb('LibraryContentsPrevious', 'PHB 2024.pdf · оглавление на с. 380', 844,
      peek(title, fileBar, { tocOpen: true }, outline('LibraryPrevious', '384 страницы')),
      { ...otherPage(380, 'Shove', 'A shove can push a creature away or knock it prone.'), toc: outlineAt(libraryToc, 380) }),
    pb('LibraryContentsNext', 'PHB 2024.pdf · оглавление на с. 382', 844,
      peek(title, fileBar, { tocOpen: true }, outline('LibraryNext', '384 страницы')),
      { ...otherPage(382, 'Speed', 'A creature’s Speed determines how far it can move on its turn.'), toc: outlineAt(libraryToc, 382) }),
    pb('LibraryRegion', 'PHB 2024.pdf · область из библиотеки', 1167, peek(title, fileBar, { ...libraryProps, region: true, selected: true,
      modeHref: pdfTo('Library'), children: frag({ kind: 'region', regionHint: regionHelp }) }), publicPhb),
    pb('Previous', 'PHB 2024.pdf · предыдущая страница', 844, peek(title, searchBar, { nextHref: pdfTo('Passage'), tocHref: pdfTo('ContentsPrevious') }),
      otherPage(380, 'Shove', 'A shove can push a creature away or knock it prone.')),
    pb('Next', 'PHB 2024.pdf · следующая страница', 844, peek(title, searchBar, { previousHref: pdfTo('Passage'), tocHref: pdfTo('ContentsNext') }),
      otherPage(382, 'Speed', 'A creature’s Speed determines how far it can move on its turn.')),
    pb('Contents', 'PHB 2024.pdf · оглавление', 844, peek(title, searchBar, { ...phbProps, selected: true, tocOpen: true }, outline('Passage', '384 страницы')),
      { ...publicPhb, toc: phbPhoneToc }),
    pb('ContentsPrevious', 'PHB 2024.pdf · оглавление при переходе на с. 380', 844,
      peek(title, searchBar, { tocOpen: true }, outline('Previous', '384 страницы')),
      { ...otherPage(380, 'Shove', 'A shove can push a creature away or knock it prone.'), toc: outlineAt(phbPhoneToc, 380) }),
    pb('ContentsNext', 'PHB 2024.pdf · оглавление при переходе на с. 382', 844,
      peek(title, searchBar, { tocOpen: true }, outline('Next', '384 страницы')),
      { ...otherPage(382, 'Speed', 'A creature’s Speed determines how far it can move on its turn.'), toc: outlineAt(phbPhoneToc, 382) }),
    pb('Fragment', 'PHB 2024.pdf · действия с фрагментом', 844, peek(title, searchBar, { ...phbProps, selected: true }, selection), publicPhb),
    pb('Comment', 'PHB 2024.pdf · новый комментарий', 844, peek(title, searchBar, { ...phbProps, selected: true }, compose),
      { ...publicPhb, commentRows: 3, note: 'Уточнить длительность отдыха перед следующей игрой.' }),
    pb('CommentSaved', 'PHB 2024.pdf · комментарий сохранён', 844,
      peek(title, searchBar, { ...phbProps, selected: true }, sheet('Фрагмент', pdfTo('Passage'),
        k('Notice', { icon: 'check', title: 'Комментарий сохранён' }) + frag(fragmentLinks) +
        actions(button('Готово', { href: pdfTo('Passage') })), { full: true })),
      { ...publicPhb, comments: [...publicPhb.comments, { author: 'Вика', audience: 'private', text: 'Уточнить длительность отдыха перед следующей игрой.' }] }),
    pb('Copied', 'PHB 2024.pdf · ссылка скопирована', 844, peek(title, searchBar, { ...phbProps, selected: true }, copied),
      { ...publicPhb, quote: { kind: 'pdf', file: title, page: 381, href: pdfTo('Passage') } }),
    pb('PhbRegion', 'PHB 2024.pdf · выделение области', 844, peek(title, searchBar, {
      ...phbProps, modeHref: pdfTo('Passage'), region: true, selected: true,
      children: button('Действия с фрагментом', { icon: 'layout', href: pdfTo('PhbArea') }),
    }), publicPhb),
    pb('PhbArea', 'PHB 2024.pdf · действия с областью', 844, peek(title, searchBar, { ...phbProps, region: true, selected: true },
      sheet('Фрагмент', pdfTo('PhbRegion'), frag(phbRegionLinks) +
        actions(button('Готово', { href: pdfTo('PhbRegion'), variant: 'secondary' })))), publicPhb),
    pb('PhbAdjust', 'PHB 2024.pdf · уточнение границ', 889, peek(title, searchBar, { ...phbProps, region: true, selected: true,
      children: k('Notice', { title: 'Изменение границ', description: regionHelp }) +
        button('Подтвердить границы', { href: pdfTo('PhbArea'), icon: 'check' }) }), publicPhb),
    pb('PhbAreaComment', 'PHB 2024.pdf · комментарий к области', 844,
      peek(title, searchBar, { ...phbProps, region: true, selected: true }, sheet('Комментарий к области', pdfTo('PhbArea'),
        frag({ ...phbRegionLinks, composing: true }, k('AudienceChoice', { value: 'private' }) +
          k('Field', { kind: 'textarea', label: 'Комментарий', value: 'Проверить границы фрагмента.' })) +
        actions(button('Сохранить', { href: pdfTo('PhbAreaSaved') }), button('Отменить', { href: pdfTo('PhbArea'), variant: 'secondary' })), { full: true })), publicPhb),
    pb('PhbAreaSaved', 'PHB 2024.pdf · комментарий к области сохранён', 844,
      peek(title, searchBar, { ...phbProps, region: true, selected: true }, sheet('Фрагмент', pdfTo('PhbRegion'),
        k('Notice', { icon: 'check', title: 'Комментарий сохранён' }) + frag(phbRegionLinks) +
        actions(button('Готово', { href: pdfTo('PhbRegion') })), { full: true })),
      { ...publicPhb, comments: [...publicPhb.comments, { author: 'Вика', audience: 'private', text: 'Проверить границы фрагмента.' }] }),
    pb('PhbAreaCopied', 'PHB 2024.pdf · ссылка на область скопирована', 844,
      peek(title, searchBar, { ...phbProps, region: true, selected: true }, sheet('Ссылка на область', pdfTo('PhbArea'),
        frag({ ...phbRegionLinks, copied: true }, k('QuoteBlock', { excerpt: '{{passage}}', lang: 'en', source: '{{quote}}' })) +
        actions(button('Готово', { href: pdfTo('PhbRegion') })), { full: true })),
      { ...publicPhb, quote: { kind: 'pdf', file: title, page: 381, href: pdfTo('PhbRegion') } }),
    pb('Region', 'Путевой журнал.pdf · выделена область', 844, peek(scanTitle, scanBar, {
      region: true, selected: true, modeHref: pdfTo('ScanText'), children: button('Действия с фрагментом', { icon: 'layout', href: pdfTo('RegionActions') }),
    }), phoneScan),
    pb('ScanText', 'Путевой журнал.pdf · текст', 1020, peek(scanTitle, scanBar, { selected: true, modeHref: pdfTo('Region'), children: frag({}) }), phoneScan),
    pb('RegionActions', 'Путевой журнал.pdf · действия с областью', 844, peek(scanTitle, scanBar, { region: true, selected: true },
      sheet('Фрагмент', pdfTo('Region'), frag(scanLinks) +
        actions(button('Готово', { href: pdfTo('Region'), variant: 'secondary' })))), phoneScan),
    pb('Adjust', 'Путевой журнал.pdf · границы области', 1000, peek(scanTitle, scanBar, { region: true, selected: true,
      children: k('Notice', { title: 'Изменение границ', description: regionHelp }) +
        button('Подтвердить границы', { href: pdfTo('RegionActions'), icon: 'check' }) +
        button('Отменить', { href: pdfTo('RegionActions'), variant: 'secondary' }) }), phoneScan),
    pb('ScanComment', 'Путевой журнал.pdf · комментарий', 844, peek(scanTitle, scanBar, { region: true, selected: true },
      sheet('Комментарий к области', pdfTo('RegionActions'),
        k('AudienceChoice', { value: 'group' }) + k('Field', { kind: 'textarea', label: 'Комментарий', value: 'Уточнить место на карте.' }) +
        actions(button('Сохранить', { href: pdfTo('ScanCommentSaved') }), button('Отменить', { href: pdfTo('RegionActions'), variant: 'secondary' })))), phoneScan),
    pb('ScanCommentSaved', 'Путевой журнал.pdf · комментарий сохранён', 844, peek(scanTitle, scanBar, { region: true, selected: true },
      sheet('Фрагмент', pdfTo('Region'), k('Notice', { icon: 'check', title: 'Комментарий сохранён' }) + frag(scanLinks) +
        actions(button('Готово', { href: pdfTo('Region') })), { full: true })),
      { ...phoneScan, comments: [{ author: 'Вика', audience: 'group', text: 'Уточнить место на карте.' }] }),
    pb('ScanCopied', 'Путевой журнал.pdf · ссылка скопирована', 844, peek(scanTitle, scanBar, { region: true, selected: true },
      sheet('Ссылка на область', pdfTo('RegionActions'), frag({ ...scanLinks, copied: true },
        k('QuoteBlock', { excerpt: '{{passage}}', source: '{{quote}}' })) + actions(button('Готово', { href: pdfTo('Region') })), { full: true })),
      { ...phoneScan, quote: { kind: 'pdf', file: scanTitle, page: 7, href: pdfTo('Region') } }),
    pb('Book', 'Книга мастера · длинный PDF', 1078, peek(bookTitle, bookBar, { tocHref: pdfTo('BookContents') }), sourceBook),
    pb('BookContents', 'Книга мастера · трёхуровневое оглавление', 844, peek(bookTitle, bookBar, { tocHref: pdfTo('BookContents'), tocOpen: true },
      outline('Book', '38 разделов · 212 страниц')), { ...sourceBook, toc: markCurrent(bookToc(73, ['intro', 'c1', 'c2', 'c4', 'app'])) }),
    pb('Player', 'PHB 2024.pdf · чтение игроком', 968, peek(title, playerBar, { tocHref: pdfTo('PlayerContents'), selected: true,
      children: frag({}) }), readerPhb),
    pb('PlayerContents', 'PHB 2024.pdf · оглавление игрока', 844, peek(title, playerBar, { tocHref: pdfTo('PlayerContents'), tocOpen: true },
      outline('Player', '384 страницы')), { ...readerPhb, toc: readerToc }),
    pb('Denied', 'Файл недоступен · телефон', 844, { bar: pdfBar('#artboard-DS-Files-Phone-Player', 'К разрешённым файлам'),
      body: k('PageHeader', { title: 'Файл недоступен', menu: false, access: false }) +
        k('Notice', { icon: 'lock', title: 'Нет доступа к этому файлу',
          description: 'Файл удалён или у вас нет доступа. Если он нужен, попросите мастера открыть доступ.' },
        button('К файлам', { href: '#artboard-DS-Files-Phone-Player', variant: 'secondary' })) }, {}),
  ];
}

export function boards() {
  return [...desktopBoards(), ...phoneBoards()];
}
