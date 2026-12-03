import { Icon } from '../Icon/index';
import { Fragment, h } from '../lib/react';
import type { GoogleButtonProps } from '../types';

// ---- Sign-in and invitation (screen 13) ----
export function GoogleButton(props: GoogleButtonProps) {
  var pending = props.state === 'pending';
  // Pending keeps the button focusable (aria-disabled) so focus is not lost, and announces the state.
  return (
    <Fragment>
      <button
        type={'button'}
        ref={props.buttonRef}
        className={'kms-btn kms-btn--secondary kms-btn--lg kms-google'}
        disabled={props.disabled}
        aria-disabled={pending ? 'true' : undefined}
        aria-busy={pending ? 'true' : undefined}
        onClick={pending ? undefined : props.onClick}
      >
        <Icon name={pending ? 'refresh' : 'google'} size={20} strokeWidth={2} />
        {pending
          ? props.pendingLabel || 'Открыто окно Google…'
          : props.children || 'Войти через Google'}
      </button>
      <span role={'status'} className={'kms-vh'}>
        {pending ? 'Открыто окно входа Google. Завершите вход в нём.' : ''}
      </span>
    </Fragment>
  );
}
