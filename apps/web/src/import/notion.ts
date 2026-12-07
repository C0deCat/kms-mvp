// Reads a Notion «Markdown & CSV» export (ADR 0070). Pure functions over the archive bytes, so
// the mock server and the unit tests share them, and the application can move them to a server.
import { strFromU8, unzipSync } from 'fflate';

export type KmsPropertyType =
  | 'title'
  | 'text'
  | 'number'
  | 'select'
  | 'multi'
  | 'date'
  | 'checkbox'
  | 'url'
  | 'files'
  | 'relation'
  | 'rollup'
  | 'person'
  | 'created'
  | 'edited';

export const propertyTypeLabels: Record<KmsPropertyType, string> = {
  title: 'Заголовок',
  text: 'Текст',
  number: 'Число',
  select: 'Выбор',
  multi: 'Несколько вариантов',
  date: 'Дата',
  checkbox: 'Флажок',
  url: 'Ссылка',
  files: 'Файлы',
  relation: 'Связь',
  rollup: 'Сводка',
  person: 'Человек',
  created: 'Время создания',
  edited: 'Время изменения',
};

/** Notion API property types, as the archive's schema names them. */
const notionTypes: Partial<Record<string, KmsPropertyType | 'formula' | 'button' | 'status'>> = {
  title: 'title',
  rich_text: 'text',
  text: 'text',
  number: 'number',
  select: 'select',
  multi_select: 'multi',
  date: 'date',
  checkbox: 'checkbox',
  url: 'url',
  email: 'text',
  phone_number: 'text',
  files: 'files',
  relation: 'relation',
  rollup: 'rollup',
  people: 'person',
  person: 'person',
  created_time: 'created',
  last_edited_time: 'edited',
  created_by: 'person',
  last_edited_by: 'person',
  formula: 'formula',
  button: 'button',
  status: 'status',
};

const unsupportedReasons = {
  formula: 'Вычисляемое поле «Формула»: значения не переносятся',
  button: 'Кнопка Notion: в KMS нет кнопок',
  status: 'Свойство «Статус» Notion: в KMS нет этого типа, значения не переносятся',
  unknown: 'Тип свойства не поддерживается: значения не переносятся',
};

const layoutNames: Record<string, string> = {
  board: 'Доска',
  gallery: 'Галерея',
  calendar: 'Календарь',
  list: 'Список',
  timeline: 'Хронология',
  chart: 'Диаграмма',
  feed: 'Лента',
  map: 'Карта',
  form: 'Форма',
};

export type ParsedBlock =
  | { kind: 'text' | 'heading' | 'bulletList' | 'orderedList' | 'quote'; text: string }
  | { kind: 'link'; text: string; target: string }
  | { kind: 'attachment'; text: string; target: string };

export type ParsedPage = {
  key: string;
  title: string;
  parent?: string;
  blocks: ParsedBlock[];
};

export type ParsedFile = {
  key: string;
  name: string;
  kind: 'pdf' | 'image' | 'audio' | 'document';
  mime: string;
  bytes: Uint8Array;
  page: string;
};

export type ParsedField = {
  name: string;
  type: KmsPropertyType;
  /** The related database's key, for a relation. */
  target?: string;
};

export type ParsedRecord = {
  title: string;
  body: string;
  values: Record<string, string>;
};

export type ParsedDatabase = {
  key: string;
  title: string;
  fields: ParsedField[];
  records: ParsedRecord[];
};

export type SkippedItem = { item: string; reason: string };

export type ParsedArchive = {
  pages: ParsedPage[];
  files: ParsedFile[];
  databases: ParsedDatabase[];
  skipped: SkippedItem[];
};

export class NotionArchiveError extends Error {
  constructor(public readonly reason: 'damaged' | 'not-notion') {
    super(reason);
  }
}

