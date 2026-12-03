import { h } from '../lib/react';
import type { CallNumberListProps } from '../types';

export function CallNumberList(props: CallNumberListProps) {
  return (
    <ul className={'kms-callnums'}>
      {(props.items || []).map(function (it, i) {
        return (
          <li key={i}>
            <a href={it.href || '#'} className={'kms-callnum-row'}>
              <span className={'kms-callnum'}>{it.callNumber}</span>
              <span className={'kms-callnum-row__text'}>
                <span className={'kms-callnum-row__title'}>{it.title}</span>
                <span className={'kms-callnum-row__meta'}>
                  {[it.kind, it.meta].filter(Boolean).join(' · ')}
                </span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
