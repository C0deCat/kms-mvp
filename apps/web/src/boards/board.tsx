import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { useRouter } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import {
  board as boardSchema,
  pageContent,
  type Board,
  type BoardItem,
  type BoardItemInput,
  type BoardLevel,
  type Workspace,
} from '@kms/contracts';
import {
  Avatar,
  BoardCanvas,
  Button,
  Field,
  Icon,
  PageHeader,
  PropertyList,
  RecordPeek,
  StatusLine,
} from '@kms/ui';
import { request } from '../api';
import { Picker } from '../notes/picker';
import { address } from '../scenarios';
import { useSession } from '../session';
import { materialPath } from '../workspace/home';
import { pdfPath } from '../discovery/location';
import { boardApi, boardKey, boardPath, useBoard } from './api';
import { BoardChat } from './chat';
import { BoardNoAccess } from './closed';
import './styles.css';

type Tool = 'select' | 'text' | 'note' | 'shape' | 'arrow' | 'image' | 'page';
type Camera = { x: number; y: number; scale: number };
type Overlay = 'nav' | 'access' | 'chat' | 'peek';
const tools: Record<string, Tool> = { V: 'select', T: 'text', N: 'note', R: 'shape', A: 'arrow', I: 'image', P: 'page' };
const step = 8;
const clamp = (scale: number) => Math.min(2.5, Math.max(0.25, Math.round(scale * 100) / 100));
const targets = z.object({
  pages: z.array(z.object({ id: z.string(), title: z.string() })),
  records: z.array(z.object({ id: z.string(), title: z.string(), database: z.string() })),
  files: z.array(z.object({ id: z.string(), title: z.string(), kind: z.string() })),
});
const databaseTitles: Record<string, string> = {
  npc: 'НПС',
  locations: 'Локации',
  factions: 'Фракции',
  sessions: 'Сессии',
  encounters: 'Случайные встречи',
};
const levels: Record<BoardLevel, string> = {
  edit: 'Может редактировать',
  read: 'Может читать',
  none: 'Нет доступа',
};

function databaseOf(item: BoardItem) {
  const label = item.kindLabel?.split(' · ')[1];
  return Object.entries(databaseTitles).find(([, title]) => title === label)?.[0] ?? 'npc';
}

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  );
}

function toInput(item: BoardItem): BoardItemInput | undefined {
  if (item.kind === 'hidden') return undefined;
  return {
    id: item.id,
    kind: item.kind,
    x: Math.round(item.x),
    y: Math.round(item.y),
    w: item.w === undefined ? undefined : Math.max(24, Math.round(item.w)),
    h: item.h === undefined ? undefined : Math.max(24, Math.round(item.h)),
    x2: item.x2 === undefined ? undefined : Math.round(item.x2),
    y2: item.y2 === undefined ? undefined : Math.round(item.y2),
    tone: item.tone,
    shape: item.shape,
    text: item.kind === 'page' || item.kind === 'image' ? undefined : item.text,
    target: item.target,
  };
}

function itemName(item: BoardItem) {
  if (item.kind === 'hidden') return 'Нет доступа к материалу';
  if (item.kind === 'page') return (item.kindLabel ?? 'Страница') + ': ' + (item.title ?? '');
  if (item.kind === 'image') return 'Изображение: ' + (item.caption ?? item.alt ?? '');
  if (item.kind === 'arrow') return 'Стрелка';
  if (item.kind === 'shape') return 'Фигура: ' + (item.text || (item.shape === 'ellipse' ? 'овал' : 'прямоугольник'));
  if (item.kind === 'text') return 'Текст: ' + (item.text ?? '');
  return 'Заметка: ' + (item.text ?? '');
}

export function BoardScreen({
  workspace,
  id,
  sidebar,
}: {
  workspace: Workspace;
  id: string;
  sidebar: () => ReactNode;
}) {
  const session = useSession();
  const query = useBoard(workspace.id, id);
  if (query.isError) return <BoardNoAccess workspace={workspace} />;
  if (!query.data || !session.id) return <p role="status">Открываем доску…</p>;
  return <BoardView workspace={workspace} id={id} data={query.data} member={session.id} sidebar={sidebar} />;
}

