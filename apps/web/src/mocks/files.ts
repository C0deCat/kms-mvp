import {
  validateLibraryUpload,
  type AccountId,
  type FileAccess,
  type FileKind,
  type FolderLevel,
  type LibraryItem,
  type MemberMessage,
  type RecognitionRoute,
} from '@kms/contracts';
import {
  canOpen,
  canReadAttachment,
  createChild,
  effectiveAccess,
  isWorkspaceOwner,
  noteProjection,
  projectedRecords,
  readNote,
  visibleBlocks,
} from './notes';
import { bookFiles, bookPolicy, canReadBook, demoBooks, listedBooks, type BookId } from './discovery';
import { accounts, type Database, type StoredWorkspace } from './seed';
import { coastMap } from './coast-map';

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
  /** The page count of a document, the dimensions of an image, the length of a recording. */
  pageCount?: number;
  width?: number;
  height?: number;
  minutes?: number;
  scan?: boolean;
  /** Recognized captions of an image. An image without them has no text. */
  captions?: string[];
  /** Only the transcript is in KMS; the audio stayed on the member's computer. */
  transcriptOnly?: boolean;
  ocr?: { start: number; failure: boolean; total?: number; pageMs?: number; password?: boolean };
  job?: {
    route: RecognitionRoute;
    elapsed: number;
    started?: number;
    reason?: string;
    fail?: boolean;
    /** A longer recording takes longer than the default eight seconds. */
    length?: number;
  };
  processor?: AccountId;
  transcript?: LibraryItem['transcript'];
  /** The current or failed run. A finished run leaves only its page in `recaps` (ADR 0085). */
  recap?: NonNullable<LibraryItem['recap']> & {
    by: AccountId;
    readyAt: number;
    /** The transcript when the run started. */
    lines: string[];
    fail?: 'ai' | 'save';
  };
  recaps?: string[];
  correctionFailed?: boolean;
};

export type Folder = {
  id: string;
  name: string;
  access: FileAccess;
  grants?: Partial<Record<AccountId, FolderLevel>>;
};
export type Helper = {
  code?: string;
  expires?: number;
  attempts?: number;
  lockedUntil?: number;
  paired?: boolean;
  online?: boolean;
  lastRoute?: RecognitionRoute;
};
export type UploadSession = {
  workspace: string;
  account: AccountId;
  name: string;
  size: number;
  folder: string;
  chunks: Blob[];
  received: number;
  /** Every offset a chunk arrived at, so a test can see that a resumed upload did not restart. */
  offsets: number[];
};
export type FileState = {
  messages?: (MemberMessage & { account: AccountId })[];
  folders?: Record<string, Folder[]>;
  helpers?: Partial<Record<AccountId, Helper>>;
  uploadSessions?: Record<string, UploadSession>;
  /** Pages that cite or attach a seeded book, with the context the file panel shows. */
  bookLinks?: Record<string, { page: string; context: string }[]>;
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
export function effectiveFileAccess(
  db: Database,
  workspace: StoredWorkspace,
  file: Pick<StoredFile, 'access' | 'folder'>,
  viewer?: AccountId,
): FileAccess {
  if (file.access) return file.access;
  const folder = foldersFor(db, workspace).find(({ id }) => id === file.folder);
  const grant = viewer && folder?.grants?.[viewer];
  if (grant) return grant === 'private' ? 'private' : 'read';
  return folder?.access ?? workspace.fileSettings?.access ?? 'read';
}
export function canManageFolders(workspace: StoredWorkspace, viewer: AccountId) {
  return isWorkspaceOwner(workspace, viewer) || !!workspace.memberships[viewer]?.canCreateFolders;
}
/** The owner, folder creators and a folder's editors upload into it and link its files. */
export function canUploadTo(
  db: Database,
  workspace: StoredWorkspace,
  viewer: AccountId,
  folder: string | undefined,
) {
  if (canManageFolders(workspace, viewer)) return true;
  return (
    !!folder &&
    foldersFor(db, workspace).find(({ id }) => id === folder)?.grants?.[viewer] === 'edit'
  );
}
const firstName = (account: AccountId) => accounts[account].name.split(' ')[0];
const female = new Set<AccountId>(['owner', 'anya']);
export const genitive = (account: AccountId) => {
  const name = firstName(account);
  return /[ая]$/.test(name) ? name.slice(0, -1) + 'и' : name + 'а';
};
function joinNames(names: string[]) {
  return names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + ' и ' + names.at(-1);
}
function plural(n: number, one: string, few: string, many: string) {
  const ten = n % 10;
  const hundred = n % 100;
  if (ten === 1 && hundred !== 11) return one;
  if (ten >= 2 && ten <= 4 && (hundred < 12 || hundred > 14)) return few;
  return many;
}
function sizeLabel(bytes: number) {
  if (!bytes) return '—';
  if (bytes < 1024) return bytes + ' Б';
  const mega = bytes >= 1024 ** 2;
  return (
    new Intl.NumberFormat('ru', { maximumFractionDigits: 1 }).format(
      bytes / 1024 ** (mega ? 2 : 1),
    ) + (mega ? ' МБ' : ' КБ')
  );
}
export function dayLabel(time: number, now = Date.now()) {
  const day = (value: number) => new Date(value).toDateString();
  if (day(time) === day(now)) return 'сегодня';
  if (day(time) === day(now - 86_400_000)) return 'вчера';
  return new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'short' }).format(time);
}
/** Members who belong to the workspace now, the owner first. */
function activeMembers(workspace: StoredWorkspace) {
  return (Object.keys(workspace.memberships) as AccountId[])
    .filter((member) => !workspace.memberships[member]?.revoked)
    .sort((a, b) => Number(isWorkspaceOwner(workspace, b)) - Number(isWorkspaceOwner(workspace, a)));
}
const workspaceOwner = (workspace: StoredWorkspace) =>
  activeMembers(workspace).find((member) => isWorkspaceOwner(workspace, member)) ?? 'owner';
