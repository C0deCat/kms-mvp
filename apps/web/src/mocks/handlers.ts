import { fileChange, folderChange, helperChange, validateLibraryUpload } from '@kms/contracts';
import {
  addLibraryFile,
  canManageFolders,
  canUploadTo,
  fileProjection,
  foldersFor,
  helperFor,
  helperProjection,
  libraryProjection,
  modifyHelper,
  modifyLibraryFile,
} from './files';
import { delay, http, HttpResponse } from 'msw';
import { z } from 'zod';
import {
  accountId,
  homeLayout,
  newFragmentComment,
  createWorkspace,
  noteUpdate,
  noteSettings,
  noteRecord,
  recordProperty,
  recordValues,
  choiceStyle,
  sessionRow,
  type AccountId,
  type Material,
  type ApiFailure,
  type Invitation,
  type WorkspaceSummary,
} from '@kms/contracts';
import { parseScenario } from '../scenarios';
import {
  bookBytes,
  bookComments,
  canReadBook,
  demoBooks,
  externalHits,
  listedBooks,
  sourcePassages,
  visibleComments,
  workspaceHits,
} from './discovery';
import { resetDatabase } from './database';

const uploadChunkDelay = 250;
function dataBlob(src: string) {
  const [head, body] = src.split(',', 2);
  const type = head.slice(5).split(';')[0];
  if (head.endsWith(';base64'))
    return new Blob([Uint8Array.from(atob(body), (char) => char.charCodeAt(0))], { type });
  return new Blob([decodeURIComponent(body)], { type });
}
import { access, failure, hasAi, run, signInRequired, type Flags } from './run';
import { boardHandlers } from './board-handlers';
import { importHandlers, visibleWorkspace } from './imports';
import { settingsHandlers } from './settings-handlers';
import { boardIcon } from './boards';
import { referenceEnabled } from './settings';
import { accounts, initialMaterials, type Database, type StoredWorkspace } from './seed';

import {
  canOpen,
  canManage,
  canReadAttachment,
  createChild,
  createSession,
  libraryFiles,
  effectiveAccess,
  mergeNote,
  noteProjection,
  personalNote,
  projectedRecords,
  resourcesFor,
  validDefinition,
  validDelta,
  touch,
  recordPage,
  readNote,
  viewerAccess,
} from './notes';

function materialProjection(
  { ownerOnly: _ownerOnly, ...entry }: StoredWorkspace['materials'][number],
  owner: boolean,
) {
  const values = entry.sessionValues;
  return {
    ...entry,
    sessionValues:
      owner || !values
        ? values
        : Object.fromEntries(Object.entries(values).filter(([key]) => !key.startsWith('custom-'))),
  };
}

// Keep confirmed options with their source so projectedRecords filters them with the row.
function recordChoices(
  row: z.infer<typeof noteRecord>,
  values: Record<string, string>,
  fields: import('@kms/contracts').RecordProperty[] = [],
) {
  const keys = fields
    .filter((p) => p.database === row.database && ['select', 'multi'].includes(p.type))
    .map((f) => f.id);
  if (row.database !== 'npc' && !keys.length) return undefined;
  const choices = { ...row.choices };
  for (const key of ['disposition', 'tags', ...keys]) {
    if (values[key] === undefined) continue;
    const labels = [row.values?.[key] ?? '', values[key]].flatMap((value) =>
      key === 'tags' || keys.includes(key) ? value.split(',') : [value],
    );
    choices[key] = [
      ...new Set([...(choices[key] ?? []), ...labels.map((label) => label.trim()).filter(Boolean)]),
    ];
  }
  return choices;
}

function changeSessionValues(entry: Material, values: Record<string, string>) {
  const { date, status, ...other } = values;
  if (date !== undefined) entry.sessionDate = date;
  if (status !== undefined) entry.sessionStatus = status;
  if (Object.keys(other).length) entry.sessionValues = { ...entry.sessionValues, ...other };
}

const campaignMemberCounts: Record<string, number> = {
  npc: 31,
  locations: 22,
};

function summaries(db: Database, account: AccountId, flags: Flags) {
  return Object.values(db.workspaces).flatMap((workspace): WorkspaceSummary[] => {
    const membership = workspace.memberships[account];
    if (!membership || membership.revoked || !visibleWorkspace(workspace.id, flags)) return [];
    return [
      {
        id: workspace.id,
        name: workspace.name,
        template: workspace.template,
        role: membership.role,
        empty: !workspace.established,
      },
    ];
  });
}

function getInvitation(db: Database, token: string, account?: AccountId): Invitation {
  const invite = db.invites[token];
  if (!Object.hasOwn(db.invites, token) || !invite) return { status: 'expired' };
  const workspace = db.workspaces[invite.workspaceId];
  if (!workspace) return { status: 'expired' };
  const sameAddress = account && accounts[account].email === invite.email;
  if (
    invite.status === 'accepted' &&
    sameAddress &&
    workspace.memberships[account] &&
    !workspace.memberships[account].revoked
  ) {
    return {
      status: 'accepted',
      name: workspace.name,
      workspaceId: workspace.id,
    };
  }
  if (invite.status !== 'pending' || Date.now() >= invite.expiresAt) return { status: 'expired' };
  const name = workspace.name;
  const inviter = accounts.owner.name;
  const maskedEmail = invite.email[0] + '•••@' + invite.email.split('@')[1];
  if (!account)
    return {
      status: 'sign-in',
      name,
      inviter,
      maskedEmail,
      expiresAt: invite.expiresAt,
    };
  if (!sameAddress) return { status: 'wrong-account', inviter, maskedEmail };
  return {
    status: 'ready',
    name,
    inviter,
    email: invite.email,
    expiresAt: invite.expiresAt,
  };
}

