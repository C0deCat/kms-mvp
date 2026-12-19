import type { AccountId, FragmentComment, Material, Note, WorkspaceTemplate } from '@kms/contracts';

export const accounts = {
  owner: { id: 'owner', name: 'Вика', email: 'vika@example.com' },
  boris: { id: 'boris', name: 'Борис Ким', email: 'boris.kim@example.com' },
  anya: { id: 'anya', name: 'Аня', email: 'anya@example.com' },
  wrong: { id: 'wrong', name: 'Борис Ким', email: 'b.kim@work.example' },
  oleg: { id: 'oleg', name: 'Олег', email: 'oleg@example.com' },
} as const;

import type { FileState } from './files';
import type { NotesState } from './notes';
import type { BoardsState } from './boards';
import type { SettingsState } from './settings';
import type { ImportState } from './imports';

type StoredMaterial = Material & { ownerOnly?: boolean };
type Membership = {
  canCreateFolders?: boolean;
  role: 'owner' | 'member';
  welcome?: boolean;
  created?: boolean;
  dismissed?: boolean;
  revoked?: boolean;
};
export type StoredWorkspace = {
  defaultHome?: import('@kms/contracts').Workspace['defaultHome'];
  id: string;
  name: string;
  template: WorkspaceTemplate;
  established: boolean;
  description?: string;
  fileSettings?: {
    access?: 'private' | 'read';
    default?: 'read' | 'edit' | 'owner';
    showEmptyFolders?: boolean;
  };
  materials: StoredMaterial[];
  memberships: Partial<Record<AccountId, Membership>>;
};

type StoredInvite = {
  workspaceId: string;
  email: string;
  expiresAt: number;
  status: 'pending' | 'accepted' | 'cancelled' | 'declined';
  /** Sent from Settings › Участники, so it is listed there while pending. */
  listed?: boolean;
};
import type { QueuedUpload } from '../files/uploads';

export type Database = NotesState &
  FileState &
  BoardsState &
  SettingsState &
  ImportState & {
    uploads?: Record<string, QueuedUpload>;
    workspaces: Record<string, StoredWorkspace>;
    invites: Record<string, StoredInvite>;
    pages: Record<string, string>;
    createRequests: Record<string, string>;
    failedCreates: AccountId[];
    recordEdits?: Record<
      string,
      Record<string, Pick<Note['records'][number], 'title' | 'values' | 'body' | 'choices'>>
    >;
    pdfComments?: Record<string, (FragmentComment & { account: AccountId })[]>;
    failedPdfComments?: string[];
  };

const fileLibrary: StoredMaterial = {
  id: 'files',
  title: 'Все файлы',
  category: 'files',
  icon: 'files',
  count: 0,
};
const rules: StoredMaterial = {
  id: 'rules',
  title: 'Правила',
  category: 'pages',
  icon: 'page',
};
const databases: StoredMaterial[] = [
  ['npc', 'НПС'],
  ['locations', 'Локации'],
  ['factions', 'Фракции'],
  ['sessions', 'Сессии'],
  ['encounters', 'Случайные встречи'],
].map(([id, title]) => ({
  id,
  title,
  category: 'databases',
  icon: 'database',
  count: 0,
}));

export function initialMaterials(template: WorkspaceTemplate): StoredMaterial[] {
  const rulesFolder: StoredMaterial = {
    id: 'rules-files',
    title: 'Правила',
    category: 'files',
    icon: 'folder',
    count: 0,
  };
  return template === 'blank' ? [fileLibrary] : [rules, ...databases, fileLibrary, rulesFolder];
}

const campaign: StoredMaterial[] = [
  { id: 'world', title: 'Мир Вейрмута', category: 'pages', icon: 'page' },
  {
    id: 'lower-city',
    title: 'Нижний город',
    category: 'pages',
    icon: 'page',
    indent: true,
  },
  {
    id: 'guilds',
    title: 'Гильдии и ордена',
    category: 'pages',
    icon: 'page',
    indent: true,
  },
  {
    id: 'players',
    title: 'Персонажи игроков',
    category: 'pages',
    icon: 'page',
  },
  {
    id: 'chronicle',
    title: 'Хроника кампании',
    category: 'pages',
    icon: 'page',
  },
  rules,
  {
    id: 'house-rules',
    title: 'Домашние правила',
    category: 'pages',
    icon: 'page',
    indent: true,
  },
  ...databases.map((entry, index) => ({
    ...entry,
    count: [48, 31, 8, 14, 9][index],
  })),
  { id: 'gm-npc', title: 'НПС мастера', category: 'databases', icon: 'database', ownerOnly: true },
  {
    id: 'gm',
    title: 'Сессия 14 · экран мастера',
    category: 'boards',
    icon: 'lock',
  },
  { id: 'map', title: 'Карта региона', category: 'boards', icon: 'board' },
  { ...fileLibrary, count: 126 },
  {
    id: 'rules-files',
    title: 'Правила',
    category: 'files',
    icon: 'folder',
    count: 18,
  },
  {
    id: 'audio',
    title: 'Аудиозаписи',
    category: 'files',
    icon: 'folder',
    count: 13,
    ownerOnly: true,
  },
  {
    id: 'session-14',
    title: 'Сессия 14 · Затопленный архив',
    sessionDate: '2026-11-30',
    sessionStatus: 'Запланирована',
    sessionValues: { location: 'Северная переправа', participants: 'Вика, Борис, Аня' },
    category: 'pages',
    icon: 'page',
  },
];

export function seed(): Database {
  const invite: StoredInvite = {
    workspaceId: 'campaign',
    email: accounts.boris.email,
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
    status: 'pending',
  };
  return {
    workspaces: {
      campaign: {
        id: 'campaign',
        name: 'Пепел Вейрмута',
        description: 'Страницы игры, правила и записи сессий.',
        template: 'ttrpg',
        established: true,
        materials: campaign,
        memberships: { owner: { role: 'owner' } },
      },
      'one-shots': {
        id: 'one-shots',
        name: 'Заметки по ваншотам',
        template: 'blank',
        established: false,
        materials: [
          fileLibrary,
          { id: 'plot', title: 'Схема сюжета', category: 'boards', icon: 'board' },
        ],
        memberships: { owner: { role: 'owner' } },
      },
      chronicles: {
        id: 'chronicles',
        name: 'Хроники Тальмара',
        template: 'blank',
        established: false,
        materials: [
          {
            id: 'chronicle',
            title: 'Хроника кампании',
            category: 'pages',
            icon: 'page',
          },
          fileLibrary,
        ],
        memberships: { boris: { role: 'member', welcome: true } },
      },
      private: {
        id: 'private',
        name: 'Закрытый архив',
        template: 'blank',
        established: false,
        materials: [],
        memberships: { owner: { role: 'owner' } },
      },
    },
    invites: {
      campaign: invite,
      expiry: { ...invite, expiresAt: Date.parse('2026-12-09T10:00:00Z') },
      cancelled: { ...invite, status: 'cancelled' },
    },
    pages: {
      'campaign/chronicle': 'Отряд добрался до Соляных ворот к закату.',
      'chronicles/chronicle': 'Первая запись хроники Тальмара.',
    },
    createRequests: {},
    failedCreates: [],
    pdfComments: {},
    failedPdfComments: [],
  };
}
