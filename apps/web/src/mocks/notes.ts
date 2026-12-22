import { aggregate, computed, invalid, modes, readable, splitValues } from '../records/properties';
import type {
  FieldResources,
  RecordProperty,
  AccountId,
  Note,
  NoteAccess,
  NoteBlock,
  NoteUpdate,
  PageGrant,
} from '@kms/contracts';
import { canOpenBoard } from './boards';
import { canReadBook } from './discovery';
import { effectiveFileAccess, type StoredFile } from './files';
import { accounts, type Database, type StoredWorkspace } from './seed';
import { serviceMode } from '../service';

/**
 * Seed text that only the PW4 search corpus and service mode use. The prototype keeps «Нижний город»
 * empty, because S03-S12 opens it as the empty note. The corpus builder switches this on.
 */
export const serviceSeed = { text: serviceMode };

type StoredNote = {
  owner: AccountId;
  parent?: string;
  parentReadOnly?: boolean;
  access: NoteAccess;
  grants?: Partial<Record<AccountId, PageGrant>>;
  blocks: NoteBlock[];
  session?: number;
  /** The recording this page was generated from (ADR 0085). */
  recording?: string;
  history?: NoteBlock[];
  /** Set once the page's existing child pages have been placed as blocks in its body (F-50). */
  childBlocks?: boolean;
};

export type NotesState = {
  fields?: Record<string, RecordProperty[]>;
  times?: Record<string, { created: string; edited: string }>;
  notes?: Record<string, StoredNote>;
  files?: Record<string, StoredFile>;
  deletedPages?: Record<string, AccountId[]>;
  records?: Record<string, string>;
  addedRecords?: Record<string, Note['records']>;
  npcLayouts?: Record<string, NonNullable<Note['records'][number]['choiceLayout']>>;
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
    {
      ...block('gm-board', 'Сессия ' + number + ' · экран мастера', 'board'),
      audience: 'author',
      restrictedBy: 'owner',
      ...(number === 14 ? { target: 'gm' } : {}),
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

/** The columns of databases an import or the start panel created, keyed by database id. */
function importedSchemas(db: Database, workspace: string) {
  const prefix = workspace + '/';
  const entries = Object.entries(db.importedColumns ?? {}).flatMap(([key, columns]) =>
    key.startsWith(prefix) ? [[key.slice(prefix.length), columns] as const] : [],
  );
  return entries.length ? Object.fromEntries(entries) : undefined;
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
        { ...block('child-lower-city', 'Нижний город', 'page'), target: 'lower-city' },
        {
          ...block('secret', 'Тайный ход под архивом.'),
          audience: 'author',
          restrictedBy: 'owner',
        },
        { ...block('child-guilds', 'Гильдии и ордена', 'page'), target: 'guilds' },
        {
          ...block('lower-link', 'Нижний город', 'link'),
          target: 'lower-city',
        },
      ];
    if (id === 'lower-city') {
      initial.parent = 'world';
      // PW4 scenario 1 opens this note from search and checks its text against the result card.
      if (serviceSeed.text)
        initial.blocks.push(
          block(
            'about',
            'Нижний город тянется вдоль гавани под Соляными воротами. Ночью улицы обходит стража, а в трактире «Сухой якорь» продают карты старых штолен.',
          ),
        );
    }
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
        blocks: [
          block('body', ''),
          {
            ...block('deleted-link', 'Старый причал', 'link'),
            target: 'old-dock',
          },
        ],
      });
    if (id === 'personal-note') (db.deletedPages ??= {})[workspace.id + '/old-dock'] ??= ['boris'];
  }
  return (db.notes[key] = initial);
}

export function effectiveAccess(db: Database, workspace: StoredWorkspace, id: string): NoteAccess {
  const note = readNote(db, workspace, id);
  if (note.access !== 'inherit') return note.access;
  return note.parent ? effectiveAccess(db, workspace, note.parent) : 'read';
}

