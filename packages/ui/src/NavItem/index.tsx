import { Avatar } from '../Avatar/index';
import { Icon } from '../Icon/index';
import { Fragment, cx, h } from '../lib/react';
import type { NavItemProps } from '../types';

export function NavItem(props: NavItemProps) {
  var account = props.variant === 'account';
  var inner = (
    <Fragment>
      {account ? (
        <Avatar
          initial={props.initial || (props.label || '?').charAt(0)}
          size={28}
          tone={'amber'}
        />
      ) : (
        <Icon name={props.icon || 'page'} style={{ opacity: 0.9 }} />
      )}
      <span className={'kms-navitem__label'}>{props.label}</span>
      {props.count !== undefined ? (
        <span className={'kms-navitem__count'}>{props.count}</span>
      ) : null}
      {account ? (
        <Icon name={'chevronUpDown'} size={16} strokeWidth={1.8} color={'var(--on-navy-muted)'} />
      ) : null}
    </Fragment>
  );
  var style = undefined;
  var cls = cx(
    'kms-navitem',
    account && 'kms-navitem--account',
    props.indent && 'kms-navitem--indent',
  );
  if (props.as === 'button' || account) {
    return (
      <button
        type={'button'}
        className={cls}
        style={style}
        title={props.label}
        aria-current={props.current ? 'page' : undefined}
        aria-label={props.ariaLabel || (account ? 'Меню аккаунта: ' + props.label : undefined)}
        aria-haspopup={account ? 'menu' : undefined}
        aria-expanded={account ? !!props.expanded : undefined}
        onClick={props.onClick}
      >
        {inner}
      </button>
    );
  }
  return (
    <a
      className={cls}
      href={props.href || '#'}
      style={style}
      title={props.label}
      aria-current={props.current ? 'page' : undefined}
    >
      {inner}
    </a>
  );
}
