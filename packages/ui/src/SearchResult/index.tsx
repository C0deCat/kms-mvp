import * as React from 'react';
import { Avatar } from '../Avatar/index';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { RelationChip } from '../RelationChip/index';
import { renderSubtitle } from '../Widget/index';
import { Fragment, cx, h } from '../lib/react';
import type { MarkedText, SearchResultProps } from '../types';

// Search. Text parts are strings or { mark: 'text' } for the fragment that matched.
export function renderMarked(parts: MarkedText | string | undefined) {
  if (!Array.isArray(parts)) return parts;
  return parts.map(function (p, i) {
    if (typeof p === 'string') return <Fragment key={i}>{p}</Fragment>;
    if ('mark' in p && p.mark)
      return (
        <mark key={i} className={'kms-mark'}>
          {p.mark}
        </mark>
      );
    return <Fragment key={i}>{'text' in p ? p.text : null}</Fragment>;
  });
}

// A small Markdown subset for reference entry text: paragraphs, "- " lists, **bold**, *italic*.
export function renderInline(text: string) {
  var out = [],
    re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g,
    last = 0,
    m,
    k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    var t = m[0];
    out.push(
      t.charAt(1) === '*' ? (
        <strong key={k++}>{t.slice(2, -2)}</strong>
      ) : (
        <em key={k++}>{t.slice(1, -1)}</em>
      ),
    );
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function renderMarkdown(md: string | undefined) {
  return String(md || '')
    .split(/\n\s*\n/)
    .map(function (block, i) {
      var lines = block.split('\n');
      if (
        lines.every(function (l) {
          return /^\s*- /.test(l);
        })
      ) {
        return (
          <ul key={i}>
            {lines.map(function (l, j) {
              return <li key={j}>{renderInline(l.replace(/^\s*- /, ''))}</li>;
            })}
          </ul>
        );
      }
      return <p key={i}>{renderInline(block.replace(/\n/g, ' '))}</p>;
    });
}

export var MATCH_NOTES = {
  semantic: 'Совпадение по смыслу',
  crossLanguage: 'Найдено в тексте на другом языке',
};

export function SearchResult(props: SearchResultProps) {
  var id = React.useId ? React.useId() : 'kms-r';
  var external = !!props.service;
  var exp = React.useState(!!props.expanded);
  var expanded = props.onExpandedChange ? !!props.expanded : exp[0],
    setExpanded = exp[1];
  var badge = external ? (
    <span className={'kms-badge kms-badge--service'}>
      <Icon name={'externalLink'} size={13} strokeWidth={1.8} />
      {(props.labels?.service || 'Справочник') + ' '}
      {props.service}
    </span>
  ) : (
    <span className={'kms-badge'}>
      <Icon name={props.icon || 'page'} size={13} strokeWidth={1.8} />
      {props.type}
    </span>
  );
  var matchNote =
    props.match && props.match !== 'exact' ? (
      <p className={'kms-result__match'}>
        <Icon
          name={props.match === 'crossLanguage' ? 'translate' : 'search'}
          size={14}
          strokeWidth={1.7}
        />
        {props.matchNote || MATCH_NOTES[props.match]}
      </p>
    ) : null;
  var replaces = props.replaces ? (
    <p className={'kms-result__replaces'}>
      <span className={'kms-select kms-select--info'}>{props.labels?.replaces || 'Заменяет'}</span>
      <span>{props.replaces.text}</span>
      <a href={props.replaces.href || '#'}>{props.replaces.openLabel || 'Открыть оригинал'}</a>
    </p>
  ) : null;
  var replacedBy = props.replacedBy ? (
    <p className={'kms-result__replaced'}>
      <Icon name={'warning'} size={15} strokeWidth={1.7} />
      <span>
        {props.labels?.replacedBy ? (
          <a href={props.replacedBy.href || '#'}>
            {props.labels.replacedBy(props.replacedBy.text)}
          </a>
        ) : (
          <>
            В этом пространстве заменено правилом{' '}
            <a href={props.replacedBy.href || '#'}>{'«' + props.replacedBy.text + '»'}</a>
          </>
        )}
      </span>
    </p>
  ) : null;
  var comments = (props.comments || []).length ? (
    <ul className={'kms-result__comments'} aria-label={'Комментарии к фрагменту'}>
      {props.comments?.map(function (c, i) {
        return (
          <li key={i} className={'kms-comment'}>
            <Avatar initial={(c.author || '?').charAt(0)} size={20} />
            <div className={'kms-comment__body'}>
              <span className={'kms-comment__meta'}>
                <b>{c.author}</b>
                {' · '}
                {c.visibility === 'private' ? (
                  <Fragment>
                    <Icon name={'lock'} size={12} strokeWidth={1.8} />
                    {' ' + (props.labels?.private || 'видно только вам')}
                  </Fragment>
                ) : (
                  props.labels?.group || 'для группы'
                )}
              </span>
              <span>{renderMarked(c.text)}</span>
            </div>
          </li>
        );
      })}
    </ul>
  ) : null;
  var refs = (props.references || []).length ? (
    <p className={'kms-result__refs'}>
      <span className={'kms-result__label'}>
        {props.labels?.references || 'Ссылаются на фрагмент'}
      </span>
      {props.references?.map(function (r, i) {
        return (
          <RelationChip key={i} href={r.href}>
            {r.text}
          </RelationChip>
        );
      })}
    </p>
  ) : null;
  var text =
    (external || props.expandedText) && (props.text || props.expandedText) ? (
      <div
        className={cx('kms-result__text', !expanded && 'kms-result__text--clamped')}
        id={id + '-text'}
        lang={props.textLang || props.lang}
      >
        {renderMarkdown(props.text || props.expandedText)}
      </div>
    ) : null;
  var openAction = external ? (
    <Button
      variant={'secondary'}
      size={'sm'}
      icon={'externalLink'}
      href={props.href || '#'}
      target={props.externalTab ? '_blank' : undefined}
    >
      {props.openLabel || 'Открыть в ' + props.service}
    </Button>
  ) : (
    <Button variant={'secondary'} size={'sm'} href={props.href || '#'}>
      {props.openLabel || 'Открыть в источнике'}
    </Button>
  );
  var disclosure = text ? (
    <Button
      variant={'text'}
      expanded={expanded}
      controls={id + '-text'}
      onClick={function () {
        if (props.onExpandedChange) props.onExpandedChange(!expanded);
        else setExpanded(!expanded);
      }}
    >
      {expanded
        ? props.labels?.collapse || 'Свернуть текст'
        : props.labels?.expand || 'Показать полностью'}
    </Button>
  ) : null;
  var actions = (
    <div className="kms-result__actions">
      {props.onExpandedChange && disclosure}
      {openAction}
      {!props.onExpandedChange && disclosure}
      {props.extraAction}
    </div>
  );
  return (
    <article
      className={cx(
        'kms-result',
        (props.replaces || props.houseRule) && 'kms-result--rule',
        external && 'kms-result--external',
      )}
      aria-labelledby={id}
    >
      <div className={'kms-result__main'}>
        <div className={'kms-result__meta'}>
          {badge}
          {props.source ? (
            <span className={'kms-result__source'}>{renderSubtitle(props.source)}</span>
          ) : null}
          {props.callNumber ? (
            <span className={'kms-result__locator'}>{props.callNumber}</span>
          ) : null}
        </div>
        <h3 id={id} className={'kms-result__title'} lang={props.titleLang || props.lang}>
          <a
            href={props.href || '#'}
            target={props.externalTab ? '_blank' : undefined}
            rel={props.externalTab ? 'noopener noreferrer' : undefined}
          >
            {props.title}
          </a>
        </h3>
        {replaces}
        {replacedBy}
        {props.excerpt ? (
          <p className={'kms-result__excerpt'} lang={props.lang}>
            {renderMarked(props.excerpt)}
          </p>
        ) : null}
        {matchNote}
        {text}
        {comments}
        {refs}
        {actions}
      </div>
    </article>
  );
}
