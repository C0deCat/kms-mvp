import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { WorkspaceHeadingProps } from '../types';

export function WorkspaceHeading(props: WorkspaceHeadingProps) {
  var name = props.workspace || 'Пространство';
  var open = !!(props.expanded && props.children);
  var heading = (
    <h1
      className={'kms-heading'}
      ref={props.headingRef}
      tabIndex={props.headingRef ? -1 : undefined}
    >
      {props.prefix || 'Поиск в пространстве'}
      <button
        type={'button'}
        ref={props.buttonRef}
        onClick={props.onToggle}
        className={'kms-switcher'}
        aria-haspopup={'menu'}
        aria-expanded={props.expanded ? 'true' : 'false'}
      >
        {props.displayName ?? '«' + name + '»'}
        <span className={'kms-vh'}>{props.changeLabel ?? ' (сменить пространство)'}</span>
        <Icon name={open ? 'chevronUp' : 'chevronDown'} size={22} strokeWidth={1.8} />
      </button>
    </h1>
  );
  if (!open) return heading;
  // The open switcher: the workspace menu hangs under the heading, over the page.
  return (
    <div className={'kms-headingwrap'}>
      {heading}
      <div className={'kms-headingwrap__menu'}>{props.children}</div>
    </div>
  );
}
