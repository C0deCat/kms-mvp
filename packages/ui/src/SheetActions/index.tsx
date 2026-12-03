import * as React from 'react';
import { cx, h } from '../lib/react';
import type { SheetActionsProps } from '../types';

// Split children into those of the given component type and the rest (artboards cannot pass markup in props).
export function takeSlot(children: React.ReactNode, type: React.ElementType) {
  const slot: React.ReactNode[] = [];
  const rest: React.ReactNode[] = [];
  // A canvas runtime may wrap each component (an error boundary), so look one level in as well.
  function is(c: React.ReactNode) {
    if (!React.isValidElement<{ children?: React.ReactNode }>(c)) return false;
    if (c.type === type) return true;
    var inner = c.props && c.props.children;
    if (Array.isArray(inner)) inner = inner.length === 1 ? inner[0] : null;
    return React.isValidElement(inner) && inner.type === type;
  }
  React.Children.toArray(children).forEach(function (c) {
    (is(c) ? slot : rest).push(c);
  });
  return { slot: slot, rest: rest };
}

// The action row of a BottomSheet. Pass it as the sheet's last child.
export function SheetActions(props: SheetActionsProps) {
  return (
    <div className={cx('kms-sheet__actions', props.stack && 'kms-sheet__actions--stack')}>
      {props.children}
    </div>
  );
}
