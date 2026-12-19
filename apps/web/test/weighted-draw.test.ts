import { expect, it } from 'vitest';
import type { RecordRow } from '@kms/contracts';
import { drawCandidates, weightedDraw } from '../src/records/model';

// B-48-01 (US-48): boundary inputs of the weighted draw.
const card = (id: string): RecordRow => ({ id, title: id, database: 'npc' });
const row = (id: string, weight: string, related = 'card-' + id): RecordRow => ({
  id,
  title: id,
  database: 'encounters',
  values: { weight, related },
});
const cards = ['a', 'b', 'c'].map((id) => card('card-' + id));
const rows = [row('a', '3'), row('b', '2'), row('c', '1')];

it('draws in proportion to weight at the interval boundaries', () => {
  const candidates = drawCandidates(rows, cards);
  const pick = (random: number) => weightedDraw(candidates, random)?.row.id;
  expect(pick(0)).toBe('a');
  expect(pick(0.4999)).toBe('a');
  expect(pick(0.5001)).toBe('b');
  expect(pick(0.8333)).toBe('b');
  expect(pick(0.8334)).toBe('c');
  expect(pick(0.9999999)).toBe('c');
});

it('skips rows without a positive weight or an authorized card', () => {
  const candidates = drawCandidates(
    [row('zero', '0'), row('negative', '-2'), row('text', 'много'), row('hidden', '5', 'card-x'), row('b', '2')],
    cards,
  );
  expect(candidates.map(({ row }) => row.id)).toEqual(['b']);
  expect(weightedDraw(candidates, 0.99)?.target.id).toBe('card-b');
  expect(weightedDraw([], 0.5)).toBeUndefined();
});
