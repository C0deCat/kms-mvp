// Screen 2, the Notion import wizard (DS-Import-* boards, S02-B1 to S02-B10, ADR 0070).
import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { z } from 'zod';
import {
  importJob,
  importPreview,
  type ImportJob,
  type ImportPreview,
  type Workspace,
} from '@kms/contracts';
import {
  Button,
  EmptyState,
  Field,
  FieldMapping,
  ImportReport,
  Notice,
  PageHeader,
  Stepper,
  TaskProgress,
} from '@kms/ui';
import { ApiError, request } from '../api';
import { address } from '../scenarios';
import { homePath } from '../workspace/switcher';
import { plural } from './notion';
import './styles.css';

const steps = ['Архив', 'Сопоставление', 'Отчёт'];
const meta = ['Один раз переносит страницы, базы и файлы из экспорта Notion'];
const destinations = z.array(z.object({ id: z.string(), name: z.string() }));
export const importPath = (workspaceId: string) => '/w/' + encodeURIComponent(workspaceId) + '/import';

const pages = (count: number) => plural(count, ['страница', 'страницы', 'страниц']);
const bases = (count: number) => plural(count, ['база', 'базы', 'баз']);
const files = (count: number) => plural(count, ['файл', 'файла', 'файлов']);
const objects = (count: number) => plural(count, ['объект', 'объекта', 'объектов']);
const records = (count: number) => plural(count, ['запись', 'записи', 'записей']);
const contents = (counts: ImportPreview['counts']) =>
  [pages(counts.pages), bases(counts.databases), files(counts.files)].join(', ');

type Stage =
  | { kind: 'archive' }
  | { kind: 'reading' }
  | { kind: 'error' }
  | { kind: 'mapping'; preview: ImportPreview };

export function ImportWizard({ workspace, job }: { workspace: Workspace; job?: string }) {
  const router = useRouter();
  if (workspace.role !== 'owner')
    return (
      <EmptyState
        title="Импорт доступен владельцу пространства"
        description="Попросите владельца перенести материалы из Notion."
      />
    );
  return (
    <div className="import-wizard">
      {job ? (
        <ImportRun workspace={workspace} id={job} />
      ) : (
        <ImportSetup
          workspace={workspace}
          onStarted={(started) =>
            router.history.push(address(importPath(started.destination.id), { job: started.id }))
          }
        />
      )}
    </div>
  );
}

function Header({ workspace, step }: { workspace: Workspace; step: number }) {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { text: workspace.name, href: address(homePath(workspace.id)) },
          { text: 'Импорт из Notion' },
        ]}
        title="Импорт из Notion"
        access={false}
        menu={false}
        meta={meta}
      />
      <Stepper label="Шаги импорта" steps={steps} current={step} />
    </>
  );
}

