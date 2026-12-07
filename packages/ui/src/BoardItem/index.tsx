import * as React from 'react';
import { renderParts } from '../Breadcrumbs/index';
import { renderCell } from '../DataTable/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { BoardItemProps } from '../types';

export function num(v: unknown, d: number): number;
export function num(v: unknown, d: undefined): number | undefined;
export function num(v: unknown, d: number | undefined) {
  var n = Number(v);
  return v === undefined || v === null || isNaN(n) ? d : n;
}

// One item on a board. Positions are in board pixels. A preview of a material the viewer cannot open
// is replaced by the neutral `hidden` placeholder: no title, type or excerpt (ADR 0048, US-49).
export function BoardItem(props: BoardItemProps) {
  var kind = props.kind || 'note';
  var x = num(props.x, 0),
    y = num(props.y, 0);
  var arrowId = React.useId ? React.useId() : 'kms-ar';
  if (kind === 'arrow') {
    var x2 = num(props.x2, x + 120),
      y2 = num(props.y2, y);
    var left = Math.min(x, x2) - 10,
      top = Math.min(y, y2) - 10,
      w = Math.abs(x2 - x) + 20,
      hgt = Math.abs(y2 - y) + 20;
    return (
      <svg
        className={cx(
          'kms-bitem',
          'kms-bitem--arrow',
          !props.readOnly && 'kms-bitem--editable',
          props.selected && 'kms-bitem--selected',
        )}
        style={{ left: left, top: top, width: w, height: hgt }}
        viewBox={'0 0 ' + w + ' ' + hgt}
        role={'img'}
        aria-label={props.label || 'Стрелка'}
        {...(props.itemProps as React.SVGAttributes<SVGSVGElement>)}
      >
        <defs>
          <marker
            id={arrowId}
            viewBox={'0 0 10 10'}
            refX={8}
            refY={5}
            markerWidth={7}
            markerHeight={7}
            orient={'auto-start-reverse'}
          >
            <path d={'M0 0L10 5L0 10z'} fill={'currentColor'} />
          </marker>
        </defs>
        <line
          x1={x - left}
          y1={y - top}
          x2={x2 - left}
          y2={y2 - top}
          stroke={'currentColor'}
          strokeWidth={2}
          strokeLinecap={'round'}
          markerEnd={'url(#' + arrowId + ')'}
        />
      </svg>
    );
  }
  var style = { left: x, top: y, width: num(props.w, 200), height: num(props.h, undefined) };
  var handles =
    props.selected && !props.readOnly
      ? ['nw', 'ne', 'sw', 'se'].map(function (c) {
          return (
            <span
              key={c}
              className={'kms-bitem__handle kms-bitem__handle--' + c}
              aria-hidden={'true'}
            />
          );
        })
      : null;
  var cls = cx(
    'kms-bitem',
    'kms-bitem--' + kind,
    kind === 'note' && 'kms-bitem--tone-' + (props.tone || 'amber'),
    kind === 'shape' && props.shape === 'ellipse' && 'kms-bitem--ellipse',
    // An editor drags and resizes items: the move cursor, no text selection, no native drag (F-60).
    !props.readOnly && 'kms-bitem--editable',
    props.selected && 'kms-bitem--selected',
  );
  if (kind === 'hidden') {
    return (
      <div className={cls} style={style} role={'note'} {...props.itemProps}>
        <Icon name={'lock'} size={18} color={'var(--ink-muted)'} />
        <span>
          <strong>{'Нет доступа к материалу'}</strong>
          <span>{'Его видят участники с доступом.'}</span>
        </span>
        {handles}
      </div>
    );
  }
  if (kind === 'page') {
    return (
      <a
        className={cls}
        style={style}
        href={props.href || '#'}
        draggable={props.readOnly ? undefined : false}
        {...props.itemProps}
      >
        <span className={'kms-bitem__kind'}>
          <Icon name={props.icon || 'page'} size={15} color={'var(--navy)'} />
          {props.kindLabel || 'Страница'}
        </span>
        <span className={'kms-bitem__title'}>{props.title}</span>
        {props.excerpt ? (
          <span className={'kms-bitem__excerpt'}>{renderParts(props.excerpt)}</span>
        ) : null}
        {props.properties ? (
          <span className={'kms-bitem__props'}>
            {props.properties.map(function (p) {
              return (
                <span key={p.label}>
                  <span>{p.label}</span> {renderCell(p.value)}
                </span>
              );
            })}
          </span>
        ) : null}
        {handles}
      </a>
    );
  }
  if (kind === 'image') {
    return (
      <figure className={cls} style={style} {...props.itemProps}>
        <img src={props.src} alt={props.alt || ''} draggable={props.readOnly ? undefined : false} />
        {props.caption ? <figcaption>{props.caption}</figcaption> : null}
        {handles}
      </figure>
    );
  }
  if (kind === 'text')
    return (
      <div className={cls} style={style} {...props.itemProps}>
        <p>{props.text}</p>
        {handles}
      </div>
    );
  if (kind === 'shape')
    return (
      <div
        className={cls}
        style={style}
        role={'img'}
        aria-label={props.label || props.text || 'Фигура'}
        {...props.itemProps}
      >
        {props.text ? <span>{props.text}</span> : null}
        {handles}
      </div>
    );
  return (
    <div className={cls} style={style} role={'note'} {...props.itemProps}>
      <p>{props.text}</p>
      {props.author ? <span className={'kms-bitem__author'}>{props.author}</span> : null}
      {handles}
    </div>
  );
}
