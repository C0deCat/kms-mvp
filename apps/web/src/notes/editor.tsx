import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type DragEvent,
  type KeyboardEvent,
} from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { Attachment, Backlinks, BlockMenu, Button, Icon, PageHeader } from '@kms/ui';
import type { ApiFailure, Note, NoteBlock, Workspace } from '@kms/contracts';
import { getAccount, request, requestAttachment } from '../api';
import { recordingPath } from '../files/api';
import { address } from '../scenarios';
import { materialPath } from '../workspace/home';
import { homePath } from '../workspace/switcher';
import { NoteAccessPanel } from './access';
import { BlockContent, newBlock } from './blocks';
import { BlockAccess } from './block-access';
import { SessionBoardButton } from './board-blocks';
import { planScrollKey } from '../boards/api';
import { InsertList, Picker, filterChoices, type Choice } from './picker';
import { positionNotePopover } from './popover';
import { InsertField, InsertFile } from './insert';
import { blockMime, copyToken, pastedBlock } from './references';
import { SessionProperties } from './session';
import { RecordFilters } from '../records/filter';
import { columnsFor, recordProperties, sessionFilter } from '../records/model';
import type { EditorView } from '@tiptap/pm/view';
import { TextSelection } from '@tiptap/pm/state';
import { useNoteSave } from './save';
import { NoteText } from './text';
import './styles.css';

type Popup = {
  type:
    | 'insert'
    | 'block'
    | 'convert'
    | 'card'
    | 'view'
    | 'role'
    | 'audience'
    | 'quote'
    | 'nested'
    | 'link'
    | 'file';
  id: string;
  at?: number;
};
const insertOptions: Choice[] = [
  { id: 'text', label: 'Текст', icon: 'text', group: 'Текст' },
  { id: 'heading', label: 'Заголовок', icon: 'heading', group: 'Текст' },
  { id: 'bulletList', label: 'Список', icon: 'list', group: 'Текст' },
  {
    id: 'orderedList',
    label: 'Нумерованный список',
    icon: 'listOrdered',
    group: 'Текст',
  },
  {
    id: 'quote',
    label: 'Цитата',
    icon: 'quote',
    hint: 'Вставьте ссылку на фрагмент PDF или статью справочника',
    group: 'Текст',
  },
  {
    id: 'nested',
    label: 'Вложенная страница',
    icon: 'page',
    group: 'Страницы и данные',
  },
  {
    id: 'link',
    label: 'Ссылка на страницу',
    icon: 'link',
    hint: 'Или наберите «@» в тексте',
    group: 'Страницы и данные',
  },
  {
    id: 'view',
    label: 'Связанное представление',
    icon: 'database',
    hint: 'Таблица из базы со своим фильтром',
    group: 'Страницы и данные',
  },
  {
    id: 'file',
    label: 'Ссылка на файл',
    icon: 'paperclip',
    hint: 'Загрузить или выбрать из файлов пространства',
    group: 'Страницы и данные',
  },
  {
    id: 'card',
    label: 'Карточка записи',
    icon: 'card',
    hint: 'Выбрать существующую запись из базы',
    group: 'Записи',
  },
  {
    id: 'dice',
    label: 'Бросок кубиков',
    icon: 'dice',
    hint: 'Название и выражение, например 1d20+5',
    group: 'Модуль НРИ',
  },
];
const created = z.object({ id: z.string(), title: z.string() });
const textBlock = (item: NoteBlock) =>
  item.kind === 'text' ||
  item.kind === 'heading' ||
  item.kind === 'bulletList' ||
  item.kind === 'orderedList';

function emptyTail(blocks: NoteBlock[]) {
  const last = blocks.at(-1);
  if (last?.kind === 'text' && !last.text && !last.audience && !last.readOnly) return last;
}

function updateRecords(records: Note['records'], record: Note['records'][number]) {
  return records.some((item) => item.id === record.id)
    ? records.map((item) => (item.id === record.id ? record : item))
    : [...records, record];
}

