import * as React from 'react';
import { renderParts } from '../Breadcrumbs/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { FieldOption, FieldProps } from '../types';

// ---- Forms, import, PDF viewer, transcript (screens 2, 6, 11; ADR 0036) ----
export function optionOf(o: FieldOption) {
  return typeof o === 'string' ? { value: o, label: o } : o;
}

// A labelled form control with a hint or an error. The control keeps the label as its accessible name.
export function Field(props: FieldProps) {
  var id = React.useId ? React.useId() : 'kms-f';
  var kind = props.kind || 'text';
  var err = !!props.error;
  var msg = props.error || props.hint;
  const ref = React.useCallback(
    (node: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null) => {
      if (typeof props.ref === 'function') return props.ref(node);
      if (props.ref) props.ref.current = node;
    },
    [props.ref],
  );
  var common = {
    id: id,
    className: cx(
      'kms-field__control',
      'kms-field__control--' + kind,
      err && 'kms-field__control--error',
      props.readOnly && 'kms-field__control--readonly',
    ),
    value: props.controlled ? (props.value ?? '') : undefined,
    defaultValue: props.controlled ? undefined : props.value,
    ref,
    onChange: props.onChange,
    disabled: props.disabled,
    autoFocus: props.autoFocus,
    readOnly: props.readOnly,
    'aria-invalid': err ? 'true' : undefined,
    'aria-describedby': msg ? id + '-m' : undefined,
    style: props.width ? { width: props.width } : undefined,
  };
  if (kind === 'file') {
    var desc = [id + '-s', msg ? id + '-m' : null].filter(Boolean).join(' ');
    return (
      <div className={'kms-field'}>
        <span className={'kms-field__label'} id={id + '-l'}>
          {props.label}
        </span>
        <span className={'kms-field__row'}>
          <input
            type={'file'}
            ref={ref}
            id={id}
            className={'kms-vh'}
            accept={props.accept}
            multiple={props.multiple}
            onChange={props.onChange}
            aria-labelledby={id + '-l ' + id + '-b'}
            aria-describedby={desc}
            aria-invalid={err ? 'true' : undefined}
          />
          <label
            htmlFor={id}
            id={id + '-b'}
            className={'kms-btn kms-btn--secondary kms-field__file'}
          >
            <Icon name={'upload'} size={16} />
            {props.buttonLabel || (props.multiple ? 'Выбрать файлы' : 'Выбрать файл')}
          </label>
          <span id={id + '-s'} className={cx('kms-field__suffix', err && 'kms-field__msg--error')}>
            {props.value || (props.multiple ? 'Файлы не выбраны' : 'Файл не выбран')}
          </span>
        </span>
        {msg ? (
          <p
            id={id + '-m'}
            className={cx('kms-field__msg', err && 'kms-field__msg--error')}
            role={err ? 'alert' : undefined}
          >
            {err ? <Icon name={'warning'} size={15} strokeWidth={1.8} /> : null}
            {renderParts(msg)}
          </p>
        ) : null}
      </div>
    );
  }
  var control =
    kind === 'select'
      ? h(
          'select',
          common,
          (props.options || []).map(function (o) {
            o = optionOf(o);
            return (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            );
          }),
        )
      : kind === 'textarea'
        ? h('textarea', Object.assign({ rows: props.rows || 3 }, common))
        : h(
            'input',
            Object.assign(
              {
                type:
                  kind === 'number' || kind === 'password' || kind === 'email' || kind === 'search'
                    ? kind
                    : 'text',
                autoComplete: props.autoComplete,
                inputMode: kind === 'number' ? 'numeric' : undefined,
                min: props.min,
                max: props.max,
                placeholder: props.placeholder,
              },
              common,
            ),
          );
  return (
    <div className={cx('kms-field', props.inline && 'kms-field--inline')}>
      <label htmlFor={id} className={cx('kms-field__label', props.hideLabel && 'kms-vh')}>
        {props.label}
      </label>
      {props.inline ? (
        <span className={'kms-field__row'}>
          {control}
          {props.suffix ? <span className={'kms-field__suffix'}>{props.suffix}</span> : null}
        </span>
      ) : (
        control
      )}
      {msg ? (
        <p
          id={id + '-m'}
          className={cx('kms-field__msg', err && 'kms-field__msg--error')}
          role={err ? 'alert' : undefined}
        >
          {err ? <Icon name={'warning'} size={15} strokeWidth={1.8} /> : null}
          {renderParts(msg)}
        </p>
      ) : null}
    </div>
  );
}
