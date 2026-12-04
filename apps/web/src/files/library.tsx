import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import {
  libraryItem,
  validateLibraryUpload,
  type FileAccess as Access,
  type FileKind,
  type LibraryItem,
  type Workspace,
} from '@kms/contracts';
import {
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
import { address } from '../scenarios';
import { materialPath } from '../workspace/home';
import { fileIcon, fileSize, libraryFileHref, libraryPath } from './api';
import { CreateRecording, libraryKey, useLibrary } from './create-recording';
import { FileDialog } from './dialog';
import { enqueueUpload, useUploads } from './uploads';
import './styles.css';

const types: { kind?: FileKind; label: string; icon?: string }[] = [
  { label: 'Все' },
  { kind: 'document', label: 'Документы', icon: 'pdf' },
  { kind: 'image', label: 'Изображения', icon: 'image' },
  { kind: 'audio', label: 'Аудио', icon: 'audio' },
];
const accessOptions = [
  { value: 'read', label: 'Все участники' },
  { value: 'private', label: 'Только вы' },
];
const fileState = (item: LibraryItem) => {
  if (item.pdf) return { state: 'textLayer' as const };
  if (item.ocr) {
    if (item.ocr.state === 'error')
      return { state: 'error' as const, text: 'Не удалось распознать скан' };
    return {
      state: item.ocr.state,
      progress:
        item.ocr.state === 'progress'
          ? Math.floor((item.ocr.pages * 100) / item.ocr.total)
          : undefined,
    };
  }
  if (item.job) {
    if (item.job.stage === 'done') return { state: 'transcribed' as const };
    if (item.job.stage === 'error') return { state: 'audioError' as const, text: item.job.reason };
    if (item.job.stage === 'waiting') return { state: 'waiting' as const };
    return { state: 'transcribing' as const, progress: item.job.progress };
  }
  return { state: 'none' as const };
};
const accessLabel = (access: Access) => (access === 'private' ? 'Только вы' : 'Все участники');
const rowSelector = '.kms-files__name';

export function FileLibrary({ workspace, folderId }: { workspace: Workspace; folderId: string }) {
  const query = useQueryClient();
  const result = useLibrary(workspace.id, true);
  const { uploads, retry } = useUploads(workspace.id);
  const [kind, setKind] = useState<FileKind>();
  const [selected, setSelected] = useState(new URLSearchParams(location.search).get('file') ?? '');
  const [queueOpen, setQueueOpen] = useState(true);
  const [recordings, setRecordings] = useState<File[]>([]);
  const [drop, setDrop] = useState(false);
  const [panel, setPanel] = useState<'link' | 'access' | 'new-folder' | 'folder-access'>();
  const [name, setName] = useState('');
  const [pageQuery, setPageQuery] = useState('');
  const [option, setOption] = useState(0);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [uploadErrors, setUploadErrors] = useState<{ name: string; error: string }[]>([]);
  const table = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const linkTrigger = useRef<HTMLElement>(null);
  const replaceInput = useRef<HTMLInputElement>(null);
  const files = result.data?.files;
  const folder = result.data?.folders.find((item) => item.id === folderId);
  const item = files?.find((file) => file.id === selected);
  const title = folder?.name ?? 'Все файлы';
  const canUpload = folder ? !!result.data?.manage : !!result.data;

  useEffect(() => {
    if (item?.id) heading.current?.focus();
  }, [item?.id]);
  useEffect(() => {
    if (panel === 'link') picker.current?.focus();
  }, [panel]);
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
  const inFolder = result.data.files.filter((file) => !folder || file.folder === folder.id);
  const rows = inFolder.filter((file) => !kind || file.kind === kind);
  const pages = result.data.pages.filter((page) =>
    page.title.toLocaleLowerCase().includes(pageQuery.toLocaleLowerCase()),
  );
  const currentFolder = folder?.id ?? '';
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
    if (fileId === selected) heading.current?.focus();
    else setSelected(fileId);
  }
  async function add(inputs: File[]) {
    setQueueOpen(true);
    setError('');
    const invalid: typeof uploadErrors = [];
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
      setUploadErrors((previous) => [...previous, ...invalid]);
      setError(invalid.map((entry) => entry.name + '. ' + entry.error).join(' '));
    }
  }
  async function update(change: unknown, message: string) {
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
      setPanel(undefined);
      if (change && typeof change === 'object' && 'action' in change && change.action === 'link')
        linkTrigger.current?.focus();
    } catch {
      setError('Не удалось сохранить изменения. Повторите.');
    } finally {
      setBusy(false);
    }
  }
  async function updateFolder(access: Access) {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      await request(libraryPath(workspace.id) + '/folders', z.undefined(), {
        method: 'PUT',
        body: {
          id: panel === 'new-folder' ? crypto.randomUUID() : folder?.id,
          name: panel === 'new-folder' ? name : undefined,
          access,
        },
      });
      await query.invalidateQueries({ queryKey: libraryKey(workspace.id) });
      void query.invalidateQueries({ queryKey: ['workspace', getAccount(), workspace.id] });
      setStatus(panel === 'new-folder' ? 'Папка создана' : 'Доступ изменён');
      setPanel(undefined);
    } catch {
      setError('Не удалось сохранить папку. Проверьте название и повторите.');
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
      setStatus('Файл заменён. Распознаём текст.');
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
  const state = item && fileState(item);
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
          <div>
            {folder && (
              <Breadcrumbs
                items={[
                  { text: 'Все файлы', href: address(materialPath(workspace.id, 'files')) },
                  { text: title },
                ]}
              />
            )}
            <h1 className="kms-pagetitle">{title}</h1>
            <p className="kms-note">
              Файлов {inFolder.length} ·{' '}
              {fileSize(inFolder.reduce((total, file) => total + file.size, 0))}. Текст сканов
              распознаётся для поиска.
            </p>
          </div>
          <div className="kms-actions">
            {result.data.manage && (
              <Button
                variant="secondary"
                icon={folder ? 'users' : 'folder'}
                onClick={() => {
                  setName('');
                  setError('');
                  setPanel(folder ? 'folder-access' : 'new-folder');
                }}
              >
                {folder ? 'Доступ к папке' : 'Новая папка'}
              </Button>
            )}
            {canUpload && (
              <Button icon="upload" onClick={() => input.current?.click()}>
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
              onChange={(event) => {
                void add([...(event.currentTarget.files ?? [])]);
                event.currentTarget.value = '';
              }}
            />
          </div>
        </header>
        <SearchFilters
          tags={false}
          label="Фильтр по типу файла"
          items={types.map((type) => ({
            ...type,
            active: type.kind === kind,
            all: !type.kind,
            count: inFolder.filter((file) => !type.kind || file.kind === type.kind).length,
          }))}
          onSelect={(index) => {
            setKind(types[index].kind);
            setSelected('');
          }}
          onClear={() => setKind(undefined)}
        />
        <div
          ref={table}
          role="group"
          aria-label="Список файлов"
          onClick={openRow}
          onKeyDown={(event) => {
            const direction = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
            const links = [...event.currentTarget.querySelectorAll<HTMLAnchorElement>(rowSelector)];
            const index = links.indexOf(event.target as HTMLAnchorElement);
            if (direction && index >= 0) {
              event.preventDefault();
              links[Math.min(links.length - 1, Math.max(0, index + direction))]?.focus();
            }
          }}
        >
          {!rows.length && (
            <EmptyState
              title={
                kind
                  ? 'Нет файлов этого типа'
                  : folder
                    ? 'В папке пока нет файлов'
                    : 'В пространстве пока нет файлов'
              }
            />
          )}
          {!!rows.length && (
            <FileTable
              caption={'Файлы · ' + title}
              compact={!!item}
              rows={rows.map((file) => ({
                name: file.name,
                icon: fileIcon(file),
                href: address(materialPath(workspace.id, folderId), { file: file.id }),
                kind: result.data.folders.find((entry) => entry.id === file.folder)?.name,
                state: fileState(file),
                selected: selected === file.id,
                size: fileSize(file.size),
                updated: file.updated
                  ? new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'short' }).format(
                      file.updated,
                    )
                  : undefined,
                access: {
                  label: file.explicit ? accessLabel(file.access) : 'Как у папки',
                  restricted: file.access === 'private',
                },
                links: file.pages.map((page) => ({
                  text: page.title,
                  href: address(materialPath(workspace.id, page.id)),
                })),
              }))}
            />
          )}
        </div>
        {drop && (
          <Dropzone
            active
            title={'Отпустите, чтобы загрузить в «' + title + '»'}
            hint={
              'Файлы до 50 МБ получат доступ папки: ' +
              accessLabel(folder?.access ?? 'read').toLowerCase() +
              '. Для аудио до 2 ГБ откроется выбор распознавания.'
            }
          />
        )}
        {(!panel || panel === 'link' || panel === 'access') && error && <p role="alert">{error}</p>}
        <p role="status" className={status ? 'kms-note' : 'kms-vh'}>
          {status}
        </p>
      </div>
      {item && (
        <div
          className="file-peek"
          role="group"
          aria-label="Панель файла"
          onKeyDown={(event) => {
            if (event.key !== 'Escape') return;
            if (panel === 'link') {
              event.stopPropagation();
              setPanel(undefined);
              linkTrigger.current?.focus();
            } else if (panel === 'access') {
              event.stopPropagation();
              setPanel(undefined);
            } else if (!panel) {
              event.stopPropagation();
              closePeek();
            }
          }}
        >
          <FilePeek
            name={item.name}
            icon={fileIcon(item)}
            headingRef={heading}
            meta={[folder?.name ?? title, fileSize(item.size)]}
            canOpen={!!item.pdf || item.kind === 'audio'}
            href={libraryFileHref(workspace.id, item)}
            onClose={closePeek}
            onDownload={
              item.pdf || item.job?.route === 'local' ? undefined : () => void download(item)
            }
            canEdit={!item.pdf}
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
                  note="Участникам нужен доступ и к странице, и к файлу."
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
                    disabled: !page.editable,
                    note: page.editable ? undefined : 'У вас нет права редактировать эту страницу',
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
              panel === 'access' && item.manage ? (
                <div className="file-form">
                  <Field
                    kind="select"
                    label="Кто может открыть файл"
                    options={accessOptions}
                    value={item.access}
                    onChange={(event) =>
                      void update(
                        { action: 'access', access: event.target.value },
                        'Доступ изменён',
                      )
                    }
                  />
                  {item.members?.map((member) => (
                    <Field
                      key={member.id}
                      kind="select"
                      label={'Доступ для ' + member.name}
                      options={[
                        { value: '', label: 'Как у файла' },
                        { value: 'read', label: 'Может читать' },
                        { value: 'private', label: 'Нет доступа' },
                      ]}
                      value={member.grant ?? ''}
                      onChange={(event) =>
                        void update(
                          {
                            action: 'member-access',
                            member: member.id,
                            access: event.target.value || null,
                          },
                          'Доступ изменён',
                        )
                      }
                    />
                  ))}
                  {item.hasOverride && (
                    <Button
                      variant="secondary"
                      disabled={busy}
                      onClick={() =>
                        void update({ action: 'access', access: null }, 'Доступ изменён')
                      }
                    >
                      Вернуть доступ папки
                    </Button>
                  )}
                </div>
              ) : undefined
            }
            text={
              state
                ? {
                    ...state,
                    label: state.text,
                    description: item.ocr
                      ? item.ocr.state === 'error'
                        ? 'Следующая страница защищена паролем.'
                        : 'Распознано страниц: ' + item.ocr.pages + ' из ' + item.ocr.total
                      : undefined,
                    actions:
                      item.ocr?.state === 'error' && item.manage ? (
                        <>
                          <Button
                            variant="secondary"
                            size="sm"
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
            access={
              item.manage || item.pdf
                ? {
                    label: accessLabel(item.access),
                    restricted: item.access === 'private',
                    description:
                      item.explicit || item.hasOverride ? 'У файла свой доступ.' : 'Как у папки.',
                  }
                : undefined
            }
            links={item.pages.map((page) => ({
              text: page.title,
              href: address(materialPath(workspace.id, page.id)),
            }))}
          />
        </div>
      )}
      {queueOpen && (uploads.length > 0 || uploadErrors.length > 0) && (
        <div className="file-uploads">
          <UploadQueue
            onClose={() => setQueueOpen(false)}
            items={[
              ...uploads.map((entry) => ({
                name: entry.file.name,
                state: entry.state,
                progress: 20,
                actionLabel: 'Повторить',
                error: 'Не удалось загрузить файл',
              })),
              ...uploadErrors.map((entry) => ({ ...entry, state: 'error' as const })),
            ]}
            onItemAction={(index) => {
              if (index < uploads.length) void retry(uploads[index]);
              else setUploadErrors(uploadErrors.filter((_, i) => i !== index - uploads.length));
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
      {(panel === 'folder-access' || panel === 'new-folder') && (
        <FileDialog
          onClose={() => {
            setError('');
            setPanel(undefined);
          }}
          width={470}
          focus={panel === 'new-folder' ? 'input' : undefined}
          title={panel === 'new-folder' ? 'Новая папка' : 'Доступ к папке'}
        >
          {panel === 'folder-access' && folder && (
            <div className="file-form">
              <p className="kms-note">Свой доступ сохранят {folder.overrides} файлов.</p>
              <Field
                label="Кто может открыть файлы в папке"
                kind="select"
                value={folder.access}
                options={accessOptions}
                onChange={(event) =>
                  void updateFolder(event.target.value === 'private' ? 'private' : 'read')
                }
              />
            </div>
          )}
          {panel === 'new-folder' && (
            <form
              className="file-form"
              onSubmit={(event) => {
                event.preventDefault();
                if (name.trim()) void updateFolder('read');
              }}
            >
              <Field
                label="Название папки"
                value={name}
                controlled
                onChange={(event) => setName(event.target.value)}
              />
              <Button type="submit" disabled={busy || !name.trim()}>
                Создать папку
              </Button>
            </form>
          )}
          {error && <p role="alert">{error}</p>}
        </FileDialog>
      )}
    </section>
  );
}
