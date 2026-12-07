import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { getDocument, PDFWorker, Util, type PDFDocumentProxy, type RenderTask } from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { PdfRegion } from '@kms/contracts';
import { requestPdf } from '../api';
import { formatPdfRegion, parsePdfRegion } from './pdf-region';

const pdfWorkerUrl = import.meta.env.DEV ? '/__kms/pdf.worker.min.mjs' : workerUrl;
const pdfLoadTimeout = 10_000;

export function usePdfFile(path: string, onDenied: () => void, attempt: number) {
  const [file, setFile] = useState<PDFDocumentProxy>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
    setFile(undefined);
    const controller = new AbortController();
    let loading: ReturnType<typeof getDocument> | undefined;
    let port: Worker | undefined;
    let worker: PDFWorker | undefined;
    let ready = false;

    function stop() {
      window.clearTimeout(timeout);
      controller.abort();
      const task = loading;
      const ownedPort = port;
      const ownedWorker = worker;
      loading = port = worker = undefined;
      if (!ownedPort) return;

      let disposed = false;
      function dispose() {
        if (disposed) return;
        disposed = true;
        ownedWorker?.destroy();
        ownedPort?.terminate();
      }

      const close = task?.destroy().catch(() => {});
      if (!ready || !close) {
        dispose();
        return;
      }
      const force = window.setTimeout(dispose, 1000);
      void close.then(() => {
        window.clearTimeout(force);
        dispose();
      });
    }

    const timeout = window.setTimeout(() => {
      stop();
      setFailed(true);
    }, pdfLoadTimeout);

    requestPdf(path + '/content', controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;
        // Own the port so an attempt can terminate it even before PDF.js finishes setup.
        port = new Worker(pdfWorkerUrl, { type: 'module' });
        port.addEventListener(
          'error',
          () => {
            stop();
            setFailed(true);
          },
          { once: true, signal: controller.signal },
        );
        worker = PDFWorker.create({ port });
        loading = getDocument({ data, worker });
        return loading.promise.then((document) => {
          if (controller.signal.aborted) return;
          ready = true;
          window.clearTimeout(timeout);
          setFile(document);
        });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        stop();
        if (error instanceof Error && ['missing', 'denied', 'revoked'].includes(error.message))
          onDenied();
        else setFailed(true);
      });

    return stop;
  }, [path, onDenied, attempt]);
  return { file, failed };
}

type Point = { x: number; y: number };
type RegionDraft = { anchor?: Point; cursor: Point };
export type Selection =
  { kind: 'text'; fragment: string } | { kind: 'region'; fragment: string; region: PdfRegion };
type TextLine = {
  key: number;
  text: string;
  x: number;
  y: number;
  height: number;
  width: number;
};
type Frame = { text: TextLine[]; height: number; width: number };
const start = { x: 10, y: 12 };
const deltas: Record<string, Point> = {
  ArrowLeft: { x: -2, y: 0 },
  ArrowRight: { x: 2, y: 0 },
  ArrowUp: { x: 0, y: -2 },
  ArrowDown: { x: 0, y: 2 },
};
const clamp = (value: number) => Math.max(0, Math.min(100, value));