export function NoteEditor({
  initial,
  title,
  id,
  workspace,
  path,
  onAccessLost,
  embedded = false,
  onSaveState,
}: {
  initial: Note;
  embedded?: boolean;
  onSaveState?: (state?: 'saved' | 'saving' | 'offline') => void;
  title: string;
  id: string;
  workspace: Workspace;
  path: string;
  onAccessLost: (error: ApiFailure) => void;
}) {
  const save = useNoteSave(initial, path, workspace.id, onAccessLost);
  const { document: data, blocks, latest } = save;
  const query = useQueryClient();
  const editable = data.canEdit;
  // F-46: the heading is the title field. A page saves its title on commit; a Session page writes
  // through its record fields, which autosave like its other properties.
  const [liveTitle, setLiveTitle] = useState(title);
  const [shownTitle, setShownTitle] = useState(title);
  if (shownTitle !== title) {
    setShownTitle(title);
    setLiveTitle(title);
  }
  const sessionTitle = useRef<(title: string) => void>(undefined);
  const [renameFailed, setRenameFailed] = useState(false);
  const titleEditable =
    editable && !embedded && (data.session === undefined || workspace.role === 'owner');
  async function rename(next: string) {
    setRenameFailed(false);
    try {
      await request(path + '/title', created, { method: 'PUT', body: { title: next } });
      void query.invalidateQueries({ queryKey: ['workspace'] });
      void query.invalidateQueries({ queryKey: ['material', workspace.id, id] });
      setAnnouncement('Название сохранено');
    } catch {
      setRenameFailed(true);
    }
  }
  useEffect(() => {
    onSaveState?.(editable && !save.error ? save.state : undefined);
  }, [editable, onSaveState, save.error, save.state]);
  useEffect(() => {
    // «К плану» on the board returns to where the plan was left (S09-B1).
    if (embedded) return;
    const key = planScrollKey(workspace.id, id);
    const stored = sessionStorage.getItem(key);
    if (stored === null) return;
    sessionStorage.removeItem(key);
    requestAnimationFrame(() => window.scrollTo(0, Number(stored)));
  }, [embedded, id, workspace.id]);
  const [draftTail, setDraftTail] = useState(() => newBlock());
  const savedTail = emptyTail(blocks);
  const editorBlocks = editable && !savedTail ? [...blocks, draftTail] : blocks;
  const tailId = editable ? (savedTail?.id ?? draftTail.id) : undefined;
  const [focused, setFocused] = useState(() => blocks.find(textBlock)?.id);
  const [popup, setPopup] = useState<Popup>();
  // The slash and the query are typed in the block while the insert menu is open (ADR 0071, F-58). The block
  // keeps its text from before the slash (`base`) and the typed text (`live`); nothing is saved until the menu
  // closes. Escape, Tab or Space with no match keep the live text; a chosen block or a removed slash drop it.
  type Slash = { id: string; at: number; base: string; live: string };
  const [slash, setSlashState] = useState<Slash>();
  const slashRef = useRef<Slash>(undefined);
  const [insertActive, setInsertActive] = useState(0);
  const insertListId = useId();
  function setSlash(next: Slash | undefined) {
    slashRef.current = next;
    setSlashState(next);
  }
  const dragged = useRef<string>(undefined);
  const [drop, setDrop] = useState<{ id: string; after: boolean }>();
  const [access, setAccess] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const [source, setSource] = useState('npc');
  const [linkedFilter, setLinkedFilter] = useState(() =>
    sessionFilter(initial.session ? id : undefined),
  );
  const [privateFile, setPrivateFile] = useState(false);
  const [upload, setUpload] = useState<{
    name: string;
    state: 'sending' | 'large' | 'failed';
  }>();
  const root = useRef<HTMLDivElement>(null);
  const accessTrigger = useRef<HTMLElement | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const fileField = useRef<HTMLInputElement>(null);
  const fileAnchor = useRef<string | undefined>(undefined);
  const popover = useRef<HTMLDivElement>(null);

  const href = (target: string) => address(materialPath(workspace.id, target));
  const getBlock = (target: string) =>
    latest.current.find((item) => item.id === target) ??
    (target === draftTail.id ? draftTail : undefined);

  function focusBlock(target: string, at?: number) {
    setFocused(target);
    const before = window.document.activeElement;
    requestAnimationFrame(() => {
      // Keep focus the user moved meanwhile, for example a Tab pressed right after a move (F-57).
      const now = window.document.activeElement;
      if (now && now !== before && now !== window.document.body) return;
      const text = root.current?.querySelector<HTMLElement>(
        '[data-note-text="' + CSS.escape(target) + '"]',
      );
      if (!text) {
        window.document.getElementById('block-' + target)?.focus();
        return;
      }
      text.focus();
      if (at === undefined) return;
      const walker = window.document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
      let remaining = at;
      let node = walker.nextNode();
      while (node && remaining > (node.textContent?.length ?? 0)) {
        remaining -= node.textContent?.length ?? 0;
        node = walker.nextNode();
      }
      // Firefox lets ProseMirror restore its own selection on focus, so the caret is set through the editor
      // that Tiptap attaches to its element; the DOM selection is the fallback.
      const view = (text as HTMLElement & { editor?: { view: EditorView } }).editor?.view;
      if (view && node) {
        const position = view.posAtDOM(node, remaining);
        view.dispatch(view.state.tr.setSelection(TextSelection.create(view.state.doc, position)));
      } else if (node) window.getSelection()?.collapse(node, remaining);
      else window.getSelection()?.collapse(text, 0);
    });
  }

  useEffect(() => {
    if (!location.hash.startsWith('#block-')) return;
    window.document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: 'center' });
  }, []);

  useLayoutEffect(() => {
    if (
      popup?.type === 'block' ||
      popup?.type === 'convert' ||
      popup?.type === 'role' ||
      popup?.type === 'audience' ||
      popup?.type === 'view'
    )
      popover.current
        ?.querySelector<HTMLElement>('button:not(:disabled), select')
        ?.focus({ preventScroll: true });
  }, [popup]);

  useLayoutEffect(() => {
    if (!popup) return;
    const menu = popover.current;
    const anchor = trigger.current;
    if (!menu || !anchor) return;

    function position() {
      if (!menu || !anchor) return;
      positionNotePopover(menu, anchor);
    }

    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menu?.contains(event.target) &&
        !anchor?.contains(event.target)
      ) {
        const typing = slashRef.current;
        if (typing) keepSlash(typing);
        else setPopup(undefined);
      }
    }

    position();
    const resize = new ResizeObserver(position);
    if (menu.firstElementChild) resize.observe(menu.firstElementChild);
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    document.addEventListener('pointerdown', dismiss, true);
    return () => {
      resize.disconnect();
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
      document.removeEventListener('pointerdown', dismiss, true);
    };
  }, [popup]);

  useEffect(() => {
    // Any other way out of the insert menu drops the unsaved slash.
    if (popup?.type !== 'insert' && slashRef.current) setSlash(undefined);
  }, [popup]);

  // The block under an open popup can move without a resize or a scroll, for example when the typed slash
  // replaces an empty block's hint, so the popup follows it after every render (F-58).
  useLayoutEffect(() => {
    if (popup && popover.current && trigger.current?.isConnected)
      positionNotePopover(popover.current, trigger.current);
  });

  function patch(target: string, changes: Partial<NoteBlock>, immediate = false) {
    if (target === draftTail.id && !latest.current.some((item) => item.id === target)) {
      const next = { ...draftTail, ...changes };
      if (next.kind === 'text' && !next.text) return;
      setDraftTail(newBlock());
      save.change([...latest.current, next], immediate);
      return;
    }
    save.change(
      latest.current.map((item) => (item.id === target ? { ...item, ...changes } : item)),
      immediate,
    );
  }

  function insert(after: string, item: NoteBlock) {
    const index = latest.current.findIndex((entry) => entry.id === after) + 1;
    const next = latest.current.slice();
    const last = emptyTail(next);
    const at = last && (!index || after === last.id) ? next.length - 1 : index || next.length;
    next.splice(at, 0, item);
    save.change(next);
  }

  function open(type: Popup['type'], target: string, element?: HTMLElement, at?: number) {
    if (type === 'block' && popup?.type === 'block' && popup.id === target) {
      close();
      return;
    }
    trigger.current = element ?? null;
    if (type === 'view') {
      setSource('npc');
      setLinkedFilter(sessionFilter(data.session ? id : undefined));
    }
    setSlash(undefined);
    setInsertActive(0);
    setPopup({ type, id: target, at });
  }

  // A popup opened at a typed «/» or «@» returns the caret there, so the refocused block never restores an
  // older caret a frame later (F-58).
  function close(nextFocus = popup?.id, at = nextFocus === popup?.id ? popup?.at : undefined) {
    setSlash(undefined);
    setPopup(undefined);
    if (
      trigger.current &&
      trigger.current.dataset.noteText === undefined &&
      trigger.current.isConnected
    )
      requestAnimationFrame(() => trigger.current?.focus());
    else if (nextFocus) focusBlock(nextFocus, at);
  }

  function insertText(target: string, at: number, value: string) {
    const item = getBlock(target);
    if (item)
      patch(target, {
        text: item.text.slice(0, at) + value + item.text.slice(at),
      });
  }

  const availableInsert = insertOptions.filter(
    (option) =>
      (option.id !== 'card' || data.session) &&
      (option.id !== 'dice' || workspace.template === 'ttrpg'),
  );

  function slashQuery(state: Slash) {
    return state.live.slice(
      state.at + 1,
      state.at + 1 + (state.live.length - state.base.length - 1),
    );
  }

  /** Close the insert menu and keep what was typed after the slash as text. */
  function keepSlash(state: Slash) {
    setSlash(undefined);
    setPopup(undefined);
    patch(state.id, { text: state.live });
  }

  /** Reopen the insert menu with the slash typed back, as a picker opened from it is left (S08-B2). */
  function reopenInsert(target: string, at: number) {
    const item = getBlock(target);
    if (!item) return;
    setSlash({
      id: target,
      at,
      base: item.text,
      live: item.text.slice(0, at) + '/' + item.text.slice(at),
    });
    setInsertActive(0);
    setPopup({ type: 'insert', id: target, at });
    requestAnimationFrame(() => focusBlock(target, at + 1));
  }

  function slashChange(item: NoteBlock, text: string) {
    const state = slashRef.current;
    if (!state || state.id !== item.id) {
      patch(item.id, { text });
      return;
    }
    if (text.charAt(state.at) !== '/' || text.length <= state.base.length) {
      // The slash is gone: the menu closes and the block keeps its text from before the slash.
      setSlash(undefined);
      setPopup(undefined);
      focusBlock(item.id, state.at);
      return;
    }
    const next = { ...state, live: text };
    if (slashQuery(next) !== slashQuery(state)) setInsertActive(0);
    setSlash(next);
  }

  function selectInsert(kind: string) {
    if (!popup) return;
    if (
      kind === 'card' ||
      kind === 'view' ||
      kind === 'quote' ||
      kind === 'nested' ||
      kind === 'link' ||
      kind === 'file'
    ) {
      if (kind === 'view') {
        setSource('npc');
        setLinkedFilter(sessionFilter(data.session ? id : undefined));
      }
      setPopup({ ...popup, type: kind });
      return;
    }
    if (kind === 'dice') {
      const inserted = { ...newBlock('dice', 'Бросок'), expression: '1d20' };
      insert(popup.id, inserted);
      trigger.current = null;
      setPopup(undefined);
      setAnnouncement('Блок броска вставлен');
      return;
    }
    if (kind !== 'text' && kind !== 'heading' && kind !== 'bulletList' && kind !== 'orderedList')
      return;
    const item = getBlock(popup.id);
    if (item && textBlock(item) && !item.text) {
      patch(item.id, { kind });
      close(item.id, 0);
    } else {
      const inserted = newBlock(kind);
      insert(popup.id, inserted);
      trigger.current = null;
      close(inserted.id, 0);
    }
  }

  function acceptInsert(kind: string) {
    // The slash and the query go; the chosen block replaces them (S03-S2).
    setSlash(undefined);
    selectInsert(kind);
  }

  function move(item: NoteBlock, delta: number) {
    const next = latest.current.slice();
    const index = next.findIndex((entry) => entry.id === item.id);
    if (!next[index + delta]) return;
    next.splice(index, 1);
    next.splice(index + delta, 0, item);
    save.change(next);
    focusBlock(item.id);
  }

  function dropPosition(event: DragEvent<HTMLDivElement>, id: string) {
    if (!dragged.current || dragged.current === id || id === draftTail.id) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    return { id, after: event.clientY > bounds.top + bounds.height / 2 };
  }

  function endDrag() {
    dragged.current = undefined;
    setDrop(undefined);
  }

  function dropBlock(event: DragEvent<HTMLDivElement>, id: string) {
    const position = dropPosition(event, id);
    if (!position) return;
    event.preventDefault();
    const next = latest.current.filter((item) => item.id !== dragged.current);
    const item = getBlock(dragged.current!);
    const index = next.findIndex((entry) => entry.id === id);
    endDrag();
    if (!item || index === -1) return;
    next.splice(index + Number(position.after), 0, item);
    if (next.some((entry, index) => entry.id !== latest.current[index]?.id)) {
      save.change(next);
      setAnnouncement('Блок перемещён');
    }
  }

  function onKey(event: KeyboardEvent<HTMLDivElement>, item: NoteBlock) {
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-note-text]');
    if (!target) return;
    const selection = window.getSelection();
    let at = item.text.length;
    if (selection?.focusNode && target.contains(selection.focusNode)) {
      const paragraph = [...target.querySelectorAll('p')].find((node) =>
        node.contains(selection.focusNode),
      );
      const range = selection.getRangeAt(0).cloneRange();
      range.selectNodeContents(paragraph ?? target);
      range.setEnd(selection.focusNode, selection.focusOffset);
      at = range.toString().length;
      for (const preceding of target.querySelectorAll('p')) {
        if (!paragraph || preceding === paragraph) break;
        at += (preceding.textContent?.length ?? 0) + 1;
      }
    }
    const typing = slashRef.current;
    if (typing && typing.id === item.id && popup?.type === 'insert') {
      if (event.nativeEvent.isComposing) return;
      const choices = filterChoices(availableInsert, slashQuery(typing));
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (choices.length)
          setInsertActive(
            (current) =>
              (current + (event.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length,
          );
      } else if (event.key === 'Enter') {
        event.preventDefault();
        const chosen = choices[insertActive] ?? choices[0];
        if (chosen) acceptInsert(chosen.id);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        keepSlash(typing);
      } else if (event.key === 'Tab' || (event.key === ' ' && !choices.length)) keepSlash(typing);
      return;
    }
    if (
      event.key === '/' &&
      (event.ctrlKey || event.metaKey || at === 0 || /\s/.test(item.text.charAt(at - 1)))
    ) {
      const blockMenu = event.ctrlKey || event.metaKey;
      if (blockMenu) {
        event.preventDefault();
        if (item.id !== draftTail.id) open('block', item.id, target, at);
      } else {
        // ProseMirror types the slash itself; the menu follows what is typed after it (ADR 0071).
        open('insert', item.id, target, at);
        setSlash({ id: item.id, at, base: item.text, live: item.text });
      }
    } else if (event.key === '@' && (at === 0 || /\s/.test(item.text.charAt(at - 1)))) {
      event.preventDefault();
      open('link', item.id, target, at);
    } else if (event.altKey && event.shiftKey && ['ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault();
      if (item.id !== draftTail.id) move(item, event.key === 'ArrowUp' ? -1 : 1);
    } else if (
      ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key) &&
      !event.shiftKey &&
      !event.altKey &&
      !event.ctrlKey &&
      selection?.isCollapsed
    ) {
      const upwards = event.key === 'ArrowUp' || event.key === 'ArrowLeft';
      const edge = upwards ? at === 0 : at === item.text.length;
      const vertical = event.key === 'ArrowUp' || event.key === 'ArrowDown';
      if (edge || (vertical && !item.text.includes('\n') && target.scrollHeight < 44)) {
        const texts = editorBlocks.filter((block) => textBlock(block) && !block.readOnly);
        const next = texts[texts.findIndex((entry) => entry.id === item.id) + (upwards ? -1 : 1)];
        if (next) {
          event.preventDefault();
          focusBlock(next.id, upwards ? next.text.length : 0);
        }
      }
    } else if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing &&
      item.kind !== 'bulletList' &&
      item.kind !== 'orderedList'
    ) {
      event.preventDefault();
      if (item.id === draftTail.id) return;
      const added = newBlock('text', item.text.slice(at));
      added.audience = item.audience;
      added.audienceMembers = item.audienceMembers;
      if (item.audience) added.copiedFrom = { page: id, block: item.id };
      added.restrictedBy = item.restrictedBy;
      const next = latest.current.flatMap((entry) =>
        entry.id === item.id ? [{ ...entry, text: entry.text.slice(0, at) }, added] : [entry],
      );
      save.change(next);
      focusBlock(added.id, 0);
    }
  }

  function paste(event: ClipboardEvent<HTMLDivElement>, item: NoteBlock) {
    const plain = event.clipboardData.getData('text/plain');
    const inserted = pastedBlock(event.clipboardData.getData(blockMime) || plain, workspace.id);
    if (!inserted && !plain.startsWith('kms-block:')) return;
    event.preventDefault();
    if (!inserted) return;
    insert(item.id, {
      ...newBlock(),
      ...inserted,
      id: crypto.randomUUID(),
      audience: inserted.audience ?? item.audience,
      audienceMembers: inserted.audience ? inserted.audienceMembers : item.audienceMembers,
      restrictedBy: inserted.restrictedBy ?? item.restrictedBy,
      copiedFrom: inserted.copiedFrom ?? (item.audience ? { page: id, block: item.id } : undefined),
    });
    if (inserted.kind === 'quote') setAnnouncement('Цитата вставлена');
  }

  function copyRestricted(event: ClipboardEvent<HTMLDivElement>, item: NoteBlock) {
    if (!item.audience) return;
    event.preventDefault();
    const token = copyToken(item, id);
    event.clipboardData.setData(blockMime, token);
    event.clipboardData.setData('text/plain', token);
  }

  async function copyText(value: string, message: string) {
    try {
      await navigator.clipboard.writeText(value);
      setAnnouncement(message);
    } catch {
      setAnnouncement('Не удалось скопировать');
    }
  }

  function startDownload(blob: Blob, title: string) {
    const url = URL.createObjectURL(blob);
    const link = window.document.createElement('a');
    link.href = url;
    link.download = title;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function download(target: string, name: string) {
    try {
      startDownload(
        await requestAttachment('/workspaces/' + workspace.id + '/attachments/' + target),
        name,
      );
    } catch {
      setAnnouncement('Файл недоступен');
    }
  }

  async function uploadFile(file: File) {
    if (file.size > 50 * 1024 * 1024) {
      setUpload({ name: file.name, state: 'large' });
      return;
    }
    setUpload({ name: file.name, state: 'sending' });
    const form = new FormData();
    form.set('file', file);
    form.set('visibility', privateFile ? 'private' : 'read');
    form.set('page', id);
    try {
      const response = await request('/workspaces/' + workspace.id + '/attachments', created, {
        method: 'POST',
        body: form,
      });
      insert(fileAnchor.current ?? latest.current.at(-1)?.id ?? '', {
        ...newBlock('attachment', response.title),
        target: response.id,
      });
      setUpload(undefined);
      fileAnchor.current = undefined;
      setAnnouncement('Файл прикреплён');
    } catch {
      setUpload({ name: file.name, state: 'failed' });
    }
  }

  function renderPopup(item: NoteBlock) {
    if (!popup || popup.id !== item.id) return null;
    if (popup.type === 'insert') {
      const typed = slash?.id === item.id ? slash : undefined;
      const query = typed ? slashQuery(typed) : '';
      const choices = filterChoices(availableInsert, query);
      return (
        <InsertList
          key="insert"
          id={insertListId}
          query={query}
          options={choices}
          active={Math.min(insertActive, Math.max(choices.length - 1, 0))}
          onActive={setInsertActive}
          accept={acceptInsert}
        />
      );
    }
    if (popup.type === 'link')
      return (
        <Picker
          key="page-link"
          label="Найти страницу"
          options={workspace.materials
            .filter((entry) => entry.category === 'pages' && entry.id !== id)
            .map((entry) => ({
              id: entry.id,
              label: entry.title,
              icon: entry.icon,
            }))}
          empty="Нет подходящих страниц"
          accept={(target) => {
            const page = workspace.materials.find((entry) => entry.id === target);
            if (!page) return;
            insert(item.id, { ...newBlock('link', page.title), target });
            close();
          }}
          close={(value) => {
            if (popup.at === undefined) close();
            else {
              insertText(item.id, popup.at, '@' + value);
              close(item.id, popup.at + 1 + value.length);
            }
          }}
        />
      );
    if (popup.type === 'nested')
      return (
        <InsertField
          title="Вложенная страница"
          label="Название вложенной страницы"
          action="Создать страницу"
          error="Не удалось создать страницу."
          cancel={() => close(item.id, popup.at)}
          submit={async (title) => {
            const placed = newBlock('page', title);
            const page = await request(path + '/children', created, {
              method: 'POST',
              body: { title, block: placed.id, after: item.id },
            });
            insert(item.id, { ...placed, text: page.title, target: page.id });
            save.setDocument((current) => ({
              ...current,
              children: current.children.some((child) => child.id === page.id)
                ? current.children
                : [...current.children, { ...page, icon: 'page' }],
            }));
            void query.invalidateQueries({
              queryKey: ['workspace', getAccount(), workspace.id],
            });
            close();
            setAnnouncement('Вложенная страница создана');
          }}
        />
      );
    if (popup.type === 'quote')
      return (
        <InsertField
          title="Цитата"
          label="Ссылка на фрагмент PDF или статью справочника"
          action="Вставить цитату"
          error="Проверьте ссылку на фрагмент PDF или статью справочника."
          cancel={() => close(item.id, popup.at)}
          submit={async (value) => {
            const quote = pastedBlock(value, workspace.id);
            if (quote?.kind !== 'quote') throw new Error('Invalid citation source');
            insert(item.id, {
              ...newBlock(),
              ...quote,
              audience: item.audience,
              audienceMembers: item.audienceMembers,
              restrictedBy: item.restrictedBy,
            });
            close();
            setAnnouncement('Цитата вставлена');
          }}
        />
      );
    if (popup.type === 'file')
      return (
        <InsertFile
          workspace={workspace.id}
          privateFile={privateFile}
          setPrivateFile={setPrivateFile}
          cancel={() => close(item.id, popup.at)}
          upload={() => {
            if (upload?.state === 'sending') return;
            fileAnchor.current = item.id;
            fileField.current?.click();
            close();
          }}
          select={(file) => {
            insert(item.id, {
              ...newBlock('attachment', file.title),
              target: file.id,
              fileKind: file.kind,
            });
            close();
          }}
        />
      );
    if (popup.type === 'card')
      return (
        <Picker
          key="card"
          label="Найти запись"
          options={data.records.map((record) => ({
            id: record.id,
            label: record.title,
            icon: 'card',
            group: workspace.materials.find((entry) => entry.id === record.database)?.title,
            hint: [
              record.number,
              ...recordProperties(record)
                .slice(0, 2)
                .map(({ value }) => value),
            ]
              .filter(Boolean)
              .join(' · '),
          }))}
          empty="Нет подходящих записей"
          accept={(target) => {
            insert(item.id, { ...newBlock('card'), target });
            close();
          }}
          close={() =>
            popup.at === undefined
              ? setPopup({ ...popup, type: 'insert' })
              : reopenInsert(item.id, popup.at)
          }
        />
      );
    if (popup.type === 'view')
      return (
        <div
          className="kms-menu note-settings"
          role="dialog"
          aria-label="Настройка связанного представления"
        >
          <label>
            Источник
            <select
              className="note-input"
              value={source}
              onChange={(event) => setSource(event.target.value)}
            >
              {workspace.materials
                .filter((entry) => entry.category === 'databases' && entry.id !== 'sessions')
                .map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.title}
                  </option>
                ))}
            </select>
          </label>
          {data.session && <p className="kms-note">Фильтр: текущая сессия</p>}
          <RecordFilters
            draft={linkedFilter}
            columns={columnsFor(source, workspace.role === 'owner')}
            sessions={workspace.materials
              .filter((entry) => entry.id.startsWith('session-'))
              .map((entry) => ({ value: entry.id, label: entry.title }))}
            onChange={setLinkedFilter}
            onCancel={() => {
              setLinkedFilter(sessionFilter(data.session ? id : undefined));
              close(item.id, popup.at);
            }}
            onApply={() => {
              insert(item.id, {
                ...newBlock('view'),
                target: source,
                source: data.session ? id : undefined,
                filter: linkedFilter,
              });
              setLinkedFilter(sessionFilter(data.session ? id : undefined));
              close();
            }}
          />
        </div>
      );
    if (popup.type === 'audience')
      return (
        <BlockAccess
          item={item}
          members={data.members}
          viewer={data.members.find((member) => member.id === getAccount())?.id ?? data.owner.id}
          close={() => close()}
          apply={(members) => {
            patch(
              item.id,
              {
                audience: members ? 'author' : undefined,
                audienceMembers: members,
                restrictedBy:
                  item.restrictedBy ??
                  data.members.find((member) => member.id === getAccount())?.id,
              },
              true,
            );
            setAnnouncement('Доступ изменён');
          }}
        />
      );
    if (popup.type === 'block') {
      const index = blocks.findIndex((entry) => entry.id === item.id);
      return (
        <BlockMenu
          first={index === 0}
          last={index === blocks.length - 1}
          canConvert={textBlock(item)}
          canChangeAudience={data.canManage || !item.audience || item.restrictedBy === getAccount()}
          copyBlock
          onAction={(action) => {
            if (action === 'convert' || action === 'access') {
              setPopup({
                ...popup,
                type: action === 'convert' ? 'convert' : 'audience',
              });
              return;
            }
            if (action === 'moveUp' || action === 'moveDown') {
              setPopup(undefined);
              move(item, action === 'moveUp' ? -1 : 1);
              return;
            }
            if (action === 'delete') {
              const remaining = latest.current.filter((entry) => entry.id !== item.id);
              const next = remaining[index] ?? remaining.at(-1) ?? newBlock();
              setPopup(undefined);
              save.change(remaining.includes(next) ? remaining : [...remaining, next]);
              focusBlock(next.id);
              return;
            }
            close();
            if (action === 'duplicate')
              insert(item.id, {
                ...item,
                id: crypto.randomUUID(),
                copiedFrom: item.audience ? { page: id, block: item.id } : undefined,
              });
            else if (action === 'copy') void copyText(copyToken(item, id), 'Блок скопирован');
            else if (action === 'link')
              void copyText(
                location.origin + materialPath(workspace.id, id) + '#block-' + item.id,
                'Ссылка на блок скопирована',
              );
          }}
        />
      );
    }

    const converting = popup.type === 'convert';
    const actions = converting
      ? [
          {
            label: 'Текст',
            icon: 'text',
            run: () => patch(item.id, { kind: 'text' }),
          },
          {
            label: 'Заголовок',
            icon: 'page',
            run: () => patch(item.id, { kind: 'heading' }),
          },
        ]
      : [
          {
            label: 'Без роли',
            icon: 'quote',
            run: () => patch(item.id, { replaces: false }),
          },
          {
            label: 'Заменяет',
            icon: 'link',
            run: () => patch(item.id, { replaces: true }),
          },
        ];
    return (
      <div
        className="kms-menu kms-menu--compact"
        role="menu"
        aria-label={converting ? 'Превратить в…' : 'Роль ссылки'}
      >
        {actions.map((action) => (
          <button
            type="button"
            className="kms-menuitem"
            role="menuitem"
            tabIndex={-1}
            key={action.label}
            onClick={() => {
              close();
              action.run();
            }}
          >
            <Icon name={action.icon} size={16} />
            <span>{action.label}</span>
          </button>
        ))}
      </div>
    );
  }

  const replacement = blocks.find((item) => item.replaces);
  const parent = workspace.materials.find((entry) => entry.id === data.parent);
  const readerLabel = editable ? 'Доступ' : 'Может читать';
  const sourceDenied = replacement?.unavailable;
  const openedFromSessions = data.session && new URLSearchParams(location.search).has('sessions');
  useEffect(() => {
    if (!openedFromSessions || embedded) return;
    const key = 'kms:session-page-scroll:' + location.pathname;
    const offset = Number(sessionStorage.getItem(key));
    sessionStorage.removeItem(key);
    if (offset > 0) requestAnimationFrame(() => window.scrollTo(0, offset));
  }, [embedded, openedFromSessions]);
  return (
    <div className="note-page" ref={root}>
      {openedFromSessions && (
        <Button
          size="sm"
          variant="text"
          icon="chevronLeft"
          href={address(materialPath(workspace.id, 'sessions'), {
            session: id,
          })}
        >
          К списку сессий
        </Button>
      )}
      {!embedded && (
        <PageHeader
          title={liveTitle}
          titleEditable={titleEditable}
          titleLabel={data.session !== undefined ? 'Название сессии' : 'Название страницы'}
          onTitleChange={(next) => {
            setLiveTitle(next);
            if (data.session !== undefined && next.trim()) sessionTitle.current?.(next);
          }}
          onTitleCommit={data.session !== undefined ? undefined : (next) => void rename(next)}
          access={false}
          menu={false}
          meta={
            data.generated && [
              'Создана AI',
              ...(data.generated.recording
                ? [
                    {
                      text: 'Источник: ' + data.generated.recording.title,
                      href: address(recordingPath(workspace.id, data.generated.recording.id)),
                    },
                  ]
                : []),
            ]
          }
          save={editable && !save.error ? save.state : undefined}
          breadcrumbs={[
            { text: workspace.name, href: address(homePath(workspace.id)) },
            ...(parent ? [{ text: parent.title, href: href(parent.id) }] : []),
            { text: liveTitle },
          ]}
          actions={
            <>
              {data.session !== undefined &&
                data.blocks.some((block) => block.kind === 'board') && (
                  <SessionBoardButton workspace={workspace.id} page={id} />
                )}
              <Button
                size="sm"
                variant="secondary"
                icon="users"
                hasPopup="dialog"
                expanded={access}
                onClick={(event) => {
                  accessTrigger.current = event.currentTarget;
                  setAccess(!access);
                }}
              >
                {readerLabel}
              </Button>
            </>
          }
        />
      )}
      {embedded && editable && (!onSaveState || save.error) && (
        <p className="kms-note" role="status">
          {save.error
            ? 'Не удалось сохранить'
            : save.state === 'offline'
              ? 'Нет сети'
              : save.state === 'saving'
                ? 'Сохраняем…'
                : 'Сохранено'}
        </p>
      )}
      {replacement && (
        <p className="kms-pagehead__rule">
          <span className="kms-badge kms-badge--rule">Домашнее правило</span>
          {sourceDenied
            ? ' Заменяет правило из источника'
            : ' Заменяет ' + (replacement.source ?? 'правило из источника')}
        </p>
      )}
      {data.updated > 0 && (
        <p className="kms-note">Изменено {new Date(data.updated).toLocaleDateString('ru-RU')}</p>
      )}
      {data.session && !embedded && (
        <SessionProperties
          workspace={workspace}
          id={id}
          editable={editable && workspace.role === 'owner'}
          titleChannel={sessionTitle}
        />
      )}
      {renameFailed && (
        <p role="alert">
          Не удалось сохранить название.{' '}
          <Button onClick={() => void rename(liveTitle)}>Повторить</Button>
        </p>
      )}
      {access && (
        <NoteAccessPanel
          data={data}
          id={id}
          workspace={workspace}
          path={path}
          anchor={accessTrigger.current}
          close={() => {
            setAccess(false);
            requestAnimationFrame(() => accessTrigger.current?.focus());
          }}
          update={(projection) => {
            save.setDocument(projection);
            setAnnouncement('Доступ изменён');
            void query.invalidateQueries({
              queryKey: ['workspace', getAccount(), workspace.id],
            });
          }}
        />
      )}
      <div className="note-body" role="group" aria-label="Содержимое страницы">
        {editorBlocks.map((item) => {
          const blockEditable = editable && !item.readOnly;
          const isDraftTail = item.id === draftTail.id;
          if (!blockEditable && textBlock(item) && !item.text) return null;
          const canRestrict = data.canManage || item.restrictedBy === getAccount();
          const audience =
            item.audienceLabel ??
            data.members.find((member) => member.id === item.restrictedBy)?.name ??
            'выбранные участники';
          return (
            <div
              className={'kms-block note-block' + (item.audience ? ' kms-restricted' : '')}
              id={'block-' + item.id}
              data-note-tail={item.id === tailId ? (isDraftTail ? 'draft' : 'existing') : undefined}
              data-drop={drop?.id === item.id ? (drop.after ? 'after' : 'before') : undefined}
              onDragOver={(event) => {
                if (!dragged.current) return;
                const position = dropPosition(event, item.id);
                if (position) {
                  event.preventDefault();
                  event.dataTransfer.dropEffect = 'move';
                }
                setDrop(position);
              }}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null))
                  setDrop((position) => (position?.id === item.id ? undefined : position));
              }}
              onDrop={(event) => dropBlock(event, item.id)}
              key={item.id}
              tabIndex={-1}
              onFocus={() => setFocused(item.id)}
            >
              {blockEditable && !isDraftTail && (
                <div className="kms-block__gutter">
                  <button
                    type="button"
                    className="kms-block__btn"
                    aria-label="Добавить блок ниже"
                    tabIndex={-1}
                    onClick={(event) => open('insert', item.id, event.currentTarget)}
                  >
                    <Icon name="plus" size={16} />
                  </button>
                  <button
                    type="button"
                    className="kms-block__btn"
                    aria-label="Действия с блоком"
                    draggable
                    onDragStart={(event) => {
                      dragged.current = item.id;
                      event.dataTransfer.setData('application/x-kms-block-id', item.id);
                      event.dataTransfer.effectAllowed = 'move';
                      const block = event.currentTarget.closest('.note-block');
                      if (block) event.dataTransfer.setDragImage(block, 0, 0);
                      setPopup(undefined);
                    }}
                    onDragEnd={endDrag}
                    aria-haspopup="menu"
                    aria-expanded={
                      popup?.id === item.id && ['block', 'convert'].includes(popup.type)
                    }
                    tabIndex={-1}
                    onClick={(event) => open('block', item.id, event.currentTarget)}
                  >
                    <Icon name="grip" size={16} />
                  </button>
                </div>
              )}
              {item.audience &&
                (canRestrict && blockEditable ? (
                  <button
                    type="button"
                    className="kms-restricted__label"
                    tabIndex={-1}
                    onClick={(event) => open('audience', item.id, event.currentTarget)}
                  >
                    Только {audience}
                  </button>
                ) : (
                  <span className="kms-restricted__label kms-restricted__label--static">
                    Только {audience}
                  </span>
                ))}
              {blockEditable && textBlock(item) ? (
                <>
                  {item.kind === 'heading' && (
                    <h2 className="note-semantic-heading">{item.text}</h2>
                  )}
                  <NoteText
                    block={slash?.id === item.id ? { ...item, text: slash.live } : item}
                    combobox={
                      slash?.id === item.id && popup?.type === 'insert'
                        ? {
                            list: insertListId,
                            active: (() => {
                              const choices = filterChoices(availableInsert, slashQuery(slash));
                              const chosen =
                                choices[Math.min(insertActive, Math.max(choices.length - 1, 0))];
                              return chosen ? insertListId + '-' + chosen.id : undefined;
                            })(),
                          }
                        : undefined
                    }
                    active={
                      (
                        editorBlocks.find(
                          (block) => block.id === focused && textBlock(block) && !block.readOnly,
                        ) ?? editorBlocks.find((block) => textBlock(block) && !block.readOnly)
                      )?.id === item.id
                    }
                    change={(text) => slashChange(item, text)}
                    onKey={(event) => onKey(event, item)}
                    onPaste={(event) => paste(event, item)}
                    onCopy={(event) => copyRestricted(event, item)}
                  />
                </>
              ) : (
                <BlockContent
                  item={item}
                  page={id}
                  data={data}
                  workspace={workspace}
                  roleOpen={popup?.type === 'role' && popup.id === item.id}
                  toggleRole={() =>
                    popup?.type === 'role'
                      ? close()
                      : open('role', item.id, window.document.activeElement as HTMLElement)
                  }
                  download={(target, name) => void download(target, name)}
                  updateFilter={
                    blockEditable ? (filter) => patch(item.id, { filter }, true) : undefined
                  }
                  updateBlock={blockEditable ? (values) => patch(item.id, values, true) : undefined}
                  updateRecord={(record) =>
                    save.setDocument({
                      ...data,
                      records: updateRecords(data.records, record),
                    })
                  }
                />
              )}
              {popup?.id === item.id && (
                <div
                  ref={popover}
                  className={
                    'note-popover' +
                    (['block', 'convert'].includes(popup.type) ? ' note-popover--block-menu' : '')
                  }
                  onKeyDown={(event) => {
                    if (event.key === 'Escape' && !event.defaultPrevented) {
                      event.preventDefault();
                      if (popup.type === 'convert') setPopup({ ...popup, type: 'block' });
                      else close(popup.id, popup.at);
                      return;
                    }
                    const menu = (event.target as HTMLElement).closest('[role="menu"]');
                    if (!menu || event.defaultPrevented) return;
                    if (event.key === 'Tab') {
                      setPopup(undefined);
                      return;
                    }
                    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
                    event.preventDefault();
                    const items = [
                      ...menu.querySelectorAll<HTMLButtonElement>(
                        'button[role="menuitem"]:not(:disabled)',
                      ),
                    ];
                    const current = items.indexOf(event.target as HTMLButtonElement);
                    const next =
                      event.key === 'Home'
                        ? 0
                        : event.key === 'End'
                          ? items.length - 1
                          : (current + (event.key === 'ArrowDown' ? 1 : -1) + items.length) %
                            items.length;
                    items[next]?.focus({ preventScroll: true });
                    items[next]?.scrollIntoView({ block: 'nearest' });
                  }}
                >
                  {renderPopup(item)}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {editable && (
        <div className="note-footer">
          <input
            aria-label="Выбрать файл"
            type="file"
            hidden
            ref={fileField}
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = '';
              if (file) void uploadFile(file);
            }}
          />
          {upload && (
            <Attachment
              name={upload.name}
              state={upload.state === 'sending' ? 'uploading' : 'error'}
              error={
                upload.state === 'large'
                  ? 'Не загружено: файл больше 50 МБ. Уменьшите его или загрузите по частям.'
                  : undefined
              }
              onRetry={() => fileField.current?.click()}
              onRemove={() => {
                setUpload(undefined);
                const anchor = fileAnchor.current;
                fileAnchor.current = undefined;
                if (anchor) focusBlock(anchor);
              }}
            />
          )}
        </div>
      )}
      {save.error && (
        <p role="alert">
          Не удалось сохранить изменения.{' '}
          <Button onClick={() => void save.flush()}>Повторить</Button>
        </p>
      )}
      <Backlinks
        items={data.backlinks.map((item) =>
          item.id.startsWith('file:')
            ? {
                ...item,
                icon: 'file',
                href: address(materialPath(workspace.id, 'files'), { file: item.id.slice(5) }),
              }
            : { ...item, href: href(item.id) },
        )}
      />
      <Button
        size="sm"
        variant="text"
        onClick={() =>
          startDownload(
            new Blob(
              [
                title +
                  '\n' +
                  blocks
                    .map((item) => item.text)
                    .filter(Boolean)
                    .join('\n'),
              ],
              { type: 'text/plain;charset=utf-8' },
            ),
            title + '.txt',
          )
        }
      >
        Экспорт страницы
      </Button>
      <p className="note-live" role="status">
        {announcement}
      </p>
    </div>
  );
}
