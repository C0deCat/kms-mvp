import * as React from 'react';
import { Button } from '../Button/index';
import { cx, h } from '../lib/react';
import type { ConfirmDialogProps } from '../types';

export function ConfirmDialog(props: ConfirmDialogProps) {
  var id = React.useId ? React.useId() : 'kms-dlg';
  var cancel = React.useRef<HTMLButtonElement>(null);
  var open = props.open !== false;
  React.useEffect(
    function () {
      if (open) cancel.current?.focus();
    },
    [open],
  );
  if (!open) return null;
  return (
    <div
      className={cx('kms-scrim', props.placement === 'top' && 'kms-scrim--top')}
      style={props.contained ? { position: 'absolute' } : undefined}
    >
      <div
        role={'dialog'}
        onKeyDown={
          props.onCancel
            ? function (event) {
                if (event.key !== 'Escape') return;
                event.stopPropagation();
                props.onCancel!();
              }
            : undefined
        }
        aria-modal={props.modal === false ? undefined : 'true'}
        aria-labelledby={id + '-t'}
        aria-describedby={id + '-d'}
        className={'kms-dialog'}
      >
        <h2 id={id + '-t'} className={'kms-dialog__title'}>
          {props.title}
        </h2>
        <p id={id + '-d'} className={'kms-dialog__desc'}>
          {props.description}
        </p>
        <div className={'kms-dialog__actions'}>
          <Button
            variant={'secondary'}
            ref={props.onCancel ? cancel : undefined}
            onClick={props.onCancel}
            style={props.onCancel ? undefined : { outline: '2px solid var(--focus)', outlineOffset: 2 }}
          >
            {props.cancelLabel || 'Отмена'}
          </Button>
          <Button variant={props.tone === 'danger' ? 'danger' : 'primary'} onClick={props.onConfirm}>
            {props.confirmLabel || 'Подтвердить'}
          </Button>
        </div>
      </div>
    </div>
  );
}
