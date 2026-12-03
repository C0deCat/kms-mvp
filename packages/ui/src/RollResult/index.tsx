import { num } from '../BoardItem/index';
import { cx, h } from '../lib/react';
import type { RollResultProps } from '../types';

// A roll: the expression, each die, the modifier and the total, in words for screen readers too.
export function RollResult(props: RollResultProps) {
  var dice = props.dice || [];
  var mod = num(props.modifier, 0);
  var words =
    props.expression +
    ': ' +
    dice.join(', ') +
    (mod ? (mod > 0 ? ', плюс ' : ', минус ') + Math.abs(mod) : '') +
    ', итого ' +
    props.total;
  return (
    <div
      className={cx('kms-roll', props.size === 'lg' && 'kms-roll--lg')}
      role={'group'}
      aria-label={words}
    >
      <code className={'kms-roll__expr'} aria-hidden={'true'}>
        {props.expression}
      </code>
      <span className={'kms-roll__dice'} aria-hidden={'true'}>
        {dice.map(function (d, i) {
          return (
            <span key={i} className={'kms-roll__die'}>
              {d}
            </span>
          );
        })}
        {mod ? (
          <span className={'kms-roll__mod'}>{(mod > 0 ? '+ ' : '− ') + Math.abs(mod)}</span>
        ) : null}
      </span>
      <span className={'kms-roll__eq'} aria-hidden={'true'}>
        {'='}
      </span>
      <strong className={'kms-roll__total'} aria-hidden={'true'}>
        {props.total}
      </strong>
    </div>
  );
}
