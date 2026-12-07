import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter, useRouterState } from '@tanstack/react-router';
import { z } from 'zod';
import {
  libraryItem,
  validateLibraryUpload,
  type FileKind,
  type FolderLevel,
  type LibraryItem,
  type Workspace,
} from '@kms/contracts';
import {
  AccessPanel,
  Breadcrumbs,
  Button,
  Dropzone,
  EmptyState,
  Field,
  FilePeek,
  FileTable,
  PagePicker,
  SearchFilters,
  UploadQueue,
} from '@kms/ui';
import { getAccount, request, requestAttachment } from '../api';
import { plural } from '../import/notion';
import { address } from '../scenarios';
import { materialPath } from '../workspace/home';
import { pdfPath } from '../discovery/location';
import { fileIcon, fileSize, libraryPath, recordingPath } from './api';
import { CreateRecording, libraryKey, useLibrary } from './create-recording';
import { enqueueUpload, useUploads, type QueuedUpload } from './uploads';
import './styles.css';

type Library = NonNullable<ReturnType<typeof useLibrary>['data']>;
type Folder = Library['folders'][number];
type TypeParam = 'pdf' | 'image' | 'audio';

const types: { kind?: FileKind; param?: TypeParam; label: string; icon?: string; none?: string }[] =
  [
    { label: 'Все' },
    { kind: 'document', param: 'pdf', label: 'PDF', icon: 'pdf', none: 'PDF' },
    { kind: 'image', param: 'image', label: 'Изображения', icon: 'image', none: 'изображений' },
    { kind: 'audio', param: 'audio', label: 'Аудио', icon: 'audio', none: 'аудио' },
  ];
const fileLevels = ['Может читать', 'Нет доступа'];
const folderLevels = ['Может редактировать', 'Может читать', 'Нет доступа'];
const folderLevel: Record<FolderLevel, string> = {
  edit: 'Может редактировать',
  read: 'Может читать',
  private: 'Нет доступа',
};
const rowSelector = '.kms-files__name';
const filesCount = (count: number) => plural(count, ['файл', 'файла', 'файлов']);
const lowerFirst = (text: string) =>
  /^[А-ЯЁA-Z][а-яёa-z]/.test(text) ? text[0].toLocaleLowerCase() + text.slice(1) : text;

function fileState(item: LibraryItem) {
  if (item.pdf) return { state: 'textLayer' as const };
  if (item.ocr) {
    if (item.ocr.state === 'error') return { state: 'error' as const };
    return {
      state: item.ocr.state,
      progress:
        item.ocr.state === 'progress'
          ? Math.round((item.ocr.pages * 100) / item.ocr.total)
          : undefined,
    };
  }
  if (item.job) {
    if (item.job.stage === 'done') return { state: 'transcribed' as const, text: item.text?.label };
    if (item.job.stage === 'error') return { state: 'audioError' as const, text: item.job.reason };
    if (item.job.stage === 'waiting') return { state: 'waiting' as const };
    return { state: 'transcribing' as const, progress: item.job.progress, text: item.text?.label };
  }
  return { state: 'none' as const };
}
const dayLabel = (time: number) => {
  const day = (value: number) => new Date(value).toDateString();
  if (day(time) === day(Date.now())) return 'сегодня';
  if (day(time) === day(Date.now() - 86_400_000)) return 'вчера';
  return new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'short' }).format(time);
};
const localOnly = (item: LibraryItem) =>
  item.kind === 'audio' && !item.size && item.job?.route === 'local';

function readParams() {
  const params = new URLSearchParams(location.search);
  const type = params.get('type');
  return {
    file: params.get('file') ?? '',
    type: types.some((entry) => entry.param === type) ? (type as TypeParam) : undefined,
    view: params.get('view') === 'file',
  };
}

