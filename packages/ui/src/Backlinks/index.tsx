import * as React from 'react';
import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { BacklinksProps } from '../types';

export function Backlinks(props: BacklinksProps) {
  var id = React.useId ? React.useId() : 'kms-bl';
  var items = props.items || [];
  return (
    <section className={'kms-backlinks'} aria-labelledby={id}>
      <h2 id={id} className={'kms-backlinks__title'}>
        {props.title || 'Ссылаются на эту страницу'}
        <span className={'kms-chip__count'}>{String(items.length)}</span>
      </h2>
      {items.length ? (
        <ul>
          {items.map(function (it, i) {
            return (
              <li key={i}>
                <a href={it.href || '#'} className={'kms-pagelink'}>
                  <Icon name={it.icon || 'page'} size={15} strokeWidth={1.6} />
                  {it.title}
                </a>
                {it.context ? (
                  <span className={'kms-backlinks__ctx'}>
                    {' — '}
                    {it.context}
                  </span>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={'kms-note'}>
          {props.emptyText || 'Других страниц со ссылкой сюда пока нет.'}
        </p>
      )}
    </section>
  );
}
