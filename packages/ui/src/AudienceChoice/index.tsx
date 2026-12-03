import * as React from 'react';
import { cx, h } from '../lib/react';
import type { AudienceChoiceProps } from '../types';

export var AUDIENCES = [
  { value: 'private', title: 'Только мне', description: 'Видите вы и владелец пространства.' },
  {
    value: 'group',
    title: 'Группе',
    description: 'Видят участники, у которых есть доступ к файлу.',
  },
];

// Who sees a fragment comment: the author only or everyone with access to the file.
export function AudienceChoice(props: AudienceChoiceProps) {
  var id = React.useId ? React.useId() : 'kms-ac';
  var value = props.value || 'private';
  return (
    <fieldset className={'kms-audience'}>
      <legend className={'kms-field__label'}>{props.legend || 'Кому виден'}</legend>
      {(props.options || AUDIENCES).map(function (o) {
        var inputId = id + '-' + o.value;
        return (
          <div
            key={o.value}
            className={cx('kms-audience__opt', o.value === value && 'kms-audience__opt--on')}
          >
            <input
              type={'radio'}
              id={inputId}
              name={id}
              value={o.value}
              defaultChecked={o.value === value}
              aria-describedby={inputId + '-d'}
            />
            <label htmlFor={inputId} className={'kms-audience__title'}>
              {o.title}
            </label>
            <span id={inputId + '-d'} className={'kms-audience__desc'}>
              {o.description}
            </span>
          </div>
        );
      })}
    </fieldset>
  );
}
