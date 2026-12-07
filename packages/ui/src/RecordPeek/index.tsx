import * as React from 'react';
import { Breadcrumbs } from '../Breadcrumbs/index';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { SAVE_STATES, TitleInput } from '../PageHeader/index';
import { cx, h } from '../lib/react';
import type { RecordPeekProps } from '../types';

// A record opened beside its database. `layout="split"` is the half-screen editable page with a resize separator (ADR 0046).
export function RecordPeek(props: RecordPeekProps) {
  var id = React.useId ? React.useId() : 'kms-record-peek';
  var close = (
    <Button
      size={'sm'}
      variant={'ghost'}
      icon={'close'}
      iconOnly={true}
      ariaLabel={'Закрыть боковой просмотр'}
      href={props.closeHref}
      onClick={props.onClose}
    />
  );
  var expand = (
    <Button
      size={'sm'}
      variant={'ghost'}
      icon={'externalLink'}
      iconOnly={true}
      ariaLabel={'Открыть как страницу'}
      href={props.expandHref}
      onClick={props.onExpand}
    />
  );
  if (props.layout !== 'split') {
    return (
      <aside className={'kms-recordpeek'} aria-labelledby={id}>
        <header className={'kms-recordpeek__head'}>
          <h2 id={id}>
            <Icon name={props.icon || 'card'} size={20} color={'var(--navy)'} />
            {props.titleEditable ? (
              <TitleInput
                title={props.title}
                label={props.titleLabel}
                onChange={props.onTitleChange}
                onCommit={props.onTitleCommit}
              />
            ) : (
              props.title
            )}
          </h2>
          <div className={'kms-actions'}>
            {expand}
            {close}
          </div>
        </header>
        {props.children}
      </aside>
    );
  }
  var width = props.width || 50;
  var save = props.save ? SAVE_STATES[props.save] : null;
  return (
    <aside
      className={'kms-recordpeek kms-recordpeek--split'}
      aria-labelledby={id}
      style={props.width ? { flex: '0 0 ' + width + '%' } : undefined}
    >
      {!props.expanded && (
        <div
          className={'kms-recordpeek__resize'}
          role={'separator'}
          tabIndex={0}
          aria-orientation={'vertical'}
          aria-label={'Ширина бокового просмотра'}
          aria-valuemin={30}
          aria-valuemax={70}
          aria-valuenow={width}
          aria-valuetext={width + '% окна'}
          data-active={props.resizing ? 'true' : undefined}
          onKeyDown={props.onResizeKeyDown}
          onPointerDown={props.onResizePointerDown}
          onPointerMove={props.onResizePointerMove}
          onPointerUp={props.onResizePointerUp}
          onPointerCancel={props.onResizePointerUp}
        />
      )}
      <div className={'kms-recordpeek__bar'}>
        {props.headerStart ??
          (props.breadcrumbs ? <Breadcrumbs items={props.breadcrumbs} /> : <span />)}
        <div className={'kms-recordpeek__tools'}>
          {save ? (
            <span role={'status'} className={cx('kms-savestate', 'kms-savestate--' + props.save)}>
              <Icon name={save.icon} size={15} strokeWidth={1.8} />
              {save.text}
            </span>
          ) : null}
          {!props.expanded && expand}
          {close}
        </div>
      </div>
      <div className={'kms-recordpeek__page'}>
        <h2
          id={id}
          className={'kms-pagetitle kms-recordpeek__title'}
          ref={props.titleRef}
          tabIndex={props.titleRef ? -1 : undefined}
        >
          {props.titleEditable ? (
            <TitleInput
              title={props.title}
              label={props.titleLabel}
              onChange={props.onTitleChange}
              onCommit={props.onTitleCommit}
            />
          ) : (
            props.title
          )}
        </h2>
        {props.children}
      </div>
    </aside>
  );
}
