import type { AccountId, Note, NoteAccess, NoteBlock, NoteUpdate } from '@kms/contracts';
import { accounts, type Database, type StoredWorkspace } from './seed';

type StoredNote = {
  owner: AccountId;
  parent?: string;
  access: NoteAccess;
  blocks: NoteBlock[];
  session?: number;
  history?: NoteBlock[];
};

export type NotesState = {
  notes?: Record<string, StoredNote>;
  files?: Record<
    string,
    {
      workspace: string;
      name: string;
      access: 'private' | 'read';
      owner: AccountId;
      blob: Blob;
    }
  >;
  records?: Record<string, string>;
  addedRecords?: Record<string, Note['records']>;
};

const restExcerpt =
  'Short Rest. During a short rest, adventurers can bind their wounds and check their equipment before continuing.';

function block(id: string, text: string, kind: NoteBlock['kind'] = 'text'): NoteBlock {
  return { id, text, kind };
}

export function outline(number: number, id: string) {
  return [
    {
      ...block('recording', 'Сессия ' + number + ' · аудиозапись', 'recording'),
      audience: 'author',
      restrictedBy: 'owner',
    } as NoteBlock,
    block('scenes', 'Сцены', 'heading'),
    block('scene', number === 14 ? 'Спуск в затопленный архив.' : ''),
    block('npc', 'НПС', 'heading'),
    ...(number === 14 ? [{ ...block('session-npcs', '', 'view'), target: 'npc', source: id }] : []),
    block('events', 'События', 'heading'),
    block('hooks', 'Сюжетные зацепки', 'heading'),
  ];
}

export function personalNote(workspace: StoredWorkspace) {
  if (
    workspace.id !== 'campaign' ||
    workspace.materials.some((entry) => entry.id === 'personal-note')
  )
    return;
  workspace.materials.push({
    id: 'personal-note',
    title: 'Личные заметки Бориса',
    category: 'pages',
    icon: 'lock',
    indent: true,
  });
}

export function readNote(db: Database, workspace: StoredWorkspace, id: string): StoredNote {
  db.notes ??= {};
  const key = workspace.id + '/' + id;
  if (db.notes[key]) return db.notes[key];
  const campaign = workspace.id === 'campaign';
  const owner =
    (Object.keys(workspace.memberships) as AccountId[]).find(
      (member) => workspace.memberships[member]?.role === 'owner',
    ) ?? 'boris';
  const initial: StoredNote = {
    owner,
    access: 'inherit',
    blocks: [block('body', db.pages[key] ?? '')],
  };
  if (campaign) {
    if (id === 'chronicle') initial.access = 'edit';
    if (id === 'world')
      initial.blocks = [
        block('body', 'Вейрмут стоит у моря.'),
        block('gates', 'Соляные ворота ведут в Нижний город.'),
        {
          ...block('secret', 'Тайный ход под архивом.'),
          audience: 'author',
          restrictedBy: 'owner',
        },
        {
          ...block('lower-link', 'Нижний город', 'link'),
          target: 'lower-city',
        },
      ];
    if (id === 'lower-city') initial.parent = 'world';
    if (id === 'guilds') Object.assign(initial, { parent: 'world', access: 'private' });
    if (id === 'house-rules') {
      initial.parent = 'rules';
      initial.blocks = [
        block('body', 'Короткий отдых в пути длится полчаса, если отряд остаётся на дороге.'),
        {
          ...block('rest-quote', restExcerpt, 'quote'),
          sourceKind: 'pdf',
          target: 'rest',
          source: 'PHB 2024.pdf',
          page: 181,
          replaces: true,
        },
      ];
    }
    if (id === 'session-14') Object.assign(initial, { session: 14, blocks: outline(14, id) });
    if (id === 'personal-note')
      Object.assign(initial, {
        parent: 'world',
        access: 'private',
        owner: 'boris',
      });
  }
  return (db.notes[key] = initial);
}

export function effectiveAccess(db: Database, workspace: StoredWorkspace, id: string): NoteAccess {
  const note = readNote(db, workspace, id);
  if (note.access !== 'inherit') return note.access;
  return note.parent ? effectiveAccess(db, workspace, note.parent) : 'read';
}

export function isWorkspaceOwner(workspace: StoredWorkspace, viewer: AccountId) {
  return workspace.memberships[viewer]?.role === 'owner';
}

