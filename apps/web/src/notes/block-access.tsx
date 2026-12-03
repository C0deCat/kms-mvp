import { useEffect, useId, useRef } from 'react';
import { Avatar, Button } from '@kms/ui';
import type { AccountId, NoteBlock, PageMember } from '@kms/contracts';

export function BlockAccess({
  item,
  members,
  viewer,
  close,
  apply,
}: {
  item: NoteBlock;
  members: PageMember[];
  viewer: AccountId;
  close: () => void;
  apply: (members?: AccountId[]) => void;
}) {
  const id = useId();
  const restricted = !!item.audience;
  const selected = item.audienceMembers ?? [];
  const first = useRef<HTMLInputElement>(null);
  useEffect(() => {
    first.current?.focus();
  }, []);
  const author = item.restrictedBy ?? viewer;
  return (
    <div className="kms-menu kms-access note-block-access" role="dialog" aria-labelledby={id}>
      <div className="kms-access__head">
        <h2 className="kms-access__title" id={id}>
          Кто видит этот блок
        </h2>
        <Button variant="ghost" icon="close" iconOnly ariaLabel="Закрыть" onClick={close} />
      </div>
      <fieldset className="kms-access__checks">
        <legend className="kms-vh">Участники, которые видят блок</legend>
        <label className="kms-access__check">
          <input
            type="radio"
            name={id}
            checked={!restricted}
            ref={first}
            onChange={() => apply()}
          />
          <span>Все, кто видит страницу</span>
        </label>
        <label className="kms-access__check">
          <input type="radio" name={id} checked={restricted} onChange={() => apply(selected)} />
          <span>Только выбранные участники</span>
        </label>
        {restricted && (
          <ul className="kms-access__sub">
            {members.map((member) => {
              const noAccess = member.access === 'private';
              const fixed = member.id === author || member.workspaceOwner;
              return (
                <li key={member.id}>
                  <label
                    className={'kms-access__check' + (noAccess ? ' kms-access__check--off' : '')}
                  >
                    <input
                      type="checkbox"
                      checked={!noAccess && (fixed || selected.includes(member.id))}
                      disabled={fixed || noAccess}
                      onChange={(event) => {
                        const checked = event.target.checked;
                        apply(
                          checked
                            ? [...selected, member.id]
                            : selected.filter((id) => id !== member.id),
                        );
                      }}
                    />
                    <Avatar
                      initial={member.name.charAt(0)}
                      size={22}
                      tone={member.id === viewer ? 'amber' : 'navy'}
                    />
                    <span className="kms-access__who">
                      <span>
                        {member.name}
                        {member.id === viewer ? ' (вы)' : ''}
                      </span>
                      {noAccess && <span className="kms-access__hint">Нет доступа к странице</span>}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </fieldset>
      <p className="kms-access__note">
        Остальные не увидят блок и не узнают о нём: ни на странице, ни в поиске, ни в экспорте.
        Владелец пространства видит все блоки.
      </p>
    </div>
  );
}
