import { h } from '../lib/react';
import type { PagePreviewProps } from '../types';

export function PagePreview(props: PagePreviewProps) {
  return (
    <article className={'kms-preview'}>
      {props.heading ? <h4>{props.heading}</h4> : null}
      {props.children}
      {props.more ? <p className={'kms-preview__more'}>{props.more}</p> : null}
    </article>
  );
}
