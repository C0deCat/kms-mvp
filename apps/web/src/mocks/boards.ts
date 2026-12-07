import {
  parseDice,
  type AccountId,
  type Board,
  type BoardItem,
  type BoardItemInput,
  type BoardLevel,
  type ChatMessage,
  type DiceRoll,
} from '@kms/contracts';
import { coastMap } from './coast-map';
import { canReadBook, demoBooks } from './discovery';
import {
  canOpen,
  canReadAttachment,
  isWorkspaceOwner,
  noteProjection,
  projectedRecords,
  readNote,
} from './notes';
import { accounts, type Database, type StoredWorkspace } from './seed';

// Boards (ADR 0048), their chat and the dice extension (ADR 0049, ADR 0052), and dice blocks (ADR 0050).

export type StoredItem = BoardItemInput & { author?: string; title?: string; label?: string };
export type StoredBoard = {
  title: string;
  creator: AccountId;
  session?: string;
  general: BoardLevel;
  grants: Partial<Record<AccountId, BoardLevel>>;
  items: StoredItem[];
};
type StoredMessage = ChatMessage & { account?: AccountId; requestId?: string };

export type BoardsState = {
  boards?: Record<string, StoredBoard>;
  chats?: Record<string, StoredMessage[]>;
  dicePins?: Record<string, boolean>;
  diceRolls?: Record<string, DiceRoll[]>;
};

const key = (workspace: StoredWorkspace, id: string) => workspace.id + '/' + id;

function at(hours: number, minutes: number, daysAgo = 0) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hours, minutes, 0, 0);
  return date.getTime();
}

const gmItems: StoredItem[] = [
  { id: 'title', kind: 'text', x: 90, y: 24, w: 600, text: 'Сессия 14 · Северная переправа' },
  {
    id: 'scene-1',
    kind: 'note',
    x: 90,
    y: 72,
    w: 260,
    h: 122,
    tone: 'amber',
    text: 'Сцена 1. Смотритель у сторожки ждёт письмо до заката.',
    author: 'Вика',
  },
  {
    id: 'arrow-ilmar',
    kind: 'arrow',
    x: 352,
    y: 132,
    x2: 394,
    y2: 132,
    label: 'Стрелка от сцены 1 к карточке Илмара',
  },
  {
    id: 'ilmar',
    kind: 'page',
    x: 400,
    y: 72,
    w: 300,
    target: 'record:npc-ilmar',
    text: 'Смотритель моста. Союзник, ждёт ответ на письмо.',
  },
  { id: 'coast', kind: 'image', x: 90, y: 218, w: 260, target: 'file:coast-map' },
  {
    id: 'grappled',
    kind: 'page',
    x: 400,
    y: 218,
    w: 300,
    target: 'pdf:rest:361',
    title: 'Захват (Grappled)',
    text: 'Скорость схваченного существа становится 0.',
  },
  {
    id: 'insight',
    kind: 'note',
    x: 400,
    y: 352,
    w: 300,
    h: 84,
    tone: 'moss',
    text: 'КС 13 на Проницательность — смотритель лжёт про ход.',
    author: 'Вика',
  },
  {
    id: 'bridge',
    kind: 'shape',
    x: 90,
    y: 440,
    w: 130,
    h: 76,
    text: 'Мост закрыт до рассвета',
    shape: 'rect',
  },
  {
    id: 'arrow-passage',
    kind: 'arrow',
    x: 222,
    y: 478,
    x2: 256,
    y2: 478,
    label: 'Стрелка от моста к тайному ходу',
  },
  {
    id: 'passage',
    kind: 'shape',
    x: 262,
    y: 440,
    w: 104,
    h: 76,
    text: 'Тайный ход',
    shape: 'ellipse',
  },
  {
    id: 'seal',
    kind: 'note',
    x: 400,
    y: 456,
    w: 300,
    h: 76,
    tone: 'sky',
    text: 'Если отряд покажет печать — Илмар просит отнести ответ гильдии.',
  },
];

const mapItems: StoredItem[] = [
  { id: 'title', kind: 'text', x: 90, y: 24, w: 600, text: 'Побережье · что знает отряд' },
  { id: 'coast', kind: 'image', x: 90, y: 72, w: 300, target: 'file:coast-map' },
  {
    id: 'weirmouth',
    kind: 'page',
    x: 420,
    y: 72,
    w: 280,
    target: 'world',
    title: 'Вейрмут',
    text: 'Портовый город гильдий.',
  },
  { id: 'ilmar', kind: 'page', x: 420, y: 206, w: 280, target: 'record:npc-ilmar', text: 'Смотритель моста.' },
  { id: 'watch', kind: 'page', x: 420, y: 340, w: 280, target: 'record:npc-watch', text: 'Видели у моста ночью.' },
  {
    id: 'meeting',
    kind: 'note',
    x: 90,
    y: 330,
    w: 300,
    h: 100,
    tone: 'sky',
    text: 'Встреча у сторожки на закате. Возьмите письмо из Вейрмута.',
    author: 'Вика',
  },
];

