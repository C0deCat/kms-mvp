import type { Note, RecordFilter } from '@kms/contracts';
import type { ChoiceOption, ChoiceTone, DataTableCell } from '@kms/ui';

export type RecordRow = Note['records'][number];
export const recordStorageKey = (workspace: string, source: string, member?: string) =>
  'kms:records:' + member + ':' + workspace + ':' + source;
export type Column = {
  definition?: import('@kms/contracts').RecordProperty;
  id: string;
  label: string;
  icon?: string;
  target?: string;
};
const registered = new Map<string, Column[]>();
/** Imported databases bring their own columns (ADR 0070). */
export function registerColumns(schemas: Record<string, Column[]> | undefined) {
  for (const [source, columns] of Object.entries(schemas ?? {})) registered.set(source, columns);
}
export type View = {
  hiddenFields?: string[];
  name: string;
  filter: RecordFilter;
  sorts: { property: string; descending: boolean }[];
  columns: string[];
  widths: Record<string, number>;
  group: string;
  wrap: boolean;
};
export type Template = { id: string; name: string; values: Record<string, string>; body: string };
export const emptyFilter: RecordFilter = { operator: 'И', conditions: [] };

export function columnsFor(source: string, edit: boolean): Column[] {
  const imported = registered.get(source);
  if (imported) return imported;
  const title = { id: 'title', label: source === 'npc' ? 'Имя' : 'Название', icon: 'text' };
  switch (source) {
    case 'npc':
    case 'gm-npc':
      return [
        title,
        { id: 'location', label: 'Локация', icon: 'relation' },
        { id: 'faction', label: 'Фракция', icon: 'relation' },
        { id: 'sessions', label: 'Сессии', icon: 'list' },
        { id: 'owner', label: 'Ответственный', icon: 'user' },
        { id: 'disposition', label: 'Отношение', icon: 'select' },
        { id: 'meeting', label: 'Встреча', icon: 'calendar' },
        { id: 'tags', label: 'Метки', icon: 'select' },
        ...(edit ? [{ id: 'secret', label: 'Заметки мастера', icon: 'lock' }] : []),
      ];
    case 'sessions':
      return [
        title,
        { id: 'date', label: 'Дата', icon: 'calendar' },
        { id: 'location', label: 'Место', icon: 'relation' },
        { id: 'status', label: 'Статус', icon: 'select' },
        { id: 'participants', label: 'Участники', icon: 'users' },
      ];
    case 'encounters':
      return [
        title,
        { id: 'weight', label: 'Вес', icon: 'number' },
        { id: 'related', label: 'Связанная карточка', icon: 'relation' },
      ];
    default:
      return [title, { id: 'status', label: 'Статус', icon: 'select' }];
  }
}

export const sessionFilter = (session?: string): RecordFilter =>
  session
    ? {
        operator: 'И',
        conditions: [{ property: 'session', operator: 'это', value: session }],
      }
    : emptyFilter;

export function recordValue(row: RecordRow, id: string) {
  if (id === 'title') return row.title;
  if (id === 'session') return row.session ?? '';
  return row.values?.[id] ?? '';
}

const normalize = (text: string) => text.trim().toLocaleLowerCase();
export function matches(
  row: RecordRow,
  group: RecordFilter,
  properties: ReadonlySet<string>,
): boolean {
  if (!group.conditions.length) return true;
  const evaluate = (condition: RecordFilter['conditions'][number]): boolean => {
    if ('conditions' in condition) return matches(row, condition, properties);
    if (!properties.has(condition.property)) return false;
    const value = normalize(recordValue(row, condition.property));
    const operand = normalize(condition.value);
    if (condition.operator === 'содержит') return value.includes(operand);
    if (condition.operator === 'не содержит') return !value.includes(operand);
    if (condition.operator === 'не это') return value !== operand;
    return value === operand;
  };
  return group.operator === 'И'
    ? group.conditions.every(evaluate)
    : group.conditions.some(evaluate);
}

export function choiceValues(row: RecordRow, key: string) {
  const value = recordValue(row, key);
  return [
    ...new Set(
      (key === 'tags' || key.startsWith('field-') ? value.split(',') : [value])
        .map((v) => v.trim())
        .filter(Boolean),
    ),
  ];
}