/** «Все участники», «Только вы», or the people who can open the file, the viewer first. */
function audienceLabel(workspace: StoredWorkspace, viewer: AccountId, can: (member: AccountId) => boolean) {
  const members = activeMembers(workspace);
  const allowed = members.filter(can);
  if (allowed.length === members.length) return { label: 'Все участники', restricted: false };
  if (allowed.length === 1 && allowed[0] === viewer) return { label: 'Только вы', restricted: true };
  const names = [
    ...(allowed.includes(viewer) ? ['Вы'] : []),
    ...allowed.filter((member) => member !== viewer).map(firstName),
  ];
  return { label: joinNames(names), restricted: true };
}
const levelText = (access: FileAccess) =>
  access === 'private' ? 'только владелец' : 'все участники';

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
      progress: Math.min(99, Math.floor((job.elapsed / (job.length ?? jobLength)) * 100)),
    };
  }
  job.started ??= now;
  const elapsed = job.elapsed + now - job.started;
  const progress = Math.min(100, Math.floor((elapsed / (job.length ?? jobLength)) * 100));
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
  const total = file.ocr.total ?? 3;
  const pageMs = file.ocr.pageMs ?? 1800;
  if (file.ocr.password) return { state: 'error', pages: 0, total, password: true };
  const pages = Math.max(0, Math.min(total, Math.floor(elapsed / pageMs)));
  if (file.ocr.failure && pages >= 1) return { state: 'error', pages: 1, total, password: true };
  return {
    state: pages === total ? 'done' : elapsed < 500 ? 'queued' : 'progress',
    pages,
    total,
    remaining: pages === total ? undefined : Math.max(0, total * pageMs - elapsed),
  };
}

/** A scan whose name has no Cyrillic letters is treated as an English document. */
export const ocrLanguage = (file: StoredFile) => (/[а-яё]/i.test(file.name) ? 'ru' : 'en');

export function ocrText(file: StoredFile, pages: number) {
  return (
    ocrLanguage(file) === 'en'
      ? [
          file.name + ' · Recognized text of the first page',
          'North Ferry archive',
          'Short rest at Salt Harbour · page three',
        ]
      : [
          file.name + ' · Распознанный текст первой страницы',
          'Архив Северной переправы',
          'Соляная гавань · третья страница',
        ]
  ).slice(0, pages);
}

function canEditPage(db: Database, workspace: StoredWorkspace, page: string, viewer: AccountId) {
  return (
    workspace.materials.some((item) => item.id === page && item.category === 'pages') &&
    canOpen(db, workspace, page, viewer) &&
    noteProjection(db, workspace, page, viewer, false, false).canEdit
  );
}

function pagePath(db: Database, workspace: StoredWorkspace, page: string) {
  const titles: string[] = [];
  let parent = readNote(db, workspace, page).parent;
  while (parent && titles.length < 5) {
    const id: string = parent;
    titles.unshift(workspace.materials.find((item) => item.id === id)?.title ?? id);
    parent = readNote(db, workspace, id).parent;
  }
  return titles.join(' › ') || undefined;
}

