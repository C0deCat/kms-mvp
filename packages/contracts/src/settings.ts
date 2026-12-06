import { z } from 'zod';

// Settings (ADR 0008, ADR 0042): account, KMS and workspace sections, and the AI connection (ADR 0045).

export const aiProvider = z.enum(['openai', 'anthropic', 'google', 'compatible']);
export const aiTask = z.enum(['speech', 'text', 'search']);
export const aiTaskModel = z.object({
  task: aiTask,
  value: z.string().optional(),
  options: z.array(z.string()).optional(),
  manual: z.boolean().optional(),
  unsupported: z.boolean().optional(),
  note: z.string().optional(),
});
export const aiConnection = z.object({
  provider: aiProvider,
  address: z.string(),
  suffix: z.string().optional(),
  models: z.array(aiTaskModel),
});
export const aiCheck = z.object({
  provider: aiProvider,
  address: z.string().trim().max(300),
  key: z.string().trim().max(400),
});
export const aiModelChange = z.object({
  task: aiTask,
  value: z.string().trim().max(200),
  manual: z.boolean(),
});
export const aiCheckFailure = z.object({ code: z.enum(['rejected', 'unreachable', 'invalid']) });

export const device = z.object({
  id: z.string(),
  name: z.string(),
  status: z.enum(['online', 'offline']),
  meta: z.string().optional(),
  current: z.boolean().optional(),
});

export const accountSettings = z.object({
  name: z.string(),
  email: z.string(),
  language: z.enum(['ru', 'en']),
  ai: aiConnection.nullable(),
  devices: z.array(device),
});
export const languageChange = z.object({ language: z.enum(['ru', 'en']) });

export const fileDefault = z.enum(['read', 'edit', 'owner']);
export const folderVisibility = z.enum(['creators', 'hide']);
export const ruleSource = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  version: z.string(),
  versions: z.array(z.string()),
});
export const workspaceSettings = z.object({
  name: z.string(),
  description: z.string(),
  owner: z.string(),
  canEdit: z.boolean(),
  module: z.boolean(),
  members: z.array(
    z.object({ id: z.string(), name: z.string(), role: z.enum(['owner', 'member']), you: z.boolean() }),
  ),
  invitations: z.array(z.object({ token: z.string(), email: z.string() })).optional(),
  files: z.object({ access: fileDefault, folders: folderVisibility }),
  sources: z.array(ruleSource),
  available: z.array(ruleSource),
  reference: z.object({ enabled: z.boolean() }),
  export: z
    .object({
      state: z.enum(['idle', 'running', 'failed', 'done']),
      progress: z.number(),
    })
    .optional(),
});
export const workspaceRename = z.object({
  name: z.string().trim().min(1, 'Введите название пространства.').max(100),
  description: z.string().trim().max(500),
});
export const inviteMember = z.object({
  email: z.email('Введите полный адрес, например ira@example.test.').max(200),
  requestId: z.string().max(80),
});
export const fileRules = z.object({ access: fileDefault, folders: folderVisibility });
export const sourceChange = z.object({
  versions: z.record(z.string(), z.string()).optional(),
  add: z.string().optional(),
  reference: z.boolean().optional(),
});

/** The archive a workspace export downloads: pages, records and relations with their IDs. */
export const workspaceArchive = z.object({
  workspace: z.object({ id: z.string(), name: z.string() }),
  pages: z.array(z.object({ id: z.string(), title: z.string() })),
  records: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      database: z.string(),
      relations: z.record(z.string(), z.string()),
    }),
  ),
});

export type AiConnection = z.infer<typeof aiConnection>;
export type AiProvider = z.infer<typeof aiProvider>;
export type AiTask = z.infer<typeof aiTask>;
export type AiTaskModel = z.infer<typeof aiTaskModel>;
export type AccountSettings = z.infer<typeof accountSettings>;
export type WorkspaceSettings = z.infer<typeof workspaceSettings>;
export type WorkspaceArchive = z.infer<typeof workspaceArchive>;
