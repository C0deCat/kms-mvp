import type * as React from 'react';
import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { WidgetActionsMenuProps } from '../types';

export function WidgetActionsMenu(props: WidgetActionsMenuProps) {
  var full = props.width === 'full';
  function item(label: string, extra: object, lead: React.ReactNode) {
    return h(
      'button',
      Object.assign({ type: 'button', className: 'kms-menuitem', tabIndex: -1 }, extra),
      lead || <span />,
      label,
    );
  }
  var check = function (on: boolean) {
    return on ? <Icon name={'check'} size={16} strokeWidth={2} color={'var(--navy)'} /> : <span />;
  };
  return (
    <div
      id={props.id}
      role={'menu'}
      aria-label={props.label}
      className={'kms-menu kms-menu--compact'}
      style={props.style}
    >
      <div role={'group'} aria-label={'Ширина'}>
        {item(
          'Половина ширины',
          {
            role: 'menuitemradio',
            'aria-checked': String(!full),
            'data-focused': !full && props.focusChecked ? 'true' : undefined,
          },
          check(!full),
        )}
        {item(
          'Во всю ширину',
          {
            role: 'menuitemradio',
            'aria-checked': String(full),
            'data-focused': full && props.focusChecked ? 'true' : undefined,
          },
          check(full),
        )}
      </div>
      <div role={'separator'} className={'kms-menu__sep'} />
      {item(
        'Переместить выше',
        { role: 'menuitem', disabled: props.first },
        <Icon name={'arrowUp'} size={16} color={'var(--navy)'} strokeWidth={1.7} />,
      )}
      {item(
        'Переместить ниже',
        { role: 'menuitem', disabled: props.last },
        <Icon name={'arrowDown'} size={16} color={'var(--navy)'} strokeWidth={1.7} />,
      )}
      <div role={'separator'} className={'kms-menu__sep'} />
      {item(
        'Параметры виджета…',
        { role: 'menuitem' },
        <Icon name={'settings'} size={16} color={'var(--navy)'} />,
      )}
    </div>
  );
}
