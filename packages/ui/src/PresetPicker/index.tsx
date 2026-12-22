import * as React from 'react';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { PresetOption, PresetPickerProps } from '../types';

/** The search field appears from this many options. */
const SEARCH_FROM = 8;

/**
 * One line with the chosen preset, and a list with descriptions that holds any number of them (ADR 0085).
 * Options without a group are pinned: they come first and stay visible while searching.
 * On a phone the trigger leads to a BottomSheet that holds the same picker with `layout="sheet"`.
 */
export function PresetPicker(props: PresetPickerProps) {
  const id = React.useId();
  const root = React.useRef<HTMLDivElement>(null);
  const trigger = React.useRef<HTMLElement>(null);
  const popup = React.useRef<HTMLDivElement>(null);
  const sheet = props.layout === 'sheet';
  const elsewhere = !!props.openHref || !!props.onOpen;
  const [open, setOpen] = React.useState(!!props.open || sheet);
  const [query, setQuery] = React.useState('');
  const [own, setOwn] = React.useState(props.value);
  const value = props.onChange ? props.value : own;
  const selected = props.options.find((option) => option.value === value);
  const typed = query.trim().toLocaleLowerCase();
  const matches = props.options.filter(
    (option) =>
      option.group &&
      (option.title + ' ' + (option.description || '')).toLocaleLowerCase().includes(typed),
  );
  const groups = [...new Set(matches.map((option) => option.group))];
  const visible = [
    ...props.options.filter((option) => !option.group),
    ...groups.flatMap((group) => matches.filter((option) => option.group === group)),
  ];
  const [active, setActive] = React.useState(props.value);
  const index = Math.max(
    0,
    visible.findIndex((option) => option.value === active),
  );
  const searchable = props.options.length >= SEARCH_FROM;
  const optionId = (option?: PresetOption) => (option ? id + '-o-' + option.value : undefined);

  function show() {
    setQuery('');
    setActive(value);
    setOpen(true);
    requestAnimationFrame(() =>
      popup.current?.querySelector<HTMLElement>('input, [role="listbox"]')?.focus(),
    );
  }
  function hide() {
    if (sheet) return;
    setOpen(false);
    trigger.current?.focus();
  }
  function choose(option?: PresetOption) {
    if (!option) return;
    setOwn(option.value);
    props.onChange?.(option.value);
    hide();
  }
  function search(text: string) {
    setQuery(text);
    const q = text.trim().toLocaleLowerCase();
    const first = props.options.find(
      (option) =>
        option.group &&
        (option.title + ' ' + (option.description || '')).toLocaleLowerCase().includes(q),
    );
    setActive(first?.value);
  }
  // Scrolls the list only, never the page behind it.
  React.useEffect(() => {
    const option = popup.current?.querySelector<HTMLElement>('[data-active="true"]');
    const box = option?.closest<HTMLElement>(sheet ? '.kms-sheet__body' : '.kms-preset__list');
    if (!open || !option || !box) return;
    const row = option.getBoundingClientRect();
    const view = box.getBoundingClientRect();
    if (row.top < view.top) box.scrollTop -= view.top - row.top;
    else if (row.bottom > view.bottom) box.scrollTop += row.bottom - view.bottom;
  }, [open, active, sheet]);

  React.useEffect(() => {
    if (!open || sheet) return;
    const outside = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', outside);
    return () => document.removeEventListener('mousedown', outside);
  }, [open, sheet]);

  const keys = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive(visible[(index + step + visible.length) % visible.length]?.value);
    } else if (event.key === 'Enter' || (event.key === ' ' && !searchable)) {
      event.preventDefault();
      if (visible[index]?.href) document.getElementById(optionId(visible[index])!)?.click();
      else choose(visible[index]);
    } else if (event.key === 'Escape' && !sheet) {
      event.preventDefault();
      event.stopPropagation();
      hide();
    }
  };
  const row = (option: PresetOption) =>
    h(
      option.href ? 'a' : 'div',
      {
        key: option.value,
        id: optionId(option),
        role: 'option',
        href: option.href,
        tabIndex: option.href ? -1 : undefined,
        'aria-selected': option.value === value,
        'data-active': open && option === visible[index],
        className: 'kms-preset__option',
        onMouseMove: () => setActive(option.value),
        onClick: () => choose(option),
      },
      <span className={'kms-preset__text'}>
        <span className={'kms-preset__title'}>{option.title}</span>
        {option.description ? (
          <span className={'kms-preset__desc'}>{option.description}</span>
        ) : null}
      </span>,
      option.value === value ? <Icon name={'check'} size={16} strokeWidth={1.8} /> : null,
    );
  const list = (
    <>
      {searchable ? (
        <div className={'kms-preset__search'}>
          <Icon name={'search'} size={16} />
          <input
            role={'combobox'}
            aria-label={'Найти пресет'}
            aria-expanded={true}
            aria-controls={id + '-list'}
            aria-autocomplete={'list'}
            aria-activedescendant={optionId(visible[index])}
            autoComplete={'off'}
            placeholder={'Найти пресет…'}
            value={query}
            onChange={(event) => search(event.target.value)}
            onKeyDown={keys}
          />
        </div>
      ) : null}
      <div
        id={id + '-list'}
        role={'listbox'}
        aria-labelledby={sheet ? undefined : id + '-l'}
        aria-label={sheet ? props.label : undefined}
        tabIndex={searchable ? -1 : 0}
        aria-activedescendant={searchable ? undefined : optionId(visible[index])}
        className={'kms-preset__list'}
        onKeyDown={searchable ? undefined : keys}
      >
        {visible.filter((option) => !option.group).map(row)}
        {groups.map((group, i) => (
          <div key={group} role={'group'} aria-labelledby={id + '-g' + i}>
            <div id={id + '-g' + i} className={cx('kms-preset__group')}>
              {matches.find((option) => option.group === group)?.module ? (
                <Icon name={'puzzle'} size={14} strokeWidth={1.7} />
              ) : null}
              {group}
            </div>
            {matches.filter((option) => option.group === group).map(row)}
          </div>
        ))}
      </div>
      {typed ? (
        <p role={'status'} className={matches.length ? 'kms-vh' : 'kms-preset__empty'}>
          {matches.length ? 'Найдено: ' + matches.length : 'Готовых пресетов не найдено'}
        </p>
      ) : null}
    </>
  );

  if (sheet)
    return (
      <div ref={popup} className={'kms-preset kms-preset--sheet'}>
        {list}
      </div>
    );
  return (
    <div
      ref={root}
      className={'kms-field kms-preset'}
      onBlur={(event) => {
        if (event.relatedTarget && !root.current?.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <span id={id + '-l'} className={'kms-field__label'}>
        {props.label}
      </span>
      {h(
        props.openHref ? 'a' : 'button',
        {
          ref: trigger,
          type: props.openHref ? undefined : 'button',
          href: props.openHref,
          className: 'kms-preset__trigger',
          'aria-haspopup': elsewhere ? 'dialog' : 'listbox',
          'aria-expanded': elsewhere ? undefined : open,
          'aria-labelledby': id + '-l ' + id + '-v',
          'aria-describedby': selected?.description ? id + '-d' : undefined,
          onClick: () => (elsewhere ? props.onOpen?.() : open ? hide() : show()),
          onKeyDown: (event: React.KeyboardEvent) => {
            if (!elsewhere && !open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
              event.preventDefault();
              show();
            }
          },
        },
        <span className={'kms-preset__text'}>
          <span id={id + '-v'} className={'kms-preset__title'}>
            {selected?.title || 'Выберите пресет'}
          </span>
          {selected?.description ? (
            <span id={id + '-d'} className={'kms-preset__desc'}>
              {selected.description}
            </span>
          ) : null}
        </span>,
        <Icon name={'chevronDown'} size={16} strokeWidth={1.8} />,
      )}
      {open ? (
        <div ref={popup} className={'kms-preset__popup'}>
          {list}
        </div>
      ) : null}
    </div>
  );
}
