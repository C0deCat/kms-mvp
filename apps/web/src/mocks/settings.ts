import type {
  AccountId,
  AccountSettings,
  AiConnection,
  AiProvider,
  AiTaskModel,
  WorkspaceArchive,
  WorkspaceSettings,
} from '@kms/contracts';
import { helperFor } from './files';
import { isWorkspaceOwner, projectedRecords } from './notes';
import { accounts, type Database, type StoredWorkspace } from './seed';

// Settings (ADR 0008, ADR 0042), the AI connection (ADR 0045) and the Phase 7 choices (ADR 0069).

type StoredExport = { started: number; fail?: boolean };
export type SettingsState = {
  ai?: Partial<Record<AccountId, AiConnection | null>>;
  languages?: Partial<Record<AccountId, 'ru' | 'en'>>;
  removedDevices?: Partial<Record<AccountId, string[]>>;
  exports?: Record<string, StoredExport>;
  sources?: Record<string, { versions: Record<string, string>; added: string[] }>;
  references?: Record<string, boolean>;
};

export const providerAddresses: Record<AiProvider, string> = {
  openai: 'https://api.openai.com/v1',
  anthropic: 'https://api.anthropic.com/v1',
  google: 'https://generativelanguage.googleapis.com/v1beta',
  compatible: '',
};

export function providerModels(provider: AiProvider): AiTaskModel[] {
  if (provider === 'anthropic')
    return [
      {
        task: 'speech',
        unsupported: true,
        note: 'У Anthropic нет моделей распознавания речи. Записи можно распознавать локальным помощником.',
      },
      { task: 'text', value: 'claude-sonnet', options: ['claude-sonnet', 'claude-haiku'] },
      {
        task: 'search',
        unsupported: true,
        note: 'У Anthropic нет моделей для поиска по смыслу. Точный поиск работает.',
      },
    ];
  if (provider === 'google')
    return [
      { task: 'speech', value: 'gemini-2.5-flash', options: ['gemini-2.5-flash', 'gemini-2.5-pro'] },
      { task: 'text', value: 'gemini-2.5-flash', options: ['gemini-2.5-flash', 'gemini-2.5-pro'] },
      { task: 'search', value: 'text-embedding-004', options: ['text-embedding-004'] },
    ];
  if (provider === 'compatible')
    return [
      { task: 'speech', value: 'whisper-large-v3', options: ['whisper-large-v3'] },
      { task: 'text', value: 'llama-3.3-70b', options: ['llama-3.3-70b', 'qwen-2.5-72b'] },
      { task: 'search', value: 'bge-m3', options: ['bge-m3'] },
    ];
  return [
    { task: 'speech', value: 'gpt-4o-transcribe', options: ['gpt-4o-transcribe', 'whisper-1'] },
    { task: 'text', value: 'gpt-4.1-mini', options: ['gpt-4.1-mini', 'gpt-4.1'] },
    {
      task: 'search',
      value: 'text-embedding-3-small',
      options: ['text-embedding-3-small', 'text-embedding-3-large'],
    },
  ];
}

const defaultConnection: AiConnection = {
  provider: 'openai',
  address: providerAddresses.openai,
  suffix: '9F2A',
  models: providerModels('openai'),
};

/** No record means the seeded connection, unless the scenario starts without AI. A saved choice wins. */
export function aiConnectionFor(db: Database, account: AccountId, noAi: boolean): AiConnection | null {
  const stored = db.ai?.[account];
  if (stored !== undefined) return stored;
  return noAi ? null : defaultConnection;
}

/** Whether a feature can use AI: the connection exists and its model for the task is supported. */
export function aiAvailable(
  db: Database,
  account: AccountId | undefined,
  noAi: boolean,
  task: AiTaskModel['task'] = 'search',
) {
  if (!account) return false;
  const connection = aiConnectionFor(db, account, noAi);
  return !!connection && !connection.models.find((model) => model.task === task)?.unsupported;
}

export function devicesFor(db: Database, account: AccountId, offline: boolean) {
  const removed = db.removedDevices?.[account] ?? [];
  const helper = helperFor(db, account);
  const name = account === 'owner' ? 'ПК Вики' : 'Этот компьютер';
  const devices: AccountSettings['devices'] = [];
  if (helper.paired && !removed.includes('current'))
    devices.push({
      id: 'current',
      name,
      status: offline ? 'offline' : 'online',
      current: true,
    });
  if (account === 'owner' && !removed.includes('laptop'))
    devices.push({ id: 'laptop', name: 'Ноутбук', status: 'offline', meta: 'был в сети вчера' });
  return devices;
}

export function accountProjection(
  db: Database,
  account: AccountId,
  noAi: boolean,
  offline: boolean,
): AccountSettings {
  return {
    name: accounts[account].name,
    email: accounts[account].email,
    language: db.languages?.[account] ?? 'ru',
    ai: aiConnectionFor(db, account, noAi),
    devices: devicesFor(db, account, offline),
  };
}

const sourceCatalog = [
  {
    id: 'phb',
    title: 'Player’s Handbook',
    description: 'Основные правила персонажей',
    versions: ['2024', '2014'],
  },
  { id: 'basic', title: 'Basic Rules', description: 'Базовые правила', versions: ['2024', '2014'] },
  {
    id: 'dmg',
    title: 'Dungeon Master’s Guide',
    description: 'Правила для мастера',
    versions: ['2024', '2014'],
  },
  { id: 'mm', title: 'Monster Manual', description: 'Существа и противники', versions: ['2025', '2014'] },
];

