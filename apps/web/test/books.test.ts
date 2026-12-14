import { describe, expect, it } from 'vitest';
import { books, pageLines, passageText, pdfString } from '@kms/corpus/pdf';
import { bookBytes } from '../src/mocks/discovery';

// PW4-02c: the prototype's PDFs draw the same passages the search index stores.
describe('PW4-02 shared PDF data', () => {
  it('draws every passage of books.json on its page', () => {
    for (const id of ['rest', 'dmg', 'chronicle'] as const) {
      const file = new TextDecoder('latin1').decode(bookBytes(id));
      for (const passage of books[id].passages)
        for (const line of pageLines(id, passage.page)) expect(file).toContain(pdfString(line));
    }
  });
  it('keeps the existing Short Rest passage', () => {
    const passage = books.rest.passages.find((item) => item.page === 181)!;
    expect(passageText(passage)).toBe(
      'Short Rest. During a short rest, adventurers can bind their wounds and check their equipment before continuing.',
    );
  });
});
