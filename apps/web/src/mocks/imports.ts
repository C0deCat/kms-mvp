// The Notion import on the mock server (screen 2, ADR 0070). Reading an archive keeps it in this
// tab's memory and writes nothing. The import then writes pages, databases and files in steps.
import { delay, http, HttpResponse } from 'msw';
import {
  importStart,
  type AccountId,
  type ImportJob,
  type ImportPreview,
  type Note,
} from '@kms/contracts';
import {
  NotionArchiveError,
  plural,
  propertyTypeLabels,
  readNotionArchive,
  type KmsPropertyType,
  type ParsedArchive,
} from '../import/notion';
import { access, failure, run, type Flags } from './run';
import { foldersFor } from './files';
import type { Database, StoredWorkspace } from './seed';

export type ImportedColumn = { id: string; label: string; icon: string; target?: string };

type StoredImport = {
  id: string;
  workspace: string;
  account: AccountId;
  archiveName: string;
  archive: ParsedArchive;
  mappings: Record<string, string>;
  started: number;
  done: number;
  fail: boolean;
  status: ImportJob['status'];
};

export type ImportState = {
  imports?: Record<string, StoredImport>;
  /** Columns of imported databases, by workspace and database id. */
  importedColumns?: Record<string, ImportedColumn[]>;
};

/** One step per page, database and file. */
export const importStepMs = 350;
const readingMs = 1500;
const failAfter = 8;

const previews = new Map<
  string,
  { workspace: string; account: AccountId; archiveName: string; archive: ParsedArchive }
>();

function hash(text: string) {
  let value = 2166136261;
  for (const char of text) value = Math.imul(value ^ char.codePointAt(0)!, 16777619) >>> 0;
  return value.toString(36);
}
const pageId = (job: string, key: string) => 'imp-' + hash(job + key);
const databaseId = (job: string, key: string) => 'impdb-' + hash(job + key);
const fileId = (job: string, key: string) => 'impfile-' + hash(job + key);

const iconFor: Record<KmsPropertyType, string> = {
  title: 'text',
  text: 'text',
  number: 'number',
  select: 'select',
  multi: 'list',
  date: 'calendar',
  checkbox: 'check',
  url: 'link',
  files: 'files',
  relation: 'relation',
  rollup: 'list',
  person: 'user',
  created: 'calendar',
  edited: 'calendar',
};

const fieldKey = (database: string, field: string) => database + '::' + field;

/** The import's ordered steps: pages in tree order, then databases, then files. */
function steps(archive: ParsedArchive) {
  const ordered: ParsedArchive['pages'] = [];
  const visit = (parent?: string) => {
    for (const page of archive.pages.filter((entry) => entry.parent === parent)) {
      ordered.push(page);
      visit(page.key);
    }
  };
  visit(undefined);
  return [
    ...ordered.map((page) => ({ kind: 'page' as const, page })),
    ...archive.databases.map((database) => ({ kind: 'database' as const, database })),
    ...archive.files.map((file) => ({ kind: 'file' as const, file })),
  ];
}

function owners(db: Database, account: AccountId, flags: Flags) {
  return Object.values(db.workspaces).filter(
    (workspace) =>
      workspace.memberships[account]?.role === 'owner' &&
      !workspace.memberships[account]?.revoked &&
      visibleWorkspace(workspace.id, flags),
  );
}

/** The `import` flag opens an empty «Пепел Вейрмута» in place of the full campaign (ADR 0070). */
export function visibleWorkspace(id: string, flags: Flags) {
  return flags.has('import') ? id !== 'campaign' : id !== 'weirmouth';
}

export function addImportWorkspace(db: Database) {
  db.workspaces.weirmouth ??= {
    id: 'weirmouth',
    name: 'Пепел Вейрмута',
    template: 'blank',
    established: false,
    materials: [],
    memberships: { owner: { role: 'owner' } },
  };
}

