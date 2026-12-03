import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { FileAccessProps } from '../types';

export function FileAccess(props: FileAccessProps) {
  var restricted = !!props.restricted;
  return (
    <span className={cx('kms-fileaccess', restricted && 'kms-fileaccess--restricted')}>
      <Icon name={restricted ? 'lock' : 'users'} size={14} strokeWidth={1.8} />
      {props.label}
    </span>
  );
}
