import { useEffect, useRef, useState } from 'react';
import {
  pageContent,
  noteRecord,
  type ApiFailure,
  type Note,
  type Workspace,
} from '@kms/contracts';
import { useQuery } from '@tanstack/react-query';
import { Button, LinkedView, PageHeader, PropertyList, RecordPeek } from '@kms/ui';
import { z } from 'zod';
import { ApiError, request } from '../api';
import { address } from '../scenarios';
import { materialPath } from '../workspace/home';
import './styles.css';

const created = z.object({ id: z.string(), title: z.string() });
export const notePath = (workspace: string, id: string) =>
  '/workspaces/' + encodeURIComponent(workspace) + '/pages/' + encodeURIComponent(id);

export function SessionProperties({ number }: { number: number }) {
  return (
    <PropertyList
      items={[
        { label: 'Номер', icon: 'card', value: String(number) },
        { label: 'Статус', value: 'Подготовка' },
      ]}
    />
  );
}

export function Sessions({
  workspace,
  title,
  onAccessLost,
}: {
  workspace: Workspace;
  title: string;
  onAccessLost: (error: ApiFailure) => void;
}) {
  const [peek, setPeek] = useState<string>();
  const [creating, setCreating] = useState(false);
  const [failed, setFailed] = useState(false);
  const pane = useRef<HTMLDivElement>(null);
  const sessions = workspace.materials.filter((item) => item.id.startsWith('session-'));
  const selected = sessions.find((item) => item.id === peek);
  const record = useQuery({
    queryKey: ['session-peek', workspace.id, workspace.role, peek],
    queryFn: ({ signal }) => request(notePath(workspace.id, peek!), pageContent, { signal }),
    enabled: !!selected,
    staleTime: 0,
  });
  useEffect(() => {
    if (record.error instanceof ApiError && record.error.data.code === 'revoked')
      onAccessLost(record.error.data);
  }, [onAccessLost, record.error]);
  useEffect(() => {
    if (peek) pane.current?.querySelector<HTMLElement>('a')?.focus();
    else if (new URLSearchParams(location.search).has('session')) {
      const id = new URLSearchParams(location.search).get('session');
      document.getElementById('row-' + id)?.focus();
    }
  }, [peek]);

  function close() {
    const closed = peek;
    setPeek(undefined);
    requestAnimationFrame(() => document.getElementById('row-' + closed)?.focus());
  }

  async function create() {
    setCreating(true);
    setFailed(false);
    try {
      const result = await request('/workspaces/' + workspace.id + '/sessions', created, {
        method: 'POST',
      });
      location.assign(address(materialPath(workspace.id, result.id)));
    } catch {
      setFailed(true);
      setCreating(false);
    }
  }

  return (
    <>
      <PageHeader title={title} access={false} menu={false} />
      <div className="note-sessions">
        <div>
          {workspace.role === 'owner' && (
            <Button icon="plus" disabled={creating} onClick={() => void create()}>
              Создать из шаблона
            </Button>
          )}
          {failed && <p role="alert">Не удалось создать сессию. Попробуйте ещё раз.</p>}
          <table className="kms-table" aria-label="Сессии">
            <thead>
              <tr>
                <th scope="col">Название</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((item) => (
                <tr key={item.id}>
                  <td>
                    <button
                      id={'row-' + item.id}
                      type="button"
                      className="note-row"
                      aria-expanded={item.id === peek}
                      onClick={() => setPeek(item.id)}
                    >
                      {item.title}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {selected && (
          <div
            className="note-session-peek"
            ref={pane}
            onKeyDown={(event) => {
              if (event.key === 'Escape') close();
            }}
          >
            <RecordPeek
              title={selected.title}
              onClose={close}
              expandHref={address(materialPath(workspace.id, selected.id), {
                sessions: 'yes',
              })}
            >
              {record.isPending ? (
                <p role="status">Открываем план…</p>
              ) : record.data?.note ? (
                <>
                  {record.data.note.session && (
                    <SessionProperties number={record.data.note.session} />
                  )}
                  {record.data.note.blocks
                    .filter(
                      (item) => item.text && (item.kind === 'text' || item.kind === 'heading'),
                    )
                    .map((item) =>
                      item.kind === 'heading' ? (
                        <h3 key={item.id}>{item.text}</h3>
                      ) : (
                        <p key={item.id}>{item.text}</p>
                      ),
                    )}
                </>
              ) : (
                <p role="status">План недоступен</p>
              )}
            </RecordPeek>
          </div>
        )}
      </div>
    </>
  );
}

export function LinkedRecords({
  db,
  session,
  records,
  workspace,
  canEdit,
  onEdit,
}: {
  db: string;
  session?: string;
  records: Note['records'];
  workspace: Workspace;
  canEdit: boolean;
  onEdit: (record: Note['records'][number]) => void;
}) {
  const [editing, setEditing] = useState<Note['records'][number]>();
  const [failed, setFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const title = workspace.materials.find((item) => item.id === db)?.title;
  const rows = records.filter(
    (item) => item.database === db && (!session || item.session === session),
  );
  if (!title) return null;
  return (
    <>
      <LinkedView
        title={title}
        href={address(materialPath(workspace.id, db))}
        subtitle={session ? 'Фильтр: текущая сессия' : undefined}
        columns={[{ label: '№' }, { label: 'Название' }]}
        rows={rows.map((entry, index) => [
          String(index + 1).padStart(2, '0'),
          {
            kind: 'title',
            text: entry.title,
            href: address(materialPath(workspace.id, db)) + '#record-' + entry.id,
          },
        ])}
        footer={false}
        state={rows.length ? undefined : 'empty'}
      />
      {!!rows.length && <p className="note-view-count">Количество {rows.length}</p>}
      {canEdit && (
        <div className="kms-actions">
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
                { method: editing.id ? 'PUT' : 'POST', body: editing },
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
