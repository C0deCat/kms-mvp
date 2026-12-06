import {
  validateLibraryUpload,
  type AccountId,
  type FileAccess,
  type FileKind,
  type LibraryItem,
  type RecognitionRoute,
} from '@kms/contracts';
import {
  canOpen,
  canReadAttachment,
  createChild,
  isWorkspaceOwner,
  noteProjection,
  projectedRecords,
  readNote,
  visibleBlocks,
} from './notes';
import { listedBooks } from './discovery';
import { accounts, type Database, type StoredWorkspace } from './seed';

export type StoredFile = {
  workspace: string;
  name: string;
  access?: FileAccess;
  grants?: Partial<Record<AccountId, FileAccess>>;
  owner: AccountId;
  blob?: Blob;
  /** A seeded image's own source, for board previews. */
  src?: string;
  alt?: string;
  folder?: string;
  kind?: FileKind;
  size?: number;
  updated?: number;
  pages?: string[];
  ocr?: { start: number; failure: boolean };
  job?: {
    route: RecognitionRoute;
    elapsed: number;
    started?: number;
    reason?: string;
    fail?: boolean;
  };
  processor?: AccountId;
  transcript?: LibraryItem['transcript'];
  recap?: NonNullable<LibraryItem['recap']> & { readyAt?: number };
  correctionFailed?: boolean;
  summaryFailed?: boolean;
  recapSaveFailed?: boolean;
};

export type Folder = { id: string; name: string; access: FileAccess };
export type Helper = {
  code?: string;
  expires?: number;
  attempts?: number;
  lockedUntil?: number;
  paired?: boolean;
  online?: boolean;
  lastRoute?: RecognitionRoute;
};
export type FileState = {
  folders?: Record<string, Folder[]>;
  helpers?: Partial<Record<AccountId, Helper>>;
};
const defaultFolders: Folder[] = [
  { id: 'rules-files', name: 'Правила', access: 'read' },
  { id: 'maps-files', name: 'Карты', access: 'read' },
  { id: 'audio-files', name: 'Аудиозаписи', access: 'private' },
];
const duration = 11520;
const jobLength = 8000;
const seedLines = [
  { seconds: 1135, speaker: 'Вика', text: 'За дверью затопленный архив. Кто идёт первым?' },
  { seconds: 1143, speaker: 'Борис', text: 'Илмар зажигает фонарь у Северной переправы.' },
  { seconds: 1152, speaker: 'Аня', text: 'Я проверяю, можно ли пройти вдоль стены.' },
  { seconds: 1163, speaker: 'Вика', text: 'Из воды видны ступени к старому причалу.' },
];

export function foldersFor(db: Database, workspace: StoredWorkspace) {
  return ((db.folders ??= {})[workspace.id] ??=
    workspace.template === 'ttrpg' ? defaultFolders.map((folder) => ({ ...folder })) : []);
}
export function effectiveFileAccess(db: Database, workspace: StoredWorkspace, file: StoredFile) {
  return (
    file.access ??
    foldersFor(db, workspace).find(({ id }) => id === file.folder)?.access ??
    workspace.fileSettings?.access ??
    'read'
  );
}
export function canManageFolders(workspace: StoredWorkspace, viewer: AccountId) {
  return isWorkspaceOwner(workspace, viewer) || !!workspace.memberships[viewer]?.canCreateFolders;
}

export function helperFor(db: Database, account: AccountId) {
  return ((db.helpers ??= {})[account] ??= {});
}

export function helperProjection(helper: Helper, offline: boolean) {
  return {
    code: helper.code,
    expires: helper.expires,
    paired: !!helper.paired,
    online: !!helper.paired && !!helper.online && !offline,
    lastRoute: helper.lastRoute,
  };
}

