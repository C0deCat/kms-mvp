import { Button } from '../Button/index';
import { Chip } from '../Chip/index';
import { Field } from '../Field/index';
import { Icon } from '../Icon/index';
import { Person } from '../Person/index';
import { DataList } from '../PinnedLinks/index';
import { RelationChip } from '../RelationChip/index';
import { Select } from '../Select/index';
import { SplitButton } from '../SplitButton/index';
import { Fragment, cx, h } from '../lib/react';
import type { DataTableCell, DataTableProps, DatabaseControls, SelectProps } from '../types';

export function renderCell(c: DataTableCell | undefined) {
  if (c == null || (typeof c === 'object' && c.kind === 'empty'))
    return <span className={'kms-table__muted'}>{'—'}</span>;
  if (typeof c === 'string') return c;
  switch (c.kind) {
    case 'title':
      return (
        <a href={c.href || '#'} onClick={c.onOpen} className={'kms-table__title'} title={c.text}>
          <Icon name={c.icon || 'user'} size={16} color={'var(--navy)'} strokeWidth={1.5} />
          <span className={'kms-table__title-text'}>{c.text}</span>
        </a>
      );
    case 'relation':
      return <RelationChip href={c.href}>{c.text}</RelationChip>;
    case 'select':
      if (c.choices) return (
        <span className="kms-choice-values">
          {c.choices.map(o => <Select key={o.label} tone={o.tone}>{o.label}</Select>)}
        </span>
      );
      return <Select tone={c.tone as SelectProps['tone']}>{c.text}</Select>;
    case 'person':
      return <Person name={c.text} initial={c.initial} size={c.size} />;
    case 'rollup':
      return <span className={'kms-db__rollup'}>{c.text}</span>;
    case 'date':
      return (
        <time className={'kms-db__date'} dateTime={c.dateTime}>
          {c.text}
        </time>
      );
    case 'muted':
      return <span className={'kms-table__muted'}>{c.text}</span>;
    default:
      return c.text;
  }
}

export function tableSelection(
  label: string,
  checked?: boolean,
  onChange?: React.ChangeEventHandler<HTMLInputElement>,
  mixed?: boolean,
) {
  return (
    <label className={'kms-db__check'}>
      <input
        type={'checkbox'}
        ref={
          mixed === undefined
            ? undefined
            : (input) => {
                if (input) input.indeterminate = mixed;
              }
        }
        aria-label={label}
        checked={onChange ? !!checked : undefined}
        defaultChecked={onChange ? undefined : checked}
        onChange={onChange}
      />
    </label>
  );
}

export function databaseControls(db: DatabaseControls, phone = false) {
  return (
    <Fragment>
      <div className={'kms-db__bar'}>
        <nav className={'kms-db__tabs'} aria-label={'Представления базы'}>
          {(db.tabs || []).map(function (tab) {
            return (
              <a
                key={tab.label}
                href={tab.href || '#'}
                onClick={
                  tab.onClick
                    ? (event) => {
                        event.preventDefault();
                        tab.onClick?.();
                      }
                    : undefined
                }
                aria-current={tab.active ? 'page' : undefined}
              >
                {tab.label}
              </a>
            );
          })}
        </nav>
        <div className={'kms-db__tools'}>
          {typeof db.search === 'string' ? (
            <Field
              label={'Поиск в базе'}
              kind={'search'}
              hideLabel={true}
              placeholder={'Поиск в базе'}
              value={db.search}
              controlled={!!db.onSearch}
              autoFocus={!!db.onSearch}
              onChange={db.onSearch ? (event) => db.onSearch?.(event.target.value) : undefined}
            />
          ) : null}
          {(db.tools || []).map(function (tool) {
            return (
              <Button
                key={tool.label}
                size={'sm'}
                variant={tool.active ? 'secondary' : 'ghost'}
                iconOnly={!!phone}
                hasPopup={phone && tool.popup ? 'dialog' : undefined}
                icon={tool.icon}
                className={'kms-db__tool'}
                href={tool.href}
                ariaLabel={tool.label}
                onClick={tool.onClick}
              >
                {tool.label}
              </Button>
            );
          })}
          {!db.readOnly && db.newLabel ? (
            <SplitButton
              href={db.newHref}
              menuHref={db.menuHref}
              expanded={db.menuOpen}
              onClick={db.onNew}
              onMenu={db.onTemplates}
            >
              {db.newLabel}
            </SplitButton>
          ) : null}
        </div>
      </div>
      {db.filters && db.filters.length ? (
        <div className={'kms-db__filters'} aria-label={'Активные фильтры'}>
          {db.filters.map(function (filter) {
            return (
              <Chip key={filter.label} active={true} icon={'filter'} onClick={filter.onClick}>
                {filter.label}
              </Chip>
            );
          })}
          {db.clearHref || db.onClearFilters ? (
            <Button size={'sm'} variant={'text'} href={db.clearHref} onClick={db.onClearFilters}>
              {'Сбросить фильтры'}
            </Button>
          ) : null}
        </div>
      ) : null}
    </Fragment>
  );
}

