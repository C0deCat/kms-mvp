import { expect, it } from 'vitest';
import { noteRecord } from '@kms/contracts';
import { aggregate, modes } from '../src/records/properties';
it('keeps long calculated lists readable and distinguishes unique values from counts', () => {
  const a = 'Я'.repeat(600);
  const list = aggregate('values', [a, a]);
  expect(list).toHaveLength(1202);
  expect(
    noteRecord.safeParse({
      id: 'entry',
      title: 'Test',
      database: 'npc',
      values: { 'field-long': list },
    }).success,
  ).toBe(true);
  expect(aggregate('unique', [a, '', a])).toBe(a);
  expect(aggregate('count', [a, '', a])).toBe('3');
  expect(modes('date')).not.toContain('sum');
  expect(modes('text')).not.toContain('earliest');
});
