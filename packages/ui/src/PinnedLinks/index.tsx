import { Button } from '../Button/index';
import { DatabaseSelection, databaseControls, renderCell } from '../DataTable/index';
import { Icon } from '../Icon/index';
import { Fragment, cx, h } from '../lib/react';
import type { DataTableCell, DataTableProps, PinnedLinksProps } from '../types';

// The phone layout of DataTable (ADR 0053): each row is a card with its title and the view's properties,
// labelled by their column. Empty values read «—», as in the table.
export function DataList(props: DataTableProps) {
  var cols = props.columns || [];
  var rows = props.rows || [];
  var db = props.database;
  var list = (
    <ul className={'kms-dtlist'} aria-label={db ? db.label : props.label}>
      {rows.map(function (r, i) {
        var first = r[0];
        var title: DataTableCell =
          first && typeof first === 'object' && first.kind === 'title'
            ? first
            : {
                kind: 'title',
                text: typeof first === 'string' ? first : (first && first.text) || 'Запись',
              };
        var open = db && db.openRow === i;
        // A long press starts selection; then each card shows its checkbox (ADR 0053).
        var selecting = db && db.selectedRows && !db.readOnly;
        var selected = !!(selecting && db?.selectedRows?.includes(i));
        return (
          <li
            key={i}
            className={cx('kms-dtcard', selecting && 'kms-dtcard--selecting')}
            data-open={open ? '' : undefined}
            data-selected={selected ? '' : undefined}
          >
            <h4 className={'kms-dtcard__title'}>
              {selecting ? (
                <label className={'kms-dtcard__check'}>
                  <input
                    type={'checkbox'}
                    defaultChecked={selected}
                    aria-label={'Выбрать «' + title.text + '»'}
                  />
                </label>
              ) : null}
              {renderCell(title)}
            </h4>
            <dl className={'kms-dtcard__props'}>
              {r.slice(1).map(function (c, j) {
                var col = cols[j + 1] || {};
                return (
                  <Fragment key={j}>
                    <dt>
                      {col.icon ? <Icon name={col.icon} size={14} /> : null}
                      {col.label}
                    </dt>
                    <dd>{renderCell(c)}</dd>
                  </Fragment>
                );
              })}
            </dl>
          </li>
        );
      })}
    </ul>
  );
  // The view's calculations follow the count, each named by its property.
  var calcs =
    db && db.calculations
      ? db.calculations.map(function (c, i) {
          return c && i > 0 ? (
            <span key={i}>
              {(c.label.indexOf(' ') > 0
                ? c.label
                : (cols[i] || {}).label + ': ' + c.label.toLowerCase()) + ' '}
              <b>{String(c.value)}</b>
            </span>
          ) : null;
        })
      : null;
  // An empty list leaves the footer to the empty state that follows it.
  var foot =
    props.footer === false || !rows.length ? null : (
      <div className={'kms-dtlist__foot'}>
        {db && db.readOnly ? (
          <span />
        ) : (
          <Button
            variant={'text'}
            icon={'plus'}
            href={db && db.newHref}
            className={'kms-dtlist__new'}
          >
            {props.newLabel || 'Новая запись'}
          </Button>
        )}
        <span className={'kms-table__count'}>
          {'Количество '}
          <b>{String(props.count !== undefined ? props.count : rows.length)}</b>
          {calcs ? <span className={'kms-dtlist__calcs'}>{calcs}</span> : null}
        </span>
      </div>
    );
  var body = (
    <div className={'kms-dtlistwrap'}>
      {list}
      {foot}
    </div>
  );
  if (!db) return body;
  return (
    <div className={'kms-db kms-db--phone'}>
      {databaseControls(db, true)}
      {body}
      <DatabaseSelection db={db} />
      {props.children}
    </div>
  );
}

export function PinnedLinks(props: PinnedLinksProps) {
  return (
    <Fragment>
      <ul className={cx('kms-pins', props.layout === 'phone' && 'kms-pins--phone')}>
        {(props.items || []).map(function (it, i) {
          return (
            <li key={i}>
              <a href={it.href || '#'} className={'kms-pin'}>
                <Icon name={it.icon || 'page'} color={'var(--navy)'} strokeWidth={1.5} />
                <span className={'kms-pin__text'}>
                  <span className={'kms-pin__title'}>{it.title}</span>
                  {it.kind ? <span className={'kms-pin__kind'}>{it.kind}</span> : null}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      {props.hiddenCount ? (
        <p className={'kms-note'}>
          <Icon name={'lock'} color={'var(--ink-muted)'} />
          {props.hiddenCount === 1
            ? 'Одна ссылка скрыта: у вас нет доступа.'
            : 'Скрыто ссылок: ' + props.hiddenCount + '. У вас нет доступа.'}
        </p>
      ) : null}
    </Fragment>
  );
}
