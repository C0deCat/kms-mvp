import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { note, type Note, type NoteAccess, type PageGrant, type Workspace } from '@kms/contracts';
import { Avatar, Button, Icon } from '@kms/ui';
import { ApiError, request } from '../api';
import { positionNotePopover } from './popover';

const accessLevels: Record<NoteAccess, string> = {
  inherit: 'Как у родительской страницы',
  read: 'Участники могут читать',
  edit: 'Участники могут редактировать',
  private: 'Только владелец',
};

const personalAccess: Record<PageGrant, string> = {
  edit: 'Может редактировать',
  read: 'Может читать',
  private: 'Нет доступа',
};

export function NoteAccessPanel({
  data,
  workspace,
  id,
  path,
  anchor,
  close,
  update,
}: {
  data: Note;
  workspace: Workspace;
  id: string;
  path: string;
  anchor: HTMLElement | null;
  close: () => void;
  update: (data: Note) => void;
}) {
  const title = useId();
  const panel = useRef<HTMLDivElement>(null);
  const [participant, setParticipant] = useState('');
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [confirm, setConfirm] = useState<{
    access: NoteAccess;
    parent?: string;
    person?: { id: Note['members'][number]['id']; access?: PageGrant };
  }>();
  const field = useRef<HTMLSelectElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    (field.current ?? closeButton.current)?.focus({ preventScroll: true });
  }, []);

  useLayoutEffect(() => {
    const node = panel.current;
    if (!node || !anchor) return;
    const position = () => positionNotePopover(node, anchor, 'end');
    const resize = new ResizeObserver(position);
    if (node.firstElementChild) resize.observe(node.firstElementChild);
    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !node?.contains(event.target) &&
        !anchor?.contains(event.target)
      )
        closeRef.current();
    }
    position();
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    document.addEventListener('pointerdown', dismiss, true);
    return () => {
      resize.disconnect();
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
      document.removeEventListener('pointerdown', dismiss, true);
    };
  }, [anchor]);

  async function save(
    access: NoteAccess,
    parent?: string,
    confirmed = false,
    person?: { id: Note['members'][number]['id']; access?: PageGrant },
  ) {
    setPending(true);
    setFailed(false);
    try {
      update(
        await request(path + '/access', note, {
          method: 'PUT',
          body: { access, parent, confirmed, person },
        }),
      );
      setConfirm(undefined);
      setParticipant('');
    } catch (error) {
      if (error instanceof ApiError && error.data.code === 'conflict')
        setConfirm({ access, parent, person });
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
    <div
      className="note-popover note-page-access"
      ref={panel}
      role="dialog"
      aria-labelledby={title}
    >
      <div className="kms-access kms-menu note-settings">
        <div className="kms-access__head">
          <h2 className="kms-access__title" id={title}>
            {data.canManage ? 'Доступ к странице' : 'Ваш доступ'}
          </h2>
          <button
            type="button"
            ref={closeButton}
            className="kms-btn kms-btn--ghost kms-btn--icon"
            onClick={close}
            aria-label="Закрыть"
          >
            <Icon name="close" size={18} />
          </button>
        </div>
        {data.canManage && (
          <form
            className="kms-access__add"
            onSubmit={(event) => {
              event.preventDefault();
              const member = data.members.find((entry) => entry.id === participant && !entry.fixed);
              if (member && !pending)
                void save(data.access, data.parent, false, {
                  id: member.id,
                  access: member.access === 'private' ? 'read' : member.access,
                });
            }}
          >
            <label className="kms-access__addlabel" htmlFor={title + '-person'}>
              Добавить участника
            </label>
            <select
              id={title + '-person'}
              className="kms-access__input"
              value={participant}
              onChange={(event) => setParticipant(event.target.value)}
            >
              <option value="">Имя участника пространства</option>
              {data.members
                .filter((member) => !member.fixed && member.grant === undefined)
                .map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
            </select>
            <Button type="submit" size="sm" disabled={!participant || pending}>
              Добавить
            </Button>
          </form>
        )}
        {!data.canManage && <p>{data.owner.name} · Владелец</p>}
        {data.canManage && (
          <ul className="kms-access__list" aria-label="Участники пространства">
            <li className="kms-access__row">
              <Avatar initial={data.owner.name.charAt(0)} size={28} tone="amber" />
              <span className="kms-access__who">
                <span className="kms-access__name">{data.owner.name}</span>
              </span>
              <span className="kms-access__level kms-access__level--fixed">Владелец</span>
            </li>
            {data.members
              .filter((member) => member.workspaceOwner && member.id !== data.owner.id)
              .map((member) => (
                <li key={member.id} className="kms-access__row">
                  <Avatar initial={member.name.charAt(0)} size={28} tone="navy" />
                  <span className="kms-access__who">
                    {member.name}
                    <span className="kms-access__hint">Владелец пространства</span>
                  </span>
                  <span className="kms-access__level kms-access__level--fixed">
                    {personalAccess[member.access]}
                  </span>
                </li>
              ))}
            {data.members
              .filter(
                (member) =>
                  !member.fixed && (member.access !== 'private' || member.grant !== undefined),
              )
              .map((member) => (
                <li className="kms-access__row" key={member.id}>
                  <Avatar initial={member.name.charAt(0)} size={28} tone="navy" />
                  <span className="kms-access__who">
                    <span className="kms-access__name">{member.name}</span>
                    <span className="kms-access__hint">{personalAccess[member.access]}</span>
                  </span>
                  <select
                    className="kms-access__level"
                    aria-label={'Доступ для ' + member.name}
                    value={member.grant ?? ''}
                    disabled={pending}
                    onChange={(event) =>
                      void save(data.access, data.parent, false, {
                        id: member.id,
                        access: event.target.value ? (event.target.value as PageGrant) : undefined,
                      })
                    }
                  >
                    <option value="">По общему доступу</option>
                    {Object.entries(personalAccess).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </li>
              ))}
          </ul>
        )}
        {data.canManage ? (
          <>
            <label className="kms-access__general">
              <Icon name="users" size={18} />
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
              <p className="kms-access__note">
                {data.parent &&
                  'Доступ наследуется от «' +
                    workspace.materials.find((entry) => entry.id === data.parent)?.title +
                    '». '}
                {accessLevels[data.inherited]}
              </p>
            )}
            {data.access === 'private' && (
              <p className="kms-access__note">
                Личная страница. Владелец пространства может её читать.
              </p>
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
                  {confirm.person
                    ? 'Доступ к этой странице для ' +
                      data.members.find((member) => member.id === confirm.person?.id)?.name +
                      ' будет шире, чем к «'
                    : 'Эта страница будет видна участникам, у которых нет доступа к «'}
                  {workspace.materials.find((entry) => entry.id === confirm.parent)?.title}
                  ».
                </p>
                <div className="kms-actions">
                  <Button
                    disabled={pending}
                    onClick={() => void save(confirm.access, confirm.parent, true, confirm.person)}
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
      </div>
    </div>
  );
}
