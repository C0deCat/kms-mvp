import { Block } from '../Block/index';
import { renderParts } from '../Breadcrumbs/index';
import { Icon } from '../Icon/index';
import { RoleMenu } from '../RoleMenu/index';
import { cx, h } from '../lib/react';
import type { QuoteBlockProps } from '../types';

export function QuoteBlock(props: QuoteBlockProps) {
  var src = props.source || {};
  var replaces = props.role === 'replaces';
  var srcText =
    src.kind === 'reference'
      ? [
          <span key={'s'} className={'kms-badge kms-badge--service'}>
            <Icon name={'externalLink'} size={12} strokeWidth={1.8} />
            {'Справочник ' + (src.service || '')}
          </span>,
          ' ',
          src.title,
        ]
      : [
          <Icon key={'i'} name={'pdf'} size={15} strokeWidth={1.6} />,
          ' ',
          src.file,
          src.page ? ' · с. ' + src.page : null,
        ];
  if (src.kind === 'reference' && src.lang)
    srcText[2] = (
      <span key={'t'} lang={src.lang}>
        {src.title}
      </span>
    );
  var srcName =
    src.kind === 'reference'
      ? (src.service || '') + ' · ' + (src.title || '')
      : (src.file || '') + (src.page ? ', с. ' + src.page : '');
  var roleControl = props.editable ? (
    <button
      type={'button'}
      className={cx('kms-rolebtn', replaces && 'kms-rolebtn--on')}
      aria-haspopup={'menu'}
      aria-expanded={props.roleMenuOpen ? 'true' : 'false'}
      aria-label={'Роль цитаты из ' + srcName + ': ' + (replaces ? 'Заменяет' : 'нет')}
    >
      {'Роль: '}
      <b>{replaces ? 'Заменяет' : 'нет'}</b>
      <Icon name={'chevronDown'} size={14} strokeWidth={1.8} />
    </button>
  ) : replaces ? (
    <span className={'kms-badge kms-badge--rule'}>{'Заменяет'}</span>
  ) : null;
  var quote = (
    <figure className={cx('kms-quote', replaces && 'kms-quote--replaces')}>
      <Icon name={'quote'} size={20} strokeWidth={1.6} className={'kms-quote__mark'} />
      <blockquote className={'kms-quote__text'} lang={props.lang} cite={src.href}>
        {renderParts(props.excerpt)}
      </blockquote>
      <figcaption className={'kms-quote__foot'}>
        <span className={'kms-quote__src'}>{srcText}</span>
        <a href={src.href || '#'} className={'kms-quote__open'}>
          {src.kind === 'reference' ? 'Открыть в справочнике' : 'Открыть в источнике'}
          {src.kind === 'reference' ? (
            <Icon name={'externalLink'} size={13} strokeWidth={1.8} />
          ) : null}
        </a>
        {roleControl ? <span className={'kms-quote__role'}>{roleControl}</span> : null}
      </figcaption>
      {props.roleMenuOpen ? (
        <div className={'kms-quote__menu'}>
          <RoleMenu value={props.role} focus={props.roleFocus} />
        </div>
      ) : null}
    </figure>
  );
  return (
    <Block
      kind={'custom'}
      editable={props.editable}
      active={props.active}
      restricted={props.restricted}
    >
      {quote}
    </Block>
  );
}