function preview(id: string, workspace: StoredWorkspace, archiveName: string, archive: ParsedArchive): ImportPreview {
  return {
    id,
    archive: archiveName,
    destination: { id: workspace.id, name: workspace.name },
    counts: {
      pages: archive.pages.length,
      databases: archive.databases.length,
      files: archive.files.length,
    },
    databases: archive.databases.map((database) => ({
      name: database.title,
      records: database.records.length,
      fields: database.fields.map((field) => {
        const key = fieldKey(database.key, field.name);
        if (field.type === 'title')
          return {
            key,
            field: field.name,
            type: propertyTypeLabels.title,
            value: 'Название записи',
            hint: 'Всегда переносится в название',
          };
        const target = archive.databases.find((entry) => entry.key === field.target);
        return {
          key,
          field: field.name,
          type: propertyTypeLabels[field.type],
          value: field.type,
          options: [
            {
              value: field.type,
              label:
                field.type === 'relation' && target
                  ? 'Связь с базой «' + target.title + '»'
                  : propertyTypeLabels[field.type],
            },
            ...(field.type === 'text' ? [] : [{ value: 'text', label: 'Текст' }]),
          ],
        };
      }),
    })),
    skipped: archive.skipped,
  };
}

function writeStep(db: Database, workspace: StoredWorkspace, job: StoredImport, index: number) {
  const step = steps(job.archive)[index];
  const id = job.id;
  if (step.kind === 'page') {
    const { page } = step;
    const pid = pageId(id, page.key);
    workspace.materials.push({
      id: pid,
      title: page.title,
      category: 'pages',
      icon: 'page',
      ...(page.parent ? { indent: true } : {}),
    });
    (db.notes ??= {})[workspace.id + '/' + pid] = {
      owner: job.account,
      access: 'inherit',
      ...(page.parent ? { parent: pageId(id, page.parent) } : {}),
      blocks: (page.blocks.length ? page.blocks : [{ kind: 'text' as const, text: '' }]).map(
        (block, position) => {
          const base = { id: 'b' + position, text: block.text };
          if (block.kind === 'link') return { ...base, kind: 'link' as const, target: pageId(id, block.target) };
          if (block.kind === 'attachment') {
            const file = job.archive.files.find((entry) => entry.key === block.target);
            return {
              ...base,
              kind: 'attachment' as const,
              target: fileId(id, block.target),
              fileKind: file?.kind === 'image' ? ('image' as const) : ('document' as const),
            };
          }
          return { ...base, kind: block.kind };
        },
      ),
    };
    return page.title;
  }
  if (step.kind === 'database') {
    const { database } = step;
    const did = databaseId(id, database.key);
    const columns: ImportedColumn[] = database.fields.map((field, position) => {
      const chosen = (job.mappings[fieldKey(database.key, field.name)] ?? field.type) as
        | KmsPropertyType
        | 'text';
      const type: KmsPropertyType = field.type === 'title' ? 'title' : chosen;
      return {
        id: field.type === 'title' ? 'title' : 'f' + position,
        label: field.name,
        icon: iconFor[type],
        ...(type === 'relation' && field.target ? { target: databaseId(id, field.target) } : {}),
      };
    });
    (db.importedColumns ??= {})[workspace.id + '/' + did] = columns;
    workspace.materials.push({
      id: did,
      title: database.title,
      category: 'databases',
      icon: 'database',
      count: database.records.length,
    });
    const records: Note['records'] = database.records.map((record, position) => ({
      id: did + '-' + position,
      title: record.title,
      database: did,
      body: record.body,
      values: Object.fromEntries(
        database.fields.flatMap((field, fieldIndex) =>
          field.type === 'title' ? [] : [['f' + fieldIndex, record.values[field.name] ?? '']],
        ),
      ),
    }));
    ((db.addedRecords ??= {})[workspace.id] ??= []).push(...records);
    return database.title;
  }
  const { file } = step;
  const folders = foldersFor(db, workspace);
  const folderName = file.kind === 'image' ? 'Карты' : 'Правила';
  let folder = folders.find((entry) => entry.name === folderName);
  if (!folder) {
    folder = {
      id: 'imp-folder-' + hash(folderName),
      name: folderName,
      access: workspace.fileSettings?.access ?? 'read',
    };
    folders.push(folder);
  }
  (db.files ??= {})[fileId(id, file.key)] = {
    workspace: workspace.id,
    name: file.name,
    owner: job.account,
    folder: folder.id,
    kind: file.kind === 'image' ? 'image' : file.kind === 'audio' ? 'audio' : 'document',
    size: file.bytes.length,
    updated: Date.now(),
    blob: new Blob([file.bytes.slice().buffer], { type: file.mime }),
  };
  return file.name;
}

function counts(archive: ParsedArchive, done: number) {
  const pages = Math.min(done, archive.pages.length);
  const databases = Math.min(Math.max(done - archive.pages.length, 0), archive.databases.length);
  const files = Math.max(done - archive.pages.length - archive.databases.length, 0);
  return { pages, databases, files };
}

