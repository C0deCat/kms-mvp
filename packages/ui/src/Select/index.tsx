import { cx, h } from '../lib/react';
import type { SelectProps } from '../types';

export function Select(props: SelectProps) {
  return (
    <span className={cx('kms-select', 'kms-select--' + (props.tone || 'neutral'))}>
      {props.children}
    </span>
  );
}
