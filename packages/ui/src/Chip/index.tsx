import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { ChipProps } from '../types';

export function Chip(props: ChipProps) {
  return (
    <button
      type={'button'}
      className={cx('kms-chip', props.active && 'kms-chip--active')}
      aria-pressed={props.active}
      onClick={props.onClick}
    >
      {props.icon ? <Icon name={props.icon} size={15} /> : null}
      {props.children}
    </button>
  );
}
