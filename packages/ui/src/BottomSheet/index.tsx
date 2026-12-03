import * as React from 'react';
import { renderParts } from '../Breadcrumbs/index';
import { Icon } from '../Icon/index';
import { SheetActions, takeSlot } from '../SheetActions/index';
import { cx, h } from '../lib/react';
import type { BottomSheetProps } from '../types';

// A bottom sheet for menus, pickers, panels and short dialogs on a phone (ADR 0053).
export function BottomSheet(props: BottomSheetProps) {
  var id = React.useId ? React.useId() : 'kms-bs';
  var parts = takeSlot(props.children, SheetActions);
  var sheet = (
    <section
      role={props.role || 'dialog'}
      aria-modal={props.modal === false ? undefined : 'true'}
      aria-labelledby={props.title ? id + '-t' : undefined}
      aria-label={props.title ? undefined : props.label}
      className={cx(
        'kms-sheet',
        props.full && 'kms-sheet--full',
        props.flush && 'kms-sheet--flush',
      )}
      style={props.style}
    >
      <span className={'kms-sheet__grabber'} aria-hidden={'true'} />
      {props.title ? (
        <div className={'kms-sheet__head'}>
          {props.backLabel
            ? h(
                props.backHref ? 'a' : 'button',
                {
                  type: props.backHref ? undefined : 'button',
                  href: props.backHref,
                  className: 'kms-mobilebar__btn kms-sheet__back',
                  'aria-label': props.backLabel,
                  title: props.backLabel,
                },
                <Icon name={'chevronLeft'} size={22} />,
              )
            : null}
          <div className={'kms-sheet__titles'}>
            <h2 id={id + '-t'} className={'kms-sheet__title'}>
              {props.title}
            </h2>
            {props.description ? (
              <p className={'kms-sheet__desc'}>{renderParts(props.description)}</p>
            ) : null}
          </div>
          {props.closable === false
            ? null
            : h(
                props.closeHref ? 'a' : 'button',
                {
                  type: props.closeHref ? undefined : 'button',
                  href: props.closeHref,
                  className: 'kms-mobilebar__btn kms-sheet__close',
                  'aria-label': props.closeLabel || 'Закрыть',
                  title: props.closeLabel || 'Закрыть',
                },
                <Icon name={'close'} size={22} />,
              )}
        </div>
      ) : null}
      <div className={'kms-sheet__body'}>{parts.rest}</div>
      {parts.slot}
      {props.actions ? (
        <div
          className={cx('kms-sheet__actions', props.stackActions && 'kms-sheet__actions--stack')}
        >
          {props.actions}
        </div>
      ) : null}
    </section>
  );
  if (props.scrim === false) return sheet;
  return (
    <div
      className={'kms-sheet-layer'}
      style={props.contained === false ? { position: 'fixed' } : undefined}
    >
      <div className={'kms-sheet-layer__scrim'} aria-hidden={'true'} />
      {sheet}
    </div>
  );
}
