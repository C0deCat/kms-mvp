import * as React from 'react';
import { PHONE_CAMERA_STEP } from '../BoardCanvas/index';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { BoardToolbarProps } from '../types';

// ---- Boards, board chat and dice (screen 9, ADR 0048–0050) ----
export var BOARD_TOOLS = [
  { id: 'select', icon: 'cursor', label: 'Выбор', key: 'V' },
  { id: 'text', icon: 'text', label: 'Текст', key: 'T' },
  { id: 'note', icon: 'note', label: 'Заметка', key: 'N' },
  { id: 'shape', icon: 'shape', label: 'Фигура', key: 'R' },
  { id: 'arrow', icon: 'arrowRight', label: 'Стрелка', key: 'A' },
  { id: 'image', icon: 'image', label: 'Изображение', key: 'I' },
  { id: 'page', icon: 'page', label: 'Страница или запись', key: 'P' },
];

// The phone toolbar controls the camera only. A directional pad is the single-tap alternative to dragging.
export function PhoneBoardToolbar(props: BoardToolbarProps) {
  var [open, setOpen] = React.useState(!!props.startPanOpen);
  var directions = React.useId();
  function tool(icon: string, label: string, action: (() => void) | undefined, extra?: object) {
    return h(
      Button,
      Object.assign(
        {
          variant: 'ghost' as const,
          size: 'sm' as const,
          icon: icon,
          iconOnly: true,
          ariaLabel: label,
          onClick: action,
        },
        extra,
      ),
    );
  }
  function move(x: number, y: number) {
    return function () {
      if (props.onPan) props.onPan(x, y);
    };
  }
  return (
    <div className={'kms-boardtools-phone'}>
      {open ? (
        <div
          id={directions}
          className={'kms-boardtools-phone__directions'}
          role={'group'}
          aria-label={'Перемещение по доске'}
        >
          {tool('chevronUp', 'Перейти выше', move(0, PHONE_CAMERA_STEP), {
            className: 'kms-boardtools-phone__up',
          })}
          {tool('chevronLeft', 'Перейти левее', move(PHONE_CAMERA_STEP, 0))}
          {tool('chevronDown', 'Перейти ниже', move(0, -PHONE_CAMERA_STEP))}
          {tool('chevronRight', 'Перейти правее', move(-PHONE_CAMERA_STEP, 0))}
        </div>
      ) : null}
      <div
        className={'kms-board__zoom kms-board__zoom--phone'}
        role={'group'}
        aria-label={'Перемещение и масштаб'}
      >
        {tool(
          'move',
          'Перемещение по доске',
          function () {
            setOpen(!open);
          },
          { expanded: open, controls: open ? directions : undefined },
        )}
        {tool('minus', 'Уменьшить', props.onZoomOut)}
        <span ref={props.zoomRef} className={'kms-board__zoomvalue'}>
          {props.zoomLabel || '100 %'}
        </span>
        {tool('plus', 'Увеличить', props.onZoomIn)}
        {tool('fit', 'Показать всю доску', props.onFit)}
      </div>
    </div>
  );
}

// The desktop board tools use one tab stop and letter shortcuts.
export function BoardToolbar(props: BoardToolbarProps) {
  if (props.layout === 'phone') return h(PhoneBoardToolbar, props);
  var active = props.active || 'select';
  var select = props.onSelect;
  type Tool = NonNullable<BoardToolbarProps['active']>;
  function keyboard(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!select || event.altKey || event.ctrlKey || event.metaKey) return;
    var index = BOARD_TOOLS.findIndex(function (t) {
      return t.id === active;
    });
    var next = -1;
    if (event.key === 'ArrowDown') next = (index + 1) % BOARD_TOOLS.length;
    else if (event.key === 'ArrowUp') next = (index - 1 + BOARD_TOOLS.length) % BOARD_TOOLS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = BOARD_TOOLS.length - 1;
    else
      next = BOARD_TOOLS.findIndex(function (t) {
        return t.key === event.key.toUpperCase();
      });
    if (next < 0) return;
    event.preventDefault();
    event.stopPropagation();
    select(BOARD_TOOLS[next].id as Tool);
    var buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button');
    buttons[next]?.focus();
  }
  return (
    <div
      ref={props.toolbarRef}
      role={'toolbar'}
      aria-label={'Инструменты доски'}
      aria-orientation={'vertical'}
      className={'kms-boardtools'}
      onKeyDown={select ? keyboard : undefined}
    >
      {BOARD_TOOLS.map(function (t) {
        var on = t.id === active;
        return (
          <button
            key={t.id}
            type={'button'}
            className={'kms-boardtools__tool'}
            aria-pressed={Boolean(on)}
            tabIndex={on ? 0 : -1}
            aria-label={t.label}
            aria-keyshortcuts={t.key}
            title={t.label + ' · ' + t.key}
            onClick={
              select
                ? function () {
                    select!(t.id as Tool);
                  }
                : undefined
            }
          >
            <Icon name={t.icon} size={20} strokeWidth={1.6} />
          </button>
        );
      })}
    </div>
  );
}