export function viewerAccess(
  db: Database,
  workspace: StoredWorkspace,
  id: string,
  viewer: AccountId,
): PageGrant {
  const membership = workspace.memberships[viewer];
  if (!membership || membership.revoked) return 'private';
  const grant = explicitAccess(db, workspace, id, viewer);
  return grant === 'private' && isWorkspaceOwner(workspace, viewer) ? 'read' : grant;
}

function explicitAccess(
  db: Database,
  workspace: StoredWorkspace,
  id: string,
  viewer: AccountId,
): PageGrant {
  const note = readNote(db, workspace, id);
  if (note.owner === viewer) return 'edit';
  if (note.grants?.[viewer]) return note.grants[viewer];
  if (note.access !== 'inherit') return note.access;
  const inherited = note.parent ? explicitAccess(db, workspace, note.parent, viewer) : 'read';
  return inherited === 'edit' && note.parentReadOnly ? 'read' : inherited;
}

export function isWorkspaceOwner(workspace: StoredWorkspace, viewer: AccountId) {
  return workspace.memberships[viewer]?.role === 'owner';
}

export function canOpen(
  db: Database,
  workspace: StoredWorkspace,
  id: string,
  viewer: AccountId,
): boolean {
  if (id.startsWith('record:'))
    return projectedRecords(db, workspace, viewer).some(
      (item) => item.id === id.slice('record:'.length),
    );
  const entry = workspace.materials.find((item) => item.id === id);
  if (!entry || !workspace.memberships[viewer] || workspace.memberships[viewer]?.revoked)
    return false;
  const owner = isWorkspaceOwner(workspace, viewer);
  if (entry.category === 'boards') return canOpenBoard(db, workspace, id, viewer);
  if (entry.ownerOnly) return owner;
  if (entry.category !== 'pages' || owner) return true;
  return viewerAccess(db, workspace, id, viewer) !== 'private';
}

export function canManage(note: StoredNote, viewer: AccountId) {
  return note.owner === viewer;
}

export function visibleAudience(workspace: StoredWorkspace, item: NoteBlock, viewer: AccountId) {
  return isWorkspaceOwner(workspace, viewer) || audienceAllows(item, viewer);
}

function audienceAllows(item: NoteBlock, viewer: AccountId) {
  return !item.audience || item.restrictedBy === viewer || audienceMembers(item).includes(viewer);
}

function audienceMembers(item: NoteBlock): AccountId[] {
  return item.audienceMembers ?? (item.audience === 'member' ? ['boris'] : []);
}

function visibleDate(items: NoteBlock[]) {
  return Math.max(0, ...items.map((item) => item.editedAt ?? 0));
}

export function createChild(
  db: Database,
  workspace: StoredWorkspace,
  parent: string,
  viewer: AccountId,
  title: string,
  placement?: { block: string; after?: string },
) {
  const id = crypto.randomUUID();
  workspace.materials.push({
    id,
    title,
    category: 'pages',
    icon: 'page',
    indent: true,
  });
  (db.notes ??= {})[workspace.id + '/' + id] = {
    owner: viewer,
    parent,
    access: 'inherit',
    blocks: [block('body', '')],
  };
  // F-50: the new page is a block in its parent's body, after the block where it was created.
  const host = readNote(db, workspace, parent);
  placeChildBlocks(db, workspace, parent, host);
  if (placement && !host.blocks.some((item) => item.id === placement.block)) {
    const index = host.blocks.findIndex((item) => item.id === placement.after);
    host.blocks.splice(index < 0 ? host.blocks.length : index + 1, 0, {
      ...block(placement.block, title, 'page'),
      target: id,
    });
  } else if (!placement) host.blocks.push({ ...block('child-' + id, title, 'page'), target: id });
  return { id, title };
}

/** Places existing child pages that have no block yet at the end of the parent's body, once (F-50). */
export function placeChildBlocks(
  db: Database,
  workspace: StoredWorkspace,
  id: string,
  note: StoredNote,
) {
  if (note.childBlocks) return;
  note.childBlocks = true;
  for (const entry of workspace.materials) {
    if (entry.category !== 'pages' || entry.id === id) continue;
    if (note.blocks.some((item) => item.kind === 'page' && item.target === entry.id)) continue;
    if (readNote(db, workspace, entry.id).parent !== id) continue;
    note.blocks.push({ ...block('child-' + entry.id, entry.title, 'page'), target: entry.id });
  }
}

