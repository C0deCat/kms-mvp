import * as React from 'react';
import { Avatar } from '../Avatar/index';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { AccessPanelProps } from '../types';

export var ACCESS_LEVELS = ['Может редактировать', 'Может читать', 'Нет доступа'];

export function AccessPanel(props: AccessPanelProps) {
  var id = React.useId ? React.useId() : 'kms-ap';
  var phone = props.layout === 'phone';
  var inline = props.layout === 'inline';
  var dialog = !phone && !inline;
  return (
    <div
      role={dialog ? 'dialog' : undefined}
      aria-modal={props.modal && dialog ? 'true' : undefined}
      aria-labelledby={dialog ? id : undefined}
      className={cx(
        'kms-access',
        !inline && 'kms-menu',
        phone && 'kms-menu--sheet',
        inline && 'kms-access--inline',
      )}
      style={props.style}
    >
      {!dialog ? null : (
        <div className={'kms-access__head'}>
          <h2 id={id} className={'kms-access__title'}>
            {props.title || 'Доступ к странице'}
          </h2>
          <Button
            variant={'ghost'}
            icon={'close'}
            iconOnly={true}
            ariaLabel={props.closeHref ? 'Закрыть настройки доступа' : 'Закрыть'}
            href={props.closeHref}
          />
        </div>
      )}
      {props.inherited ? <p className={'kms-access__note'}>{props.inherited}</p> : null}
      {props.readOnly ? null : (
        <div className={'kms-access__add'}>
          <label className={'kms-access__addlabel'} htmlFor={id + '-add'}>
            {props.addLabel || 'Добавить участника'}
          </label>
          <input
            id={id + '-add'}
            className={'kms-access__input'}
            placeholder={props.addPlaceholder || 'Имя участника пространства'}
          />
          <Button size={'sm'}>{'Добавить'}</Button>
        </div>
      )}
      <ul className={'kms-access__list'} aria-label={'Участники с доступом'}>
        {(props.members || []).map(function (m, i) {
          return (
            <li key={i} className={'kms-access__row'}>
              <Avatar
                initial={m.initial || m.name.charAt(0)}
                size={28}
                tone={m.you ? 'amber' : 'navy'}
              />
              <span className={'kms-access__who'}>
                <span className={'kms-access__name'}>
                  {m.name}
                  {m.you ? ' (вы)' : ''}
                </span>
                {m.hint ? <span className={'kms-access__hint'}>{m.hint}</span> : null}
              </span>
              {m.fixed || props.readOnly ? (
                <span className={'kms-access__level kms-access__level--fixed'}>{m.level}</span>
              ) : (
                <button
                  type={'button'}
                  className={'kms-access__level'}
                  aria-haspopup={'listbox'}
                  aria-label={'Доступ для ' + m.name + ': ' + m.level}
                >
                  {m.level}
                  <Icon name={'chevronDown'} size={14} strokeWidth={1.8} />
                </button>
              )}
            </li>
          );
        })}
      </ul>
      {props.general ? (
        <div className={'kms-access__general'}>
          <Icon name={'users'} size={18} strokeWidth={1.6} color={'var(--navy)'} />
          <span className={'kms-access__who'}>
            <span className={'kms-access__name'}>{props.general.label}</span>
            {props.general.hint ? (
              <span className={'kms-access__hint'}>{props.general.hint}</span>
            ) : null}
          </span>
          {props.readOnly ? (
            <span className={'kms-access__level kms-access__level--fixed'}>
              {props.general.level}
            </span>
          ) : (
            <button
              type={'button'}
              className={'kms-access__level'}
              aria-haspopup={'listbox'}
              aria-label={props.general.label + ': ' + props.general.level}
            >
              {props.general.level}
              <Icon name={'chevronDown'} size={14} strokeWidth={1.8} />
            </button>
          )}
        </div>
      ) : null}
      {props.footer ? (
        <p className={'kms-access__note'} style={{ margin: 0 }}>
          {props.footer}
        </p>
      ) : null}
    </div>
  );
}
