import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
} from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { Backlinks, BlockMenu, Button, Icon, PageHeader } from '@kms/ui';
import type { ApiFailure, Note, NoteBlock, Workspace } from '@kms/contracts';
import { getAccount, request, requestAttachment } from '../api';
import { address } from '../scenarios';
import { materialPath } from '../workspace/home';
import { homePath } from '../workspace/switcher';
import { NoteAccessPanel } from './access';
import { BlockContent, newBlock } from './blocks';
import { Picker } from './picker';
import { blockMime, copyToken, pastedBlock } from './references';
import { LinkedRecords, SessionProperties } from './session';
import { useNoteSave } from './save';
import { NoteText } from './text';
import './styles.css';

type Popup = {
  type: 'insert' | 'block' | 'convert' | 'card' | 'view' | 'role' | 'audience';
  id: string;
  at?: number;
};
const insertOptions = [
  { id: 'text', label: 'Текст', icon: 'page' },
  { id: 'heading', label: 'Заголовок', icon: 'page' },
  { id: 'card', label: 'Карточка записи', icon: 'card' },
  { id: 'view', label: 'Связанное представление', icon: 'database' },
];
const created = z.object({ id: z.string(), title: z.string() });
const textBlock = (item: NoteBlock) => item.kind === 'text' || item.kind === 'heading';

function updateRecords(records: Note['records'], record: Note['records'][number]) {
  return records.some((item) => item.id === record.id)
    ? records.map((item) => (item.id === record.id ? record : item))
    : [...records, record];
}

export function DatabaseRecords({
  source,
  data,
  workspace,
}: {
  source: string;
  data: Note;
  workspace: Workspace;
}) {
  const [records, setRecords] = useState(data.records);
  const selected = records.find(
    (item) => item.database === source && location.hash === '#record-' + item.id,
  );
  const activeRecord = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    activeRecord.current?.focus();
  }, [selected?.id]);
  return (
    <>
      {selected && (
        <h2 id={'record-' + selected.id} ref={activeRecord} tabIndex={-1}>
          {selected.title}
        </h2>
      )}
      <LinkedRecords
        db={source}
        workspace={workspace}
        records={records}
        canEdit={workspace.role === 'owner'}
        onEdit={(record) => setRecords((current) => updateRecords(current, record))}
      />
    </>
  );
}

