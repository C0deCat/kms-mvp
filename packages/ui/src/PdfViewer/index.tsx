import * as React from 'react';
import { renderParts } from '../Breadcrumbs/index';
import { Button } from '../Button/index';
import { Field } from '../Field/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { PdfTocItem, PdfViewerProps } from '../types';

// A PDF page with the found or selected fragment, and a side panel with contents and page navigation.
export function pdfTocItems(items: PdfTocItem[], depth?: number): React.JSX.Element {
  return (
    <ul
      className={'kms-pdf__toc'}
      role={depth === 1 ? 'tree' : 'group'}
      aria-label={depth === 1 ? 'Оглавление' : undefined}
    >
      {items.map(function (t, i) {
        var kids = t.children || [];
        var open = kids.length && !t.collapsed;
        return (
          <li
            key={i}
            role={'treeitem'}
            aria-level={depth}
            aria-expanded={kids.length ? !!open : undefined}
            aria-current={t.current ? 'location' : undefined}
            className={cx(
              'kms-pdf__tocitem',
              'kms-pdf__tocitem--l' + depth,
              t.current && 'kms-pdf__tocitem--current',
            )}
          >
            <span className={'kms-pdf__tocrow'}>
              {kids.length ? (
                <span className={'kms-pdf__twisty'} aria-hidden={'true'}>
                  <Icon name={open ? 'chevronDown' : 'chevronRight'} size={14} strokeWidth={1.8} />
                </span>
              ) : (
                <span className={'kms-pdf__twisty'} />
              )}
              <a href={t.href || '#'} lang={t.lang} tabIndex={t.current ? 0 : -1}>
                <span className={'kms-pdf__toctext'}>{t.text}</span>
                {t.page ? <span className={'kms-pdf__tocpage'}>{t.page}</span> : null}
              </a>
            </span>
            {open ? pdfTocItems(kids, (depth || 0) + 1) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function PhonePdfTocItem(props: { item: PdfTocItem; depth?: number }) {
  var item = props.item;
  var id = React.useId();
  var kids = item.children || [];
  var state = React.useState(!item.collapsed);
  var open = state[0];
  return (
    <li
      className={cx(
        'kms-pdf__tocitem',
        'kms-pdf__tocitem--l' + props.depth,
        item.current && 'kms-pdf__tocitem--current',
      )}
    >
      <div className={'kms-pdf__tocrow'}>
        {kids.length ? (
          <Button
            variant={'ghost'}
            size={'sm'}
            icon={open ? 'chevronDown' : 'chevronRight'}
            iconOnly={true}
            ariaLabel={(open ? 'Свернуть: ' : 'Развернуть: ') + item.text}
            expanded={open}
            controls={id}
            onClick={function () {
              state[1](!open);
            }}
          />
        ) : null}
        <a
          href={item.href || '#'}
          lang={item.lang}
          aria-current={item.current ? 'location' : undefined}
        >
          <span className={'kms-pdf__toctext'}>{item.text}</span>
          {item.page ? <span className={'kms-pdf__tocpage'}>{item.page}</span> : null}
        </a>
      </div>
      {kids.length ? (
        <ul id={id} className={'kms-pdf__toc'} hidden={!open}>
          {kids.map(function (child, i) {
            return <PhonePdfTocItem key={i} item={child} depth={(props.depth || 0) + 1} />;
          })}
        </ul>
      ) : null}
    </li>
  );
}

// One PDF page under a toolbar, with a contents panel on the right (ADR 0039).
// `tocMode` is hidden, overlay (shown over the page on hover or focus of the toggle or the right edge) or pinned (a column).
// While a fragment is selected, its panel (children) takes the right column and the contents stay available as an overlay.
export function PdfViewer(props: PdfViewerProps) {
  var region = props.mode === 'region';
  var toc = props.toc || [];
  var tocMode = props.tocMode || 'hidden';
  var hasSide = !!props.children;
  var pinned = tocMode === 'pinned' && !hasSide;
  var overlay = tocMode === 'overlay' || (tocMode === 'pinned' && hasSide && props.tocOpen);
  var tocId = 'kms-pdf-toc';
  var a4 = props.paper === 'a4';
  var phone = props.layout === 'phone';
  if (phone && props.contentsOnly) {
    return (
      <nav className={'kms-pdf-toc--phone'} aria-label={'Оглавление документа'}>
        {toc.length ? (
          <ul className={'kms-pdf__toc'}>
            {toc.map(function (item, i) {
              return <PhonePdfTocItem key={i} item={item} depth={1} />;
            })}
          </ul>
        ) : (
          <p className={'kms-pdf__none'}>{'В документе нет оглавления.'}</p>
        )}
      </nav>
    );
  }
  var tocPanel = (
    <nav
      id={tocId}
      className={cx('kms-pdf__contents', overlay && 'kms-pdf__contents--overlay')}
      aria-label={'Оглавление документа'}
    >
      <div className={'kms-pdf__contentshead'}>
        <h2 className={'kms-pdf__label'}>
          {'Оглавление'}
          {toc.length ? (
            <span className={'kms-fragment__count'}>{props.tocCount || toc.length}</span>
          ) : null}
        </h2>
        <button
          type={'button'}
          className={cx('kms-btn kms-btn--ghost kms-pdf__pin', pinned && 'kms-pdf__pin--on')}
          aria-pressed={pinned ? 'true' : 'false'}
          aria-label={'Закрепить оглавление'}
          title={pinned ? 'Открепить оглавление' : 'Закрепить оглавление'}
        >
          <Icon name={'pin'} size={18} />
        </button>
        {overlay ? (
          <Button
            variant={'ghost'}
            size={'sm'}
            icon={'close'}
            iconOnly={true}
            ariaLabel={'Скрыть оглавление'}
          />
        ) : null}
      </div>
      {toc.length ? (
        pdfTocItems(toc, 1)
      ) : (
        <p className={'kms-pdf__none'}>{'В документе нет оглавления.'}</p>
      )}
    </nav>
  );
  var sheet = function (extra?: React.ReactNode) {
    return (
      <article
        className={cx(
          'kms-pdf__sheet',
          a4 && 'kms-pdf__sheet--a4',
          extra && 'kms-pdf__sheet--next',
        )}
        aria-label={
          extra
            ? 'Страница ' + (props.page + 1) + ' из ' + props.pages
            : 'Страница ' + props.page + ' из ' + props.pages
        }
      >
        {extra
          ? extra
          : [
              props.source ? (
                <p key={'s'} className={'kms-pdf__source'} lang={props.sourceLang}>
                  {props.source}
                </p>
              ) : null,
              props.heading ? (
                <h2 key={'h'} className={'kms-pdf__heading'} lang={props.lang}>
                  {props.heading}
                </h2>
              ) : null,
              props.before ? (
                <p key={'b'} className={'kms-pdf__text'} lang={props.lang}>
                  {renderParts(props.before)}
                </p>
              ) : null,
              props.passage || region ? (
                <div
                  key={'f'}
                  className={cx('kms-pdf__fragment', region && 'kms-pdf__fragment--region')}
                  lang={props.lang}
                  aria-label={region ? 'Выделенная область' : undefined}
                >
                  {props.passage
                    ? h(props.plain ? 'span' : 'mark', null, renderParts(props.passage))
                    : null}
                  {region ? (
                    <span
                      className={'kms-pdf__handle kms-pdf__handle--start'}
                      aria-hidden={'true'}
                    />
                  ) : null}
                  {region ? (
                    <span className={'kms-pdf__handle kms-pdf__handle--end'} aria-hidden={'true'} />
                  ) : null}
                </div>
              ) : null,
              props.after ? (
                <p key={'a'} className={'kms-pdf__text'} lang={props.lang}>
                  {renderParts(props.after)}
                </p>
              ) : null,
              <p key={'n'} className={'kms-pdf__folio'}>
                {props.page}
              </p>,
            ]}
      </article>
    );
  };
  var toolbar = (
    <div className={'kms-pdf__toolbar'} role={'toolbar'} aria-label={'Просмотр документа'}>
      <div className={'kms-pdf__pages'}>
        <Button
          variant={'secondary'}
          size={'sm'}
          icon={'chevronLeft'}
          iconOnly={true}
          ariaLabel={'Предыдущая страница'}
          href={props.previousHref}
          disabled={props.page <= 1}
        />
        <Field
          kind={'number'}
          label={'Страница'}
          hideLabel={true}
          inline={true}
          value={props.page}
          min={1}
          max={props.pages}
          width={72}
          suffix={'из ' + props.pages}
        />
        <Button
          variant={'secondary'}
          size={'sm'}
          icon={'chevronRight'}
          iconOnly={true}
          ariaLabel={'Следующая страница'}
          href={props.nextHref}
          disabled={props.page >= props.pages}
        />
        {phone ? (
          <Button
            variant={'secondary'}
            icon={'list'}
            iconOnly={true}
            ariaLabel={'Оглавление'}
            href={props.tocHref}
            expanded={!!props.tocOpen}
            className={'kms-pdf__toctoggle'}
          />
        ) : null}
      </div>
      <Field
        kind={'select'}
        label={'Масштаб'}
        hideLabel={true}
        value={'fit'}
        width={150}
        options={[
          { value: 'fit', label: props.zoom || 'По ширине' },
          { value: 'page', label: 'Страница целиком' },
          { value: '100', label: '100 %' },
        ]}
      />
      <Button variant={'text'} icon={region ? 'text' : 'layout'} href={props.modeHref}>
        {region ? 'Выделить текст' : 'Выделить область'}
      </Button>
      {phone ? null : <span className={'kms-pdf__spacer'} />}
      {phone ? null : (
        <Button
          variant={'secondary'}
          size={'sm'}
          icon={'list'}
          href={props.tocHref}
          controls={tocId}
          expanded={pinned || overlay}
          className={cx('kms-pdf__toctoggle', (pinned || overlay) && 'kms-pdf__toctoggle--on')}
        >
          {'Оглавление'}
        </Button>
      )}
    </div>
  );
  return (
    <div
      className={cx(
        'kms-pdf',
        phone && 'kms-pdf--phone',
        !phone && (pinned || hasSide) && 'kms-pdf--side',
      )}
    >
      {toolbar}
      <div className={'kms-pdf__body'}>
        <div className={'kms-pdf__stage'}>
          {sheet()}
          {a4 && props.next
            ? sheet(
                typeof props.next === 'string' ? (
                  <p className={'kms-pdf__text'}>{props.next}</p>
                ) : (
                  props.next
                ),
              )
            : null}
          {!phone && overlay ? tocPanel : null}
          {!phone && (tocMode === 'overlay' || !hasSide) ? (
            <span className={'kms-pdf__edge'} aria-hidden={'true'} />
          ) : null}
        </div>
        {!phone && pinned ? <aside className={'kms-pdf__side'}>{tocPanel}</aside> : null}
        {hasSide
          ? h(phone ? 'div' : 'aside', { className: 'kms-pdf__side' }, props.children)
          : null}
      </div>
      {phone && props.fragmentHref ? (
        <div className={'kms-pdf__fragment-action'}>
          <Button icon={region ? 'layout' : 'text'} href={props.fragmentHref}>
            {'Действия с фрагментом'}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
