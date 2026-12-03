import * as React from 'react';
import { renderParts } from '../Breadcrumbs/index';
import { Button } from '../Button/index';
import { Field } from '../Field/index';
import { h } from '../lib/react';
import type { RecapDraftProps } from '../types';

// An AI draft of the session recap: editable text, where to save it, and who can read the page.
export function RecapDraft(props: RecapDraftProps) {
  var destination = React.useState(props.parent || '');
  var saveHref = props.saveByParent ? props.saveByParent[destination[0]] : props.saveHref;
  var missingParent = props.saveByParent && !saveHref;
  return (
    <section className={'kms-recap'} aria-labelledby={'kms-recap-t'}>
      <h2 id={'kms-recap-t'} className={'kms-recap__title'}>
        {props.title}
      </h2>
      {props.source ? <p className={'kms-recap__meta'}>{renderParts(props.source)}</p> : null}
      <Field
        kind={'textarea'}
        label={'Текст рекапа'}
        value={props.text}
        rows={props.rows || 4}
        hint={'Черновик можно править до сохранения.'}
      />
      <div className={'kms-recap__fields'}>
        <Field
          kind={'select'}
          label={'Сохранить под страницей'}
          value={props.parent}
          options={props.parents}
          hint={props.parentHint}
          onChange={
            props.saveByParent
              ? function (event) {
                  destination[1](event.target.value);
                }
              : undefined
          }
        />
        <Field
          kind={'select'}
          label={'Кто может читать'}
          value={props.access}
          options={props.accessOptions}
          hint={props.accessHint || 'Доступ к аудиозаписи и транскрипту не меняется.'}
        />
      </div>
      <div className={'kms-actions'}>
        <Button
          icon={'check'}
          href={saveHref}
          unavailable={missingParent}
          hint={missingParent ? 'Сначала выберите страницу.' : undefined}
        >
          {'Сохранить как страницу'}
        </Button>
        <Button variant={'secondary'} href={props.backHref}>
          {'К транскрипту'}
        </Button>
        <Button variant={'text'} tone={'danger'} icon={'trash'} href={props.deleteHref}>
          {'Удалить черновик'}
        </Button>
      </div>
      {props.note ? <p className={'kms-recap__meta'}>{renderParts(props.note)}</p> : null}
    </section>
  );
}
