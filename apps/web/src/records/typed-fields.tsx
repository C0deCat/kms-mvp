import { useState, useEffect, useRef } from 'react';
import { CellEditor } from './cell-editor';
import { createPortal } from 'react-dom';
import { Button, Field, Dialog } from '@kms/ui';
import type { RecordProperty as Property, FieldResources, Workspace } from '@kms/contracts';
import type { RecordRow } from './model';
import { computed, invalid, labels, modes, operations, readable, splitValues } from './properties';

export function Definition({
  value: p,
  set,
  resources,
  workspace,
  existing,
}: {
  value: Property;
  set: (p: Property) => void;
  resources: FieldResources;
  workspace: Workspace;
  existing: boolean;
}) {
  const relations = resources.fields.filter(
    (f) => f.database === p.database && f.type === 'relation',
  );
  const target = p.type === 'relation' ? p.target : relations.find((f) => f.id === p.via)?.target;
  const fields = resources.fields.filter(
    (f) => f.database === target && !['relation', 'rollup'].includes(f.type),
  );
  const options = [
    { value: 'title', label: 'Название' },
    ...fields.map((f) => ({ value: f.id, label: f.label })),
  ];
  const databases = workspace.materials.filter(
    (m) => m.category === 'databases' && m.id !== 'sessions',
  );
  return (
    <>
      <Field
        label="Тип свойства"
        controlled
        kind="select"
        value={p.type}
        disabled={existing}
        options={Object.entries(labels).map(([value, label]) => ({
          value,
          label,
        }))}
        onChange={(e) =>
          set({
            id: p.id,
            label: p.label,
            database: p.database,
            type: e.target.value as Property['type'],
            ...(e.target.value === 'relation' ? { target: p.database, field: 'title' } : {}),
            ...(e.target.value === 'rollup'
              ? { via: relations[0]?.id, field: 'title', operation: 'count' }
              : {}),
          })
        }
      />
      {p.type === 'relation' && (
        <>
          <Field
            label="База данных"
            controlled
            kind="select"
            disabled={existing}
            value={p.target}
            options={databases.map((m) => ({ value: m.id, label: m.title }))}
            onChange={(e) => set({ ...p, target: e.target.value, field: 'title' })}
          />
          <label>
            <input
              type="checkbox"
              checked={!!p.reverse}
              onChange={(e) => set({ ...p, reverse: e.target.checked })}
            />{' '}
            Показывать обратную связь
          </label>
        </>
      )}
      {p.type === 'rollup' &&
        (relations.length ? (
          <Field
            label="Связь"
            controlled
            kind="select"
            value={p.via}
            options={relations.map((f) => ({ value: f.id, label: f.label }))}
            onChange={(e) =>
              set({
                ...p,
                via: e.target.value,
                field: 'title',
                operation: 'count',
              })
            }
          />
        ) : (
          <p className="kms-note">Сначала создайте связь с записями.</p>
        ))}
      {target && (
        <Field
          label={p.type === 'relation' ? 'Показывать в ссылке' : 'Свойство записей'}
          controlled
          kind="select"
          value={p.field}
          options={options}
          onChange={(e) =>
            set({
              ...p,
              field: e.target.value,
              operation: p.type === 'rollup' ? 'count' : undefined,
            })
          }
        />
      )}
      {p.type === 'rollup' && target && (
        <Field
          label="Вычисление"
          controlled
          kind="select"
          value={p.operation}
          options={modes(fields.find((f) => f.id === p.field)?.type).map((value) => ({
            value,
            label: operations[value as keyof typeof operations],
          }))}
          onChange={(e) => set({ ...p, operation: e.target.value as Property['operation'] })}
        />
      )}
    </>
  );
}

