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
  const [opened, setOpen] = React.useState(false);
  const [moving, grab] = React.useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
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
      props.editing ? { inert: true } : null,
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
      draggable={!!props.onDropWidget}
      onDragStart={(e) => e.dataTransfer.setData('application/x-kms-widget', props.kind)}
      onKeyDown={
        props.onMove
          ? (event) => {
              const buttons = Array.from(event.currentTarget.querySelectorAll('button'));
              const i = buttons.indexOf(event.target as HTMLButtonElement);
              const key = event.key;
              if (
                i === 0 &&
                moving &&
                ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)
              ) {
                event.preventDefault();
                props.onMove?.(key === 'ArrowLeft' || key === 'ArrowUp' ? -1 : 1);
                return;
              }
              if (key === 'Escape') {
                grab(false);
                return;
              }
              if (!['ArrowLeft', 'ArrowRight'].includes(key)) return;
              event.preventDefault();
              buttons[
                (i + (key === 'ArrowLeft' ? -1 : 1) + buttons.length) % buttons.length
              ].focus();
            }
          : undefined
      }
      aria-label={'Виджет «' + name + '»'}
      className={cx('kms-toolbar', phone && 'kms-toolbar--phone')}
    >
      <Button
        variant={'ghost'}
        icon={'grip'}
        onClick={props.onMove ? () => grab(!moving) : undefined}
        pressed={props.onMove ? moving : undefined}
        iconOnly={true}
        tabIndex={0}
        ariaLabel={
          phone
            ? 'Перетащить виджет «' + name + '». Удерживайте и ведите'
            : 'Перетащить виджет «' + name + '». Пробел — взять, стрелки — переместить'
        }
        style={{ cursor: 'grab' }}
      />
      {props.onMove ? (
        <span className={'kms-vh'} aria-live={'polite'}>
          {moving ? 'Виджет «' + name + '» взят. Стрелки перемещают, Escape отпускает' : ''}
        </span>
      ) : null}
      <span className={'kms-toolbar__label'}>
        <span className={'kms-toolbar__kind'}>{props.kind}</span>
        {phone ? null : ' · '}
        {phone ? null : width === 'full' ? 'во всю ширину' : 'половина ширины'}
      </span>
      <Button
        variant={'ghost'}
        icon={'dots'}
        ref={trigger}
        onClick={props.onWidth ? () => setOpen(!opened) : undefined}
        iconOnly={true}
        tabIndex={-1}
        hasPopup={phone ? 'dialog' : 'menu'}
        expanded={!!props.menuOpen || opened}
        controls={props.menuOpen || opened ? menuId : undefined}
        ariaLabel={'Действия с виджетом «' + name + '»'}
      />
      <Button
        variant={'ghost'}
        tone={'danger'}
        onClick={props.onRemove}
        icon={'close'}
        iconOnly={true}
        tabIndex={-1}
        ariaLabel={'Убрать виджет «' + name + '»'}
      />
    </div>
  );
  return (
    <li
      className={cls}
      style={props.style}
      onDragOver={props.onDropWidget ? (e) => e.preventDefault() : undefined}
      onDrop={
        props.onDropWidget
          ? (e) => {
              e.preventDefault();
              props.onDropWidget?.(e.dataTransfer.getData('application/x-kms-widget'));
            }
          : undefined
      }
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setOpen(false);
          grab(false);
        }
      }}
      onKeyDown={(e) => {
        if (opened && e.key === 'Escape') {
          e.preventDefault();
          close();
        }
      }}
    >
      {toolbar}
      {(props.menuOpen || opened) && !phone ? (
        <div className={'kms-toolbar__menu'}>
          <WidgetActionsMenu
            id={menuId}
            label={'Действия с виджетом «' + name + '»'}
            width={width}
            focusChecked={!props.onWidth}
            onWidth={
              props.onWidth
                ? (w) => {
                    close();
                    props.onWidth?.(w);
                  }
                : undefined
            }
            onMove={(d) => {
              close();
              props.onMove?.(d);
            }}
            first={props.first}
            last={props.last}
          />
        </div>
      ) : null}
      {body}
    </li>
  );
}
