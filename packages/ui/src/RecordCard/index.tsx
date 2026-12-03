import { renderCell } from '../DataTable/index';
import { Fragment, h } from '../lib/react';
import type { DataTableCell, RecordCardProps } from '../types';

export function RecordCard(props: RecordCardProps) {
  return (
    <div className={'kms-record'}>
      <span className={'kms-callnum kms-record__callnum'}>{props.callNumber}</span>
      <div className={'kms-record__main'}>
        <a href={props.href || '#'} className={'kms-record__title'}>
          {props.title}
        </a>
        <dl className={'kms-props'}>
          {(props.properties || []).map(function (p, i) {
            var v = p.value;
            var small = function (c: DataTableCell) {
              return c && typeof c === 'object' && c.kind === 'person' && !c.size
                ? Object.assign({ size: 20 }, c)
                : c;
            };
            var rendered = Array.isArray(v)
              ? v.map(function (c, j) {
                  return <Fragment key={j}>{renderCell(small(c))}</Fragment>;
                })
              : v && typeof v === 'object' && 'kind' in v && v.kind
                ? renderCell(small(v as DataTableCell))
                : (v as React.ReactNode);
            return (
              <Fragment key={i}>
                <dt>{p.label}</dt>
                <dd>{rendered}</dd>
              </Fragment>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
