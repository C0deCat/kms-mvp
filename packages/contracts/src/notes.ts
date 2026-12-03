import { z } from 'zod';
import { account } from './index';

export const noteAccess = z.enum(['inherit', 'read', 'edit', 'private']);
export const noteBlock = z.object({
  id: z.string().max(100),
  kind: z.enum(['text', 'heading', 'quote', 'card', 'view', 'link', 'attachment', 'recording']),
  text: z.string().max(100000),
  audience: z.enum(['author', 'member']).optional(),
  restrictedBy: z.enum(['owner', 'boris', 'anya', 'wrong']).optional(),
  editedAt: z.number().optional(),
  target: z.string().optional(),
  page: z.number().int().positive().optional(),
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
  updated: z.number(),
  session: z.number().optional(),
  records: z.array(noteRecord),
  children: z.array(z.object({ id: z.string(), title: z.string(), icon: z.string() })),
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
});
export type Note = z.infer<typeof note>;
export type NoteBlock = z.infer<typeof noteBlock>;
export type NoteAccess = z.infer<typeof noteAccess>;
export type NoteUpdate = z.infer<typeof noteUpdate>;