const plotItems: StoredItem[] = [
  { id: 'title', kind: 'text', x: 96, y: 28, w: 300, text: 'Маяк Отлива' },
  { id: 'start', kind: 'note', x: 96, y: 84, w: 220, h: 110, tone: 'amber', text: 'Завязка: маяк погас.', author: 'Вика' },
  { id: 'arrow', kind: 'arrow', x: 316, y: 140, x2: 386, y2: 140 },
  {
    id: 'keeper',
    kind: 'note',
    x: 396,
    y: 84,
    w: 220,
    h: 110,
    tone: 'sky',
    text: 'Смотритель исчез три дня назад.',
    author: 'Аня',
  },
];

function seedChat(workspace: string, id: string): StoredMessage[] {
  const owner = accounts.owner.name;
  if (workspace === 'campaign' && id === 'gm')
    return [
      { id: 'gm-1', kind: 'event', author: owner, at: at(21, 5, 1), text: 'Вика создала доску' },
      { id: 'gm-2', kind: 'text', author: owner, account: 'owner', at: at(19, 2), text: 'Напомнить себе: Олег опаздывает к началу.' },
      { id: 'gm-3', kind: 'roll', author: owner, account: 'owner', at: at(19, 31), label: 'Хиты Илмара', expression: '4d8+8', dice: [6, 3, 8, 5], modifier: 8, total: 30 },
      { id: 'gm-4', kind: 'roll', author: owner, account: 'owner', at: at(19, 42), label: 'Проницательность смотрителя', expression: '1d20+3', dice: [11], modifier: 3, total: 14 },
    ];
  if (workspace === 'campaign' && id === 'map')
    return [
      { id: 'map-1', kind: 'event', author: owner, at: at(18, 50), text: 'Вика открыла доску группе' },
      { id: 'map-2', kind: 'text', author: owner, account: 'owner', at: at(19, 5), text: 'Карта и известные места — здесь. Броски на скрытность пишите в чат.' },
      { id: 'map-3', kind: 'roll', author: 'Борис', account: 'boris', at: at(19, 12), label: 'Скрытность', expression: '1d20+6', dice: [9], modifier: 6, total: 15 },
      { id: 'map-4', kind: 'text', author: 'Олег', account: 'oleg', at: at(19, 13), text: 'Я страхую с берега.' },
      { id: 'map-5', kind: 'roll', author: 'Олег', account: 'oleg', at: at(19, 14), label: 'Внимательность', expression: '1d20+2', dice: [18], modifier: 2, total: 20 },
    ];
  if (workspace === 'one-shots' && id === 'plot')
    return [
      { id: 'plot-1', kind: 'text', author: owner, account: 'owner', at: at(10, 12), text: 'Сюда складываю идеи для ваншота «Маяк».' },
      { id: 'plot-2', kind: 'text', author: 'Аня', account: 'anya', at: at(10, 20), text: 'Добавила две ссылки на референсы.' },
    ];
  return [];
}

function seedBoard(workspace: StoredWorkspace, id: string): StoredBoard | undefined {
  if (workspace.id === 'campaign' && id === 'gm')
    return { title: 'Сессия 14 · экран мастера', creator: 'owner', session: 'session-14', general: 'none', grants: {}, items: gmItems };
  if (workspace.id === 'campaign' && id === 'map')
    return { title: 'Карта региона', creator: 'owner', general: 'read', grants: { anya: 'edit' }, items: mapItems };
  if (workspace.id === 'one-shots' && id === 'plot')
    return { title: 'Схема сюжета', creator: 'owner', general: 'edit', grants: {}, items: plotItems };
  return undefined;
}

export function readBoard(db: Database, workspace: StoredWorkspace, id: string) {
  const boards = (db.boards ??= {});
  const entry = workspace.materials.find((item) => item.id === id && item.category === 'boards');
  if (!entry) return undefined;
  return (boards[key(workspace, id)] ??= seedBoard(workspace, id) ?? {
    title: entry.title,
    creator: 'owner',
    general: 'none',
    grants: {},
    items: [],
  });
}

export function boardLevel(workspace: StoredWorkspace, board: StoredBoard, viewer: AccountId): BoardLevel {
  const membership = workspace.memberships[viewer];
  if (!membership || membership.revoked) return 'none';
  if (board.creator === viewer) return 'edit';
  return board.grants[viewer] ?? board.general;
}

