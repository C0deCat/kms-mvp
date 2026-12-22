import { HttpResponse } from 'msw';
import { accountId, type AccountId, type ApiFailure } from '@kms/contracts';
import { parseScenario } from '../scenarios';
import { coastMap } from './coast-map';
import { transaction } from './database';
import { addLibrary, helperFor, settleRecaps } from './files';
import { personalNote } from './notes';
import { bookPolicy } from './discovery';
import { aiAvailable } from './settings';
import type { Database, StoredWorkspace } from './seed';
import { addImportWorkspace } from './imports';

export type Flags = ReturnType<typeof parseScenario>;

/** AI is available when the account's connection exists and supports the task (ADR 0045, ADR 0069). */
export const hasAi = (
  db: Database,
  account: AccountId | undefined,
  flags: Flags,
  task: 'speech' | 'text' | 'search' = 'search',
) => aiAvailable(db, account, flags.has('no-ai'), task);
export const failure = (status: number, body: ApiFailure) => HttpResponse.json(body, { status });
export const signInRequired = () => failure(401, { code: 'unauthenticated' });

export function readAccount(request: Request) {
  return accountId.safeParse(request.headers.get('x-kms-demo-account')).data;
}

/** The `team` scenario gives the campaign the members of the screen 9 and 12 boards. */
function addTeam(db: Database) {
  const campaign = db.workspaces.campaign;
  campaign.memberships.boris ??= { role: 'member' };
  campaign.memberships.anya ??= { role: 'member' };
  campaign.memberships.oleg ??= { role: 'member' };
  db.workspaces['one-shots'].memberships.anya ??= { role: 'member' };
  addBoardFiles(db);
  // Vika's computer runs the paired helper, as on the KMS settings board.
  const helper = helperFor(db, 'owner');
  if (helper.paired === undefined) helper.paired = true;
}

/** The files the Session 14 board shows. Seeded on first use, so the Phase 5 file fixtures stay as they were. */
export function addBoardFiles(db: Database) {
  const files = (db.files ??= {});
  files['coast-map'] ??= {
    workspace: 'campaign',
    name: 'Карта побережья.png',
    owner: 'owner',
    folder: 'maps-files',
    kind: 'image',
    size: 182_000,
    updated: Date.parse('2026-11-28T18:00:00Z'),
    src: coastMap,
    alt: 'Карта побережья: Вейрмут, Северная переправа и сторожка',
  };
  files.handout ??= {
    workspace: 'campaign',
    name: 'Письмо смотрителя.pdf',
    owner: 'owner',
    kind: 'document',
    size: 64_000,
    updated: Date.parse('2026-11-29T18:00:00Z'),
  };
}

export function run(
  request: Request,
  action: (db: Database, account: AccountId | undefined, flags: Flags) => Response,
) {
  const account = readAccount(request);
  const flags = parseScenario(request.headers.get('x-kms-demo-scenario'));
  if (flags.has('offline')) return failure(503, { code: 'offline' });
  return transaction((db) => {
    const campaign = db.workspaces.campaign;
    if (flags.has('team')) addTeam(db);
    if (flags.has('import')) addImportWorkspace(db);
    bookPolicy.library = flags.has('library');
    if (bookPolicy.library) addLibrary(db);
    if (account === 'boris' && flags.has('revoked'))
      campaign.memberships.boris = { role: 'member', revoked: true };
    else if (account === 'boris' && flags.has('member') && !campaign.memberships.boris) {
      campaign.memberships.boris = { role: 'member', welcome: true };
    }
    if (account === 'anya' && flags.has('reader')) campaign.memberships.anya ??= { role: 'member' };
    if (campaign.memberships.boris) personalNote(campaign);
    settleRecaps(db);
    return action(db, account, flags);
  });
}

export function access(
  workspace: StoredWorkspace | undefined,
  account: AccountId | undefined,
  lostEdits = false,
) {
  if (!account) return signInRequired();
  const membership = workspace?.memberships?.[account];
  if (membership?.revoked)
    return failure(403, {
      code: 'revoked',
      knownWorkspace: workspace?.name,
      lostEdits,
    });
  if (!workspace || !membership) return failure(404, { code: 'denied' });
  return membership;
}
