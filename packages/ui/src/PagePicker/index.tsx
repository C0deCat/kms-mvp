import * as React from 'react';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { PagePickerProps } from '../types';

// Picks a page to link a file to. Pages the member cannot edit are listed disabled with the reason.
export function PagePicker(props: PagePickerProps) {
  var id = React.useId ? React.useId() : 'kms-pp';
  var items = props.items || [];
  var phone = props.layout === 'phone';
  var focused = props.focused === undefined ? (phone ? -1 : 0) : props.focused;
  return (
    <div className={cx('kms-menu kms-picker', phone && 'kms-menu--sheet')} style={props.style}>
      <label htmlFor={id} className={'kms-picker__label'}>
        {props.label || 'Привязать к странице'}
      </label>
      <input
        id={id}
        className={'kms-access__input'}
        role={'combobox'}
        aria-expanded={'true'}
        aria-controls={items.length ? id + '-l' : undefined}
        aria-activedescendant={items[focused] ? id + '-o' + focused : undefined}
        ref={props.inputRef}
        value={props.onQueryChange ? props.query : undefined}
        defaultValue={props.onQueryChange ? undefined : props.query}
        onChange={props.onQueryChange ? (event) => props.onQueryChange?.(event.target.value) : undefined}
        onKeyDown={props.onSelect ? (event) => {
          if (event.key === 'Enter' && items[focused] && !items[focused].disabled) {
            event.preventDefault();
            props.onSelect?.(focused);
          }
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            const step = event.key === 'ArrowDown' ? 1 : -1;
            props.onFocusOption?.(Math.max(0, Math.min(items.length - 1, focused + step)));
          }
        } : undefined}
        placeholder={props.placeholder || 'Название страницы'}
      />
      {items.length ? (
        <ul
          id={id + '-l'}
          role={'listbox'}
          aria-label={props.resultsLabel || 'Страницы'}
          className={'kms-picker__list'}
        >
          {items.map(function (it, i) {
            var href = phone && !it.disabled ? it.href : undefined;
            var content = [
              <Icon
                key={'icon'}
                name={it.icon || 'page'}
                size={18}
                color={it.disabled ? 'var(--ink-muted)' : 'var(--navy)'}
                strokeWidth={1.5}
              />,
              <span key={'label'}>
                <span className={'kms-menuitem__title'}>{it.title}</span>
                {it.path || it.note ? (
                  <span className={'kms-menuitem__hint'}>{it.note || it.path}</span>
                ) : null}
              </span>,
            ];
            var option = {
              id: id + '-o' + i,
              role: 'option',
              'aria-selected': String(i === focused),
              'aria-disabled': it.disabled ? 'true' : undefined,
              className: cx('kms-menuitem', it.disabled && 'kms-picker__off'),
              'data-focused': i === focused ? 'true' : undefined,
              onClick: props.onSelect && !it.disabled ? () => props.onSelect?.(i) : undefined,
            };
            return href ? (
              <li key={i} role={'presentation'}>
                {h('a', Object.assign({ href: href }, option), content)}
              </li>
            ) : (
              h('li', Object.assign({ key: i }, option), content)
            );
          })}
        </ul>
      ) : (
        <p className={'kms-note'} style={{ padding: '8px 4px' }}>
          {props.emptyText || 'Нет страниц с таким названием.'}
        </p>
      )}
      {props.note ? <p className={'kms-menu__foot'}>{props.note}</p> : null}
    </div>
  );
}