function BoardView({
  workspace,
  id,
  data,
  member,
  sidebar,
}: {
  workspace: Workspace;
  id: string;
  data: Board;
  member: string;
  sidebar: () => ReactNode;
}) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const cameraKey = 'kms-board-camera:' + member + ':' + workspace.id + '/' + id;
  const [camera, setCamera] = useState<Camera>(() => {
    try {
      const stored = JSON.parse(sessionStorage.getItem(cameraKey) ?? 'null') as Camera | null;
      if (stored && [stored.x, stored.y, stored.scale].every(Number.isFinite)) return stored;
    } catch {
      /* A fresh camera. */
    }
    return { x: 0, y: 0, scale: 1 };
  });
  const [items, setItems] = useState(data.items);
  const [selected, setSelected] = useState<string>();
  const [tool, setTool] = useState<Tool>('select');
  const [save, setSave] = useState<'saved' | 'saving' | 'offline'>('saved');
  const [overlays, setOverlays] = useState<Overlay[]>([]);
  const [peek, setPeek] = useState<{ item: BoardItem; trigger: HTMLElement | null }>();
  const [picker, setPicker] = useState<{ images: boolean; x: number; y: number }>();
  const [editing, setEditing] = useState<string>();
  const [removed, setRemoved] = useState<{ item: BoardItem; index: number }>();
  const [announcement, setAnnouncement] = useState('');
  // The plan opens a new board with `?created=1`: the notice belongs to this visit only (S09-B1).
  const [createdNotice, setCreatedNotice] = useState(() => new URLSearchParams(location.search).has('created'));
  const [chatSeen, setChatSeen] = useState(false);
  const surface = useRef<HTMLDivElement>(null);
  const toolbar = useRef<HTMLDivElement>(null);
  const navButton = useRef<HTMLElement | null>(null);
  const accessButton = useRef<HTMLElement | null>(null);
  const chatButton = useRef<HTMLButtonElement>(null);
  const version = useRef(0);
  const saved = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const drag = useRef<
    | {
        mode: 'move' | 'resize';
        id: string;
        x: number;
        y: number;
        origin: BoardItem;
        // The corner a resize is pulled from, and the item's laid-out size when the drag started (F-60).
        corner?: Corner;
        size: { w: number; h: number };
        moved: boolean;
      }
    | { mode: 'pan'; x: number; y: number; origin: Camera; moved: boolean }
  >(undefined);
  // The surface keeps the drag cursor and blocks text selection while a drag is under way (F-60).
  const [dragging, setDragging] = useState<'move' | 'nwse' | 'nesw' | 'pan'>();
  const dragged = useRef(false);
  const placed = useRef(false);
  const latest = useRef(items);
  latest.current = items;
  // Shift places an ellipse with the shape tool (S09-B13).
  const shift = useRef(false);
  useEffect(() => {
    const track = (event: KeyboardEvent | PointerEvent) => {
      shift.current = event.shiftKey;
    };
    window.addEventListener('keydown', track, true);
    window.addEventListener('keyup', track, true);
    window.addEventListener('pointerdown', track, true);
    return () => {
      window.removeEventListener('keydown', track, true);
      window.removeEventListener('keyup', track, true);
      window.removeEventListener('pointerdown', track, true);
    };
  }, []);

  useEffect(() => {
    sessionStorage.setItem(cameraKey, JSON.stringify(camera));
  }, [camera, cameraKey]);

  useEffect(() => {
    const url = new URL(location.href);
    if (!url.searchParams.has('created')) return;
    url.searchParams.delete('created');
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  }, []);

  const persist = useCallback(() => {
    clearTimeout(timer.current);
    const current = ++version.current;
    setSave('saving');
    timer.current = setTimeout(async () => {
      try {
        const payload = latest.current.map(toInput).filter((item): item is BoardItemInput => !!item);
        const next = await request(boardApi(workspace.id, id), boardSchema, {
          method: 'PUT',
          body: { items: payload },
        });
        saved.current = current;
        if (current === version.current) {
          setItems(next.items);
          queryClient.setQueryData(boardKey(member, workspace.id, id), next);
          setSave('saved');
        }
      } catch {
        setSave('offline');
      }
    }, 350);
  }, [id, member, queryClient, workspace.id]);

  function change(update: (current: BoardItem[]) => BoardItem[]) {
    setCreatedNotice(false);
    setItems((current) => {
      const next = update(current);
      latest.current = next;
      return next;
    });
    persist();
  }

  function patch(itemId: string, values: Partial<BoardItem>) {
    change((current) => current.map((item) => (item.id === itemId ? { ...item, ...values } : item)));
  }

  function openOverlay(name: Overlay) {
    setOverlays((current) => [...current.filter((entry) => entry !== name), name]);
  }
  function closeOverlay(name: Overlay, focus?: HTMLElement | null) {
    setOverlays((current) => current.filter((entry) => entry !== name));
    if (focus) requestAnimationFrame(() => focus.focus());
  }
  const isOpen = (name: Overlay) => overlays.includes(name);

  function point(clientX: number, clientY: number) {
    const box = surface.current!.getBoundingClientRect();
    return { x: (clientX - box.left) / camera.scale, y: (clientY - box.top) / camera.scale };
  }
  function viewCenter() {
    const box = surface.current?.parentElement?.getBoundingClientRect();
    const top = surface.current?.getBoundingClientRect();
    if (!box || !top) return { x: 200, y: 200 };
    return point(box.left + box.width / 2, top.top + Math.max(120, (box.bottom - top.top) / 2));
  }

  function create(kind: Tool, at: { x: number; y: number }, target?: { id: string; kind: 'page' | 'image' }) {
    const itemId = crypto.randomUUID();
    const base = { id: itemId, x: Math.round(at.x), y: Math.round(at.y) };
    const item: BoardItem =
      kind === 'text'
        ? { ...base, kind: 'text', w: 280, text: 'Текст' }
        : kind === 'note'
          ? { ...base, kind: 'note', w: 220, h: 110, tone: 'amber', text: '', author: data.members.find((m) => m.id === member)?.name }
          : kind === 'shape'
            ? { ...base, kind: 'shape', w: 130, h: 76, shape: shift.current ? 'ellipse' : 'rect', text: '' }
            : kind === 'arrow'
              ? { ...base, kind: 'arrow', x2: base.x + 120, y2: base.y }
              : target?.kind === 'image'
                ? { ...base, kind: 'image', w: 260, target: target.id }
                : { ...base, kind: 'page', w: 280, target: target?.id };
    change((current) => [...current, item]);
    setSelected(itemId);
    setTool('select');
    setAnnouncement('Добавлено: ' + itemName(item));
    if (kind === 'text' || kind === 'note' || kind === 'shape') setEditing(itemId);
    else requestAnimationFrame(() => focusItem(itemId));
  }

  function focusItem(itemId: string) {
    surface.current?.querySelector<HTMLElement>('[data-item="' + CSS.escape(itemId) + '"]')?.focus();
  }

  function remove(itemId: string) {
    const index = items.findIndex((item) => item.id === itemId);
    if (index < 0) return;
    setRemoved({ item: items[index], index });
    change((current) => current.filter((item) => item.id !== itemId));
    setSelected(undefined);
    setAnnouncement('Элемент удалён.');
    requestAnimationFrame(() => document.querySelector<HTMLElement>('.board-undo button')?.focus());
  }

  function selectTool(next: Tool) {
    // Choosing the active tool again places its item in the middle of the view: the keyboard path.
    if (next === tool && ['text', 'note', 'shape', 'arrow'].includes(next)) {
      create(next, viewCenter());
      return;
    }
    setTool(next);
    if (next === 'image' || next === 'page') {
      const at = viewCenter();
      setPicker({ images: next === 'image', x: at.x, y: at.y });
    } else setPicker(undefined);
  }

  function open(item: BoardItem, trigger: HTMLElement | null) {
    const target = item.target ?? '';
    if (item.kind !== 'page') return;
    if (target.startsWith('record:')) {
      setPeek({ item, trigger });
      openOverlay('peek');
    } else if (target.startsWith('pdf:')) {
      const [, book, page] = target.split(':');
      router.history.push(
        address(pdfPath(workspace.id, book), { page, from: location.pathname + location.search }),
      );
    } else if (target.startsWith('file:')) {
      router.history.push(address(materialPath(workspace.id, 'files'), { file: target.slice(5) }));
    } else if (target) router.history.push(address(materialPath(workspace.id, target)));
  }

  function zoom(factor: number | 'fit') {
    const view = surface.current?.parentElement;
    if (!view) return;
    if (factor === 'fit') {
      const visible = items.filter((item) => item.kind !== 'arrow');
      if (!visible.length) return setCamera({ x: 0, y: 0, scale: 1 });
      const left = Math.min(...visible.map((item) => item.x));
      const top = Math.min(...visible.map((item) => item.y));
      const right = Math.max(...visible.map((item) => item.x + (item.w ?? 200)));
      const bottom = Math.max(...visible.map((item) => item.y + (item.h ?? 160)));
      const width = view.clientWidth - 160;
      const height = view.clientHeight - 200;
      const scale = clamp(Math.min(width / (right - left), height / (bottom - top), 1.5));
      setCamera({ x: 96 - left * scale, y: 24 - top * scale, scale });
      setAnnouncement('Масштаб: ' + Math.round(scale * 100) + ' %');
      return;
    }
    const scale = clamp(camera.scale * factor);
    const centerX = view.clientWidth / 2;
    const centerY = view.clientHeight / 2;
    setCamera({
      x: centerX - ((centerX - camera.x) * scale) / camera.scale,
      y: centerY - ((centerY - camera.y) * scale) / camera.scale,
      scale,
    });
    setAnnouncement('Масштаб: ' + Math.round(scale * 100) + ' %');
  }

  // Pointer: select, move and resize with the select tool, place items with the others, pan on the empty canvas.
  function pointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || editing || isTyping(event.target)) return;
    const element = (event.target as Element).closest<HTMLElement>('[data-item]');
    const itemId = element?.dataset.item;
    dragged.current = false;
    if (data.canEdit && tool !== 'select' && tool !== 'image' && tool !== 'page' && !itemId) {
      event.preventDefault();
      // The mousedown that follows would move focus away from the new item's text field.
      placed.current = true;
      create(tool, point(event.clientX, event.clientY));
      return;
    }
    if (itemId) {
      setSelected(itemId);
      const origin = items.find((item) => item.id === itemId);
      if (origin && data.canEdit && tool === 'select' && element) {
        // The press is the drag's: no text selection, no native drag of an image or a link (F-60, ADR 0071).
        event.preventDefault();
        element.focus({ preventScroll: true });
        const handle = (event.target as Element).closest('.kms-bitem__handle');
        const corner = corners.find((name) => handle?.classList.contains('kms-bitem__handle--' + name));
        drag.current = {
          mode: corner ? 'resize' : 'move',
          id: itemId,
          x: event.clientX,
          y: event.clientY,
          origin,
          corner,
          size: { w: element.offsetWidth, h: element.offsetHeight },
          moved: false,
        };
      }
      return;
    }
    setSelected(undefined);
    drag.current = { mode: 'pan', x: event.clientX, y: event.clientY, origin: camera, moved: false };
  }

  useEffect(() => {
    function move(event: PointerEvent) {
      const current = drag.current;
      if (!current) return;
      const dx = event.clientX - current.x;
      const dy = event.clientY - current.y;
      if (!current.moved && Math.hypot(dx, dy) < 4) return;
      if (!current.moved)
        setDragging(
          current.mode === 'resize'
            ? current.corner === 'ne' || current.corner === 'sw'
              ? 'nesw'
              : 'nwse'
            : current.mode,
        );
      current.moved = true;
      dragged.current = true;
      if (current.mode === 'pan') {
        setCamera({ ...current.origin, x: current.origin.x + dx, y: current.origin.y + dy });
        return;
      }
      const scale = camera.scale;
      const origin = current.origin;
      const next =
        current.mode === 'move'
          ? {
              x: origin.x + dx / scale,
              y: origin.y + dy / scale,
              ...(origin.kind === 'arrow'
                ? { x2: (origin.x2 ?? origin.x) + dx / scale, y2: (origin.y2 ?? origin.y) + dy / scale }
                : {}),
            }
          : origin.kind === 'arrow'
            ? { x2: (origin.x2 ?? origin.x) + dx / scale, y2: (origin.y2 ?? origin.y) + dy / scale }
            : resized(origin, current.size, current.corner ?? 'se', dx / scale, dy / scale);
      setItems((items) => {
        const updated = items.map((item) => (item.id === current.id ? { ...item, ...next } : item));
        latest.current = updated;
        return updated;
      });
    }
    function up() {
      const current = drag.current;
      drag.current = undefined;
      setDragging(undefined);
      if (current && current.mode !== 'pan' && current.moved) {
        persist();
        setAnnouncement(current.mode === 'move' ? 'Элемент перемещён.' : 'Размер изменён.');
      }
    }
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, [camera.scale, persist]);

  function itemKey(event: React.KeyboardEvent<HTMLElement>, item: BoardItem) {
    if (editing) return;
    const arrows: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const delta = arrows[event.key];
    if (delta && data.canEdit && item.kind !== 'hidden') {
      event.preventDefault();
      event.stopPropagation();
      const [dx, dy] = delta;
      if (event.shiftKey) {
        if (item.kind === 'arrow') patch(item.id, { x2: (item.x2 ?? item.x) + dx, y2: (item.y2 ?? item.y) + dy });
        else patch(item.id, { w: Math.max(48, (item.w ?? 200) + dx), h: Math.max(40, (item.h ?? 120) + dy) });
        setAnnouncement('Размер изменён.');
      } else {
        patch(item.id, {
          x: item.x + dx,
          y: item.y + dy,
          ...(item.kind === 'arrow' ? { x2: (item.x2 ?? item.x) + dx, y2: (item.y2 ?? item.y) + dy } : {}),
        });
        setAnnouncement('Элемент перемещён.');
      }
      return;
    }
    if ((event.key === 'Delete' || event.key === 'Backspace') && data.canEdit) {
      event.preventDefault();
      event.stopPropagation();
      remove(item.id);
      return;
    }
    if (event.key === 'Enter' && item.kind !== 'page' && data.canEdit && ['text', 'note', 'shape'].includes(item.kind)) {
      event.preventDefault();
      setEditing(item.id);
    }
  }

  // Letter keys choose tools and Escape returns to Выбор; overlays handle their own Escape first.
  function boardKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.defaultPrevented || isTyping(event.target) || event.ctrlKey || event.metaKey || event.altKey) return;
    const inOverlay = (event.target as Element).closest('.kms-board-chat, .kms-board-access, .kms-board-peek, .kms-board-drawer, .kms-board-picker');
    if (event.key === 'Escape') {
      const top = overlays[overlays.length - 1];
      if (picker) {
        setPicker(undefined);
        setTool('select');
      } else if (top && !inOverlay) closeTop(top);
      else if (tool !== 'select') setTool('select');
      else if (selected) setSelected(undefined);
      else return;
      event.preventDefault();
      return;
    }
    if (inOverlay || !data.canEdit) return;
    const next = tools[event.key.toUpperCase()];
    if (next && event.key.length === 1) {
      event.preventDefault();
      selectTool(next);
      if (next !== 'image' && next !== 'page')
        toolbar.current?.querySelectorAll<HTMLButtonElement>('button')[Object.values(tools).indexOf(next)]?.focus();
    }
  }

  function closeTop(top: Overlay) {
    if (top === 'peek') closePeek();
    else if (top === 'chat') closeOverlay('chat', chatButton.current);
    else if (top === 'access') closeOverlay('access', accessButton.current);
    else closeOverlay('nav', navButton.current);
  }

  function closePeek() {
    const trigger = peek?.trigger;
    setPeek(undefined);
    closeOverlay('peek', trigger?.isConnected ? trigger : null);
  }

  function toggleChat() {
    if (isOpen('chat')) closeOverlay('chat');
    else {
      setChatSeen(true);
      openOverlay('chat');
    }
  }

  const peekOpen = isOpen('peek') && !!peek;
  const chatOpen = isOpen('chat');
  const accessLabel = data.private
    ? 'Только вы'
    : data.general === 'read'
      ? 'Все участники · могут читать'
      : data.general === 'edit'
        ? 'Все участники · могут редактировать'
        : 'Выбранные участники';
  const sessionCrumbs = data.session
    ? [
        { text: 'Сессии', href: address(materialPath(workspace.id, 'sessions')) },
        { text: data.session.title.replace(/ · .*/, ''), href: address(materialPath(workspace.id, data.session.id)) },
        { text: data.title },
      ]
    : undefined;
  const editingItem = items.find((item) => item.id === editing);
  const canvasItems = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        selected: item.id === selected,
        href:
          item.kind === 'page' && item.target
            ? item.target.startsWith('record:')
              ? address(materialPath(workspace.id, databaseOf(item))) + '#record-' + item.target.slice(7)
              : item.target.startsWith('pdf:')
                ? address(pdfPath(workspace.id, item.target.split(':')[1]), { page: item.target.split(':')[2] })
                : address(materialPath(workspace.id, item.target))
            : undefined,
        label: item.kind === 'arrow' ? 'Стрелка' : undefined,
        itemProps: {
          'data-item': item.id,
          tabIndex: item.id === (selected ?? items[0]?.id) ? 0 : -1,
          'aria-label': item.kind === 'page' ? undefined : itemName(item),
          ...(item.kind === 'text' ? { role: 'note' } : {}),
          onFocus: () => setSelected(item.id),
          onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => itemKey(event, item),
          onDoubleClick: () => {
            if (data.canEdit && ['text', 'note', 'shape'].includes(item.kind)) setEditing(item.id);
          },
          onClick: (event: React.MouseEvent<HTMLElement>) => {
            if (item.kind !== 'page') return;
            if (event.metaKey || event.ctrlKey || event.shiftKey) return;
            event.preventDefault();
            if (dragged.current) {
              dragged.current = false;
              return;
            }
            open(item, event.currentTarget);
          },
        },
      })),
    [items, selected, editing, data.canEdit, workspace.id],
  );

  return (
    <div
      className={
        'kms-board-view board-view' +
        (peekOpen ? ' kms-board-view--peek' : chatOpen ? ' kms-board-view--chat' : '')
      }
      onKeyDown={boardKeyDown}
    >
      <div className="kms-board-header">
        <PageHeader
          layout="board"
          title={data.title}
          breadcrumbs={sessionCrumbs}
          backHref={data.session ? address(materialPath(workspace.id, data.session.id)) : undefined}
          onBack={(event) => {
            event.preventDefault();
            router.history.push(address(materialPath(workspace.id, data.session!.id)));
          }}
          navigationHref="#navigation"
          navigationOpen={isOpen('nav')}
          onNavigation={(event) => {
            event.preventDefault();
            navButton.current = event.currentTarget as HTMLElement;
            if (isOpen('nav')) closeOverlay('nav');
            else openOverlay('nav');
          }}
          save={data.canEdit ? save : undefined}
          modeLabel={data.canEdit ? undefined : 'Только просмотр'}
          menu={false}
          access={data.canManage}
          accessLabel={accessLabel}
          accessIcon={data.private ? 'lock' : 'users'}
          accessHref="#access"
          accessOpen={isOpen('access')}
          onAccess={(event) => {
            event.preventDefault();
            accessButton.current = event.currentTarget as HTMLElement;
            if (isOpen('access')) closeOverlay('access');
            else openOverlay('access');
          }}
        >
          <Button
            ref={chatButton}
            variant="secondary"
            size="sm"
            icon="chat"
            expanded={chatOpen}
            ariaLabel={chatOpen ? 'Закрыть чат' : 'Открыть чат'}
            onClick={toggleChat}
          >
            Чат
          </Button>
        </PageHeader>
      </div>
      <BoardCanvas
        viewport
        label={data.title}
        items={canvasItems}
        readOnly={!data.canEdit}
        tool={tool}
        zoom={Math.round(camera.scale * 100) + ' %'}
        camera={camera}
        toolbarRef={toolbar}
        onToolChange={selectTool}
        onZoomIn={() => zoom(1.25)}
        onZoomOut={() => zoom(0.8)}
        onFit={() => zoom('fit')}
        emptyTitle={data.canEdit ? 'Доска пуста' : 'На доске пока ничего нет'}
        emptyDescription={
          data.canEdit
            ? 'Добавьте заметки, карту, карточки НПС или правила. Инструменты — слева.'
            : undefined
        }
        surfaceProps={{
          ref: surface,
          ...({ 'data-dragging': dragging } as React.HTMLAttributes<HTMLDivElement>),
          onPointerDown: pointerDown,
          // An image or a page link inside an item never starts the browser's own drag (F-60).
          onDragStart: (event) => event.preventDefault(),
          onMouseDown: (event) => {
            if (!placed.current) return;
            placed.current = false;
            event.preventDefault();
          },
          onWheel: (event) => {
            if (event.ctrlKey) {
              event.preventDefault();
              zoom(event.deltaY < 0 ? 1.1 : 0.9);
            } else setCamera((current) => ({ ...current, x: current.x - event.deltaX, y: current.y - event.deltaY }));
          },
          className: tool !== 'select' && data.canEdit ? 'board-surface--place' : undefined,
        }}
        overlay={
          editingItem ? (
            <TextEditor
              item={editingItem}
              done={(text) => {
                setEditing(undefined);
                if (text !== undefined && text !== editingItem.text) patch(editingItem.id, { text });
                requestAnimationFrame(() => focusItem(editingItem.id));
              }}
            />
          ) : undefined
        }
      />
      {createdNotice && !removed && (
        <div className="kms-board-status">
          <StatusLine>Доска создана.</StatusLine>
        </div>
      )}
      {removed && (
        <div className="kms-board-status board-undo">
          <StatusLine
            undoLabel="Вернуть"
            onUndo={() => {
              const restore = removed;
              setRemoved(undefined);
              change((current) => {
                const next = [...current];
                next.splice(restore.index, 0, restore.item);
                return next;
              });
              setSelected(restore.item.id);
              setAnnouncement('Элемент возвращён.');
              requestAnimationFrame(() => focusItem(restore.item.id));
            }}
          >
            Элемент удалён
          </StatusLine>
        </div>
      )}
      {picker && (
        <div className="kms-board-picker">
          <BoardPicker
            workspace={workspace}
            images={picker.images}
            accept={(target) => {
              setPicker(undefined);
              create(target.kind === 'image' ? 'image' : 'page', { x: picker.x, y: picker.y }, target);
            }}
            close={() => {
              setPicker(undefined);
              setTool('select');
              toolbar.current?.querySelector<HTMLElement>('[aria-pressed="true"], button')?.focus();
            }}
          />
        </div>
      )}
      {isOpen('nav') && (
        <div
          className="kms-board-drawer"
          onKeyDown={(event) => {
            if (event.key !== 'Escape') return;
            event.preventDefault();
            closeOverlay('nav', navButton.current);
          }}
        >
          {sidebar()}
        </div>
      )}
      {isOpen('access') && data.canManage && (
        <div className="kms-board-access">
          <BoardAccess
            workspace={workspace}
            id={id}
            data={data}
            member={member}
            close={() => closeOverlay('access', accessButton.current)}
          />
        </div>
      )}
      {chatSeen && (
        <div className="kms-board-chat" hidden={!chatOpen || peekOpen}>
          <BoardChat
            workspace={workspace}
            board={data}
            member={member}
            close={() => closeOverlay('chat', chatButton.current)}
          />
        </div>
      )}
      {peekOpen && peek && (
        <div className="kms-board-peek">
          <BoardPeek workspace={workspace} item={peek.item} editable={data.canEdit} close={closePeek} />
        </div>
      )}
      <span className="kms-vh" role="status">
        {announcement}
      </span>
    </div>
  );
}

