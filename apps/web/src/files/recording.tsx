import { useEffect, useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  libraryItem,
  validateLibraryUpload,
  type LibraryItem,
  type Workspace,
} from '@kms/contracts';
import {
  AudioPlayer,
  Backlinks,
  Button,
  EmptyState,
  Field,
  FileAccess,
  JobProgress,
  Notice,
  PageHeader,
  RecapDraft,
  TaskProgress,
  TranscriptTable,
} from '@kms/ui';
import { getAccount, request, requestAttachment } from '../api';
import { address } from '../scenarios';
import { materialPath } from '../workspace/home';
import { fileSize, libraryPath } from './api';
import { AiConnection, changeHelper, useHelper, useLibrary } from './create-recording';
import { FileDialog } from './dialog';
import './styles.css';

function timecode(seconds: number) {
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, Math.floor(seconds) % 60]
    .map((part) => String(part).padStart(2, '0'))
    .join(':');
}

const titles = {
  uploading: 'Передаём аудиозапись',
  recognizing: 'Распознаём речь',
  transferring: 'Сохраняем транскрипт в KMS',
  waiting: 'Помощник не запущен',
  done: 'Транскрипт готов',
  error: 'Распознавание остановлено',
};

export function RecordingScreen({ workspace, id }: { workspace: Workspace; id: string }) {
  const endpoint = libraryPath(workspace.id) + '/' + encodeURIComponent(id);
  const key = ['recording', getAccount(), workspace.id, id];
  const query = useQueryClient();
  const result = useQuery({
    queryKey: key,
    queryFn: ({ signal }) => request(endpoint, libraryItem, { signal }),
    refetchInterval: (entry) => {
      const file = entry.state.data;
      return file &&
        ((file.job && file.job.stage !== 'done' && file.job.stage !== 'error') ||
          file.recap?.state === 'running')
        ? 500
        : false;
    },
    retry: false,
  });
  const file = result.data;
  const library = useLibrary(workspace.id);
  const helper = useHelper(file?.job?.route === 'local');
  const audio = useRef<HTMLAudioElement>(null);
  const transcript = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState('');
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [found, setFound] = useState(-1);
  const [editing, setEditing] = useState<{ index: number; value: string; error?: string }>();
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState<{
    text?: string;
    parent?: string;
    access?: 'read' | 'private';
  }>({});
  const [draftHidden, setDraftHidden] = useState(false);
  const [confirm, setConfirm] = useState<'cancel-job' | 'disconnect' | 'save' | 'switch'>();
  const [source, setSource] = useState<File>();
  const [settings, setSettings] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [clock, setClock] = useState(Date.now);
  const storedRoute = file?.job?.route;

  useEffect(() => {
    if (storedRoute !== 'server') return;
    let active = true;
    let url: string | undefined;
    void requestAttachment(
      '/workspaces/' + encodeURIComponent(workspace.id) + '/attachments/' + encodeURIComponent(id),
    )
      .then((blob) => {
        if (active) {
          url = URL.createObjectURL(blob);
          setSrc(url);
        }
      })
      .catch(() => {
        if (active) setSrc('');
      });
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [id, storedRoute, workspace.id]);

  const undoUntil = file?.recap?.undoUntil;
  useEffect(() => {
    if (!undoUntil) return;
    const timeout = setTimeout(
      () => setClock(Date.now()),
      Math.max(0, undoUntil - Date.now() + 30),
    );
    return () => clearTimeout(timeout);
  }, [undoUntil]);

  if (result.isError && !file) return <EmptyState title="Файл недоступен" />;
  if (!file) return <p role="status">Открываем файл…</p>;
  if (file.kind !== 'audio') return <EmptyState title={file.name} />;
  const items = file.transcript ?? [];
  const job = file.job;
  const recap = file.recap;
  const server = storedRoute === 'server';
  const duration = file.duration ?? 1;
  const writable = library.data?.pages.filter((page) => page.editable) ?? [];
  const defaultParent = file.pages.length === 1 && file.pages[0].editable ? file.pages[0].id : '';
  const parent = draft.parent ?? recap?.parent ?? defaultParent;
  const canSummarize = !!library.data?.ai && !!items.length;
  const draftText = draft.text ?? recap?.text ?? '';
  const draftAccess = draft.access ?? recap?.access ?? 'read';
  const showingDraft = recap?.state === 'draft' && !draftHidden;
  const findRow = (index: number) =>
    transcript.current?.querySelectorAll<HTMLTableRowElement>('tbody tr')[index];
  const focusSummary = () =>
    requestAnimationFrame(() =>
      header.current
        ?.querySelector<HTMLButtonElement>('button[data-summary], .file-summary-trigger')
        ?.focus(),
    );

  async function change(body: unknown) {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const next = await request(endpoint, libraryItem, { method: 'PUT', body });
      query.setQueryData(key, next);
      return next;
    } catch {
      setError('Не удалось применить изменения. Повторите.');
    } finally {
      setBusy(false);
    }
  }

  function seek(seconds: number) {
    setPosition(seconds);
    const player = audio.current;
    if (!player || !Number.isFinite(player.duration)) return;
    player.currentTime = Math.max(
      0,
      Math.min(player.duration, (seconds / duration) * player.duration),
    );
  }
  function endEdit(index: number) {
    setEditing(undefined);
    requestAnimationFrame(() =>
      findRow(index)?.querySelector<HTMLButtonElement>('.kms-transcript__act button')?.focus(),
    );
  }
  function edit(index: number) {
    setEditing({ index, value: items[index].text });
    requestAnimationFrame(() =>
      findRow(index)?.querySelector('textarea')?.focus({ preventScroll: true }),
    );
  }
  async function saveCorrection() {
    if (!editing?.value.trim()) return;
    const next = await change({
      action: 'correct',
      seconds: items[editing.index].seconds,
      text: editing.value,
    });
    if (next) {
      setStatus('Исправление сохранено');
      endEdit(editing.index);
    } else {
      setError('');
      setEditing({
        ...editing,
        error: 'Не удалось сохранить исправление. Повторите или отмените.',
      });
    }
  }
  async function summarize() {
    setDraft({});
    setDraftHidden(false);
    await change({ action: 'summarize' });
  }
  const related = file.pages.map((page) => ({
    title: page.title,
    href: address(materialPath(workspace.id, page.id)),
  }));

  return (
    <section className="file-recording">
      <div className="file-recording-header" ref={header}>
        <PageHeader
          title={showingDraft ? 'Черновик рекапа' : file.name}
          menu={false}
          access={false}
          breadcrumbs={[
            { text: 'Все файлы', href: address(materialPath(workspace.id, 'files')) },
            ...(file.folder
              ? [{ text: 'Аудиозаписи', href: address(materialPath(workspace.id, file.folder)) }]
              : []),
            { text: file.name },
          ]}
          meta={[
            timecode(duration),
            fileSize(file.size),
            'Транскрипт видят ' +
              (file.processor || 'автор распознавания') +
              ' и владелец пространства.',
          ]}
        >
          {items.length > 0 && !showingDraft && (
            <Button
              className="file-summary-trigger"
              size="sm"
              icon="list"
              unavailable={
                !canSummarize || busy || (!!recap && ['running', 'saved'].includes(recap.state))
              }
              hint={
                !canSummarize
                  ? 'Подключите доступ к AI, чтобы подготовить краткое содержание.'
                  : 'Подготовить черновик по сохранённому транскрипту.'
              }
              onClick={() => {
                if (!canSummarize || busy || recap?.state === 'running' || recap?.state === 'saved')
                  return;
                if (recap?.state === 'draft') setDraftHidden(false);
                else void summarize();
              }}
            >
              Краткое содержание
            </Button>
          )}
          {!showingDraft && (
            <FileAccess
              label={file.access === 'private' ? 'Ограниченный доступ' : 'Все участники'}
              restricted={file.access === 'private'}
            />
          )}
        </PageHeader>
      </div>

      {job && job.stage !== 'done' && (
        <JobProgress
          {...job}
          device="Этот компьютер"
          title={
            titles[job.stage] +
            (job.stage === 'recognizing' ? ' · ' + Math.floor(job.progress / 25) * 25 + '%' : '')
          }
          description={
            job.reason ??
            (job.stage === 'waiting'
              ? 'Распознавание продолжится с того же места после запуска помощника.'
              : undefined)
          }
        >
          {job.stage === 'error' ? (
            <>
              <Button onClick={() => void change({ action: 'retry' })}>Повторить</Button>
              {job.route === 'local' && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSource(undefined);
                    setConfirm('switch');
                  }}
                >
                  Распознать на сервере
                </Button>
              )}
            </>
          ) : (
            <Button variant="secondary" onClick={() => setConfirm('cancel-job')}>
              Отменить распознавание
            </Button>
          )}
          {job.route === 'local' && helper.data?.paired && import.meta.env.DEV && (
            <>
              <Button
                variant="text"
                onClick={async () => {
                  try {
                    await changeHelper({ action: 'online', online: !helper.data?.online });
                    await helper.refetch();
                    await result.refetch();
                  } catch {
                    setError('Не удалось изменить состояние помощника.');
                  }
                }}
              >
                {helper.data.online ? 'Остановить помощник' : 'Запустить помощник'}
              </Button>
              <Button variant="text" onClick={() => setConfirm('disconnect')}>
                Отключить помощник
              </Button>
            </>
          )}
        </JobProgress>
      )}

      {items.length > 0 && !showingDraft && (
        <>
          <p className="kms-vh" role="status">
            Транскрипт готов
          </p>
          {server ? (
            <>
              <audio
                className="file-recording-audio"
                ref={audio}
                src={src || undefined}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onTimeUpdate={(event) => {
                  const player = event.currentTarget;
                  if (Number.isFinite(player.duration) && player.duration > 0)
                    setPosition(Math.round((player.currentTime / player.duration) * duration));
                }}
              />
              <AudioPlayer
                title={file.name}
                position={timecode(position)}
                duration={timecode(duration)}
                value={(position * 100) / duration}
                playing={playing}
                onToggle={() => {
                  if (audio.current?.paused)
                    void audio.current
                      .play()
                      .catch(() => setError('Не удалось воспроизвести аудиофайл.'));
                  else audio.current?.pause();
                }}
                onSeek={(percent) => seek((duration * percent) / 100)}
              />
            </>
          ) : (
            <AudioPlayer local device="этом компьютере" />
          )}
          {!library.data?.ai && (
            <Notice icon="key" title="Краткое содержание недоступно: нет доступа к AI">
              <Button variant="secondary" onClick={() => setSettings(true)}>
                Настроить доступ к AI
              </Button>
            </Notice>
          )}
          {recap?.state === 'running' && (
            <TaskProgress
              title="Готовим черновик по транскрипту…"
              description="Используем исправленный транскрипт. Запись и сохранённые исправления останутся на месте."
            >
              <Button
                variant="secondary"
                onClick={async () => {
                  if (await change({ action: 'cancel-summary' })) focusSummary();
                }}
              >
                Отменить
              </Button>
            </TaskProgress>
          )}
          {recap?.state === 'error' && (
            <Notice tone="warning" title="Не удалось подготовить черновик: сервис AI не ответил">
              <Button onClick={() => void summarize()}>Повторить</Button>
            </Notice>
          )}
        </>
      )}
      {showingDraft && (
        <RecapDraft
          title="Черновик краткого содержания"
          source={file.name}
          text={draftText}
          parent={parent}
          parents={[
            { value: '', label: 'Выберите страницу' },
            ...writable.map((page) => ({ value: page.id, label: page.title })),
          ]}
          access={draftAccess}
          accessOptions={[
            { value: 'private', label: 'Только вы' },
            { value: 'read', label: 'Игроки · могут читать' },
          ]}
          saving={busy}
          onText={(text) => setDraft({ ...draft, text })}
          onParent={(value) => setDraft({ ...draft, parent: value })}
          onAccess={(value) =>
            setDraft({ ...draft, access: value === 'read' ? 'read' : 'private' })
          }
          onSave={() => {
            if (draftText.trim() && parent) setConfirm('save');
          }}
          onDelete={() => {
            setClock(Date.now());
            void change({ action: 'delete-draft', text: draftText, parent, access: draftAccess });
          }}
          onBack={() => {
            setDraftHidden(true);
            requestAnimationFrame(() => transcript.current?.focus());
          }}
        />
      )}
      {items.length > 0 && !showingDraft && (
        <>
          {recap?.state === 'deleted' && (recap.undoUntil ?? 0) > clock && (
            <Notice title="Черновик удалён">
              <Button
                variant="secondary"
                onClick={async () => {
                  if (await change({ action: 'undo-draft' })) setDraftHidden(false);
                }}
              >
                Вернуть
              </Button>
            </Notice>
          )}
          {recap?.state === 'saved' && recap.page && (
            <Notice
              icon="check"
              title="Рекап сохранён"
              description={
                (recap.parent
                  ? 'Под страницей «' +
                    (related.find((page) => page.href.includes('/' + recap.parent))?.title ??
                      writable.find((page) => page.id === recap.parent)?.title ??
                      '') +
                    '». '
                  : '') +
                (recap.access === 'read'
                  ? 'Участники с доступом к странице могут читать рекап.'
                  : 'Рекап доступен только вам.')
              }
            >
              <Button href={address(materialPath(workspace.id, recap.page))}>Открыть рекап</Button>
            </Notice>
          )}
          {recap?.state === 'saved' && (
            <Backlinks
              title="Обновите вручную"
              items={workspace.materials
                .filter((entry) => ['npc', 'locations', 'factions'].includes(entry.id))
                .map((entry) => ({
                  title: entry.title,
                  icon: 'database',
                  href: address(materialPath(workspace.id, entry.id)),
                }))}
            />
          )}

          <div className="file-form" ref={transcript} tabIndex={-1}>
            <div className="kms-actions file-transcript-toolbar">
              <h2>Транскрипт</h2>
              <form
                className="kms-actions file-transcript-toolbar"
                onSubmit={(event) => {
                  event.preventDefault();
                  const value = search.trim().toLocaleLowerCase();
                  if (!value) return;
                  const index = items.findIndex(
                    (line) =>
                      timecode(line.seconds).endsWith(value) ||
                      line.text.toLocaleLowerCase().includes(value) ||
                      line.speaker.toLocaleLowerCase().includes(value),
                  );
                  setFound(index);
                  setStatus(
                    index < 0
                      ? 'Совпадений нет'
                      : 'Найдена реплика ' + timecode(items[index].seconds),
                  );
                  if (index >= 0) {
                    const row = findRow(index);
                    if (row) {
                      row.tabIndex = -1;
                      row.focus();
                      row.scrollIntoView({ block: 'nearest' });
                    }
                  }
                }}
              >
                <Field
                  kind="search"
                  label="Поиск в транскрипте"
                  value={search}
                  controlled
                  onChange={(event) => setSearch(event.target.value)}
                />
                <Button type="submit" variant="secondary">
                  Найти
                </Button>
              </form>
            </div>
            <TranscriptTable
              seek={server}
              rows={items.map((line, index) => ({
                time: timecode(line.seconds),
                speaker: line.speaker,
                text: line.text,
                found: index === found,
                current:
                  position >= line.seconds &&
                  (index === items.length - 1 || position < items[index + 1].seconds),
              }))}
              editing={editing && { ...editing, saving: busy }}
              onSeek={(index) => seek(items[index].seconds)}
              onEdit={edit}
              onChange={(value) => {
                if (editing) setEditing({ ...editing, value });
              }}
              onSave={() => void saveCorrection()}
              onCancel={() => {
                if (editing) endEdit(editing.index);
              }}
            />
          </div>
        </>
      )}

      {!showingDraft && (
        <Backlinks
          title="Связанные страницы"
          items={related}
          emptyText="Файл пока не привязан ни к одной странице."
        />
      )}
      {!confirm && error && <p role="alert">{error}</p>}
      <p className="kms-vh" role="status">
        {status}
      </p>
      {settings && (
        <AiConnection close={() => setSettings(false)} connected={() => void library.refetch()} />
      )}
      {confirm && (
        <FileDialog
          width={480}
          onClose={() => {
            if (!busy) setConfirm(undefined);
          }}
          title={
            confirm === 'cancel-job'
              ? 'Отменить распознавание?'
              : confirm === 'disconnect'
                ? 'Отключить помощник?'
                : confirm === 'save'
                  ? 'Сохранить краткое содержание?'
                  : 'Распознать на сервере'
          }
          description={
            confirm === 'cancel-job'
              ? 'Частичный транскрипт будет удалён.'
              : confirm === 'disconnect'
                ? 'Текущая задача распознавания остановится.'
                : confirm === 'save'
                  ? 'Где сохранить: «' +
                    writable.find((page) => page.id === parent)?.title +
                    '». Доступ: ' +
                    (draftAccess === 'read'
                      ? 'участники с доступом к странице могут читать.'
                      : 'только вы.')
                  : 'Выберите исходный аудиофайл для загрузки на сервер.'
          }
          actions={
            <>
              <Button
                variant="secondary"
                disabled={busy}
                onClick={() => {
                  setError('');
                  setConfirm(undefined);
                }}
              >
                Назад
              </Button>
              <Button
                disabled={busy || (confirm === 'switch' && !source)}
                onClick={async () => {
                  if (confirm === 'disconnect') {
                    try {
                      await changeHelper({ action: 'disconnect' });
                      await result.refetch();
                      setConfirm(undefined);
                    } catch {
                      setError('Не удалось отключить помощник.');
                    }
                  } else if (confirm === 'switch' && source) {
                    setBusy(true);
                    try {
                      const body = new FormData();
                      body.set('file', source);
                      const next = await request(endpoint + '/switch-route', libraryItem, {
                        method: 'PUT',
                        body,
                      });
                      query.setQueryData(key, next);
                      setConfirm(undefined);
                    } catch {
                      setError('Не удалось загрузить аудио. Проверьте доступ к AI.');
                    } finally {
                      setBusy(false);
                    }
                  } else if (confirm === 'save') {
                    if (
                      await change({
                        action: 'save-recap',
                        text: draftText,
                        parent,
                        access: draftAccess,
                      })
                    )
                      setConfirm(undefined);
                  } else if (await change({ action: 'cancel-job' })) setConfirm(undefined);
                }}
              >
                {confirm === 'save'
                  ? 'Сохранить'
                  : confirm === 'switch'
                    ? 'Загрузить и распознать'
                    : 'Подтвердить'}
              </Button>
            </>
          }
        >
          {confirm === 'switch' && (
            <Field
              kind="file"
              label="Аудиофайл"
              accept="audio/*,.m4a"
              onChange={(event) => {
                if (!(event.currentTarget instanceof HTMLInputElement)) return;
                const input = event.currentTarget.files?.[0];
                if (!input) return;
                const validation = validateLibraryUpload(input, true);
                setError(validation.error ?? '');
                setSource(validation.kind ? input : undefined);
              }}
            />
          )}
          {error && <p role="alert">{error}</p>}
        </FileDialog>
      )}
    </section>
  );
}
