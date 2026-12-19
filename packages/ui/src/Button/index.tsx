import * as React from 'react';
import { Icon } from '../Icon/index';
import { Fragment, cx, h } from '../lib/react';
import type { ButtonProps } from '../types';

export function Button(props: ButtonProps) {
  const [hintDismissed, setHintDismissed] = React.useState(false);
  var hintId = React.useId ? React.useId() : 'kms-hint';
  var variant = props.variant || 'primary';
  var cls = cx(
    'kms-btn',
    'kms-btn--' + variant,
    props.tone === 'danger' && 'kms-btn--ghost-danger',
    props.size && 'kms-btn--' + props.size,
    props.unavailable && 'kms-btn--unavailable',
    props.className,
  );
  var content = (
    <Fragment>
      {props.icon ? <Icon name={props.icon} size={variant === 'ghost' ? 18 : 16} /> : null}
      {props.iconOnly ? null : props.children}
    </Fragment>
  );
  var common = {
    className: cls,
    style: props.style,
    'aria-label': props.ariaLabel || props['aria-label'],
    'aria-haspopup': props.hasPopup,
    'aria-expanded': props.expanded,
    'aria-pressed': props.pressed,
    'aria-controls': props.controls,
    tabIndex: props.tabIndex,
    onClick: props.onClick,
    'aria-disabled': props.unavailable ? 'true' : undefined,
    'aria-describedby': props.hint ? hintId : undefined,
  };
  var el = props.href
    ? h(
        'a',
        Object.assign(
          {
            href: props.href,
            target: props.target,
            rel: props.target ? 'noopener noreferrer' : undefined,
          },
          common,
        ),
        content,
      )
    : h(
        'button',
        Object.assign(
          { type: props.type || 'button', disabled: props.disabled, ref: props.ref },
          common,
        ),
        content,
      );
  if (!props.hint) return el;
  // The hint shows on hover and focus, stays while the pointer is on it, and Escape hides it (WCAG 1.4.13).
  return (
    <span
      className={cx(
        'kms-hint',
        props.hintOpen && 'kms-hint--open',
        hintDismissed && 'kms-hint--dismissed',
      )}
      onPointerEnter={() => setHintDismissed(false)}
      onFocus={() => setHintDismissed(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !hintDismissed) {
          event.stopPropagation();
          setHintDismissed(true);
        }
      }}
    >
      {el}
      <span id={hintId} role={'tooltip'} className={'kms-hint__bubble'}>
        {props.hint}
      </span>
    </span>
  );
}
