import { z } from 'zod';

export const fileKind = z.enum(['document', 'image', 'audio']);
export const fileAccess = z.enum(['read', 'private']);
export const recognitionRoute = z.enum(['local', 'server']);
export const relatedPage = z.object({
  id: z.string(),
  title: z.string(),
  editable: z.boolean(),
  /** The page's place in the tree, for the picker. */
  path: z.string().optional(),
  /** Why the page cannot take a file, for a disabled picker row. */
  reason: z.string().optional(),
  /** How the file appears on the page, for example «цитата, с. 181». */
  context: z.string().optional(),
  /** A summary made from this recording (ADR 0085). */
  recap: z.boolean().optional(),
});
/** What a summary is made from and where it goes. An edited preset is sent as «own» (ADR 0085). */
export const recapSettings = z.object({
  preset: z.enum(['own', 'core', 'gm', 'player']),
  instructions: z.string().trim().min(1).max(20000),
  title: z.string().trim().min(1).max(200),
  parent: z.string().min(1),
  access: fileAccess,
});
/** The result of background work, for the member who started it. */
export const memberMessage = z.object({
  id: z.string(),
  workspace: z.string(),
  file: z.string(),
  name: z.string(),
  /** The saved page. Without it the run failed. */
  page: z.string().optional(),
  cause: z.enum(['ai', 'save']).optional(),
});
export const memberMessages = z.object({
  /** Work is still running, so a message may follow. */
  running: z.boolean(),
  messages: z.array(memberMessage),
});
/** A folder level: editors upload and link in the folder. */
export const folderLevel = z.enum(['edit', 'read', 'private']);
const transcriptLine = z.object({ seconds: z.number(), speaker: z.string(), text: z.string() });
export const libraryItem = z.object({
  id: z.string(),
  name: z.string(),
  folder: z.string(),
  kind: fileKind,
  size: z.number(),
  updated: z.number(),
  access: fileAccess,
  explicit: fileAccess.optional(),
  manage: z.boolean(),
  hasOverride: z.boolean().optional(),
  members: z
    .array(z.object({ id: z.string(), name: z.string(), grant: fileAccess.optional() }))
    .optional(),
  pages: z.array(relatedPage),
  pdf: z.string().optional(),
  /** The kind line of a row, for example «PDF, 384 с.» or «4096 × 3072». */
  details: z.string().optional(),
  /** The panel meta: type, pages or dimensions, size, uploader and date. */
  meta: z.array(z.string()).optional(),
  /** What the text state means for search. */
  text: z
    .object({ label: z.string().optional(), description: z.string().optional() })
    .optional(),
  /** The access label from the viewer's side, for example «Вы и Аня». */
  accessLabel: z.string().optional(),
  /** Not every member can open the file. */
  restricted: z.boolean().optional(),
  /** Where access comes from and, for readers, who may change it. */
  accessNote: z.string().optional(),
  /** The viewer may link the file to pages and replace it. */
  canLink: z.boolean().optional(),
  /** The file editor: the general level, its hint and the foot naming who loses access. */
  editor: z
    .object({
      inherited: z.string(),
      others: z.string().optional(),
      footer: z.string().optional(),
      candidates: z.array(z.object({ id: z.string(), name: z.string() })),
    })
    .optional(),
  /** A seeded image's own source, for the viewer. */
  src: z.string().optional(),
  ocr: z
    .object({
      state: z.enum(['queued', 'progress', 'done', 'error']),
      pages: z.number(),
      total: z.number(),
      password: z.boolean().optional(),
      /** Milliseconds left at the current pace. */
      remaining: z.number().optional(),
    })
    .optional(),
  job: z
    .object({
      route: recognitionRoute,
      stage: z.enum(['uploading', 'recognizing', 'transferring', 'waiting', 'done', 'error']),
      progress: z.number(),
      reason: z.string().optional(),
    })
    .optional(),
  transcript: z.array(transcriptLine).optional(),
  duration: z.number().optional(),
  processor: z.string().optional(),
  recap: z
    .object({
      state: z.enum(['running', 'error']),
      cause: z.enum(['ai', 'save']).optional(),
      settings: recapSettings,
    })
    .optional(),
});
export const library = z.object({
  files: z.array(libraryItem),
  folders: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      access: fileAccess,
      overrides: z.number(),
      /** The names of files with their own access, for the folder panel foot. */
      overrideNames: z.array(z.string()).optional(),
      /** The viewer may upload into the folder and link its files. */
      canUpload: z.boolean().optional(),
      members: z
        .array(z.object({ id: z.string(), name: z.string(), level: folderLevel }))
        .optional(),
      others: z.string().optional(),
      candidates: z.array(z.object({ id: z.string(), name: z.string() })).optional(),
    }),
  ),
  /** The viewer may upload outside any folder and create folders. */
  canUpload: z.boolean().optional(),
  /** The workspace default for files outside folders. */
  defaultAccess: fileAccess.optional(),
  pages: z.array(relatedPage),
  /** Speech recognition can use AI. */
  ai: z.boolean(),
  /** Summarize can use AI: the account's text model is supported (S12-B8). */
  summaryAi: z.boolean().optional(),
  manage: z.boolean(),
});
export const helperState = z.object({
  code: z.string().optional(),
  expires: z.number().optional(),
  paired: z.boolean(),
  online: z.boolean(),
  lastRoute: recognitionRoute.optional(),
});
export const uploadResult = z.object({
  id: z.string(),
  duplicate: z.boolean().optional(),
});
export const fileChange = z.discriminatedUnion('action', [
  z.object({ action: z.literal('link'), page: z.string() }),
  z.object({ action: z.literal('access'), access: fileAccess.nullable() }),
  z.object({
    action: z.literal('member-access'),
    member: z.string(),
    access: fileAccess.nullable(),
  }),
  z.object({ action: z.literal('retry') }),
  z.object({ action: z.literal('cancel-job') }),
  z.object({
    action: z.literal('correct'),
    seconds: z.number().nonnegative(),
    text: z.string().trim().min(1).max(10000),
  }),
  z.object({ action: z.literal('summarize'), settings: recapSettings }),
  z.object({ action: z.literal('retry-summary') }),
  z.object({ action: z.literal('cancel-summary') }),
]);
export const folderChange = z.object({
  id: z.string(),
  name: z.string().trim().min(1).max(100).optional(),
  access: fileAccess.optional(),
  /** A member's folder level; null removes it. */
  member: z.string().optional(),
  level: folderLevel.nullable().optional(),
});
export const uploadChunk = z.object({ received: z.number(), id: z.string().optional() });
export const helperChange = z.discriminatedUnion('action', [
  z.object({ action: z.literal('issue') }),
  z.object({ action: z.literal('pair'), code: z.string().max(30) }),
  z.object({ action: z.literal('disconnect') }),
  z.object({ action: z.literal('online'), online: z.boolean() }),
]);
export type RecapSettings = z.infer<typeof recapSettings>;
export type MemberMessage = z.infer<typeof memberMessage>;
export type LibraryItem = z.infer<typeof libraryItem>;
export type FileKind = z.infer<typeof fileKind>;
export type FileAccess = z.infer<typeof fileAccess>;
export type FolderLevel = z.infer<typeof folderLevel>;
export type RecognitionRoute = z.infer<typeof recognitionRoute>;

