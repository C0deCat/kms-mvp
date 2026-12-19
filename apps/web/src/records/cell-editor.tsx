import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Button, ChoicePicker, type ChoiceOption } from '@kms/ui';
import { choiceValues, propertyChoices, recordValue, type Column, type RecordRow } from './model';

export function CellEditor({
  row,
  column,
  records,
  save,
  configure,
  children,
}: {
  row: RecordRow;
  column: Column;
  records: RecordRow[];
  save: (next: RecordRow, previous: RecordRow) => Promise<void>;
  configure?: (options: ChoiceOption[]) => Promise<void>;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const multiple = column.id === 'tags' || column.definition?.type === 'multi';
  const date = column.icon === 'calendar';
  const value = recordValue(row, column.id);
  const label = column.label + ' · ' + row.title;

  function begin() {
    if (date) setDraft(value);
    setError('');
    setOpen(true);
  }

  useLayoutEffect(() => {
    const panel = dialog.current;
    const button = trigger.current;
    if (!open || !panel || !button) return;
    panel.showModal();
    panel.querySelector('input')?.focus();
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

  async function commit() {
    setBusy(true);
    try {
      if (value !== draft)
        await save({ ...row, values: { ...row.values, [column.id]: draft } }, row);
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
          {!date ? (
            <ChoicePicker
              label={column.label}
              multiple={multiple}
              value={choiceValues(row, column.id)}
              options={propertyChoices(row, column.id, records)}
              validate={(text) =>
                (multiple || column.definition) && text.includes(',')
                  ? 'Введите одну метку без запятой'
                  : undefined
              }
              onDismiss={() => dialog.current?.close()}
              onConfigure={configure}
              onChange={async (labels) => {
                const next = labels.join(', ');
                if (next !== value)
                  await save({ ...row, values: { ...row.values, [column.id]: next } }, row);
              }}
            />
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!busy) void commit();
              }}
            >
              <strong>{column.label}</strong>
              <input
                type="date"
                aria-label={column.label}
                value={draft}
                disabled={busy}
                onChange={(event) => setDraft(event.target.value)}
              />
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
          )}
        </dialog>
      )}
    </>
  );
}
