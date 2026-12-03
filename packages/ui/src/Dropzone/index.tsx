import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { DropzoneProps } from '../types';

export function Dropzone(props: DropzoneProps) {
  return (
    <div className={cx('kms-dropzone', props.active && 'kms-dropzone--active')} style={props.style}>
      <Icon name={'upload'} size={28} strokeWidth={1.5} />
      <p className={'kms-dropzone__title'}>{props.title || 'Отпустите, чтобы загрузить'}</p>
      {props.hint ? <p className={'kms-dropzone__hint'}>{props.hint}</p> : null}
    </div>
  );
}