export function libraryFiles(db: Database, workspace: StoredWorkspace, viewer: AccountId) {
  return Object.entries(db.files ?? {})
    .filter(([, file]) => canReadAttachment(workspace, file, viewer, db))
    .map(([id, file]) => ({ id, title: file.name, kind: file.kind }));
}

export function canReadFileTarget(
  db: Database,
  workspace: StoredWorkspace,
  id: string,
  viewer: AccountId,
) {
  return id.startsWith('pdf-')
    ? canReadBook(workspace.id, id.slice(4), isWorkspaceOwner(workspace, viewer))
    : canReadAttachment(workspace, db.files?.[id], viewer, db);
}

export function canReadAttachment(
  workspace: StoredWorkspace,
  file: NonNullable<NotesState['files']>[string] | undefined,
  viewer: AccountId,
  db: Database,
) {
  return (
    !!file &&
    file.workspace === workspace.id &&
    ((file.grants?.[viewer] ?? effectiveFileAccess(db, workspace, file, viewer)) === 'read' ||
      file.owner === viewer ||
      isWorkspaceOwner(workspace, viewer))
  );
}

const records: Note['records'] = [
  {
    id: 'npc-ilmar',
    title: 'Илмар Ворс',
    database: 'npc',
    session: 'session-14',
    number: 'НПС-01',
    body: 'Илмар следит за мостом через Северную переправу.',
    values: {
      location: 'Северная переправа',
      faction: 'Гильдия паромщиков',
      sessions: '3',
      'public-sessions': '2',
      owner: 'Вика',
      disposition: 'Союзник',
      meeting: '2026-11-28',
      secret: 'Ждёт ответ на письмо',
    },
  },
  {
    id: 'npc-lena',
    title: 'Лена Край',
    database: 'npc',
    session: 'session-14',
    number: 'НПС-02',
    body: 'Выдаёт разрешения на перевозку у северных ворот.',
    values: {
      location: 'Нижний город',
      faction: 'Гильдия паромщиков',
      sessions: '2',
      owner: 'Борис',
      disposition: 'Нейтральное',
      meeting: '2026-11-28',
    },
  },
  {
    id: 'npc-sal',
    title: 'Саль Тихий',
    database: 'npc',
    session: 'session-14',
    number: 'НПС-03',
    values: {
      location: 'Вейрмут',
      faction: 'Орден Фонаря',
      sessions: '1',
      owner: 'Олег',
      disposition: 'Нейтральное',
      meeting: '2026-11-29',
    },
  },
  {
    id: 'npc-watch',
    title: 'Ночной дозорный',
    database: 'npc',
    session: 'session-14',
    number: 'НПС-04',
    values: {
      location: 'Северная переправа',
      sessions: '1',
      owner: 'Вика',
      disposition: 'Враждебное',
      meeting: '2026-11-30',
      secret: 'Знает про тайный ход',
    },
  },
  {
    id: 'location-crossing',
    title: 'Северная переправа',
    database: 'locations',
    number: 'Л-01',
    body: 'Переправа через реку к северу от города.',
  },
  { id: 'location-lower-city', title: 'Нижний город', database: 'locations', number: 'Л-02' },
  { id: 'location-weyrmouth', title: 'Вейрмут', database: 'locations', number: 'Л-03' },
  { id: 'faction-ferry', title: 'Гильдия паромщиков', database: 'factions', number: 'Ф-01' },
  { id: 'faction-lantern', title: 'Орден Фонаря', database: 'factions', number: 'Ф-02' },
  {
    id: 'encounter-letter',
    title: 'Письмо у моста',
    database: 'encounters',
    values: { weight: '3', related: 'npc-ilmar' },
  },
  {
    id: 'encounter-traders',
    title: 'Торговцы на рассвете',
    database: 'encounters',
    values: { weight: '2', related: 'location-crossing' },
  },
  {
    id: 'encounter-patrol',
    title: 'Гильдейский обход',
    database: 'encounters',
    values: { weight: '1', related: 'faction-ferry' },
  },
  {
    id: 'encounter-hidden',
    title: 'Зов архива',
    database: 'encounters',
    values: { weight: '25', related: 'npc-keeper' },
  },
  {
    id: 'gm-astrid',
    title: 'Астрид',
    database: 'gm-npc',
    session: 'session-14',
  },
  {
    id: 'npc-mara',
    title: 'Мара Вест',
    number: 'НПС-05',
    values: { location: 'Нижний город', disposition: 'Нейтральное' },
    database: 'npc',
    session: 'session-14',
  },
  {
    id: 'npc-mara-archive',
    title: 'Мара Веста',
    database: 'npc',
    session: 'session-13',
    number: 'НПС-07',
    values: { location: 'Вейрмут' },
  },
  {
    id: 'npc-garen',
    title: 'Гарен',
    database: 'npc',
    session: 'session-14',
    number: 'НПС-06',
    values: { disposition: 'Союзник' },
  },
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
function recordEditor(workspace: StoredWorkspace, id: string) {
  return workspace.id === 'campaign' && id === 'npc-lena' ? ('boris' as const) : undefined;
}

export function resourcesFor(db: Database, w: StoredWorkspace, user: AccountId): FieldResources {
  const fields = (db.fields?.[w.id] ?? []).filter(
    (p) => canOpen(db, w, p.database, user) && (!p.target || canOpen(db, w, p.target, user)),
  );
  return {
    fields: fields.filter((p) => !p.via || fields.some((f) => f.id === p.via)),
    files: libraryFiles(db, w, user),
    people: (Object.keys(w.memberships) as AccountId[])
      .filter((id) => !w.memberships[id]?.revoked)
      .map((id) => ({ id, title: accounts[id].name })),
  };
}
export function validDefinition(
  db: Database,
  w: StoredWorkspace,
  user: AccountId,
  p: RecordProperty,
) {
  const fields = resourcesFor(db, w, user).fields;
  const exists = (id?: string) =>
    w.materials.some(
      (m) => m.id === id && m.category === 'databases' && canOpen(db, w, m.id, user),
    );
  const old = fields.find((f) => f.id === p.id);
  if (
    !exists(p.database) ||
    p.inverse ||
    (old &&
      (old.inverse ||
        old.type !== p.type ||
        old.database !== p.database ||
        old.target !== p.target))
  )
    return false;
  if (p.type === 'relation')
    return (
      exists(p.target) &&
      (!p.field ||
        p.field === 'title' ||
        fields.some(
          (f) =>
            f.database === p.target && f.id === p.field && !['rollup', 'relation'].includes(f.type),
        ))
    );
  if (p.type !== 'rollup') return true;
  const via = fields.find(
    (f) => f.database === p.database && f.type === 'relation' && f.id === p.via,
  );
  const field = fields.find((f) => f.database === via?.target && f.id === p.field);
  return (
    !!via &&
    (p.field === 'title' || (!!field && !['rollup', 'relation'].includes(field.type))) &&
    modes(field?.type).includes(p.operation ?? '')
  );
}
export function validDelta(
  db: Database,
  w: StoredWorkspace,
  user: AccountId,
  source: string,
  values: Record<string, string> = {},
) {
  const keys = Object.keys(values).filter((k) => k.startsWith('field-'));
  if (!keys.length) return true;
  const resources = resourcesFor(db, w, user);
  const rows = projectedRecords(db, w, user);
  return keys.every((k) => {
    const p = resources.fields.find((f) => f.database === source && f.id === k);
    return p && !computed(p) && !invalid(p, values[k], resources, rows);
  });
}
export function touch(db: Database, w: StoredWorkspace, id: string, fresh = false) {
  const now = new Date().toISOString();
  const times = (db.times ??= {});
  const key = w.id + '/' + id;
  times[key] = {
    created: fresh ? now : (times[key]?.created ?? '2026-01-01T00:00:00.000Z'),
    edited: now,
  };
}
export function projectedRecords(
  db: Database,
  workspace: StoredWorkspace,
  viewer: AccountId,
): Note['records'] {
  const owner = isWorkspaceOwner(workspace, viewer);
  const allowed = [
    ...(workspace.id === 'campaign' ? records : []),
    ...(db.addedRecords?.[workspace.id] ?? []),
  ]
    .filter(
      (item) =>
        canOpen(db, workspace, item.database, viewer) &&
        (isWorkspaceOwner(workspace, viewer) ||
          !['npc-keeper', 'npc-watch', 'faction-archive', 'encounter-hidden'].includes(item.id)),
    )
    .map((item) => ({
      ...item,
      ...db.recordEdits?.[workspace.id]?.[item.id],
      title:
        db.recordEdits?.[workspace.id]?.[item.id]?.title ?? db.records?.[item.id] ?? item.title,
      values: { ...item.values, ...db.recordEdits?.[workspace.id]?.[item.id]?.values },
    }));
  const authorizedIds = new Set(allowed.map((item) => item.id));
  // Never expose a label or its position solely because the GM customized it.
  const choiceLayout = Object.fromEntries(
    Object.entries(db.npcLayouts?.[workspace.id] ?? {}).map(([key, styles]) => {
      const visible = new Set(
        allowed
          .filter(
            (row) =>
              row.database ===
              (db.fields?.[workspace.id]?.find((p) => p.id === key)?.database ?? 'npc'),
          )
          .flatMap((row) => {
            const value = row.values[key] ?? '';
            return [
              ...(row.choices?.[key] ?? []),
              ...(key === 'tags' || key.startsWith('field-') ? value.split(',') : [value]),
            ].map((v) => v.trim());
          }),
      );
      return [key, styles.filter((style) => visible.has(style.label))];
    }),
  );
  const rows = allowed.map((item) => {
    const values = { ...item.values };
    if (!owner) {
      delete values.secret;
      if (values['public-sessions']) values.sessions = values['public-sessions'];
      for (const property of Object.keys(values)) {
        if (property.startsWith('custom-')) delete values[property];
      }
    }
    delete values['public-sessions'];
    if (values.related && !authorizedIds.has(values.related)) delete values.related;
    if (values.related === undefined && item.database === 'encounters' && !owner)
      delete values.weight;
    const session =
      !item.session || owner || canOpen(db, workspace, item.session, viewer)
        ? item.session
        : undefined;
    return {
      ...item,
      choiceLayout:
        item.database === 'npc' || db.fields?.[workspace.id]?.length ? choiceLayout : undefined,
      canEdit: owner || recordEditor(workspace, item.id) === viewer,
      session,
      body: owner ? item.body : undefined,
      values,
    };
  });
  if (!db.fields?.[workspace.id]?.length) return rows;
  const resources = resourcesFor(db, workspace, viewer);
  const { fields } = resources;
  // Remove hidden references before traversing links in either direction.
  for (const row of rows) {
    for (const k of Object.keys(row.values))
      if (k.startsWith('field-') && !fields.some((p) => p.id === k)) delete row.values[k];
    for (const p of fields.filter((f) => f.database === row.database)) {
      const v = row.values[p.id];
      if (p.type === 'created' || p.type === 'edited')
        row.values[p.id] =
          db.times?.[workspace.id + '/' + row.id]?.[p.type] ?? '2026-01-01T00:00:00.000Z';
      if (p.type === 'relation' && !p.inverse)
        row.values[p.id] = splitValues(v)
          .filter((id) => authorizedIds.has(id))
          .join(',');
      if (p.type === 'files' || p.type === 'person') {
        const options = p.type === 'files' ? resources.files : resources.people;
        row.values[p.id] = splitValues(v)
          .filter((id) => options.some((a) => a.id === id))
          .join(',');
      }
    }
  }
  for (const p of fields.filter((f) => f.inverse)) {
    for (const row of rows.filter((r) => r.database === p.database))
      row.values[p.id] = rows
        .filter(
          (r) => r.database === p.target && splitValues(r.values[p.inverse!]).includes(row.id),
        )
        .map((r) => r.id)
        .join(',');
  }
  for (const p of fields.filter((f) => f.type === 'rollup')) {
    const field = fields.find((f) => f.id === p.field);
    for (const row of rows.filter((r) => r.database === p.database)) {
      const ids = splitValues(row.values[p.via!]);
      const linked = rows.filter((r) => ids.includes(r.id));
      row.values[p.id] = aggregate(
        p.operation,
        linked.map((r) => (field ? readable(field, r.values[field.id] ?? '', resources) : r.title)),
      );
    }
  }
  return rows;
}

export function visibleBlocks(
  db: Database,
  workspace: StoredWorkspace,
  note: StoredNote,
  viewer: AccountId,
) {
  return note.blocks.filter((item) => {
    if (!visibleAudience(workspace, item, viewer)) return false;
    // AI wrote these names, so a page that the member may not open is not named at all (ADR 0085).
    if (note.recording && item.target && (item.kind === 'link' || item.kind === 'text'))
      return canOpen(db, workspace, item.target, viewer);
    if (item.kind === 'card')
      return projectedRecords(db, workspace, viewer).some((row) => row.id === item.target);
    if (item.kind === 'view') return !!item.target && canOpen(db, workspace, item.target, viewer);
    // A child page block is shown only to members who may open that page, with no placeholder.
    if (item.kind === 'page') return !!item.target && canOpen(db, workspace, item.target, viewer);
    if (item.kind === 'attachment' || (item.kind === 'recording' && item.target)) {
      return !!item.target && canReadFileTarget(db, workspace, item.target, viewer);
    }
    return true;
  });
}

function publicFilter(
  group: NonNullable<NoteBlock['filter']>,
  canReadSession: (id: string) => boolean,
): NonNullable<NoteBlock['filter']> {
  return {
    ...group,
    conditions: group.conditions.map((condition) => {
      if ('conditions' in condition) return publicFilter(condition, canReadSession);
      if (
        condition.property === 'secret' ||
        condition.property.startsWith('custom-') ||
        (condition.property === 'session' && condition.value && !canReadSession(condition.value))
      ) {
        return { property: 'restricted', operator: 'это', value: '' };
      }
      return condition;
    }),
  };
}

export function recordPage(
  db: Database,
  workspace: StoredWorkspace,
  record: Note['records'][number],
) {
  const id = 'record:' + record.id;
  const key = workspace.id + '/' + id;
  const exists = !!db.notes?.[key];
  const stored = readNote(db, workspace, id);
  const editor = recordEditor(workspace, record.id);
  if (editor) (stored.grants ??= {})[editor] = 'edit';
  if (!exists) {
    const seed =
      (workspace.id === 'campaign' ? records.find(({ id }) => id === record.id) : undefined) ??
      db.addedRecords?.[workspace.id]?.find(({ id }) => id === record.id);
    const body = db.recordEdits?.[workspace.id]?.[record.id]?.body ?? record.body ?? seed?.body;
    if (body) stored.blocks = [block('body', body)];
  }
  return { id, stored };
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
  placeChildBlocks(db, workspace, id, note);
  const owner = canManage(note, viewer);
  const visible = visibleBlocks(db, workspace, note, viewer).filter(
    (item) => !pdfDenied || item.kind !== 'attachment' || !item.target?.startsWith('pdf-'),
  );
  const blocks = visible.map((item) => {
    if (item.kind === 'view' && !isWorkspaceOwner(workspace, viewer)) {
      const canReadSession = (session: string) => canOpen(db, workspace, session, viewer);
      const source = item.source && canReadSession(item.source) ? item.source : undefined;
      const filter = item.filter
        ? publicFilter(item.filter, canReadSession)
        : item.source && !source
          ? {
              operator: 'И' as const,
              conditions: [{ property: 'restricted', operator: 'это' as const, value: '' }],
            }
          : undefined;
      return { ...item, source, filter };
    }
    if (item.kind === 'page')
      return {
        ...item,
        text: workspace.materials.find((entry) => entry.id === item.target)?.title ?? item.text,
      };
    if (item.kind === 'board')
      return item.target && canOpen(db, workspace, item.target, viewer)
        ? item
        : { ...item, target: undefined };
    if (item.kind === 'dice')
      return { ...item, rolls: db.diceRolls?.[workspace.id + '/' + id + '/' + item.id] ?? [] };
    if (item.kind === 'link' && item.target && !canOpen(db, workspace, item.target, viewer)) {
      const deletedFor = db.deletedPages?.[workspace.id + '/' + item.target];
      return {
        ...item,
        target: undefined,
        deleted: deletedFor?.includes(viewer) || undefined,
      };
    }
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
        region: undefined,
        unavailable: true,
      };
    if (
      item.kind === 'attachment' &&
      item.target &&
      viewerAccess(db, workspace, id, viewer) === 'edit'
    ) {
      const target = item.target;
      const fileHiddenFor = (Object.keys(workspace.memberships) as AccountId[])
        .filter(
          (member) =>
            canOpen(db, workspace, id, member) && !canReadFileTarget(db, workspace, target, member),
        )
        .map((member) => accounts[member].name);
      item = { ...item, fileHiddenFor };
    }
    if (!item.audience) return item;
    const names = [...new Set([item.restrictedBy, ...audienceMembers(item)])]
      .filter((member): member is AccountId => !!member && canOpen(db, workspace, id, member))
      .map((member) => accounts[member].name);
    return {
      ...item,
      audienceLabel: names.join(', '),
      audienceMembers: audienceMembers(item),
      readOnly: !audienceAllows(item, viewer) || undefined,
    };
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
    canEdit: viewerAccess(db, workspace, id, viewer) === 'edit',
    canManage: owner,
    members:
      viewerAccess(db, workspace, id, viewer) === 'edit'
        ? (Object.keys(workspace.memberships) as AccountId[])
            .filter((member) => !workspace.memberships[member]?.revoked)
            .map((member) => ({
              id: member,
              name: accounts[member].name,
              access: viewerAccess(db, workspace, id, member),
              grant: owner ? note.grants?.[member] : undefined,
              fixed: canManage(note, member) || isWorkspaceOwner(workspace, member),
              workspaceOwner: isWorkspaceOwner(workspace, member),
            }))
        : [],
    updated: visibleDate(visible),
    session: note.session,
    generated: note.recording
      ? {
          recording: canReadAttachment(workspace, db.files?.[note.recording], viewer, db)
            ? { id: note.recording, title: db.files![note.recording].name }
            : undefined,
        }
      : undefined,
    records: projectedRecords(db, workspace, viewer),
    resources: workspace.materials.some((m) => m.id === id && m.category === 'databases')
      ? resourcesFor(db, workspace, viewer)
      : undefined,
    schemas: importedSchemas(db, workspace.id),
    children: materials.flatMap((entry) => {
      const child = readNote(db, workspace, entry.id);
      return child.parent === id
        ? [
            {
              ...entry,
              updated: visibleDate(visibleBlocks(db, workspace, child, viewer)),
            },
          ]
        : [];
    }),
    backlinks: materials
      .flatMap((entry) => {
        const link = visibleBlocks(db, workspace, readNote(db, workspace, entry.id), viewer).find(
          (item) =>
            (item.kind === 'link' && item.target === id) ||
            (id.startsWith('record:') &&
              item.kind === 'card' &&
              item.target === id.slice('record:'.length)),
        );
        return link
          ? [{ id: entry.id, title: entry.title, context: link.text || entry.title }]
          : [];
      })
      .concat(
        Object.entries(db.files ?? {}).flatMap(([fileId, file]) =>
          file.pages?.includes(id) && canReadAttachment(workspace, file, viewer, db)
            ? [{ id: 'file:' + fileId, title: file.name, context: 'Файл из библиотеки' }]
            : [],
        ),
      ),
  };
}

const same = (a: NoteBlock, b: NoteBlock) =>
  a.kind === b.kind &&
  a.text === b.text &&
  a.audience === b.audience &&
  JSON.stringify(audienceMembers(a)) === JSON.stringify(audienceMembers(b)) &&
  a.target === b.target &&
  a.source === b.source &&
  JSON.stringify(a.filter) === JSON.stringify(b.filter) &&
  a.page === b.page &&
  JSON.stringify(a.region) === JSON.stringify(b.region) &&
  a.sourceKind === b.sourceKind &&
  a.replaces === b.replaces;

export function mergeNote(
  db: Database,
  workspace: StoredWorkspace,
  note: StoredNote,
  id: string,
  viewer: AccountId,
  update: NoteUpdate,
) {
  const visible = new Set(
    visibleBlocks(db, workspace, note, viewer)
      .filter((item) => audienceAllows(item, viewer))
      .map((item) => item.id),
  );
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
    if (stored?.kind === 'view' && !isWorkspaceOwner(workspace, viewer))
      item.filter = stored.filter;
    if (stored?.unavailable || proposed.unavailable) {
      item.target = stored?.target;
      item.source = stored?.source;
      item.page = stored?.page;
      item.region = stored?.region;
    }
    if (stored?.kind === 'board' || proposed.kind === 'board') item.target = stored?.target;
    delete item.rolls;
    delete item.unavailable;
    delete item.audienceLabel;
    delete item.fileHiddenFor;
    delete item.readOnly;
    delete item.copiedFrom;
    const source = proposed.copiedFrom;
    if (source && !stored) {
      if (!canOpen(db, workspace, source.page, viewer)) continue;
      const original =
        visibleBlocks(db, workspace, readNote(db, workspace, source.page), viewer).find(
          (block) => block.id === source.block,
        ) ?? (source.page === id ? next.get(source.block) : undefined);
      if (!original || !audienceAllows(original, viewer)) continue;
      item.audience = original.audience;
      item.audienceMembers = audienceMembers(original);
      item.restrictedBy = original.restrictedBy;
    }
    delete item.deleted;
    if (stored && before?.target === undefined && proposed.target === undefined)
      item.target = stored.target;
    if (stored && !canManage(note, viewer) && stored.restrictedBy !== viewer) {
      item.audience = stored.audience;
      item.audienceMembers = stored.audienceMembers;
    } else {
      item.audienceMembers = item.audience
        ? [...new Set(audienceMembers(item))].filter(
            (member) => viewerAccess(db, workspace, id, member) !== 'private',
          )
        : undefined;
    }
    item.restrictedBy = item.audience
      ? (stored?.restrictedBy ?? (source ? item.restrictedBy : undefined) ?? viewer)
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

export function createSession(
  db: Database,
  workspace: StoredWorkspace,
  viewer: AccountId,
  options: {
    blank?: boolean;
    introduction?: string;
    date?: string;
    status?: string;
    values?: Record<string, string>;
    copyId?: string;
  } = {},
) {
  const number =
    Math.max(
      13,
      ...workspace.materials.map((entry) =>
        entry.category === 'pages' ? (readNote(db, workspace, entry.id).session ?? 0) : 0,
      ),
    ) + 1;
  const id = 'session-' + crypto.randomUUID();
  const title = 'Сессия ' + number;
  workspace.materials.push({
    id,
    title,
    category: 'pages',
    icon: 'page',
    sessionDate: options.date,
    sessionStatus: options.status ?? 'Запланирована',
    sessionValues: options.values,
  });
  const original = options.copyId ? readNote(db, workspace, options.copyId) : undefined;
  (db.notes ??= {})[workspace.id + '/' + id] = {
    owner: viewer,
    access: 'inherit',
    session: number,
    blocks: original
      ? structuredClone(original.blocks).map((item) => ({
          ...item,
          text: item.kind === 'recording' ? 'Сессия ' + number + ' · аудиозапись' : item.text,
          source: item.kind === 'view' && item.source === options.copyId ? id : item.source,
        }))
      : options.blank
        ? []
        : [
            ...(options.introduction ? [block('template-introduction', options.introduction)] : []),
            ...outline(number, id),
          ],
  };
  return { id, title };
}