function styledChoice(row: RecordRow, key: string, label: string): ChoiceOption {
  const style = row.choiceLayout?.[key]?.find((o) => o.label === label);
  if (style) return style;
  const tones: ChoiceTone[] = ['sand', 'info', 'success', 'amber', 'danger'];
  const hash = Array.from(label).reduce((n, c) => (Math.imul(n, 33) ^ c.charCodeAt(0)) >>> 0, 5381);
  const tone =
    label === 'Союзник'
      ? 'success'
      : label === 'Враждебное'
        ? 'danger'
        : label === 'Нейтральное'
          ? 'neutral'
          : tones[hash % tones.length];
  return { label, tone };
}

export function propertyChoices(row: RecordRow, key: string, records: RecordRow[]) {
  const labels = new Set(
    records
      .filter((r) => r.database === row.database)
      .flatMap((r) => [...(r.choices?.[key] ?? []), ...choiceValues(r, key)]),
  );
  const ordered = (row.choiceLayout?.[key] ?? []).filter((o) => labels.delete(o.label));
  return [...ordered, ...Array.from(labels, (label) => styledChoice(row, key, label))];
}

export function cellFor(
  row: RecordRow,
  column: Column,
  records: RecordRow[],
  href: (row: RecordRow) => string,
): DataTableCell {
  const text = recordValue(row, column.id);
  if (!text) return null;
  if (row.database === 'npc' && ['disposition', 'tags'].includes(column.id))
    return {
      kind: 'select',
      text,
      choices: choiceValues(row, column.id).map((label) => styledChoice(row, column.id, label)),
    };
  if (column.id === 'disposition' || column.id === 'status' || column.icon === 'select')
    return {
      kind: 'select',
      text,
      tone: text === 'Союзник' ? 'success' : text === 'Враждебное' ? 'danger' : 'neutral',
    };
  if (column.icon === 'calendar') {
    const date = new Date(text + 'T00:00:00Z');
    return Number.isNaN(date.valueOf())
      ? text
      : {
          kind: 'date',
          dateTime: text,
          text: new Intl.DateTimeFormat('ru-RU', {
            day: 'numeric',
            month: row.database === 'sessions' ? 'long' : 'short',
            year: row.database === 'sessions' ? 'numeric' : undefined,
            timeZone: 'UTC',
          })
            .format(date)
            .replace(/(?:\sг\.)$|\./, ''),
        };
  }
  if (column.id === 'owner') return { kind: 'person', text };
  if (column.id === 'sessions') return { kind: 'rollup', text };
  if (column.target) {
    const linked = records.find(
      (record) => record.database === column.target && record.title === text,
    );
    return linked ? { kind: 'relation', text: linked.title, href: href(linked) } : text;
  }
  const target = records.find((record) =>
    column.id === 'related'
      ? record.id === text
      : (column.id === 'location' || column.id === 'faction') &&
        record.database === (column.id === 'location' ? 'locations' : 'factions') &&
        record.title === text,
  );
  return target
    ? { kind: 'relation', text: target.title, href: href(target) }
    : column.id === 'related'
      ? null
      : text;
}

export function recordProperties(row: RecordRow) {
  return columnsFor(row.database, 'secret' in (row.values ?? {}))
    .slice(1)
    .flatMap((column) => {
      const value = recordValue(row, column.id);
      return value && column.id !== 'related' ? [{ label: column.label, value }] : [];
    });
}

export function drawCandidates(rows: RecordRow[], authorized: RecordRow[]) {
  const targets = new Map(authorized.map((record) => [record.id, record]));
  return rows.flatMap((row) => {
    const weight = Number(recordValue(row, 'weight'));
    const target = targets.get(recordValue(row, 'related'));
    return target && Number.isFinite(weight) && weight > 0 ? [{ row, target, weight }] : [];
  });
}

export function weightedDraw(
  candidates: ReturnType<typeof drawCandidates>,
  random = Math.random(),
) {
  const scale = Math.max(0, ...candidates.map(({ weight }) => weight));
  let remaining = random * candidates.reduce((sum, { weight }) => sum + weight / scale, 0);
  for (const candidate of candidates) {
    remaining -= candidate.weight / scale;
    if (remaining < 0) return candidate;
  }
  return candidates.at(-1);
}