function ImportSetup({
  workspace,
  onStarted,
}: {
  workspace: Workspace;
  onStarted: (job: ImportJob) => void;
}) {
  const places = useQuery({
    queryKey: ['import-destinations', workspace.id],
    queryFn: ({ signal }) => request('/imports/destinations', destinations, { signal }),
  });
  const [destination, setDestination] = useState(workspace.id);
  const [archive, setArchive] = useState<File>();
  const [stage, setStage] = useState<Stage>({ kind: 'archive' });
  const [held, setHeld] = useState<{ preview: ImportPreview; archive: File; destination: string }>();
  const [mappings, setMappings] = useState<Record<string, string>>({});
  const reading = useRef<AbortController>(undefined);
  const fileInput = useRef<HTMLInputElement>(null);
  const check = useRef<HTMLDivElement>(null);
  const mappingStart = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const start = useMutation({
    mutationFn: (preview: ImportPreview) =>
      request('/workspaces/' + encodeURIComponent(preview.destination.id) + '/imports', importJob, {
        method: 'POST',
        body: { preview: preview.id, mappings },
      }),
    onSuccess: onStarted,
  });

  // Replacing the archive or the destination invalidates the preview (S02-B2).
  function choose(next: { archive?: File; destination?: string }) {
    if (next.archive !== undefined) setArchive(next.archive);
    if (next.destination !== undefined) setDestination(next.destination);
    setHeld(undefined);
    setMappings({});
    if (stage.kind === 'error') setStage({ kind: 'archive' });
  }

  async function read() {
    if (!archive) return;
    if (held && held.archive === archive && held.destination === destination) {
      setStage({ kind: 'mapping', preview: held.preview });
      return;
    }
    const controller = new AbortController();
    reading.current = controller;
    setStage({ kind: 'reading' });
    const form = new FormData();
    form.set('archive', archive);
    try {
      const preview = await request(
        '/workspaces/' + encodeURIComponent(destination) + '/imports/preview',
        importPreview,
        { method: 'POST', body: form, signal: controller.signal },
      );
      if (controller.signal.aborted) return;
      setHeld({ preview, archive, destination });
      setMappings(
        Object.fromEntries(
          preview.databases.flatMap((database) =>
            database.fields.filter((field) => field.options).map((field) => [field.key, field.value]),
          ),
        ),
      );
      setStage({ kind: 'mapping', preview });
    } catch (error) {
      if (controller.signal.aborted) return;
      // A damaged archive and one that is not a Notion export read the same (S02-B3).
      if (error instanceof ApiError || error instanceof Error) setStage({ kind: 'error' });
    }
  }

  function cancelReading() {
    reading.current?.abort();
    setStage({ kind: 'archive' });
  }

  useEffect(() => {
    if (stage.kind === 'error') fileInput.current?.focus();
    if (stage.kind === 'archive' && reading.current?.signal.aborted) {
      reading.current = undefined;
      check.current?.querySelector('button')?.focus();
    }
    if (stage.kind === 'mapping') mappingStart.current?.querySelector('select')?.focus();
  }, [stage]);

  const step = stage.kind === 'mapping' ? 1 : 0;
  // The current workspace comes first, as on the boards.
  const options = (places.data ?? [{ id: workspace.id, name: workspace.name }])
    .slice()
    .sort((a, b) => Number(b.id === workspace.id) - Number(a.id === workspace.id))
    .map((place) => ({
    value: place.id,
    label: place.name,
  }));
  const destinationName = options.find((option) => option.value === destination)?.label ?? workspace.name;

  if (stage.kind === 'reading')
    return (
      <>
        <Header workspace={workspace} step={step} />
        <TaskProgress
          title={'Читаем ' + (archive?.name ?? 'архив')}
          description="Ищем страницы, базы, файлы и связи между ними. В пространство пока ничего не записано: отмена ничего не изменит."
        >
          <Button variant="secondary" size="sm" onClick={cancelReading}>
            Отменить
          </Button>
        </TaskProgress>
      </>
    );

  if (stage.kind === 'mapping') {
    const { preview } = stage;
    return (
      <>
        <Header workspace={workspace} step={step} />
        <p className="import-summary">
          {preview.archive} → «{preview.destination.name}»: {contents(preview.counts)}.
        </p>
        <section aria-label="Сопоставление полей" className="import-card" ref={mappingStart}>
          <FieldMapping
            databases={preview.databases.map((database) => ({
              name: database.name,
              meta: records(database.records),
              rows: database.fields.map((field) => ({
                field: field.field,
                type: field.type,
                value: field.options ? (mappings[field.key] ?? field.value) : field.value,
                options: field.options,
                hint: field.hint,
              })),
            }))}
            skipped={preview.skipped}
            skippedDescription="Эти объекты будут пропущены. Остальное содержимое страниц и баз перенесётся."
            onChange={(databaseIndex, rowIndex, value) => {
              const field = preview.databases[databaseIndex]?.fields[rowIndex];
              if (field) setMappings((current) => ({ ...current, [field.key]: value }));
            }}
          />
        </section>
        <div className="kms-actions import-actions">
          <Button variant="secondary" onClick={() => setStage({ kind: 'archive' })}>
            Назад
          </Button>
          <Button
            icon="download"
            disabled={start.isPending || start.isSuccess}
            onClick={() => {
              // A double click must not send a second start before the button disables (S02-B4).
              if (started.current) return;
              started.current = true;
              start.mutate(preview, { onError: () => (started.current = false) });
            }}
          >
            Импортировать
          </Button>
        </div>
        {start.isError && (
          <p role="alert" className="kms-field__msg kms-field__msg--error">
            Не удалось начать импорт. Попробуйте ещё раз.
          </p>
        )}
      </>
    );
  }

  const failed = stage.kind === 'error';
  const ready = !failed && !!archive && archive.name.toLowerCase().endsWith('.zip');
  return (
    <>
      <Header workspace={workspace} step={step} />
      {failed && archive && (
        <Notice
          tone="warning"
          title={'Не удалось прочитать ' + archive.name}
          description="Архив повреждён или это не экспорт Notion. Экспортируйте пространство из Notion заново и выберите новый файл. Пространство для импорта осталось выбранным."
        />
      )}
      <section aria-labelledby="import-pick" className="import-card">
        <h2 id="import-pick" className="import-card__title">
          Архив кампании
        </h2>
        <Field
          kind="select"
          label="Куда импортировать"
          value={destination}
          controlled
          options={options}
          width={320}
          hint="Страницы, базы и файлы появятся в этом пространстве."
          onChange={(event) => choose({ destination: event.target.value })}
        />
        <Field
          kind="file"
          ref={fileInput}
          label="ZIP-архив из Notion"
          accept=".zip"
          buttonLabel={failed ? 'Выбрать другой ZIP-файл' : 'Выбрать ZIP-файл'}
          value={archive ? archive.name + (failed ? ' · не прочитан' : '') : 'Файл не выбран'}
          hint="В Notion: Settings › Export, формат Markdown & CSV, с вложенными страницами и файлами."
          onChange={(event) => {
            const input = event.target as HTMLInputElement;
            const chosen = input.files?.[0];
            input.value = '';
            if (chosen) choose({ archive: chosen });
          }}
        />
      </section>
      <div className="kms-actions import-actions" ref={check}>
        <Button disabled={!ready} aria-describedby={ready ? undefined : 'import-check-hint'} onClick={() => void read()}>
          Проверить архив
        </Button>
        {!ready && (
          <span id="import-check-hint" className="import-hint">
            {failed
              ? 'Выберите другой ZIP-файл, чтобы проверить его.'
              : 'Кнопка станет доступна, когда выбран ZIP-файл.'}
          </span>
        )}
      </div>
    </>
  );
}

