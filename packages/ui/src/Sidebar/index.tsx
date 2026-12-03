import * as React from 'react';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { SidebarProps } from '../types';

export function Sidebar(props: SidebarProps) {
  var st = React.useState(!!props.collapsed);
  var collapsed = st[0],
    setCollapsed = st[1];
  React.useEffect(
    function () {
      setCollapsed(!!props.collapsed);
    },
    [props.collapsed],
  );
  var id = React.useId ? React.useId() : 'kms-sb';
  function toggle() {
    setCollapsed(!collapsed);
    if (props.onToggle) props.onToggle(!collapsed);
  }
  var toggleBtn = (
    <button
      type={'button'}
      className={'kms-sidebar__iconbtn'}
      onClick={toggle}
      aria-expanded={!collapsed}
      aria-controls={id}
      aria-label={collapsed ? 'Развернуть боковую панель' : 'Свернуть боковую панель'}
      title={collapsed ? 'Развернуть' : 'Свернуть'}
    >
      <Icon name={collapsed ? 'sidebarExpand' : 'sidebarCollapse'} />
    </button>
  );
  var create = (
    <button
      type={'button'}
      className={'kms-sidebar__iconbtn kms-sidebar__create'}
      onClick={props.onCreate}
      aria-label={props.createLabel || 'Создать'}
      title={props.createLabel || 'Создать'}
    >
      <Icon name={'plus'} />
    </button>
  );
  return (
    <nav
      className={cx('kms-sidebar', collapsed && 'kms-sidebar--collapsed', props.className)}
      aria-label={props.label || 'Навигация по пространству'}
      style={props.style}
    >
      <div className={'kms-sidebar__brand'}>
        <span className={'kms-sidebar__product'}>{props.product || 'KMS'}</span>
        <span className={'kms-sidebar__tools'}>
          {create}
          {toggleBtn}
        </span>
      </div>
      <div id={id} className={'kms-sidebar__scroll'}>
        {props.children}
      </div>
      {props.footer ? (
        <div className={'kms-sidebar__footer kms-sidebar__footer--fixed'}>{props.footer}</div>
      ) : null}
    </nav>
  );
}