export function canOpen(db: Database, workspace: StoredWorkspace, id: string, viewer: AccountId) {
  const entry = workspace.materials.find((item) => item.id === id);
  if (!entry || workspace.memberships[viewer]?.revoked) return false;
  const owner = isWorkspaceOwner(workspace, viewer);
  if (entry.ownerOnly) return owner;
  if (entry.category !== 'pages' || owner) return true;
  return (
    readNote(db, workspace, id).owner === viewer || effectiveAccess(db, workspace, id) !== 'private'
  );
}

export function canManage(workspace: StoredWorkspace, note: StoredNote, viewer: AccountId) {
  return isWorkspaceOwner(workspace, viewer) || note.owner === viewer;
}

export function visibleAudience(workspace: StoredWorkspace, item: NoteBlock, viewer: AccountId) {
  return (
    !item.audience ||
    isWorkspaceOwner(workspace, viewer) ||
    item.restrictedBy === viewer ||
    (item.audience === 'member' && viewer === 'boris')
  );
}

const records: Note['records'] = [
  { id: 'gm-astrid', title: 'Астрид', database: 'gm-npc', session: 'session-14' },
  {
    id: 'npc-mara',
    title: 'Мара Вест',
    database: 'npc',
    session: 'session-14',
  },
  { id: 'npc-garen', title: 'Гарен', database: 'npc', session: 'session-14' },
  {
    id: 'npc-keeper',
    title: 'Хранитель архива',
    database: 'npc',
    session: 'session-14',
  },
  {
    id: 'npc-elsewhere',
    title: 'Иона',
    database: 'npc',
    session: 'session-13',
  },
  {
    id: 'faction-archive',
    title: 'Орден архива',
    database: 'factions',
    session: 'session-14',
  },
];
export function projectedRecords(db: Database, workspace: StoredWorkspace, viewer: AccountId) {
  if (workspace.id !== 'campaign') return [];
  return [...records, ...(db.addedRecords?.[workspace.id] ?? [])]
    .filter(
      (item) =>
        canOpen(db, workspace, item.database, viewer) &&
        (isWorkspaceOwner(workspace, viewer) ||
          !['npc-keeper', 'faction-archive'].includes(item.id)),
    )
    .map((item) => ({ ...item, title: db.records?.[item.id] ?? item.title }));
}

export function visibleBlocks(
  db: Database,
  workspace: StoredWorkspace,
  note: StoredNote,
  viewer: AccountId,
) {
  return note.blocks.filter((item) => {
    if (!visibleAudience(workspace, item, viewer)) return false;
    if (item.kind === 'card')
      return projectedRecords(db, workspace, viewer).some((row) => row.id === item.target);
    if (item.kind === 'view') return !!item.target && canOpen(db, workspace, item.target, viewer);
    if (item.kind === 'attachment') {
      const file = db.files?.[item.target ?? ''];
      return (
        file &&
        file.workspace === workspace.id &&
        (file.access === 'read' || file.owner === viewer || isWorkspaceOwner(workspace, viewer))
      );
    }
    return true;
  });
}

export function noteProjection(
  db: Database,
  workspace: StoredWorkspace,
  id: string,
  viewer: AccountId,
  pdfDenied: boolean,
  referenceDenied: boolean,
): Note {
  const note = readNote(db, workspace, id);
  const owner = canManage(workspace, note, viewer);
  const visible = visibleBlocks(db, workspace, note, viewer);
  const blocks = visible.map((item) => {
    if (item.kind === 'link' && item.target && !canOpen(db, workspace, item.target, viewer))
      return { ...item, target: undefined };
    if (
      item.kind === 'quote' &&
      (item.sourceKind === 'pdf'
        ? pdfDenied || (item.target !== 'chronicle' && !isWorkspaceOwner(workspace, viewer))
        : referenceDenied)
    )
      return {
        ...item,
        target: undefined,
        source: undefined,
        page: undefined,
        unavailable: true,
      };
    return item;
  });
  const materials = workspace.materials.filter(
    (entry) => entry.category === 'pages' && canOpen(db, workspace, entry.id, viewer),
  );
  return {
    blocks,
    access: note.access,
    inherited: note.parent ? effectiveAccess(db, workspace, note.parent) : 'read',
    parent: note.parent && canOpen(db, workspace, note.parent, viewer) ? note.parent : undefined,
    owner: accounts[note.owner],
    canEdit: owner || effectiveAccess(db, workspace, id) === 'edit',
    canManage: owner,
    updated: Math.max(0, ...visible.map((item) => item.editedAt ?? 0)),
    session: note.session,
    records: projectedRecords(db, workspace, viewer),
    children: materials.filter((entry) => readNote(db, workspace, entry.id).parent === id),
    backlinks: materials.flatMap((entry) => {
      const link = visibleBlocks(db, workspace, readNote(db, workspace, entry.id), viewer).find(
        (item) => item.kind === 'link' && item.target === id,
      );
      return link ? [{ id: entry.id, title: entry.title, context: link.text }] : [];
    }),
  };
}

