import type { AccountId, FragmentComment, SearchHit } from '@kms/contracts';
import { bookBytes as buildBook, books } from '@kms/corpus/pdf';
import { accounts, type Database, type StoredWorkspace } from './seed';

import { ocrLanguage, ocrProjection, ocrText } from './files';
import { canReadAttachment, canOpen, noteProjection } from './notes';

export const restPassage =
  'Short Rest. During a short rest, adventurers can bind their wounds and check their equipment before continuing.';
const restRule = 'Короткий отдых в пути длится полчаса, если отряд остаётся на дороге.';
const words = { ru: 'короткий отдых', en: 'short rest' };
/** Title, page count and contents of the demo PDFs come from the shared corpus data (PW4-02). */
const bookMeta = (id: 'rest' | 'dmg' | 'chronicle') => ({
  title: books[id].title,
  pages: books[id].pages,
  toc: books[id].toc,
});
export const demoBooks = {
  rest: bookMeta('rest'),
  dmg: bookMeta('dmg'),
  chronicle: bookMeta('chronicle'),
};

export type BookId = keyof typeof demoBooks;
/**
 * The `library` scenario seeds the Files boards: every member reads PHB 2024.pdf, DMG 2024.pdf is
 * the owner's, and the chronicle book is not in the library. `run()` sets this per request.
 */
export const bookPolicy = { library: false };
export function canReadBook(workspace: string, book: string, owner: boolean): book is BookId {
  if (workspace !== 'campaign') return false;
  if (bookPolicy.library) return book === 'rest' || (book === 'dmg' && owner);
  return book === 'chronicle' || (book === 'rest' && owner);
}
/** The library facts of a seeded book: size, upload date and whether it has its own access. */
export const bookFiles: Partial<
  Record<BookId, { size: number; updated: number; access?: 'private' }>
> = {
  rest: { size: 46 * 1024 ** 2, updated: Date.parse('2026-11-12T12:00:00Z') },
  dmg: { size: 41 * 1024 ** 2, updated: Date.parse('2026-11-12T12:00:00Z'), access: 'private' },
  chronicle: { size: 41 * 1024 ** 2, updated: 0 },
};

const defaultComments = [
  {
    id: 'rest-group',
    author: accounts.owner.name,
    account: 'owner',
    audience: 'group',
    text: 'В пути действует домашнее правило.',
    page: 181,
    fragment: restPassage,
  },
  {
    id: 'rest-private',
    author: accounts.owner.name,
    account: 'owner',
    audience: 'private',
    text: 'Проверить заметки перед сессией.',
    page: 181,
    fragment: restPassage,
  },
] satisfies (FragmentComment & { account: AccountId })[];

export function bookComments(db: Database, workspace: string, book: BookId) {
  db.pdfComments ??= {};
  const key = workspace + '/' + book;
  return (db.pdfComments[key] ??=
    book === 'rest' ? defaultComments.map((item) => ({ ...item })) : []);
}

export function visibleComments(
  db: Database,
  workspace: string,
  book: BookId,
  account?: AccountId,
  owner = false,
) {
  return bookComments(db, workspace, book).filter(
    (item) => owner || item.audience === 'group' || item.account === account,
  );
}

export function listedBooks(workspace: string, owner: boolean, denied: boolean) {
  return denied
    ? []
    : Object.entries(demoBooks).flatMap(([id, book]) =>
        canReadBook(workspace, id, owner) ? [{ id, title: book.title }] : [],
      );
}

export const sourcePassages: Record<string, { title: string; text: string; label?: string }> = {
  'house-rules': { title: 'Отдых в пути', text: restRule },
  encounters: {
    title: 'Стоянки на дороге',
    text: 'Короткий отдых разрешён в укрытии.',
    label: 'Запись базы',
  },
  locations: {
    title: 'Соляные ворота',
    text: 'Короткий отдых у ворот прерывается при смене караула.',
    label: 'Запись базы',
  },
  audio: {
    title: 'Сессия 14 · аудиозапись',
    text: 'Короткий отдых у Соляных ворот.',
    label: 'Расшифровка · 00:24:12',
  },
};

