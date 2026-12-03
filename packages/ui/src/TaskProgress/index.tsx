import { renderParts } from '../Breadcrumbs/index';
import { cx, h } from '../lib/react';
import type { TaskProgressProps } from '../types';

// Progress of a task that runs in KMS: reading an archive, importing, preparing a draft.
export function TaskProgress(props: TaskProgressProps) {
  var ind = props.progress === undefined;
  return (
    <section className={'kms-task'} aria-label={props.label || props.title}>
      <div className={'kms-task__status'} role={'status'}>
        <p className={'kms-task__title'}>{props.title}</p>
        {props.description ? (
          <p className={'kms-task__desc'}>{renderParts(props.description)}</p>
        ) : null}
      </div>
      <span
        className={cx('kms-task__bar', ind && 'kms-task__bar--indeterminate')}
        role={'progressbar'}
        aria-label={props.title}
        aria-valuenow={ind ? undefined : props.progress}
        aria-valuemin={ind ? undefined : 0}
        aria-valuemax={ind ? undefined : 100}
      >
        <span style={ind ? undefined : { width: props.progress + '%' }} />
      </span>
      {props.children ? <div className={'kms-actions'}>{props.children}</div> : null}
    </section>
  );
}
