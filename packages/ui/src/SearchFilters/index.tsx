import * as React from 'react';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { SearchFiltersProps } from '../types';

export function SearchFilters(props: SearchFiltersProps) {
  var items = props.items || [];
  var anyActive = items.some(function (f) {
    return f.active && !f.all;
  });
  var strip = React.useRef<HTMLDivElement>(null);
  // On a phone the strip scrolls sideways, so an active type filter is brought to its start edge.
  React.useEffect(
    function () {
      var el = strip.current;
      if (props.layout !== 'phone' || !anyActive || !el) return;
      var on = el.querySelector<HTMLElement>('.kms-chip--active');
      if (on) el.scrollLeft = on.offsetLeft - el.offsetLeft - 16;
    },
    [props.layout, anyActive],
  );
  return (
    <div
      ref={strip}
      className={cx('kms-filters', props.layout === 'phone' && 'kms-filters--phone')}
      role={'group'}
      aria-label={props.label || 'Фильтр по типу'}
    >
      {items.map(function (f, i) {
        return (
          <button
            key={i}
            type={'button'}
            className={cx('kms-chip', f.active && 'kms-chip--active')}
            aria-pressed={!!f.active}
            onClick={props.onSelect ? () => props.onSelect?.(i) : undefined}
            disabled={f.count === 0 && !f.active}
          >
            {f.icon ? <Icon name={f.icon} size={15} /> : null}
            {f.label}
            {f.count !== undefined ? (
              <span className={'kms-chip__count'}>{String(f.count)}</span>
            ) : null}
          </button>
        );
      })}
      {props.tags === false ? null : (
        <button type={'button'} className={'kms-chip'} aria-haspopup={'listbox'}>
          {'Метки'}
          <Icon name={'chevronDown'} size={15} />
        </button>
      )}
      {anyActive ? (
        <Button variant={'text'} icon={'close'} onClick={props.onClear}>
          {props.clearLabel || 'Сбросить фильтр'}
        </Button>
      ) : null}
    </div>
  );
}