export function DatabaseSelection({ db }: { db: DatabaseControls }) {
  const count = db.selectedRows?.length ?? 0;
  if (!count || db.readOnly || !db.selection) return null;
  return (
    <div className="kms-db__selection-bar" role="group" aria-label="Выбранные записи">
      <span role="status">Выбрано записей: {count}</span>
      <div className="kms-actions">
        {db.selection.actions.map((action) => (
          <Button
            key={action.label}
            size="sm"
            variant="secondary"
            href={action.href}
            onClick={action.onClick}
          >
            {action.label}
          </Button>
        ))}
        <Button
          size="sm"
          variant="text"
          href={db.selection.clearHref}
          onClick={db.selection.onClear}
        >
          Отменить выбор
        </Button>
      </div>
    </div>
  );
}

export function tableColumnKind(
  column: DataTableProps['columns'][number],
  rows: DataTableCell[][],
  index: number,
) {
  if (index === 0) return 'title';
  var typed = rows
    .map(function (row) {
      return row[index];
    })
    .find(function (cell): cell is Extract<DataTableCell, object> {
      return !!cell && typeof cell === 'object' && cell.kind !== 'empty';
    });
  return typed
    ? typed.kind
    : column.icon === 'calendar'
      ? 'date'
      : column.icon === 'relation'
        ? 'relation'
        : 'text';
}

