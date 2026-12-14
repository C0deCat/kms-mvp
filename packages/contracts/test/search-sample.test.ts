import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { searchResponse } from '../src/discovery';

// PW4-01b: a real response of the search service, recorded by services/search/tests/test_api.py.
const sample = JSON.parse(
  readFileSync(new URL('../../../services/search/tests/samples/search-response.json', import.meta.url), 'utf8'),
);

describe('PW4-01 search service sample', () => {
  it('parses with searchResponse', () => {
    const parsed = searchResponse.parse(sample);
    expect(parsed.ai).toBe('available');
    expect(parsed.results[0]).toMatchObject({ houseRule: true, material: 'house-rules', match: 'exact' });
  });
});
