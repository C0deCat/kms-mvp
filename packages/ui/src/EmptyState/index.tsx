import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { EmptyStateProps } from '../types';

export function EmptyState(props: EmptyStateProps) {
  var tone = props.tone === 'error' ? 'var(--danger)' : 'var(--navy)';
  return (
    <div className={'kms-state'}>
      {props.before || null}
      <div className={'kms-state__row'}>
        <Icon
          name={props.icon || (props.tone === 'error' ? 'warning' : 'clock')}
          size={20}
          color={tone}
          style={{ marginTop: 1 }}
        />
        <div>
          <p className={'kms-state__title'}>{props.title}</p>
          {props.description ? <p className={'kms-state__desc'}>{props.description}</p> : null}
        </div>
      </div>
      {props.children ? (
        <div className={'kms-actions'} style={{ paddingTop: 8 }}>
          {props.children}
        </div>
      ) : null}
    </div>
  );
}