export function PdfSurface({
  file,
  page,
  zoom,
  mark,
  mode,
  selection,
  select,
  regionRef,
  searchEntry,
  onReady,
}: {
  file: PDFDocumentProxy;
  page: number;
  zoom: string;
  mark?: string;
  mode: Selection['kind'];
  selection?: Selection;
  select: (selection?: Selection) => void;
  regionRef: React.RefObject<HTMLButtonElement | null>;
  searchEntry: boolean;
  onReady: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const passage = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(0);
  const [frame, setFrame] = useState<Frame>();
  const [error, setError] = useState(false);
  const [draft, setDraft] = useState<RegionDraft>();
  const drag = useRef<{ id: number; anchor: Point }>(undefined);
  const [focusedMark, setFocusedMark] = useState(false);
  const [draftScope, setDraftScope] = useState({ mode, selection });

  // Discard the draft in the same render that clears the selection or changes mode, so a key
  // pressed before effects flush never confirms a stale draft (F-57).
  if (draftScope.mode !== mode || draftScope.selection !== selection) {
    setDraftScope({ mode, selection });
    if (!(mode === 'region' && selection)) setDraft(undefined);
  }

  useEffect(() => {
    if (mode === 'region' && selection) return;
    drag.current = undefined;
    setDraft(undefined);
  }, [mode, selection]);

  useEffect(() => {
    const node = area.current;
    if (!node) return;
    const resize = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    resize.observe(node);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    if (!width) return;
    let stopped = false;
    let task: RenderTask | undefined;
    void file
      .getPage(page)
      .then(async (pdfPage) => {
        const target = canvas.current;
        if (stopped || !target) return;
        const base = pdfPage.getViewport({ scale: 1 });
        const scale =
          zoom === '100'
            ? 1
            : zoom === 'page'
              ? Math.min(width / base.width, Math.max(300, window.innerHeight * 0.67) / base.height)
              : width / base.width;
        const viewport = pdfPage.getViewport({ scale });
        const ratio = window.devicePixelRatio || 1;
        target.width = Math.round(viewport.width * ratio);
        target.height = Math.round(viewport.height * ratio);
        target.style.width = viewport.width + 'px';
        target.style.height = viewport.height + 'px';
        task = pdfPage.render({
          canvas: target,
          viewport,
          transform: [ratio, 0, 0, ratio, 0, 0],
        });
        const [content] = await Promise.all([pdfPage.getTextContent(), task.promise]);
        if (stopped) return;
        const lines = content.items.flatMap((item, key) => {
          if (!('str' in item) || !item.str.trim()) return [];
          const [, , c, d, x, y] = Util.transform(viewport.transform, item.transform);
          const height = Math.hypot(c, d);
          return [
            {
              key,
              text: item.str,
              x,
              y: y - height * 0.8,
              height,
              width: item.width * scale,
            },
          ];
        });
        setFrame({
          text: lines,
          width: viewport.width,
          height: viewport.height,
        });
        onReady();
      })
      .catch(() => {
        if (!stopped) setError(true);
      });
    return () => {
      stopped = true;
      task?.cancel();
    };
  }, [file, onReady, page, width, zoom]);

  const frameReady = !!frame;
  useEffect(() => {
    if (mode === 'region' && frameReady) regionRef.current?.focus({ preventScroll: true });
  }, [mode, frameReady, regionRef]);

  useEffect(() => {
    if (!frame || !searchEntry || focusedMark || !passage.current) return;
    passage.current.focus({ preventScroll: true });
    passage.current.scrollIntoView({ block: 'nearest' });
    setFocusedMark(true);
  }, [frame, searchEntry, focusedMark]);

  function selectText() {
    const native = window.getSelection();
    const text = native?.toString().trim();
    if (
      text &&
      native?.anchorNode &&
      native.focusNode &&
      area.current?.contains(native.anchorNode) &&
      area.current.contains(native.focusNode)
    )
      select({ kind: 'text', fragment: text });
  }

  function confirmRegion(anchor: Point, cursor: Point) {
    setDraft(undefined);
    if (anchor.x === cursor.x && anchor.y === cursor.y) return;
    const left = Math.min(anchor.x, cursor.x, 98);
    const top = Math.min(anchor.y, cursor.y, 98);
    const fragment = formatPdfRegion({
      left,
      top,
      right: Math.max(anchor.x, cursor.x, left + 2),
      bottom: Math.max(anchor.y, cursor.y, top + 2),
    });
    const region = parsePdfRegion(fragment);
    if (region) select({ kind: 'region', fragment, region });
  }

  function cancelDrag() {
    drag.current = undefined;
    setDraft(undefined);
  }

  function keyboard(event: KeyboardEvent<HTMLButtonElement>) {
    const delta = deltas[event.key];
    const position = draft?.cursor ?? (selected ? { x: selected.left, y: selected.top } : start);
    if (event.key === 'Escape') {
      event.preventDefault();
      if (drag.current || draft) cancelDrag();
      else select();
    } else if (delta && !drag.current) {
      event.preventDefault();
      setDraft({
        anchor: draft?.anchor,
        cursor: { x: clamp(position.x + delta.x), y: clamp(position.y + delta.y) },
      });
    } else if (event.key === 'Enter' && !drag.current) {
      event.preventDefault();
      if (draft?.anchor) confirmRegion(draft.anchor, position);
      else setDraft({ anchor: position, cursor: position });
    }
  }

  function pointer(event: PointerEvent<HTMLButtonElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    return {
      x: clamp(((event.clientX - bounds.x) / bounds.width) * 100),
      y: clamp(((event.clientY - bounds.y) / bounds.height) * 100),
    };
  }

  const match = mark?.toLocaleLowerCase();
  const matched = frame?.text.find(
    (line) => match && line.text.toLocaleLowerCase().includes(match),
  );
  const selected = selection?.kind === 'region' ? selection.region : undefined;
  const anchor = draft
    ? (draft.anchor ?? draft.cursor)
    : selected
      ? { x: selected.left, y: selected.top }
      : start;
  const cursor = draft?.cursor ?? (selected ? { x: selected.right, y: selected.bottom } : start);

  return (
    <div className="pdf-viewport" ref={area}>
      {error && <p role="alert">Не удалось отобразить страницу</p>}
      {!frame && !error && <p role="status">Открываем страницу…</p>}
      <article
        className="pdf-paper"
        aria-label={'Страница ' + page + ' из ' + file.numPages}
        style={frame && { width: frame.width, height: frame.height }}
      >
        <div aria-hidden="true">
          <canvas ref={canvas} />
        </div>
        {mode === 'text' && (
          <div
            className="pdf-text-layer"
            onPointerUp={selectText}
            onKeyUp={(event) => {
              if (event.key === 'Escape') {
                window.getSelection()?.removeAllRanges();
                select();
              } else if (event.shiftKey) selectText();
            }}
          >
            {frame?.text.map((line) => {
              const index =
                matched?.key === line.key && match
                  ? line.text.toLocaleLowerCase().indexOf(match)
                  : -1;
              return (
                <span
                  key={line.key}
                  className="pdf-text-line"
                  style={{
                    left: line.x,
                    top: line.y,
                    fontSize: line.height,
                    width: line.width,
                  }}
                >
                  {index >= 0 && match ? (
                    <>
                      {line.text.slice(0, index)}
                      <mark tabIndex={-1} ref={passage}>
                        {line.text.slice(index, index + match.length)}
                      </mark>
                      {line.text.slice(index + match.length)}
                    </>
                  ) : (
                    line.text
                  )}
                </span>
              );
            })}
          </div>
        )}
        {mode === 'region' && frame && (
          <button
            type="button"
            className="pdf-region-control"
            ref={regionRef}
            aria-label="Выбор области на странице"
            onKeyDown={keyboard}
            onPointerDown={(event) => {
              if (drag.current || event.button !== 0) return;
              event.currentTarget.focus({ preventScroll: true });
              event.currentTarget.setPointerCapture(event.pointerId);
              const point = pointer(event);
              drag.current = { id: event.pointerId, anchor: point };
              setDraft({ anchor: point, cursor: point });
            }}
            onPointerMove={(event) => {
              if (drag.current?.id === event.pointerId)
                setDraft({ anchor: drag.current.anchor, cursor: pointer(event) });
            }}
            onPointerUp={(event) => {
              if (drag.current?.id !== event.pointerId) return;
              const { anchor } = drag.current;
              drag.current = undefined;
              confirmRegion(anchor, pointer(event));
            }}
            onLostPointerCapture={(event) => {
              if (drag.current?.id === event.pointerId) cancelDrag();
            }}
            onPointerCancel={(event) => {
              if (drag.current?.id === event.pointerId) cancelDrag();
            }}
          >
            <span
              className="pdf-region-box"
              aria-hidden="true"
              style={{
                left: Math.min(anchor.x, cursor.x) + '%',
                top: Math.min(anchor.y, cursor.y) + '%',
                width: Math.abs(anchor.x - cursor.x) + '%',
                height: Math.abs(anchor.y - cursor.y) + '%',
              }}
            />
          </button>
        )}
        {mode === 'text' && selection?.kind === 'text' && (
          <span className="kms-vh">Фрагмент выделен</span>
        )}
      </article>
    </div>
  );
}
