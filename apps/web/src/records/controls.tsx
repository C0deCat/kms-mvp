import { useState } from 'react';
import { Button, Field, PropertyMenu } from '@kms/ui';
import type { Column, RecordRow, View } from './model';

const options = (columns: Column[]) => columns.map(({ id, label }) => ({ value: id, label }));
type ViewEditor = {
  columns: Column[];
  draft: View;
  change: (view: View) => void;
  apply: () => void;
  cancel: () => void;
};

export function Actions({
  apply,
  onApply,
  cancel,
  disabled,
}: {
  apply: string;
  onApply: () => void;
  cancel: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="kms-actions">
      <Button size="sm" onClick={onApply} disabled={disabled}>
        {apply}
      </Button>
      <Button size="sm" variant="secondary" onClick={cancel}>
        Отмена
      </Button>
    </div>
  );
}

export function SortControls({ columns, draft, change, apply, cancel }: ViewEditor) {
  return (
    <section className="kms-dbpanel" aria-label="Сортировка">
      <h2>Сортировка</h2>
      {draft.sorts.map((sort, index) => {
        const patch = (item: View['sorts'][number]) =>
          change({ ...draft, sorts: draft.sorts.map((entry, i) => (i === index ? item : entry)) });
        return (
          <div key={index} className="record-controls__row">
            <Field
              kind="select"
              label="Свойство"
              options={options(columns)}
              value={sort.property}
              controlled
              onChange={(e) => patch({ ...sort, property: e.target.value })}
            />
            <Field
              kind="select"
              label="Порядок"
              options={[
                { value: 'asc', label: 'По возрастанию' },
                { value: 'desc', label: 'По убыванию' },
              ]}
              value={sort.descending ? 'desc' : 'asc'}
              controlled
              onChange={(e) => patch({ ...sort, descending: e.target.value === 'desc' })}
            />
            <Button
              size="sm"
              variant="text"
              onClick={() => change({ ...draft, sorts: draft.sorts.filter((_, i) => i !== index) })}
            >
              Удалить сортировку
            </Button>
          </div>
        );
      })}
      <Button
        size="sm"
        variant="text"
        icon="plus"
        onClick={() =>
          change({ ...draft, sorts: [...draft.sorts, { property: 'title', descending: false }] })
        }
      >
        Добавить сортировку
      </Button>
      <Actions apply="Готово" onApply={apply} cancel={cancel} />
    </section>
  );
}

export function ViewControls({ columns, draft, change, apply, cancel }: ViewEditor) {
  return (
    <section className="kms-dbpanel" aria-label="Параметры представления">
      <h2>Параметры представления</h2>
      <Field
        label="Название представления"
        value={draft.name}
        controlled
        onChange={(e) => change({ ...draft, name: e.target.value })}
      />
      <Field
        kind="select"
        label="Группировка"
        options={[{ value: '', label: 'Без группировки' }, ...options(columns)]}
        value={draft.group}
        controlled
        onChange={(e) => change({ ...draft, group: e.target.value })}
      />
      <label>
        <input
          type="checkbox"
          checked={draft.wrap}
          onChange={(event) => change({ ...draft, wrap: event.target.checked })}
        />{' '}
        Переносить текст в строках
      </label>
      <fieldset>
        <legend>Свойства</legend>
        {columns.map(({ id, label }) => (
          <label key={id}>
            <input
              type="checkbox"
              checked={draft.columns.includes(id)}
              onChange={(e) =>
                change({
                  ...draft,
                  columns: e.target.checked
                    ? [...draft.columns, id]
                    : draft.columns.filter((column) => column !== id),
                })
              }
            />{' '}
            {label}
          </label>
        ))}
      </fieldset>
      <Actions apply="Сохранить" onApply={apply} cancel={cancel} disabled={!draft.name.trim()} />
    </section>
  );
}

export function PropertyControls({
  column,
  save,
  cancel,
  hide,
  changeOrder,
}: {
  column?: Column;
  save: (label: string) => void;
  cancel: () => void;
  hide: () => void;
  changeOrder: (offset: number) => void;
}) {
  const [name, setName] = useState(column?.label ?? '');
  return (
    <section className="kms-dbpanel" aria-label="Свойство">
      <Field
        label="Название свойства"
        value={name}
        controlled
        onChange={(e) => setName(e.target.value)}
      />
      {column && (
        <PropertyMenu
          title={column.label}
          items={[
            { label: 'Скрыть в представлении', icon: 'eyeOff', onClick: hide },
            { label: 'Переместить влево', onClick: () => changeOrder(-1) },
            { label: 'Переместить вправо', onClick: () => changeOrder(1) },
          ]}
        />
      )}
      <Actions
        apply={column ? 'Переименовать' : 'Добавить свойство'}
        disabled={!name.trim()}
        onApply={() => save(name.trim())}
        cancel={cancel}
      />
    </section>
  );
}

export function DraftFields({
  columns,
  values,
  body,
  records,
  onChange,
}: {
  columns: Column[];
  values: Record<string, string>;
  body: string;
  records: RecordRow[];
  onChange: (values: Record<string, string>, body: string) => void;
}) {
  return (
    <>
      {columns.map(({ id, label }) => (
        <Field
          key={id}
          label={label}
          value={values[id] ?? ''}
          controlled
          kind={id === 'related' ? 'select' : id === 'weight' ? 'number' : 'text'}
          options={
            id === 'related'
              ? [
                  { value: '', label: 'Без карточки' },
                  ...records
                    .filter((row) => row.database !== 'encounters')
                    .map((row) => ({ value: row.id, label: row.title })),
                ]
              : undefined
          }
          onChange={(e) => onChange({ ...values, [id]: e.target.value }, body)}
        />
      ))}
      <Field
        kind="textarea"
        label="История"
        value={body}
        controlled
        onChange={(e) => onChange(values, e.target.value)}
      />
    </>
  );
}
