import * as React from 'react';
import { Block } from '../Block/index';
import { DataTable } from '../DataTable/index';
import { Icon } from '../Icon/index';
import { RecordCard } from '../RecordCard/index';
import { renderSubtitle } from '../Widget/index';
import { h } from '../lib/react';
import type { LinkedViewProps } from '../types';

export function LinkedView(props: LinkedViewProps) {
  var id = React.useId ? React.useId() : 'kms-lv';
  var body;
  // A member who cannot open the source gets no trace of the view (US-49, ADR 0027).
  if (props.state === 'noaccess') return null;
  if (props.state === 'empty') {
    body = (
      <p className={'kms-note'} style={{ padding: '12px 0' }}>
        {props.emptyText || 'Нет записей под этот фильтр.'}
      </p>
    );
  } else if (props.layout === 'cards') {
    body = (
      <ul className={'kms-lvcards'}>
        {(props.cards || []).map(function (c, i) {
          return <li key={i}>{h(RecordCard, c)}</li>;
        })}
      </ul>
    );
  } else {
    body = (
      <DataTable
        columns={props.columns ?? []}
        rows={props.rows ?? []}
        count={props.count}
        footer={props.footer}
        newLabel={props.newLabel}
        minWidth={props.minWidth}
        flush={false}
        layout={props.layout === 'phone' ? 'phone' : undefined}
      />
    );
  }
  return (
    <Block kind={'custom'} editable={props.editable} active={props.active}>
      <section className={'kms-linkedview'} aria-labelledby={id}>
        <div className={'kms-linkedview__head'}>
          <h3 id={id} className={'kms-linkedview__title'}>
            <Icon name={'database'} size={16} strokeWidth={1.6} color={'var(--navy)'} />
            {props.href === null ? props.title : <a href={props.href || '#'}>{props.title}</a>}
          </h3>
          {props.subtitle ? (
            <span className={'kms-linkedview__sub'}>{renderSubtitle(props.subtitle)}</span>
          ) : null}
        </div>
        {props.hiddenFor ? (
          <p className={'kms-note kms-linkedview__hidden'}>
            <Icon name={'lock'} color={'var(--restricted-ink)'} />
            {props.hiddenFor}
          </p>
        ) : null}
        {body}
      </section>
    </Block>
  );
}
