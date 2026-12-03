import { delay, http, HttpResponse } from 'msw';
import {
  accountId,
  createWorkspace,
  savePage,
  type AccountId,
  type ApiFailure,
  type Invitation,
  type WorkspaceSummary,
} from '@kms/contracts';
import { parseScenario } from '../scenarios';
import { resetDatabase, transaction } from './database';
import { accounts, initialMaterials, type Database, type StoredWorkspace } from './seed';

type Flags = ReturnType<typeof parseScenario>;
const failure = (status: number, body: ApiFailure) => HttpResponse.json(body, { status });
const signInRequired = () => failure(401, { code: 'unauthenticated' });
const campaignMemberCounts: Record<string, number> = { npc: 31, locations: 22, files: 84 };

function readAccount(request: Request) {
  return accountId.safeParse(request.headers.get('x-kms-demo-account')).data;
}

function run(
  request: Request,
  action: (db: Database, account: AccountId | undefined, flags: Flags) => Response,
) {
  const account = readAccount(request);
  const flags = parseScenario(request.headers.get('x-kms-demo-scenario'));
  if (flags.has('offline')) return failure(503, { code: 'offline' });
  return transaction((db) => {
    const campaign = db.workspaces.campaign;
    if (account === 'boris' && flags.has('revoked'))
      campaign.memberships.boris = { role: 'member', revoked: true };
    else if (account === 'boris' && flags.has('member') && !campaign.memberships.boris) {
      campaign.memberships.boris = { role: 'member', welcome: true };
    }
    return action(db, account, flags);
  });
}

function access(
  workspace: StoredWorkspace | undefined,
  account: AccountId | undefined,
  lostEdits = false,
) {
  if (!account) return signInRequired();
  const membership = workspace?.memberships?.[account];
  if (membership?.revoked)
    return failure(403, { code: 'revoked', knownWorkspace: workspace?.name, lostEdits });
  if (!workspace || !membership) return failure(404, { code: 'denied' });
  return membership;
}

function summaries(db: Database, account: AccountId) {
  return Object.values(db.workspaces).flatMap((workspace): WorkspaceSummary[] => {
    const membership = workspace.memberships[account];
    if (!membership || membership.revoked) return [];
    return [
      {
        id: workspace.id,
        name: workspace.name,
        template: workspace.template,
        role: membership.role,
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
    return { status: 'accepted', name: workspace.name, workspaceId: workspace.id };
  }
  if (invite.status !== 'pending' || Date.now() >= invite.expiresAt) return { status: 'expired' };
  const name = workspace.name;
  const inviter = accounts.owner.name;
  const maskedEmail = invite.email[0] + '•••@' + invite.email.split('@')[1];
  if (!account)
    return { status: 'sign-in', name, inviter, maskedEmail, expiresAt: invite.expiresAt };
  if (!sameAddress) return { status: 'wrong-account', inviter, maskedEmail };
  return { status: 'ready', name, inviter, email: invite.email, expiresAt: invite.expiresAt };
}

export const handlers = [
  http.get('/api/session', ({ request }) =>
    run(request, (_, account) =>
      account ? HttpResponse.json(accounts[account]) : signInRequired(),
    ),
  ),
  http.get('/api/workspaces', ({ request }) =>
    run(request, (db, account) =>
      account ? HttpResponse.json(summaries(db, account)) : signInRequired(),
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
    run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(
        target,
        account,
        request.headers.get('x-kms-demo-unsaved') === 'yes',
      );
      if (membership instanceof Response) return membership;
      const materials = target.materials
        .filter((item) => !item.ownerOnly || membership.role === 'owner')
        .map(({ ownerOnly, ...item }) => ({
          ...item,
          count:
            target.id === 'campaign' && membership.role === 'member'
              ? (campaignMemberCounts[item.id] ?? item.count)
              : item.count,
        }));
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
        banner,
        materials,
      });
    }),
  ),
  http.post('/api/workspaces/:id/banner', ({ request, params }) =>
    run(request, (db, account) => {
      const membership = access(db.workspaces[String(params.id)], account);
      if (membership instanceof Response) return membership;
      membership.dismissed = true;
      return new HttpResponse(null, { status: 204 });
    }),
  ),
  http.get('/api/workspaces/:id/pages/:pageId', ({ request, params }) =>
    run(request, (db, account) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      const entry = target.materials.find(
        (item) => item.id === params.pageId && (!item.ownerOnly || membership.role === 'owner'),
      );
      if (!entry) return failure(404, { code: 'missing' });
      return HttpResponse.json({ ...entry, body: db.pages[target.id + '/' + entry.id] ?? '' });
    }),
  ),
  http.put('/api/workspaces/:id/pages/:pageId', async ({ request, params }) => {
    const body = savePage.safeParse(await request.json());
    if (!body.success) return failure(400, { code: 'invalid' });
    return run(request, (db, account, flags) => {
      const target = db.workspaces[String(params.id)];
      const membership = access(
        target,
        account,
        body.data.body !== db.pages[String(params.id) + '/' + String(params.pageId)],
      );
      if (membership instanceof Response) return membership;
      if (flags.has('save-conflict')) return failure(409, { code: 'conflict' });
      const page = target.materials.find(
        (item) =>
          item.id === params.pageId &&
          item.category === 'pages' &&
          (!item.ownerOnly || membership.role === 'owner'),
      );
      if (!page) return failure(404, { code: 'missing' });
      db.pages[target.id + '/' + page.id] = body.data.body;
      return new HttpResponse(null, { status: 204 });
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
