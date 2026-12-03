import { Avatar } from '../Avatar/index';
import { renderParts } from '../Breadcrumbs/index';
import { ModuleBadge } from '../ModuleBadge/index';
import { RollResult } from '../RollResult/index';
import { h } from '../lib/react';
import type { ChatMessageProps } from '../types';

// One chat message: text, or a module's roll in the extension frame.
export function ChatMessage(props: ChatMessageProps) {
  var head = (
    <p className={'kms-chatmsg__head'}>
      <Avatar
        initial={(props.author || '?').charAt(0)}
        size={22}
        tone={props.you ? 'amber' : 'navy'}
      />
      <strong>{props.author}</strong>
      {props.you ? <span className={'kms-vh'}>{' (вы)'}</span> : null}
      <time>{props.time}</time>
    </p>
  );
  if (props.kind === 'roll') {
    return (
      <li className={'kms-chatmsg kms-chatmsg--roll'}>
        {head}
        <div className={'kms-ext kms-ext--message'}>
          <div className={'kms-ext__head'}>
            <ModuleBadge>{props.module}</ModuleBadge>
            <span className={'kms-ext__title'}>{props.label || 'Бросок'}</span>
          </div>
          <RollResult
            expression={props.expression!}
            dice={props.dice!}
            modifier={props.modifier}
            total={props.total!}
          />
        </div>
      </li>
    );
  }
  if (props.kind === 'event')
    return (
      <li className={'kms-chatmsg kms-chatmsg--event'}>
        <p>
          {typeof props.text === 'string' ? props.text : renderParts(props.text)}
          {' · '}
          <time>{props.time}</time>
        </p>
      </li>
    );
  return (
    <li className={'kms-chatmsg'}>
      {head}
      <p className={'kms-chatmsg__text'}>{renderParts(props.text)}</p>
    </li>
  );
}
