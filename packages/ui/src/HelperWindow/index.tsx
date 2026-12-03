import * as React from 'react';
import { h } from '../lib/react';
import type { HelperWindowProps } from '../types';

// A desktop window frame for the local helper (a separate small app, not a browser page).
export function HelperWindow(props: HelperWindowProps) {
  var id = React.useId ? React.useId() : 'kms-hw';
  return (
    <section className={'kms-hwin'} aria-labelledby={id} style={props.style}>
      <div className={'kms-hwin__bar'}>
        <span className={'kms-auth__mark kms-hwin__mark'} aria-hidden={'true'}>
          {'K'}
        </span>
        <span id={id} className={'kms-hwin__title'}>
          {props.title || 'KMS · Помощник распознавания'}
        </span>
        <span className={'kms-hwin__controls'} aria-hidden={'true'}>
          <span />
          <span />
        </span>
      </div>
      <div className={'kms-hwin__body'}>{props.children}</div>
    </section>
  );
}
