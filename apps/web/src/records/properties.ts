import type { FieldResources, RecordProperty as Property } from '@kms/contracts';
import type { RecordRow } from './model';

export const labels = {
  text: 'Текст',
  number: 'Число',
  select: 'Выбор',
  multi: 'Множественный выбор',
  date: 'Дата',
  checkbox: 'Флажок',
  url: 'URL',
  files: 'Файлы',
  relation: 'Связь',
  rollup: 'Сводка',
  person: 'Участник',
  created: 'Время создания',
  edited: 'Время изменения',
};
export const operations = {
  values: 'Значения',
  unique: 'Уникальные значения',
  count: 'Количество записей',
  sum: 'Сумма',
  mean: 'Среднее',
  min: 'Минимум',
  max: 'Максимум',
  range: 'Диапазон',
  earliest: 'Самая ранняя дата',
  latest: 'Самая поздняя дата',
};
export function modes(type?: string) {
  return [
    'values',
    'unique',
    'count',
    ...(type === 'number'
      ? ['sum', 'mean', 'min', 'max', 'range']
      : ['date', 'created', 'edited'].includes(type ?? '')
        ? ['earliest', 'latest']
        : []),
  ];
}
export const splitValues = (s = '') => [
  ...new Set(
    s
      .split(',')
      .map((x) => x.trim())
      .filter(Boolean),
  ),
];
export const computed = (p: Property) =>
  !!p.inverse || ['rollup', 'created', 'edited'].includes(p.type);
export function invalid(p: Property, v: string, r: FieldResources, rows: RecordRow[]) {
  if (computed(p)) return 'Значение вычисляется автоматически';
  if (!v) return '';
  if (p.type === 'number' && (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(v) || !Number.isFinite(Number(v))))
    return 'Введите число, например 12.5';
  if (
    p.type === 'date' &&
    (!/^\d{4}-\d\d-\d\d$/.test(v) ||
      !Number.isFinite(Date.parse(v)) ||
      new Date(v).toISOString().slice(0, 10) !== v)
  )
    return 'Введите дату в формате ГГГГ-ММ-ДД';
  if (p.type === 'url') {
    try {
      if (['https:', 'http:'].includes(new URL(v).protocol)) return '';
    } catch {
      /* show the same format hint */
    }
    return 'Введите адрес с https:// или http://';
  }
  if (p.type === 'checkbox' && !['true', 'false'].includes(v)) return 'Выберите значение флажка';
  if (p.type === 'select' && v.includes(',')) return 'Выберите одно значение';
  if (p.type === 'person' && !r.people.some((a) => a.id === v)) return 'Выберите участника';
  if (p.type === 'files' && splitValues(v).some((id) => !r.files.some((a) => a.id === id)))
    return 'Выберите доступный файл';
  if (
    p.type === 'relation' &&
    splitValues(v).some((id) => !rows.some((a) => a.database === p.target && a.id === id))
  )
    return 'Выберите доступную запись';
  return '';
}
export function aggregate(mode: Property['operation'], values: string[]) {
  const filled = values.filter(Boolean);
  if (mode === 'count') return String(values.length);
  if (mode === 'unique') return [...new Set(filled)].join(', ');
  if (!filled.length) return '';
  if (mode === 'earliest' || mode === 'latest')
    return filled.sort()[mode === 'earliest' ? 0 : filled.length - 1];
  const numbers = filled.map(Number);
  const sum = numbers.reduce((a, b) => a + b, 0);
  switch (mode) {
    case 'sum':
      return String(sum);
    case 'mean':
      return String(sum / numbers.length);
    case 'min':
      return String(Math.min(...numbers));
    case 'max':
      return String(Math.max(...numbers));
    case 'range':
      return String(Math.max(...numbers) - Math.min(...numbers));
    default:
      return filled.join(', ');
  }
}
const timestamp = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});
export function readable(p: Property, value: string, r: FieldResources) {
  if ((p.type === 'created' || p.type === 'edited') && value) {
    const time = Date.parse(value);
    return Number.isFinite(time) ? timestamp.format(time) : value;
  }
  if (p.type === 'checkbox') return value === 'true' ? 'Да' : 'Нет';
  if (p.type === 'files' || p.type === 'person') {
    const options = p.type === 'files' ? r.files : r.people;
    return splitValues(value)
      .map((id) => options.find((x) => x.id === id)?.title)
      .filter(Boolean)
      .join(', ');
  }
  return value;
}
