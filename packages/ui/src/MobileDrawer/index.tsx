import { Icon } from '../Icon/index';
import { takeSlot } from '../SheetActions/index';
import { SidebarFooter } from '../SidebarFooter/index';
import { h } from '../lib/react';
import type { MobileDrawerProps } from '../types';

// The sidebar as a left drawer on a phone (ADR 0053). Children are NavGroup and NavItem, as in Sidebar.
export function MobileDrawer(props: MobileDrawerProps) {
  var parts = takeSlot(props.children, SidebarFooter);
  var footer = props.footer || (parts.slot.length ? parts.slot : null);
  var panel = (
    <nav
      className={'kms-mobiledrawer__panel'}
      aria-label={props.label || 'Навигация по пространству'}
    >
      <div className={'kms-mobiledrawer__head'}>
        <span className={'kms-sidebar__product'}>{props.product || 'KMS'}</span>
        <span className={'kms-mobiledrawer__tools'}>
          {props.create === false ? null : (
            <button
              type={'button'}
              className={'kms-mobilebar__btn'}
              aria-label={props.createLabel || 'Создать'}
              title={props.createLabel || 'Создать'}
            >
              <Icon name={'plus'} size={22} />
            </button>
          )}
          {h(
            props.closeHref ? 'a' : 'button',
            {
              href: props.closeHref,
              type: props.closeHref ? undefined : 'button',
              className: 'kms-mobilebar__btn',
              'aria-label': 'Закрыть боковую панель',
              title: 'Закрыть',
            },
            <Icon name={'close'} size={22} />,
          )}
        </span>
      </div>
      {props.header ? <div className={'kms-mobiledrawer__header'}>{props.header}</div> : null}
      <div className={'kms-mobiledrawer__scroll'}>{parts.rest}</div>
      {footer ? <div className={'kms-mobiledrawer__footer'}>{footer}</div> : null}
    </nav>
  );
  return (
    <div
      className={'kms-mobiledrawer'}
      role={'dialog'}
      aria-modal={props.modal === false ? undefined : 'true'}
      aria-label={props.label || 'Навигация по пространству'}
      style={props.contained === false ? { position: 'fixed' } : undefined}
    >
      {panel}
      <div className={'kms-mobiledrawer__scrim'} aria-hidden={'true'} />
    </div>
  );
}
