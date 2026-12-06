import { http, HttpResponse } from 'msw';
import { z } from 'zod';
import { boardAccessChange, boardSave, chatPost, memberPreferences, type AccountId } from '@kms/contracts';
import {
  boardLevel,
  boardProjection,
  chatFor,
  diceKey,
  openSessionBoard,
  pinKey,
  postMessage,
  publicMessage,
  readBoard,
  rollDice,
  saveItems,
} from './boards';
import { canOpen, canReadAttachment, projectedRecords, readNote, visibleAudience } from './notes';
import { access, addBoardFiles, failure, run, signInRequired } from './run';
import { accounts } from './seed';

const params = (value: Record<string, unknown>) => ({
  workspace: String(value.id),
  board: String(value.boardId),
});

/** A closed board and a missing one answer the same, with no board data (S09-B3, S09-B8). */
const closed = () => failure(404, { code: 'missing' });

async function body<T>(request: Request, schema: z.ZodType<T>) {
  try {
    const parsed = schema.safeParse(await request.json());
    return parsed.success ? parsed.data : undefined;
  } catch {
    return undefined;
  }
}

export const boardHandlers = [
  http.get('/api/workspaces/:id/boards/:boardId', ({ request, params: raw }) =>
    run(request, (db, account) => {
      const { workspace, board } = params(raw);
      const target = db.workspaces[workspace];
      const membership = access(target, account);
      if (membership instanceof Response || !account) return membership as Response;
      if (workspace === 'campaign') addBoardFiles(db);
      const projection = boardProjection(db, target, board, account);
      return projection ? HttpResponse.json(projection) : closed();
    }),
  ),
  http.put('/api/workspaces/:id/boards/:boardId', async ({ request, params: raw }) => {
    const input = await body(request, boardSave);
    if (!input) return failure(400, { code: 'invalid' });
    return run(request, (db, account) => {
      const { workspace, board } = params(raw);
      const target = db.workspaces[workspace];
      const membership = access(target, account);
      if (membership instanceof Response || !account) return membership as Response;
      const stored = readBoard(db, target, board);
      if (!stored) return closed();
      const level = boardLevel(target, stored, account);
      if (level === 'none') return closed();
      if (level !== 'edit') return failure(403, { code: 'denied' });
      saveItems(db, target, board, account, input.items);
      return HttpResponse.json(boardProjection(db, target, board, account));
    });
  }),
  http.put('/api/workspaces/:id/boards/:boardId/access', async ({ request, params: raw }) => {
    const input = await body(request, boardAccessChange);
    if (!input) return failure(400, { code: 'invalid' });
    return run(request, (db, account) => {
      const { workspace, board } = params(raw);
      const target = db.workspaces[workspace];
      const membership = access(target, account);
      if (membership instanceof Response || !account) return membership as Response;
      const stored = readBoard(db, target, board);
      if (!stored || boardLevel(target, stored, account) === 'none') return closed();
      if (stored.creator !== account) return failure(403, { code: 'denied' });
      if (input.general) stored.general = input.general;
      if (input.member) {
        const id = input.member.id as AccountId;
        if (!target.memberships[id] || id === stored.creator) return failure(400, { code: 'invalid' });
        stored.grants[id] = input.member.level;
      }
      return HttpResponse.json(boardProjection(db, target, board, account));
    });
  }),
  http.get('/api/workspaces/:id/boards/:boardId/chat', ({ request, params: raw }) =>
    run(request, (db, account) => {
      const { workspace, board } = params(raw);
      const target = db.workspaces[workspace];
      const membership = access(target, account);
      if (membership instanceof Response || !account) return membership as Response;
      const stored = readBoard(db, target, board);
      if (!stored || boardLevel(target, stored, account) === 'none') return closed();
      return HttpResponse.json(chatFor(db, target, board).map((message) => publicMessage(message, account)));
    }),
  ),
  http.post('/api/workspaces/:id/boards/:boardId/chat', async ({ request, params: raw }) => {
    const input = await body(request, chatPost);
    if (!input) return failure(400, { code: 'invalid' });
    return run(request, (db, account) => {
      const { workspace, board } = params(raw);
      const target = db.workspaces[workspace];
      const membership = access(target, account);
      if (membership instanceof Response || !account) return membership as Response;
      const stored = readBoard(db, target, board);
      if (!stored || boardLevel(target, stored, account) === 'none') return closed();
      const message = postMessage(db, target, board, account, input);
      if (message === 'invalid') return failure(400, { code: 'invalid' });
      return HttpResponse.json(publicMessage(message, account), { status: 201 });
    });
  }),
  http.post('/api/workspaces/:id/sessions/:sessionId/board', ({ request, params: raw }) =>
    run(request, (db, account) => {
      const target = db.workspaces[String(raw.id)];
      const membership = access(target, account);
      if (membership instanceof Response || !account) return membership as Response;
      const session = String(raw.sessionId);
      if (!canOpen(db, target, session, account)) return failure(404, { code: 'missing' });
      const note = readNote(db, target, session);
      const block = note.blocks.find((item) => item.kind === 'board');
      if (note.owner !== account && (!block || !visibleAudience(target, block, account)))
        return failure(403, { code: 'denied' });
      const result = openSessionBoard(db, target, session, account);
      return result ? HttpResponse.json(result) : failure(404, { code: 'missing' });
    }),
  ),
  http.get('/api/workspaces/:id/board-targets', ({ request, params: raw }) =>
    run(request, (db, account) => {
      const target = db.workspaces[String(raw.id)];
      const membership = access(target, account);
      if (membership instanceof Response || !account) return membership as Response;
      return HttpResponse.json({
        pages: target.materials
          .filter((item) => item.category === 'pages' && canOpen(db, target, item.id, account))
          .map((item) => ({ id: item.id, title: item.title })),
        records: projectedRecords(db, target, account).map((record) => ({
          id: record.id,
          title: record.title,
          database: record.database,
        })),
        files: Object.entries(db.files ?? {})
          .filter(([, file]) => canReadAttachment(target, file, account, db))
          .map(([id, file]) => ({ id, title: file.name, kind: file.kind ?? 'document' })),
      });
    }),
  ),
  http.get('/api/workspaces/:id/preferences', ({ request, params: raw }) =>
    run(request, (db, account) => {
      const target = db.workspaces[String(raw.id)];
      const membership = access(target, account);
      if (membership instanceof Response || !account) return membership as Response;
      return HttpResponse.json({ dicePinned: !!db.dicePins?.[pinKey(target, account)] });
    }),
  ),
  http.put('/api/workspaces/:id/preferences', async ({ request, params: raw }) => {
    const input = await body(request, memberPreferences);
    if (!input) return failure(400, { code: 'invalid' });
    return run(request, (db, account) => {
      const target = db.workspaces[String(raw.id)];
      const membership = access(target, account);
      if (membership instanceof Response || !account) return membership as Response;
      (db.dicePins ??= {})[pinKey(target, account)] = input.dicePinned;
      return HttpResponse.json(input);
    });
  }),
  http.post('/api/workspaces/:id/pages/:pageId/dice/:blockId', ({ request, params: raw }) =>
    run(request, (db, account) => {
      if (!account) return signInRequired();
      const target = db.workspaces[String(raw.id)];
      const membership = access(target, account);
      if (membership instanceof Response) return membership;
      const page = String(raw.pageId);
      if (!canOpen(db, target, page, account)) return failure(404, { code: 'missing' });
      const block = readNote(db, target, page).blocks.find(
        (item) => item.id === String(raw.blockId) && item.kind === 'dice',
      );
      if (!block || !visibleAudience(target, block, account) || target.template !== 'ttrpg')
        return failure(404, { code: 'missing' });
      const result = rollDice(block.expression ?? '');
      if (!result) return failure(400, { code: 'invalid' });
      const rolls = ((db.diceRolls ??= {})[diceKey(target, page, block.id)] ??= []);
      rolls.unshift({ ...result, author: accounts[account].name, at: Date.now() });
      rolls.splice(5);
      return HttpResponse.json(rolls);
    }),
  ),
];