export function pagesFor(db: Database, workspace: StoredWorkspace, viewer: AccountId) {
  return workspace.materials
    .filter((item) => item.category === 'pages' && canOpen(db, workspace, item.id, viewer))
    .map((item) => {
      const note = readNote(db, workspace, item.id);
      const personal =
        note.access === 'private' && !isWorkspaceOwner(workspace, note.owner)
          ? note.owner
          : undefined;
      const foreign = !!personal && personal !== viewer;
      return {
        id: item.id,
        title: item.title,
        editable: !foreign && canEditPage(db, workspace, item.id, viewer),
        path: pagePath(db, workspace, item.id),
        reason: foreign
          ? 'Личная заметка ' +
            genitive(personal) +
            ': файлы к ней привязывает только ' +
            (female.has(personal) ? 'она' : 'он')
          : undefined,
      };
    });
}

/** The panel text of a file's search state. */
function textProjection(
  file: StoredFile,
  ocr: LibraryItem['ocr'],
  job: LibraryItem['job'],
): LibraryItem['text'] {
  if (file.kind === 'audio') {
    if (file.transcriptOnly)
      return {
        label: 'Транскрипт · аудио на ПК ' + genitive(file.processor ?? file.owner),
        description:
          'Аудио осталось на ПК ' +
          genitive(file.processor ?? file.owner) +
          ', в KMS сохранён только транскрипт. Поиск находит запись по нему.',
      };
    if (job?.stage === 'done')
      return { description: 'Есть транскрипт: поиск находит запись по нему.' };
    if (job?.route === 'local' && job.stage !== 'error' && job.stage !== 'waiting')
      return {
        label: 'Распознаётся на ПК ' + genitive(file.processor ?? file.owner),
        description: 'Транскрипт появится здесь, когда помощник закончит распознавание.',
      };
    return;
  }
  if (!ocr) {
    if (file.kind === 'image')
      return {
        label: 'Без текста',
        description: 'На изображении нет надписей, которые нашёл бы поиск.',
      };
    return;
  }
  if (ocr.state === 'error')
    return {
      label: 'Не распознано: файл защищён паролем',
      description:
        'KMS не может прочитать страницы, пока на файле пароль. Снимите защиту в программе, где его сохранили, и загрузите файл снова. Старая версия заменится, ссылки на неё сохранятся.',
    };
  if (ocr.state === 'done') {
    if (file.kind === 'image' && file.captions?.length) {
      const shown = file.captions.slice(0, 2).map((caption) => '«' + caption + '»');
      const rest = file.captions.length - shown.length;
      return {
        description:
          'Подписи на карте распознаны: ' +
          (rest > 0 ? shown.join(', ') + ' и ещё ' + rest : joinNames(shown)) +
          '. Поиск находит карту по ним.',
      };
    }
    return {
      description:
        file.kind === 'image'
          ? 'Подписи на изображении распознаны. Поиск находит его по ним.'
          : 'Текст распознан на всех страницах. Поиск находит файл по нему.',
    };
  }
  if (ocr.state === 'queued') return { description: 'Распознавание начнётся через несколько секунд.' };
  const minutes = Math.ceil((ocr.remaining ?? 0) / 60_000);
  return {
    description:
      'Готово ' +
      ocr.pages +
      ' ' +
      plural(ocr.pages, 'страница', 'страницы', 'страниц') +
      ' из ' +
      ocr.total +
      ', их уже находит поиск. ' +
      (minutes > 1
        ? 'Осталось около ' + minutes + ' ' + plural(minutes, 'минуты', 'минут', 'минут') + '. '
        : 'Осталось меньше минуты. ') +
      'Можно закрыть страницу: распознавание идёт на сервере.',
  };
}

function extension(name: string) {
  return name.match(/\.([a-z\d]+)$/i)?.[1]?.toUpperCase();
}