const pollMs = 250;

function ImportRun({ workspace, id }: { workspace: Workspace; id: string }) {
  const job = useQuery({
    queryKey: ['import', workspace.id, id],
    queryFn: ({ signal }) =>
      request(
        '/workspaces/' + encodeURIComponent(workspace.id) + '/imports/' + encodeURIComponent(id),
        importJob,
        { signal },
      ),
    refetchInterval: (query) => (query.state.data?.status === 'running' ? pollMs : false),
  });
  const report = useRef<HTMLElement>(null);
  const queryClient = useQueryClient();
  const running = job.data?.status === 'running';
  const finished = !!job.data && !running;
  const wasRunning = useRef(false);
  useEffect(() => {
    if (running) wasRunning.current = true;
    // The sidebar and home pick up what the import wrote.
    if (finished) void queryClient.invalidateQueries({ queryKey: ['workspace'] });
    // Completion moves focus to the report heading (S02-B4).
    if (finished && wasRunning.current) {
      const heading = report.current?.querySelector<HTMLElement>('h3');
      if (heading) {
        heading.tabIndex = -1;
        heading.focus();
      }
    }
  }, [running, finished, queryClient]);

  if (job.isError)
    return (
      <>
        <Header workspace={workspace} step={2} />
        <EmptyState title="Импорт не найден" description="Откройте импорт заново с главной страницы." />
      </>
    );
  if (!job.data)
    return (
      <>
        <Header workspace={workspace} step={1} />
        <p role="status">Открываем импорт…</p>
      </>
    );
  const data = job.data;
  if (data.status === 'running') {
    const total = data.total.pages + data.total.databases + data.total.files;
    const done = data.transferred.pages + data.transferred.databases + data.transferred.files;
    const pagesLeft = data.transferred.pages < data.total.pages;
    const rest = data.total.databases + data.total.files;
    return (
      <>
        <Header workspace={workspace} step={1} />
        <TaskProgress
          title={
            pagesLeft
              ? 'Переносим материалы · ' + data.transferred.pages + ' из ' + pages(data.total.pages)
              : 'Переносим базы и файлы · ' +
                (data.transferred.databases + data.transferred.files) +
                ' из ' +
                rest
          }
          progress={Math.round((done / Math.max(total, 1)) * 100)}
          description="Базы и файлы перенесутся после страниц. Если импорт прервётся, перенесённое останется, а отчёт покажет, на чём он остановился."
        />
      </>
    );
  }
  const stopped = data.status === 'stopped';
  const skippedCount = data.skipped.length;
  const summary =
    'Перенесено в «' +
    data.destination.name +
    '»: ' +
    contents(data.transferred) +
    '.' +
    (stopped
      ? ' Не перенесено: ' +
        contents({
          pages: data.total.pages - data.transferred.pages,
          databases: data.total.databases - data.transferred.databases,
          files: data.total.files - data.transferred.files,
        }) +
        '.'
      : skippedCount
        ? ' Пропущено ' + objects(skippedCount) + '.'
        : '');
  return (
    <>
      <Header workspace={workspace} step={2} />
      {stopped && (
        <Notice
          tone="warning"
          title={'Импорт остановился на ' + (data.stoppedAt ?? 'середине')}
          description={
            'Перенесённое осталось в «' +
            data.destination.name +
            '». Импорт выполняется один раз и не продолжается: остальное перенесите вручную или импортируйте архив в новое пространство.'
          }
        />
      )}
      <section aria-label="Отчёт об импорте" className="import-card" ref={report}>
        <ImportReport
          summary={summary}
          checks={data.checks.map((entry) => ({ ...entry, href: address(entry.href) }))}
          skipped={data.skipped}
          checksTitle={stopped ? 'Что уже перенесено' : undefined}
        />
      </section>
      <div className="kms-actions import-actions">
        <Button variant="secondary" icon="home" href={address(homePath(workspace.id))}>
          На главную
        </Button>
      </div>
    </>
  );
}