const audioExtensions = /\.(mp3|m4a|wav|ogg|flac|aac|opus|webm)$/i;
const imageExtensions = /\.(png|jpe?g|webp|tiff?)$/i;
const documentExtensions = /\.(pdf|txt|docx?)$/i;
const archiveExtensions = /\.(zip|rar|7z|tar|gz)$/i;

export function validateLibraryUpload(file: Pick<File, 'name' | 'size'>, audioOnly = false) {
  const kind = audioExtensions.test(file.name)
    ? 'audio'
    : imageExtensions.test(file.name)
      ? 'image'
      : documentExtensions.test(file.name) && 'document';
  if (!kind && archiveExtensions.test(file.name))
    return {
      error: 'Архивы не загружаются. Распакуйте его и загрузите файлы по отдельности.',
    } as const;
  if (!kind || (audioOnly && kind !== 'audio'))
    return { error: 'Этот формат файла не поддерживается.' } as const;
  if (file.size === 0) return { error: 'Файл пуст.' } as const;
  if (file.size > (kind === 'audio' ? 2048 : 50) * 1024 * 1024)
    return {
      error:
        kind === 'audio'
          ? 'Аудиофайл должен быть не больше 2 ГБ.'
          : 'Не загружен: ' +
            Math.round(file.size / 1024 ** 2) +
            ' МБ, а можно до 50 МБ. Проверено до загрузки. Уменьшите файл или разделите его на части.',
    } as const;
  return { kind } as const;
}
