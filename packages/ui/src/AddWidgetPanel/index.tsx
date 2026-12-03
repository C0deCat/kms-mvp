import * as React from 'react';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { AddWidgetPanelProps } from '../types';

export var WIDGET_KINDS = [
  {
    name: 'Представление базы',
    desc: 'Таблица из базы со своим фильтром, сортировкой и числом строк.',
    icon: 'database',
  },
  {
    name: 'Первая запись',
    desc: 'Одна запись из представления: свойства и действия. Например, ближайшая сессия.',
    icon: 'card',
  },
  {
    name: 'Недавние материалы',
    desc: 'Все недавние, только ваши или выбранных типов.',
    icon: 'clock',
  },
  {
    name: 'Предпросмотр страницы',
    desc: 'Начало выбранной страницы со ссылкой на неё.',
    icon: 'page',
  },
  {
    name: 'Закреплённые ссылки',
    desc: 'Страницы, базы, доски и файлы, к которым нужен быстрый доступ.',
    icon: 'pin',
  },
];

export const widgetKinds = WIDGET_KINDS;

export function AddWidgetPanel(props: AddWidgetPanelProps) {
  var id = React.useId ? React.useId() : 'kms-add';
  return (
    <section className={'kms-addpanel'} aria-labelledby={id}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div className={'kms-widget__titles'}>
          <h3 id={id} className={'kms-widget__title'}>
            {'Добавить виджет'}
          </h3>
          <span className={'kms-widget__sub'}>
            {
              'Новый виджет встанет в конец главной. Название, источник и вид задаются в его параметрах.'
            }
          </span>
        </div>
        <Button
          variant={'ghost'}
          icon={'close'}
          iconOnly={true}
          ariaLabel={'Скрыть список виджетов'}
        />
      </div>
      <ul className={'kms-addpanel__list'}>
        {(props.items || WIDGET_KINDS).map(function (k) {
          return (
            <li key={k.name}>
              <button type={'button'} className={'kms-addpanel__item'}>
                <Icon name={k.icon} size={20} color={'var(--navy)'} strokeWidth={1.5} />
                <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: 15, fontWeight: 500 }}>{k.name}</span>
                  <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>{k.desc}</span>
                </span>
                <Icon name={'plus'} color={'var(--navy)'} strokeWidth={1.7} />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