export function DataTable(props: DataTableProps) {
  if (props.layout === 'phone') return DataList(props);
  var cols = props.columns || [];
  var rows = props.rows || [];
  var db = props.database;
  var selectable = db && db.selectable && !db.readOnly;
  var extend = db && db.addProperty && !db.readOnly;
  const calculations = db?.calculations;
  var kinds = cols.map(function (column, index) {
    return tableColumnKind(column, rows, index);
  });
  var tableLabel = (db && db.label) || 'Таблица записей';
  var table = (
    <div
      className={cx(
        'kms-tablewrap kms-record-table-wrap',
        selectable && 'kms-tablewrap--selectable',
      )}
      style={props.flush === false ? { margin: 0 } : undefined}
      tabIndex={0}
      role={'region'}
      aria-label={tableLabel}
    >
      <table
        className={cx('kms-table kms-record-table', props.wrap && 'kms-record-table--wrap')}
        style={props.minWidth ? { minWidth: props.minWidth } : undefined}
        aria-label={tableLabel}
      >
        <thead>
          <tr>
            {db && selectable ? (
              <th className={'kms-db__selection'} scope={'col'}>
                {tableSelection(
                  'Выбрать все видимые записи',
                  db.selectedRows && rows.length > 0 && db.selectedRows.length === rows.length,
                  db.onSelectAll,
                  !!(db.selectedRows?.length && db.selectedRows.length < rows.length),
                )}
              </th>
            ) : null}
            {cols.map(function (c, i) {
              return (
                <th
                  key={i}
                  scope={'col'}
                  style={c.width ? { minWidth: c.width, width: c.width } : undefined}
                  className={cx(
                    'kms-record-table__col--' + kinds[i],
                    i === 0 && 'kms-db__titlecell',
                  )}
                >
                  {c.href || c.onOpen ? (
                    <Button
                      variant={'ghost'}
                      size={'sm'}
                      icon={c.icon}
                      href={c.href}
                      onClick={c.onOpen}
                      ariaLabel={'Свойство: ' + c.label}
                    >
                      <span className="kms-record-table__column-label">{c.label}</span>
                    </Button>
                  ) : (
                    <span>
                      {c.icon ? <Icon name={c.icon} size={14} /> : null}
                      {c.label}
                    </span>
                  )}
                  {c.onResize && (
                    <button
                      type="button"
                      className="kms-db__column-resize"
                      aria-label={'Ширина свойства: ' + c.label}
                      onPointerDown={(event) => {
                        event.currentTarget.setPointerCapture(event.pointerId);
                        event.currentTarget.dataset.start = String(event.clientX);
                        event.currentTarget.dataset.width = String(
                          event.currentTarget.parentElement?.getBoundingClientRect().width ?? 140,
                        );
                      }}
                      onPointerMove={(event) => {
                        if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
                        c.onResize?.(
                          Number(event.currentTarget.dataset.width) +
                            event.clientX -
                            Number(event.currentTarget.dataset.start),
                        );
                      }}
                      onKeyDown={(event) => {
                        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                        event.preventDefault();
                        c.onResize?.(
                          (event.currentTarget.parentElement?.getBoundingClientRect().width ??
                            140) + (event.key === 'ArrowRight' ? 16 : -16),
                        );
                      }}
                    />
                  )}
                </th>
              );
            })}
            {db && extend ? (
              <th scope={'col'}>
                <Button
                  variant={'ghost'}
                  size={'sm'}
                  icon={'plus'}
                  iconOnly={true}
                  ariaLabel={'Добавить свойство'}
                  onClick={db.onAddProperty}
                />
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {rows.map(function (r, i) {
            var first = r[0];
            var title = typeof first === 'string' ? first : first?.text || 'Запись';
            var selected = !!(selectable && (db?.selectedRows || []).indexOf(i) >= 0);
            var open = db && db.openRow === i;
            return (
              <Fragment key={i}>
                {props.groupLabels?.[i] !== undefined && (
                  <tr>
                    <th
                      className="kms-db__group"
                      scope="row"
                      colSpan={cols.length + Number(!!selectable) + Number(!!extend)}
                    >
                      {props.groupLabels[i]}
                    </th>
                  </tr>
                )}
                <tr data-selected={selected ? '' : undefined} data-open={open ? '' : undefined}>
                  {db && selectable ? (
                    <td className={'kms-db__selection'}>
                      {tableSelection(
                        'Выбрать «' + title + '»',
                        selected,
                        db.onSelectRow
                          ? function (e) {
                              db?.onSelectRow?.(i, e.target.checked);
                            }
                          : undefined,
                      )}
                    </td>
                  ) : null}
                  {r.map(function (c, j) {
                    var cell = renderCell(c);
                    if (typeof c === 'string' && c.length > 18) {
                      cell = (
                        <span className={'kms-record-table__text'} title={c} tabIndex={0}>
                          {c}
                        </span>
                      );
                    }
                    if (
                      db &&
                      j === 0 &&
                      first &&
                      typeof first === 'object' &&
                      first.kind === 'title'
                    ) {
                      cell = (
                        <div className={'kms-db__title'}>
                          {cell}
                          <span className={'kms-db__open'} id={first.openId}>
                            <Button
                              size={'sm'}
                              variant={'ghost'}
                              icon={'externalLink'}
                              iconOnly={true}
                              className={'kms-db__open-button'}
                              href={first.href ?? undefined}
                              onClick={first.onOpen}
                              ariaLabel={'Открыть «' + title + '»'}
                            >
                              {'Открыть'}
                            </Button>
                          </span>
                        </div>
                      );
                    }
                    return (
                      <td
                        key={j}
                        className={cx(
                          'kms-record-table__col--' + kinds[j],
                          j === 0 && 'kms-db__titlecell',
                        )}
                      >
                        {props.renderCell ? props.renderCell(i, j, cell) : cell}
                      </td>
                    );
                  })}
                  {extend ? <td /> : null}
                </tr>
              </Fragment>
            );
          })}
        </tbody>
        {props.footer === false ? null : (
          <tfoot>
            {!db ? (
              <tr>
                <td>
                  <button type={'button'} className={'kms-table__new'}>
                    <Icon name={'plus'} size={15} strokeWidth={1.8} />
                    {props.newLabel || 'Новая запись'}
                  </button>
                </td>
                <td colSpan={Math.max(1, cols.length - 1)} className={'kms-table__count'}>
                  {'Количество '}
                  <b>{String(props.count !== undefined ? props.count : rows.length)}</b>
                </td>
              </tr>
            ) : (
              <Fragment>
                {!db.readOnly ? (
                  <tr>
                    <td colSpan={cols.length + Number(!!selectable) + Number(!!extend)}>
                      <Button
                        size={'sm'}
                        variant={'text'}
                        icon={'plus'}
                        href={db.newHref}
                        onClick={db.onNew}
                      >
                        {props.newLabel || 'Новая запись'}
                      </Button>
                    </td>
                  </tr>
                ) : null}
                {calculations ? (
                  <tr>
                    {selectable ? <td /> : null}
                    {cols.map(function (col, i) {
                      var result = calculations[i];
                      return (
                        <td
                          key={i}
                          className={'kms-db__calc'}
                          tabIndex={db?.onSearch && result ? 0 : undefined}
                        >
                          {result ? (
                            <Fragment>
                              {result.label} <b>{result.value}</b>
                            </Fragment>
                          ) : null}
                        </td>
                      );
                    })}
                    {extend ? <td /> : null}
                  </tr>
                ) : null}
              </Fragment>
            )}
          </tfoot>
        )}
      </table>
    </div>
  );
  if (!db) return table;
  return (
    <div className={'kms-db'}>
      {databaseControls(db)}
      <DatabaseSelection db={db} />
      {table}
      {props.children}
    </div>
  );
}