const notionId = /\s[0-9a-f]{32}$/;
const stripId = (name: string) => name.replace(notionId, '');
const baseName = (path: string) => path.split('/').pop() ?? path;
const withoutExtension = (name: string) => name.replace(/\.[^.]+$/, '');
const parentDir = (path: string) => path.split('/').slice(0, -1).join('/');

function resolvePath(from: string, relative: string) {
  const parts = parentDir(from).split('/').filter(Boolean);
  for (const part of decodeURIComponent(relative).split('/')) {
    if (part === '..') parts.pop();
    else if (part && part !== '.') parts.push(part);
  }
  return parts.join('/');
}

function mimeFor(name: string): Pick<ParsedFile, 'kind' | 'mime'> {
  const extension = name.split('.').pop()?.toLowerCase() ?? '';
  if (extension === 'pdf') return { kind: 'pdf', mime: 'application/pdf' };
  if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(extension))
    return { kind: 'image', mime: 'image/' + (extension === 'jpg' ? 'jpeg' : extension) };
  if (['mp3', 'wav', 'm4a', 'ogg'].includes(extension))
    return { kind: 'audio', mime: 'audio/' + extension };
  return { kind: 'document', mime: 'application/octet-stream' };
}

/** RFC 4180 rows, as Notion writes them, with its byte order mark. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  const source = text.replace(/^\ufeff/, '');
  for (let index = 0; index < source.length; index++) {
    const char = source[index];
    if (quoted) {
      if (char === '"' && source[index + 1] === '"') {
        cell += '"';
        index++;
      } else if (char === '"') quoted = false;
      else cell += char;
    } else if (char === '"') quoted = true;
    else if (char === ',') {
      row.push(cell);
      cell = '';
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && source[index + 1] === '\n') index++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else cell += char;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((line) => line.some((value) => value !== ''));
}

const relationCell = /^(.+?) \(([^()]+\.md)\)$/;
function relationTitles(cell: string) {
  return cell
    .split(/,\s(?=[^,]+\s\([^()]+\.md\))/)
    .map((part) => part.trim().match(relationCell)?.[1] ?? part.trim())
    .filter(Boolean);
}

function inferType(values: string[]): KmsPropertyType {
  const present = values.filter(Boolean);
  if (!present.length) return 'text';
  if (present.every((value) => relationCell.test(value.split(', ')[0]))) return 'relation';
  if (present.every((value) => /^(Yes|No)$/.test(value))) return 'checkbox';
  if (present.every((value) => /^-?\d+(\.\d+)?$/.test(value))) return 'number';
  if (present.every((value) => /^https?:\/\//.test(value))) return 'url';
  if (present.every((value) => !Number.isNaN(Date.parse(value)) && /\d{4}/.test(value)))
    return 'date';
  if (present.some((value) => value.includes(', '))) return 'multi';
  const distinct = new Set(present);
  if (distinct.size <= Math.max(2, Math.ceil(present.length / 3)) && distinct.size <= 12)
    return 'select';
  return 'text';
}

function formatValue(type: KmsPropertyType, value: string) {
  if (!value) return '';
  if (type === 'relation') return relationTitles(value).join(', ');
  if (type === 'date' || type === 'created' || type === 'edited') {
    const time = Date.parse(value + (/\d:\d\d/.test(value) ? '' : ' UTC'));
    if (Number.isNaN(time)) return value;
    const iso = new Date(time).toISOString();
    return type === 'date' ? iso.slice(0, 10) : iso.slice(0, 16).replace('T', ' ');
  }
  if (type === 'checkbox') return value === 'Yes' ? 'Да' : 'Нет';
  return value;
}

type SchemaProperty = { name: string; type: string; database?: string };
type SchemaDatabase = {
  file: string;
  title: string;
  properties: SchemaProperty[];
  views?: { name: string; layout: string }[];
};

function markdownBlocks(
  path: string,
  text: string,
  pageKeys: Set<string>,
  fileKeys: Set<string>,
): { title: string; blocks: ParsedBlock[] } {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  let title = stripId(withoutExtension(baseName(path)));
  const blocks: ParsedBlock[] = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    if (heading && heading[1] === '#' && !blocks.length && heading[2] === title) {
      title = heading[2];
      continue;
    }
    const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (image) {
      const target = resolvePath(path, image[2]);
      if (fileKeys.has(target)) blocks.push({ kind: 'attachment', text: baseName(target), target });
      continue;
    }
    const onlyLink = line.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (onlyLink) {
      const target = resolvePath(path, onlyLink[2]);
      if (pageKeys.has(target)) {
        blocks.push({ kind: 'link', text: onlyLink[1], target });
        continue;
      }
      if (fileKeys.has(target)) {
        blocks.push({ kind: 'attachment', text: baseName(target), target });
        continue;
      }
    }
    // Inline links become text, and a link to an imported page also becomes a link block.
    const inline = [...line.matchAll(/\[([^\]]+)\]\(([^)]+\.md)\)/g)];
    const plain = line.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
    if (heading) blocks.push({ kind: 'heading', text: heading[2] });
    else if (/^[-*]\s+/.test(line)) blocks.push({ kind: 'bulletList', text: plain.replace(/^[-*]\s+/, '') });
    else if (/^\d+\.\s+/.test(line)) blocks.push({ kind: 'orderedList', text: plain.replace(/^\d+\.\s+/, '') });
    else if (/^>\s?/.test(line)) blocks.push({ kind: 'quote', text: plain.replace(/^>\s?/, '') });
    else blocks.push({ kind: 'text', text: plain });
    for (const [, label, href] of inline) {
      const target = resolvePath(path, href);
      if (pageKeys.has(target)) blocks.push({ kind: 'link', text: label, target });
    }
  }
  return { title, blocks };
}

export function readNotionArchive(bytes: Uint8Array): ParsedArchive {
  let entries: Record<string, Uint8Array>;
  try {
    entries = unzipSync(bytes);
  } catch {
    throw new NotionArchiveError('damaged');
  }
  const paths = Object.keys(entries).filter((path) => !path.endsWith('/'));
  const csvFiles = paths.filter((path) => path.endsWith('.csv') && !path.endsWith('_all.csv'));
  const markdown = paths.filter((path) => path.endsWith('.md'));
  const exported = (path: string) => notionId.test(withoutExtension(baseName(path)));
  if (![...csvFiles, ...markdown].some(exported)) throw new NotionArchiveError('not-notion');

  let schema: { databases: SchemaDatabase[] } = { databases: [] };
  if (entries['notion-schema.json']) {
    try {
      schema = JSON.parse(strFromU8(entries['notion-schema.json']));
    } catch {
      throw new NotionArchiveError('damaged');
    }
  }

  const databaseDirs = new Set(csvFiles.map((path) => withoutExtension(path)));
  const recordPath = (path: string) => databaseDirs.has(parentDir(path));
  const pagePaths = markdown.filter((path) => !recordPath(path));
  const pageKeys = new Set(pagePaths);
  const fileKeys = new Set(
    paths.filter(
      (path) => !path.endsWith('.md') && !path.endsWith('.csv') && path !== 'notion-schema.json',
    ),
  );

  const pages: ParsedPage[] = pagePaths
    .sort((a, b) => a.split('/').length - b.split('/').length || a.localeCompare(b, 'ru'))
    .map((path) => {
      const { title, blocks } = markdownBlocks(path, strFromU8(entries[path]), pageKeys, fileKeys);
      const parent = parentDir(path);
      return { key: path, title, parent: parent && pageKeys.has(parent + '.md') ? parent + '.md' : undefined, blocks };
    });

  const files: ParsedFile[] = [...fileKeys]
    .filter((path) => !databaseDirs.has(parentDir(path)))
    .map((path) => ({
      key: path,
      name: baseName(path),
      ...mimeFor(path),
      bytes: entries[path],
      page: pageKeys.has(parentDir(path) + '.md') ? parentDir(path) + '.md' : '',
    }));

  const skipped: SkippedItem[] = [];
  const databases: ParsedDatabase[] = csvFiles.map((path) => {
    const title = stripId(withoutExtension(baseName(path)));
    const [header = [], ...rows] = parseCsv(strFromU8(entries[path]));
    const described = schema.databases.find((entry) => entry.file === path);
    const fields: ParsedField[] = [];
    const columns: { index: number; field: ParsedField }[] = [];
    header.forEach((name, index) => {
      const property = described?.properties.find((entry) => entry.name === name);
      const mapped: KmsPropertyType | 'formula' | 'button' | 'status' | 'unknown' = property
        ? (notionTypes[property.type] ?? 'unknown')
        : index === 0
          ? 'title'
          : inferType(rows.map((row) => row[index] ?? ''));
      if (mapped === 'formula' || mapped === 'button' || mapped === 'status' || mapped === 'unknown') {
        skipped.push({ item: title + ' › ' + name, reason: unsupportedReasons[mapped] });
        return;
      }
      const field: ParsedField = { name, type: index === 0 ? 'title' : mapped };
      if (field.type === 'relation') {
        const sample = rows.map((row) => row[index]).find(Boolean)?.match(relationCell)?.[2];
        const folder = sample ? parentDir(resolvePath(path, sample)) : '';
        const byName = schema.databases.find((entry) => entry.title === property?.database);
        field.target = byName ? byName.file : folder ? folder + '.csv' : undefined;
      }
      fields.push(field);
      columns.push({ index, field });
    });
    for (const property of described?.properties ?? [])
      if (!header.includes(property.name)) {
        const mapped = notionTypes[property.type];
        if (mapped === 'formula' || mapped === 'button' || mapped === 'status')
          skipped.push({ item: title + ' › ' + property.name, reason: unsupportedReasons[mapped] });
      }
    for (const view of described?.views ?? [])
      if (view.layout !== 'table')
        skipped.push({
          item: title + ' › ' + view.name,
          reason:
            'Представление «' +
            (layoutNames[view.layout] ?? view.layout) +
            '»: записи перенесутся, вид — нет',
        });
    const bodies = new Map(
      markdown
        .filter((entry) => parentDir(entry) === withoutExtension(path))
        .map((entry) => {
          const { title: recordTitle, blocks } = markdownBlocks(entry, strFromU8(entries[entry]), pageKeys, fileKeys);
          return [recordTitle, blocks.map((block) => block.text).join('\n')] as const;
        }),
    );
    const records = rows.map((row) => {
      const values: Record<string, string> = {};
      for (const { index, field } of columns)
        if (field.type !== 'title') values[field.name] = formatValue(field.type, row[index] ?? '');
      const recordTitle = row[0] ?? '';
      return { title: recordTitle, body: bodies.get(recordTitle) ?? '', values };
    });
    return { key: path, title, fields, records };
  });

  // Databases in code-point order of their titles, so Latin names lead, and skipped items in
  // database order, as the mapping shows them.
  databases.sort((a, b) => (a.title < b.title ? -1 : a.title > b.title ? 1 : 0));
  const order = new Map(databases.map((database, index) => [database.title, index]));
  skipped.sort(
    (a, b) => (order.get(a.item.split(' › ')[0]) ?? 0) - (order.get(b.item.split(' › ')[0]) ?? 0),
  );
  if (!pages.length && !databases.length) throw new NotionArchiveError('not-notion');
  return { pages, files, databases, skipped };
}

/** Russian number agreement: 1 страница, 2 страницы, 5 страниц. */
export function plural(count: number, [one, few, many]: [string, string, string]) {
  const tens = count % 100;
  const units = count % 10;
  const word =
    tens >= 11 && tens <= 14 ? many : units === 1 ? one : units >= 2 && units <= 4 ? few : many;
  return count + ' ' + word;
}
