import { Avatar } from '../Avatar/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { AccountMenuProps } from '../types';

export function AccountMenu(props: AccountMenuProps) {
  var focused = props.focused === undefined ? 0 : props.focused;
  var items = [
    { title: 'Аккаунт', hint: 'Профиль, вход через Google, ключ API', icon: 'user' },
    {
      title: 'Настройки KMS',
      hint: 'Язык, тема, помощник распознавания на этом компьютере',
      icon: 'settings',
    },
  ];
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
        role={'menu'}
        aria-label={'Аккаунт и KMS'}
        style={{ display: 'flex', flexDirection: 'column', gap: 2 }}
      >
        {items.map(function (it, i) {
          return (
            <button
              key={it.title}
              type={'button'}
              role={'menuitem'}
              className={'kms-menuitem'}
              data-focused={i === focused ? 'true' : undefined}
              tabIndex={i === focused ? 0 : -1}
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
        >
          <Icon name={'logout'} size={20} color={'var(--navy)'} strokeWidth={1.5} />
          <span>{props.signOutLabel || 'Выйти'}</span>
        </button>
      </div>
    </div>
  );
}
