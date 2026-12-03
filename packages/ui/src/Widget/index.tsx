import * as React from 'react';
import { Button } from '../Button/index';
import { WidgetActionsMenu } from '../WidgetActionsMenu/index';
import { Fragment, cx, h } from '../lib/react';
import type { WidgetProps } from '../types';

// A subtitle is text, a node, or a list of parts ({text, href}) joined with a middle dot.
export function renderSubtitle(sub: WidgetProps['subtitle']) {
  if (!Array.isArray(sub)) return sub;
  return sub.map(function (p, i) {
    var part = typeof p === 'string' ? p : p.href ? <a href={p.href}>{p.text}</a> : p.text;
    return (
      <Fragment key={i}>
        {i ? ' · ' : null}
        {part}
      </Fragment>
    );
  });
}

export function Widget(props: WidgetProps) {
  var autoId = React.useId ? React.useId() : 'kms-w';
  var headingId = props.id || autoId;
  var menuId = headingId + '-menu';
  var width = props.width || 'half';
  var name = props.title || props.kind;
  var head = props.hideHeader ? null : (
    <div className={'kms-widget__head'}>
      <div className={'kms-widget__titles'}>
        <h3 id={headingId} className={'kms-widget__title'}>
          {props.title || props.kind}
        </h3>
        {props.subtitle ? (
          <span className={'kms-widget__sub'}>{renderSubtitle(props.subtitle)}</span>
        ) : null}
      </div>
      {props.action ? (
        <span className={'kms-widget__action'}>{props.action}</span>
      ) : props.actionLabel ? (
        <a className={'kms-widget__action'} href={props.actionHref || '#'}>
          {props.actionLabel}
        </a>
      ) : null}
    </div>
  );
  var body = h(
    'div',
    Object.assign(
      {
        className: cx('kms-widget__body', props.toolsInHeader && 'kms-widget__body--tools'),
        style: props.bodyStyle,
      },
      props.editing ? { inert: 'true' } : null,
    ),
    head,
    props.children,
  );
  var cls = cx(
    'kms-widget',
    'kms-widget--' + width,
    props.appearance === 'inline' && 'kms-widget--inline',
    props.editing && 'kms-widget--editing',
    props.className,
  );
  if (!props.editing) {
    return (
      <section
        className={cls}
        aria-labelledby={props.hideHeader ? undefined : headingId}
        style={props.style}
      >
        {body}
      </section>
    );
  }
  var phone = props.layout === 'phone';
  var toolbar = (
    <div
      role={'toolbar'}
      aria-label={'Виджет «' + name + '»'}
      className={cx('kms-toolbar', phone && 'kms-toolbar--phone')}
    >
      <Button
        variant={'ghost'}
        icon={'grip'}
        iconOnly={true}
        tabIndex={0}
        ariaLabel={
          phone
            ? 'Перетащить виджет «' + name + '». Удерживайте и ведите'
            : 'Перетащить виджет «' + name + '». Пробел — взять, стрелки — переместить'
        }
        style={{ cursor: 'grab' }}
      />
      <span className={'kms-toolbar__label'}>
        <span className={'kms-toolbar__kind'}>{props.kind}</span>
        {phone ? null : ' · '}
        {phone ? null : width === 'full' ? 'во всю ширину' : 'половина ширины'}
      </span>
      <Button
        variant={'ghost'}
        icon={'dots'}
        iconOnly={true}
        tabIndex={-1}
        hasPopup={phone ? 'dialog' : 'menu'}
        expanded={!!props.menuOpen}
        controls={props.menuOpen ? menuId : undefined}
        ariaLabel={'Действия с виджетом «' + name + '»'}
      />
      <Button
        variant={'ghost'}
        tone={'danger'}
        icon={'close'}
        iconOnly={true}
        tabIndex={-1}
        ariaLabel={'Убрать виджет «' + name + '»'}
      />
    </div>
  );
  return (
    <li className={cls} style={props.style}>
      {toolbar}
      {props.menuOpen && !phone ? (
        <div className={'kms-toolbar__menu'}>
          <WidgetActionsMenu
            id={menuId}
            label={'Действия с виджетом «' + name + '»'}
            width={width}
            focusChecked={true}
            first={props.first}
            last={props.last}
          />
        </div>
      ) : null}
      {body}
    </li>
  );
}
