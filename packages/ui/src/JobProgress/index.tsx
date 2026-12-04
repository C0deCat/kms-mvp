import { renderParts } from '../Breadcrumbs/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { JobProgressProps } from '../types';

// Processing progress of one recording: where it runs, the stage, and the cause of a failure.
export var JOB_STEPS = {
  local: ['Передача помощнику', 'Распознавание речи', 'Транскрипт в KMS'],
  server: ['Загрузка на сервер', 'Распознавание речи', 'Транскрипт в KMS'],
};

export function JobProgress(props: JobProgressProps) {
  var route = props.route || 'server';
  var steps = JOB_STEPS[route];
  var stage = props.stage || 'queued';
  var current = {
    queued: 0,
    waiting: 0,
    uploading: 0,
    recognizing: 1,
    transferring: 2,
    done: 3,
    error: props.failedStep !== undefined ? props.failedStep : 1,
  }[stage];
  var err = stage === 'error';
  return (
    <section
      className={cx('kms-job', err && 'kms-job--error', stage === 'done' && 'kms-job--done')}
      aria-label={'Распознавание записи'}
    >
      <div className={'kms-job__head'}>
        <Icon
          name={route === 'local' ? 'monitor' : 'server'}
          size={20}
          strokeWidth={1.5}
          color={'var(--navy)'}
        />
        <span className={'kms-job__where'}>
          {route === 'local'
            ? 'На этом компьютере · ' + (props.device || 'помощник')
            : 'На сервере KMS'}
        </span>
        {props.started ? <span className={'kms-job__time'}>{props.started}</span> : null}
      </div>
      <ol className={'kms-job__steps'}>
        {steps.map(function (s, i) {
          var st =
            i < current
              ? 'done'
              : i === current && stage !== 'done'
                ? err
                  ? 'error'
                  : 'current'
                : 'todo';
          return (
            <li
              key={i}
              className={'kms-job__step kms-job__step--' + st}
              aria-current={st === 'current' ? 'step' : undefined}
            >
              <span className={'kms-job__mark'} aria-hidden={'true'}>
                {st === 'done' ? (
                  <Icon name={'check'} size={13} strokeWidth={2.4} />
                ) : st === 'error' ? (
                  <Icon name={'close'} size={13} strokeWidth={2.4} />
                ) : null}
              </span>
              <span>
                {s}
                <span className={'kms-vh'}>
                  {st === 'done'
                    ? ' — готово'
                    : st === 'current'
                      ? ' — сейчас'
                      : st === 'error'
                        ? ' — ошибка'
                        : ''}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
      {props.progress !== undefined && !err && stage !== 'done' ? (
        <span
          className={'kms-job__bar'}
          role={'progressbar'}
          aria-valuenow={props.progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={steps[current]}
        >
          <span style={{ width: props.progress + '%' }} />
        </span>
      ) : null}
      <div className={'kms-job__status'} role={err ? 'alert' : 'status'}>
        <p className={'kms-job__title'}>{props.title}</p>
        {props.description ? (
          <p className={'kms-job__desc'}>{renderParts(props.description)}</p>
        ) : null}
      </div>
      {props.children ? <div className={'kms-actions'}>{props.children}</div> : null}
    </section>
  );
}
