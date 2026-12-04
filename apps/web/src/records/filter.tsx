import type { RecordFilter } from '@kms/contracts';
import { FilterBuilder } from '@kms/ui';
import type { ComponentProps } from 'react';
import type { Column } from './model';

type CatalogGroup = ComponentProps<typeof FilterBuilder>['group'];
type Condition = RecordFilter['conditions'][number];
const operators = ['это', 'не это', 'содержит', 'не содержит'];

export function RecordFilters({
  draft,
  columns,
  sessions,
  onChange,
  onApply,
  onCancel,
}: {
  draft: RecordFilter;
  columns: Column[];
  sessions: { value: string; label: string }[];
  onChange: (filter: RecordFilter) => void;
  onApply: () => void;
  onCancel: () => void;
}) {
  const properties = [
    ...columns.map(({ id, label }) => ({ value: id, label })),
    { value: 'session', label: 'Сессия' },
  ];
  const newCondition = () => ({ property: 'title', operator: 'содержит', value: '' }) as const;

  function bind(
    group: RecordFilter,
    update: (next: RecordFilter) => void,
    depth: number,
    onRemove?: () => void,
  ): CatalogGroup {
    const change = (index: number, next?: Condition) =>
      update({
        ...group,
        conditions: next
          ? group.conditions.map((condition, i) => (i === index ? next : condition))
          : group.conditions.filter((_, i) => i !== index),
      });
    return {
      operator: group.operator,
      onOperator: (operator) => update({ ...group, operator }),
      onRemove,
      onAdd: () => update({ ...group, conditions: [...group.conditions, newCondition()] }),
      onAddGroup: () => {
        if (depth >= 4) return;
        update({
          ...group,
          conditions: [...group.conditions, { operator: 'ИЛИ', conditions: [newCondition()] }],
        });
      },
      conditions: group.conditions.map((condition, index) => {
        if ('conditions' in condition)
          return bind(
            condition,
            (next) => change(index, next),
            depth + 1,
            () => change(index),
          );
        const session = condition.property === 'session';
        return {
          ...condition,
          properties,
          operators: session ? operators.slice(0, 2) : operators,
          values: session ? [{ value: '', label: 'Выберите сессию' }, ...sessions] : undefined,
          onRemove: () => change(index),
          onProperty: (property) =>
            change(index, {
              property,
              operator: property === 'session' ? 'это' : condition.operator,
              value: '',
            }),
          onOperator: (operator: string) =>
            change(index, { ...condition, operator: operator as typeof condition.operator }),
          onValue: (value) => change(index, { ...condition, value }),
        };
      }),
    };
  }

  return <FilterBuilder group={bind(draft, onChange, 0)} onApply={onApply} onCancel={onCancel} />;
}
