import * as React from 'react';
import { Button } from '../Button/index';
import { ROLL_ERROR, parseRoll, previewRoll } from '../ChatPanel/index';
import { Field } from '../Field/index';
import { ModuleBadge } from '../ModuleBadge/index';
import { RollResult } from '../RollResult/index';
import { cx, h } from '../lib/react';
import type { DiceBlockProps } from '../types';

// A dice block on a page (ADR 0050): label, expression, last result and the block's own history.
export function DiceBlock(props: DiceBlockProps) {
  var id = React.useId ? React.useId() : 'kms-dk';
  var phone = props.layout === 'phone';
  var key = phone && props.blockKey ? 'kms:preview:page-dice:' + props.blockKey : '';
  type Roll = NonNullable<DiceBlockProps['last']>;
  type SavedBlock = { label: string; expression: string; rolled: Roll[] };
  var [stored] = React.useState<SavedBlock | null>(function () {
    try {
      return key ? JSON.parse(window.sessionStorage.getItem(key) ?? 'null') : null;
    } catch (_) {
      return null;
    }
  });
  var [label, setLabel] = React.useState(!props.error && stored ? stored.label : props.label);
  var [expression, setExpression] = React.useState(
    !props.error && stored ? stored.expression : props.expression,
  );
  var [error, setError] = React.useState(props.error);
  var [labelError, setLabelError] = React.useState('');
  var [rolled, setRolled] = React.useState(stored ? stored.rolled : []);
  var last = rolled[0] || props.last;
  var history = phone ? [...rolled, ...(props.history || [])].slice(0, 5) : props.history || [];

  function persist(nextLabel: string, nextExpression: string, nextRolls: Roll[]) {
    if (!key) return;
    try {
      window.sessionStorage.setItem(
        key,
        JSON.stringify({ label: nextLabel, expression: nextExpression, rolled: nextRolls }),
      );
    } catch (_) {
      /* Preview only. */
    }
  }

  function expressionError(value: string) {
    if (parseRoll(value)) return '';
    return /[+−-]$/.test(value.trim())
      ? 'После знака нужно целое число, например 1d8+3.'
      : ROLL_ERROR;
  }

  function save(event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) {
    var invalid = expressionError(expression);
    var missing = label.trim() ? '' : 'Введите название блока.';
    if (invalid || missing) {
      event.preventDefault();
      event.stopPropagation();
      setError(invalid);
      setLabelError(missing);
      return;
    }
    persist(label.trim(), expression.trim(), rolled);
  }

  function roll() {
    var result = previewRoll(expression);
    if (!result) return;
    var time = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    var entry = Object.assign({ author: props.author || 'Вика', time: time }, result);
    var next = [entry, ...rolled].slice(0, 5);
    setRolled(next);
    persist(label, expression, next);
  }

  var editActions = phone && props.editing && props.saveHref;
  if (phone && props.onlyIfConfigured && !stored) return null;
  return (
    <section
      className={cx(
        'kms-diceblock',
        props.editing && 'kms-diceblock--editing',
        phone && 'kms-diceblock--phone',
      )}
      aria-labelledby={id}
    >
      <div className={'kms-ext__head'}>
        <ModuleBadge>{props.module}</ModuleBadge>
        <span className={'kms-ext__title'}>{'Бросок кубиков'}</span>
      </div>
      {props.editing ? (
        <div className={'kms-diceblock__fields'}>
          <h3 id={id} className={'kms-vh'}>
            {label}
          </h3>
          <Field
            label={'Название'}
            value={label}
            error={labelError || undefined}
            onChange={
              phone
                ? function (event) {
                    setLabel(event.target.value);
                    if (labelError && event.target.value.trim()) setLabelError('');
                  }
                : undefined
            }
          />
          <Field
            label={'Выражение'}
            value={expression}
            error={error}
            hint={error ? undefined : 'Вид NdM+K, например 1d20+5.'}
            onChange={
              phone
                ? function (event) {
                    setExpression(event.target.value);
                    if (error) setError(expressionError(event.target.value));
                  }
                : undefined
            }
          />
        </div>
      ) : (
        <div className={'kms-diceblock__title'}>
          <h3 id={id}>{label}</h3>
          <code>{expression}</code>
        </div>
      )}
      {editActions ? (
        <div className={'kms-diceblock__actions'}>
          <Button
            icon={'check'}
            href={error || labelError ? undefined : props.saveHref}
            unavailable={!!(error || labelError)}
            onClick={error || labelError ? undefined : save}
          >
            {'Сохранить блок'}
          </Button>
          <Button variant={'secondary'} href={props.cancelHref}>
            {'Отменить'}
          </Button>
        </div>
      ) : null}
      <div className={'kms-diceblock__roll'}>
        {phone && props.editing ? null : (
          <Button
            icon={'dice'}
            unavailable={!!props.error}
            hint={props.error ? 'Исправьте выражение, чтобы бросить.' : undefined}
            onClick={phone && !props.error ? roll : undefined}
          >
            {'Бросить'}
          </Button>
        )}
        {phone && props.editHref ? (
          <Button variant={'secondary'} icon={'edit'} href={props.editHref}>
            {'Изменить блок'}
          </Button>
        ) : null}
        {last ? (
          <div className={'kms-diceblock__last'} role={phone ? 'status' : undefined}>
            <RollResult
              expression={last.expression || props.expression}
              dice={last.dice}
              modifier={last.modifier}
              total={last.total}
              size={'lg'}
            />
            <p className={'kms-diceblock__meta'}>{last.author + ' · ' + last.time}</p>
          </div>
        ) : phone && props.editing ? null : (
          <p className={'kms-note'}>
            {props.error
              ? 'Бросок станет доступен, когда выражение будет исправлено.'
              : 'Ещё не бросали.'}
          </p>
        )}
      </div>
      {history.length ? (
        <div className={'kms-diceblock__history'}>
          <h4>{'История'}</h4>
          <ol>
            {history.map(function (r, i) {
              return (
                <li key={i}>
                  <span>{r.author + ' · ' + r.time}</span>
                  <code>{r.expression}</code>
                  <strong>{r.total}</strong>
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}
    </section>
  );
}