export function FileLibrary({ workspace, folderId }: { workspace: Workspace; folderId: string }) {
  const router = useRouter();
  const search = useRouterState({ select: (state) => state.location.searchStr });
  const viewing = new URLSearchParams(search).get('view') === 'file';
  const query = useQueryClient();
  const result = useLibrary(workspace.id, true);
  const { uploads, retry, cancel, clear } = useUploads(workspace.id);
  const initial = useRef(readParams());
  const [type, setType] = useState<TypeParam | undefined>(initial.current.type);
  const [selected, setSelected] = useState(initial.current.file);
  const [queueOpen, setQueueOpen] = useState(true);
  const [recordings, setRecordings] = useState<File[]>([]);
  const [drop, setDrop] = useState(false);
  const [panel, setPanel] = useState<'link' | 'access' | 'menu' | 'new-folder' | 'folder-access'>();
  const [name, setName] = useState('');
  const [pageQuery, setPageQuery] = useState('');
  const [option, setOption] = useState(0);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  // Rejections are listed in the upload queue; this alert only announces them.
  const [rejection, setRejection] = useState('');
  const [busy, setBusy] = useState(false);
  const [rejected, setRejected] = useState<{ name: string; error: string }[]>([]);
  const table = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const linkTrigger = useRef<HTMLElement>(null);
  const replaceInput = useRef<HTMLInputElement>(null);
  const folderButton = useRef<HTMLButtonElement>(null);
  const uploadButton = useRef<HTMLButtonElement>(null);
  const folderPanel = useRef<HTMLHeadingElement>(null);
  const peek = useRef<HTMLDivElement>(null);
  const queue = useRef<HTMLDivElement>(null);
  const focusOpen = useRef(!!initial.current.file);
  const focusTable = useRef(false);
  const files = result.data?.files;
  const folder = result.data?.folders.find((item) => item.id === folderId);
  const item = files?.find((file) => file.id === selected);
  const title = folder?.name ?? 'Все файлы';
  const canUpload = folder ? !!folder.canUpload : !!result.data?.canUpload;
  const owner = workspace.role === 'owner';

  const here = (extra: Record<string, string> = {}, file = selected, kind = type) =>
    address(materialPath(workspace.id, folderId), {
      ...(kind ? { type: kind } : {}),
      ...(file ? { file } : {}),
      ...extra,
    });
  // The folder, filter and file live in the URL, so a viewer, a page or Back returns here.
  useEffect(() => {
    if (viewing) return;
    const target = here();
    if (location.pathname + location.search !== target)
      router.history.replace(target, window.history.state);
  }, [selected, type, viewing]);
  useEffect(() => {
    if (!item?.id || viewing) return;
    if (focusOpen.current) {
      focusOpen.current = false;
      peek.current?.querySelector<HTMLElement>('.kms-peek__actions a, .kms-peek__actions button')?.focus();
    } else heading.current?.focus();
  }, [item?.id, viewing]);
  useEffect(() => {
    if (panel === 'link') picker.current?.focus();
    if (panel === 'new-folder') document.querySelector<HTMLElement>('#new-folder input')?.focus();
    if (panel === 'folder-access') folderPanel.current?.focus();
    if (panel === 'menu') peek.current?.querySelector<HTMLElement>('.file-menu [role=menuitem]')?.focus();
  }, [panel]);
  useEffect(() => {
    if (!focusTable.current) return;
    focusTable.current = false;
    table.current?.querySelector<HTMLElement>(rowSelector)?.focus();
  });
  useEffect(() => {
    const failures = uploads.filter(
      (entry) =>
        entry.state === 'error' && !sessionStorage.getItem('kms-upload-notice:' + entry.id),
    );
    if (failures.length) {
      for (const entry of failures) sessionStorage.setItem('kms-upload-notice:' + entry.id, 'yes');
      setError(
        failures.map((entry) => 'Не удалось загрузить «' + entry.file.name + '».').join(' '),
      );
    }
  }, [uploads]);

  if (result.isError && !result.data) return <EmptyState title="Файлы недоступны" />;
  if (!result.data) return <p role="status">Открываем файлы…</p>;
  if (folderId !== 'files' && !folder) return <EmptyState title="Папка недоступна" />;
  const data = result.data;
  if (viewing && item)
    return (
      <FileViewer
        workspace={workspace.id}
        item={item}
        back={here({}, item.id)}
        onBack={(target) => {
          focusOpen.current = true;
          router.history.push(target);
        }}
      />
    );
  const kind = types.find((entry) => entry.param === type);
  const inFolder = data.files.filter((file) => !folder || file.folder === folder.id);
  const rows = inFolder.filter((file) => !kind?.kind || file.kind === kind.kind);
  const pages = data.pages.filter((page) =>
    page.title.toLocaleLowerCase().includes(pageQuery.toLocaleLowerCase()),
  );
  const currentFolder = folder?.id ?? '';
  const total = (list: LibraryItem[]) => {
    const bytes = list.reduce((sum, file) => sum + file.size, 0);
    return filesCount(list.length) + (bytes ? ' · ' + fileSize(bytes) : '');
  };
  const folderOf = (file: LibraryItem) => data.folders.find((entry) => entry.id === file.folder);
  const accessWord = (access: 'read' | 'private') =>
    access === 'private' ? 'только владелец' : 'все участники';

  function select(fileId: string) {
    setPanel(undefined);
    if (fileId === selected) heading.current?.focus();
    else setSelected(fileId);
  }
  function closePeek() {
    setSelected('');
    setPanel(undefined);
    table.current?.querySelector<HTMLElement>(rowSelector + '[aria-current=true]')?.focus();
  }
  function openRow(event: MouseEvent<HTMLDivElement>) {
    const target = (event.target as HTMLElement).closest<HTMLAnchorElement>(rowSelector);
    if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const fileId = new URL(target.href).searchParams.get('file');
    if (!fileId) return;
    event.preventDefault();
    select(fileId);
  }
  function openHref(file: LibraryItem) {
    if (file.pdf)
      return address(pdfPath(workspace.id, file.pdf), { from: here({}, file.id) });
    if (file.kind === 'audio') return address(recordingPath(workspace.id, file.id));
    return here({ view: 'file' }, file.id);
  }
  async function add(inputs: File[]) {
    setQueueOpen(true);
    setError('');
    const invalid: typeof rejected = [];
    const audio: File[] = [];
    try {
      for (const file of inputs) {
        const check = validateLibraryUpload(file);
        if (!check.kind) invalid.push({ name: file.name, error: check.error });
        else if (check.kind === 'audio') audio.push(file);
        else await enqueueUpload(workspace.id, currentFolder, file);
      }
    } catch {
      setError('Не удалось поставить файлы в очередь загрузки.');
    }
    if (audio.length) setRecordings((previous) => [...previous, ...audio]);
    if (invalid.length) {
      setRejected((previous) => [...previous, ...invalid]);
      setRejection(invalid.map((entry) => '«' + entry.name + '» не загружен.').join(' '));
    }
  }
  async function update(change: unknown, message: string, keep = false) {
    if (!item || busy) return;
    setBusy(true);
    setError('');
    try {
      await request(libraryPath(workspace.id) + '/' + encodeURIComponent(item.id), libraryItem, {
        method: 'PUT',
        body: change,
      });
      await query.invalidateQueries({ queryKey: libraryKey(workspace.id) });
      setStatus(message);
      if (!keep) setPanel(undefined);
      if (change && typeof change === 'object' && 'action' in change && change.action === 'link')
        linkTrigger.current?.focus();
    } catch {
      setError('Не удалось сохранить изменения. Повторите.');
    } finally {
      setBusy(false);
    }
  }
  async function changeFolder(body: Record<string, unknown>, message: string) {
    if (busy) return false;
    setBusy(true);
    setError('');
    try {
      await request(libraryPath(workspace.id) + '/folders', z.undefined(), {
        method: 'PUT',
        body,
      });
      await query.invalidateQueries({ queryKey: libraryKey(workspace.id) });
      void query.invalidateQueries({ queryKey: ['workspace', getAccount(), workspace.id] });
      setStatus(message);
      return true;
    } catch {
      setError(
        body.name
          ? 'Папка «' + String(body.name) + '» уже есть. Выберите другое название.'
          : 'Не удалось сохранить доступ к папке. Повторите.',
      );
      return false;
    } finally {
      setBusy(false);
    }
  }
  async function replaceFile(source: File) {
    if (!item) return;
    const validation = validateLibraryUpload(source);
    if (!validation.kind || validation.kind !== item.kind) {
      setError(validation.error ?? 'Выберите файл того же типа.');
      return;
    }
    const body = new FormData();
    body.set('file', source);
    try {
      await request(
        libraryPath(workspace.id) + '/' + encodeURIComponent(item.id) + '/replace',
        libraryItem,
        { method: 'PUT', body },
      );
      await query.invalidateQueries({ queryKey: libraryKey(workspace.id) });
      setError('');
      setStatus('Файл заменён. Ссылки и доступ сохранены, текст распознаётся заново.');
    } catch {
      setError('Не удалось заменить файл.');
    }
  }
  async function download(file: LibraryItem) {
    try {
      const blob = await requestAttachment(
        '/workspaces/' +
          encodeURIComponent(workspace.id) +
          '/attachments/' +
          encodeURIComponent(file.id),
      );
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = file.name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setError('Файл недоступен для скачивания.');
    }
  }
  function peekKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    const actions = peek.current?.querySelector('.kms-peek__actions');
    if (panel === 'menu') {
      setPanel(undefined);
      actions?.querySelector<HTMLElement>('[aria-haspopup=menu]')?.focus();
    } else if (panel === 'link') {
      setPanel(undefined);
      linkTrigger.current?.focus();
    } else if (panel === 'access') {
      setPanel(undefined);
      peek.current?.querySelector<HTMLElement>('[aria-controls$="-access"]')?.focus();
    } else closePeek();
  }
  function menuKeys(event: KeyboardEvent<HTMLDivElement>) {
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>('[role=menuitem]')];
    const index = items.indexOf(document.activeElement as HTMLElement);
    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (step && items.length) {
      event.preventDefault();
      items[(index + step + items.length) % items.length]?.focus();
    }
  }
  function closeFolderPanel() {
    setPanel(undefined);
    setError('');
    folderButton.current?.focus();
  }
  function hideQueue() {
    setQueueOpen(false);
    setRejected([]);
    void clear(uploads.filter((entry) => entry.state === 'done').map((entry) => entry.id));
    uploadButton.current?.focus();
  }

  const state = item && fileState(item);
  const ownFiles = folder?.overrideNames ?? [];
  const queueRows = [
    ...uploads.map((entry) => queueRow(entry)),
    ...rejected.map((entry) => ({
      ...entry,
      icon: /\.(png|jpe?g|webp|tiff?)$/i.test(entry.name) ? 'image' : 'pdf',
      state: 'error' as const,
    })),
  ];
  const paused = uploads.some((entry) => entry.state === 'paused');
  const finished = uploads.filter((entry) => entry.state === 'done').length;
  const emptyLibrary = !data.files.length && !folder;
  const empty = !rows.length && (
    <EmptyState
      icon={kind?.kind ? 'filter' : folder ? 'folder' : 'files'}
      title={
        kind?.kind
          ? (folder ? 'В папке «' + folder.name + '»' : 'В пространстве') + ' нет ' + kind.none
          : folder
            ? 'В папке «' + folder.name + '» пока пусто'
            : 'Здесь будут книги правил, карты и записи сессий'
      }
      description={
        kind?.kind
          ? 'Фильтр «' +
            kind.label +
            '» скрывает ' +
            filesCount(inFolder.length) +
            (folder ? ' этой папки.' : ' пространства.')
          : folder
            ? 'Новые файлы этой папки получат её доступ: ' +
              accessWord(folder.access) +
              '.' +
              (owner ? ' Изменить его можно в «Доступ к папке».' : '')
            : canUpload
              ? 'Перетащите файлы сюда или нажмите «Загрузить». Текст сканов KMS распознаёт сам, чтобы их находил поиск.'
              : 'Файлы появятся здесь, когда их загрузит мастер.'
      }
    >
      {kind?.kind ? (
        <Button
          variant="secondary"
          icon="close"
          onClick={() => {
            focusTable.current = true;
            setType(undefined);
          }}
        >
          Сбросить фильтр
        </Button>
      ) : canUpload ? (
        <Button
          variant={folder ? 'secondary' : 'primary'}
          icon="upload"
          onClick={() => input.current?.click()}
        >
          {folder ? 'Загрузить в «' + folder.name + '»' : 'Загрузить'}
        </Button>
      ) : null}
    </EmptyState>
  );

  return (
    <section
      className={'file-library' + (item ? ' file-library--peek' : '')}
      onDragOver={(event) => {
        if (canUpload && event.dataTransfer.types.includes('Files')) {
          event.preventDefault();
          setDrop(true);
        }
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setDrop(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setDrop(false);
        if (canUpload) void add([...event.dataTransfer.files]);
      }}
    >
      <div className="file-main">
        <header className="file-library-header">
          <div className="file-library-titles">
            {folder && (
              <Breadcrumbs
                label="Путь к папке"
                items={[
                  { text: 'Файлы', href: address(materialPath(workspace.id, 'files')) },
                  { text: folder.name },
                ]}
              />
            )}
            <h1 className="kms-pagetitle">{title}</h1>
            {!folder && !emptyLibrary && (
              <p className="kms-note">
                {total(data.files)}. Текст сканов распознаётся для поиска. Доступ к файлу задаёт
                его папка, если у файла нет своего.
              </p>
            )}
          </div>
          <div className="kms-actions">
            {!folder && data.manage && (
              <Button
                ref={folderButton}
                variant="secondary"
                icon="folder"
                expanded={panel === 'new-folder'}
                controls="new-folder"
                onClick={() => {
                  setName('');
                  setError('');
                  setPanel(panel === 'new-folder' ? undefined : 'new-folder');
                }}
              >
                Новая папка
              </Button>
            )}
            {folder && owner && (
              <Button
                ref={folderButton}
                variant="secondary"
                icon="users"
                hasPopup="dialog"
                expanded={panel === 'folder-access'}
                onClick={() => {
                  setError('');
                  if (panel === 'folder-access') closeFolderPanel();
                  else setPanel('folder-access');
                }}
              >
                Доступ к папке
              </Button>
            )}
            {canUpload && !emptyLibrary && (
              <Button ref={uploadButton} icon="upload" onClick={() => input.current?.click()}>
                Загрузить
              </Button>
            )}
            <input
              aria-label="Выбрать файлы для загрузки"
              className="kms-vh"
              ref={input}
              type="file"
              multiple
              tabIndex={-1}
              disabled={!canUpload}
              onChange={(event) => {
                void add([...(event.currentTarget.files ?? [])]);
                event.currentTarget.value = '';
              }}
            />
          </div>
          {panel === 'folder-access' && folder && (
            <div
              className="file-folder-access"
              onKeyDown={(event) => {
                if (event.key !== 'Escape') return;
                event.stopPropagation();
                closeFolderPanel();
              }}
            >
              <FolderAccess
                folder={folder}
                headingRef={folderPanel}
                ownFiles={ownFiles}
                onClose={closeFolderPanel}
                onChange={(body) => void changeFolder({ id: folder.id, ...body }, 'Доступ изменён')}
                onUnknown={(value) =>
                  setError('В пространстве нет участника «' + value + '».')
                }
              />
              {error && <p role="alert">{error}</p>}
            </div>
          )}
        </header>
        {panel === 'new-folder' && (
          <form
            id="new-folder"
            className="file-new-folder"
            onKeyDown={(event) => {
              if (event.key !== 'Escape') return;
              event.stopPropagation();
              closeFolderPanel();
            }}
            onSubmit={(event) => {
              event.preventDefault();
              const value = name.trim();
              if (!value) return;
              void changeFolder({ id: crypto.randomUUID(), name: value }, 'Папка «' + value + '» создана').then(
                (done) => {
                  if (done) closeFolderPanel();
                },
              );
            }}
          >
            <Field
              label="Название папки"
              hint={
                'Новая папка получит доступ пространства: ' +
                accessWord(data.defaultAccess ?? 'read') +
                '.'
              }
              value={name}
              controlled
              onChange={(event) => setName(event.target.value)}
            />
            <div className="kms-actions">
              <Button type="submit" size="sm" disabled={busy || !name.trim()}>
                Создать папку
              </Button>
              <Button variant="secondary" size="sm" onClick={closeFolderPanel}>
                Отмена
              </Button>
            </div>
            {error && <p role="alert">{error}</p>}
          </form>
        )}
        {!emptyLibrary && (
          <SearchFilters
            tags={false}
            label="Фильтр по типу файла"
            items={types.map((entry) => ({
              label: entry.label,
              icon: entry.icon,
              active: entry.param === type,
              all: !entry.param,
              count: inFolder.filter((file) => !entry.kind || file.kind === entry.kind).length,
            }))}
            onSelect={(index) => {
              setType(types[index].param);
              setSelected('');
              setPanel(undefined);
            }}
            onClear={() => setType(undefined)}
          />
        )}
        <div className="file-table-area">
          <div
            ref={table}
            role="group"
            aria-label="Список файлов"
            onClick={openRow}
            onKeyDown={(event) => {
              const direction = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
              const links = [
                ...event.currentTarget.querySelectorAll<HTMLAnchorElement>(rowSelector),
              ];
              const index = links.indexOf(event.target as HTMLAnchorElement);
              if (direction && index >= 0) {
                event.preventDefault();
                links[Math.min(links.length - 1, Math.max(0, index + direction))]?.focus();
              }
            }}
          >
            {empty}
            {!!rows.length && (
              <FileTable
                caption={
                  folder
                    ? 'Файлы в папке «' + folder.name + '»'
                    : 'Все файлы пространства «' + workspace.name + '»'
                }
                compact={!!item}
                footer={total(rows)}
                rows={rows.map((file) => {
                  const home = folderOf(file);
                  const details = file.details ?? '';
                  return {
                    name: file.name,
                    icon: fileIcon(file),
                    href: here({}, file.id),
                    kind: folder
                      ? details
                      : home
                        ? home.name + (details ? ' · ' + lowerFirst(details) : '')
                        : details,
                    state: fileState(file),
                    selected: selected === file.id,
                    size: localOnly(file) || !file.size ? '—' : fileSize(file.size),
                    updated: file.updated ? dayLabel(file.updated) : undefined,
                    access: {
                      label: file.accessLabel ?? 'Все участники',
                      restricted: !!file.restricted,
                    },
                    links: file.pages.map((page) => ({
                      text: page.title,
                      href: address(materialPath(workspace.id, page.id)),
                    })),
                  };
                })}
              />
            )}
          </div>
          {drop && (
            <Dropzone
              active
              style={{ position: 'absolute', inset: 0 }}
              title={'Отпустите, чтобы загрузить в «' + title + '»'}
              hint={
                (folder
                  ? 'Файлы до 50 МБ получат доступ папки «' +
                    folder.name +
                    '»: ' +
                    accessWord(folder.access)
                  : 'Файлы до 50 МБ попадут вне папок и получат доступ пространства: ' +
                    accessWord(data.defaultAccess ?? 'read')) +
                '. Аудиозаписи до 2 ГБ сначала откроют выбор, где их распознать: на этом компьютере или на сервере.'
              }
            />
          )}
        </div>
        {!panel?.includes('folder') && error && <p role="alert">{error}</p>}
        {rejection && (
          <p role="alert" className="kms-vh">
            {rejection}
          </p>
        )}
        <p role="status" className={status ? 'kms-note' : 'kms-vh'}>
          {status}
        </p>
      </div>
      {item && (
        <div
          ref={peek}
          className="file-peek"
          role="group"
          aria-label="Панель файла"
          onKeyDown={peekKeys}
        >
          <FilePeek
            name={item.name}
            icon={fileIcon(item)}
            headingRef={heading}
            meta={item.meta ?? [fileSize(item.size)]}
            href={openHref(item)}
            onClose={closePeek}
            onDownload={
              localOnly(item) || item.text?.label?.startsWith('Транскрипт')
                ? undefined
                : () => void download(item)
            }
            onMenu={() => setPanel(panel === 'menu' ? undefined : 'menu')}
            menuOpen={panel === 'menu'}
            menuContent={
              panel === 'menu' && (
                <div
                  className="kms-menu kms-menu--compact file-menu"
                  role="menu"
                  aria-label={'Действия с файлом «' + item.name + '»'}
                  onKeyDown={menuKeys}
                >
                  <button
                    type="button"
                    role="menuitem"
                    className="kms-menuitem"
                    tabIndex={-1}
                    onClick={() => {
                      void navigator.clipboard
                        ?.writeText(location.origin + here({}, item.id))
                        .catch(() => undefined);
                      setPanel(undefined);
                      setStatus('Ссылка на файл скопирована');
                      peek.current?.querySelector<HTMLElement>('[aria-haspopup=menu]')?.focus();
                    }}
                  >
                    <span />
                    Скопировать ссылку
                  </button>
                  {item.manage && item.hasOverride && (
                    <button
                      type="button"
                      role="menuitem"
                      className="kms-menuitem"
                      tabIndex={-1}
                      onClick={() => {
                        void update({ action: 'access', access: null }, 'Доступ изменён').then(
                          () =>
                            peek.current
                              ?.querySelector<HTMLElement>('[aria-haspopup=menu]')
                              ?.focus(),
                        );
                      }}
                    >
                      <span />
                      Вернуть доступ папки
                    </button>
                  )}
                </div>
              )
            }
            canEdit={!!item.canLink}
            canChangeAccess={item.manage}
            onLink={() => {
              linkTrigger.current =
                document.activeElement instanceof HTMLElement ? document.activeElement : null;
              setPageQuery('');
              setOption(0);
              setError('');
              setPanel(panel === 'link' ? undefined : 'link');
            }}
            linkContent={
              panel === 'link' && (
                <PagePicker
                  query={pageQuery}
                  inputRef={picker}
                  focused={option}
                  onFocusOption={setOption}
                  note="Страница покажет файл только тем, кто может открыть и страницу, и сам файл. Доступ к файлу от этого не меняется."
                  onQueryChange={(value) => {
                    setPageQuery(value);
                    setOption(0);
                  }}
                  onSelect={(index) => {
                    const page = pages[index];
                    if (page?.editable)
                      void update(
                        { action: 'link', page: page.id },
                        'Файл привязан к странице «' + page.title + '»',
                      );
                  }}
                  items={pages.map((page) => ({
                    title: page.title,
                    path: page.path,
                    disabled: !page.editable,
                    note: page.editable
                      ? undefined
                      : (page.reason ?? 'У вас нет права редактировать эту страницу'),
                  }))}
                />
              )
            }
            onAccess={
              item.manage
                ? () => {
                    setError('');
                    setPanel(panel === 'access' ? undefined : 'access');
                  }
                : undefined
            }
            accessOpen={panel === 'access'}
            accessContent={
              panel === 'access' && item.manage && item.editor ? (
                <FileAccessEditor
                  item={item}
                  viewer={getAccount()}
                  onChange={(change) => void update(change, 'Доступ изменён', true)}
                  onUnknown={(value) => setError('В пространстве нет участника «' + value + '».')}
                />
              ) : undefined
            }
            text={
              state && (item.text || state.state !== 'none' || item.kind === 'image')
                ? {
                    ...state,
                    label: item.text?.label ?? state.text,
                    description: item.text?.description,
                    actions:
                      item.ocr?.state === 'error' && item.canLink ? (
                        <>
                          <Button
                            variant="secondary"
                            size="sm"
                            icon="upload"
                            onClick={() => replaceInput.current?.click()}
                          >
                            Заменить файл
                          </Button>
                          <input
                            type="file"
                            className="kms-vh"
                            ref={replaceInput}
                            aria-label="Выбрать файл на замену"
                            tabIndex={-1}
                            onChange={(event) => {
                              const source = event.currentTarget.files?.[0];
                              if (source) void replaceFile(source);
                              event.currentTarget.value = '';
                            }}
                          />
                        </>
                      ) : undefined,
                  }
                : undefined
            }
            access={{
              label: item.accessLabel ?? 'Все участники',
              restricted: !!item.restricted,
              description: item.accessNote,
            }}
            links={item.pages.map((page) => ({
              text: page.title,
              href: address(materialPath(workspace.id, page.id)),
              context: page.context,
            }))}
          />
        </div>
      )}
      {queueOpen && queueRows.length > 0 && (
        <div className="file-uploads" ref={queue}>
          <UploadQueue
            title={paused ? 'Загрузки · ' + finished + ' из ' + uploads.length : 'Загрузки'}
            onClose={hideQueue}
            items={queueRows}
            onItemAction={(index) => {
              const keep = () =>
                requestAnimationFrame(() => {
                  const actions = [
                    ...(queue.current?.querySelectorAll<HTMLElement>('button') ?? []),
                  ];
                  (actions[Math.min(index + 1, actions.length - 1)] ?? actions[0])?.focus();
                });
              if (index < uploads.length) {
                const entry = uploads[index];
                if (entry.state === 'paused' || entry.state === 'uploading') void cancel(entry);
                else void retry(entry);
              } else setRejected(rejected.filter((_, i) => i !== index - uploads.length));
              keep();
            }}
          />
        </div>
      )}
      {!!recordings.length && (
        <CreateRecording
          key={recordings[0].name}
          workspace={workspace.id}
          folder={currentFolder}
          source={recordings[0]}
          onClose={() => setRecordings((previous) => previous.slice(1))}
          onCreated={
            recordings.length > 1
              ? () => {
                  void query.invalidateQueries({ queryKey: libraryKey(workspace.id) });
                  setRecordings((previous) => previous.slice(1));
                }
              : undefined
          }
        />
      )}
    </section>
  );

  function queueRow(entry: QueuedUpload) {
    const icon = /\.(png|jpe?g|webp|tiff?)$/i.test(entry.file.name) ? 'image' : 'pdf';
    const size = entry.size ?? entry.file.size;
    const percent = size ? Math.floor(((entry.received ?? 0) * 100) / size) : 0;
    if (entry.state === 'paused')
      return {
        name: entry.file.name,
        icon,
        state: 'error' as const,
        error:
          'Связь прервалась на ' +
          percent +
          '%. Загрузка продолжится сама, когда связь вернётся.',
        actionLabel: 'Отменить',
      };
    if (entry.state === 'error')
      return {
        name: entry.file.name,
        icon,
        state: 'error' as const,
        error: 'Не удалось загрузить файл. Проверьте связь и повторите.',
        actionLabel: 'Повторить',
      };
    if (entry.state === 'done')
      return {
        name: entry.file.name,
        icon,
        state: 'done' as const,
        meta: entry.folder ? 'Загружен · текст распознаётся' : 'Загружен вне папок · текст распознаётся',
      };
    return { name: entry.file.name, icon, state: 'uploading' as const, progress: percent };
  }
}