/** The row's kind line and the panel meta. */
function describe(file: StoredFile, uploader: boolean): { details: string; meta: string[] } {
  const size = sizeLabel(file.size ?? file.blob?.size ?? 0);
  const by =
    uploader && file.updated
      ? (female.has(file.owner) ? 'загрузила ' : 'загрузил ') +
        firstName(file.owner) +
        ' ' +
        dayLabel(file.updated)
      : undefined;
  const ext = extension(file.name);
  const meta = (...parts: (string | undefined)[]) => parts.filter((part): part is string => !!part);
  if (file.kind === 'image') {
    const dimensions = file.width && file.height ? file.width + ' × ' + file.height : undefined;
    return {
      details: dimensions ?? ext ?? 'Изображение',
      meta: meta('Изображение' + (ext ? ' ' + ext : ''), dimensions, size, by),
    };
  }
  if (file.kind === 'audio') {
    const where = genitive(file.processor ?? file.owner);
    const details = file.transcriptOnly
      ? 'Только транскрипт'
      : file.job?.route === 'local' && !file.blob && !file.size
        ? 'Аудио на ПК ' + where
        : file.minutes
          ? file.minutes + ' мин'
          : 'Аудио';
    return {
      details,
      meta: meta('Аудиозапись', file.minutes ? file.minutes + ' мин' : undefined, size, by),
    };
  }
  const count = file.pageCount ?? file.ocr?.total;
  const pages = count
    ? count + ' ' + plural(count, 'страница', 'страницы', 'страниц')
    : undefined;
  const type = file.scan ? 'Скан' : (ext ?? 'Документ');
  return {
    details: type + (count ? ', ' + count + ' с.' : ''),
    meta: meta(file.scan ? 'Скан ' + (ext ?? 'PDF') : (ext ?? 'Документ'), pages, size, by),
  };
}

function linkContexts(
  db: Database,
  workspace: StoredWorkspace,
  viewer: AccountId,
  pages: ReturnType<typeof pagesFor>,
  matches: (block: ReturnType<typeof visibleBlocks>[number]) => string | undefined,
  explicit: { page: string; context: string }[],
) {
  return pages.flatMap((page) => {
    const listed = explicit.find((entry) => entry.page === page.id);
    if (listed) return [{ ...page, context: listed.context }];
    for (const block of visibleBlocks(db, workspace, readNote(db, workspace, page.id), viewer)) {
      const context = matches(block);
      if (context) return [{ ...page, context }];
    }
    return [];
  });
}

function folderOf(db: Database, workspace: StoredWorkspace, id: string | undefined) {
  return foldersFor(db, workspace).find((folder) => folder.id === id);
}

