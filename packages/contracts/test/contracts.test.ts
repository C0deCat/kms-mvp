import { describe, expect, test } from 'vitest';
import { createWorkspace, invitation } from '../src';

describe('Phase 2 contracts', () => {
  const requestId = '550e8400-e29b-41d4-a716-446655440000';
  test('workspace names are trimmed, and whitespace alone is invalid', () => {
    expect(createWorkspace.parse({ name: '  Маяк  ', template: 'ttrpg', requestId }).name).toBe(
      'Маяк',
    );
    expect(createWorkspace.safeParse({ name: '  ', template: 'blank', requestId }).success).toBe(
      false,
    );
  });
  test('expired invitation responses expose only the status', () => {
    expect(
      invitation.parse({
        status: 'expired',
        name: 'Пепел Вейрмута',
        email: 'boris.kim@example.com',
      }),
    ).toEqual({ status: 'expired' });
  });
});
