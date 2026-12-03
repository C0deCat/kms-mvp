import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { WorkspaceMenuProps } from '../types';

// The workspace switcher's menu: the person's workspaces, the current one checked, and «Создать пространство».
export function WorkspaceMenu(props: WorkspaceMenuProps) {
  var items = props.items || [];
  var focused = props.focused;
  return (
    <div className={'kms-menu kms-wsmenu'} style={props.style}>
      <div role={'menu'} aria-label={props.label || 'Пространства'}>
        <div role={'group'} aria-label={'Ваши пространства'}>
          <p className={'kms-wsmenu__label'} aria-hidden={'true'}>
            {'Ваши пространства'}
          </p>
          {items.map(function (w, i) {
            return (
              <a
                key={w.name}
                href={w.href || '#'}
                onClick={
                  props.onSelect
                    ? (event) => {
                        event.preventDefault();
                        props.onSelect?.(i);
                      }
                    : undefined
                }
                role={'menuitemradio'}
                aria-checked={w.current ? 'true' : 'false'}
                className={'kms-menuitem kms-wsmenu__item'}
                data-focused={i === focused ? 'true' : undefined}
                tabIndex={i === focused ? 0 : -1}
              >
                <span className={'kms-wslist__tile'} aria-hidden={'true'}>
                  {(w.name || '?').charAt(0)}
                </span>
                <span className={'kms-wsmenu__text'}>
                  <span className={'kms-menuitem__title'}>{w.name}</span>
                  {w.meta ? <span className={'kms-menuitem__hint'}>{w.meta}</span> : null}
                </span>
                {w.current ? (
                  <Icon name={'check'} size={18} strokeWidth={2} color={'var(--navy)'} />
                ) : (
                  <span />
                )}
              </a>
            );
          })}
        </div>
        <div role={'separator'} className={'kms-menu__sep'} />
        <a
          href={props.createHref || '#'}
          onClick={
            props.onCreate
              ? (event) => {
                  event.preventDefault();
                  props.onCreate?.();
                }
              : undefined
          }
          role={'menuitem'}
          className={'kms-menuitem kms-wsmenu__create'}
          data-focused={focused === items.length ? 'true' : undefined}
          tabIndex={focused === items.length ? 0 : -1}
        >
          <Icon name={'plus'} size={20} color={'var(--navy)'} strokeWidth={1.6} />
          <span className={'kms-menuitem__title'}>
            {props.createLabel || 'Создать пространство'}
          </span>
        </a>
      </div>
    </div>
  );
}
