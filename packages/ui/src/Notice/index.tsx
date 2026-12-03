import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { NoticeProps } from '../types';

export function Notice(props: NoticeProps) {
  var tone = props.tone || 'info';
  return (
    <div
      className={cx('kms-notice', 'kms-notice--' + tone)}
      role={tone === 'warning' ? 'alert' : 'status'}
    >
      <Icon
        name={props.icon || (tone === 'warning' ? 'warning' : 'search')}
        size={20}
        strokeWidth={1.7}
        className={'kms-notice__icon'}
      />
      <div className={'kms-notice__text'}>
        <p className={'kms-notice__title'}>{props.title}</p>
        {props.description ? <p className={'kms-notice__desc'}>{props.description}</p> : null}
      </div>
      {props.children ? <div className={'kms-notice__actions'}>{props.children}</div> : null}
      {props.dismissible ? (
        <Button
          variant={'ghost'}
          size={'sm'}
          icon={'close'}
          iconOnly={true}
          ariaLabel={props.dismissLabel || 'Скрыть сообщение'}
          className={'kms-notice__close'}
          onClick={props.onDismiss}
        />
      ) : null}
    </div>
  );
}
