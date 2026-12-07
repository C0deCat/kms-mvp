import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '@kms/ui';

export type Choice = {
  id: string;
  label: string;
  icon?: string;
  group?: string;
  hint?: string;
};
export function Picker({
  label,
  options,
  empty,
  accept,
  close,
  spaceCloses,
  insertMenu,
  onQuery,
  onClear,
}: {
  label: string;
  options: Choice[];
  empty: string;
  accept: (id: string) => void;
  close: (value: string) => void;
  spaceCloses?: boolean;
  insertMenu?: boolean;
  /** Mirrors the typed query, so the editor can show it after the slash in the block. */
  onQuery?: (query: string) => void;
  /** Backspace in an empty query deletes the trigger character and closes the menu. */
  onClear?: () => void;
}) {
  const [query, setQuery] = useState('');
  const [selection, setSelection] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useId();
  const available = options.filter((item) =>
    [item.label, item.hint, item.group].some((text) =>
      text?.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
    ),
  );
  const active = available[selection];
  const groups = new Map<string | undefined, { item: Choice; index: number }[]>();
  available.forEach((item, index) => {
    const group = groups.get(item.group) ?? [];
    group.push({ item, index });
    groups.set(item.group, group);
  });
  useEffect(() => {
    input.current?.focus();
  }, []);
  useEffect(() => {
    if (active)
      document.getElementById(list + '-' + active.id)?.scrollIntoView({ block: 'nearest' });
  }, [active, list]);

  function option(item: Choice, index: number) {
    return (
      <div
        key={item.id}
        role="option"
        id={list + '-' + item.id}
        aria-selected={index === selection}
      >
        <button
          type="button"
          tabIndex={-1}
          className="kms-menuitem"
          onClick={() => accept(item.id)}
          onMouseEnter={() => setSelection(index)}
        >
          {item.icon && <Icon name={item.icon} size={insertMenu ? 20 : 17} />}
          <span>
            <span className="kms-menuitem__title">{item.label}</span>
            {item.hint && <span className="kms-menuitem__hint">{item.hint}</span>}
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className={'kms-menu note-picker' + (insertMenu ? ' kms-insert note-picker--insert' : '')}>
      <input
        className="note-input"
        ref={input}
        role="combobox"
        aria-label={label}
        aria-expanded="true"
        aria-controls={list}
        aria-autocomplete="list"
        aria-activedescendant={active ? list + '-' + active.id : undefined}
        placeholder={insertMenu ? '/ Выберите тип блока или продолжайте печатать' : label}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          onQuery?.(event.target.value);
          setSelection(0);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Backspace' && !query && onClear) {
            event.preventDefault();
            onClear();
          } else if (event.key === 'Escape' || (spaceCloses && event.key === ' ' && !active)) {
            event.preventDefault();
            close(query + (event.key === ' ' ? ' ' : ''));
          } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            const direction = event.key === 'ArrowDown' ? 1 : -1;
            if (available.length)
              setSelection((selection + direction + available.length) % available.length);
          } else if (event.key === 'Enter' && active) {
            event.preventDefault();
            accept(active.id);
          }
        }}
      />
      <div className="note-picker-options" role="listbox" id={list} aria-label={label}>
        {[...groups].map(([group, entries]) =>
          group ? (
            <div key={group} role="group" aria-label={group}>
              <p className="kms-insert__group" aria-hidden="true">
                {group}
              </p>
              {entries.map(({ item, index }) => option(item, index))}
            </div>
          ) : (
            entries.map(({ item, index }) => option(item, index))
          ),
        )}
      </div>
      {!available.length && (
        <p className="kms-note" role="status">
          {empty}
        </p>
      )}
      {insertMenu && <p className="kms-menu__foot">↑ ↓ выбрать · Enter вставить · Esc закрыть</p>}
    </div>
  );
}
