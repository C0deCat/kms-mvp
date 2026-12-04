import * as React from 'react';
import { Button } from '../Button/index';
import { Field } from '../Field/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { TranscriptTableProps } from '../types';

// Transcript lines with speakers and timecodes. A timecode seeks the player when the audio is in KMS.
// `editing` opens one line for correction in place; a failed save keeps the text and says so.
export function PhoneTranscriptList(props: TranscriptTableProps) {
  var active = React.useState<TranscriptTableProps['editing'] | null>(null);
  var edited = React.useState<Record<number, string>>({});
  var ed = props.editing || active[0];
  function save(index: number, text: string | undefined) {
    if (text === undefined) return;
    edited[1](Object.assign({}, edited[0], { [index]: text }));
    active[1](null);
  }
  return (
    <ol className={'kms-transcript-list'} aria-label={props.caption || 'Транскрипт'}>
      {(props.rows || []).map(function (r, i) {
        var open = ed && ed.index === i;
        var selected = r.current || r.found || open;
        var text = edited[0][i] ?? r.text;
        return (
          <li
            key={i}
            className={cx(
              'kms-transcript-list__line',
              selected && 'kms-transcript-list__line--active',
            )}
            aria-current={r.current ? 'true' : undefined}
          >
            <div className={'kms-transcript-list__head'}>
              <strong>{r.speaker}</strong>
              {props.seek ? (
                <Button
                  variant={'text'}
                  size={'sm'}
                  icon={'play'}
                  href={r.seekHref}
                  ariaLabel={'Слушать с ' + r.time}
                >
                  {r.time}
                </Button>
              ) : (
                <span className={'kms-transcript-list__time'}>{r.time}</span>
              )}
              {open ? null : (
                <Button
                  variant={'text'}
                  size={'sm'}
                  href={ed ? undefined : r.editHref}
                  disabled={!!ed}
                  ariaLabel={'Исправить реплику ' + r.speaker + ', ' + r.time}
                  onClick={
                    r.editHref
                      ? undefined
                      : function () {
                          active[1]({ index: i, value: text });
                        }
                  }
                >
                  {'Исправить'}
                </Button>
              )}
            </div>
            {open && ed ? (
              <div className={'kms-transcript__edit'}>
                <Field
                  kind={'textarea'}
                  label={'Реплика ' + r.speaker + ', ' + r.time}
                  hideLabel={true}
                  value={ed.value ?? text}
                  rows={3}
                  error={ed.error}
                  onChange={
                    props.editing
                      ? undefined
                      : function (event) {
                          active[1]({ index: i, value: event.target.value });
                        }
                  }
                />
                <div className={'kms-actions'}>
                  <Button
                    size={'sm'}
                    icon={ed.error ? 'refresh' : 'check'}
                    href={ed.saveHref}
                    onClick={
                      props.editing
                        ? undefined
                        : function () {
                            save(i, ed?.value);
                          }
                    }
                  >
                    {ed.error ? 'Повторить сохранение' : 'Сохранить'}
                  </Button>
                  <Button
                    variant={'secondary'}
                    size={'sm'}
                    href={ed.cancelHref}
                    onClick={
                      props.editing
                        ? undefined
                        : function () {
                            active[1](null);
                          }
                    }
                  >
                    {'Отменить'}
                  </Button>
                </div>
              </div>
            ) : (
              <p>{text}</p>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function TranscriptTable(props: TranscriptTableProps) {
  if (props.layout === 'phone') return h(PhoneTranscriptList, props);
  var ed = props.editing;
  return (
    <table className={'kms-transcript'}>
      <caption className={'kms-vh'}>{props.caption || 'Транскрипт'}</caption>
      <thead>
        <tr>
          <th scope={'col'}>{'Время'}</th>
          <th scope={'col'}>{'Участник'}</th>
          <th scope={'col'}>{'Реплика'}</th>
          <th scope={'col'}>
            <span className={'kms-vh'}>{'Действия'}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {(props.rows || []).map(function (r, i) {
          var open = ed && ed.index === i;
          return (
            <tr
              key={i}
              className={cx(
                open && 'kms-transcript__row--edit',
                r.found && 'kms-transcript__row--found',
                r.current && 'kms-transcript__row--current',
              )}
              aria-current={r.current ? 'true' : undefined}
            >
              <td className={'kms-transcript__time'}>
                {props.seek ? (
                  <button
                    type={'button'}
                    className={'kms-transcript__seek'}
                    aria-label={'Слушать с ' + r.time}
                    onClick={props.onSeek ? () => props.onSeek?.(i) : undefined}
                  >
                    <Icon name={'play'} size={13} strokeWidth={1.8} />
                    {r.time}
                  </button>
                ) : (
                  r.time
                )}
              </td>
              <td>{r.speaker}</td>
              <td>
                {open && ed ? (
                  <div className={'kms-transcript__edit'}>
                    <Field
                      kind={'textarea'}
                      label={'Реплика ' + r.speaker + ', ' + r.time}
                      hideLabel={true}
                      value={ed.value ?? r.text}
                      controlled={!!props.onChange}
                      onChange={props.onChange ? (event) => props.onChange?.(event.target.value) : undefined}
                      rows={2}
                      error={ed.error}
                    />
                    <div className={'kms-actions'}>
                      <Button size={'sm'} icon={ed.error ? 'refresh' : 'check'} onClick={props.onSave} disabled={ed.saving}>
                        {ed.error ? 'Повторить сохранение' : 'Сохранить'}
                      </Button>
                      <Button variant={'secondary'} size={'sm'} onClick={props.onCancel} disabled={ed.saving}>
                        {'Отменить'}
                      </Button>
                    </div>
                  </div>
                ) : (
                  r.text
                )}
              </td>
              <td className={'kms-transcript__act'}>
                {open ? null : (
                  <Button
                    variant={'text'}
                    disabled={!!ed}
                    onClick={props.onEdit ? () => props.onEdit?.(i) : undefined}
                    ariaLabel={'Исправить реплику ' + r.speaker + ', ' + r.time}
                  >
                    {'Исправить'}
                  </Button>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