function advance(db: Database, workspace: StoredWorkspace, job: StoredImport) {
  const total = steps(job.archive).length;
  const due = Math.min(total, Math.floor((Date.now() - job.started) / importStepMs));
  while (job.status === 'running' && job.done < due) {
    if (job.fail && job.done === failAfter) {
      job.status = 'stopped';
      break;
    }
    writeStep(db, workspace, job, job.done);
    job.done += 1;
  }
  if (job.status === 'running' && job.done === total) job.status = 'done';
}

function projection(db: Database, workspace: StoredWorkspace, job: StoredImport): ImportJob {
  const { archive } = job;
  const all = steps(archive);
  const base = '/w/' + workspace.id;
  const checks: ImportJob['checks'] = [];
  if (job.status === 'done') {
    const nested = archive.pages.find(
      (page) => page.parent && page.blocks.some((block) => block.kind === 'attachment'),
    );
    if (nested) {
      const parent = archive.pages.find((page) => page.key === nested.parent)!;
      const attachment = nested.blocks.find((block) => block.kind === 'attachment')!;
      checks.push({
        label: 'Вложенные страницы и файлы',
        description: attachment.text + ' на странице «' + nested.title + '»',
        link: parent.title + ' › ' + nested.title,
        href: base + '/page/' + pageId(job.id, nested.key),
      });
    }
    const related = archive.databases.find((database) =>
      database.fields.some(
        (field) =>
          field.type === 'relation' &&
          (job.mappings[fieldKey(database.key, field.name)] ?? 'relation') === 'relation',
      ),
    );
    const database = related ?? archive.databases[0];
    if (database) {
      const field = related?.fields.find((entry) => entry.type === 'relation');
      const target = archive.databases.find((entry) => entry.key === field?.target);
      checks.push({
        label: 'Записи и связи',
        description:
          field && target
            ? 'У ' + database.title + ' связь «' + field.name + '» ведёт в базу «' + target.title + '»'
            : 'В базе «' + database.title + '» ' + plural(database.records.length, ['запись', 'записи', 'записей']),
        link: 'База «' + database.title + '»',
        href: base + '/page/' + databaseId(job.id, database.key),
        icon: 'database',
      });
    }
    if (archive.files.length) {
      const folders = [...new Set(archive.files.map((file) => (file.kind === 'image' ? 'Карты' : 'Правила')))]
        .sort((a, b) => (a === 'Правила' ? -1 : b === 'Правила' ? 1 : 0))
        .map((name) => '«' + name + '»');
      checks.push({
        label: 'Файлы',
        description:
          plural(archive.files.length, ['файл', 'файла', 'файлов']) +
          (folders.length > 1 ? ' в папках ' + folders.join(' и ') : ' в папке ' + folders[0]),
        link: 'Все файлы',
        href: base + '/page/files',
        icon: 'files',
      });
    }
  }
  if (job.status === 'stopped') {
    const first = all.find((step) => step.kind === 'page');
    const transferred = counts(archive, job.done).pages;
    if (first?.kind === 'page' && transferred)
      checks.push({
        label: 'Перенесённые страницы',
        description: plural(transferred, ['страница', 'страницы', 'страниц']) + ' в боковой панели',
        link: first.page.title,
        href: base + '/page/' + pageId(job.id, first.page.key),
      });
  }
  const next = all[job.done];
  return {
    id: job.id,
    archive: job.archiveName,
    destination: { id: workspace.id, name: workspace.name },
    status: job.status,
    total: { pages: archive.pages.length, databases: archive.databases.length, files: archive.files.length },
    transferred: counts(archive, job.done),
    skipped: archive.skipped,
    stoppedAt:
      job.status === 'stopped' && next
        ? next.kind === 'page'
          ? 'странице «' + next.page.title + '»'
          : next.kind === 'database'
            ? 'базе «' + next.database.title + '»'
            : 'файле «' + next.file.name + '»'
        : undefined,
    checks,
  };
}

function ownerWorkspace(db: Database, id: string, account: AccountId | undefined) {
  const workspace = db.workspaces[id];
  const membership = access(workspace, account);
  if (membership instanceof Response) return membership;
  if (membership.role !== 'owner') return failure(403, { code: 'denied' });
  return workspace;
}

