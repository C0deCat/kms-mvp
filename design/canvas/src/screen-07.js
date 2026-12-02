// Screen 7 · Workspace Search on a phone (ADR 0053). Rebuild with `npm run design:build -- --page screen-07`.
// DS-Search, DS-Search-Semantic, DS-Search-NoAI and DS-Search-States stay hand-made.
import { phoneBoard, mount as k } from '../../../tools/design/lib/artboard.js';

export const page = 'screen-07';

// The search screen opens from the search button of the root bar. The bar keeps the workspace in view (F-01).
const bar = k('MobileBar', { title: 'Поиск', subtitle: 'Пространство «Пепел Вейрмута»', backLabel: 'Назад', backHref: '#artboard-DS-Home-Phone', more: false });
const field = (value) => k('SearchField', { layout: 'phone', label: 'Поиск в пространстве «Пепел Вейрмута»', defaultValue: value });
const section = (inner) => '<section aria-label="Результаты поиска" style="display: flex; flex-direction: column; gap: 16px">' + inner + '</section>';
const results = (filters, items, notice = '') => section(
  k('SearchSummary', { layout: 'phone', query: '{{query}}', count: '{{count}}' })
  + k('SearchFilters', { layout: 'phone', items: filters })
  + notice + k('SearchResults', { items }));

const page03 = { callNumber: 'ДП 03', type: 'Страница', icon: 'page', title: 'Отдых в пути', source: [{ text: 'Правила', href: '#' }, { text: 'Домашние правила', href: '#' }],
  replaces: { text: 'PHB 2024 с. 181 · Short Rest', href: '#artboard-DS-PDF-Phone-Passage' },
  excerpt: [{ mark: 'Короткий отдых' }, ' в пути длится полчаса, если отряд не сходит с дороги и никто не стоит в дозоре. В остальном действует правило книги.'] };
const phb = { callNumber: 'PHB 2024 с. 181', type: 'PDF', icon: 'pdf', title: 'Short Rest', href: '#artboard-DS-PDF-Phone-Passage', source: ['Файлы', { text: 'Правила', href: '#' }, 'PHB 2024.pdf'],
  lang: 'en', match: 'crossLanguage', matchNote: 'Найдено в английском тексте: «короткий отдых» — Short Rest',
  replacedBy: { text: 'Отдых в пути', href: '#' },
  excerpt: ['A ', { mark: 'Short Rest' }, ' is an hour of light activity: eating, reading, tending wounds. At its end, characters may spend Hit Point Dice.'],
  comments: [
    { author: 'Вика', visibility: 'group', text: 'У нас действует ДП 03: в пути отдых короче.' },
    { author: 'Вика', visibility: 'private', text: 'Проверить, как это сочетается с умением Сони.' },
  ],
  references: [{ text: 'Отдых в пути', href: '#' }, { text: 'Сессия 13 · Соляные ворота', href: '#' }] };
const xphb = { callNumber: 'XPHB', service: '5etools', lang: 'en', title: 'Short Rest', source: ['Правило', 'Player’s Handbook (2024)'],
  match: 'crossLanguage', matchNote: 'Найдено по переводу запроса: Short Rest',
  text: 'A **Short Rest** takes about an hour of light activity: eating, reading, tending wounds.\n\nAt the end of it, a character can:\n\n- spend Hit Point Dice to regain Hit Points;\n- regain features that recover on a Short Rest.' };
const ses13 = { callNumber: 'СЕС 013', type: 'Запись базы «Сессии»', icon: 'database', title: 'Сессия 13 · Соляные ворота', source: [{ text: 'Сессии', href: '#' }, '21 нояб.'],
  excerpt: ['Отряд устроил ', { mark: 'короткий отдых' }, ' у причала, пока Илмар Ворс искал лодку. Соня потратила две Кости Хитов.'] };
const aud13 = { callNumber: 'АУД 013', type: 'Аудиозапись', icon: 'audio', title: 'Сессия 13 · аудиозапись', source: [{ text: 'Аудиозаписи', href: '#' }, 'транскрипт', '01:42:10'],
  excerpt: ['Аня: Делаем ', { mark: 'короткий отдых' }, ', пока Илмар не вернулся?'], openLabel: 'Открыть на 01:42:10' };
const lok4 = { callNumber: 'ЛОК 004', type: 'Запись базы «Локации»', icon: 'database', title: 'Соляные ворота', source: [{ text: 'Локации', href: '#' }, 'Нижний город'],
  match: 'semantic', matchNote: 'Совпадение по смыслу: выделен абзац о месте для привала',
  excerpt: ['Стража пускает до заката. ', { mark: 'Под навесом у ворот путники спокойно пережидают час-другой, не привлекая внимания.' }] };
const phb14 = { callNumber: 'PHB', service: '5etools', lang: 'en', title: 'Short Rest', source: ['Правило', 'Player’s Handbook (2014)'],
  match: 'crossLanguage', matchNote: 'Найдено по переводу запроса: Short Rest',
  text: 'A **Short Rest** is a period of downtime of at least an hour.\n\nA character can spend Hit Dice at the end of it to regain hit points.' };

const filters = (counts, active = 'Все') => [
  ['Все', null], ['Страницы', 'page'], ['Записи баз', 'database'], ['PDF', 'pdf'], ['Аудиозаписи', 'audio'], ['Доски', 'board'], ['Справочники', 'externalLink'],
].map(([label, icon], i) => ({ label, count: counts[i], icon: icon || undefined, all: !icon || undefined, active: label === active || undefined }));

