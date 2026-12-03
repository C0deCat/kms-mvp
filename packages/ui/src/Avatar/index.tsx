import { cx, h } from '../lib/react';
import type { AvatarProps } from '../types';

export function Avatar(props: AvatarProps) {
  var size = props.size || 22;
  return (
    <span
      className={cx('kms-avatar', 'kms-avatar--' + (props.tone || 'navy'))}
      aria-hidden={'true'}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.46) }}
    >
      {props.initial}
    </span>
  );
}
