import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { InsertMenuProps } from '../types';

const INSERT_GROUPS: {
  label: string;
  items: { icon: string; title: string; hint?: string; href?: string }[];
}[] = [
  {
    label: 'Текст',
    items: [
      { icon: 'text', title: 'Текст' },
      { icon: 'heading', title: 'Заголовок' },
      { icon: 'list', title: 'Список' },
      { icon: 'listOrdered', title: 'Нумерованный список' },
      {
        icon: 'quote',
        title: 'Цитата',
        hint: 'Вставьте ссылку на фрагмент PDF или статью справочника',
      },
    ],
  },
  {
    label: 'Страницы и данные',
    items: [
      { icon: 'page', title: 'Вложенная страница' },
      { icon: 'link', title: 'Ссылка на страницу', hint: 'Или наберите «@» в тексте' },
      {
        icon: 'database',
        title: 'Связанное представление',
        hint: 'Таблица из базы со своим фильтром',
      },
      { icon: 'paperclip', title: 'Файл', hint: 'Загрузить или выбрать из файлов пространства' },
    ],
  },
];

export function InsertMenu(props: InsertMenuProps) {
  var q = (props.query || '').toLowerCase();
  var focused = props.focused || 0;
  var n = -1;
  var menuGroups = props.recordCards
    ? INSERT_GROUPS.concat([
        {
          label: 'Записи',
          items: [
            { icon: 'card', title: 'Карточка записи', hint: 'Выбрать существующую запись из базы' },
          ],
        },
      ])
    : INSERT_GROUPS;
  // Module blocks come last, in a group named after the module (ADR 0050).
  if (props.moduleBlocks)
    menuGroups = menuGroups.concat([
      {
        label: 'Модуль НРИ',
        items: [
          {
            icon: 'dice',
            title: 'Бросок кубиков',
            hint: 'Бросок по выражению NdM+K с историей',
            href: props.diceHref,
          },
        ],
      },
    ]);
  var groups = menuGroups
    .map(function (g) {
      return {
        label: g.label,
        items: g.items.filter(function (it) {
          return !q || it.title.toLowerCase().indexOf(q) >= 0;
        }),
      };
    })
    .filter(function (g) {
      return g.items.length;
    });
  var phone = props.layout === 'phone';
  return (
    <div
      className={cx('kms-menu kms-insert', phone && 'kms-menu--sheet')}
      style={phone ? undefined : { width: 320 }}
    >
      <p className={'kms-insert__query'}>
        {'/'}
        {props.query ? null : ' '}
        {props.query || (
          <span className={'kms-insert__hint'}>
            {'Выберите тип блока или продолжайте печатать'}
          </span>
        )}
      </p>
      {groups.length ? (
        <div role={'listbox'} aria-label={'Вставить блок'}>
          {groups.map(function (g) {
            return (
              <div key={g.label} role={'group'} aria-label={g.label}>
                <p className={'kms-insert__group'} aria-hidden={'true'}>
                  {g.label}
                </p>
                {g.items.map(function (it) {
                  n++;
                  return h(
                    it.href ? 'a' : 'div',
                    {
                      href: it.href,
                      key: it.title,
                      role: 'option',
                      'aria-selected': String(n === focused),
                      className: 'kms-menuitem',
                      'data-focused': n === focused ? 'true' : undefined,
                    },
                    <Icon name={it.icon} size={20} color={'var(--navy)'} strokeWidth={1.5} />,
                    <span>
                      <span className={'kms-menuitem__title'}>{it.title}</span>
                      {it.hint ? <span className={'kms-menuitem__hint'}>{it.hint}</span> : null}
                    </span>,
                  );
                })}
              </div>
            );
          })}
        </div>
      ) : (
        <p className={'kms-note'} style={{ padding: '8px 10px' }}>
          {'Нет такого блока. Нажмите Esc, чтобы оставить «/» в тексте.'}
        </p>
      )}
      {phone ? null : (
        <p className={'kms-menu__foot'}>{'↑ ↓ выбрать · Enter вставить · Esc закрыть'}</p>
      )}
    </div>
  );
}