export const handlers = [
  ...boardHandlers,
  ...settingsHandlers,
  ...importHandlers,
  http.get('/api/session', ({ request }) =>
    run(request, (_, account) =>
      account ? HttpResponse.json(accounts[account]) : signInRequired(),
    ),
  ),
  http.get('/api/workspaces', ({ request }) =>
    run(request, (db, account, flags) =>
      account ? HttpResponse.json(summaries(db, account, flags)) : signInRequired(),
    ),
  ),
  http.post('/api/workspaces', async ({ request }) => {
    const body = createWorkspace.safeParse(await request.json());
    if (!body.success) return failure(400, { code: 'invalid' });
    await delay(
      parseScenario(request.headers.get('x-kms-demo-scenario')).has('slow') ? 2400 : 1100,
    );
    return run(request, (db, account, flags) => {
      if (!account) return signInRequired();
      const key = account + '/' + body.data.requestId;
      const existing = db.createRequests[key];
      if (existing)
        return HttpResponse.json(
          db.workspaces[existing]
            ? {
                id: existing,
                name: db.workspaces[existing].name,
                template: db.workspaces[existing].template,
                role: 'owner',
              }
            : null,
        );
      if (flags.has('create-fail') && !db.failedCreates.includes(account)) {
        db.failedCreates.push(account);
        return failure(503, { code: 'create-failed' });
      }
      const { name, template } = body.data;
      const id = crypto.randomUUID();
      db.workspaces[id] = {
        id,
        name,
        template,
        established: false,
        materials: initialMaterials(template),
        memberships: { [account]: { role: 'owner', created: true } },
      };
      db.createRequests[key] = id;
      return HttpResponse.json({ id, name, template, role: 'owner' }, { status: 201 });
    });
  }),
  http.get('/api/workspaces/:id', ({ request, params }) =>
    run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(
        target,
        account,
        request.headers.get('x-kms-demo-unsaved') === 'yes',
      );
      if (membership instanceof Response) return membership;
      const materials: Material[] = target.materials
        .filter(
          (item) => item.category !== 'files' && account && canOpen(db, target, item.id, account),
        )
        .map((item) => ({
          ...materialProjection(item, membership.role === 'owner'),
          ...(item.category === 'boards' ? { icon: boardIcon(db, target, item.id) } : {}),
          count:
            target.id === 'campaign' && membership.role === 'member'
              ? (campaignMemberCounts[item.id] ?? item.count)
              : item.count,
        }));
      if (account) {
        const { files, folders } = libraryProjection(
          db,
          target,
          account,
          hasAi(db, account, flags, 'speech'),
          flags.has('helper-offline'),
          flags.has('pdf-denied'),
        );
        materials.push({
          id: 'files',
          title: 'Все файлы',
          category: 'files',
          icon: 'files',
          count: files.length,
        });
        for (const folder of folders)
          materials.push({
            id: folder.id,
            title: folder.name,
            category: 'files',
            icon: 'folder',
            indent: true,
            count: files.filter((file) => file.folder === folder.id).length,
          });
      }
      const banner = membership.dismissed
        ? null
        : membership.created
          ? 'created'
          : membership.welcome
            ? 'welcome'
            : null;
      return HttpResponse.json({
        id: target.id,
        name: target.name,
        template: target.template,
        role: membership.role,
        established: target.established,
        defaultHome: target.defaultHome && {
          order: target.defaultHome.order.filter((k) => membership.role === 'owner' || k !== 'npc'),
          wide: target.defaultHome.wide.filter((k) => membership.role === 'owner' || k !== 'npc'),
        },
        banner,
        materials,
      });
    }),
  ),
  http.put('/api/workspaces/:id/home', async ({ request, params }) => {
    const layout = homeLayout.safeParse(await request.json());
    return run(request, (db, user) => {
      const w = db.workspaces[String(params.id)];
      const member = access(w, user);
      if (member instanceof Response) return member;
      if (member.role !== 'owner') return failure(403, { code: 'denied' });
      if (
        !layout.success ||
        (!w.established && layout.data.order.some((k) => k === 'npc' || k === 'chronicle'))
      )
        return failure(400, { code: 'invalid' });
      w.defaultHome = layout.data;
      return HttpResponse.json(w.defaultHome);
    });
  }),
  http.post('/api/workspaces/:id/banner', ({ request, params }) =>
    run(request, (db, account) => {
      const membership = access(db.workspaces[String(params.id)], account);
      if (membership instanceof Response) return membership;
      membership.dismissed = true;
      return new HttpResponse(null, { status: 204 });
    }),
  ),
  http.get('/api/workspaces/:id/pages/:pageId', ({ request, params }) =>
    run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      const entry = target.materials.find(
        (item) => item.id === params.pageId && account && canOpen(db, target, item.id, account),
      );
      if (!entry || !account) return failure(404, { code: 'missing' });
      const note =
        entry.category === 'pages' || entry.category === 'databases'
          ? noteProjection(
              db,
              target,
              entry.id,
              account,
              flags.has('pdf-denied'),
              flags.has('reference-unconfigured'),
            )
          : undefined;
      return HttpResponse.json({
        ...materialProjection(entry, membership.role === 'owner'),
        body:
          note?.blocks
            .filter((item) => item.kind === 'text')
            .map((item) => item.text)
            .join(' ') ?? '',
        note,
        passage: target.id === 'campaign' ? sourcePassages[entry.id] : undefined,
        pdfFiles:
          entry.id === 'files'
            ? listedBooks(target.id, membership.role === 'owner', flags.has('pdf-denied'))
            : undefined,
      });
    }),
  ),
  http.put('/api/workspaces/:id/pages/:pageId', async ({ request, params }) => {
    const update = noteUpdate.safeParse(await request.json());
    if (!update.success) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account, true);
      if (membership instanceof Response) return membership;
      const id = String(params.pageId);
      if (
        !account ||
        !canOpen(db, target, id, account) ||
        !target.materials.some((entry) => entry.id === id && entry.category === 'pages')
      )
        return failure(404, { code: 'missing' });
      const projection = noteProjection(
        db,
        target,
        id,
        account,
        flags.has('pdf-denied'),
        flags.has('reference-unconfigured'),
      );
      if (!projection.canEdit) return failure(403, { code: 'denied' });
      const stored = readNote(db, target, id);
      mergeNote(db, target, stored, id, account, update.data);
      return HttpResponse.json(
        noteProjection(
          db,
          target,
          id,
          account,
          flags.has('pdf-denied'),
          flags.has('reference-unconfigured'),
        ),
      );
    });
  }),
  // F-46: a page is renamed through its visible heading.
  http.put('/api/workspaces/:id/pages/:pageId/title', async ({ request, params }) => {
    const input = z.object({ title: z.string() }).safeParse(await request.json());
    if (!input.success || !input.data.title.trim() || input.data.title.length > 150)
      return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account, true);
      if (membership instanceof Response) return membership;
      const id = String(params.pageId);
      const entry = target.materials.find((item) => item.id === id && item.category === 'pages');
      if (!account || !entry || !canOpen(db, target, id, account))
        return failure(404, { code: 'missing' });
      const projection = noteProjection(
        db,
        target,
        id,
        account,
        flags.has('pdf-denied'),
        flags.has('reference-unconfigured'),
      );
      if (!projection.canEdit) return failure(403, { code: 'denied' });
      entry.title = input.data.title.trim();
      return HttpResponse.json({ id, title: entry.title });
    });
  }),
  http.put('/api/workspaces/:id/pages/:pageId/access', async ({ request, params }) => {
    const settings = noteSettings.safeParse(await request.json());
    if (!settings.success) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      const id = String(params.pageId);
      if (!account || !canOpen(db, target, id, account)) return failure(404, { code: 'missing' });
      const stored = readNote(db, target, id);
      if (!canManage(stored, account)) return failure(403, { code: 'denied' });
      const { access: level, parent, confirmed, person } = settings.data;
      if (
        parent &&
        (!canOpen(db, target, parent, account) ||
          !target.materials.some((entry) => entry.id === parent && entry.category === 'pages'))
      )
        return failure(400, { code: 'invalid' });
      for (let ancestor = parent; ancestor; ancestor = readNote(db, target, ancestor).parent)
        if (ancestor === id) return failure(400, { code: 'invalid' });
      const inherited = parent ? effectiveAccess(db, target, parent) : 'read';
      const levels = { inherit: 0, private: 0, read: 1, edit: 2 };
      if (!person && parent && !confirmed) {
        const widenedMember = (Object.keys(target.memberships) as AccountId[]).some((member) => {
          const recipient = target.memberships[member];
          if (
            !recipient ||
            recipient.revoked ||
            recipient.role === 'owner' ||
            canManage(stored, member)
          )
            return false;
          const parentLevel = viewerAccess(db, target, parent, member);
          const nextLevel = stored.grants?.[member] ?? (level === 'inherit' ? parentLevel : level);
          const currentLevel = viewerAccess(db, target, id, member);
          return (
            levels[nextLevel] > levels[parentLevel] &&
            (parent !== stored.parent || levels[nextLevel] > levels[currentLevel])
          );
        });
        if (
          widenedMember ||
          (levels[level] > levels[inherited] &&
            (parent !== stored.parent || level !== stored.access))
        )
          return failure(409, { code: 'conflict' });
      }
      if (person) {
        const recipient = target.memberships[person.id];
        if (
          !recipient ||
          recipient.revoked ||
          recipient.role === 'owner' ||
          canManage(stored, person.id)
        )
          return failure(400, { code: 'invalid' });
        const parentAccess = stored.parent
          ? viewerAccess(db, target, stored.parent, person.id)
          : 'read';
        const nextAccess =
          person.access ?? (stored.access === 'inherit' ? parentAccess : stored.access);
        if (stored.parent && levels[nextAccess] > levels[parentAccess] && !confirmed)
          return failure(409, { code: 'conflict' });
        if (person.access) (stored.grants ??= {})[person.id] = person.access;
        else if (stored.grants) delete stored.grants[person.id];
      } else {
        stored.access = level;
        stored.parent = parent;
      }
      const entry = target.materials.find((item) => item.id === id)!;
      entry.indent = !!stored.parent;
      entry.icon = effectiveAccess(db, target, id) === 'private' ? 'lock' : 'page';
      return HttpResponse.json(
        noteProjection(
          db,
          target,
          id,
          account,
          flags.has('pdf-denied'),
          flags.has('reference-unconfigured'),
        ),
      );
    });
  }),
  http.post('/api/workspaces/:id/pages/:pageId/children', async ({ request, params }) => {
    const body = (await request.json()) as { title?: unknown; block?: unknown; after?: unknown };
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const placement =
      typeof body.block === 'string'
        ? { block: body.block, after: typeof body.after === 'string' ? body.after : undefined }
        : undefined;
    if (!title || title.length > 150) return failure(400, { code: 'invalid' });
    return run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      const id = String(params.pageId);
      if (
        !account ||
        !target.materials.some((entry) => entry.category === 'pages' && entry.id === id) ||
        !canOpen(db, target, id, account) ||
        viewerAccess(db, target, id, account) !== 'edit'
      )
        return failure(403, { code: 'denied' });
      return HttpResponse.json(createChild(db, target, id, account, title, placement));
    });
  }),
  http.post('/api/workspaces/:id/sessions', async ({ request, params }) => {
    const input = await request.text();
    const options = z
      .object({
        blank: z.boolean().optional(),
        introduction: z.string().max(10000).optional(),
        date: z.string().optional(),
        status: z.string().optional(),
        values: recordValues.optional(),
      })
      .safeParse(input ? JSON.parse(input) : {});
    if (!options.success) return failure(400, { code: 'invalid' });
    return run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      if (!account || membership.role !== 'owner') return failure(403, { code: 'denied' });
      return HttpResponse.json(createSession(db, target, account, options.data));
    });
  }),
  http.put('/api/workspaces/:id/sessions/:sessionId', async ({ request, params }) => {
    const input = noteRecord
      .pick({ title: true, values: true })
      .partial()
      .safeParse(await request.json());
    if (
      !input.success ||
      (input.data.title !== undefined &&
        (!input.data.title.trim() || input.data.title.length > 150))
    ) {
      return failure(400, { code: 'invalid' });
    }
    return run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account, true);
      if (membership instanceof Response) return membership;
      if (!account || membership.role !== 'owner') return failure(403, { code: 'denied' });
      const entry = target.materials.find(
        (item) => item.id === params.sessionId && item.id.startsWith('session-'),
      );
      if (!entry || !canOpen(db, target, entry.id, account))
        return failure(404, { code: 'missing' });
      if (input.data.title !== undefined) entry.title = input.data.title.trim();
      changeSessionValues(entry, input.data.values ?? {});
      return HttpResponse.json(sessionRow(entry));
    });
  }),
  http.get('/api/workspaces/:id/records/:recordId/page', ({ request, params }) =>
    run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      const row =
        account && projectedRecords(db, target, account).find(({ id }) => id === params.recordId);
      if (!row || !account) return failure(404, { code: 'missing' });
      const { id } = recordPage(db, target, row);
      return HttpResponse.json(
        noteProjection(
          db,
          target,
          id,
          account,
          flags.has('pdf-denied'),
          flags.has('reference-unconfigured'),
        ),
      );
    }),
  ),
  http.put('/api/workspaces/:id/records/:recordId/page', async ({ request, params }) => {
    const update = noteUpdate.safeParse(await request.json());
    if (!update.success) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account, true);
      if (membership instanceof Response) return membership;
      const row =
        account && projectedRecords(db, target, account).find(({ id }) => id === params.recordId);
      if (!row || !account || !row.canEdit) return failure(403, { code: 'denied' });
      const { id, stored } = recordPage(db, target, row);
      touch(db, target, row.id);
      mergeNote(db, target, stored, id, account, update.data);
      return HttpResponse.json(
        noteProjection(
          db,
          target,
          id,
          account,
          flags.has('pdf-denied'),
          flags.has('reference-unconfigured'),
        ),
      );
    });
  }),
  http.put('/api/workspaces/:id/fields', async ({ request, params }) => {
    const input = recordProperty.safeParse(await request.json());
    return run(request, (db, user) => {
      const w = db.workspaces[String(params.id)];
      const member = access(w, user);
      if (member instanceof Response) return member;
      if (!user || member.role !== 'owner') return failure(403, { code: 'denied' });
      if (!input.success || !validDefinition(db, w, user, input.data))
        return failure(400, { code: 'invalid' });
      const p = input.data;
      const fields = ((db.fields ??= {})[w.id] ??= []);
      if (!p.reverse && fields.some((f) => f.via === p.id + '-back'))
        return failure(400, { code: 'invalid' });
      db.fields[w.id] = fields.filter((f) => f.id !== p.id && f.inverse !== p.id);
      db.fields[w.id].push(p);
      if (p.type === 'relation' && p.reverse)
        db.fields[w.id].push({
          id: p.id + '-back',
          database: p.target!,
          target: p.database,
          type: 'relation',
          label: p.label + ' · обратная',
          inverse: p.id,
        });
      return HttpResponse.json({
        resources: resourcesFor(db, w, user),
        records: projectedRecords(db, w, user),
      });
    });
  }),
  http.post('/api/workspaces/:id/records/bulk', async ({ request, params }) => {
    const input = z
      .object({
        ids: z.array(z.string()).min(1).max(400),
        database: z.string(),
        action: z.enum(['duplicate', 'property']),
        property: z
          .string()
          .regex(/^[a-z][a-z0-9-]{0,79}$/)
          .or(z.literal('')),
        value: z.string().max(1000),
      })
      .safeParse(await request.json());
    if (!input.success) return failure(400, { code: 'invalid' });
    return run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      if (!account || membership.role !== 'owner') return failure(403, { code: 'denied' });
      if (input.data.action === 'property' && input.data.property.startsWith('field-'))
        return failure(400, { code: 'invalid' });
      const ids = new Set(input.data.ids);
      if (input.data.database === 'sessions') {
        const sessions = target.materials.filter(
          (item) =>
            item.id.startsWith('session-') &&
            ids.has(item.id) &&
            canOpen(db, target, item.id, account),
        );
        if (sessions.length !== ids.size) return failure(404, { code: 'missing' });
        if (input.data.action === 'duplicate') {
          const copies = sessions.map((entry) =>
            createSession(db, target, account, {
              date: entry.sessionDate,
              status: entry.sessionStatus,
              values: entry.sessionValues,
              copyId: entry.id,
            }),
          );
          return HttpResponse.json(
            copies.map(({ id }) => sessionRow(target.materials.find((entry) => entry.id === id)!)),
          );
        }
        if (
          !input.data.property ||
          input.data.property === 'title' ||
          input.data.property.startsWith('field-')
        )
          return failure(400, { code: 'invalid' });
        return HttpResponse.json(
          sessions.map((entry) => {
            changeSessionValues(entry, { [input.data.property]: input.data.value });
            return sessionRow(entry);
          }),
        );
      }
      const selected = projectedRecords(db, target, account).filter(
        (row) => row.database === input.data.database && ids.has(row.id),
      );
      const computedKeys = new Set(
        (db.fields?.[target.id] ?? [])
          .filter((f) => f.inverse || ['rollup', 'created', 'edited'].includes(f.type))
          .map((f) => f.id),
      );
      const storedValues = (row: (typeof selected)[number]) =>
        Object.fromEntries(
          Object.entries(row.values ?? {}).filter(([id]) => !computedKeys.has(id)),
        );
      if (selected.length !== ids.size) return failure(404, { code: 'missing' });
      if (input.data.action === 'duplicate') {
        const copies = selected.map((row) => {
          const id = crypto.randomUUID();
          touch(db, target, id, true);
          const original = db.notes?.[target.id + '/record:' + row.id];
          if (original) (db.notes ??= {})[target.id + '/record:' + id] = structuredClone(original);
          return {
            ...row,
            values: storedValues(row),
            id,
            number: id.slice(0, 8).toUpperCase(),
            title: row.title.slice(0, 142) + ' · копия',
          };
        });
        ((db.addedRecords ??= {})[target.id] ??= []).push(...copies);
        return HttpResponse.json(
          projectedRecords(db, target, account).filter((r) => copies.some((c) => c.id === r.id)),
        );
      }
      if (!input.data.property || input.data.property === 'title')
        return failure(400, { code: 'invalid' });
      const edits = ((db.recordEdits ??= {})[target.id] ??= {});
      for (const row of selected) {
        const values = { ...storedValues(row), [input.data.property]: input.data.value };
        const choices = recordChoices(row, values);
        touch(db, target, row.id);
        edits[row.id] = { title: row.title, body: row.body, values, choices };
      }
      return HttpResponse.json(projectedRecords(db, target, account).filter((r) => ids.has(r.id)));
    });
  }),
  http.post('/api/workspaces/:id/records', async ({ request, params }) => {
    const body = noteRecord
      .extend({ values: recordValues.optional() })
      .safeParse(await request.json());
    return run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      if (!account || membership.role !== 'owner') return failure(403, { code: 'denied' });
      if (!body.success || !body.data.title.trim() || body.data.title.length > 150)
        return failure(400, { code: 'invalid' });
      const { title, database, session, values, body: description } = body.data;
      if (!validDelta(db, target, account, database, values))
        return failure(400, { code: 'invalid' });
      if (
        !target.materials.some((item) => item.id === database && item.category === 'databases') ||
        (session &&
          (!canOpen(db, target, session, account) || !readNote(db, target, session).session))
      )
        return failure(400, { code: 'invalid' });
      const record = {
        id: crypto.randomUUID(),
        title: title.trim(),
        database,
        session,
        values,
        body: description,
        number: crypto.randomUUID().slice(0, 8).toUpperCase(),
      };
      ((db.addedRecords ??= {})[target.id] ??= []).push(record);
      touch(db, target, record.id, true);
      return HttpResponse.json(
        projectedRecords(db, target, account).find((r) => r.id === record.id),
      );
    });
  }),
  http.put('/api/workspaces/:id/records/:recordId', async ({ request, params }) => {
    const input = await request.json();
    const body = noteRecord
      .pick({ title: true, values: true, body: true })
      .extend({
        values: recordValues,
        configure: z.object({
          property: z.string(),
          options: z.array(choiceStyle),
        }),
      })
      .partial()
      .safeParse(input);
    return run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      const record =
        account &&
        projectedRecords(db, target, account).find((item) => item.id === params.recordId);
      if (!record || !account || !record.canEdit) return failure(403, { code: 'denied' });
      if (
        !body.success ||
        (body.data.title !== undefined && (!body.data.title.trim() || body.data.title.length > 150))
      )
        return failure(400, { code: 'invalid' });
      const owner = membership.role === 'owner';
      if (body.data.configure) {
        const { property, options } = body.data.configure;
        const existing = record.database === 'npc' && ['disposition', 'tags'].includes(property);
        const field = db.fields?.[target.id]?.find(
          (p) => p.database === record.database && p.id === property,
        );
        if (!owner || !(existing || (field && ['select', 'multi'].includes(field.type))))
          return failure(403, { code: 'denied' });
        const layout = ((db.npcLayouts ??= {})[target.id] ??= {});
        layout[property] = options;
        return HttpResponse.json(
          projectedRecords(db, target, account).find((item) => item.id === record.id),
        );
      }
      const delta = body.data.values ?? {};
      if (
        !owner &&
        Object.keys(delta).some(
          (key) =>
            key === 'secret' ||
            key === 'public-sessions' ||
            key.startsWith('custom-') ||
            key.startsWith('field-'),
        )
      )
        return failure(403, { code: 'denied' });
      const edits = ((db.recordEdits ??= {})[target.id] ??= {});
      if (!validDelta(db, target, account, record.database, delta))
        return failure(400, { code: 'invalid' });
      touch(db, target, record.id);
      const previous = edits[record.id];
      edits[record.id] = {
        title: body.data.title?.trim() ?? record.title,
        values: { ...previous?.values, ...delta },
        choices: recordChoices(record, delta, db.fields?.[target.id]),
        body: owner ? (body.data.body ?? previous?.body) : previous?.body,
      };
      return HttpResponse.json(
        projectedRecords(db, target, account).find((item) => item.id === record.id),
      );
    });
  }),
  http.post('/api/workspaces/:id/attachments', async ({ request, params }) => {
    const form = await request.formData();
    const file = form.get('file');
    return run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      const id = form.get('page');
      if (
        !account ||
        typeof id !== 'string' ||
        !canOpen(db, target, id, account) ||
        !noteProjection(db, target, id, account, false, false).canEdit
      )
        return failure(403, { code: 'denied' });
      if (!(file instanceof File) || file.size > 50 * 1024 * 1024)
        return failure(400, { code: 'invalid' });
      const attachment = crypto.randomUUID();
      (db.files ??= {})[attachment] = {
        workspace: target.id,
        name: file.name,
        access: form.get('visibility') === 'private' ? 'private' : 'read',
        owner: account,
        blob: file,
      };
      return HttpResponse.json({ id: attachment, title: file.name });
    });
  }),
  http.get('/api/workspaces/:id/attachments', ({ request, params }) =>
    run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      const fixtures = listedBooks(
        target.id,
        membership.role === 'owner',
        flags.has('pdf-denied'),
      ).map((file) => ({ id: 'pdf-' + file.id, title: file.title, kind: 'document' }));
      return HttpResponse.json(account ? [...libraryFiles(db, target, account), ...fixtures] : []);
    }),
  ),
  http.get('/api/workspaces/:id/attachments/:fileId', ({ request, params }) =>
    run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      const id = String(params.fileId);
      if (id.startsWith('pdf-')) {
        const book = id.slice(4);
        if (!account || !canReadBook(target.id, book, membership.role === 'owner'))
          return failure(404, { code: 'missing' });
        return new HttpResponse(bookBytes(book), {
          headers: { 'Content-Type': 'application/pdf' },
        });
      }
      const file = db.files?.[id];
      if (!file || !account || !canReadAttachment(target, file, account, db))
        return failure(404, { code: 'missing' });
      // Seeded files have no upload: their bytes come from the seeded image or a small stand-in.
      const blob =
        file.blob ??
        (file.src?.startsWith('data:')
          ? dataBlob(file.src)
          : file.kind === 'audio' && (file.transcriptOnly || file.job?.route === 'local')
            ? undefined
            : new Blob(['%PDF-1.4 ' + file.name], { type: 'application/pdf' }));
      if (!blob) return failure(404, { code: 'missing' });
      return new HttpResponse(blob, {
        headers: { 'Content-Type': blob.type || 'application/octet-stream' },
      });
    }),
  ),

  http.get('/api/workspaces/:id/library', ({ request, params }) =>
    run(request, (db, account, flags) => {
      const workspace = db.workspaces[String(params.id)];
      const membership = access(workspace, account);
      if (membership instanceof Response) return membership;
      if (!account) return signInRequired();
      return HttpResponse.json({
        ...libraryProjection(
          db,
          workspace,
          account,
          hasAi(db, account, flags, 'speech'),
          flags.has('helper-offline'),
          flags.has('pdf-denied'),
        ),
        summaryAi: hasAi(db, account, flags, 'text'),
      });
    }),
  ),
  http.post('/api/workspaces/:id/library', async ({ request, params }) => {
    const form = await request.formData();
    return run(request, (db, account, flags) => {
      const workspace = db.workspaces[String(params.id)];
      const membership = access(workspace, account);
      if (membership instanceof Response) return membership;
      if (!account) return signInRequired();
      const result = addLibraryFile(db, workspace, account, form, {
        ai: hasAi(db, account, flags, 'speech'),
        offline: flags.has('helper-offline'),
        fail: flags.has('recognition-fail'),
        ocrFail: flags.has('ocr-fail'),
      });
      return typeof result === 'string'
        ? failure(result === 'denied' ? 403 : 400, { code: result })
        : HttpResponse.json(result);
    });
  }),
  http.put('/api/workspaces/:id/library/folders', async ({ request, params }) => {
    const data = folderChange.safeParse(await request.json());
    if (!data.success) return failure(400, { code: 'invalid' });
    return run(request, (db, account) => {
      const workspace = db.workspaces[String(params.id)];
      const membership = access(workspace, account);
      if (membership instanceof Response) return membership;
      if (!account || !canManageFolders(workspace, account))
        return failure(403, { code: 'denied' });
      const folders = foldersFor(db, workspace);
      const folder = folders.find(({ id }) => id === data.data.id);
      const { name, member, level } = data.data;
      if (!folder) {
        if (!name || folders.some((entry) => entry.name.toLowerCase() === name.toLowerCase()))
          return failure(409, { code: 'conflict' });
        folders.push({
          id: data.data.id,
          name,
          access: data.data.access ?? workspace.fileSettings?.access ?? 'read',
        });
        return new HttpResponse(null, { status: 204 });
      }
      if (membership.role !== 'owner') return failure(403, { code: 'denied' });
      if (data.data.access) folder.access = data.data.access;
      if (member !== undefined) {
        const target = accountId.safeParse(member).data;
        if (
          !target ||
          !workspace.memberships[target] ||
          workspace.memberships[target]?.revoked ||
          workspace.memberships[target]?.role === 'owner'
        )
          return failure(403, { code: 'denied' });
        if (level) (folder.grants ??= {})[target] = level;
        else if (folder.grants) delete folder.grants[target];
      }
      return new HttpResponse(null, { status: 204 });
    });
  }),
  http.get('/api/workspaces/:id/library/uploads/:uploadId', ({ request, params }) =>
    run(request, (db, account) => {
      const session = db.uploadSessions?.[String(params.uploadId)];
      if (
        !account ||
        !session ||
        session.account !== account ||
        session.workspace !== String(params.id)
      )
        return failure(404, { code: 'missing' });
      return HttpResponse.json({ received: session.received });
    }),
  ),
  http.delete('/api/workspaces/:id/library/uploads/:uploadId', ({ request, params }) =>
    run(request, (db, account) => {
      const session = db.uploadSessions?.[String(params.uploadId)];
      if (account && session?.account === account)
        delete db.uploadSessions![String(params.uploadId)];
      return new HttpResponse(null, { status: 204 });
    }),
  ),
  http.put('/api/workspaces/:id/library/uploads/:uploadId', async ({ request, params }) => {
    const form = await request.formData();
    // A chunk takes a moment, so progress and a lost connection can be seen and tested.
    await delay(uploadChunkDelay);
    return run(request, (db, account, flags) => {
      const workspace = db.workspaces[String(params.id)];
      const membership = access(workspace, account);
      if (membership instanceof Response) return membership;
      if (!account) return signInRequired();
      const id = String(params.uploadId);
      if (!/^[a-f0-9-]{36}$/.test(id)) return failure(400, { code: 'invalid' });
      const offset = Number(new URL(request.url).searchParams.get('offset'));
      const chunk = form.get('chunk');
      const name = String(form.get('name') ?? '');
      const size = Number(form.get('size'));
      const folder = String(form.get('folder') ?? '');
      const sessions = (db.uploadSessions ??= {});
      let session = sessions[id];
      if (!session) {
        const check = validateLibraryUpload({ name, size });
        if (!check.kind || check.kind === 'audio') return failure(400, { code: 'invalid' });
        if (
          (folder && !foldersFor(db, workspace).some((entry) => entry.id === folder)) ||
          !canUploadTo(db, workspace, account, folder || undefined)
        )
          return failure(403, { code: 'denied' });
        session = sessions[id] = {
          workspace: workspace.id,
          account,
          name,
          size,
          folder,
          chunks: [],
          received: 0,
          offsets: [],
        };
      }
      if (session.account !== account || session.workspace !== workspace.id)
        return failure(404, { code: 'missing' });
      if (!(chunk instanceof Blob) || offset !== session.received)
        return failure(409, { code: 'conflict' });
      session.chunks.push(chunk);
      session.offsets.push(offset);
      session.received += chunk.size;
      if (session.received < session.size) return HttpResponse.json({ received: session.received });
      const body = new FormData();
      body.set('id', id);
      body.set('folder', session.folder);
      body.set('file', new File(session.chunks, session.name));
      const result = addLibraryFile(db, workspace, account, body, {
        ai: hasAi(db, account, flags, 'speech'),
        offline: flags.has('helper-offline'),
        fail: flags.has('recognition-fail'),
        ocrFail: flags.has('ocr-fail'),
      });
      if (typeof result === 'string')
        return failure(result === 'denied' ? 403 : 400, { code: result });
      delete sessions[id];
      return HttpResponse.json({ received: session.received, id: result.id });
    });
  }),
  http.get('/api/workspaces/:id/library/:fileId', ({ request, params }) =>
    run(request, (db, account, flags) => {
      const workspace = db.workspaces[String(params.id)];
      const membership = access(workspace, account);
      if (membership instanceof Response) return membership;
      const id = String(params.fileId);
      const file = db.files?.[id];
      if (!account || !file || !canReadAttachment(workspace, file, account, db))
        return failure(404, { code: 'missing' });
      return HttpResponse.json(
        fileProjection(db, workspace, id, file, account, flags.has('helper-offline')),
      );
    }),
  ),
  http.put('/api/workspaces/:id/library/:fileId/replace', async ({ request, params }) => {
    const form = await request.formData();
    const input = form.get('file');
    return run(request, (db, account, flags) => {
      const workspace = db.workspaces[String(params.id)];
      const membership = access(workspace, account);
      if (membership instanceof Response) return membership;
      const id = String(params.fileId);
      const file = db.files?.[id];
      if (
        !account ||
        !file ||
        file.workspace !== workspace.id ||
        (file.owner !== account && membership.role !== 'owner')
      )
        return failure(404, { code: 'missing' });
      if (
        !(input instanceof File) ||
        file.kind === 'audio' ||
        validateLibraryUpload(input).kind !== file.kind
      )
        return failure(400, { code: 'invalid' });
      file.blob = input;
      file.size = input.size;
      file.updated = Date.now();
      file.ocr = { start: Date.now(), failure: false };
      return HttpResponse.json(
        fileProjection(db, workspace, id, file, account, flags.has('helper-offline')),
      );
    });
  }),
  http.put('/api/workspaces/:id/library/:fileId/switch-route', async ({ request, params }) => {
    const form = await request.formData();
    return run(request, (db, account, flags) => {
      const workspace = db.workspaces[String(params.id)];
      const membership = access(workspace, account);
      if (membership instanceof Response) return membership;
      const id = String(params.fileId);
      const file = db.files?.[id];
      const input = form.get('file');
      if (
        !account ||
        !file ||
        !canReadAttachment(workspace, file, account, db) ||
        file.processor !== account ||
        file.job?.route !== 'local' ||
        !file.job.reason ||
        !hasAi(db, account, flags, 'speech')
      )
        return failure(403, { code: 'denied' });
      if (!(input instanceof File) || validateLibraryUpload(input, true).kind !== 'audio')
        return failure(400, { code: 'invalid' });
      file.blob = input;
      file.job = { route: 'server', elapsed: 0, started: Date.now() };
      return HttpResponse.json(fileProjection(db, workspace, id, file, account, false));
    });
  }),
  http.put('/api/workspaces/:id/library/:fileId', async ({ request, params }) => {
    const change = fileChange.safeParse(await request.json());
    if (!change.success) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      const workspace = db.workspaces[String(params.id)];
      const membership = access(workspace, account);
      if (membership instanceof Response) return membership;
      if (!account) return signInRequired();
      const id = String(params.fileId);
      const result = modifyLibraryFile(db, workspace, account, id, change.data, {
        ai: hasAi(db, account, flags, 'speech'),
        offline: flags.has('helper-offline'),
        fail: flags.has('audio-action-fail') || flags.has('ai-failure'),
        recapSaveFail: flags.has('recap-save-fail'),
      });
      if (result)
        return failure(result === 'missing' ? 404 : result === 'offline' ? 503 : 403, {
          code: result,
        });
      return HttpResponse.json(
        fileProjection(db, workspace, id, db.files![id], account, flags.has('helper-offline')),
      );
    });
  }),
  http.get('/api/messages', ({ request }) =>
    run(request, (db, account) => {
      if (!account) return signInRequired();
      const member = (id: string) => {
        const membership = db.workspaces[id]?.memberships[account];
        return !!membership && !membership.revoked;
      };
      return HttpResponse.json({
        running: Object.values(db.files ?? {}).some(
          (file) => file.recap?.state === 'running' && file.recap.by === account,
        ),
        messages: (db.messages ?? [])
          .filter((message) => message.account === account && member(message.workspace))
          .map(({ account: _account, ...message }) => message),
      });
    }),
  ),
  http.delete('/api/messages/:id', ({ request, params }) =>
    run(request, (db, account) => {
      if (!account) return signInRequired();
      db.messages = db.messages?.filter(
        (message) => message.id !== params.id || message.account !== account,
      );
      return new HttpResponse(null, { status: 204 });
    }),
  ),
  http.get('/api/helper', ({ request }) =>
    run(request, (db, account, flags) => {
      if (!account) return signInRequired();
      return HttpResponse.json(
        helperProjection(helperFor(db, account), flags.has('helper-offline')),
      );
    }),
  ),
  http.post('/api/helper', async ({ request }) => {
    const data = helperChange.safeParse(await request.json());
    if (!data.success) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      if (!account) return signInRequired();
      const issue = modifyHelper(db, account, data.data);
      if (issue) return failure(issue === 'offline' ? 429 : 400, { code: issue });
      return HttpResponse.json(
        helperProjection(helperFor(db, account), flags.has('helper-offline')),
      );
    });
  }),
  http.get('/api/workspaces/:id/search-access', ({ request, params }) =>
    run(request, (db, account, flags) => {
      const id = String(params.id);
      const membership = access(db.workspaces[id], account);
      if (membership instanceof Response) return membership;
      const files = listedBooks(id, membership.role === 'owner', flags.has('pdf-denied'));
      const uploaded = Object.entries(db.files ?? {}).filter(
        ([, file]) => account && canReadAttachment(db.workspaces[id], file, account, db),
      );
      return HttpResponse.json({
        pdfs: files.map(({ id }) => id),
        files: uploaded.map(([id]) => id),
      });
    }),
  ),
  http.get('/api/workspaces/:id/search', async ({ request, params }) => {
    const query = new URL(request.url).searchParams.get('q') ?? '';
    const flags = parseScenario(request.headers.get('x-kms-demo-scenario'));
    await delay(
      flags.has('slow') || query === 'медленный ответ'
        ? 9000
        : query === 'короткий отдых'
          ? 510
          : 90,
    );
    return run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      const ai = flags.has('ai-failure')
        ? 'failed'
        : !hasAi(db, account, flags, 'search')
          ? 'missing'
          : 'available';
      return HttpResponse.json({
        results: workspaceHits(
          db,
          target,
          account,
          membership.role === 'owner',
          query,
          ai === 'available',
          flags.has('pdf-denied'),
        ),
        suggested: query.toLocaleLowerCase() === 'короткий отдх' ? 'короткий отдых' : undefined,
        ai,
        references:
          target.template === 'ttrpg' &&
          !flags.has('reference-unconfigured') &&
          referenceEnabled(db, target),
      });
    });
  }),
  http.get('/api/workspaces/:id/references', async ({ request, params }) => {
    const url = new URL(request.url);
    const flags = parseScenario(request.headers.get('x-kms-demo-scenario'));
    const down = flags.has('reference-down') && !url.searchParams.has('retry');
    await delay(down ? 6000 : 1100);
    return run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      if (
        down ||
        target.template !== 'ttrpg' ||
        flags.has('reference-unconfigured') ||
        !referenceEnabled(db, target)
      )
        return failure(503, { code: 'offline' });
      const ai = !flags.has('ai-failure') && hasAi(db, account, flags, 'search');
      return HttpResponse.json(externalHits(url.searchParams.get('q') ?? '', ai));
    });
  }),
  http.get('/api/workspaces/:id/pdf/:book', ({ request, params }) =>
    run(request, (db, account, flags) => {
      const id = String(params.id);
      const book = String(params.book);
      const membership = access(db.workspaces[id], account);
      if (
        membership instanceof Response ||
        flags.has('pdf-denied') ||
        !canReadBook(id, book, membership.role === 'owner')
      )
        return failure(404, { code: 'missing' });
      return HttpResponse.json({
        ...demoBooks[book],
        comments: visibleComments(db, id, book, account, membership.role === 'owner'),
      });
    }),
  ),
  http.get('/api/workspaces/:id/pdf/:book/content', ({ request, params }) =>
    run(request, (db, account, flags) => {
      const id = String(params.id);
      const book = String(params.book);
      const membership = access(db.workspaces[id], account);
      if (
        membership instanceof Response ||
        flags.has('pdf-denied') ||
        !canReadBook(id, book, membership.role === 'owner')
      )
        return failure(404, { code: 'missing' });
      return new HttpResponse(bookBytes(book), {
        headers: { 'content-type': 'application/pdf' },
      });
    }),
  ),
  http.post('/api/workspaces/:id/pdf/:book/comments', async ({ request, params }) => {
    const input = newFragmentComment.safeParse(await request.json());
    if (!input.success) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      if (!account) return signInRequired();
      const id = String(params.id);
      const book = String(params.book);
      const membership = access(db.workspaces[id], account);
      if (
        membership instanceof Response ||
        flags.has('pdf-denied') ||
        !canReadBook(id, book, membership.role === 'owner')
      )
        return failure(404, { code: 'missing' });
      const { page, id: commentId } = input.data;
      if (page > demoBooks[book].pages) return failure(400, { code: 'invalid' });
      const comments = bookComments(db, id, book);
      const prior = comments.find((item) => item.id === commentId && item.account === account);
      if (prior) return HttpResponse.json(prior);
      db.failedPdfComments ??= [];
      const failureKey = id + '/' + book + '/' + account;
      if (flags.has('comment-fail') && !db.failedPdfComments.includes(failureKey)) {
        db.failedPdfComments.push(failureKey);
        return failure(503, { code: 'offline' });
      }
      const comment = {
        ...input.data,
        account,
        author: accounts[account].name,
      };
      comments.push(comment);
      return HttpResponse.json(comment, { status: 201 });
    });
  }),
  http.get('/api/invitations/:token', ({ request, params }) =>
    run(request, (db, account) =>
      HttpResponse.json(getInvitation(db, String(params.token), account)),
    ),
  ),
  http.post('/api/invitations/:token/:action', ({ request, params }) =>
    run(request, (db, account) => {
      if (!account) return signInRequired();
      const token = String(params.token);
      const invite = db.invites[token];
      if (getInvitation(db, token, account).status !== 'ready')
        return failure(409, { code: 'expired' });
      const target = db.workspaces[invite.workspaceId];
      if (params.action === 'decline') {
        invite.status = 'declined';
        return HttpResponse.json({ name: target.name });
      }
      if (params.action !== 'accept') return failure(404, { code: 'missing' });
      target.memberships[account] ??= { role: 'member', welcome: true };
      if (target.memberships[account].revoked)
        target.memberships[account] = { role: 'member', welcome: true };
      invite.status = 'accepted';
      return HttpResponse.json({ workspaceId: target.id });
    }),
  ),
  http.post('/api/demo/revoke', ({ request }) =>
    run(request, (db, account) => {
      if (account !== 'owner') return failure(403, { code: 'denied' });
      const campaign = db.workspaces.campaign;
      if (!campaign.memberships.boris) return failure(404, { code: 'missing' });
      campaign.memberships.boris.revoked = true;
      return new HttpResponse(null, { status: 204 });
    }),
  ),
  http.post('/api/demo/cancel-invitation', ({ request }) =>
    run(request, (db, account) => {
      if (account !== 'owner') return failure(403, { code: 'denied' });
      if (db.invites.campaign.status === 'pending') db.invites.campaign.status = 'cancelled';
      return new HttpResponse(null, { status: 204 });
    }),
  ),
  http.post('/api/demo/reset', async () => {
    await resetDatabase();
    return new HttpResponse(null, { status: 204 });
  }),
];
