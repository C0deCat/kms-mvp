import * as React from 'react';
import { renderParts } from '../Breadcrumbs/index';
import { Button } from '../Button/index';
import { cx, h } from '../lib/react';
import type { DialogProps } from '../types';

// ---- Audio processing and the local helper (screen 10, ADR 0030) ----

// A dialog that can sit on an artboard: modal={false} keeps the canvas from dropping it.
export function Dialog(props: DialogProps) {
  var id = React.useId ? React.useId() : 'kms-dl';
  if (props.open === false) return null;
  var box = (
    <div
      role={'dialog'}
      onKeyDown={
        props.onOpenChange
          ? (event) => {
              if (event.key === 'Escape' && !event.defaultPrevented) {
                event.stopPropagation();
                props.onOpenChange?.(false);
              }
            }
          : undefined
      }
      aria-modal={props.modal === false ? undefined : 'true'}
      aria-labelledby={id + '-t'}
      className={cx('kms-dialog', 'kms-dialog--wide')}
      style={Object.assign(
        { width: props.width ? 'min(100%, ' + props.width + 'px)' : undefined },
        props.style,
      )}
    >
      <div className={'kms-dialog__head'}>
        <h2 id={id + '-t'} className={'kms-dialog__title'}>
          {props.title}
        </h2>
        {props.closable === false ? null : (
          <Button
            variant={'ghost'}
            icon={'close'}
            iconOnly={true}
            ariaLabel={'Закрыть'}
            onClick={props.onOpenChange ? () => props.onOpenChange?.(false) : undefined}
          />
        )}
      </div>
      {props.description ? (
        <p className={'kms-dialog__desc'}>{renderParts(props.description)}</p>
      ) : null}
      {props.children}
      {props.actions ? <div className={'kms-dialog__actions'}>{props.actions}</div> : null}
    </div>
  );
  if (props.scrim === false) return box;
  return (
    <div
      className={cx('kms-scrim', props.placement === 'top' && 'kms-scrim--top')}
      style={props.contained ? { position: 'absolute' } : undefined}
    >
      {box}
    </div>
  );
}
