import * as React from 'react';
import { Avatar } from '../Avatar/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { AccountMenuProps } from '../types';

export function AccountMenu(props: AccountMenuProps) {
  var focused = props.focused === undefined ? 0 : props.focused;
  var menu = React.useRef<HTMLDivElement>(null);
  var interactive = !!(props.onAccount || props.onKms || props.onSignOut);
  React.useEffect(
    function () {
      if (props.autoFocus) menu.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    },
    [props.autoFocus],
  );
  var items = [
    {
      title: 'Аккаунт',
      hint: 'Профиль, вход через Google, ключ API',
      icon: 'user',
      action: props.onAccount,
    },
    {
      title: 'Настройки KMS',
      hint: 'Язык, тема, помощник распознавания на этом компьютере',
      icon: 'settings',
      action: props.onKms,
    },
  ];
  function keyboard(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!interactive) return;
    var entries = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'),
    );
    var index = entries.indexOf(document.activeElement as HTMLElement);
    var next = -1;
    if (event.key === 'ArrowDown') next = (index + 1) % entries.length;
    else if (event.key === 'ArrowUp') next = (index - 1 + entries.length) % entries.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = entries.length - 1;
    else if (event.key === 'Escape' && props.onClose) {
      event.stopPropagation();
      props.onClose();
      return;
    } else return;
    event.preventDefault();
    entries[next]?.focus();
  }
  return (
    <div className={cx('kms-menu', props.docked && 'kms-menu--docked')} style={props.style}>
      <div className={'kms-menu__head'}>
        <Avatar initial={(props.name || '?').charAt(0)} size={36} tone={'amber'} />
        <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <span style={{ fontWeight: 600, fontSize: 15 }}>{props.name}</span>
          {props.email ? (
            <span
              style={{
                fontSize: 13,
                color: 'var(--ink-muted)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {props.email}
            </span>
          ) : null}
        </span>
      </div>
      <div
        ref={menu}
        role={'menu'}
        aria-label={'Аккаунт и KMS'}
        style={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        onKeyDown={keyboard}
      >
        {items.map(function (it, i) {
          return (
            <button
              key={it.title}
              type={'button'}
              role={'menuitem'}
              className={'kms-menuitem'}
              data-focused={i === focused && !interactive ? 'true' : undefined}
              tabIndex={i === focused ? 0 : -1}
              onClick={it.action}
            >
              <Icon name={it.icon} size={20} color={'var(--navy)'} strokeWidth={1.5} />
              <span>
                <span className={'kms-menuitem__title'}>{it.title}</span>
                <span className={'kms-menuitem__hint'}>{it.hint}</span>
              </span>
            </button>
          );
        })}
        <div role={'separator'} className={'kms-menu__sep'} />
        <button
          type={'button'}
          role={'menuitem'}
          className={'kms-menuitem'}
          tabIndex={-1}
          style={{ alignItems: 'center' }}
          onClick={props.onSignOut}
        >
          <Icon name={'logout'} size={20} color={'var(--navy)'} strokeWidth={1.5} />
          <span>{props.signOutLabel || 'Выйти'}</span>
        </button>
      </div>
    </div>
  );
}