function TextEditor({ item, done }: { item: BoardItem; done: (text?: string) => void }) {
  const [text, setText] = useState(item.text ?? '');
  const field = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    field.current?.focus();
    field.current?.select();
  }, []);
  return (
    <textarea
      ref={field}
      className="board-text-editor"
      aria-label={item.kind === 'note' ? 'Текст заметки' : item.kind === 'shape' ? 'Подпись фигуры' : 'Текст'}
      style={{ left: item.x, top: item.y, width: item.w ?? 220, height: Math.max(48, item.h ?? 64) }}
      value={text}
      onChange={(event) => setText(event.target.value)}
      onBlur={() => done(text)}
      onKeyDown={(event) => {
        event.stopPropagation();
        if (event.key === 'Escape') {
          event.preventDefault();
          done();
        } else if (event.key === 'Enter' && !event.shiftKey) {
          event.preventDefault();
          done(text);
        }
      }}
    />
  );
}

function BoardPicker({
  workspace,
  images,
  accept,
  close,
}: {
  workspace: Workspace;
  images: boolean;
  accept: (target: { id: string; kind: 'page' | 'image' }) => void;
  close: () => void;
}) {
  const data = useQuery({
    queryKey: ['board-targets', workspace.id],
    queryFn: ({ signal }) =>
      request('/workspaces/' + encodeURIComponent(workspace.id) + '/board-targets', targets, { signal }),
  });
  if (!data.data) return <p role="status">Загружаем материалы…</p>;
  const options = images
    ? data.data.files
        .filter((file) => file.kind === 'image')
        .map((file) => ({ id: 'file:' + file.id, label: file.title, icon: 'image', group: 'Изображения из файлов' }))
    : [
        ...data.data.pages.map((page) => ({ id: page.id, label: page.title, icon: 'page', group: 'Страницы' })),
        ...data.data.records.map((record) => ({
          id: 'record:' + record.id,
          label: record.title,
          icon: 'card',
          group: 'Записи',
          hint: databaseTitles[record.database] ?? record.database,
        })),
        ...data.data.files.map((file) => ({
          id: 'file:' + file.id,
          label: file.title,
          icon: file.kind === 'image' ? 'image' : 'file',
          group: 'Файлы',
        })),
      ];
  return (
    <div className="board-picker">
      <Picker
        label="Добавить на доску"
        options={options}
        empty={images ? 'В файлах пространства нет изображений, которые вы можете открыть.' : 'Ничего не найдено.'}
        accept={(value) => {
          const file = data.data.files.find((entry) => 'file:' + entry.id === value);
          accept({ id: value, kind: file?.kind === 'image' ? 'image' : 'page' });
        }}
        close={close}
      />
      <p className="kms-note board-picker__note">↑ ↓ выбрать · Enter добавить · Esc закрыть</p>
    </div>
  );
}

