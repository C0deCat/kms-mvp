import * as React from 'react';
import { renderParts } from '../Breadcrumbs/index';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { ModuleBadge } from '../ModuleBadge/index';
import { Fragment, cx, h } from '../lib/react';
import type { DiceComposerProps } from '../types';

export var QUICK_DICE = ['d4', 'd6', 'd8', 'd10', 'd12', 'd20', 'd100'];

// The TTRPG extension of the chat composer: an expression, quick dice and «Бросить».
export function DiceComposer(props: DiceComposerProps) {
  var id = React.useId();
  var input = React.useRef<HTMLInputElement>(null);
  var [expression, setExpression] = React.useState(props.expression || '');
  var error = props.error;

  React.useEffect(
    function () {
      if (props.focusRequest) input.current?.focus();
    },
    [props.focusRequest],
  );

  function change(value: string) {
    setExpression(value);
    if (props.onEdit) props.onEdit();
  }

  return (
    <form
      className={'kms-ext kms-dicecomposer'}
      aria-labelledby={id + '-l'}
      onSubmit={function (event) {
        event.preventDefault();
        if (props.onRoll && !props.onRoll(expression)) input.current?.focus();
      }}
    >
      <div className={'kms-ext__head'}>
        <ModuleBadge>{props.module}</ModuleBadge>
        <span id={id + '-l'} className={'kms-ext__title'}>
          {'Бросок кубиков'}
        </span>
        {props.pinned ? (
          <span className={'kms-dicecomposer__pinned'} title={'Закреплено в чатах пространства'}>
            <Icon name={'pin'} size={13} />
            {'Закреплено'}
          </span>
        ) : null}
        {props.onClose ? (
          <Button
            variant={'ghost'}
            size={'sm'}
            icon={'close'}
            iconOnly={true}
            ariaLabel={'Скрыть форму броска'}
            onClick={props.onClose}
          />
        ) : null}
      </div>
      <div className={'kms-dicecomposer__row'}>
        <label htmlFor={id} className={'kms-vh'}>
          {'Выражение броска'}
        </label>
        <input
          id={id}
          ref={input}
          className={cx('kms-dicecomposer__input', error && 'kms-dicecomposer__input--error')}
          value={expression}
          onChange={function (event) {
            change(event.target.value);
          }}
          placeholder={'2d20+5'}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={id + '-h'}
          spellCheck={false}
          autoComplete={'off'}
        />
        <Button
          type={'submit'}
          icon={'dice'}
          size={'sm'}
          unavailable={!!error}
          hint={error ? 'Исправьте выражение.' : undefined}
        >
          {'Бросить'}
        </Button>
      </div>
      <div className={'kms-dicecomposer__quick'} role={'group'} aria-label={'Выбрать кубик'}>
        {QUICK_DICE.map(function (d) {
          return (
            <button
              key={d}
              type={'button'}
              className={'kms-dicecomposer__die'}
              aria-label={'Выбрать ' + d}
              onClick={function () {
                change('1' + d);
                input.current?.focus();
              }}
            >
              {d}
            </button>
          );
        })}
      </div>
      <p
        id={id + '-h'}
        className={cx('kms-dicecomposer__help', error && 'kms-dicecomposer__help--error')}
        role={error ? 'alert' : undefined}
      >
        {error ? (
          <Fragment>
            <Icon name={'warning'} size={15} />
            {renderParts(error)}
          </Fragment>
        ) : (
          'Вид NdM+K: 1d20, 2d6+3, 4d8−1.'
        )}
      </p>
    </form>
  );
}