export function canOpenBoard(db: Database, workspace: StoredWorkspace, id: string, viewer: AccountId) {
  const board = readBoard(db, workspace, id);
  return !!board && boardLevel(workspace, board, viewer) !== 'none';
}

/** Boards keep their lock in the navigation while only the creator can open them. */
export function boardIcon(db: Database, workspace: StoredWorkspace, id: string) {
  const board = readBoard(db, workspace, id);
  return board && board.general === 'none' && !Object.values(board.grants).some((level) => level !== 'none')
    ? 'lock'
    : 'board';
}

const databaseTitles: Record<string, string> = {
  npc: 'НПС',
  locations: 'Локации',
  factions: 'Фракции',
  sessions: 'Сессии',
  encounters: 'Случайные встречи',
};

function hidden(item: StoredItem): BoardItem {
  return { id: item.id, kind: 'hidden', x: item.x, y: item.y, w: item.w, h: item.h };
}

/** Every preview is checked against the viewer's access on every load (S09-B3). */
export function projectItem(db: Database, workspace: StoredWorkspace, item: StoredItem, viewer: AccountId): BoardItem {
  const { title: storedTitle, label, ...base } = item;
  const target = item.target ?? '';
  if (item.kind === 'image') {
    const file = db.files?.[target.slice('file:'.length)];
    if (!target.startsWith('file:') || !canReadAttachment(workspace, file, viewer, db)) return hidden(item);
    return { ...base, src: file?.src ?? coastMap, alt: file?.alt ?? file?.name, caption: file?.name, text: undefined };
  }
  if (item.kind !== 'page') return { ...base, text: item.text, ...(label ? { caption: label } : {}) };
  if (target.startsWith('record:')) {
    const record = projectedRecords(db, workspace, viewer).find((entry) => entry.id === target.slice(7));
    if (!record) return hidden(item);
    return {
      ...base,
      text: undefined,
      title: record.title,
      kindLabel: 'Запись · ' + (databaseTitles[record.database] ?? record.database),
      icon: 'card',
      excerpt: item.text ?? record.body,
    };
  }
  if (target.startsWith('pdf:')) {
    const [, book, page] = target.split(':');
    if (!canReadBook(workspace.id, book, isWorkspaceOwner(workspace, viewer))) return hidden(item);
    return {
      ...base,
      text: undefined,
      title: storedTitle ?? demoBooks[book as keyof typeof demoBooks]?.title,
      kindLabel: 'Фрагмент PDF · PHB 2024 с. ' + page,
      icon: 'pdf',
      excerpt: item.text,
    };
  }
  if (target.startsWith('file:')) {
    const file = db.files?.[target.slice(5)];
    if (!canReadAttachment(workspace, file, viewer, db)) return hidden(item);
    return { ...base, text: undefined, title: file?.name, kindLabel: 'Файл', icon: 'file', excerpt: item.text };
  }
  const entry = workspace.materials.find((material) => material.id === target);
  if (!entry || !canOpen(db, workspace, target, viewer)) return hidden(item);
  // The excerpt comes from the viewer's projection, so a restricted block never reaches a preview.
  const note =
    entry.category === 'pages' ? noteProjection(db, workspace, target, viewer, false, false) : undefined;
  const firstText = note?.blocks.find((block) => block.kind === 'text' && block.text)?.text;
  return {
    ...base,
    text: undefined,
    title: entry.title,
    kindLabel: entry.category === 'databases' ? 'База' : entry.category === 'boards' ? 'Доска' : 'Страница',
    icon: entry.category === 'databases' ? 'database' : entry.category === 'boards' ? 'board' : 'page',
    excerpt: item.text ?? firstText,
  };
}

function memberName(id: AccountId) {
  return accounts[id].name;
}

export function boardProjection(
  db: Database,
  workspace: StoredWorkspace,
  id: string,
  viewer: AccountId,
  created = false,
): Board | undefined {
  const board = readBoard(db, workspace, id);
  if (!board) return undefined;
  const level = boardLevel(workspace, board, viewer);
  if (level === 'none') return undefined;
  const people = (Object.keys(workspace.memberships) as AccountId[]).filter(
    (member) => !workspace.memberships[member]?.revoked,
  );
  const members = people
    .map((member) => ({
      id: member,
      name: memberName(member),
      level: boardLevel(workspace, board, member),
      owner: board.creator === member || undefined,
      creator: board.creator === member || undefined,
    }))
    .filter((member) => member.creator || board.grants[member.id as AccountId]);
  const audience = people.filter((member) => boardLevel(workspace, board, member) !== 'none').map(memberName);
  const sessionEntry = board.session
    ? workspace.materials.find((item) => item.id === board.session)
    : undefined;
  const canManage = board.creator === viewer;
  return {
    id,
    title: board.title,
    session:
      sessionEntry && canOpen(db, workspace, sessionEntry.id, viewer)
        ? { id: sessionEntry.id, title: sessionEntry.title }
        : undefined,
    private: audience.length <= 1,
    general: board.general,
    members: canManage ? members : [],
    audience,
    canEdit: level === 'edit',
    canManage,
    module: workspace.template === 'ttrpg',
    items: board.items.map((item) => projectItem(db, workspace, item, viewer)),
    created: created || undefined,
  };
}

