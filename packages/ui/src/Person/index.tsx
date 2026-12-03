import { Avatar } from '../Avatar/index';
import { h } from '../lib/react';
import type { PersonProps } from '../types';

export function Person(props: PersonProps) {
  return (
    <span className={'kms-person'}>
      <Avatar initial={props.initial || (props.name || '?').charAt(0)} size={props.size || 22} />
      {props.name}
    </span>
  );
}
