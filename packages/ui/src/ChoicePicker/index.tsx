import * as React from 'react';
import { h, cx } from '../lib/react';
import { Icon } from '../Icon/index';
import { Select } from '../Select/index';
import type { ChoicePickerProps, ChoiceOption, ChoiceTone } from '../types';

const palette: [ChoiceTone, string][] = [
  ['neutral', 'Серый'],
  ['info', 'Синий'],
  ['success', 'Зелёный'],
  ['amber', 'Жёлтый'],
  ['danger', 'Коралловый'],
  ['sand', 'Песочный'],
];

export function ChoicePicker({
  label,
  options,
  value,
  multiple,
  onChange,
  onConfigure,
  onDismiss,
  canCreate = true,
  placeholder = 'Найти или создать…',
  autoFocus = true,
  validate,
}: ChoicePickerProps) {
  const input = React.useRef<HTMLInputElement>(null);
  const root = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  const [query, setQuery] = React.useState('');
  const [cursor, setCursor] = React.useState(0);
  const [menu, setMenu] = React.useState<string>();
  const [drag, setDrag] = React.useState<string>();
  const [target, setTarget] = React.useState<string>();
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');
  const typed = query.trim();
  const normalized = typed.toLocaleLowerCase();
  const matches = options.filter((o) => o.label.toLocaleLowerCase().includes(normalized));
  const exact = matches.find((o) => o.label.toLocaleLowerCase() === normalized);
  const visible = exact ? [exact, ...matches.filter((option) => option !== exact)] : matches;
  const invalid = typed && !exact && canCreate ? validate?.(typed) : undefined;
  const create = !!typed && canCreate && !invalid && !exact;
  const count = visible.length + Number(create);
  const active = Math.max(0, Math.min(cursor, count - 1));
  const configurable = !!onConfigure && !typed;
  function filter(text: string) {
    setQuery(text);
    setCursor(0);
    setMenu(undefined);
    setError('');
  }
  React.useEffect(() => {
    root.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active, query]);
  async function run(action: () => void | Promise<void>, close = false) {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      await action();
      filter('');
      if (close) onDismiss?.();
      else input.current?.focus();
    } catch {
      setError('Не удалось сохранить. Повторите попытку.');
    } finally {
      setBusy(false);
    }
  }
  function choose(name: string, remove = false) {
    const next =
      remove || (multiple && value.includes(name))
        ? value.filter((v) => v !== name)
        : multiple
          ? [...value, name]
          : [name];
    void run(() => onChange(next), !multiple && !remove);
  }
  function move(from: string, to: number) {
    const index = options.findIndex((o) => o.label === from);
    if (!onConfigure || index < 0 || to < 0 || to >= options.length || to === index) return;
    const next = options.slice();
    next.splice(to, 0, ...next.splice(index, 1));
    const grip = root.current?.querySelector<HTMLButtonElement>('.kms-choice__grip:focus');
    void run(() => onConfigure(next)).then(() => grip?.focus());
  }
  function color(option: ChoiceOption, tone: ChoiceTone) {
    if (onConfigure)
      void run(() =>
        onConfigure(options.map((o) => (o.label === option.label ? { ...o, tone } : o))),
      );
  }
  return (
    <div
      ref={root}
      className="kms-choice"
      aria-busy={busy}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
          event.preventDefault();
          event.stopPropagation();
          if (menu) {
            setMenu(undefined);
            input.current?.focus();
          } else if (!busy) onDismiss?.();
        }
      }}
    >
      <div
        className="kms-choice__input"
        onClick={(event) => {
          if (event.target === event.currentTarget) input.current?.focus();
        }}
      >
        {value.map((name) => (
          <Select key={name} tone={options.find((o) => o.label === name)?.tone}>
            <span>{name}</span>
            <button
              type="button"
              disabled={busy}
              aria-label={'Убрать «' + name + '»'}
              onClick={() => choose(name, true)}
            >
              <Icon name="close" size={14} />
            </button>
          </Select>
        ))}
        <input
          ref={input}
          aria-label={label}
          autoFocus={autoFocus}
          value={query}
          maxLength={80}
          placeholder={value.length ? '' : canCreate ? placeholder : 'Найти вариант…'}
          autoComplete="off"
          readOnly={busy}
          aria-controls={id}
          aria-describedby={id + '-hint'}
          onChange={(event) => filter(event.target.value)}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing || busy) return;
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault();
              if (count) setCursor((active + (event.key === 'ArrowDown' ? 1 : -1) + count) % count);
            } else if (event.key === 'Enter') {
              event.preventDefault();
              if (create && active === 0) choose(typed);
              else {
                const option = visible[active - Number(create)];
                if (option) choose(option.label);
              }
            } else if (event.key === 'Backspace' && !query && value.length) {
              event.preventDefault();
              choose(value[value.length - 1], true);
            }
          }}
        />
      </div>
      <div className="kms-choice__hint" id={id + '-hint'}>
        {invalid || (canCreate ? 'Выберите или создайте вариант' : 'Выберите вариант')}
      </div>
      <span className="kms-choice__announcement" aria-live="polite" aria-atomic="true">
        {create && active === 0
          ? 'Создать «' + typed + '»'
          : visible[active - Number(create)]?.label}
      </span>
      <div className="kms-choice__list" role="group" aria-label="Варианты" id={id}>
        {create && (
          <button
            className="kms-choice__new"
            type="button"
            disabled={busy}
            data-active={active === 0}
            onMouseMove={() => setCursor(0)}
            onClick={() => choose(typed)}
          >
            Создать <Select>{typed}</Select>
          </button>
        )}
        {visible.map((option, i) => {
          const name = option.label;
          const selected = value.includes(name);
          const expanded = menu === name;
          return (
            <div key={name} className="kms-choice__item">
              <div
                className={cx('kms-choice__row', target === name && 'kms-choice__row--target')}
                data-active={active === i + Number(create)}
                onMouseMove={() => setCursor(i + Number(create))}
                onDragOver={(e) => {
                  if (drag) {
                    e.preventDefault();
                    setTarget(name);
                  }
                }}
                onDrop={(e) => {
                  if (drag) {
                    e.preventDefault();
                    move(drag, i);
                    setDrag(undefined);
                    setTarget(undefined);
                  }
                }}
              >
                {configurable && (
                  <button
                    type="button"
                    className="kms-choice__grip"
                    draggable={!busy}
                    title="Перетащите или используйте стрелки вверх и вниз"
                    aria-label={'Переместить «' + name + '»'}
                    onClick={() => setMenu(expanded ? undefined : name)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                        e.preventDefault();
                        move(name, i + (e.key === 'ArrowUp' ? -1 : 1));
                      }
                    }}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', name);
                      e.dataTransfer.effectAllowed = 'move';
                      setDrag(name);
                      setMenu(undefined);
                    }}
                    onDragEnd={() => {
                      setDrag(undefined);
                      setTarget(undefined);
                    }}
                  >
                    <Icon name="grip" size={16} />
                  </button>
                )}
                <button
                  className="kms-choice__option"
                  disabled={busy}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => choose(name)}
                >
                  <Select tone={option.tone}>{name}</Select>
                  {selected && <Icon name="check" size={15} />}
                </button>
                {configurable && (
                  <button
                    type="button"
                    className="kms-choice__more"
                    aria-label={'Настроить «' + name + '»'}
                    aria-expanded={expanded}
                    onClick={() => setMenu(expanded ? undefined : name)}
                  >
                    <Icon name="dots" size={17} />
                  </button>
                )}
              </div>
              {expanded && (
                <div
                  className="kms-choice__settings"
                  role="group"
                  aria-label={'Цвет и порядок · ' + name}
                >
                  <div className="kms-choice__colors">
                    {palette.map(([tone, title]) => (
                      <button
                        key={tone}
                        type="button"
                        title={title}
                        aria-label={title}
                        aria-pressed={tone === (option.tone ?? 'neutral')}
                        onClick={() => color(option, tone)}
                      >
                        <Select tone={tone}>
                          {tone === (option.tone ?? 'neutral') && <Icon name="check" size={14} />}
                        </Select>
                      </button>
                    ))}
                  </div>
                  <button type="button" disabled={!i} onClick={() => move(name, i - 1)}>
                    Выше
                  </button>
                  <button
                    type="button"
                    disabled={i === visible.length - 1}
                    onClick={() => move(name, i + 1)}
                  >
                    Ниже
                  </button>
                </div>
              )}
            </div>
          );
        })}
        {!count && !invalid && (
          <div className="kms-choice__hint">
            {typed ? 'Нет подходящих вариантов' : 'Пока нет вариантов'}
          </div>
        )}
      </div>
      {error && <div role="alert">{error}</div>}
    </div>
  );
}
