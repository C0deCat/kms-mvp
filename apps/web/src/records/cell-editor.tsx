import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '@kms/ui';
import { recordValue, type Column, type RecordRow } from './model';

function labels(value: string, multiple: boolean) {
  return (multiple ? value.split(',') : [value]).map((item) => item.trim()).filter(Boolean);
}

export function CellEditor({
  row,
  column,
  records,
  save,
  children,
}: {
  row: RecordRow;
  column: Column;
  records: RecordRow[];
  save: (next: RecordRow, previous: RecordRow) => Promise<void>;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [choices, setChoices] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const multiple = column.id === 'tags';
  const date = column.icon === 'calendar';
  const value = recordValue(row, column.id);
  const label = column.label + ' · ' + row.title;

  function begin() {
    setSelected(labels(value, multiple));
    setDraft(date ? value : '');
    setError('');
    if (!date) {
      const options = records.flatMap((record) => [
        ...(record.choices?.[column.id] ?? []),
        ...labels(recordValue(record, column.id), multiple),
      ]);
      setChoices([...new Set(options)]);
    }
    setOpen(true);
  }

  useLayoutEffect(() => {
    const panel = dialog.current;
    const button = trigger.current;
    if (!open || !panel || !button) return;
    panel.showModal();
    function place() {
      if (!panel || !button) return;
      const rect = button.getBoundingClientRect();
      panel.style.left =
        Math.max(8, Math.min(rect.left, innerWidth - panel.offsetWidth - 8)) + 'px';
      const top = rect.bottom + 6;
      panel.style.top =
        Math.max(
          8,
          top + panel.offsetHeight < innerHeight - 8 ? top : rect.top - panel.offsetHeight - 6,
        ) + 'px';
    }
    const observer = new ResizeObserver(place);
    observer.observe(panel);
    window.addEventListener('resize', place);
    place();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', place);
    };
  }, [open]);

  function add() {
    const text = draft.trim();
    if (!text) return;
    const existing = choices.find((item) => item.toLocaleLowerCase() === text.toLocaleLowerCase());
    const option = existing ?? text;
    if (!existing) setChoices([...choices, option]);
    setSelected(multiple ? [...new Set([...selected, option])] : [option]);
    setDraft('');
    setError('');
  }

  async function commit() {
    const typed = draft.trim();
    const pending =
      choices.find((item) => item.toLocaleLowerCase() === typed.toLocaleLowerCase()) ?? typed;
    const final = !typed ? selected : multiple ? [...new Set([...selected, pending])] : [pending];
    const next = date ? draft : final.join(', ');
    if (next.length > 1000) {
      setError('Сократите список до 1000 символов.');
      return;
    }
    setBusy(true);
    try {
      if (value !== next) await save({ ...row, values: { ...row.values, [column.id]: next } }, row);
      dialog.current?.close();
    } catch {
      setError('Не удалось сохранить. Повторите попытку.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className="record-cell"
        ref={trigger}
        aria-haspopup="dialog"
        aria-label={label}
        aria-description={value || 'Нет значения'}
        title={value || column.label}
        onClick={begin}
      >
        {children}
      </button>
      {open && (
        <dialog
          ref={dialog}
          className="record-cell-panel"
          aria-label={label}
          onCancel={(event) => {
            if (busy) event.preventDefault();
          }}
          onClose={() => {
            setOpen(false);
            trigger.current?.focus();
          }}
          onClick={(event) => {
            if (!busy && event.target === event.currentTarget) dialog.current?.close();
          }}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (busy) return;
              void commit();
            }}
          >
            <strong>{column.label}</strong>
            {date ? (
              <input
                type="date"
                aria-label={column.label}
                value={draft}
                disabled={busy}
                onChange={(event) => setDraft(event.target.value)}
              />
            ) : (
              <>
                <div className="record-cell-options">
                  {choices.map((option) => (
                    <label key={option}>
                      <input
                        type={multiple ? 'checkbox' : 'radio'}
                        name="choice"
                        disabled={busy}
                        checked={selected.includes(option)}
                        onChange={(event) =>
                          setSelected(
                            !multiple
                              ? [option]
                              : event.target.checked
                                ? [...selected, option]
                                : selected.filter((item) => item !== option),
                          )
                        }
                      />
                      {option}
                    </label>
                  ))}
                </div>
                <div className="record-cell-add">
                  <input
                    type="text"
                    aria-label="Новый вариант"
                    placeholder="Новый вариант"
                    value={draft}
                    disabled={busy}
                    maxLength={80}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' && draft.trim() && !event.nativeEvent.isComposing) {
                        event.preventDefault();
                        if (event.currentTarget.reportValidity()) add();
                      }
                    }}
                    pattern={multiple ? '[^,]*' : undefined}
                    title={multiple ? 'Введите одну метку без запятой' : undefined}
                    onChange={(event) => setDraft(event.target.value)}
                  />
                  <Button
                    size="sm"
                    type="button"
                    disabled={busy || !draft.trim()}
                    onClick={() => {
                      if (dialog.current?.querySelector('form')?.reportValidity()) add();
                    }}
                  >
                    Добавить
                  </Button>
                </div>
              </>
            )}
            {error && <span role="alert">{error}</span>}
            <div className="record-cell-actions">
              <Button
                size="sm"
                variant="ghost"
                disabled={busy}
                onClick={() => dialog.current?.close()}
              >
                Отмена
              </Button>
              <Button size="sm" variant="primary" type="submit" disabled={busy}>
                {busy ? 'Сохранение…' : 'Сохранить'}
              </Button>
            </div>
          </form>
        </dialog>
      )}
    </>
  );
}
