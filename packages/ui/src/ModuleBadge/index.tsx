import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { ModuleBadgeProps } from '../types';

// The mark of a module's addition to a core surface (ADR 0049): a puzzle piece and the module's name.
export function ModuleBadge(props: ModuleBadgeProps) {
  return (
    <span className={'kms-modbadge'}>
      <Icon name={'puzzle'} size={14} strokeWidth={1.7} />
      {props.children || 'Модуль НРИ'}
    </span>
  );
}
