import * as React from 'react';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { WorkspaceListProps } from '../types';

export function WorkspaceList(props: WorkspaceListProps) {
  var id = React.useId ? React.useId() : 'kms-wl';
  return (
    <section className={'kms-wslist'} aria-labelledby={id}>
      <h2 id={id} className={'kms-wslist__title'}>
        {props.title || 'Ваши пространства'}
      </h2>
      {(props.items || []).length ? (
        <ul>
          {(props.items || []).map(function (w, i) {
            return (
              <li key={i}>
                <a href={w.href || '#'} className={'kms-wslist__item'}>
                  <span className={'kms-wslist__tile'} aria-hidden={'true'}>
                    {(w.name || '?').charAt(0)}
                  </span>
                  <span className={'kms-wslist__text'}>
                    <span className={'kms-wslist__name'}>{w.name}</span>
                    {w.meta ? <span className={'kms-wslist__meta'}>{w.meta}</span> : null}
                  </span>
                  <Icon name={'chevronRight'} size={16} strokeWidth={1.8} />
                </a>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={'kms-note'}>{props.emptyText || 'Других пространств у вас нет.'}</p>
      )}
      {props.create === false ? null : (
        <Button variant={'secondary'} size={'sm'} icon={'plus'}>
          {props.createLabel || 'Создать пространство'}
        </Button>
      )}
    </section>
  );
}