/** A save replaces the editor's items. Hidden previews the editor cannot see stay as they were. */
export function saveItems(db: Database, workspace: StoredWorkspace, id: string, viewer: AccountId, items: BoardItemInput[]) {
  const board = readBoard(db, workspace, id)!;
  const before = new Map(board.items.map((item) => [item.id, item]));
  const visible = new Set(
    board.items.filter((item) => projectItem(db, workspace, item, viewer).kind !== 'hidden').map((item) => item.id),
  );
  const kept = board.items.filter((item) => !visible.has(item.id) && !items.some((next) => next.id === item.id));
  board.items = [
    ...kept,
    ...items.map((item) => {
      const prior = before.get(item.id);
      if (prior && !visible.has(item.id)) return { ...prior, x: item.x, y: item.y, w: item.w, h: item.h };
      return {
        ...item,
        author: prior?.author ?? (item.kind === 'note' ? memberName(viewer) : undefined),
        title: prior?.target === item.target ? prior?.title : undefined,
        label: prior?.label,
      };
    }),
  ];
}

export function chatFor(db: Database, workspace: StoredWorkspace, id: string) {
  return ((db.chats ??= {})[key(workspace, id)] ??= seedChat(workspace.id, id));
}

export function publicMessage({ account: _account, requestId: _request, ...message }: StoredMessage, viewer: AccountId): ChatMessage {
  return { ...message, authorId: _account === viewer ? viewer : _account };
}

export function rollDice(expression: string) {
  const parsed = parseDice(expression);
  if (!parsed) return null;
  const dice = Array.from({ length: parsed.count }, () => 1 + Math.floor(Math.random() * parsed.sides));
  const total = dice.reduce((sum, value) => sum + value, parsed.modifier);
  if (!Number.isSafeInteger(total)) return null;
  return { expression: parsed.expression, dice, modifier: parsed.modifier, total };
}

export function postMessage(
  db: Database,
  workspace: StoredWorkspace,
  id: string,
  viewer: AccountId,
  input: { kind: 'text'; text: string; requestId: string } | { kind: 'roll'; expression: string; requestId: string },
): StoredMessage | 'invalid' {
  const chat = chatFor(db, workspace, id);
  const prior = chat.find((message) => message.account === viewer && message.requestId === input.requestId);
  if (prior) return prior;
  const base = {
    id: crypto.randomUUID(),
    author: memberName(viewer),
    account: viewer,
    at: Date.now(),
    requestId: input.requestId,
  };
  if (input.kind === 'text') {
    const message: StoredMessage = { ...base, kind: 'text', text: input.text.trim() };
    chat.push(message);
    return message;
  }
  if (workspace.template !== 'ttrpg') return 'invalid';
  const result = rollDice(input.expression);
  if (!result) return 'invalid';
  const message: StoredMessage = { ...base, kind: 'roll', ...result };
  chat.push(message);
  return message;
}

export function pinKey(workspace: StoredWorkspace, viewer: AccountId) {
  return workspace.id + '/' + viewer;
}

/** Creates the session's board once, with only its creator, and links the plan's template block to it. */
export function openSessionBoard(db: Database, workspace: StoredWorkspace, session: string, viewer: AccountId) {
  const note = readNote(db, workspace, session);
  const entry = workspace.materials.find((item) => item.id === session);
  if (!entry || note.session === undefined) return undefined;
  const linked = note.blocks.find((block) => block.kind === 'board');
  const existing = linked?.target ?? (session === 'session-14' ? 'gm' : undefined);
  if (existing && readBoard(db, workspace, existing)) {
    if (linked) linked.target = existing;
    return { id: existing, created: false };
  }
  const id = 'board-' + session;
  const title = 'Сессия ' + note.session + ' · экран мастера';
  workspace.materials.push({ id, title, category: 'boards', icon: 'lock' });
  (db.boards ??= {})[key(workspace, id)] = {
    title,
    creator: viewer,
    session,
    general: 'none',
    grants: {},
    items: [],
  };
  if (linked) linked.target = id;
  return { id, created: true };
}

export function diceKey(workspace: StoredWorkspace, page: string, block: string) {
  return workspace.id + '/' + page + '/' + block;
}
