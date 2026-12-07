import { useState } from 'react';
import {
  noteRecord,
  sessionRow,
  type Note,
  type RecordFilter,
  type Workspace,
} from '@kms/contracts';
import { useQueryClient } from '@tanstack/react-query';
import { Button, LinkedView } from '@kms/ui';
import { getAccount, request } from '../api';
import {
  cellFor,
  columnsFor,
  matches,
  sessionFilter,
  recordStorageKey,
  type Column,
  type RecordRow,
} from '../records/model';
import { RecordFields } from '../records/record-fields';
import { RecordFilters } from '../records/filter';
import { address } from '../scenarios';
import { materialPath } from '../workspace/home';
import './styles.css';

export const notePath = (workspace: string, id: string) =>
  '/workspaces/' + encodeURIComponent(workspace) + '/pages/' + encodeURIComponent(id);

export function saveSessionMetadata(workspace: string, row: RecordRow, previous: RecordRow) {
  const values = Object.fromEntries(
    Object.entries(row.values ?? {}).filter(([id, value]) => previous.values?.[id] !== value),
  );
  return request(
    '/workspaces/' + encodeURIComponent(workspace) + '/sessions/' + encodeURIComponent(row.id),
    noteRecord,
    {
      method: 'PUT',
      body: { title: row.title === previous.title ? undefined : row.title, values },
    },
  );
}

export function SessionProperties({
  id,
  workspace,
  editable,
  titleChannel,
}: {
  id: string;
  workspace: Workspace;
  editable: boolean;
  titleChannel?: { current?: (title: string) => void };
}) {
  const query = useQueryClient();
  const key = recordStorageKey(workspace.id, 'sessions', getAccount()) + ':columns';
  const [custom, setCustom] = useState<Column[]>(() => {
    if (!editable) return [];
    try {
      return JSON.parse(localStorage.getItem(key) ?? '[]') as Column[];
    } catch {
      return [];
    }
  });
  const entry = workspace.materials.find((entry) => entry.id === id);
  if (!entry) return null;
  return (
    <RecordFields
      row={sessionRow(entry)}
      titleLabel="Название сессии"
      titleChannel={titleChannel}
      columns={[
        ...columnsFor('sessions', editable),
        ...custom.filter(({ id }) => id.startsWith('custom-')),
      ]}
      records={[]}
      href={() => address(materialPath(workspace.id, id))}
      editable={editable}
      onSave={async (row, previous) => {
        await saveSessionMetadata(workspace.id, row, previous);
        void query.invalidateQueries({ queryKey: ['workspace', getAccount(), workspace.id] });
        void query.invalidateQueries({ queryKey: ['material', workspace.id, id] });
      }}
      onAdd={(label) => {
        const definitions = [
          ...custom,
          { id: 'custom-' + crypto.randomUUID(), label, icon: 'text' },
        ];
        localStorage.setItem(key, JSON.stringify(definitions));
        setCustom(definitions);
      }}
    />
  );
}

export function LinkedRecords({
  db,
  session,
  filter,
  records,
  workspace,
  canEdit,
  onEdit,
  onFilter,
}: {
  db: string;
  session?: string;
  filter?: RecordFilter;
  records: Note['records'];
  workspace: Workspace;
  canEdit: boolean;
  onEdit: (record: Note['records'][number]) => void;
  onFilter?: (filter: RecordFilter) => void;
}) {
  const [draft, setDraft] = useState<RecordFilter>();
  const [editing, setEditing] = useState<Note['records'][number]>();
  const [failed, setFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const title = workspace.materials.find((item) => item.id === db)?.title;
  const columns = columnsFor(db, canEdit);
  const properties = new Set([...columns.map(({ id }) => id), 'session']);
  const displayedColumns = columns.filter((column) =>
    ['title', 'location', 'disposition'].includes(column.id),
  );
  const recordHref = (record: Note['records'][number]) =>
    address(materialPath(workspace.id, record.database)) + '#record-' + record.id;
  const applied = filter ?? sessionFilter(session);
  const usesCurrent = applied.conditions.some(
    (entry) =>
      !('conditions' in entry) &&
      entry.property === 'session' &&
      entry.value === session &&
      entry.operator === 'это',
  );
  const rows = records.filter((item) => item.database === db && matches(item, applied, properties));
  if (!title) return null;
  return (
    <>
      <LinkedView
        title={title}
        href={address(materialPath(workspace.id, db))}
        subtitle={
          usesCurrent
            ? 'Фильтр: текущая сессия'
            : applied.conditions.length
              ? 'Условия: ' + applied.conditions.length
              : undefined
        }
        columns={displayedColumns}
        rows={rows.map((entry) =>
          displayedColumns.map((column) =>
            column.id === 'title'
              ? { kind: 'title', text: entry.title, icon: 'card', href: recordHref(entry) }
              : cellFor(entry, column, records, recordHref),
          ),
        )}
        footer={false}
        state={rows.length ? undefined : 'empty'}
      />
      {!!rows.length && <p className="note-view-count">Количество {rows.length}</p>}
      {canEdit && (
        <div className="kms-actions">
          {onFilter && (
            <Button size="sm" variant="text" onClick={() => setDraft(draft ? undefined : applied)}>
              Изменить фильтр
            </Button>
          )}
          <Button
            size="sm"
            variant="text"
            icon="plus"
            onClick={() => {
              setEditing({ id: '', title: '', database: db, session });
              setFailed(false);
            }}
          >
            Новая запись
          </Button>
          {rows.map((entry) => (
            <Button
              key={entry.id}
              size="sm"
              variant="text"
              ariaLabel={'Изменить «' + entry.title + '»'}
              onClick={() => {
                setEditing(entry);
                setFailed(false);
              }}
            >
              Изменить {entry.title}
            </Button>
          ))}
        </div>
      )}
      {canEdit && onFilter && draft && (
        <RecordFilters
          draft={draft}
          columns={columns}
          sessions={workspace.materials
            .filter((entry) => entry.id.startsWith('session-'))
            .map((entry) => ({ value: entry.id, label: entry.title }))}
          onChange={setDraft}
          onCancel={() => setDraft(undefined)}
          onApply={() => {
            onFilter(draft);
            setDraft(undefined);
          }}
        />
      )}
      {editing && (
        <form
          className="note-settings"
          onSubmit={async (event) => {
            event.preventDefault();
            if (saving) return;
            setSaving(true);
            setFailed(false);
            try {
              const endpoint = '/workspaces/' + workspace.id + '/records';
              const saved = await request(
                editing.id ? endpoint + '/' + editing.id : endpoint,
                noteRecord,
                {
                  method: editing.id ? 'PUT' : 'POST',
                  body: editing.id ? { title: editing.title } : editing,
                },
              );
              onEdit(saved);
              setEditing(undefined);
            } catch {
              setFailed(true);
            } finally {
              setSaving(false);
            }
          }}
        >
          <label>
            Название записи
            <input
              className="note-input"
              value={editing.title}
              required
              maxLength={150}
              onChange={(event) => setEditing({ ...editing, title: event.target.value })}
            />
          </label>
          <div className="kms-actions">
            <Button type="submit" disabled={saving}>
              Сохранить запись
            </Button>
            <Button variant="secondary" onClick={() => setEditing(undefined)}>
              Отмена
            </Button>
          </div>
          {failed && <p role="alert">Не удалось сохранить запись</p>}
        </form>
      )}
    </>
  );
}
