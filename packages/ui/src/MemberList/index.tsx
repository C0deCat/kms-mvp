import { Avatar } from '../Avatar/index';
import { Button } from '../Button/index';
import { EmptyState } from '../EmptyState/index';
import { Icon } from '../Icon/index';
import { readSettingsPreview } from '../SettingsWindow/index';
import { h } from '../lib/react';
import type { MemberListProps } from '../types';

export function MemberList(props: MemberListProps) {
  var items = props.items || [];
  var invite = props.invitePreview;
  var address = invite && readSettingsPreview(invite.key).email;
  if (address)
    items = [
      {
        name: address,
        meta: 'Ожидает ответа',
        pending: true,
        actionLabel: 'Отменить приглашение',
        actionHref: invite?.cancelHref,
      },
    ];
  if (!items.length)
    return (
      <EmptyState
        icon={'users'}
        title={props.emptyTitle || 'Нет участников'}
        description={props.emptyDescription}
      />
    );
  return (
    <ul className={'kms-settingslist'} aria-label={props.label}>
      {items.map(function (item) {
        return (
          <li key={item.name} className={'kms-settingslist__row'}>
            {item.pending ? (
              <Icon name={'mail'} size={22} color={'var(--navy)'} />
            ) : (
              <Avatar initial={item.name.charAt(0)} size={32} tone={item.you ? 'amber' : 'navy'} />
            )}
            <div className={'kms-memberlist__person'}>
              <strong>{item.name}</strong>
              {item.meta ? <span>{item.meta}</span> : null}
            </div>
            {item.role ? <span className={'kms-settingrow__detail'}>{item.role}</span> : null}
            {!props.readOnly && item.actionLabel ? (
              <Button
                variant={'text'}
                tone={item.danger ? 'danger' : undefined}
                onClick={item.onAction}
                href={item.actionHref}
                ariaLabel={item.actionLabel + ': ' + item.name}
              >
                {item.actionLabel}
              </Button>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