function BoardAccess({
  workspace,
  id,
  data,
  member,
  close,
}: {
  workspace: Workspace;
  id: string;
  data: Board;
  member: string;
  close: () => void;
}) {
  const queryClient = useQueryClient();
  const title = useId();
  const [participant, setParticipant] = useState('');
  const [failed, setFailed] = useState(false);
  const first = useRef<HTMLSelectElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const people = useQuery({
    queryKey: ['workspace-people', workspace.id],
    queryFn: ({ signal }) =>
      request(
        '/workspaces/' + encodeURIComponent(workspace.id) + '/settings',
        z.object({ members: z.array(z.object({ id: z.string(), name: z.string() })) }),
        { signal },
      ),
  });
  useEffect(() => {
    (first.current ?? closeButton.current)?.focus();
  }, []);
  async function change(body: unknown) {
    try {
      const next = await request(boardApi(workspace.id, id) + '/access', boardSchema, { method: 'PUT', body });
      queryClient.setQueryData(boardKey(member, workspace.id, id), next);
      void queryClient.invalidateQueries({ queryKey: ['workspace'] });
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }
  const granted = new Set(data.members.map((entry) => entry.id));
  const others = (people.data?.members ?? []).filter((person) => !granted.has(person.id));
  return (
    <div
      className="kms-access kms-menu board-access"
      role="dialog"
      aria-labelledby={title}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        event.stopPropagation();
        close();
      }}
    >
      <div className="kms-access__head">
        <h2 className="kms-access__title" id={title}>
          Доступ к доске «{data.title}»
        </h2>
        <button
          type="button"
          ref={closeButton}
          className="kms-btn kms-btn--ghost kms-btn--icon"
          onClick={close}
          aria-label="Закрыть настройки доступа"
        >
          <Icon name="close" size={18} />
        </button>
      </div>
      <form
        className="kms-access__add"
        onSubmit={(event) => {
          event.preventDefault();
          if (participant) void change({ member: { id: participant, level: 'read' } }).then(() => setParticipant(''));
        }}
      >
        <label className="kms-access__addlabel" htmlFor={title + '-person'}>
          Добавить участника
        </label>
        <select
          id={title + '-person'}
          className="kms-access__input"
          value={participant}
          onChange={(event) => setParticipant(event.target.value)}
        >
          <option value="">Имя участника пространства</option>
          {others.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name}
            </option>
          ))}
        </select>
        <Button type="submit" size="sm" disabled={!participant}>
          Добавить
        </Button>
      </form>
      <ul className="kms-access__list" aria-label="Участники с доступом">
        {data.members.map((person) => (
          <li key={person.id} className="kms-access__row">
            <Avatar initial={person.name.charAt(0)} size={28} tone={person.id === member ? 'amber' : 'navy'} />
            <span className="kms-access__who">
              <span className="kms-access__name">
                {person.name}
                {person.id === member ? ' (вы)' : ''}
              </span>
              {person.creator && <span className="kms-access__hint">Создала доску</span>}
            </span>
            {person.creator ? (
              <span className="kms-access__level kms-access__level--fixed">Владелец</span>
            ) : (
              <select
                className="kms-access__level"
                aria-label={'Доступ для ' + person.name}
                value={person.level}
                onChange={(event) => void change({ member: { id: person.id, level: event.target.value } })}
              >
                {Object.entries(levels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            )}
          </li>
        ))}
      </ul>
      <label className="kms-access__general">
        <Icon name="users" size={18} strokeWidth={1.6} color="var(--navy)" />
        <span className="kms-access__who">
          <span className="kms-access__name">Остальные участники</span>
          {!!others.length && (
            <span className="kms-access__hint">{others.map((person) => person.name).join(', ')} и все, кто присоединится</span>
          )}
        </span>
        <select
          ref={first}
          className="kms-access__level"
          aria-label="Остальные участники"
          value={data.general}
          onChange={(event) => void change({ general: event.target.value })}
        >
          {Object.entries(levels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      {failed && <p role="alert">Не удалось изменить доступ. Повторите.</p>}
      <p className="kms-access__note" style={{ margin: 0 }}>
        Карточки на доске проверяются отдельно: участник без доступа к карточке увидит «Нет доступа к материалу».
      </p>
    </div>
  );
}

const recordLabels: Record<string, string> = {
  location: 'Локация',
  faction: 'Фракция',
  disposition: 'Отношение',
  sessions: 'Сессии',
};

function BoardPeek({
  workspace,
  item,
  editable,
  close,
}: {
  workspace: Workspace;
  item: BoardItem;
  editable: boolean;
  close: () => void;
}) {
  const recordId = item.target?.slice('record:'.length) ?? '';
  const heading = useRef<HTMLHeadingElement>(null);
  const [save, setSave] = useState<'saved' | 'saving' | 'offline'>('saved');
  const [body, setBody] = useState<string>();
  const database = databaseOf(item);
  const content = useQuery({
    queryKey: ['board-peek', workspace.id, recordId, database],
    queryFn: ({ signal }) =>
      request('/workspaces/' + encodeURIComponent(workspace.id) + '/pages/' + database, pageContent, { signal }),
  });
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);
  const record = content.data?.note?.records.find((entry) => entry.id === recordId);
  const canEdit = editable && !!record?.canEdit;
  const values = record?.values ?? {};
  return (
    <div
      className="board-peek"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || event.defaultPrevented) return;
        event.preventDefault();
        event.stopPropagation();
        close();
      }}
    >
      <RecordPeek
        layout="split"
        title={record?.title ?? item.title ?? ''}
        icon="card"
        save={canEdit ? save : undefined}
        titleRef={heading}
        breadcrumbs={[{ text: 'Базы' }, { text: databaseTitles[database] ?? 'НПС' }]}
        expandHref={address(materialPath(workspace.id, database)) + '#record-' + recordId}
        onClose={close}
      >
        {!record ? (
          <p role="status">Открываем запись…</p>
        ) : (
          <>
            <PropertyList
              editable={canEdit}
              hideAdd
              items={Object.entries(recordLabels)
                .filter(([key]) => values[key])
                .map(([key, label]) => ({ label, value: values[key] }))}
            />
            {canEdit ? (
              <Field
                kind="textarea"
                label="Описание"
                rows={4}
                controlled
                value={body ?? record.body ?? ''}
                onChange={(event) => setBody(event.target.value)}
              />
            ) : (
              record.body && <p className="board-peek__body">{record.body}</p>
            )}
            {canEdit && body !== undefined && body !== (record.body ?? '') && (
              <div className="kms-actions">
                <Button
                  size="sm"
                  onClick={async () => {
                    setSave('saving');
                    try {
                      await request(
                        '/workspaces/' + encodeURIComponent(workspace.id) + '/records/' + recordId,
                        z.unknown(),
                        { method: 'PUT', body: { body } },
                      );
                      await content.refetch();
                      setBody(undefined);
                      setSave('saved');
                    } catch {
                      setSave('offline');
                    }
                  }}
                >
                  Сохранить описание
                </Button>
              </div>
            )}
          </>
        )}
      </RecordPeek>
    </div>
  );
}

export { boardPath };

type Corner = 'nw' | 'ne' | 'sw' | 'se';
const corners: Corner[] = ['nw', 'ne', 'sw', 'se'];

/** Resize from one corner and keep the opposite corner in place, down to 48 × 40 (F-60). */
function resized(origin: BoardItem, size: { w: number; h: number }, corner: Corner, dx: number, dy: number) {
  const west = corner === 'nw' || corner === 'sw';
  const north = corner === 'nw' || corner === 'ne';
  const w = Math.max(48, size.w + (west ? -dx : dx));
  const h = Math.max(40, size.h + (north ? -dy : dy));
  return {
    w,
    h,
    ...(west ? { x: origin.x + size.w - w } : {}),
    ...(north ? { y: origin.y + size.h - h } : {}),
  };
}
