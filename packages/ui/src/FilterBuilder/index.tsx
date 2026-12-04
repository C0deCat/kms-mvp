import { Button } from '../Button/index';
import { Field } from '../Field/index';
import { h } from '../lib/react';
import type { DatabaseFilterCondition, DatabaseFilterGroup, FilterBuilderProps } from '../types';

export function filterCondition(
  condition: DatabaseFilterCondition | DatabaseFilterGroup,
  index: number,
) {
  if ('conditions' in condition) return <FilterGroup key={index} group={condition} depth={1} />;
  var name = 'Условие ' + (index + 1);
  return (
    <div key={index} className={'kms-filterline'} role={'group'} aria-label={name}>
      <Field
        kind={'select'}
        label={'Свойство'}
        options={condition.properties}
        value={condition.property}
        controlled={!!condition.onProperty}
        onChange={condition.onProperty ? (e) => condition.onProperty?.(e.target.value) : undefined}
      />
      <Field
        kind={'select'}
        label={'Условие'}
        options={condition.operators}
        value={condition.operator}
        controlled={!!condition.onOperator}
        onChange={condition.onOperator ? (e) => condition.onOperator?.(e.target.value) : undefined}
      />
      <Field
        kind={condition.values ? 'select' : 'text'}
        label={'Значение'}
        options={condition.values}
        value={condition.value}
        controlled={!!condition.onValue}
        onChange={condition.onValue ? (e) => condition.onValue?.(e.target.value) : undefined}
      />
      <Button
        size={'sm'}
        variant={'ghost'}
        icon={'close'}
        iconOnly={true}
        ariaLabel={'Удалить условие ' + (index + 1)}
        onClick={condition.onRemove}
      />
    </div>
  );
}

export function FilterGroup(props: { group: DatabaseFilterGroup; depth?: number }) {
  var group = props.group;
  return (
    <fieldset className={'kms-filtergroup'}>
      <legend className={'kms-vh'}>{props.depth ? 'Вложенная группа' : 'Группа условий'}</legend>
      <div className={'kms-filtergroup__heading'}>
        <span aria-hidden={'true'}>{props.depth ? 'Вложенная группа' : 'Группа условий'}</span>
        <Field
          label={'Выполнены условия'}
          hideLabel={true}
          kind={'select'}
          options={[
            { value: 'И', label: 'И · все' },
            { value: 'ИЛИ', label: 'ИЛИ · любое' },
          ]}
          value={group.operator}
          controlled={!!group.onOperator}
          onChange={
            group.onOperator
              ? (e) => group.onOperator?.(e.target.value === 'ИЛИ' ? 'ИЛИ' : 'И')
              : undefined
          }
        />
      </div>
      {(group.conditions || []).map(filterCondition)}
      <div className={'kms-actions'}>
        <Button size={'sm'} variant={'text'} icon={'plus'} onClick={group.onAdd}>
          {'Добавить условие'}
        </Button>
        <Button size={'sm'} variant={'text'} onClick={group.onAddGroup}>
          {'Добавить группу'}
        </Button>
        {group.onRemove && (
          <Button size="sm" variant="text" onClick={group.onRemove}>
            Удалить группу
          </Button>
        )}
      </div>
    </fieldset>
  );
}

export function FilterBuilder(props: FilterBuilderProps) {
  // On a phone the BottomSheet gives the title, and its SheetActions carry «Применить» and «Отмена» (ADR 0053).
  if (props.layout === 'phone')
    return (
      <section className={'kms-dbpanel kms-dbpanel--sheet'} aria-label={'Расширенный фильтр'}>
        <FilterGroup group={props.group} />
      </section>
    );
  return (
    <section className={'kms-dbpanel'} aria-label={'Расширенный фильтр'}>
      <h2>{'Расширенный фильтр'}</h2>
      <FilterGroup group={props.group} />
      <div className={'kms-actions'}>
        <Button size={'sm'} href={props.applyHref} onClick={props.onApply}>
          {'Применить'}
        </Button>
        <Button size={'sm'} variant={'secondary'} href={props.cancelHref} onClick={props.onCancel}>
          {'Отмена'}
        </Button>
      </div>
    </section>
  );
}