export function NoteEditor({
  initial,
  title,
  id,
  workspace,
  path,
  onAccessLost,
}: {
  initial: Note;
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
  const [focused, setFocused] = useState(() => blocks.find(textBlock)?.id);
  const [popup, setPopup] = useState<Popup>();
  const [access, setAccess] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const [source, setSource] = useState('npc');
  const [privateFile, setPrivateFile] = useState(false);
  const [upload, setUpload] = useState<{
    name: string;
    state: 'sending' | 'large' | 'failed';
  }>();
  const root = useRef<HTMLDivElement>(null);
  const accessTrigger = useRef<HTMLElement | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const fileField = useRef<HTMLInputElement>(null);
  const fileButton = useRef<HTMLButtonElement>(null);
  const popover = useRef<HTMLDivElement>(null);

  const href = (target: string) => address(materialPath(workspace.id, target));
  const getBlock = (target: string) => latest.current.find((item) => item.id === target);

  function focusBlock(target: string, at?: number) {
    setFocused(target);
    requestAnimationFrame(() => {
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
      if (node) window.getSelection()?.collapse(node, remaining);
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
    if (!popup || !['block', 'convert'].includes(popup.type)) return;
    const menu = popover.current;
    const anchor = trigger.current;
    if (!menu || !anchor) return;

    function position() {
      if (!menu || !anchor) return;
      const rect = anchor.getBoundingClientRect();
      const margin = 8;
      const below = window.innerHeight - rect.bottom - margin;
      const above = rect.top - margin;
      const openAbove = menu.scrollHeight > below && above > below;
      menu.style.maxHeight = Math.max(0, openAbove ? above : below) + 'px';
      const height = menu.getBoundingClientRect().height;
      const block = anchor.closest('.note-block')?.getBoundingClientRect();
      const left = block?.left ?? rect.left;
      menu.style.left =
        Math.max(margin, Math.min(left, window.innerWidth - margin - menu.offsetWidth)) + 'px';
      menu.style.top = (openAbove ? Math.max(margin, rect.top - height) : rect.bottom) + 'px';
    }

    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menu?.contains(event.target) &&
        !anchor?.contains(event.target)
      )
        setPopup(undefined);
    }

    position();
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    document.addEventListener('pointerdown', dismiss, true);
    return () => {
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
      document.removeEventListener('pointerdown', dismiss, true);
    };
  }, [popup]);

  function patch(target: string, changes: Partial<NoteBlock>, immediate = false) {
    save.change(
      latest.current.map((item) => (item.id === target ? { ...item, ...changes } : item)),
      immediate,
    );
  }

  function insert(after: string, item: NoteBlock) {
    const index = latest.current.findIndex((entry) => entry.id === after) + 1;
    const next = latest.current.slice();
    next.splice(index || next.length, 0, item);
    save.change(next);
  }

  function open(type: Popup['type'], target: string, element?: HTMLElement, at?: number) {
    if (type === 'block' && popup?.type === 'block' && popup.id === target) {
      close();
      return;
    }
    trigger.current = element ?? null;
    if (type === 'view') setSource('npc');
    setPopup({ type, id: target, at });
  }

  function close(nextFocus = popup?.id, at?: number) {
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

  function selectInsert(kind: string) {
    if (!popup) return;
    if (kind === 'card' || kind === 'view') {
      setPopup({ ...popup, type: kind });
      return;
    }
    const item = getBlock(popup.id);
    if (item && !item.text) {
      patch(item.id, { kind: kind === 'heading' ? 'heading' : 'text' });
      close(item.id, 0);
    } else {
      const inserted = newBlock(kind === 'heading' ? 'heading' : 'text');
      insert(popup.id, inserted);
      trigger.current = null;
      close(inserted.id, 0);
    }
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

  function onKey(event: KeyboardEvent<HTMLDivElement>, item: NoteBlock) {
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-note-text]');
    if (!target) return;
    if (event.key === 'Tab' && !event.shiftKey && fileButton.current) {
      event.preventDefault();
      fileButton.current.focus();
      return;
    }
    const selection = window.getSelection();
    let at = item.text.length;
    if (selection?.focusNode && target.contains(selection.focusNode)) {
      const range = selection.getRangeAt(0).cloneRange();
      range.selectNodeContents(target);
      range.setEnd(selection.focusNode, selection.focusOffset);
      at = range.toString().length;
    }
    if (
      event.key === '/' &&
      (event.ctrlKey || event.metaKey || at === 0 || /\s/.test(item.text.charAt(at - 1)))
    ) {
      event.preventDefault();
      open(event.ctrlKey || event.metaKey ? 'block' : 'insert', item.id, target, at);
    } else if (event.altKey && event.shiftKey && ['ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault();
      move(item, event.key === 'ArrowUp' ? -1 : 1);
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
        const texts = latest.current.filter(textBlock);
        const next = texts[texts.findIndex((entry) => entry.id === item.id) + (upwards ? -1 : 1)];
        if (next) {
          event.preventDefault();
          focusBlock(next.id, upwards ? next.text.length : 0);
        }
      }
    } else if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      const added = newBlock('text', item.text.slice(at));
      added.audience = item.audience;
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
      restrictedBy: inserted.restrictedBy ?? item.restrictedBy,
    });
    if (inserted.kind === 'quote') setAnnouncement('Цитата вставлена');
  }

  function copyRestricted(event: ClipboardEvent<HTMLDivElement>, item: NoteBlock) {
    if (!item.audience) return;
    event.preventDefault();
    const token = copyToken(item);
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
      insert(latest.current.at(-1)?.id ?? '', {
        ...newBlock('attachment', response.title),
        target: response.id,
      });
      setUpload(undefined);
      setAnnouncement('Файл прикреплён');
    } catch {
      setUpload({ name: file.name, state: 'failed' });
    }
  }

  function renderPopup(item: NoteBlock) {
    if (!popup || popup.id !== item.id) return null;
    if (popup.type === 'insert')
      return (
        <Picker
          key="insert"
          label="Тип блока"
          options={insertOptions}
          empty="Нет такого блока"
          spaceCloses
          accept={selectInsert}
          close={(value) => {
            if (popup.at !== undefined) insertText(item.id, popup.at, '/' + value);
            close(item.id, popup.at === undefined ? undefined : popup.at + value.length + 1);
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
          }))}
          empty="Нет подходящих записей"
          accept={(target) => {
            insert(item.id, { ...newBlock('card'), target });
            close();
          }}
          close={() => setPopup({ ...popup, type: 'insert' })}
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
                .filter((entry) => ['npc', 'factions', 'gm-npc'].includes(entry.id))
                .map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.title}
                  </option>
                ))}
            </select>
          </label>
          {data.session && <p className="kms-note">Фильтр: текущая сессия</p>}
          <div className="kms-actions">
            <Button
              onClick={() => {
                insert(item.id, {
                  ...newBlock('view'),
                  target: source,
                  source: data.session ? id : undefined,
                });
                close();
              }}
            >
              Применить
            </Button>
            <Button variant="secondary" onClick={() => close()}>
              Отмена
            </Button>
          </div>
        </div>
      );
    if (popup.type === 'audience')
      return (
        <div className="kms-menu note-settings" role="dialog" aria-label="Кто видит блок">
          <label>
            Аудитория
            <select
              className="note-input"
              value={item.audience ?? 'all'}
              onChange={(event) => {
                const audience = event.target.value;
                patch(
                  item.id,
                  {
                    audience: audience === 'all' ? undefined : (audience as NoteBlock['audience']),
                    restrictedBy: getAccount(),
                  },
                  true,
                );
                setAnnouncement('Доступ изменён');
                close();
              }}
            >
              <option value="all">Все, у кого есть доступ к странице</option>
              <option value="author">Только вы</option>
              <option value="member">Вы и Борис Ким</option>
            </select>
          </label>
        </div>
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
              setPopup({ ...popup, type: action === 'convert' ? 'convert' : 'audience' });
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
            if (action === 'duplicate') insert(item.id, { ...item, id: crypto.randomUUID() });
            else if (action === 'copy') void copyText(copyToken(item), 'Блок скопирован');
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
          { label: 'Текст', icon: 'text', run: () => patch(item.id, { kind: 'text' }) },
          { label: 'Заголовок', icon: 'page', run: () => patch(item.id, { kind: 'heading' }) },
        ]
      : [
          { label: 'Без роли', icon: 'quote', run: () => patch(item.id, { replaces: false }) },
          { label: 'Заменяет', icon: 'link', run: () => patch(item.id, { replaces: true }) },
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
  return (
    <div className="note-page" ref={root}>
      {openedFromSessions && (
        <Button
          size="sm"
          variant="text"
          icon="chevronLeft"
          href={address(materialPath(workspace.id, 'sessions'), { session: id })}
        >
          К списку сессий
        </Button>
      )}
      <PageHeader
        title={title}
        access={false}
        menu={false}
        save={editable && !save.error ? save.state : undefined}
        breadcrumbs={[
          { text: workspace.name, href: address(homePath(workspace.id)) },
          ...(parent ? [{ text: parent.title, href: href(parent.id) }] : []),
          { text: title },
        ]}
        actions={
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
        }
      />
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
      {data.session && <SessionProperties number={data.session} />}
      {access && (
        <NoteAccessPanel
          data={data}
          id={id}
          workspace={workspace}
          path={path}
          close={() => {
            setAccess(false);
            requestAnimationFrame(() => accessTrigger.current?.focus());
          }}
          update={(projection) => {
            save.setDocument(projection);
            setAnnouncement('Доступ изменён');
            void query.invalidateQueries({ queryKey: ['workspace'] });
          }}
        />
      )}
      <div className="note-body" role="group" aria-label="Содержимое страницы">
        {blocks.map((item) => {
          if (!editable && textBlock(item) && !item.text) return null;
          const canRestrict = data.canManage || item.restrictedBy === getAccount();
          const audience =
            item.audience === 'member' && item.restrictedBy !== 'boris'
              ? 'Вика, Борис Ким'
              : item.restrictedBy === 'boris'
                ? 'Борис Ким'
                : 'Вика';
          return (
            <div
              className={'kms-block note-block' + (item.audience ? ' kms-restricted' : '')}
              id={'block-' + item.id}
              key={item.id}
              tabIndex={-1}
              onFocus={() => setFocused(item.id)}
            >
              {editable && (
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
                (canRestrict && editable ? (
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
              {editable && textBlock(item) ? (
                <>
                  {item.kind === 'heading' && (
                    <h2 className="note-semantic-heading">{item.text}</h2>
                  )}
                  <NoteText
                    block={item}
                    active={
                      (
                        blocks.find((block) => block.id === focused && textBlock(block)) ??
                        blocks.find(textBlock)
                      )?.id === item.id
                    }
                    change={(text) => patch(item.id, { text })}
                    onKey={(event) => onKey(event, item)}
                    onPaste={(event) => paste(event, item)}
                    onCopy={(event) => copyRestricted(event, item)}
                  />
                </>
              ) : (
                <BlockContent
                  item={item}
                  data={data}
                  workspace={workspace}
                  roleOpen={popup?.type === 'role' && popup.id === item.id}
                  toggleRole={() =>
                    popup?.type === 'role'
                      ? close()
                      : open('role', item.id, window.document.activeElement as HTMLElement)
                  }
                  download={(target, name) => void download(target, name)}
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
          {!blocks.some(textBlock) && (
            <Button
              onClick={() => {
                const next = newBlock();
                insert('', next);
                focusBlock(next.id, 0);
              }}
            >
              Добавить текст
            </Button>
          )}
          <button
            type="button"
            className="note-row"
            ref={fileButton}
            onClick={() => fileField.current?.click()}
          >
            Прикрепить файл
          </button>
          <label>
            <input
              type="checkbox"
              checked={privateFile}
              onChange={(event) => setPrivateFile(event.target.checked)}
            />{' '}
            Личный файл
          </label>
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
            <div className="note-settings">
              <span>{upload.name}</span>
              <p role="status">
                {upload.state === 'large'
                  ? 'Файл больше 50 МБ.'
                  : upload.state === 'failed'
                    ? 'Не удалось загрузить файл.'
                    : 'Загружается…'}
              </p>
              {upload.state !== 'sending' && (
                <Button variant="secondary" onClick={() => fileField.current?.click()}>
                  Повторить
                </Button>
              )}
            </div>
          )}
        </div>
      )}
      {save.error && (
        <p role="alert">
          Не удалось сохранить изменения.{' '}
          <Button onClick={() => void save.flush()}>Повторить</Button>
        </p>
      )}
      {!!data.children.length && (
        <section className="note-settings">
          <h2>Подстраницы</h2>
          <ul>
            {data.children.map((item) => (
              <li key={item.id}>
                <Icon name={item.icon} size={14} /> <a href={href(item.id)}>{item.title}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Backlinks items={data.backlinks.map((item) => ({ ...item, href: href(item.id) }))} />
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