const all = { query: 'короткий отдых', count: 7, filters: filters([7, 1, 2, 1, 1, 0, 2]), items: [page03, phb, xphb, ses13, aud13, lok4, phb14] };

// Sorting opens a sheet on a phone. House rules stay first under every order (S-11).
const sorts = [
  { label: 'Сначала самые подходящие', checked: true },
  { label: 'Сначала новые', checked: false },
  { label: 'Сначала старые', checked: false },
];

export function boards() {
  return [
    phoneBoard('DS-Search-Phone', 'Поиск · телефон, результаты', 2660, {
      bar, body: field('короткий отдых') + results('{{filters}}', '{{items}}'),
    }, all),

    phoneBoard('DS-Search-Phone-Sort', 'Поиск · телефон, сортировка', 844, {
      bar, body: field('короткий отдых') + results('{{filters}}', '{{items}}'),
      overlay: k('BottomSheet', { title: 'Сортировка', description: 'Домашние правила остаются первыми при любой сортировке.', flush: true },
        k('SheetMenu', { label: 'Сортировка', items: '{{sorts}}' })),
    }, { ...all, sorts }),

    phoneBoard('DS-Search-Phone-NoAI', 'Поиск · телефон, нет доступа к AI', 1468, {
      bar, body: field('короткий отдых') + results('{{filters}}', '{{items}}',
        k('Notice', { title: 'Поиск по смыслу и на другом языке недоступен',
          description: 'У вашего аккаунта нет доступа к AI, поэтому ниже только точные совпадения. Правила на английском и статьи справочников по русскому запросу не найдены. Подключите AI в Настройках › Аккаунт › Доступ к AI.' },
        k('Button', { variant: 'secondary', href: '#artboard-DS-Settings-Phone-SearchAI' }, 'Подключить AI'))),
    }, { query: 'короткий отдых', count: 3, filters: filters([3, 1, 1, 0, 1, 0, 0]), items: [page03, ses13, aud13] }),

    phoneBoard('DS-Search-Phone-Loading', 'Поиск · телефон, загрузка', 844, {
      bar, body: field('короткий отдых')
        + '<p role="status" style="margin: 0; font-size: 15px; color: var(--ink)">Ищем «короткий отдых» в пространстве «Пепел Вейрмута»…</p>'
        + k('Skeleton', { label: 'Загрузка результатов', lines: '{{three}}' }) + k('Skeleton', { label: 'Загрузка результатов', lines: '{{two}}' }),
    }, { two: 2, three: 3 }),

    phoneBoard('DS-Search-Phone-Empty', 'Поиск · телефон, ничего не найдено', 844, {
      bar, body: field('кароткий одтых') + section(k('SearchSummary', { layout: 'phone', query: 'кароткий одтых', count: '{{zero}}' })
        + k('EmptyState', { icon: 'search', title: 'Ничего не найдено', description: 'Проверьте написание или опишите ситуацию своими словами. Запрос остаётся в поле поиска, его можно поправить.' },
          k('Button', {}, 'Искать «короткий отдых»'))),
    }, { zero: 0 }),

    phoneBoard('DS-Search-Phone-Service', 'Поиск · телефон, справочник недоступен', 2274, {
      bar, body: field('короткий отдых') + results('{{filters}}', '{{items}}',
        k('Notice', { tone: 'warning', title: 'Справочник 5etools не отвечает', description: 'Статьи справочника не показаны. Результаты из пространства ниже полные. При повторе запрос «короткий отдых» сохранится.' },
          k('Button', { variant: 'secondary', icon: 'refresh' }, 'Повторить'))),
    }, { query: 'короткий отдых', count: 5, filters: filters([5, 1, 2, 1, 1, 0, 0]), items: [page03, phb, ses13, aud13, lok4] }),

    phoneBoard('DS-Search-Phone-AIFail', 'Поиск · телефон, сбой сервиса AI', 1426, {
      bar, body: field('короткий отдых') + results('{{filters}}', '{{items}}',
        k('Notice', { tone: 'warning', title: 'Поиск по смыслу и на другом языке временно недоступен',
          description: 'Сервис AI не ответил. Ниже только точные совпадения. Повтор выполнит тот же запрос в этом пространстве.' },
        k('Button', { variant: 'secondary', icon: 'refresh' }, 'Повторить'))),
    }, { query: 'короткий отдых', count: 3, filters: filters([3, 1, 1, 0, 1, 0, 0]), items: [page03, ses13, aud13] }),

    phoneBoard('DS-Search-Phone-Filtered', 'Поиск · телефон, ничего не найдено с фильтром', 844, {
      bar, body: field('привал у ворот') + section(k('SearchSummary', { layout: 'phone', query: 'привал у ворот', count: '{{four}}', shown: '{{zero}}' })
        + k('SearchFilters', { layout: 'phone', items: '{{filters}}' })
        + k('EmptyState', { icon: 'filter', title: 'В аудиозаписях ничего не найдено', description: 'По запросу «привал у ворот» есть 4 результата других типов.' },
          k('Button', {}, 'Показать все типы'))),
    }, { four: 4, zero: 0, filters: filters([4, 1, 2, 0, 0, 0, 1], 'Аудиозаписи') }),
  ];
}