const same = (a: NoteBlock, b: NoteBlock) =>
  a.kind === b.kind &&
  a.text === b.text &&
  a.audience === b.audience &&
  a.target === b.target &&
  a.source === b.source &&
  a.page === b.page &&
  a.sourceKind === b.sourceKind &&
  a.replaces === b.replaces;

export function mergeNote(
  db: Database,
  workspace: StoredWorkspace,
  note: StoredNote,
  viewer: AccountId,
  update: NoteUpdate,
) {
  const visible = new Set(visibleBlocks(db, workspace, note, viewer).map((item) => item.id));
  const current = new Map(note.blocks.map((item) => [item.id, item]));
  const base = new Map(update.base.map((item) => [item.id, item]));
  const next = new Map<string, NoteBlock>();
  for (const proposed of update.blocks) {
    if (next.has(proposed.id)) continue;
    const stored = current.get(proposed.id);
    if (stored && !visible.has(stored.id)) continue;
    const before = base.get(proposed.id);
    if (stored && (!before || same(before, proposed) || (stored.editedAt ?? 0) > update.sentAt)) {
      if (before && !same(before, proposed) && !same(stored, proposed))
        (note.history ??= []).push(proposed);
      next.set(stored.id, stored);
      continue;
    }
    if (!stored && before) continue;
    const item = { ...proposed, editedAt: update.sentAt };
    if (stored?.unavailable || proposed.unavailable) {
      item.target = stored?.target;
      item.source = stored?.source;
      item.page = stored?.page;
    }
    delete item.unavailable;
    if (
      stored &&
      item.audience !== stored.audience &&
      !canManage(workspace, note, viewer) &&
      stored.restrictedBy !== viewer
    ) {
      item.audience = stored.audience;
    }
    item.restrictedBy = item.audience
      ? (stored?.restrictedBy ??
        (isWorkspaceOwner(workspace, viewer) ? proposed.restrictedBy : undefined) ??
        viewer)
      : undefined;
    if (stored && before && !same(stored, before)) (note.history ??= []).push(stored);
    next.set(item.id, item);
  }

  // A text edit based on an older snapshot should leave a concurrent reorder intact.
  const shared = (id: string) => base.has(id) && current.has(id) && next.has(id);
  const submitted = [...next.keys()];
  const previousOrder = [...base.keys()].filter(shared);
  const submittedOrder = submitted.filter(shared);
  const orderChanged = previousOrder.some((id, index) => id !== submittedOrder[index]);
  const order = orderChanged ? submitted : [...current.keys()].filter((id) => next.has(id));
  if (!orderChanged) {
    let addedAfter: string | undefined;
    for (const id of submitted) {
      if (!current.has(id)) order.splice(addedAfter ? order.indexOf(addedAfter) + 1 : 0, 0, id);
      addedAfter = id;
    }
  }
  // Preserve unprojected and concurrently inserted blocks in the slot after their predecessor.
  const retained = new Map<string | undefined, NoteBlock[]>();
  let previous: string | undefined;
  for (const item of note.blocks) {
    if (next.has(item.id)) previous = item.id;
    else if (!visible.has(item.id) || !base.has(item.id) || (item.editedAt ?? 0) > update.sentAt) {
      const slot = retained.get(previous) ?? [];
      slot.push(item);
      retained.set(previous, slot);
    }
  }
  note.blocks = [
    ...(retained.get(undefined) ?? []),
    ...order.flatMap((id) => [next.get(id)!, ...(retained.get(id) ?? [])]),
  ];
}

export function createSession(db: Database, workspace: StoredWorkspace, viewer: AccountId) {
  const number =
    Math.max(
      13,
      ...workspace.materials.map((entry) =>
        entry.category === 'pages' ? (readNote(db, workspace, entry.id).session ?? 0) : 0,
      ),
    ) + 1;
  const id = 'session-' + crypto.randomUUID();
  const title = 'Сессия ' + number;
  workspace.materials.push({ id, title, category: 'pages', icon: 'page' });
  (db.notes ??= {})[workspace.id + '/' + id] = {
    owner: viewer,
    access: 'inherit',
    session: number,
    blocks: outline(number, id),
  };
  return { id, title };
}