export function modifyHelper(
  db: Database,
  account: AccountId,
  change: import('zod').infer<typeof import('@kms/contracts').helperChange>,
) {
  const helper = helperFor(db, account);
  const now = Date.now();
  if (change.action === 'issue') {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    helper.code = Array.from(
      crypto.getRandomValues(new Uint8Array(6)),
      (value) => alphabet[value % alphabet.length],
    ).join('');
    helper.expires = now + 15 * 60_000;
    helper.attempts = 0;
    return;
  }
  if (change.action === 'pair') {
    if ((helper.lockedUntil ?? 0) > now) return 'offline';
    if (!helper.code || (helper.expires ?? 0) <= now) return 'expired';
    const cyrillic: Record<string, string> = {
      А: 'A',
      В: 'B',
      С: 'C',
      Е: 'E',
      Н: 'H',
      К: 'K',
      М: 'M',
      Р: 'P',
      Т: 'T',
      Х: 'X',
      У: 'Y',
    };
    const code = [...change.code.toUpperCase().replace(/[\s-]/g, '')]
      .map((char) => cyrillic[char] ?? char)
      .join('');
    if (code !== helper.code) {
      helper.attempts = (helper.attempts ?? 0) + 1;
      if (helper.attempts >= 5) {
        helper.attempts = 0;
        helper.lockedUntil = now + 60_000;
        return 'offline';
      }
      return 'invalid';
    }
    Object.assign(helper, {
      paired: true,
      online: true,
      code: undefined,
      expires: undefined,
      attempts: 0,
    });
    return;
  }
  for (const file of Object.values(db.files ?? {})) {
    if (file.processor !== account || file.job?.route !== 'local') continue;
    const job = file.job;
    updateJob(db, file, false, now);
    if (file.transcript || job.reason) continue;
    if (change.action === 'disconnect') {
      job.reason = 'Помощник отключён';
      job.started = undefined;
    } else if (!change.online && job.started !== undefined) {
      job.elapsed += now - job.started;
      job.started = undefined;
    } else if (change.action === 'online' && change.online && helper.paired) {
      job.started ??= now;
    }
  }
  if (change.action === 'disconnect') Object.assign(helper, { paired: false, online: false });
  else helper.online = helper.paired && change.online;
}

function updateJob(
  db: Database,
  file: StoredFile,
  offline: boolean,
  now: number,
): LibraryItem['job'] {
  const job = file.job;
  if (!job) return;
  const { route } = job;
  if (file.transcript) return { route, stage: 'done', progress: 100 };
  if (job.reason) return { route, stage: 'error', progress: 0, reason: job.reason };
  if (
    route === 'local' &&
    file.processor &&
    !helperProjection(helperFor(db, file.processor), offline).online
  ) {
    if (job.started !== undefined) job.elapsed += now - job.started;
    job.started = undefined;
    return {
      route,
      stage: 'waiting',
      progress: Math.min(99, Math.floor((job.elapsed / jobLength) * 100)),
    };
  }
  job.started ??= now;
  const elapsed = job.elapsed + now - job.started;
  const progress = Math.min(100, Math.floor((elapsed / jobLength) * 100));
  if (job.fail && progress >= 50) {
    job.reason =
      route === 'server' ? 'Сервис распознавания недоступен' : 'Помощник не завершил распознавание';
    return { route, stage: 'error', progress: 50, reason: job.reason };
  }
  if (progress >= 88 && progress < 100) return { route, stage: 'transferring', progress };
  if (progress === 100) {
    file.transcript = seedLines.map((line) => ({ ...line }));
    return { route, stage: 'done', progress };
  }
  return { route, stage: progress < 25 ? 'uploading' : 'recognizing', progress };
}

export function ocrProjection(file: StoredFile, now = Date.now()): LibraryItem['ocr'] {
  if (!file.ocr) return;
  const elapsed = now - file.ocr.start;
  const total = 3;
  const pages = Math.max(0, Math.min(total, Math.floor(elapsed / 1800)));
  if (file.ocr.failure && pages >= 1) return { state: 'error', pages: 1, total };
  return { state: pages === total ? 'done' : elapsed < 500 ? 'queued' : 'progress', pages, total };
}

export function ocrText(file: StoredFile, pages: number) {
  return [
    file.name + ' · Распознанный текст первой страницы',
    'Архив Северной переправы',
    'Соляная гавань · третья страница',
  ].slice(0, pages);
}

function canEditPage(db: Database, workspace: StoredWorkspace, page: string, viewer: AccountId) {
  return (
    workspace.materials.some((item) => item.id === page && item.category === 'pages') &&
    canOpen(db, workspace, page, viewer) &&
    noteProjection(db, workspace, page, viewer, false, false).canEdit
  );
}

