import * as React from 'react';
import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { WidgetActionsMenuProps } from '../types';

export function WidgetActionsMenu(props: WidgetActionsMenuProps) {
  const menu = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (props.onWidth) menu.current?.querySelector<HTMLElement>('[aria-checked=true]')?.focus();
  }, []);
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
      ref={menu}
      onKeyDown={
        props.onWidth
          ? (event) => {
              if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
              event.preventDefault();
              const items = Array.from(
                event.currentTarget.querySelectorAll('button:not(:disabled)'),
              ) as HTMLButtonElement[];
              const i = items.indexOf(document.activeElement as HTMLButtonElement);
              items[
                event.key === 'Home'
                  ? 0
                  : event.key === 'End'
                    ? items.length - 1
                    : (i + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length
              ]?.focus();
            }
          : undefined
      }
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
            onClick: () => props.onWidth?.('half'),
            'data-focused': !full && props.focusChecked ? 'true' : undefined,
          },
          check(!full),
        )}
        {item(
          'Во всю ширину',
          {
            role: 'menuitemradio',
            'aria-checked': String(full),
            onClick: () => props.onWidth?.('full'),
            'data-focused': full && props.focusChecked ? 'true' : undefined,
          },
          check(full),
        )}
      </div>
      <div role={'separator'} className={'kms-menu__sep'} />
      {item(
        'Переместить выше',
        { role: 'menuitem', disabled: props.first, onClick: () => props.onMove?.(-1) },
        <Icon name={'arrowUp'} size={16} color={'var(--navy)'} strokeWidth={1.7} />,
      )}
      {item(
        'Переместить ниже',
        { role: 'menuitem', disabled: props.last, onClick: () => props.onMove?.(1) },
        <Icon name={'arrowDown'} size={16} color={'var(--navy)'} strokeWidth={1.7} />,
      )}
      <div role={'separator'} className={'kms-menu__sep'} />
      {item(
        'Параметры виджета…',
        // The prototype has no widget settings yet, so the entry stays visible but unavailable.
        { role: 'menuitem', disabled: !!props.onWidth },
        <Icon name={'settings'} size={16} color={'var(--navy)'} />,
      )}
    </div>
  );
}
