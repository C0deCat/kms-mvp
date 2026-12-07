import * as React from 'react';
import { AccessPanel } from '../AccessPanel/index';
import { renderParts } from '../Breadcrumbs/index';
import { Button } from '../Button/index';
import { FileAccess } from '../FileAccess/index';
import { FileState } from '../FileState/index';
import { Icon } from '../Icon/index';
import { renderSubtitle } from '../Widget/index';
import { Fragment, cx, h } from '../lib/react';
import type { FilePeekProps } from '../types';

export function PeekSection(props: { title: string; children?: React.ReactNode }) {
  var id = React.useId ? React.useId() : 'kms-ps';
  return (
    <section className={'kms-peek__section'} aria-labelledby={id}>
      <h3 id={id} className={'kms-peek__heading'}>
        {props.title}
      </h3>
      {props.children}
    </section>
  );
}

// The side panel of a file: what it is, its text, where it is linked, who can open it.
export function FilePeek(props: FilePeekProps) {
  var id = React.useId ? React.useId() : 'kms-fp';
  var editorState = React.useState(!!props.accessOpen);
  var links = props.links || [];
  var phone = props.layout === 'phone';
  return h(
    phone ? 'section' : 'aside',
    {
      className: cx('kms-peek', phone && 'kms-peek--phone'),
      'aria-labelledby': id,
      style: props.style,
    },
    <div className={'kms-peek__head'}>
      <Icon name={props.icon || 'pdf'} size={24} strokeWidth={1.5} color={'var(--navy)'} />
      <div className={'kms-peek__titles'}>
        {h(phone ? 'h1' : 'h2', { id: id, ref: props.headingRef, tabIndex: props.headingRef ? -1 : undefined, className: 'kms-peek__title' }, props.name)}
        {props.meta ? <p className={'kms-peek__meta'}>{renderSubtitle(props.meta)}</p> : null}
      </div>
      {phone ? null : (
        <Button
          variant={'ghost'}
          icon={'close'}
          iconOnly={true}
          ariaLabel={'Закрыть панель файла'}
          onClick={props.onClose}
        />
      )}
    </div>,
    <div className={'kms-peek__actions'}>
      {props.canOpen === false ? null : (
        <Button size={'sm'} href={props.href || '#'}>
          {props.openLabel || 'Открыть'}
        </Button>
      )}
      {!props.onClose || props.onDownload ? (
        <Button variant={'secondary'} size={'sm'} icon={'download'} onClick={props.onDownload}>
          {'Скачать'}
        </Button>
      ) : null}
      {(phone && props.canEdit === false) ||
      (props.onClose && !props.menuHref && !props.onMenu) ? null : (
        <Button
          href={props.menuHref}
          onClick={props.onMenu}
          variant={'ghost'}
          icon={'dots'}
          iconOnly={true}
          hasPopup={'menu'}
          expanded={props.onMenu ? !!props.menuOpen : undefined}
          ariaLabel={'Действия с файлом'}
        />
      )}
      {props.menuContent || null}
    </div>,
    props.text ? (
      <PeekSection title={props.text.title || 'Текст для поиска'}>
        <div
          className={'kms-peek__state'}
          role={
            props.text.state === 'error' || props.text.state === 'progress' ? 'status' : undefined
          }
        >
          <FileState
            state={props.text.state}
            progress={props.text.progress}
            text={props.text.label}
          />
          {props.text.description ? (
            <p className={'kms-peek__desc'}>{renderParts(props.text.description)}</p>
          ) : null}
          {props.text.progress !== undefined ? (
            <span className={'kms-attach__bar'} aria-hidden={'true'}>
              <span style={{ width: props.text.progress + '%' }} />
            </span>
          ) : null}
          {props.text.actions || props.text.buttons ? (
            <div className={'kms-actions'}>
              {props.text.actions}
              {(props.text.buttons || []).map(function (b, i) {
                return (
                  <Button
                    key={i}
                    href={b.href}
                    variant={b.variant || 'secondary'}
                    size={'sm'}
                    icon={b.icon}
                  >
                    {b.label}
                  </Button>
                );
              })}
            </div>
          ) : null}
        </div>
      </PeekSection>
    ) : null,
    <PeekSection title={'Связанные страницы'}>
      {links.length ? (
        <ul className={'kms-peek__links'}>
          {links.map(function (l, i) {
            return (
              <li key={i}>
                <a href={l.href || '#'} className={'kms-pagelink'}>
                  <Icon name={l.icon || 'page'} size={15} strokeWidth={1.6} />
                  {l.text}
                </a>
                {l.context ? (
                  <span className={'kms-backlinks__ctx'}>
                    {' — '}
                    {l.context}
                  </span>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={'kms-note'}>
          {props.linksEmpty || 'Файл пока не привязан ни к одной странице.'}
        </p>
      )}
      {props.canEdit === false ? null : (
        <Button href={props.linkHref} onClick={props.onLink} variant={'text'} icon={'link'}>
          {'Привязать к странице'}
        </Button>
      )}
      {props.linkContent}
    </PeekSection>,
    props.access ? (
      <PeekSection title={'Доступ'}>
        {!phone && props.accessEditor && props.canEdit !== false ? (
          <Fragment>
            {!editorState[0] ? (
              <p className={'kms-peek__access'}>{h(FileAccess, props.access)}</p>
            ) : null}
            {!editorState[0] && props.access.description ? (
              <p className={'kms-peek__desc'}>{props.access.description}</p>
            ) : null}
            <Button
              variant={'text'}
              size={'sm'}
              icon={'users'}
              expanded={editorState[0]}
              controls={id + '-access'}
              onClick={function () {
                editorState[1](!editorState[0]);
              }}
            >
              {editorState[0] ? 'Свернуть настройки доступа' : 'Изменить доступ'}
            </Button>
            <div id={id + '-access'} className={'kms-peek__access-editor'} hidden={!editorState[0]}>
              {editorState[0]
                ? h(AccessPanel, Object.assign({}, props.accessEditor, { layout: 'inline' }))
                : null}
            </div>
          </Fragment>
        ) : (
          <Fragment>
            {props.accessOpen && props.accessContent ? null : (
              <p className={'kms-peek__access'}>{h(FileAccess, props.access)}</p>
            )}
            {props.access.description && !(props.accessOpen && props.accessContent) ? (
              <p className={'kms-peek__desc'}>{props.access.description}</p>
            ) : null}
            {props.canEdit === false || props.canChangeAccess === false ? null : (
              <Button
                variant={phone ? 'secondary' : props.onAccess ? 'text' : 'secondary'}
                size={'sm'}
                href={props.accessHref}
                onClick={props.onAccess}
                icon={'users'}
                hasPopup={phone ? 'dialog' : undefined}
                expanded={props.accessHref || props.onAccess ? !!props.accessOpen : undefined}
                controls={props.onAccess ? id + '-access' : undefined}
              >
                {props.onAccess && props.accessOpen ? 'Свернуть настройки доступа' : 'Изменить доступ'}
              </Button>
            )}
          </Fragment>
        )}
        {props.accessContent ? (
          <div id={id + '-access'} className={'kms-peek__access-editor'}>
            {props.accessContent}
          </div>
        ) : null}
      </PeekSection>
    ) : null,
    props.children || null,
  );
}