export function pagesFor(db: Database, workspace: StoredWorkspace, viewer: AccountId) {
  return workspace.materials
    .filter((item) => item.category === 'pages' && canOpen(db, workspace, item.id, viewer))
    .map((item) => ({
      id: item.id,
      title: item.title,
      editable: canEditPage(db, workspace, item.id, viewer),
    }));
}

export function libraryProjection(
  db: Database,
  workspace: StoredWorkspace,
  viewer: AccountId,
  ai: boolean,
  offline: boolean,
  denied: boolean,
) {
  const manage = canManageFolders(workspace, viewer);
  const pages = pagesFor(db, workspace, viewer);
  const files = Object.entries(db.files ?? {})
    .filter(([, file]) => canReadAttachment(workspace, file, viewer, db))
    .map(([id, file]) => fileProjection(db, workspace, id, file, viewer, offline, pages));
  for (const pdf of listedBooks(workspace.id, isWorkspaceOwner(workspace, viewer), denied)) {
    files.push({
      id: 'pdf-' + pdf.id,
      pdf: pdf.id,
      name: pdf.title,
      folder: 'rules-files',
      kind: 'document',
      size: pdf.id === 'rest' ? 46 * 1024 ** 2 : 41 * 1024 ** 2,
      updated: 0,
      access: pdf.id === 'rest' ? 'private' : 'read',
      explicit: pdf.id === 'rest' ? 'private' : 'read',
      manage: false,
      pages: [],
    });
  }
  return {
    files,
    folders: foldersFor(db, workspace)
      .filter(
        (folder) =>
          (manage && workspace.fileSettings?.showEmptyFolders !== false) ||
          files.some((file) => file.folder === folder.id),
      )
      .map((folder) => ({
        ...folder,
        overrides: files.filter(
          (file) => file.folder === folder.id && (file.explicit || file.hasOverride),
        ).length,
      })),
    pages,
    manage,
    ai,
  };
}

export function fileProjection(
  db: Database,
  workspace: StoredWorkspace,
  id: string,
  file: StoredFile,
  viewer: AccountId,
  offline: boolean,
  pages = pagesFor(db, workspace, viewer),
): LibraryItem {
  const manage = file.owner === viewer || isWorkspaceOwner(workspace, viewer);
  const transcriptAllowed = file.processor === viewer || isWorkspaceOwner(workspace, viewer);
  const job = updateJob(db, file, offline && file.processor === viewer, Date.now());
  const recap = file.recap;
  if (recap?.state === 'running' && Date.now() >= (recap.readyAt ?? Infinity)) {
    recap.state = file.summaryFailed ? 'error' : 'draft';
    file.summaryFailed = undefined;
  }
  return {
    id,
    name: file.name,
    folder: file.folder ?? '',
    kind: file.kind ?? 'document',
    size: file.size ?? file.blob?.size ?? 0,
    updated: file.updated ?? 0,
    access: effectiveFileAccess(db, workspace, file),
    explicit: file.access,
    manage,
    hasOverride: !!file.access || !!Object.keys(file.grants ?? {}).length,
    members: manage
      ? (Object.keys(workspace.memberships) as AccountId[])
          .filter(
            (member) =>
              member !== file.owner &&
              !isWorkspaceOwner(workspace, member) &&
              !workspace.memberships[member]?.revoked,
          )
          .map((member) => ({
            id: member,
            name: accounts[member].name,
            grant: file.grants?.[member],
          }))
      : undefined,
    pages: pages.filter(
      (page) =>
        file.pages?.includes(page.id) ||
        visibleBlocks(db, workspace, readNote(db, workspace, page.id), viewer).some(
          (block) =>
            (block.kind === 'attachment' || block.kind === 'recording') && block.target === id,
        ),
    ),
    ocr: ocrProjection(file),
    job: transcriptAllowed ? job : undefined,
    transcript: transcriptAllowed ? file.transcript : undefined,
    processor: file.processor ? accounts[file.processor].name : undefined,
    duration: file.kind === 'audio' ? duration : undefined,
    recap: transcriptAllowed ? recap : undefined,
  };
}

