import * as React from 'react';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { ToastProps } from '../types';

/**
 * The result of background work, shown over any page (ADR 0085). It never takes focus.
 * With `duration` it closes itself, but not while the pointer or the focus is inside.
 */
export function Toast(props: ToastProps) {
  var warning = props.tone === 'warning';
  var [hovered, setHovered] = React.useState(false);
  var [focused, setFocused] = React.useState(false);
  var close = React.useRef(props.onClose);
  close.current = props.onClose;
  var held = hovered || focused;
  React.useEffect(
    function () {
      if (!props.duration || held) return;
      var timer = setTimeout(function () {
        close.current?.();
      }, props.duration);
      return function () {
        clearTimeout(timer);
      };
    },
    [props.duration, held],
  );
  return (
    <div
      className={cx('kms-toast', warning && 'kms-toast--warning')}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <Icon
        name={warning ? 'warning' : 'check'}
        size={18}
        strokeWidth={1.8}
        className={'kms-toast__icon'}
      />
      <p className={'kms-toast__text'} role={props.live === false ? undefined : 'status'}>
        {props.children}
      </p>
      {props.actionLabel ? (
        <Button variant={'text'} href={props.actionHref} onClick={props.onAction}>
          {props.actionLabel}
        </Button>
      ) : null}
      <Button
        variant={'ghost'}
        icon={'close'}
        iconOnly={true}
        ariaLabel={'Закрыть сообщение'}
        onClick={props.onClose}
      />
    </div>
  );
}
