import { z } from 'zod';

// Boards (ADR 0048), the board chat with the TTRPG dice extension (ADR 0049, ADR 0052).

export const boardItemKind = z.enum(['note', 'text', 'shape', 'arrow', 'image', 'page', 'hidden']);
const coordinate = z.number().min(-20000).max(20000);
const size = z.number().min(24).max(4000);

/** What the editor stores. A `target` names a page, a record (`record:<id>`), a file (`file:<id>`) or a PDF passage (`pdf:<book>:<page>`). */
export const boardItemInput = z.object({
  id: z.string().min(1).max(80),
  kind: boardItemKind.exclude(['hidden']),
  x: coordinate,
  y: coordinate,
  w: size.optional(),
  h: size.optional(),
  x2: coordinate.optional(),
  y2: coordinate.optional(),
  tone: z.enum(['amber', 'sky', 'moss']).optional(),
  shape: z.enum(['rect', 'ellipse']).optional(),
  text: z.string().max(2000).optional(),
  target: z.string().max(200).optional(),
});

/** What a viewer receives. A preview of a material the viewer cannot open is `hidden`, with no target, title, type or excerpt. */
export const boardItem = z.object({
  id: z.string(),
  kind: boardItemKind,
  x: z.number(),
  y: z.number(),
  w: z.number().optional(),
  h: z.number().optional(),
  x2: z.number().optional(),
  y2: z.number().optional(),
  tone: z.enum(['amber', 'sky', 'moss']).optional(),
  shape: z.enum(['rect', 'ellipse']).optional(),
  text: z.string().optional(),
  author: z.string().optional(),
  target: z.string().optional(),
  title: z.string().optional(),
  kindLabel: z.string().optional(),
  icon: z.string().optional(),
  excerpt: z.string().optional(),
  src: z.string().optional(),
  alt: z.string().optional(),
  caption: z.string().optional(),
});

export const boardLevel = z.enum(['edit', 'read', 'none']);
export const boardMember = z.object({
  id: z.string(),
  name: z.string(),
  level: boardLevel,
  owner: z.boolean().optional(),
  creator: z.boolean().optional(),
});

export const board = z.object({
  id: z.string(),
  title: z.string(),
  session: z.object({ id: z.string(), title: z.string() }).optional(),
  private: z.boolean(),
  general: boardLevel,
  members: z.array(boardMember),
  /** Everyone who can open the board, for the chat's audience line. */
  audience: z.array(z.string()),
  canEdit: z.boolean(),
  canManage: z.boolean(),
  module: z.boolean(),
  items: z.array(boardItem),
  created: z.boolean().optional(),
});

export const boardSave = z.object({ items: z.array(boardItemInput).max(500) });
export const boardAccessChange = z.object({
  general: boardLevel.optional(),
  member: z.object({ id: z.string(), level: boardLevel }).optional(),
});

export const chatMessage = z.object({
  id: z.string(),
  kind: z.enum(['text', 'roll', 'event']),
  author: z.string(),
  authorId: z.string().optional(),
  at: z.number(),
  text: z.string().optional(),
  label: z.string().optional(),
  expression: z.string().optional(),
  dice: z.array(z.number()).optional(),
  modifier: z.number().optional(),
  total: z.number().optional(),
});
export const boardChat = z.array(chatMessage);
export const chatPost = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('text'), text: z.string().trim().min(1).max(4000), requestId: z.string().max(80) }),
  z.object({ kind: z.literal('roll'), expression: z.string().max(40), requestId: z.string().max(80) }),
]);

export const memberPreferences = z.object({ dicePinned: z.boolean() });

export const diceRoll = z.object({
  author: z.string(),
  at: z.number(),
  expression: z.string(),
  dice: z.array(z.number()),
  modifier: z.number(),
  total: z.number(),
});

/** One validation for the chat form, `/roll` and the dice block (ADR 0049, ADR 0050). */
export function parseDice(expression: string) {
  const match = expression
    .trim()
    .replace(/−/g, '-')
    .match(/^(\d+)d(\d+)([+-]\d+)?$/i);
  if (!match) return null;
  const count = Number(match[1]);
  const sides = Number(match[2]);
  const modifier = Number(match[3] ?? 0);
  if (count < 1 || count > 100 || sides < 2 || sides > 1000 || !Number.isSafeInteger(modifier))
    return null;
  return { expression: match[0].toLowerCase(), count, sides, modifier };
}

export type Board = z.infer<typeof board>;
export type BoardItem = z.infer<typeof boardItem>;
export type BoardItemInput = z.infer<typeof boardItemInput>;
export type BoardLevel = z.infer<typeof boardLevel>;
export type ChatMessage = z.infer<typeof chatMessage>;
export type ChatPost = z.infer<typeof chatPost>;
export type DiceRoll = z.infer<typeof diceRoll>;