function recordingBlock(
  db: Database,
  workspace: StoredWorkspace,
  viewer: AccountId,
  page: FormDataEntryValue | null,
  blockId: FormDataEntryValue | null,
) {
  if (
    typeof page !== 'string' ||
    typeof blockId !== 'string' ||
    !canEditPage(db, workspace, page, viewer)
  )
    return;
  const note = readNote(db, workspace, page);
  const block = visibleBlocks(db, workspace, note, viewer).find(
    (item) =>
      item.id === blockId &&
      (item.kind === 'recording' || (item.kind === 'attachment' && item.fileKind === 'audio')),
  );
  if (block) return block;
}

export function addLibraryFile(
  db: Database,
  workspace: StoredWorkspace,
  viewer: AccountId,
  form: FormData,
  options: { ai: boolean; offline: boolean; fail: boolean; ocrFail: boolean },
) {
  const page = form.get('page');
  const blockId = form.get('block');
  const block = recordingBlock(db, workspace, viewer, page, blockId);
  if ((page || blockId) && !block) return 'denied';
  if (block?.target) return { id: block.target };
  const files = (db.files ??= {});
  const id = form.get('id');
  if (typeof id !== 'string' || !/^[a-f0-9-]{36}$/.test(id)) return 'invalid';
  if (files[id])
    return files[id].owner === viewer && files[id].workspace === workspace.id ? { id } : 'denied';
  const candidate = Object.entries(files).find(
    ([, file]) =>
      block &&
      file.kind === 'audio' &&
      file.name.replace(/\.[a-z\d]+$/i, '').toLocaleLowerCase() ===
        block.text.toLocaleLowerCase() &&
      canReadAttachment(workspace, file, viewer, db),
  );
  if (candidate) {
    if (form.get('existing') === candidate[0] && block) {
      Object.assign(block, { kind: 'attachment', fileKind: 'audio', target: candidate[0] });
      return { id: candidate[0] };
    }
    return { id: candidate[0], duplicate: true };
  }
  const route = form.get('route');
  const upload = form.get('file');
  const localName = form.get('localName');
  const localSize = Number(form.get('localSize'));
  const input =
    route === 'local'
      ? typeof localName === 'string' && Number.isSafeInteger(localSize) && localSize > 0
        ? { name: localName, size: localSize }
        : undefined
      : upload instanceof File
        ? upload
        : undefined;
  if (!input) return 'invalid';
  const validation = validateLibraryUpload(input, !!block || route === 'local');
  if (!validation.kind) return 'invalid';
  const folder = String(form.get('folder') ?? '');
  if (
    folder &&
    (!foldersFor(db, workspace).some((entry) => entry.id === folder) ||
      !canManageFolders(workspace, viewer))
  )
    return 'denied';
  const file: StoredFile = {
    workspace: workspace.id,
    owner: viewer,
    name: block?.text ?? input.name,
    folder,
    kind: validation.kind,
    size: input.size,
    updated: Date.now(),
    blob: input instanceof File ? input : undefined,
  };
  if (validation.kind === 'audio') {
    const helper = helperFor(db, viewer);
    if (
      route === 'server'
        ? !options.ai
        : route !== 'local' || !helperProjection(helper, options.offline).online
    )
      return 'denied';
    helper.lastRoute = route as RecognitionRoute;
    file.processor = viewer;
    file.access = 'private';
    file.job = {
      route: route as RecognitionRoute,
      started: Date.now(),
      elapsed: 0,
      fail: options.fail,
    };
    if (!folder && foldersFor(db, workspace).some((entry) => entry.id === 'audio-files'))
      file.folder = 'audio-files';
  } else {
    file.ocr = { start: Date.now(), failure: options.ocrFail };
  }
  files[id] = file;
  if (block) Object.assign(block, { kind: 'attachment', fileKind: 'audio', target: id });
  return { id };
}

