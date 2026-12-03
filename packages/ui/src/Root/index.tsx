import { cx, h, inertAttribute } from '../lib/react';
import type { RootProps } from '../types';

export function Root(props: RootProps): React.JSX.Element {
  return h(
    'div',
    {
      className: cx('kms-root', props.className),
      style: props.style,
      inert: inertAttribute(props.inert),
      'aria-hidden': props.inert ? 'true' : undefined,
    },
    props.children,
  );
}
