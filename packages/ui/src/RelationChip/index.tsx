import { Icon } from '../Icon/index';
import { Fragment, h } from '../lib/react';
import type { RelationChipProps } from '../types';

export function RelationChip(props: RelationChipProps) {
  // One line: a long name is cut with an ellipsis and stays whole in the tooltip and the accessible name (ADR 0051).
  var full = typeof props.children === 'string' ? props.children : undefined;
  var inner = (
    <Fragment>
      <Icon name={'relation'} size={12} strokeWidth={2} />
      <span className={'kms-relation__text'}>{props.children}</span>
    </Fragment>
  );
  return props.href === null ? (
    <span className={'kms-relation'} title={full}>
      {inner}
    </span>
  ) : (
    <a className={'kms-relation'} href={props.href || '#'} title={full}>
      {inner}
    </a>
  );
}