export function TypedCell({
  p,
  row,
  rows,
  r,
  href,
  save,
  configure,
}: {
  p: Property;
  row: RecordRow;
  rows: RecordRow[];
  r: FieldResources;
  href: (r: RecordRow) => string;
  configure?: (options: import('@kms/ui').ChoiceOption[]) => Promise<void>;
  save?: (next: RecordRow, prev: RecordRow) => Promise<void>;
}) {
  const current = row.values?.[p.id] ?? '';
  const [draft, set] = useState<string>();
  const [error, fail] = useState('');
  const [busy, pending] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const open = draft !== undefined;
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);
  const selected = splitValues(draft);
  const candidates = p.type === 'files' ? r.files : rows.filter((x) => x.database === p.target);
  const relation = p.type === 'relation';
  const display = r.fields.find((f) => f.id === p.field);
  async function commit() {
    if (dialog.current?.querySelector('input')?.validity.badInput) {
      fail('Введите дату полностью');
      return;
    }
    const value = draft?.trim() ?? '';
    const problem = invalid(p, value, r, rows);
    if (problem) {
      fail(problem);
      return;
    }
    pending(true);
    try {
      await save?.({ ...row, values: { ...row.values, [p.id]: value } }, row);
      set(undefined);
    } catch {
      fail('Не удалось сохранить. Проверьте значение и повторите.');
    } finally {
      pending(false);
    }
  }
  const text = readable(p, current, r);
  if (save && ['select', 'multi'].includes(p.type))
    return (
      <CellEditor
        column={{ id: p.id, label: p.label, definition: p }}
        row={row}
        records={rows}
        save={save}
        configure={configure}
      >
        {text || '—'}
      </CellEditor>
    );
  const links = relation ? rows.filter((x) => splitValues(current).includes(x.id)) : [];
  return (
    <>
      {links.map((x) => (
        <a key={x.id} className="record-chip" href={href(x)}>
          {x.title}
          {display && x.values?.[display.id]
            ? ' · ' + readable(display, x.values[display.id], r)
            : ''}
        </a>
      ))}
      {save && !computed(p) ? (
        <button
          type="button"
          className="record-value"
          aria-label={p.label + ' · ' + row.title}
          onClick={() => {
            set(current);
            fail('');
          }}
        >
          {relation ? '+' : text || '—'}
        </button>
      ) : (
        !relation &&
        (['created', 'edited'].includes(p.type) && current ? (
          <time dateTime={current} data-timestamp={p.type}>
            {text}
          </time>
        ) : (
          <span data-rollup={p.type === 'rollup' ? p.operation : undefined}>{text}</span>
        ))
      )}
      {open &&
        createPortal(
          <dialog
            role="presentation"
            className="record-value-dialog"
            ref={dialog}
            aria-label={p.label}
            onCancel={(event) => {
              event.preventDefault();
              if (!busy) set(undefined);
            }}
          >
            <Dialog
              title={p.label}
              description={row.title}
              scrim={false}
              onOpenChange={() => {
                if (!busy) set(undefined);
              }}
              actions={
                <>
                  <Button variant="secondary" disabled={busy} onClick={() => set(undefined)}>
                    Отмена
                  </Button>
                  <Button disabled={busy} onClick={() => void commit()}>
                    Сохранить
                  </Button>
                </>
              }
            >
              {relation || p.type === 'files' ? (
                <div className="record-options">
                  {!candidates.length && <p>Нет доступных {relation ? 'записей' : 'файлов'}</p>}
                  {candidates.map((x) => (
                    <label key={x.id}>
                      <input
                        type="checkbox"
                        checked={selected.includes(x.id)}
                        onChange={(e) =>
                          set(
                            (e.target.checked
                              ? [...selected, x.id]
                              : selected.filter((id) => id !== x.id)
                            ).join(','),
                          )
                        }
                      />{' '}
                      {x.title}
                    </label>
                  ))}
                </div>
              ) : p.type === 'person' ? (
                <Field
                  controlled
                  label="Участник"
                  kind="select"
                  value={draft}
                  options={[
                    { value: '', label: 'Не выбран' },
                    ...r.people.map((a) => ({ value: a.id, label: a.title })),
                  ]}
                  onChange={(e) => set(e.target.value)}
                />
              ) : p.type === 'checkbox' ? (
                <label>
                  <input
                    type="checkbox"
                    checked={draft === 'true'}
                    onChange={(e) => set(String(e.target.checked))}
                  />{' '}
                  {p.label}
                </label>
              ) : (
                <label>
                  {labels[p.type]}
                  <input
                    className="record-input"
                    maxLength={1000}
                    type={p.type === 'date' ? 'date' : 'text'}
                    value={draft}
                    onChange={(e) => set(e.target.value)}
                  />
                </label>
              )}
              {error && <p role="alert">{error}</p>}
            </Dialog>
          </dialog>,
          document.body,
        )}
    </>
  );
}