const destinationsHandler = http.get('/api/imports/destinations', ({ request }) =>
  run(request, (db, account, flags) => {
    if (!account) return failure(401, { code: 'unauthenticated' });
    return HttpResponse.json(
      owners(db, account, flags).map((workspace) => ({ id: workspace.id, name: workspace.name })),
    );
  }),
);

/** The preview handler reads the bytes before the transaction, which cannot await. */
const previewHandler = http.post(
  '/api/workspaces/:id/imports/preview',
  async ({ request, params }) => {
    const form = await request.formData();
    const archive = form.get('archive');
    const bytes = archive instanceof File ? new Uint8Array(await archive.arrayBuffer()) : undefined;
    await delay(readingMs);
    return run(request, (db, account) => {
      const workspace = ownerWorkspace(db, String(params.id), account);
      if (workspace instanceof Response) return workspace;
      if (!(archive instanceof File) || !bytes) return failure(400, { code: 'invalid' });
      let parsed: ParsedArchive;
      try {
        parsed = readNotionArchive(bytes);
      } catch (error) {
        if (error instanceof NotionArchiveError) return failure(422, { code: 'invalid' });
        throw error;
      }
      const id = crypto.randomUUID();
      previews.set(id, { workspace: workspace.id, account: account!, archiveName: archive.name, archive: parsed });
      return HttpResponse.json(preview(id, workspace, archive.name, parsed));
    });
  },
);

/** «Новая страница» and «Новая база» on the blank start panel (S02-B6, no own registry item). */
const createHandler = http.post('/api/workspaces/:id/materials', async ({ request, params }) => {
  const body = (await request.json().catch(() => undefined)) as { kind?: string } | undefined;
  if (body?.kind !== 'page' && body?.kind !== 'database') return failure(400, { code: 'invalid' });
  return run(request, (db, account) => {
    const workspace = ownerWorkspace(db, String(params.id), account);
    if (workspace instanceof Response) return workspace;
    const id = (body.kind === 'page' ? 'page-' : 'db-') + crypto.randomUUID().slice(0, 8);
    if (body.kind === 'page') {
      workspace.materials.push({ id, title: 'Без названия', category: 'pages', icon: 'page' });
      (db.notes ??= {})[workspace.id + '/' + id] = {
        owner: account!,
        access: 'inherit',
        blocks: [{ id: 'b0', kind: 'text', text: '' }],
      };
    } else {
      workspace.materials.push({ id, title: 'Новая база', category: 'databases', icon: 'database', count: 0 });
      (db.importedColumns ??= {})[workspace.id + '/' + id] = [
        { id: 'title', label: 'Название', icon: 'text' },
        { id: 'status', label: 'Статус', icon: 'select' },
      ];
    }
    return HttpResponse.json({ id }, { status: 201 });
  });
});

export const importHandlers = [
  createHandler,
  destinationsHandler,
  previewHandler,
  http.post('/api/workspaces/:id/imports', async ({ request, params }) => {
    const body = importStart.safeParse(await request.json());
    if (!body.success) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      const workspace = ownerWorkspace(db, String(params.id), account);
      if (workspace instanceof Response) return workspace;
      const imports = (db.imports ??= {});
      // A second start of the same preview returns the running import.
      const existing = imports[body.data.preview];
      if (existing) return HttpResponse.json(projection(db, workspace, existing));
      const held = previews.get(body.data.preview);
      if (!held || held.workspace !== workspace.id || held.account !== account)
        return failure(404, { code: 'missing' });
      const job: StoredImport = {
        id: body.data.preview,
        workspace: workspace.id,
        account: account!,
        archiveName: held.archiveName,
        archive: held.archive,
        mappings: body.data.mappings,
        started: Date.now(),
        done: 0,
        fail: flags.has('import-fail'),
        status: 'running',
      };
      imports[job.id] = job;
      return HttpResponse.json(projection(db, workspace, job), { status: 201 });
    });
  }),
  http.get('/api/workspaces/:id/imports/:jobId', ({ request, params }) =>
    run(request, (db, account) => {
      const workspace = ownerWorkspace(db, String(params.id), account);
      if (workspace instanceof Response) return workspace;
      const job = db.imports?.[String(params.jobId)];
      if (!job || job.workspace !== workspace.id) return failure(404, { code: 'missing' });
      advance(db, workspace, job);
      return HttpResponse.json(projection(db, workspace, job));
    }),
  ),
];
