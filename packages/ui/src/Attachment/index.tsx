import { Block } from '../Block/index';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { renderSubtitle } from '../Widget/index';
import { cx, h } from '../lib/react';
import type { AttachmentProps } from '../types';

export function Attachment(props: AttachmentProps) {
  var state = props.state || 'ready';
  var err = state === 'error';
  return (
    <Block kind={'custom'} editable={props.editable} active={props.active}>
      <div className={cx('kms-attach', err && 'kms-attach--error')}>
        <Icon
          name={err ? 'warning' : props.icon || 'pdf'}
          size={22}
          strokeWidth={1.5}
          className={'kms-attach__icon'}
        />
        <div className={'kms-attach__text'}>
          {state === 'ready' ? (
            <a href={props.href || '#'} className={'kms-attach__name'}>
              {props.name}
            </a>
          ) : (
            <span className={'kms-attach__name'}>{props.name}</span>
          )}
          <span className={'kms-attach__meta'} role={state === 'ready' ? undefined : 'status'}>
            {state === 'uploading'
              ? 'Загружается… ' + (props.progress || 0) + '%'
              : err
                ? props.error || 'Не удалось загрузить файл.'
                : renderSubtitle(props.meta)}
          </span>
          {state === 'uploading' ? (
            <span className={'kms-attach__bar'} aria-hidden={'true'}>
              <span style={{ width: (props.progress || 0) + '%' }} />
            </span>
          ) : null}
        </div>
        {err ? (
          <div className={'kms-attach__actions'}>
            <Button variant={'secondary'} size={'sm'} icon={'refresh'} onClick={props.onRetry}>
              {'Повторить'}
            </Button>
            <Button variant={'text'} onClick={props.onRemove}>
              {'Убрать'}
            </Button>
          </div>
        ) : state === 'ready' ? (
          <a href={props.href || '#'} className={'kms-attach__open'}>
            {props.openLabel || 'Открыть'}
          </a>
        ) : null}
      </div>
    </Block>
  );
}