function FolderAccess({
  folder,
  headingRef,
  ownFiles,
  onClose,
  onChange,
  onUnknown,
}: {
  folder: Folder;
  headingRef: React.Ref<HTMLHeadingElement>;
  ownFiles: string[];
  onClose: () => void;
  onChange: (body: Record<string, unknown>) => void;
  onUnknown: (name: string) => void;
}) {
  const members = folder.members ?? [];
  const levelOf = (label: string) =>
    (Object.entries(folderLevel).find(([, text]) => text === label)?.[0] ?? 'read') as FolderLevel;
  return (
    <AccessPanel
      title={'Доступ к папке «' + folder.name + '»'}
      headingRef={headingRef}
      onClose={onClose}
      inherited="Действует для новых файлов и для всех файлов папки без своего доступа. По умолчанию — как в пространстве: все участники могут читать."
      addLabel="Добавить участника"
      addOptions={folder.candidates?.map((candidate) => candidate.name)}
      onAdd={(value) => {
        const candidate = folder.candidates?.find(
          (entry) => entry.name.toLocaleLowerCase() === value.toLocaleLowerCase(),
        );
        if (candidate) onChange({ member: candidate.id, level: 'edit' });
        else onUnknown(value);
      }}
      members={[
        {
          name: 'Вика',
          you: true,
          level: 'Владелец',
          hint: 'Владелец пространства',
          fixed: true,
        },
        ...members.map((member) => ({ name: member.name, level: folderLevel[member.level] })),
      ]}
      general={{
        label: 'Все участники',
        hint: folder.others,
        level: folder.access === 'private' ? 'Нет доступа' : 'Может читать',
      }}
      levels={folderLevels}
      generalLevels={['Может читать', 'Нет доступа']}
      onLevelChange={(index, level) => {
        if (index === 'general') onChange({ access: level === 'Нет доступа' ? 'private' : 'read' });
        else if (typeof index === 'number' && index > 0)
          onChange({ member: members[index - 1].id, level: levelOf(level) });
      }}
      footer={
        ownFiles.length
          ? (ownFiles.length === 1 ? 'Не изменится ' : 'Не изменятся ') +
            filesCount(ownFiles.length) +
            ' со своим доступом: ' +
            ownFiles.map((file) => '«' + file + '»').join(', ') +
            '.'
          : 'У файлов этой папки нет своего доступа: изменение коснётся всех.'
      }
    />
  );
}

