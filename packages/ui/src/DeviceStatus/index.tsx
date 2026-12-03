import { cx, h } from '../lib/react';
import type { DeviceStatusProps } from '../types';

export var STATUS_DOTS = {
  online: 'kms-dot--online',
  offline: 'kms-dot--offline',
  busy: 'kms-dot--busy',
};

export function DeviceStatus(props: DeviceStatusProps) {
  return (
    <span className={'kms-devstatus'}>
      <span
        className={cx('kms-dot', STATUS_DOTS[props.status] || 'kms-dot--offline')}
        aria-hidden={'true'}
      />
      {props.children}
    </span>
  );
}
