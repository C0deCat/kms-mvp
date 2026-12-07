import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button, RecordPeek } from '@kms/ui';
import { getAccount } from '../api';

const clampWidth = (value: number) => Math.min(70, Math.max(30, Math.round(value)));

export function RecordPane({
  title,
  expanded,
  save,
  expandHref,
  onExpand,
  onClose,
  children,
  titleLabel,
  onTitleChange,
}: {
  title: string;
  /** Present when the reader may rename the record in its heading (F-46). */
  titleLabel?: string;
  onTitleChange?: (title: string) => void;
  expanded: boolean;
  save?: 'saving' | 'saved' | 'offline';
  expandHref?: string;
  onExpand?: () => void;
  onClose: () => void;
  children: ReactNode;
}) {
  const key = 'kms:record-peek-width:' + getAccount();
  const [width, setWidth] = useState(() =>
    clampWidth(Number(localStorage.getItem(key) ?? 50) || 50),
  );
  const [resizing, setResizing] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const start = useRef(0);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [expanded]);
  const resize = (next: number) => {
    const percent = clampWidth(next);
    setWidth(percent);
    localStorage.setItem(key, String(percent));
  };

  return (
    <div
      className="record-pane"
      ref={pane}
      style={{ flexBasis: 'max(360px, ' + width + '%)' }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || event.defaultPrevented) return;
        event.preventDefault();
        onClose();
      }}
    >
      <RecordPeek
        layout="split"
        expanded={expanded}
        save={save}
        headerStart={
          (expanded && (
            <Button size="sm" variant="text" icon="chevronLeft" onClick={onClose}>
              К таблице
            </Button>
          )) ||
          undefined
        }
        title={title}
        titleEditable={!!onTitleChange}
        titleLabel={titleLabel}
        onTitleChange={onTitleChange}
        width={width}
        titleRef={heading}
        resizing={resizing}
        expandHref={expanded ? undefined : expandHref}
        onExpand={
          expanded
            ? undefined
            : expandHref
              ? () => {
                  sessionStorage.setItem(
                    'kms:session-page-scroll:' + new URL(expandHref, location.origin).pathname,
                    String(pane.current?.scrollTop ?? 0),
                  );
                  onExpand?.();
                }
              : onExpand
        }
        onClose={onClose}
        onResizeKeyDown={(event) => {
          const widths: Partial<Record<string, number>> = {
            ArrowLeft: width + 5,
            ArrowRight: width - 5,
            Home: 30,
            End: 70,
          };
          const value = widths[event.key];
          if (value === undefined) return;
          event.preventDefault();
          resize(value);
        }}
        onResizePointerDown={(event) => {
          if (event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          start.current = event.clientX;
          setResizing(true);
        }}
        onResizePointerMove={(event) => {
          if (!resizing || !pane.current?.parentElement) return;
          const parent = pane.current.parentElement.getBoundingClientRect();
          if (parent.width && event.clientX !== start.current)
            resize(((parent.right - event.clientX) / parent.width) * 100);
        }}
        onResizePointerUp={() => setResizing(false)}
      >
        {children}
      </RecordPeek>
    </div>
  );
}
