import { Button } from '../Button/index';
import { h } from '../lib/react';
import type { StatusLineProps } from '../types';

export function StatusLine(props: StatusLineProps) {
  return (
    <div role={'status'} className={'kms-status'}>
      <span>{props.children}</span>
      {props.undoLabel ? (
        <Button variant={'text'} icon={'undo'} onClick={props.onUndo}>
          {props.undoLabel}
        </Button>
      ) : null}
    </div>
  );
}
