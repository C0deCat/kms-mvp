import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { SearchSummaryProps } from '../types';

export function plural(n: number, one: string, few: string, many: string) {
  var m10 = n % 10,
    m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

export function SearchSummary(props: SearchSummaryProps) {
  var n = props.count || 0;
  var shown =
    props.shown !== undefined && props.shown !== n
      ? 'Показано ' + props.shown + ' из ' + n
      : n + ' ' + plural(n, 'результат', 'результата', 'результатов');
  // Only the count is a live region; the sort control stays outside it and is hidden when nothing is shown.
  var visible = props.shown !== undefined ? props.shown : n;
  return (
    <div className={cx('kms-summary', props.layout === 'phone' && 'kms-summary--phone')}>
      <h2 className={'kms-summary__title'}>
        <span role={'status'}>
          {shown}
          {' по запросу '}
          <q>{props.query}</q>
        </span>
      </h2>
      {visible > 0 ? (
        <button type={'button'} className={'kms-chip'} aria-haspopup={'listbox'}>
          {props.sortLabel || 'Сначала самые подходящие'}
          <Icon name={'chevronDown'} size={15} />
        </button>
      ) : null}
    </div>
  );
}
