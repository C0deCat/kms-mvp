import * as React from 'react';

export const h = React.createElement;
export const Fragment = React.Fragment;

export function cx(...classes: unknown[]) {
  return classes.filter(Boolean).join(' ');
}

// The published canvas may still supply React 18, which passes through inert as a string.
export function inertAttribute(inert?: boolean) {
  if (!inert) return undefined;
  return React.version.startsWith('18.') ? '' : true;
}
