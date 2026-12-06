import { delay, http, HttpResponse } from 'msw';
import { z } from 'zod';
import {
  aiCheck,
  aiModelChange,
  fileRules,
  inviteMember,
  languageChange,
  sourceChange,
  workspaceRename,
  type AccountId,
} from '@kms/contracts';
import { parseScenario } from '../scenarios';
import { modifyHelper } from './files';
import { access, failure, run, signInRequired } from './run';
import { accounts } from './seed';
import {
  accountProjection,
  aiConnectionFor,
  archive,
  changeSources,
  exportProjection,
  providerAddresses,
  providerModels,
  startExport,
  workspaceProjection,
} from './settings';

async function body<T>(request: Request, schema: z.ZodType<T>) {
  try {
    const parsed = schema.safeParse(await request.json());
    return parsed.success ? parsed.data : undefined;
  } catch {
    return undefined;
  }
}

const owned = <T extends { role: string } | Response>(membership: T) =>
  membership instanceof Response ? membership : membership.role === 'owner' ? undefined : failure(403, { code: 'denied' });

export const settingsHandlers = [
  http.get('/api/account', ({ request }) =>
    run(request, (db, account, flags) => {
      if (!account) return signInRequired();
      return HttpResponse.json(accountProjection(db, account, flags.has('no-ai'), flags.has('helper-offline')));
    }),
  ),
  http.put('/api/account/language', async ({ request }) => {
    const input = await body(request, languageChange);
    if (!input) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      if (!account) return signInRequired();
      (db.languages ??= {})[account] = input.language;
      return HttpResponse.json(accountProjection(db, account, flags.has('no-ai'), flags.has('helper-offline')));
    });
  }),
  // One request checks the provider and saves the connection only when the check passes (S12-B7).
  http.post('/api/account/ai', async ({ request }) => {
    const input = await body(request, aiCheck);
    if (!input) return failure(400, { code: 'invalid' });
    const flags = parseScenario(request.headers.get('x-kms-demo-scenario'));
    await delay(flags.has('ai-unreachable') ? 1600 : 900);
    return run(request, (db, account, flags) => {
      if (!account) return signInRequired();
      const address = input.provider === 'compatible' ? input.address : providerAddresses[input.provider];
      if (input.provider === 'compatible' && !/^https?:\/\/[^\s/]+/.test(address))
        return failure(400, { code: 'unreachable' });
      if (flags.has('ai-unreachable') || address.endsWith('/') || /unreachable|\.invalid(\/|$)/.test(address))
        return failure(400, { code: 'unreachable' });
      if (input.provider !== 'compatible' && (input.key.length < 12 || flags.has('ai-key-invalid') || /wrong|bad/i.test(input.key)))
        return failure(400, { code: 'rejected' });
      const connection = {
        provider: input.provider,
        address,
        suffix: input.key ? input.key.slice(-4).toUpperCase() : undefined,
        models: providerModels(input.provider),
      };
      (db.ai ??= {})[account] = connection;
      return HttpResponse.json(accountProjection(db, account, flags.has('no-ai'), flags.has('helper-offline')));
    });
  }),
  http.put('/api/account/ai/models', async ({ request }) => {
    const input = await body(request, aiModelChange);
    if (!input) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      if (!account) return signInRequired();
      const connection = aiConnectionFor(db, account, flags.has('no-ai'));
      if (!connection) return failure(409, { code: 'conflict' });
      const next = structuredClone(connection);
      const row = next.models.find((model) => model.task === input.task);
      if (!row || row.unsupported) return failure(400, { code: 'invalid' });
      if (!input.manual && !row.options?.includes(input.value)) return failure(400, { code: 'invalid' });
      Object.assign(row, { value: input.value, manual: input.manual || undefined });
      (db.ai ??= {})[account] = next;
      return HttpResponse.json(accountProjection(db, account, flags.has('no-ai'), flags.has('helper-offline')));
    });
  }),
  http.post('/api/account/ai/disconnect', ({ request }) =>
    run(request, (db, account, flags) => {
      if (!account) return signInRequired();
      (db.ai ??= {})[account] = null;
      return HttpResponse.json(accountProjection(db, account, flags.has('no-ai'), flags.has('helper-offline')));
    }),
  ),
  http.post('/api/account/devices/:deviceId/disconnect', ({ request, params }) =>
    run(request, (db, account, flags) => {
      if (!account) return signInRequired();
      const id = String(params.deviceId);
      if (id === 'current') modifyHelper(db, account, { action: 'disconnect' });
      else if (id === 'laptop' && account === 'owner') ((db.removedDevices ??= {})[account] ??= []).push(id);
      else return failure(404, { code: 'missing' });
      return HttpResponse.json(accountProjection(db, account, flags.has('no-ai'), flags.has('helper-offline')));
    }),
  ),
  http.get('/api/workspaces/:id/settings', ({ request, params }) =>
    run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response || !account) return membership as Response;
      return HttpResponse.json(workspaceProjection(db, target, account));
    }),
  ),
  http.put('/api/workspaces/:id/settings', async ({ request, params }) => {
    const input = await body(request, workspaceRename);
    if (!input) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      const denied = owned(membership);
      if (denied || !account) return denied ?? signInRequired();
      if (flags.has('settings-fail')) return failure(503, { code: 'offline' });
      target.name = input.name;
      target.description = input.description;
      return HttpResponse.json(workspaceProjection(db, target, account));
    });
  }),
  http.post('/api/workspaces/:id/invitations', async ({ request, params }) => {
    const input = await body(request, inviteMember);
    if (!input) return failure(400, { code: 'invalid' });
    return run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const denied = owned(access(target, account));
      if (denied || !account) return denied ?? signInRequired();
      const email = input.email.toLowerCase();
      const token = 'invite-' + target.id + '-' + input.requestId;
      const pending = Object.values(db.invites).some(
        (invite) => invite.workspaceId === target.id && invite.email === email && invite.status === 'pending' && invite.listed,
      );
      if (!db.invites[token] && !pending)
        db.invites[token] = {
          workspaceId: target.id,
          email,
          expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
          status: 'pending',
          listed: true,
        };
      return HttpResponse.json(workspaceProjection(db, target, account), { status: 201 });
    });
  }),
  http.post('/api/workspaces/:id/invitations/:token/cancel', ({ request, params }) =>
    run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const denied = owned(access(target, account));
      if (denied || !account) return denied ?? signInRequired();
      const invite = db.invites[String(params.token)];
      if (!invite || invite.workspaceId !== target.id) return failure(404, { code: 'missing' });
      if (invite.status === 'pending') invite.status = 'cancelled';
      return HttpResponse.json(workspaceProjection(db, target, account));
    }),
  ),
  http.post('/api/workspaces/:id/members/:memberId/revoke', ({ request, params }) =>
    run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const denied = owned(access(target, account));
      if (denied || !account) return denied ?? signInRequired();
      const member = String(params.memberId) as AccountId;
      const membership = target.memberships[member];
      if (!membership || membership.role === 'owner' || !accounts[member]) return failure(404, { code: 'missing' });
      membership.revoked = true;
      return HttpResponse.json(workspaceProjection(db, target, account));
    }),
  ),
  http.put('/api/workspaces/:id/settings/files', async ({ request, params }) => {
    const input = await body(request, fileRules);
    if (!input) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const denied = owned(access(target, account));
      if (denied || !account) return denied ?? signInRequired();
      if (flags.has('settings-fail')) return failure(503, { code: 'offline' });
      target.fileSettings = {
        ...target.fileSettings,
        default: input.access,
        access: input.access === 'owner' ? 'private' : 'read',
        showEmptyFolders: input.folders === 'creators',
      };
      return HttpResponse.json(workspaceProjection(db, target, account));
    });
  }),
  http.put('/api/workspaces/:id/settings/module', async ({ request, params }) => {
    const input = await body(request, sourceChange);
    if (!input) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const denied = owned(access(target, account));
      if (denied || !account) return denied ?? signInRequired();
      if (target.template !== 'ttrpg') return failure(404, { code: 'missing' });
      if (flags.has('settings-fail')) return failure(503, { code: 'offline' });
      if (!changeSources(db, target, input)) return failure(400, { code: 'invalid' });
      return HttpResponse.json(workspaceProjection(db, target, account));
    });
  }),
  http.post('/api/workspaces/:id/export', ({ request, params }) =>
    run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const denied = owned(access(target, account));
      if (denied || !account) return denied ?? signInRequired();
      const state = exportProjection(db, target).state;
      if (state !== 'running') startExport(db, target, flags.has('export-fail'));
      return HttpResponse.json(exportProjection(db, target));
    }),
  ),
  http.get('/api/workspaces/:id/export/archive', ({ request, params }) =>
    run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const denied = owned(access(target, account));
      if (denied || !account) return denied ?? signInRequired();
      if (exportProjection(db, target).state !== 'done') return failure(409, { code: 'conflict' });
      return HttpResponse.json(archive(db, target, account));
    }),
  ),
];
