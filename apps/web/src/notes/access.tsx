import { useEffect, useRef, useState } from 'react';
import { note, type Note, type NoteAccess, type Workspace } from '@kms/contracts';
import { Button, Dialog } from '@kms/ui';
import { ApiError, request } from '../api';

const accessLevels: Record<NoteAccess, string> = {
  inherit: 'Как у родительской страницы',
  read: 'Участники могут читать',
  edit: 'Участники могут редактировать',
  private: 'Только владелец',
};

export function NoteAccessPanel({
  data,
  workspace,
  id,
  path,
  close,
  update,
}: {
  data: Note;
  workspace: Workspace;
  id: string;
  path: string;
  close: () => void;
  update: (data: Note) => void;
}) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [confirm, setConfirm] = useState<{
    access: NoteAccess;
    parent?: string;
  }>();
  const field = useRef<HTMLSelectElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    (field.current ?? closeButton.current)?.focus();
  }, []);

  async function save(access: NoteAccess, parent?: string, confirmed = false) {
    setPending(true);
    setFailed(false);
    try {
      update(
        await request(path + '/access', note, {
          method: 'PUT',
          body: { access, parent, confirmed },
        }),
      );
      setConfirm(undefined);
    } catch (error) {
      if (error instanceof ApiError && error.data.code === 'conflict')
        setConfirm({ access, parent });
      else setFailed(true);
    } finally {
      setPending(false);
    }
  }

  const closeRef = useRef(close);
  useEffect(() => {
    closeRef.current = close;
  }, [close]);
  useEffect(() => {
    function escape(event: globalThis.KeyboardEvent) {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      closeRef.current();
    }
    window.addEventListener('keydown', escape, true);
    return () => window.removeEventListener('keydown', escape, true);
  }, []);

  return (
    <Dialog
      title={data.canManage ? 'Доступ к странице' : 'Ваш доступ'}
      scrim={false}
      modal={false}
      closable={false}
      onOpenChange={close}
    >
      <div className="note-settings">
        <p>{data.owner.name} · Владелец</p>
        {data.canManage ? (
          <>
            <label>
              Доступ участников
              <select
                className="note-input"
                disabled={pending}
                ref={field}
                value={confirm?.access ?? data.access}
                onChange={(event) =>
                  void save(event.target.value as NoteAccess, confirm?.parent ?? data.parent)
                }
              >
                {Object.entries(accessLevels).map(([key, name]) => (
                  <option key={key} value={key}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            {data.access === 'inherit' && (
              <p className="kms-note">{accessLevels[data.inherited]}</p>
            )}
            <label>
              Родительская страница
              <select
                className="note-input"
                disabled={pending}
                value={confirm?.parent ?? data.parent ?? ''}
                onChange={(event) =>
                  void save(confirm?.access ?? data.access, event.target.value || undefined)
                }
              >
                <option value="">В корне пространства</option>
                {workspace.materials
                  .filter(
                    (entry) =>
                      entry.category === 'pages' &&
                      entry.id !== id &&
                      !data.children.some((child) => child.id === entry.id),
                  )
                  .map((entry) => (
                    <option key={entry.id} value={entry.id}>
                      {entry.title}
                    </option>
                  ))}
              </select>
            </label>
            {confirm && (
              <>
                <p role="alert">
                  Эта страница будет видна участникам, у которых нет доступа к «
                  {workspace.materials.find((entry) => entry.id === confirm.parent)?.title}
                  ».
                </p>
                <div className="kms-actions">
                  <Button
                    disabled={pending}
                    onClick={() => void save(confirm.access, confirm.parent, true)}
                  >
                    Открыть доступ
                  </Button>
                  <Button variant="secondary" onClick={() => setConfirm(undefined)}>
                    Отмена
                  </Button>
                </div>
              </>
            )}
          </>
        ) : (
          <p>{data.canEdit ? 'Может редактировать' : 'Может читать'}</p>
        )}
        {failed && <p role="alert">Не удалось изменить доступ или переместить страницу.</p>}
        <button type="button" ref={closeButton} className="kms-btn" onClick={close}>
          Закрыть
        </button>
      </div>
    </Dialog>
  );
}
