import { z } from 'zod';
import { account, accountId } from './index';

export const noteAccess = z.enum(['inherit', 'read', 'edit', 'private']);
export const pageGrant = z.enum(['read', 'edit', 'private']);
export const pageMember = z.object({
  id: z.lazy(() => accountId),
  name: z.string(),
  access: pageGrant,
  grant: pageGrant.optional(),
  fixed: z.boolean(),
  workspaceOwner: z.boolean().optional(),
});
export const noteChild = z.object({
  id: z.string(),
  title: z.string(),
  icon: z.string(),
  updated: z.number().optional(),
});
const percent = z.number().min(0).max(100);
export const pdfRegion = z
  .object({
    left: percent,
    top: percent,
    right: percent,
    bottom: percent,
  })
  .refine(({ left, top, right, bottom }) => left < right && top < bottom);
export type PdfRegion = z.infer<typeof pdfRegion>;

export const noteBlock = z.object({
  id: z.string().max(100),
  kind: z.enum([
    'text',
    'heading',
    'bulletList',
    'orderedList',
    'quote',
    'card',
    'view',
    'link',
    'attachment',
    'recording',
  ]),
  text: z.string().max(100000),
  audience: z.enum(['author', 'member']).optional(),
  audienceMembers: z
    .array(z.lazy(() => accountId))
    .max(4)
    .optional(),
  audienceLabel: z.string().optional(),
  readOnly: z.boolean().optional(),
  copiedFrom: z.object({ page: z.string(), block: z.string() }).optional(),
  deleted: z.boolean().optional(),
  restrictedBy: z.enum(['owner', 'boris', 'anya', 'wrong']).optional(),
  editedAt: z.number().optional(),
  target: z.string().optional(),
  page: z.number().int().positive().optional(),
  region: pdfRegion.optional(),
  source: z.string().optional(),
  sourceKind: z.enum(['pdf', 'reference']).optional(),
  replaces: z.boolean().optional(),
  unavailable: z.boolean().optional(),
});
export const noteRecord = z.object({
  id: z.string(),
  title: z.string(),
  database: z.string(),
  session: z.string().optional(),
});
export const note = z.object({
  blocks: z.array(noteBlock),
  access: noteAccess,
  inherited: noteAccess,
  parent: z.string().optional(),
  owner: z.lazy(() => account),
  canEdit: z.boolean(),
  canManage: z.boolean(),
  members: z.array(pageMember),
  updated: z.number(),
  session: z.number().optional(),
  records: z.array(noteRecord),
  children: z.array(noteChild),
  backlinks: z.array(z.object({ id: z.string(), title: z.string(), context: z.string() })),
});
export const noteUpdate = z.object({
  sentAt: z.number().int().nonnegative(),
  base: z.array(noteBlock),
  blocks: z.array(noteBlock).max(400),
});
export const noteSettings = z.object({
  access: noteAccess,
  parent: z.string().optional(),
  confirmed: z.boolean().optional(),
  person: z.object({ id: z.lazy(() => accountId), access: pageGrant.optional() }).optional(),
});
export type Note = z.infer<typeof note>;
export type NoteBlock = z.infer<typeof noteBlock>;
export type PageGrant = z.infer<typeof pageGrant>;
export type PageMember = z.infer<typeof pageMember>;
export type NoteAccess = z.infer<typeof noteAccess>;
export type NoteUpdate = z.infer<typeof noteUpdate>;
