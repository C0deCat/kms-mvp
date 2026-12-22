import { z } from 'zod';
import { fileKind } from './files';
import { diceRoll } from './boards';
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

export type RecordFilter = {
  operator: 'И' | 'ИЛИ';
  conditions: (RecordFilter | RecordCondition)[];
};
export type RecordCondition = {
  property: string;
  operator: 'это' | 'не это' | 'содержит' | 'не содержит';
  value: string;
};
const recordCondition = z.object({
  property: z.string().max(80),
  operator: z.enum(['это', 'не это', 'содержит', 'не содержит']),
  value: z.string().max(300),
});
export const recordFilter: z.ZodType<RecordFilter> = z.object({
  operator: z.enum(['И', 'ИЛИ']),
  conditions: z.array(z.union([recordCondition, z.lazy(() => recordFilter)])).max(20),
});
export const recordValues = z.record(
  z.string().regex(/^[a-z][a-z0-9-]{0,79}$/),
  z.string().max(1000),
);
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
    'board',
    'dice',
    'page',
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
  restrictedBy: z.enum(['owner', 'boris', 'anya', 'wrong', 'oleg']).optional(),
  editedAt: z.number().optional(),
  target: z.string().optional(),
  fileKind: fileKind.optional(),
  fileHiddenFor: z.array(z.string()).optional(),
  page: z.number().int().positive().optional(),
  region: pdfRegion.optional(),
  source: z.string().optional(),
  filter: recordFilter.optional(),
  sourceKind: z.enum(['pdf', 'reference']).optional(),
  replaces: z.boolean().optional(),
  unavailable: z.boolean().optional(),
  expression: z.string().max(40).optional(),
  rolls: z.array(diceRoll).max(5).optional(),
});
export const choiceStyle = z.object({
  label: z.string().min(1).max(1000),
  tone: z.enum(['neutral', 'info', 'success', 'danger', 'amber', 'sand']).optional(),
});
export const recordProperty = z.object({
  id: z.string().regex(/^field-[a-z0-9-]{1,60}$/),
  database: z.string(),
  label: z.string().trim().min(1).max(100),
  type: z.enum([
    'text',
    'number',
    'select',
    'multi',
    'date',
    'checkbox',
    'url',
    'files',
    'relation',
    'rollup',
    'person',
    'created',
    'edited',
  ]),
  target: z.string().optional(),
  reverse: z.boolean().optional(),
  inverse: z.string().optional(),
  via: z.string().optional(),
  field: z.string().optional(),
  operation: z
    .enum(['values', 'unique', 'count', 'sum', 'mean', 'min', 'max', 'range', 'earliest', 'latest'])
    .optional(),
});
export type RecordProperty = z.infer<typeof recordProperty>;
export const fieldResources = z.object({
  fields: z.array(recordProperty),
  people: z.array(z.object({ id: z.string(), title: z.string() })),
  files: z.array(z.object({ id: z.string(), title: z.string() })),
});
export type FieldResources = z.infer<typeof fieldResources>;
export const noteRecord = z.object({
  id: z.string(),
  title: z.string(),
  database: z.string(),
  canEdit: z.boolean().optional(),
  session: z.string().optional(),
  number: z.string().optional(),
  // Calculated lists can exceed the input limit of a single editable cell.
  values: z.record(z.string().regex(/^[a-z][a-z0-9-]{0,79}$/), z.string()).optional(),
  choices: z.record(z.string(), z.array(z.string())).optional(),
  choiceLayout: z.record(z.string(), z.array(choiceStyle)).optional(),
  body: z.string().max(10000).optional(),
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
  /** AI created the page from a recording. The recording is named only for members who may open it. */
  generated: z
    .object({ recording: z.object({ id: z.string(), title: z.string() }).optional() })
    .optional(),
  records: z.array(noteRecord),
  resources: fieldResources.optional(),
  /** Columns of databases created by an import, by database id (ADR 0070). */
  schemas: z
    .record(
      z.string(),
      z.array(
        z.object({
          id: z.string(),
          label: z.string(),
          icon: z.string(),
          target: z.string().optional(),
        }),
      ),
    )
    .optional(),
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