/** Where access comes from, worded for the viewer. */
function accessNote(
  db: Database,
  workspace: StoredWorkspace,
  viewer: AccountId,
  file: Pick<StoredFile, 'access' | 'grants' | 'folder'>,
) {
  const folder = folderOf(db, workspace, file.folder);
  const own = !!file.access || !!Object.keys(file.grants ?? {}).length;
  const base = folder?.access ?? workspace.fileSettings?.access ?? 'read';
  if (own)
    return (
      'Задан для этого файла вместо доступа ' +
      (folder ? 'папки «' + folder.name + '»' : 'пространства') +
      ' (' +
      levelText(base) +
      ').'
    );
  if (isWorkspaceOwner(workspace, viewer))
    return folder ? 'Как у папки «' + folder.name + '».' : 'Как в пространстве: ' + levelText(base) + '.';
  return (
    'Так задано для ' +
    (folder ? 'папки «' + folder.name + '»' : 'пространства') +
    '. Менять доступ может ' +
    firstName(workspaceOwner(workspace)) +
    ', владелец пространства.'
  );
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
  const owner = isWorkspaceOwner(workspace, viewer);
  const pages = pagesFor(db, workspace, viewer);
  const files = Object.entries(db.files ?? {})
    .filter(([, file]) => canReadAttachment(workspace, file, viewer, db))
    .map(([id, file]) => fileProjection(db, workspace, id, file, viewer, offline, pages));
  const members = activeMembers(workspace);
  const books: LibraryItem[] = [];
  for (const pdf of listedBooks(workspace.id, owner, denied)) {
    const facts = bookFiles[pdf.id as BookId] ?? { size: 0, updated: 0 };
    const pageCount = demoBooks[pdf.id as BookId].pages;
    const stored: StoredFile = {
      workspace: workspace.id,
      name: pdf.title,
      owner: workspaceOwner(workspace),
      folder: 'rules-files',
      kind: 'document',
      access: bookPolicy.library ? facts.access : pdf.id === 'rest' ? 'private' : 'read',
      size: facts.size,
      updated: facts.updated,
      pageCount,
    };
    const access = effectiveFileAccess(db, workspace, stored, viewer);
    const { meta } = describe(stored, false);
    books.push({
      id: 'pdf-' + pdf.id,
      pdf: pdf.id,
      name: pdf.title,
      folder: 'rules-files',
      kind: 'document',
      size: facts.size,
      updated: facts.updated,
      access,
      explicit: stored.access,
      manage: false,
      canLink: false,
      details: 'PDF, ' + pageCount + ' с.',
      meta,
      text: { description: 'У книги есть свой текстовый слой: поиск находит все страницы.' },
      ...(() => {
        const audience = audienceLabel(workspace, viewer, (member) =>
          canReadBook(workspace.id, pdf.id, isWorkspaceOwner(workspace, member)),
        );
        return { accessLabel: audience.label, restricted: audience.restricted };
      })(),
      accessNote: accessNote(db, workspace, viewer, stored),
      pages: linkContexts(
        db,
        workspace,
        viewer,
        pages,
        (block) =>
          block.sourceKind === 'pdf' && block.target === pdf.id
            ? 'цитата, с. ' + block.page
            : undefined,
        (db.bookLinks ?? {})[pdf.id] ?? [],
      ),
    });
  }
  files.unshift(...books);
  const folders = foldersFor(db, workspace)
    .filter(
      (folder) =>
        (manage && workspace.fileSettings?.showEmptyFolders !== false) ||
        folder.grants?.[viewer] === 'edit' ||
        files.some((file) => file.folder === folder.id),
    )
    .map((folder) => {
      const own = files.filter(
        (file) => file.folder === folder.id && (file.explicit || file.hasOverride),
      );
      const granted = members.filter(
        (member) => !isWorkspaceOwner(workspace, member) && folder.grants?.[member],
      );
      return {
        ...folder,
        grants: undefined,
        overrides: own.length,
        overrideNames: own.map((file) => file.name),
        canUpload: canUploadTo(db, workspace, viewer, folder.id),
        members: owner
          ? granted.map((member) => ({
              id: member,
              name: firstName(member),
              level: folder.grants![member]!,
            }))
          : undefined,
        others: owner
          ? members
              .filter((member) => !isWorkspaceOwner(workspace, member) && !folder.grants?.[member])
              .map(firstName)
              .join(', ') || undefined
          : undefined,
        candidates: owner
          ? members
              .filter((member) => !isWorkspaceOwner(workspace, member) && !folder.grants?.[member])
              .map((member) => ({ id: member, name: firstName(member) }))
          : undefined,
      };
    });
  return {
    files,
    folders,
    pages,
    manage,
    ai,
    canUpload: canUploadTo(db, workspace, viewer, undefined),
    defaultAccess: workspace.fileSettings?.access ?? 'read',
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
): LibraryItem & { restricted?: boolean } {
  const owner = isWorkspaceOwner(workspace, viewer);
  const transcriptAllowed = file.processor === viewer || owner;
  const job = updateJob(db, file, offline && file.processor === viewer, Date.now());
  const ocr = ocrProjection(file);
  const members = activeMembers(workspace);
  const audience = audienceLabel(workspace, viewer, (member) =>
    canReadAttachment(workspace, file, member, db),
  );
  const linked = linkContexts(
    db,
    workspace,
    viewer,
    pages,
    (block) =>
      (block.kind === 'attachment' || block.kind === 'recording') && block.target === id
        ? 'прикреплён к странице'
        : undefined,
    [
      ...(file.recaps ?? []).map((page) => ({
        page,
        context: 'Краткое содержание · ' + recapReaders(db, workspace, page, viewer),
      })),
      ...(file.pages ?? []).map((page) => ({ page, context: 'прикреплён к странице' })),
    ],
  ).map((page) => (file.recaps?.includes(page.id) ? { ...page, recap: true } : page));
  const folder = folderOf(db, workspace, file.folder);
  const own = !!file.access || !!Object.keys(file.grants ?? {}).length;
  const shut = members.filter(
    (member) => !isWorkspaceOwner(workspace, member) && !canReadAttachment(workspace, file, member, db),
  );
  const where = [
    folder ? 'в папке' : 'в файлах',
    ...(linked.length
      ? [
          (linked.length === 1 ? 'на странице ' : 'на страницах ') +
            joinNames(linked.map((page) => '«' + page.title + '»')),
        ]
      : []),
  ];
  const { details, meta } = describe(file, true);
  return {
    id,
    name: file.name,
    folder: file.folder ?? '',
    kind: file.kind ?? 'document',
    size: file.size ?? file.blob?.size ?? 0,
    updated: file.updated ?? 0,
    access: effectiveFileAccess(db, workspace, file),
    explicit: file.access,
    manage: owner,
    canLink: owner || file.owner === viewer || canUploadTo(db, workspace, viewer, file.folder),
    hasOverride: own,
    details,
    meta,
    text: textProjection(file, ocr, transcriptAllowed ? job : undefined),
    accessLabel: audience.label,
    restricted: audience.restricted,
    accessNote: accessNote(db, workspace, viewer, file),
    src: file.src,
    editor: owner
      ? {
          inherited: own
            ? 'Для этого файла задан свой доступ. ' +
              (folder
                ? 'В папке «' + folder.name + '» доступ есть у ' +
                  (folder.access === 'read' ? 'всех участников' : 'владельца') +
                  '.'
                : 'В пространстве доступ есть у ' +
                  ((workspace.fileSettings?.access ?? 'read') === 'read'
                    ? 'всех участников'
                    : 'владельца') +
                  '.')
            : 'Сейчас доступ задаёт ' +
              (folder ? 'папка «' + folder.name + '»' : 'пространство') +
              ': ' +
              levelText(effectiveFileAccess(db, workspace, { folder: file.folder })) +
              '. Изменения зададут файлу свой доступ.',
          others:
            members
              .filter((member) => !isWorkspaceOwner(workspace, member) && !file.grants?.[member])
              .map(firstName)
              .join(', ') || undefined,
          footer: shut.length
            ? joinNames(shut.map(firstName)) +
              (shut.length === 1 ? ' не увидит' : ' не увидят') +
              ' файл ' +
              joinNames([...where, 'в поиске']) +
              '.' +
              (own ? ' Вернуть доступ папки можно в меню файла.' : '')
            : undefined,
          candidates: members
            .filter(
              (member) =>
                !isWorkspaceOwner(workspace, member) &&
                member !== file.owner &&
                !file.grants?.[member],
            )
            .map((member) => ({ id: member, name: firstName(member) })),
        }
      : undefined,
    members: owner
      ? members
          .filter((member) => member !== file.owner && !isWorkspaceOwner(workspace, member))
          .map((member) => ({
            id: member,
            name: firstName(member),
            grant: file.grants?.[member],
          }))
      : undefined,
    pages: linked,
    ocr,
    job: transcriptAllowed ? job : undefined,
    transcript: transcriptAllowed ? file.transcript : undefined,
    processor: file.processor ? accounts[file.processor].name : undefined,
    duration: file.kind === 'audio' ? (file.minutes ? file.minutes * 60 : duration) : undefined,
    recap:
      transcriptAllowed && file.recap
        ? { state: file.recap.state, cause: file.recap.cause, settings: file.recap.settings }
        : undefined,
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

/** Who can read a summary now, in core words (ADR 0005). */
function recapReaders(db: Database, workspace: StoredWorkspace, page: string, viewer: AccountId) {
  const note = readNote(db, workspace, page);
  const readers = (Object.keys(note.grants ?? {}) as AccountId[]).filter(
    (member) => member !== viewer && canOpen(db, workspace, page, member),
  );
  if (effectiveAccess(db, workspace, page) !== 'private') return 'участники могут читать';
  if (readers.length) return 'могут читать: ' + joinNames(readers.map(firstName));
  return note.owner === viewer ? 'только вы' : 'только автор';
}

/** Finish the runs that are due, whichever page the member has open. */
export function settleRecaps(db: Database) {
  for (const [id, file] of Object.entries(db.files ?? {})) {
    // Data saved by an earlier prototype version: a finished recap was kept as the run, and a draft was not a page.
    const old = file.recap as { page?: string; settings?: unknown } | undefined;
    if (old && !old.settings) {
      if (old.page) (file.recaps ??= []).push(old.page);
      file.recap = undefined;
    }
    const run = file.recap;
    if (run?.state !== 'running' || Date.now() < run.readyAt) continue;
    const workspace = db.workspaces[file.workspace];
    const cause =
      run.fail ?? (canEditPage(db, workspace, run.settings.parent, run.by) ? undefined : 'save');
    const page = cause ? undefined : createRecap(db, workspace, id, file, run);
    if (cause) Object.assign(run, { state: 'error', cause, fail: undefined });
    else file.recap = undefined;
    (db.messages ??= []).push({
      id: crypto.randomUUID(),
      account: run.by,
      workspace: file.workspace,
      file: id,
      name: file.name,
      page,
      cause,
    });
  }
}

const updateHints: Record<string, string> = {
  npc: 'Отметьте, что отряд узнал и как изменилось отношение.',
  locations: 'Отметьте, что изменилось в этом месте.',
  factions: 'Отметьте, как изменились планы и отношение к отряду.',
};

/** The demo AI: the text is the transcript, and the follow-up part appears only when the instructions ask for it. */
function createRecap(
  db: Database,
  workspace: StoredWorkspace,
  id: string,
  file: StoredFile,
  { settings, lines, by }: NonNullable<StoredFile['recap']>,
) {
  const titles = new Set(
    workspace.materials
      .filter((item) => canOpen(db, workspace, item.id, by))
      .map((item) => item.title),
  );
  let title = settings.title;
  for (let number = 2; titles.has(title); number += 1) title = settings.title + ' ' + number;
  const page = createChild(db, workspace, settings.parent, by, title);
  const note = readNote(db, workspace, page.id);
  const text = lines.join('\n\n');
  note.access = settings.access === 'private' ? 'private' : 'inherit';
  note.parentReadOnly = settings.access === 'read';
  note.recording = id;
  note.blocks = [{ id: 'recap', kind: 'text', text }];
  if (/обновите вручную/i.test(settings.instructions)) {
    note.blocks.push({ id: 'updates', kind: 'heading', text: 'Обновите вручную' });
    for (const record of projectedRecords(db, workspace, by)) {
      if (record.session !== settings.parent && !text.includes(record.title)) continue;
      // Both blocks name their page, so visibleBlocks hides them from members who may not open it.
      const target = 'record:' + record.id;
      note.blocks.push(
        { id: 'update-' + record.id, kind: 'link', text: record.title, target },
        {
          id: 'update-text-' + record.id,
          kind: 'text',
          text: updateHints[record.database] ?? 'Проверьте, что изменилось после сессии.',
          target,
        },
      );
    }
  }
  (file.recaps ??= []).push(page.id);
  return page.id;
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
    (folder && !foldersFor(db, workspace).some((entry) => entry.id === folder)) ||
    (!block && route !== 'local' && validation.kind !== 'audio' && !canUploadTo(db, workspace, viewer, folder || undefined))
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
  const manage = isWorkspaceOwner(workspace, viewer);
  const linker = manage || file.owner === viewer || canUploadTo(db, workspace, viewer, file.folder);
  if (change.action === 'link') {
    if (!linker || !pagesFor(db, workspace, viewer).some((page) => page.id === change.page && page.editable))
      return 'denied';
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
      } else if (change.action === 'summarize' || change.action === 'retry-summary') {
        if (recap?.state === 'running') return;
        const settings = change.action === 'summarize' ? change.settings : recap?.settings;
        if (!options.ai || !settings || !canEditPage(db, workspace, settings.parent, viewer))
          return 'denied';
        // The demo failures happen once, so the next attempt succeeds.
        const again = recap?.state === 'error';
        file.recap = {
          state: 'running',
          settings,
          by: viewer,
          readyAt: Date.now() + 2800,
          lines: file.transcript.map((line) => line.text),
          fail: again ? undefined : options.fail ? 'ai' : options.recapSaveFail ? 'save' : undefined,
        };
        db.messages = db.messages?.filter((message) => message.file !== id);
      } else if (change.action === 'cancel-summary' && recap?.state === 'running') {
        file.recap = undefined;
      }
    }
  }
}

const portNight =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 1600"><rect width="2400" height="1600" fill="#1d2a3a"/><rect y="1100" width="2400" height="500" fill="#14202d"/><g fill="#e8c46a"><circle cx="420" cy="980" r="14"/><circle cx="760" cy="1010" r="12"/><circle cx="1500" cy="960" r="16"/><circle cx="1980" cy="1000" r="12"/></g><path d="M0 1100h2400" stroke="#3d556f" stroke-width="6"/><circle cx="1900" cy="300" r="90" fill="#f1ead6"/></svg>',
  );
