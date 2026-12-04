import * as React from 'react';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { plural } from '../SearchSummary/index';
import { cx, h } from '../lib/react';
import type { UploadQueueProps } from '../types';

export function UploadQueue(props: UploadQueueProps) {
  var id = React.useId ? React.useId() : 'kms-uq';
  var items = props.items || [];
  var n = { done: 0, uploading: 0, error: 0 };
  items.forEach(function (it) {
    n[it.state] = (n[it.state] || 0) + 1;
  });
  var parts = [];
  if (n.done) parts.push(n.done + ' ' + plural(n.done, 'загружен', 'загружено', 'загружено'));
  if (n.uploading)
    parts.push(
      n.uploading + ' ' + plural(n.uploading, 'загружается', 'загружаются', 'загружаются'),
    );
  if (n.error) parts.push(n.error + ' с ошибкой');
  var summary = parts.join(', ');
  return (
    <section className={'kms-uploads'} aria-labelledby={id} style={props.style}>
      <div className={'kms-uploads__head'}>
        <h2 id={id} className={'kms-uploads__title'}>
          {props.title || 'Загрузки'}
          {summary ? (
            <span className={'kms-uploads__summary'} role={'status'}>
              {summary}
            </span>
          ) : null}
        </h2>
        <Button
          variant={'ghost'}
          icon={'close'}
          iconOnly={true}
          ariaLabel={'Скрыть загрузки'}
          href={props.closeHref}
          onClick={props.onClose}
        />
      </div>
      <ul className={'kms-uploads__list'}>
        {items.map(function (it, i) {
          var err = it.state === 'error',
            up = it.state === 'uploading';
          return (
            <li key={i} className={cx('kms-uploads__row', err && 'kms-uploads__row--error')}>
              <Icon
                name={err ? 'warning' : it.state === 'done' ? 'check' : it.icon || 'pdf'}
                size={18}
                strokeWidth={1.6}
                className={'kms-uploads__icon'}
              />
              <span className={'kms-uploads__text'}>
                <span className={'kms-uploads__name'}>{it.name}</span>
                <span className={'kms-uploads__meta'}>
                  {up
                    ? 'Загружается… ' + (it.progress || 0) + '%'
                    : err
                      ? it.error
                      : it.meta || 'Загружен'}
                </span>
                {up ? (
                  <span className={'kms-attach__bar'} aria-hidden={'true'}>
                    <span style={{ width: (it.progress || 0) + '%' }} />
                  </span>
                ) : null}
              </span>
              {err ? (
                <Button
                  variant={'text'}
                  onClick={props.onItemAction ? () => props.onItemAction?.(i) : undefined}
                  ariaLabel={(it.actionLabel || 'Убрать') + ' «' + it.name + '»'}
                >
                  {it.actionLabel || 'Убрать'}
                </Button>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
