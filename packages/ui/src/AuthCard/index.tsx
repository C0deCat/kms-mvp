import * as React from 'react';
import { Avatar } from '../Avatar/index';
import { renderParts } from '../Breadcrumbs/index';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { Person } from '../Person/index';
import { Fragment, cx, h } from '../lib/react';
import type { AuthCardProps } from '../types';

// A centered card for screens outside a workspace: sign-in, an invitation, lost access.
export function AuthCard(props: AuthCardProps) {
  var id = React.useId ? React.useId() : 'kms-auth';
  var tone = props.tone || 'default';
  return (
    <div className={'kms-auth'}>
      {props.brand === false ? null : (
        <p className={'kms-auth__brand'}>
          <span className={'kms-auth__mark'} aria-hidden={'true'}>
            {'K'}
          </span>
          {'KMS'}
        </p>
      )}
      <section className={cx('kms-auth__card', 'kms-auth__card--' + tone)} aria-labelledby={id}>
        {props.icon ? (
          <Icon name={props.icon} size={26} strokeWidth={1.5} className={'kms-auth__icon'} />
        ) : null}
        <h1 id={id} className={'kms-auth__title'}>
          {props.title}
        </h1>
        {props.description ? (
          <p className={'kms-auth__desc'}>{renderParts(props.description)}</p>
        ) : null}
        {props.details ? (
          <dl className={'kms-auth__details'}>
            {props.details.map(function (d, i) {
              return (
                <Fragment key={i}>
                  <dt>{d.label}</dt>
                  <dd>{d.person ? <Person name={d.value} size={22} /> : d.value}</dd>
                </Fragment>
              );
            })}
          </dl>
        ) : null}
        {props.account ? (
          <div className={'kms-auth__account'}>
            <Avatar initial={(props.account.name || '?').charAt(0)} size={32} tone={'amber'} />
            <span className={'kms-auth__who'}>
              <span className={'kms-auth__name'}>{props.account.name}</span>
              <span className={'kms-auth__email'}>{props.account.email}</span>
            </span>
            {props.account.switchLabel === false ? null : (
              <Button variant={'text'} onClick={props.onSwitchAccount}>
                {props.account.switchLabel || 'Сменить аккаунт'}
              </Button>
            )}
          </div>
        ) : null}
        {props.notice || null}
        {props.children ? <div className={'kms-auth__actions'}>{props.children}</div> : null}
        {props.foot ? <p className={'kms-auth__foot'}>{renderParts(props.foot)}</p> : null}
      </section>
      {props.after || null}
    </div>
  );
}