const coastCaptions = [
  'Соляная гавань',
  'Маяк Отлива',
  'Вейрмут',
  'Северная переправа',
  'Сторожка',
  'Старый причал',
  'Нижний город',
  'Соляные ворота',
  'Затопленный архив',
  'Мыс Чаек',
  'Рыбный рынок',
  'Дорога на Тальмар',
  'Камни Прилива',
  'Белая отмель',
  'Сигнальная башня',
  'Устье Вейры',
];
const day = 86_400_000;

/**
 * The `library` scenario seeds the six Files boards: nine files, the members Борис, Аня and Олег,
 * and Аня as an editor of «Карты». Seeded on first use, like the board files of `team`.
 */
export function addLibrary(db: Database) {
  const campaign = db.workspaces.campaign;
  campaign.memberships.boris ??= { role: 'member' };
  campaign.memberships.anya ??= { role: 'member' };
  campaign.memberships.oleg ??= { role: 'member' };
  const folders = foldersFor(db, campaign);
  const maps = folders.find((folder) => folder.id === 'maps-files');
  if (maps) maps.grants ??= { anya: 'edit' };
  db.bookLinks ??= {
    rest: [
      { page: 'rules', context: 'прикреплён к странице' },
      { page: 'session-14', context: 'цитата, с. 44' },
    ],
    dmg: [{ page: 'rules', context: 'прикреплён к странице' }],
  };
  const helper = helperFor(db, 'owner');
  if (helper.paired === undefined) Object.assign(helper, { paired: true, online: true });
  const files = (db.files ??= {});
  if (files['bestiary-scan']) return;
  const now = Date.now();
  const mb = 1024 ** 2;
  Object.assign(files, {
    'bestiary-scan': {
      workspace: 'campaign',
      name: 'Бестиарий побережья, скан.pdf',
      owner: 'owner',
      folder: 'rules-files',
      kind: 'document',
      size: 38 * mb,
      updated: now - 2 * 3_600_000,
      scan: true,
      pageCount: 96,
      ocr: { start: now - 38 * 6000 - 200, failure: false, total: 96, pageMs: 6000 },
    },
    'gm-notes-scan': {
      workspace: 'campaign',
      name: 'Заметки мастера, скан.pdf',
      owner: 'owner',
      folder: 'rules-files',
      kind: 'document',
      access: 'private',
      size: 22 * mb,
      updated: now - day,
      scan: true,
      pageCount: 52,
      ocr: { start: now - day, failure: false, total: 52, password: true },
    },
    'coast-map': {
      workspace: 'campaign',
      name: 'Карта побережья.png',
      owner: 'owner',
      folder: 'maps-files',
      kind: 'image',
      access: 'private',
      grants: { anya: 'read' },
      size: 12 * mb,
      width: 4096,
      height: 3072,
      captions: coastCaptions,
      ocr: { start: now - day * 9, failure: false, total: 1 },
      updated: Date.parse('2026-11-28T18:00:00Z'),
      pages: ['world'],
      src: coastMap,
      alt: 'Карта побережья: Вейрмут, Северная переправа и сторожка',
    },
    'port-night': {
      workspace: 'campaign',
      name: 'Порт ночью.jpg',
      owner: 'owner',
      folder: 'maps-files',
      kind: 'image',
      size: Math.round(3.1 * mb),
      width: 2400,
      height: 1600,
      updated: Date.parse('2026-11-28T18:30:00Z'),
      pages: ['world'],
      src: portNight,
      alt: 'Ночной порт Вейрмута: огни на причале и луна над водой',
    },
    'session-14-audio': {
      workspace: 'campaign',
      name: 'Сессия 14 · аудиозапись',
      owner: 'owner',
      folder: 'audio-files',
      kind: 'audio',
      access: 'private',
      processor: 'owner',
      updated: now - 3_600_000,
      pages: ['session-14'],
      job: { route: 'local', elapsed: 0.62 * 3_600_000, started: now, length: 3_600_000 },
    },
    'npc-voices': {
      workspace: 'campaign',
      name: 'Голоса NPC · заготовки',
      owner: 'owner',
      folder: 'audio-files',
      kind: 'audio',
      access: 'private',
      processor: 'owner',
      size: 22 * mb,
      minutes: 24,
      updated: Date.parse('2026-11-24T18:00:00Z'),
      pages: ['guilds'],
      job: { route: 'server', elapsed: jobLength },
      transcript: seedLines.map((line) => ({ ...line })),
    },
    'session-12-audio': {
      workspace: 'campaign',
      name: 'Сессия 12 · аудиозапись',
      owner: 'owner',
      folder: 'audio-files',
      kind: 'audio',
      access: 'private',
      processor: 'owner',
      transcriptOnly: true,
      updated: Date.parse('2026-11-17T18:00:00Z'),
      pages: ['chronicle'],
      job: { route: 'local', elapsed: jobLength },
      transcript: seedLines.map((line) => ({ ...line })),
    },
  } satisfies Record<string, StoredFile>);
}
