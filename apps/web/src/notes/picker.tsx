import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '@kms/ui';

export type Choice = { id: string; label: string; icon?: string };
export function Picker({
  label,
  options,
  empty,
  accept,
  close,
  spaceCloses,
}: {
  label: string;
  options: Choice[];
  empty: string;
  accept: (id: string) => void;
  close: (value: string) => void;
  spaceCloses?: boolean;
}) {
  const [query, setQuery] = useState('');
  const [selection, setSelection] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useId();
  const available = options.filter((item) =>
    item.label.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
  );
  const active = available[selection];
  useEffect(() => {
    input.current?.focus();
  }, []);
  return (
    <div className="kms-menu note-picker">
      <input
        className="note-input"
        ref={input}
        role="combobox"
        aria-label={label}
        aria-expanded="true"
        aria-controls={list}
        aria-autocomplete="list"
        aria-activedescendant={active ? list + '-' + active.id : undefined}
        placeholder={label}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setSelection(0);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' || (spaceCloses && event.key === ' ' && !active)) {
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
      <ul role="listbox" id={list} aria-label={label}>
        {available.map((item, index) => (
          <li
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
              {item.icon && <Icon name={item.icon} size={17} />}
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      {!available.length && (
        <p className="kms-note" role="status">
          {empty}
        </p>
      )}
    </div>
  );
}
