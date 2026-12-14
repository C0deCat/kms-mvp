/**
 * Export the PW4 corpus: seed notes and records through the prototype's own access rules, and the
 * PDF passages of books.json. Run with `npm run corpus:build`; `--check` fails when corpus.json is stale.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import type { AccountId } from '@kms/contracts';
import { seed } from '../../apps/web/src/mocks/seed';
import { canOpen, noteProjection, readNote, serviceSeed } from '../../apps/web/src/mocks/notes';
import { demoBooks, sourcePassages } from '../../apps/web/src/mocks/discovery';
import { books, libraries, passageText } from './src/pdf';

type Profiles = { profiles: Record<string, { name: string; workspaces: Record<string, 'owner' | 'member'> }> };
export type Fragment = {
  id: string;
  workspace: string;
  type: 'pages' | 'databases' | 'pdf' | 'audio';
  title: string;
  text: string;
  translation?: string;
  lang: 'ru' | 'en';
  readers: string[];
  tags: string[];
  origin: { kind: 'note' | 'record' | 'audio' | 'pdf'; material?: string; book?: string; page?: number; anchor: string };
  source?: string;
  label?: string;
  houseRule?: boolean;
  replaces?: { fragment: string; book: string; page: number; mark: string; label: string };
};

// npm scripts run from the repository root; the bundle itself lives in test-results/.
const root = process.cwd().replace(/\\/g, '/') + '/';
const { profiles } = JSON.parse(readFileSync(root + 'services/search/profiles.json', 'utf8')) as Profiles;
serviceSeed.text = true;
const db = seed();
for (const [profile, entry] of Object.entries(profiles))
  for (const [workspace, role] of Object.entries(entry.workspaces))
    db.workspaces[workspace].memberships[profile as AccountId] = { role };

const fragments: Fragment[] = [];
const members = (workspace: string, owners = false) =>
  Object.keys(profiles).filter((id) => {
    const role = profiles[id].workspaces[workspace];
    return owners ? role === 'owner' : !!role;
  });
const textKinds = new Set(['text', 'heading', 'bulletList', 'orderedList', 'quote']);
const label = (book: string, page: number, heading: string) =>
  demoBooks[book as keyof typeof demoBooks].title.replace(/\.pdf$/, '') + ' с. ' + page + ' · ' + heading;

for (const workspace of Object.keys(libraries)) {
  const stored = db.workspaces[workspace];
  for (const material of stored.materials) {
    if (material.category !== 'pages') continue;
    const readable = members(workspace).filter((id) => canOpen(db, stored, material.id, id as AccountId));
    if (!readable.length) continue;
    // Group the text blocks by the profiles that can see them, so restricted blocks get their own fragment.
    const groups = new Map<string, { readers: string[]; blocks: { id: string; text: string }[] }>();
    const note = readNote(db, stored, material.id);
    const replaced = note.blocks.find((block) => block.replaces && block.target && block.sourceKind === 'pdf');
    for (const block of note.blocks) {
      if (!textKinds.has(block.kind) || block === replaced || !block.text) continue;
      const readers = readable.filter((id) =>
        noteProjection(db, stored, material.id, id as AccountId, false, false).blocks.some((item) => item.id === block.id),
      );
      if (!readers.length) continue;
      const key = readers.join(',');
      const group = groups.get(key) ?? { readers, blocks: [] };
      group.blocks.push({ id: block.id, text: block.text });
      groups.set(key, group);
    }
    if (![...groups.values()].some((group) => group.readers.length === readable.length))
      groups.set(readable.join(','), { readers: readable, blocks: [] });
    const title = (replaced && sourcePassages[material.id]?.title) || material.title;
    for (const group of groups.values()) {
      const whole = group.readers.length === readable.length;
      const passage = replaced?.target ? books[replaced.target]?.passages.find((item) => item.page === replaced.page) : undefined;
      fragments.push({
        id: workspace + '/note/' + material.id + (whole ? '' : '/' + group.blocks[0].id),
        workspace,
        type: 'pages',
        title,
        text: group.blocks.map((block) => block.text).join(' '),
        lang: 'ru',
        readers: group.readers,
        tags: replaced ? ['rules'] : [],
        origin: { kind: 'note', material: material.id, anchor: group.blocks[0]?.text ?? title },
        ...(replaced ? { source: 'Правила / Домашние правила', houseRule: true } : {}),
        ...(replaced && passage && whole
          ? {
              replaces: {
                fragment: workspace + '/pdf/' + replaced.target + '/' + passage.page,
                book: replaced.target!,
                page: passage.page,
                mark: passage.heading,
                label: label(replaced.target!, passage.page, passage.heading),
              },
            }
          : {}),
      });
    }
  }
  if (workspace === 'campaign')
    for (const [material, passage] of Object.entries(sourcePassages)) {
      if (material === 'house-rules') continue;
      const readers = members(workspace).filter((id) => canOpen(db, stored, material, id as AccountId));
      const audio = material === 'audio';
      fragments.push({
        id: workspace + '/' + (audio ? 'audio' : 'record') + '/' + material,
        workspace,
        type: audio ? 'audio' : 'databases',
        title: passage.title,
        text: passage.text,
        lang: 'ru',
        readers,
        tags: ['travel'],
        origin: { kind: audio ? 'audio' : 'record', material, anchor: passage.text },
        label: passage.label,
      });
    }
  for (const [book, access] of Object.entries(libraries[workspace])) {
    const data = books[book];
    for (const passage of data.passages)
      fragments.push({
        id: workspace + '/pdf/' + book + '/' + passage.page,
        workspace,
        type: 'pdf',
        title: passage.heading,
        text: passageText(passage),
        lang: data.lang,
        readers: members(workspace, access === 'owner'),
        tags: passage.tags ?? [],
        origin: { kind: 'pdf', book, page: passage.page, anchor: passage.heading },
        source: data.source,
      });
  }
}

// PDF pages are shared between libraries. Notes and records belong to the campaign seed.
const translations: Record<string, string> = JSON.parse(readFileSync(root + 'packages/corpus/translations.json', 'utf8'));
for (const fragment of fragments) {
  if (!fragment.text || (fragment.type !== 'pdf' && fragment.workspace !== 'campaign')) continue;
  const translation = translations[fragment.id.slice(fragment.workspace.length + 1)];
  if (translation) fragment.translation = translation;
}

fragments.sort((a, b) => a.id.localeCompare(b.id));
const output = JSON.stringify({ version: 1, fragments }, null, 1) + '\n';
const target = root + 'packages/corpus/corpus.json';
if (process.argv.includes('--check')) {
  let current = '';
  try {
    current = readFileSync(target, 'utf8');
  } catch {
    /* missing */
  }
  if (current.replace(/\r\n/g, '\n') !== output) {
    console.error('packages/corpus/corpus.json is stale: run npm run corpus:build');
    process.exit(1);
  }
  console.log('corpus.json is current: ' + fragments.length + ' fragments');
} else {
  writeFileSync(target, output);
  console.log('Wrote ' + fragments.length + ' fragments to packages/corpus/corpus.json');
}
