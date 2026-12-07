import * as React from 'react';
import { Breadcrumbs } from '../Breadcrumbs/index';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { renderSubtitle } from '../Widget/index';
import { cx, h } from '../lib/react';
import type { PageHeaderProps } from '../types';

export var SAVE_STATES = {
  saved: { icon: 'check', text: 'Сохранено' },
  saving: { icon: 'refresh', text: 'Сохраняется…' },
  offline: { icon: 'cloudOff', text: 'Нет связи. Изменения сохранятся, когда она вернётся' },
};

/**
 * The title text of a heading, edited in place: the heading stays a heading and holds the field,
 * so there is no second title input. Enter and leaving the field commit; Escape restores the title.
 */
export function TitleInput(props: {
  title?: string;
  label?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  onCommit?: (value: string) => void;
}) {
  var initial = React.useRef(props.title || '');
  return (
    <input
      className={'kms-titleinput'}
      aria-label={props.label || 'Название'}
      placeholder={props.placeholder}
      maxLength={150}
      {...(props.onChange
        ? { value: props.title || '', onChange: (event: React.ChangeEvent<HTMLInputElement>) => props.onChange?.(event.target.value) }
        : { defaultValue: props.title })}
      onFocus={function (event) {
        initial.current = event.currentTarget.value;
      }}
      onKeyDown={function (event) {
        if (event.key === 'Enter') {
          event.preventDefault();
          event.currentTarget.blur();
        } else if (event.key === 'Escape') {
          props.onChange?.(initial.current);
          event.currentTarget.value = initial.current;
          event.currentTarget.blur();
        }
      }}
      onBlur={function (event) {
        var value = event.currentTarget.value.trim();
        if (!value) {
          props.onChange?.(initial.current);
          event.currentTarget.value = initial.current;
          return;
        }
        if (value !== initial.current) props.onCommit?.(value);
      }}
    />
  );
}

export function PageHeader(props: PageHeaderProps) {
  var save = props.save ? SAVE_STATES[props.save] : null;
  var boardLayout = props.layout === 'board';
  var title = (
    <h1
      className={cx(
        'kms-pagetitle',
        props.placeholder && !props.title && !props.titleEditable && 'kms-pagetitle--empty',
      )}
    >
      {props.titleEditable ? (
        <TitleInput
          title={props.title}
          label={props.titleLabel}
          placeholder={props.placeholder}
          onChange={props.onTitleChange}
          onCommit={props.onTitleCommit}
        />
      ) : (
        props.title || props.placeholder
      )}
    </h1>
  );
  var breadcrumbs = props.breadcrumbs ? <Breadcrumbs items={props.breadcrumbs} /> : null;
  var nav =
    boardLayout && props.navigationHref ? (
      <Button
        variant={'ghost'}
        icon={props.navigationOpen ? 'sidebarCollapse' : 'sidebarExpand'}
        iconOnly={true}
        ariaLabel={
          props.navigationOpen ? 'Закрыть навигацию пространства' : 'Открыть навигацию пространства'
        }
        expanded={!!props.navigationOpen}
        href={props.navigationHref}
        onClick={props.onNavigation}
      />
    ) : null;
  return (
    <header className={cx('kms-pagehead', boardLayout && 'kms-pagehead--board')}>
      <div className={'kms-pagehead__bar'}>
        {boardLayout ? (
          <div className={'kms-pagehead__board-name'}>
            {nav}
            <div className={'kms-pagehead__board-title'}>
              {title}
              {props.backHref || breadcrumbs ? (
                <div className={'kms-pagehead__board-path'}>
                  {props.backHref ? (
                    <Button
                      variant={'text'}
                      size={'sm'}
                      icon={'chevronLeft'}
                      href={props.backHref}
                      onClick={props.onBack}
                      ariaLabel={'К плану сессии'}
                    >
                      {'К плану'}
                    </Button>
                  ) : null}
                  {breadcrumbs}
                </div>
              ) : null}
            </div>
          </div>
        ) : (
          breadcrumbs || <span />
        )}
        <div className={'kms-pagehead__tools'}>
          {boardLayout && props.modeLabel ? (
            <span className={'kms-pagehead__board-mode'}>
              <Icon name={'eye'} size={15} />
              {props.modeLabel}
            </span>
          ) : null}
          {props.actions || props.children || null}
          {save ? (
            <span role={'status'} className={cx('kms-savestate', 'kms-savestate--' + props.save)}>
              <Icon name={save.icon} size={15} strokeWidth={1.8} />
              {save.text}
            </span>
          ) : null}
          {props.access === false ? null : (
            <Button
              variant={'secondary'}
              size={'sm'}
              icon={props.accessIcon || 'users'}
              href={props.accessHref}
              onClick={props.onAccess}
              hasPopup={'dialog'}
              expanded={props.accessHref ? !!props.accessOpen : props.accessOpen ? true : undefined}
            >
              {props.accessLabel || 'Доступ'}
            </Button>
          )}
          {props.menu === false ? null : (
            <Button
              variant={'ghost'}
              icon={'dots'}
              iconOnly={true}
              hasPopup={'menu'}
              ariaLabel={'Действия со страницей'}
            />
          )}
        </div>
      </div>
      {boardLayout ? null : title}
      {props.houseRule ? (
        <p className={'kms-pagehead__rule'}>
          <span className={'kms-badge kms-badge--rule'}>{'Домашнее правило'}</span>
          {' Заменяет '}
          {props.houseRule.href ? (
            <a href={props.houseRule.href} lang={props.houseRule.lang}>
              {props.houseRule.text}
            </a>
          ) : (
            <span lang={props.houseRule.lang}>{props.houseRule.text}</span>
          )}
        </p>
      ) : null}
      {props.meta ? <p className={'kms-pagehead__meta'}>{renderSubtitle(props.meta)}</p> : null}
    </header>
  );
}
