import { note } from './notes';
import { z } from 'zod';

export const accountId = z.enum(['owner', 'boris', 'anya', 'wrong', 'oleg']);
export const account = z.object({ id: accountId, name: z.string(), email: z.email() });
export const role = z.enum(['owner', 'member']);
export const workspaceTemplate = z.enum(['blank', 'ttrpg']);
export const workspaceSummary = z.object({
  id: z.string(),
  name: z.string(),
  role,
  template: workspaceTemplate,
  /** A workspace with no content yet; the switcher marks it «пустое». */
  empty: z.boolean().optional(),
});
export const material = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(['pages', 'databases', 'boards', 'files']),
  icon: z.string(),
  count: z.number().optional(),
  indent: z.boolean().optional(),
  sessionDate: z.string().optional(),
  sessionStatus: z.string().optional(),
  sessionValues: z.record(z.string(), z.string()).optional(),
});
const widgetKind = z.enum(['session', 'recent', 'npc', 'chronicle', 'pins']);
export const homeLayout = z
  .object({ order: z.array(widgetKind).max(5), wide: z.array(widgetKind).max(5) })
  .refine(
    ({ order, wide }) =>
      new Set(order).size === order.length && wide.every((k) => order.includes(k)),
  );
export const workspace = workspaceSummary.extend({
  defaultHome: homeLayout.optional(),
  established: z.boolean(),
  banner: z.enum(['welcome', 'created']).nullable(),
  materials: z.array(material),
});
export const workspaceList = z.array(workspaceSummary);
export const createWorkspace = z.object({
  name: z.string().trim().min(1, 'Введите название пространства.').max(100),
  template: workspaceTemplate,
  requestId: z.uuid(),
});
export const savePage = z.object({ body: z.string().max(100000) });
export const pageContent = material.extend({
  body: z.string(),
  note: note.optional(),
  passage: z
    .object({ title: z.string(), text: z.string(), label: z.string().optional() })
    .optional(),
  pdfFiles: z.array(z.object({ id: z.string(), title: z.string() })).optional(),
});

export const invitation = z.discriminatedUnion('status', [
  z.object({
    status: z.literal('sign-in'),
    name: z.string(),
    inviter: z.string(),
    maskedEmail: z.string(),
    expiresAt: z.number(),
  }),
  z.object({ status: z.literal('wrong-account'), inviter: z.string(), maskedEmail: z.string() }),
  z.object({
    status: z.literal('ready'),
    name: z.string(),
    inviter: z.string(),
    email: z.email(),
    expiresAt: z.number(),
  }),
  z.object({ status: z.literal('accepted'), name: z.string(), workspaceId: z.string() }),
  z.object({ status: z.literal('expired') }),
]);
export const acceptInvitation = z.object({ workspaceId: z.string() });
export const declineInvitation = z.object({ name: z.string() });
export const apiError = z.object({
  code: z.enum([
    'unauthenticated',
    'offline',
    'invalid',
    'denied',
    'revoked',
    'missing',
    'expired',
    'create-failed',
    'conflict',
    'rejected',
    'unreachable',
  ]),
  knownWorkspace: z.string().optional(),
  lostEdits: z.boolean().optional(),
});

export type Account = z.infer<typeof account>;
export type AccountId = z.infer<typeof accountId>;
export type Workspace = z.infer<typeof workspace>;
export type WorkspaceSummary = z.infer<typeof workspaceSummary>;
export type WorkspaceTemplate = z.infer<typeof workspaceTemplate>;
export type Material = z.infer<typeof material>;
export function sessionRow(entry: Material) {
  return {
    id: entry.id,
    title: entry.title,
    database: 'sessions',
    values: {
      ...entry.sessionValues,
      date: entry.sessionDate ?? (entry.id === 'session-14' ? '2026-11-30' : ''),
      status: entry.sessionStatus ?? 'Запланирована',
    },
  };
}
export type Invitation = z.infer<typeof invitation>;
export type CreateWorkspace = z.infer<typeof createWorkspace>;
export type ApiFailure = z.infer<typeof apiError>;

export * from './discovery';
export * from './notes';
export * from './files';
export * from './boards';
export * from './settings';
export * from './imports';