function FileAccessEditor({
  item,
  viewer,
  onChange,
  onUnknown,
}: {
  item: LibraryItem;
  viewer?: string;
  onChange: (change: Record<string, unknown>) => void;
  onUnknown: (name: string) => void;
}) {
  const editor = item.editor!;
  const granted = (item.members ?? []).filter((member) => member.grant);
  return (
    <AccessPanel
      layout="inline"
      inherited={editor.inherited}
      addLabel="Открыть файл участнику"
      addPlaceholder="Имя участника"
      addOptions={editor.candidates.map((candidate) => candidate.name)}
      onAdd={(value) => {
        const candidate = editor.candidates.find(
          (entry) => entry.name.toLocaleLowerCase() === value.toLocaleLowerCase(),
        );
        if (candidate) onChange({ action: 'member-access', member: candidate.id, access: 'read' });
        else onUnknown(value);
      }}
      members={[
        {
          name: 'Вика',
          you: viewer === 'owner',
          level: 'Владелец',
          hint: 'Владелец пространства',
          fixed: true,
        },
        ...granted.map((member) => ({
          name: member.name,
          level: member.grant === 'private' ? 'Нет доступа' : 'Может читать',
        })),
      ]}
      general={{
        label: 'Остальные участники',
        hint: editor.others,
        level: item.access === 'private' ? 'Нет доступа' : 'Может читать',
      }}
      levels={fileLevels}
      onLevelChange={(index, level) => {
        const access = level === 'Нет доступа' ? 'private' : 'read';
        if (index === 'general') onChange({ action: 'access', access });
        else if (typeof index === 'number' && index > 0)
          onChange({ action: 'member-access', member: granted[index - 1].id, access });
      }}
      footer={editor.footer}
    />
  );
}

