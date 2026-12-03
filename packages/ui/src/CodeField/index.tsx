import * as React from 'react';
import { renderParts } from '../Breadcrumbs/index';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { CodeFieldProps } from '../types';

export function CodeField(props: CodeFieldProps) {
  var id = React.useId ? React.useId() : 'kms-cf';
  var err = !!props.error;
  return (
    <form
      className={'kms-codefield'}
      onSubmit={function (e) {
        e.preventDefault();
      }}
    >
      <label htmlFor={id} className={'kms-codefield__label'}>
        {props.label || 'Код подключения из KMS'}
      </label>
      <div className={'kms-codefield__row'}>
        <input
          id={id}
          className={cx('kms-codefield__input', err && 'kms-codefield__input--error')}
          defaultValue={props.value}
          placeholder={props.placeholder || '6 букв и цифр из KMS'}
          autoComplete={'off'}
          spellCheck={false}
          aria-invalid={err ? 'true' : undefined}
          aria-describedby={id + '-m'}
        />
        <Button type={'submit'}>{props.submitLabel || 'Подключить'}</Button>
      </div>
      <p
        id={id + '-m'}
        className={cx('kms-codefield__msg', err && 'kms-codefield__msg--error')}
        role={err ? 'alert' : undefined}
      >
        {err ? <Icon name={'warning'} size={15} strokeWidth={1.8} /> : null}
        {renderParts(
          props.error || props.hint || 'Код показан в KMS: Настройки KMS › Локальный помощник.',
        )}
      </p>
    </form>
  );
}
