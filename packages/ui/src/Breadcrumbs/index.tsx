import { Icon } from '../Icon/index';
import { Fragment, h } from '../lib/react';
import type { Audience, BreadcrumbsProps, InlinePart } from '../types';

// ---- Page and editor (screen 3, ADR 0027) ----

// Inline parts for page text: a string, {strong}, {em}, {link, href}, {page, href} (a link to a KMS page),
// {deleted} (a link to a page that no longer exists), {lang, text}.
export function renderParts(parts: InlinePart[] | string | undefined | null) {
  if (parts === undefined || parts === null) return null;
  if (!Array.isArray(parts)) return parts;
  return parts.map(function (p, i) {
    if (typeof p === 'string') return <Fragment key={i}>{p}</Fragment>;
    if ('strong' in p && p.strong) return <strong key={i}>{p.strong}</strong>;
    if ('em' in p && p.em) return <em key={i}>{p.em}</em>;
    // A link whose target does not exist yet. Following it offers to create the target with the link's name (ADR 0038).
    // `missingNote` agrees with the target's gender, for example «ещё не создан» for a GM screen board.
    if ('page' in p && p.page && p.missing)
      return (
        <a
          key={i}
          href={p.href || '#'}
          className={'kms-pagelink kms-pagelink--missing'}
          aria-label={p.page + ' — ' + (p.missingNote || 'ещё не создана') + ', создать'}
        >
          <Icon name={p.icon || 'page'} size={15} strokeWidth={1.6} />
          {p.page}
          <span className={'kms-pagelink__note'} aria-hidden={'true'}>
            {' (' + (p.missingNote || 'ещё не создана') + ')'}
          </span>
        </a>
      );
    if ('page' in p && p.page)
      return (
        <a key={i} href={p.href || '#'} className={'kms-pagelink'}>
          <Icon name={p.icon || 'page'} size={15} strokeWidth={1.6} />
          {p.page}
        </a>
      );
    if ('deleted' in p && p.deleted)
      return (
        <span key={i} className={'kms-pagelink kms-pagelink--deleted'} title={'Страница удалена'}>
          <Icon name={'page'} size={15} strokeWidth={1.6} />
          <s>{p.deleted}</s>
          <span className={'kms-pagelink__note'}>{' (страница удалена)'}</span>
        </span>
      );
    if ('link' in p && p.link)
      return (
        <a key={i} href={p.href || '#'}>
          {p.link}
        </a>
      );
    if ('lang' in p && p.lang)
      return (
        <span key={i} lang={p.lang}>
          {p.text}
        </span>
      );
    return <Fragment key={i}>{'text' in p ? p.text : null}</Fragment>;
  });
}

export function audienceLabel(a: Audience | undefined) {
  if (!a) return '';
  var names = a.names || [];
  var more = a.more || 0;
  var text = 'Только ' + names.join(', ');
  if (more) text += ' и ещё ' + more;
  return text;
}

export function Breadcrumbs(props: BreadcrumbsProps) {
  var items = props.items || [];
  return (
    <nav className={'kms-crumbs'} aria-label={props.label || 'Путь к странице'}>
      <ol>
        {items.map(function (it, i) {
          var last = i === items.length - 1;
          return (
            <li key={i}>
              {i ? (
                <Icon
                  name={'chevronRight'}
                  size={14}
                  strokeWidth={1.8}
                  className={'kms-crumbs__sep'}
                />
              ) : null}
              {last ? (
                <span aria-current={'page'}>{it.text}</span>
              ) : (
                <a href={it.href || '#'}>{it.text}</a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
