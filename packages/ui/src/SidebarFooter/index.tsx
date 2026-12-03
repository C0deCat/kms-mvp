import { h } from '../lib/react';
import type { SidebarFooterProps } from '../types';

export function SidebarFooter(props: SidebarFooterProps) {
  return <div className={'kms-sidebar__footer'}>{props.children}</div>;
}
