import { Button } from '../Button/index';
import { renderCell } from '../DataTable/index';
import { Field } from '../Field/index';
import { Icon } from '../Icon/index';
import { Select } from '../Select/index';
import { Fragment, cx, h } from '../lib/react';
import type { PropertyListProps, PropertyValueEditor, SelectProps } from '../types';

export function propertyPicker(editing: PropertyValueEditor) {
  return (
    <div
      className={'kms-menu kms-propertylist__picker'}
      role={'dialog'}
      aria-label={editing.label || 'Выбор значения'}
    >
      <Field
        kind={'search'}
        label={editing.searchLabel || 'Найдите или создайте вариант'}
        hideLabel={true}
        placeholder={editing.searchLabel || 'Найдите или создайте вариант'}
        value={editing.query}
      />
      <ul
        className={'kms-propertylist__options'}
        role={'listbox'}
        aria-label={editing.label || 'Варианты'}
      >
        {(editing.options || []).map(function (o, i) {
          return (
            <li
              key={i}
              role={'option'}
              aria-selected={o.selected ? 'true' : 'false'}
              className={cx(
                'kms-propertylist__option',
                o.selected && 'kms-propertylist__option--on',
              )}
            >
              <Select tone={o.tone as SelectProps['tone']}>{o.label}</Select>
              {o.selected ? <Icon name={'check'} size={16} color={'var(--navy)'} /> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// Record properties as a definition list. `editable` turns each value into an edit target and adds «Добавить свойство» (ADR 0046).
export function PropertyList(props: PropertyListProps) {
  var items = (props.items || []).filter(function (item) {
    var empty =
      item.value == null || item.value === '' || (Array.isArray(item.value) && !item.value.length);
    return item.visibility !== 'hidden' && (item.visibility !== 'whenFilled' || !empty);
  });
  var list = (
    <dl
      className={cx('kms-propertylist', props.editable && 'kms-propertylist--editable')}
      aria-label={props.label || 'Свойства записи'}
    >
      {items.map(function (item) {
        var values = Array.isArray(item.value) ? item.value : [item.value];
        var empty =
          item.value == null ||
          item.value === '' ||
          (Array.isArray(item.value) && !item.value.length);
        var shown = empty ? (
          props.editable ? (
            <span className={'kms-table__muted'}>{'Пусто'}</span>
          ) : (
            renderCell(null)
          )
        ) : (
          values.map(function (value, index) {
            return <Fragment key={index}>{renderCell(value)}</Fragment>;
          })
        );
        return (
          <Fragment key={item.label}>
            <dt>
              {item.icon ? <Icon name={item.icon} size={16} color={'var(--navy)'} /> : null}
              {item.label}
            </dt>
            <dd
              data-editing={item.editing || item.editor ? 'true' : undefined}
              data-interactive={props.editable && item.onEdit ? 'true' : undefined}
            >
              {props.editable && !item.locked && !item.onEdit
                ? h(item.editHref ? 'a' : 'button', {
                    type: item.editHref ? undefined : 'button',
                    href: item.editHref,
                    onClick: item.onEdit,
                    className: 'kms-propertylist__edit',
                    'aria-label': 'Изменить «' + item.label + '»',
                    'aria-haspopup': item.onEdit ? undefined : 'dialog',
                    'aria-expanded': item.editing || item.editor ? 'true' : 'false',
                  })
                : null}
              {item.editor || <span className={'kms-propertylist__value'}>{shown}</span>}
              {props.editable && !item.locked && item.onEdit && (
                <Button
                  size="sm"
                  variant="ghost"
                  icon="edit"
                  iconOnly
                  ariaLabel={'Изменить «' + item.label + '»'}
                  expanded={!!item.editor}
                  onClick={item.onEdit}
                />
              )}
              {item.editing && props.layout !== 'phone' ? propertyPicker(item.editing) : null}
            </dd>
          </Fragment>
        );
      })}
    </dl>
  );
  if (!props.editable) return list;
  return (
    <div className={'kms-propertylist__wrap'}>
      {list}
      {!props.hideAdd && (
        <Button
          size={'sm'}
          variant={'ghost'}
          icon={'plus'}
          href={props.addHref}
          onClick={props.onAdd}
          className={'kms-propertylist__add'}
        >
          {'Добавить свойство'}
        </Button>
      )}
    </div>
  );
}
