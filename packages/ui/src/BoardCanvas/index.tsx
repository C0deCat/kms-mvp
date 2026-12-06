import * as React from 'react';
import { BoardItem, num } from '../BoardItem/index';
import { BoardToolbar } from '../BoardToolbar/index';
import { Button } from '../Button/index';
import { EmptyState } from '../EmptyState/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { BoardCanvasProps } from '../types';

export var PHONE_CAMERA_MIN = 0.4;

export var PHONE_CAMERA_MAX = 2.5;

export var PHONE_CAMERA_STEP = 80;

type Camera = NonNullable<BoardCanvasProps['camera']>;
type Point = Pick<Camera, 'x' | 'y'>;

function phoneCameraScale(scale: number) {
  return Math.max(PHONE_CAMERA_MIN, Math.min(PHONE_CAMERA_MAX, scale));
}

// The camera moves the whole scene. Board items keep their original coordinates and are always read-only here.
export function PhoneBoardCanvas(props: BoardCanvasProps) {
  var items = props.items || [];
  var storageKey = props.cameraKey ? 'kms:preview:board-camera:' + props.cameraKey : '';
  var [initial] = React.useState(function () {
    var fallback: Partial<Camera> = props.camera || {};
    try {
      var stored = storageKey
        ? JSON.parse(window.sessionStorage.getItem(storageKey) ?? 'null')
        : null;
      if (stored && [stored.x, stored.y, stored.scale].every(Number.isFinite)) fallback = stored;
    } catch (_) {
      /* Storage can be disabled in the preview. */
    }
    return {
      x: num(fallback.x, 0),
      y: num(fallback.y, 0),
      scale: phoneCameraScale(num(fallback.scale, 1)),
    };
  });
  var view = React.useRef(initial);
  var viewport = React.useRef<HTMLDivElement>(null);
  var surface = React.useRef<HTMLDivElement>(null);
  var zoomText = React.useRef<HTMLSpanElement>(null);
  var liveText = React.useRef<HTMLSpanElement>(null);
  var points = React.useRef(new Map<number, Point>());
  var gesture = React.useRef<{ camera: Camera; start: ReturnType<typeof metrics> } | undefined>(
    undefined,
  );
  var moved = React.useRef(false);

  function transform(camera: Camera) {
    return 'translate3d(' + camera.x + 'px, ' + camera.y + 'px, 0) scale(' + camera.scale + ')';
  }

  function scaleLabel(scale: number) {
    return Math.round(scale * 100) + ' %';
  }

  function update(camera: Camera, settle: boolean) {
    view.current = camera;
    if (surface.current) surface.current.style.transform = transform(camera);
    if (zoomText.current) zoomText.current.textContent = scaleLabel(camera.scale);
    if (!settle) return;
    if (liveText.current) liveText.current.textContent = 'Масштаб: ' + scaleLabel(camera.scale);
    if (storageKey) {
      try {
        window.sessionStorage.setItem(storageKey, JSON.stringify(camera));
      } catch (_) {
        /* Preview only. */
      }
    }
  }

  // Scale around the reference point in the viewport, keeping its underlying board point stationary.
  function scaled(camera: Camera, scale: number, from: Point, to: Point) {
    var ratio = scale / camera.scale;
    return {
      x: to.x - (from.x - camera.x) * ratio,
      y: to.y - (from.y - camera.y) * ratio,
      scale: scale,
    };
  }

  function zoomBy(factor: number) {
    if (!viewport.current) return;
    var anchor = { x: viewport.current.clientWidth / 2, y: viewport.current.clientHeight / 2 };
    update(
      scaled(view.current, phoneCameraScale(view.current.scale * factor), anchor, anchor),
      true,
    );
  }

  function fit() {
    if (!viewport.current || !surface.current) return;
    var bounds = Array.from(surface.current.children, function (node) {
      return node.getBoundingClientRect();
    });
    if (!bounds.length) return;
    var area = viewport.current;
    var box = area.getBoundingClientRect();
    var camera = view.current;
    var leftEdge = Math.min.apply(
      null,
      bounds.map(function (rect) {
        return rect.left;
      }),
    );
    var topEdge = Math.min.apply(
      null,
      bounds.map(function (rect) {
        return rect.top;
      }),
    );
    var rightEdge = Math.max.apply(
      null,
      bounds.map(function (rect) {
        return rect.right;
      }),
    );
    var bottomEdge = Math.max.apply(
      null,
      bounds.map(function (rect) {
        return rect.bottom;
      }),
    );
    function boardPixels(distance: number) {
      return Math.round((1000 * distance) / camera.scale) / 1000;
    }
    var left = boardPixels(leftEdge - box.left - camera.x);
    var top = boardPixels(topEdge - box.top - camera.y);
    var width = boardPixels(rightEdge - leftEdge);
    var height = boardPixels(bottomEdge - topEdge);
    var scale = phoneCameraScale(
      Math.min((area.clientWidth - 32) / width, (area.clientHeight - 150) / height, 1),
    );
    update(
      {
        x: (area.clientWidth - width * scale) / 2 - left * scale,
        y: 54 + (Math.max(0, area.clientHeight - 150) - height * scale) / 2 - top * scale,
        scale: scale,
      },
      true,
    );
  }

  function pan(dx: number, dy: number) {
    var current = view.current;
    update({ x: current.x + dx, y: current.y + dy, scale: current.scale }, true);
  }

  function metrics() {
    var pair = Array.from(points.current.values());
    var box = viewport.current!.getBoundingClientRect();
    var first = pair[0],
      second = pair[1] || first;
    return {
      center: { x: (first.x + second.x) / 2 - box.left, y: (first.y + second.y) / 2 - box.top },
      distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)),
    };
  }

  function begin(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || points.current.size >= 2) return;
    if (!points.current.size) moved.current = false;
    points.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    gesture.current = { camera: view.current, start: metrics() };
    if (points.current.size === 2) moved.current = true;
    // Capture on the originating element so a plain tap can still activate its card link.
    if (event.target instanceof Element) event.target.setPointerCapture(event.pointerId);
  }

  function drag(event: React.PointerEvent<HTMLDivElement>) {
    if (!points.current.has(event.pointerId)) return;
    points.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    var current = metrics(),
      base = gesture.current;
    if (!base) return;
    var distance = Math.hypot(
      current.center.x - base.start.center.x,
      current.center.y - base.start.center.y,
    );
    if (!moved.current && distance < 6) return;
    moved.current = true;
    var scale =
      points.current.size === 2
        ? phoneCameraScale((base.camera.scale * current.distance) / base.start.distance)
        : base.camera.scale;
    update(scaled(base.camera, scale, base.start.center, current.center), false);
  }

  function end(event: React.PointerEvent<HTMLDivElement>) {
    if (!points.current.delete(event.pointerId)) return;
    if (points.current.size) gesture.current = { camera: view.current, start: metrics() };
    else if (moved.current) update(view.current, true);
  }

  function cancelDragClick(event: React.MouseEvent<HTMLDivElement>) {
    if (event.detail && moved.current) {
      event.preventDefault();
      event.stopPropagation();
      moved.current = false;
    }
  }

  function keepFocusVisible(event: React.FocusEvent<HTMLDivElement>) {
    if (!event.target.matches('a:focus-visible')) return;
    var card = event.target.getBoundingClientRect();
    if (!viewport.current) return;
    var area = viewport.current.getBoundingClientRect();
    var dx =
      card.left < area.left + 16
        ? area.left + 16 - card.left
        : Math.min(0, area.right - 16 - card.right);
    var dy =
      card.top < area.top + 54
        ? area.top + 54 - card.top
        : Math.min(0, area.bottom - 80 - card.bottom);
    if (dx || dy) pan(dx, dy);
  }

  function keyboard(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft') pan(PHONE_CAMERA_STEP, 0);
    else if (event.key === 'ArrowRight') pan(-PHONE_CAMERA_STEP, 0);
    else if (event.key === 'ArrowUp') pan(0, PHONE_CAMERA_STEP);
    else if (event.key === 'ArrowDown') pan(0, -PHONE_CAMERA_STEP);
    else if (event.key === '+' || event.key === '=') zoomBy(1.25);
    else if (event.key === '-') zoomBy(0.8);
    else if (event.key === '0') fit();
    else return;
    event.preventDefault();
  }

  var hintId = React.useId();
  return (
    <section className={'kms-board kms-board--phone'} aria-label={props.label || 'Доска'}>
      <div
        ref={viewport}
        className={'kms-board__camera'}
        data-board-camera={''}
        tabIndex={items.length ? 0 : undefined}
        aria-label={'Полотно доски'}
        aria-describedby={hintId}
        onPointerDown={begin}
        onPointerMove={drag}
        onPointerUp={end}
        onPointerCancel={end}
        onLostPointerCapture={end}
        onClickCapture={cancelDragClick}
        onFocus={keepFocusVisible}
        onKeyDown={keyboard}
        onDragStart={function (event) {
          event.preventDefault();
        }}
      >
        <p id={hintId} className={'kms-vh'}>
          {'Стрелки перемещают вид. Плюс и минус меняют масштаб, 0 показывает всю доску.'}
        </p>
        <div
          ref={surface}
          className={'kms-board__surface'}
          style={{ transform: transform(view.current) }}
        >
          {items.map(function (item, index) {
            return h(BoardItem, Object.assign({ key: index }, item, { readOnly: true }));
          })}
        </div>
      </div>
      <div className={'kms-board__phone-mode'}>
        <Button
          variant={'secondary'}
          size={'sm'}
          icon={'eye'}
          href={props.modeHref}
          hasPopup={props.modeHref ? 'dialog' : undefined}
        >
          {'Только просмотр'}
        </Button>
      </div>
      {!items.length && props.emptyTitle ? (
        <div className={'kms-board__empty'}>
          <EmptyState icon={'board'} title={props.emptyTitle} description={props.emptyDescription}>
            {props.children}
          </EmptyState>
        </div>
      ) : null}
      {items.length ? (
        <BoardToolbar
          layout={'phone'}
          startPanOpen={props.startPanOpen}
          onPan={pan}
          onZoomIn={function () {
            zoomBy(1.25);
          }}
          onZoomOut={function () {
            zoomBy(0.8);
          }}
          onFit={fit}
          zoomRef={zoomText}
          zoomLabel={scaleLabel(view.current.scale)}
        />
      ) : null}
      <span ref={liveText} className={'kms-vh'} role={'status'} />
    </section>
  );
}

