import type { AccountId, FragmentComment, SearchHit } from '@kms/contracts';
import { accounts, type Database, type StoredWorkspace } from './seed';

import { ocrLanguage, ocrProjection, ocrText } from './files';
import { canReadAttachment, canOpen, noteProjection } from './notes';

export const restPassage =
  'Short Rest. During a short rest, adventurers can bind their wounds and check their equipment before continuing.';
const restRule = 'Короткий отдых в пути длится полчаса, если отряд остаётся на дороге.';
const words = { ru: 'короткий отдых', en: 'short rest' };
export const demoBooks = {
  rest: {
    title: 'PHB 2024.pdf',
    pages: 384,
    toc: [
      { title: 'Введение', page: 1, level: 1 },
      { title: 'Правила отдыха', page: 180, level: 1 },
      { title: 'Короткий отдых', page: 181, level: 2 },
      { title: 'Отдых в дороге', page: 182, level: 3 },
      { title: 'Длительный отдых', page: 192, level: 2 },
      { title: 'Указатель', page: 380, level: 1 },
    ],
  },
  dmg: {
    title: 'DMG 2024.pdf',
    pages: 320,
    toc: [
      { title: 'Введение', page: 1, level: 1 },
      { title: 'Создание приключений', page: 24, level: 1 },
      { title: 'Ловушки', page: 120, level: 1 },
      { title: 'Сокровища', page: 200, level: 1 },
      { title: 'Указатель', page: 316, level: 1 },
    ],
  },
  chronicle: {
    title: 'Хроники Вейрмута · книга мастера.pdf',
    pages: 212,
    toc: [
      { title: 'Введение', page: 1, level: 1 },
      ...Array.from({ length: 12 }, (_, index) => [
        { title: 'Глава ' + (index + 1), page: 8 + index * 16, level: 1 },
        {
          title: 'Сцены главы ' + (index + 1),
          page: 10 + index * 16,
          level: 2,
        },
        {
          title: index === 4 ? 'Ловушки опор' : 'Заметки мастера ' + (index + 1),
          page: 12 + index * 16,
          level: 3,
        },
      ]).flat(),
      { title: 'Указатель', page: 210, level: 1 },
    ],
  },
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
export const bookFiles: Partial<Record<BookId, { size: number; updated: number; access?: 'private' }>> = {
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
  if (account) {
    for (const item of workspace.materials) {
      if (item.category === 'files' || !canOpen(db, workspace, item.id, account)) continue;
      const note =
        item.category === 'pages'
          ? noteProjection(db, workspace, item.id, account, restDenied, false)
          : undefined;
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
            (entry.kind === 'quote' && !isRestRule),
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
        id, title: file.name, type: file.kind === 'audio' ? 'audio' : 'pdf',
        uploadedFile: { folder: file.folder ?? '', kind: file.kind },
        excerpt: ocrText(file, recognized).join(' · ') || file.name, match: 'exact', lang: ocrLanguage(file),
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

/** Build an original fixture with a text layer so PDF.js can extract the matching passage. */
export function bookBytes(book: BookId) {
  const { pages } = demoBooks[book];
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Count ' +
      pages +
      ' /Kids [' +
      Array.from({ length: pages }, (_, i) => 4 + i * 2 + ' 0 R').join(' ') +
      '] >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];
  for (let page = 1; page <= pages; page++) {
    const passage =
      book === 'rest' && page === 181
        ? [
            'Short Rest',
            'During a short rest, adventurers can bind their wounds',
            'and check their equipment before continuing.',
          ]
        : [
            "The Wayfarer's Notes",
            'Read the section before continuing your journey.',
            'Keep your place with the table of contents.',
          ];
    const contents =
      'BT /F1 25 Tf 60 750 Td (' +
      passage[0] +
      ') Tj 0 -42 Td /F1 14 Tf (' +
      passage[1] +
      ') Tj 0 -22 Td (' +
      passage[2] +
      ') Tj ET BT /F1 11 Tf 295 42 Td (' +
      page +
      ') Tj ET';
    objects.push(
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ' +
        (3 + page * 2) +
        ' 0 R >>',
      '<< /Length ' + contents.length + ' >>\nstream\n' + contents + '\nendstream',
    );
  }
  let file = '%PDF-1.4\n';
  const offsets = objects.map((body, index) => {
    const offset = file.length;
    file += index + 1 + ' 0 obj\n' + body + '\nendobj\n';
    return offset;
  });
  const index = file.length;
  file +=
    'xref\n0 ' +
    (objects.length + 1) +
    '\n0000000000 65535 f \n' +
    offsets.map((offset) => String(offset).padStart(10, '0') + ' 00000 n \n').join('') +
    'trailer\n<< /Size ' +
    (objects.length + 1) +
    ' /Root 1 0 R >>\nstartxref\n' +
    index +
    '\n%%EOF\n';
  return new TextEncoder().encode(file);
}
