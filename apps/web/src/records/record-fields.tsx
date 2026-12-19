import { TypedCell } from './typed-fields';
import type { FieldResources } from '@kms/contracts';
import { useEffect, useRef, useState } from 'react';
import { Button, Field, PropertyList } from '@kms/ui';
import type { Column, RecordRow } from './model';
import { cellFor, recordValue } from './model';

export function RecordFields({
  resources,
  schemaOwner,
  definitionForm,
  configure,
  row,
  titleLabel = 'Название записи',
  columns,
  records,
  href,
  editable,
  onSave,
  onAdd,
  onSaveState,
  titleChannel,
  onTitle,
}: {
  resources?: FieldResources;
  schemaOwner?: boolean;
  definitionForm?: (cancel: () => void) => React.ReactNode;
  configure?: (
    row: RecordRow,
    id: string,
  ) => (options: import('@kms/ui').ChoiceOption[]) => Promise<void>;
  row: RecordRow;
  titleLabel?: string;
  columns: Column[];
  records: RecordRow[];
  href: (row: RecordRow) => string;
  editable: boolean;
  onSave: (row: RecordRow, previous: RecordRow) => Promise<void>;
  onAdd?: (label: string) => void;
  onSaveState?: (state?: 'saved' | 'saving' | 'offline') => void;
  /** With a channel the title is edited in the visible heading, which writes through it (F-46). */
  titleChannel?: { current?: (title: string) => void };
  onTitle?: (title: string) => void;
}) {
  const [draft, setDraft] = useState(row);
  const [status, setStatus] = useState('Сохранено');
  const [editing, setEditing] = useState<string>();
  const [newProperty, setNewProperty] = useState<string>();
  const latest = useRef(draft);
  const sent = useRef(row);
  const saving = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const flush = useRef<() => Promise<void>>(async () => {});
  const queued = 'kms:record-draft:' + href(row);
  useEffect(() => {
    onSaveState?.(
      status === 'Сохранено'
        ? 'saved'
        : status === 'Нет сети'
          ? 'offline'
          : status === 'Сохраняем…' || status === 'Есть несохранённые изменения'
            ? 'saving'
            : undefined,
    );
  }, [onSaveState, status]);

  useEffect(() => {
    const raw = editable ? sessionStorage.getItem(queued) : null;
    if (!raw) return;
    try {
      const pending = JSON.parse(raw) as RecordRow;
      latest.current = pending;
      setDraft(pending);
      setStatus('Есть несохранённые изменения');
    } catch {
      sessionStorage.removeItem(queued);
    }
  }, [editable, queued]);

  async function save() {
    if (saving.current || sent.current === latest.current) return;
    saving.current = true;
    setStatus('Сохраняем…');
    try {
      while (sent.current !== latest.current) {
        const next = latest.current;
        if (!next.title.trim()) {
          setStatus('Введите название');
          return;
        }
        await onSave(next, sent.current);
        sent.current = next;
      }
      sessionStorage.removeItem(queued);
      setStatus('Сохранено');
    } catch {
      setStatus(navigator.onLine ? 'Не удалось сохранить' : 'Нет сети');
    } finally {
      saving.current = false;
    }
  }

  useEffect(() => {
    flush.current = save;
  });
  useEffect(() => {
    const retry = () => void flush.current();
    window.addEventListener('online', retry);
    return () => {
      window.removeEventListener('online', retry);
      if (navigator.onLine) void flush.current();
    };
  }, []);

  useEffect(() => {
    if (draft === sent.current) return;
    timer.current = window.setTimeout(() => void save(), 400);
    return () => window.clearTimeout(timer.current);
  });

  useEffect(() => {
    if (!titleChannel) return;
    titleChannel.current = (title) => change({ ...latest.current, title });
    return () => {
      titleChannel.current = undefined;
    };
  });
  useEffect(() => {
    onTitle?.(draft.title);
  }, [draft.title, onTitle]);

  function change(next: RecordRow) {
    latest.current = next;
    setDraft(next);
    setStatus('Есть несохранённые изменения');
    sessionStorage.setItem(queued, JSON.stringify(next));
  }
  return (
    <div className="record-fields">
      {draft.number && <p className="kms-note">№ {draft.number}</p>}
      {editable && !titleChannel && (
        <Field
          label={titleLabel}
          value={draft.title}
          controlled
          onChange={(event) => change({ ...draft, title: event.target.value })}
        />
      )}
      <PropertyList
        editable={editable}
        hideAdd={!onAdd}
        onAdd={onAdd ? () => setNewProperty('') : undefined}
        items={columns
          .slice(1)
          .filter((c) => !c.definition)
          .map((column) => {
            const value = cellFor(draft, column, records, href);
            return {
              label: column.label,
              icon: column.icon,
              value,
              onEdit: () => setEditing(editing === column.id ? undefined : column.id),
              editor:
                editable && editing === column.id ? (
                  <Field
                    label={column.label}
                    hideLabel
                    autoFocus
                    controlled
                    value={recordValue(draft, column.id)}
                    kind={
                      column.id === 'related'
                        ? 'select'
                        : column.id === 'weight'
                          ? 'number'
                          : 'text'
                    }
                    options={
                      column.id === 'related'
                        ? [
                            { value: '', label: 'Без карточки' },
                            ...records
                              .filter((row) => row.database !== 'encounters')
                              .map((row) => ({ value: row.id, label: row.title })),
                          ]
                        : undefined
                    }
                    onChange={(event) =>
                      change({
                        ...draft,
                        values: { ...draft.values, [column.id]: event.target.value },
                      })
                    }
                  />
                ) : undefined,
            };
          })}
      />
      {resources &&
        columns.map(
          (c) =>
            c.definition && (
              <div className="record-typed" key={c.id}>
                <span>{c.label}</span>
                <div>
                  <TypedCell
                    configure={configure?.(row, c.id)}
                    p={c.definition}
                    row={row}
                    rows={records}
                    r={resources}
                    href={href}
                    save={schemaOwner ? onSave : undefined}
                  />
                </div>
              </div>
            ),
        )}
      {editable && newProperty !== undefined && definitionForm?.(() => setNewProperty(undefined))}
      {editable && onAdd && !definitionForm && newProperty !== undefined && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!newProperty.trim()) return;
            onAdd(newProperty.trim());
            setNewProperty(undefined);
          }}
        >
          <Field
            label="Название свойства"
            value={newProperty}
            autoFocus
            controlled
            onChange={(event) => setNewProperty(event.target.value)}
          />
          <div className="kms-actions">
            <Button type="submit" size="sm" disabled={!newProperty.trim()}>
              Добавить
            </Button>
            <Button size="sm" variant="secondary" onClick={() => setNewProperty(undefined)}>
              Отмена
            </Button>
          </div>
        </form>
      )}
      {editable && status !== 'Сохранено' && (
        <div className="kms-actions">
          <span role="status">{status}</span>
          {(status === 'Не удалось сохранить' || status === 'Нет сети') && (
            <Button size="sm" onClick={() => void save()}>
              Повторить сохранение
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
