import { h } from '../lib/react';
import type { NavGroupProps } from '../types';

export function NavGroup(props: NavGroupProps) {
  return (
    <div className={'kms-navgroup'}>
      <span className={'kms-navgroup__label'}>{props.label}</span>
      {props.children}
    </div>
  );
}