function match(hit: SearchHit, query: string, ai: boolean): SearchHit[] {
  const term = query.toLocaleLowerCase().trim();
  if (!term) return [];
  const text = hit.excerpt.toLocaleLowerCase();
  if (text.includes(term) || hit.title.toLocaleLowerCase().includes(term))
    return [{ ...hit, mark: term }];
  if (!ai) return [];
  const other = term === words.en ? words.ru : term === words.ru ? words.en : '';
  if (other && text.includes(other)) return [{ ...hit, mark: other, match: 'crossLanguage' }];
  if (
    (term.includes('передышка') || term.includes('передохнуть')) &&
    (text.includes(words.ru) || text.includes(words.en))
  )
    return [
      {
        ...hit,
        mark: hit.lang === 'en' ? words.en : words.ru,
        match: 'semantic',
      },
    ];
  return [];
}

export function workspaceHits(
  db: Database,
  workspace: StoredWorkspace,
  account: AccountId | undefined,
  owner: boolean,
  query: string,
  ai: boolean,
  restDenied: boolean,
) {
  const hits: SearchHit[] = [];
  const quotes: {
    book: string;
    number: number;
    excerpt: string;
    link: { page: string; block: string; title: string };
  }[] = [];
  if (account) {
    for (const item of workspace.materials) {
      if (item.category === 'files' || !canOpen(db, workspace, item.id, account)) continue;
      const note =
        item.category === 'pages'
          ? noteProjection(db, workspace, item.id, account, restDenied, false)
          : undefined;
      for (const b of note?.blocks ?? []) {
        if (
          b.kind === 'quote' &&
          b.sourceKind === 'pdf' &&
          !b.replaces &&
          !b.unavailable &&
          b.target &&
          b.page &&
          b.text
        )
          quotes.push({
            book: b.target,
            number: b.page,
            excerpt: b.text,
            link: { page: item.id, block: b.id, title: item.title },
          });
      }
      const replaced = note?.blocks.find((entry) => entry.replaces);
      const readable = replaced && !replaced.unavailable && replaced.target && replaced.sourceKind;
      const isRestRule = item.id === 'house-rules' && workspace.id === 'campaign';
      const content = note?.blocks
        .filter(
          (entry) =>
            entry.kind === 'text' ||
            entry.kind === 'heading' ||
            entry.kind === 'bulletList' ||
            entry.kind === 'orderedList' ||
            // An ordinary quote is indexed on its original as a citation, so only a Replaces quote
            // makes the page itself match the passage (B-45-01).
            (entry.kind === 'quote' && !isRestRule && (entry.replaces || entry.sourceKind !== 'pdf')),
        )
        .map((entry) => entry.text)
        .filter(Boolean);
      hits.push({
        id: item.id,
        title: isRestRule ? sourcePassages['house-rules'].title : item.title,
        type: item.category,
        excerpt: content?.join(' ') || item.title,
        match: 'exact',
        lang: 'ru',
        houseRule: !!replaced,
        tag: replaced ? 'rules' : undefined,
        source: isRestRule ? 'Правила / Домашние правила' : undefined,
        replaces: readable
          ? isRestRule
            ? 'PHB 2024 с. 181 · Short Rest'
            : replaced.source + (replaced.page ? ' · с. ' + replaced.page : '')
          : undefined,
        replacement:
          replaced?.target && replaced.sourceKind && !replaced.unavailable
            ? {
                target: replaced.target,
                page: replaced.page,
                mark: replaced.text,
                kind: replaced.sourceKind,
              }
            : undefined,
      });
    }
  }
  if (account) {
    for (const [id, file] of Object.entries(db.files ?? {})) {
      if (!canReadAttachment(workspace, file, account, db) || !file.kind) continue;
      const recognized = ocrProjection(file)?.pages ?? 0;
      hits.push({
        id,
        title: file.name,
        type: file.kind === 'audio' ? 'audio' : 'pdf',
        uploadedFile: { folder: file.folder ?? '', kind: file.kind },
        excerpt: ocrText(file, recognized).join(' · ') || file.name,
        match: 'exact',
        lang: ocrLanguage(file),
      });
    }
  }
  if (workspace.id === 'campaign') {
    hits.push(
      {
        id: 'encounters',
        title: sourcePassages.encounters.title,
        type: 'databases',
        excerpt: sourcePassages.encounters.text,
        lang: 'ru',
        match: 'exact',
        tag: 'travel',
      },
      {
        id: 'locations',
        title: sourcePassages.locations.title,
        type: 'databases',
        excerpt: sourcePassages.locations.text,
        lang: 'ru',
        match: 'exact',
        tag: 'travel',
      },
    );
    if (!restDenied)
      hits.push({
        id: 'chronicle',
        title: demoBooks.chronicle.title,
        type: 'pdf',
        excerpt: 'Хроники Вейрмута, главы и заметки мастера.',
        lang: 'ru',
        match: 'exact',
        tag: 'travel',
        page: 1,
      });
    if (owner && !restDenied)
      hits.push({
        id: 'rest',
        title: 'Short Rest',
        type: 'pdf',
        source: 'Правила / PHB 2024.pdf',
        excerpt: restPassage,
        lang: 'en',
        match: 'exact',
        tag: 'rules',
        page: 181,
        replacedBy: 'Отдых в пути',
        comments: visibleComments(db, workspace.id, 'rest', account).filter(
          (item) => item.page === 181,
        ),
      });
    if (owner)
      hits.push({
        id: 'audio',
        title: sourcePassages.audio.title,
        type: 'audio',
        excerpt: sourcePassages.audio.text,
        lang: 'ru',
        match: 'exact',
        tag: 'travel',
      });
  }
  // Index visible quoted passages missing from the small demo corpus.
  const term = query.trim().toLocaleLowerCase();
  for (const { book, number, excerpt, link } of quotes) {
    const base = hits.find((h) => h.type === 'pdf' && h.id === book);
    if (!base || !term) continue;
    const text = excerpt.toLocaleLowerCase();
    const direct = text.includes(term);
    const samePage = base.page === number;
    const passage = samePage && base.excerpt.toLocaleLowerCase().includes(text);
    // Every quote inside a found passage cites it; a quote elsewhere on the page needs the query itself.
    if (!direct && !passage) continue;
    let hit = passage
      ? base
      : hits.find((h) => h.book === book && h.page === number && h.excerpt === excerpt);
    if (!hit) {
      hit = {
        type: 'pdf',
        id: book + '-quote-' + link.block,
        book,
        page: number,
        title: base.title,
        source: base.source,
        lang: base.lang,
        tag: base.tag,
        match: 'exact',
        excerpt,
      };
      hits.push(hit);
    }
    (hit.citations ??= []).push(link);
  }
  return hits.flatMap((hit) => match(hit, query, ai));
}

export function externalHits(query: string, ai: boolean) {
  const hits: SearchHit[] = [
    {
      id: 'reference-rest',
      title: 'Short Rest · Rules Glossary',
      type: 'references',
      source: 'Player’s Handbook 2024',
      excerpt: 'Short Rest uses a brief stop to recover before travelling again.',
      text: 'Characters can rest during a journey.\n\n- Find a safe location.\n- Decide when to continue.',
      match: 'exact',
      lang: 'en',
      url: 'https://5e.tools/variantrules.html#short%20rest_xphb',
    },
  ];
  return hits.flatMap((hit) => match(hit, query, ai));
}

/** Build an original fixture with a text layer from the shared corpus data (PW4-02). */
export function bookBytes(book: BookId) {
  return buildBook(book, demoBooks[book].pages);
}