export function modifyLibraryFile(
  db: Database,
  workspace: StoredWorkspace,
  viewer: AccountId,
  id: string,
  change: import('zod').infer<typeof import('@kms/contracts').fileChange>,
  options: { ai: boolean; offline: boolean; fail: boolean; recapSaveFail: boolean },
) {
  const file = db.files?.[id];
  if (!file || !canReadAttachment(workspace, file, viewer, db)) return 'missing';
  const manage = file.owner === viewer || isWorkspaceOwner(workspace, viewer);
  if (change.action === 'link') {
    if (!canEditPage(db, workspace, change.page, viewer)) return 'denied';
    if (!file.pages?.includes(change.page)) (file.pages ??= []).push(change.page);
  } else if (change.action === 'access') {
    if (!manage) return 'denied';
    file.access = change.access ?? undefined;
    if (change.access === null) file.grants = undefined;
  } else if (change.action === 'member-access') {
    if (!manage) return 'denied';
    const member = change.member as AccountId;
    if (
      !workspace.memberships[member] ||
      workspace.memberships[member]?.revoked ||
      member === file.owner ||
      isWorkspaceOwner(workspace, member)
    )
      return 'denied';
    if (change.access) (file.grants ??= {})[member] = change.access;
    else if (file.grants) delete file.grants[member];
  } else {
    if (file.processor !== viewer && !isWorkspaceOwner(workspace, viewer)) return 'denied';
    const job = updateJob(db, file, options.offline, Date.now());
    if (change.action === 'retry') {
      if (
        job?.stage !== 'error' ||
        !file.job ||
        (job.route === 'server' && (!options.ai || !file.blob))
      )
        return 'denied';
      Object.assign(file.job, { elapsed: 0, started: Date.now(), reason: undefined, fail: false });
    } else if (change.action === 'cancel-job') {
      if (!file.job || !job || job.stage === 'done' || job.stage === 'error') return 'denied';
      file.job.reason = 'Распознавание отменено';
    } else {
      if (!file.transcript) return 'denied';
      const recap = file.recap;
      if (change.action === 'correct') {
        const line = file.transcript.find((item) => item.seconds === change.seconds);
        if (!line) return 'missing';
        if (options.fail && !file.correctionFailed) {
          file.correctionFailed = true;
          return 'offline';
        }
        line.text = change.text;
      } else if (change.action === 'summarize') {
        if (!options.ai) return 'denied';
        if (recap?.state === 'running' || recap?.state === 'saved') return;
        file.summaryFailed = options.fail && recap?.state !== 'error';
        file.recap = {
          state: 'running',
          readyAt: Date.now() + 2800,
          text: file.transcript.map((line) => line.text).join('\n\n'),
        };
      } else if (change.action === 'cancel-summary' && recap?.state === 'running') {
        file.recap = undefined;
      } else if (change.action === 'delete-draft' && recap?.state === 'draft') {
        recap.state = 'deleted';
        recap.text = change.text;
        recap.access = change.access;
        recap.parent = change.parent;
        recap.undoUntil = Date.now() + 20_000;
      } else if (
        change.action === 'undo-draft' &&
        recap?.state === 'deleted' &&
        Date.now() <= (recap.undoUntil ?? 0)
      ) {
        recap.state = 'draft';
        recap.undoUntil = undefined;
      } else if (change.action === 'save-recap') {
        if (recap?.state === 'saved') return;
        if (recap?.state !== 'draft' || !canEditPage(db, workspace, change.parent, viewer))
          return 'denied';
        if (options.recapSaveFail && !file.recapSaveFailed) {
          file.recapSaveFailed = true;
          return 'offline';
        }
        const page = createChild(
          db,
          workspace,
          change.parent,
          viewer,
          'Краткое содержание · ' + file.name,
        );
        const note = readNote(db, workspace, page.id);
        note.access = change.access === 'private' ? 'private' : 'inherit';
        note.parentReadOnly = change.access === 'read';
        note.blocks = [
          { id: 'recap', kind: 'text', text: change.text },
          {
            id: 'recording-source',
            kind: 'attachment',
            fileKind: 'audio',
            target: id,
            text: file.name,
          },
          ...projectedRecords(db, workspace, viewer)
            .filter((record) => record.session === change.parent)
            .map((record) => ({
              id: 'recap-record-' + record.id,
              kind: 'card' as const,
              target: record.id,
              text: record.title,
            })),
        ];
        file.recap = {
          state: 'saved',
          page: page.id,
          parent: change.parent,
          access: change.access,
        };
      }
    }
  }
}