// The board surface: a dotted canvas with its items, the toolbar for editors, zoom, and the empty state.
export function BoardCanvas(props: BoardCanvasProps) {
  if (props.layout === 'phone') return h(PhoneBoardCanvas, props);
  var items = props.items || [];
  var camera = props.camera;
  var surface = props.surfaceProps || {};
  return (
    <section
      className={cx('kms-board', props.viewport && 'kms-board--viewport')}
      aria-label={props.label || 'Доска'}
      style={props.viewport ? undefined : { height: num(props.height, 720) }}
    >
      <div
        {...surface}
        className={cx('kms-board__surface', surface.className)}
        style={Object.assign(
          {},
          camera
            ? {
                transform:
                  'translate(' + camera.x + 'px, ' + camera.y + 'px) scale(' + camera.scale + ')',
                transformOrigin: '0 0',
              }
            : null,
          surface.style,
        )}
      >
        {items.map(function (it, i) {
          return h(BoardItem, Object.assign({ key: i }, it, { readOnly: props.readOnly }));
        })}
        {props.overlay}
      </div>
      {props.readOnly ? (
        props.viewport ? null : (
          <span className={'kms-board__mode'}>
            <Icon name={'eye'} size={15} />
            {props.modeLabel || 'Только просмотр'}
          </span>
        )
      ) : (
        <BoardToolbar
          active={props.tool}
          onSelect={props.onToolChange}
          toolbarRef={props.toolbarRef}
        />
      )}
      {!items.length && props.emptyTitle ? (
        <div className={'kms-board__empty'}>
          <EmptyState icon={'board'} title={props.emptyTitle} description={props.emptyDescription}>
            {props.children}
          </EmptyState>
        </div>
      ) : items.length ? (
        props.children
      ) : null}
      <div className={'kms-board__zoom'} role={'group'} aria-label={'Масштаб'}>
        <Button
          variant={'ghost'}
          size={'sm'}
          icon={'minus'}
          iconOnly={true}
          ariaLabel={'Уменьшить'}
          onClick={props.onZoomOut}
        />
        <span className={'kms-board__zoomvalue'}>{props.zoom || '100 %'}</span>
        <Button
          variant={'ghost'}
          size={'sm'}
          icon={'plus'}
          iconOnly={true}
          ariaLabel={'Увеличить'}
          onClick={props.onZoomIn}
        />
        <Button
          variant={'ghost'}
          size={'sm'}
          icon={'fit'}
          iconOnly={true}
          ariaLabel={'Показать всю доску'}
          onClick={props.onFit}
        />
      </div>
    </section>
  );
}