function FileViewer({
  workspace,
  item,
  back,
  onBack,
}: {
  workspace: string;
  item: LibraryItem;
  back: string;
  onBack: (target: string) => void;
}) {
  const [source, setSource] = useState(item.src);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (item.src) return;
    let url = '';
    requestAttachment(
      '/workspaces/' + encodeURIComponent(workspace) + '/attachments/' + encodeURIComponent(item.id),
    )
      .then((blob) => {
        url = URL.createObjectURL(blob);
        setSource(url);
      })
      .catch(() => setFailed(true));
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [item.id, item.src, workspace]);
  return (
    <section className="file-viewer" aria-labelledby="file-viewer-title">
      <header className="file-viewer__head">
        <Button
          href={back}
          icon="chevronLeft"
          variant="secondary"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onBack(back);
          }}
        >
          К файлам
        </Button>
        <div>
          <h1 id="file-viewer-title" className="kms-pagetitle">
            {item.name}
          </h1>
          {item.meta && <p className="kms-note">{item.meta.join(' · ')}</p>}
        </div>
      </header>
      {failed && <EmptyState tone="error" title="Файл не открылся" description="Скачайте его из панели файла." />}
      {source && item.kind === 'image' && (
        <img className="file-viewer__image" src={source} alt={item.name} />
      )}
      {source && item.kind !== 'image' && (
        <iframe className="file-viewer__frame" src={source} title={item.name} />
      )}
      {!source && !failed && <p role="status">Открываем файл…</p>}
    </section>
  );
}