function sourceState(db: Database, workspace: StoredWorkspace) {
  return ((db.sources ??= {})[workspace.id] ??= {
    versions: { phb: '2024', basic: '2024' },
    added: workspace.template === 'ttrpg' && workspace.id === 'campaign' ? ['phb', 'basic'] : [],
  });
}

export function changeSources(
  db: Database,
  workspace: StoredWorkspace,
  change: { versions?: Record<string, string>; add?: string; reference?: boolean },
) {
  const state = sourceState(db, workspace);
  for (const [id, version] of Object.entries(change.versions ?? {})) {
    const source = sourceCatalog.find((item) => item.id === id);
    if (!source?.versions.includes(version) || !state.added.includes(id)) return false;
  }
  if (change.add && (!sourceCatalog.some((item) => item.id === change.add) || state.added.includes(change.add)))
    return false;
  Object.assign(state.versions, change.versions);
  if (change.add) {
    state.added.push(change.add);
    state.versions[change.add] ??= sourceCatalog.find((item) => item.id === change.add)!.versions[0];
  }
  if (change.reference !== undefined) (db.references ??= {})[workspace.id] = change.reference;
  return true;
}

export function referenceEnabled(db: Database, workspace: StoredWorkspace) {
  return db.references?.[workspace.id] ?? true;
}

const exportLength = 2400;

export function exportProjection(db: Database, workspace: StoredWorkspace, now = Date.now()) {
  const stored = db.exports?.[workspace.id];
  if (!stored) return { state: 'idle' as const, progress: 0 };
  const progress = Math.min(100, Math.round(((now - stored.started) / exportLength) * 100));
  if (stored.fail && progress >= 40) return { state: 'failed' as const, progress: 40 };
  return progress >= 100 ? { state: 'done' as const, progress: 100 } : { state: 'running' as const, progress };
}

export function startExport(db: Database, workspace: StoredWorkspace, fail: boolean) {
  const prior = db.exports?.[workspace.id];
  (db.exports ??= {})[workspace.id] = { started: Date.now(), fail: fail && !prior ? true : undefined };
}

export function archive(db: Database, workspace: StoredWorkspace, viewer: AccountId): WorkspaceArchive {
  return {
    workspace: { id: workspace.id, name: workspace.name },
    pages: workspace.materials
      .filter((item) => item.category === 'pages' || item.category === 'boards')
      .map((item) => ({ id: item.id, title: item.title })),
    records: archivedRecords(db, workspace, viewer),
  };
}

/** Relations leave the archive as IDs: a card link, the session, and location and faction titles resolved to their records. */
function archivedRecords(db: Database, workspace: StoredWorkspace, viewer: AccountId) {
  const records = projectedRecords(db, workspace, viewer);
  const targets = { location: 'locations', faction: 'factions' } as const;
  return records.map((record) => {
    const relations: Record<string, string> = {};
    if (record.values?.related) relations.related = record.values.related;
    if (record.session && workspace.materials.some((item) => item.id === record.session))
      relations.session = record.session;
    for (const [property, database] of Object.entries(targets)) {
      const title = record.values?.[property];
      const target = records.find((entry) => entry.database === database && entry.title === title);
      if (target) relations[property] = target.id;
    }
    return { id: record.id, title: record.title, database: record.database, relations };
  });
}

export function workspaceProjection(
  db: Database,
  workspace: StoredWorkspace,
  viewer: AccountId,
): WorkspaceSettings {
  const owner = isWorkspaceOwner(workspace, viewer);
  const members = (Object.keys(workspace.memberships) as AccountId[])
    .filter((id) => !workspace.memberships[id]?.revoked)
    .sort((a, b) => (workspace.memberships[a]?.role === 'owner' ? -1 : workspace.memberships[b]?.role === 'owner' ? 1 : 0))
    .map((id) => ({
      id,
      name: id === 'boris' ? 'Борис' : accounts[id].name,
      role: workspace.memberships[id]!.role,
      you: id === viewer,
    }));
  const memberEmails: string[] = members.map((member) => accounts[member.id as AccountId].email);
  const sources = sourceState(db, workspace);
  const settings = workspace.fileSettings ?? {};
  return {
    name: workspace.name,
    description: workspace.description ?? '',
    owner: accounts[(members.find((member) => member.role === 'owner')?.id ?? 'owner') as AccountId].name,
    canEdit: owner,
    module: workspace.template === 'ttrpg',
    members,
    invitations: owner
      ? Object.entries(db.invites)
          .filter(
            ([, invite]) =>
              invite.workspaceId === workspace.id &&
              invite.status === 'pending' &&
              invite.listed &&
              Date.now() < invite.expiresAt &&
              !memberEmails.includes(invite.email),
          )
          .map(([token, invite]) => ({ token, email: invite.email }))
      : undefined,
    files: {
      access: settings.default ?? (settings.access === 'private' ? 'owner' : 'read'),
      folders: settings.showEmptyFolders === false ? 'hide' : 'creators',
    },
    sources: sources.added.map((id) => {
      const source = sourceCatalog.find((item) => item.id === id)!;
      return { ...source, version: sources.versions[id] ?? source.versions[0] };
    }),
    available: owner
      ? sourceCatalog
          .filter((item) => !sources.added.includes(item.id))
          .map((item) => ({ ...item, version: item.versions[0] }))
      : [],
    reference: { enabled: referenceEnabled(db, workspace) },
    export: owner ? exportProjection(db, workspace) : undefined,
  };
}
