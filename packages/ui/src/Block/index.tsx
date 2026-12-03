import { audienceLabel, renderParts } from '../Breadcrumbs/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { BlockProps } from '../types';

export function BlockGutter(props: BlockProps) {
  return (
    <div className={'kms-block__gutter'}>
      <button
        type={'button'}
        className={'kms-block__btn'}
        aria-label={'Добавить блок ниже'}
        tabIndex={-1}
      >
        <Icon name={'plus'} size={16} strokeWidth={1.8} />
      </button>
      <button
        type={'button'}
        className={'kms-block__btn'}
        aria-label={'Действия с блоком. Перетащите, чтобы переместить'}
        aria-haspopup={'menu'}
        aria-expanded={props.menuOpen ? 'true' : 'false'}
        tabIndex={-1}
        style={{ cursor: 'grab' }}
      >
        <Icon name={'grip'} size={16} />
      </button>
    </div>
  );
}

export function Block(props: BlockProps) {
  var kind = props.kind || 'p';
  var content;
  if (kind === 'ul' || kind === 'ol') {
    content = h(
      kind,
      { className: 'kms-block__list' },
      (props.items || []).map(function (it, i) {
        return <li key={i}>{renderParts(it)}</li>;
      }),
    );
  } else if (kind === 'h2' || kind === 'h3') {
    content = h(kind, { className: 'kms-block__' + kind }, renderParts(props.content));
  } else if (kind === 'custom') {
    content = props.children;
  } else {
    var empty = props.content === undefined && !props.children;
    content = (
      <p
        className={cx('kms-block__p', empty && props.placeholder && 'kms-block__p--empty')}
        data-placeholder={empty ? props.placeholder : undefined}
      >
        {renderParts(props.content)}
        {props.children}
        {props.caret ? <span className={'kms-caret'} aria-hidden={'true'} /> : null}
      </p>
    );
  }
  // Only the member who restricted the block and the page owner may change its audience (ADR 0027).
  var canChange = props.restricted && props.restricted.canChange !== false;
  var label = props.restricted ? (
    canChange ? (
      <button
        type={'button'}
        className={'kms-restricted__label'}
        aria-haspopup={'dialog'}
        aria-expanded={props.accessOpen ? 'true' : 'false'}
        aria-label={audienceLabel(props.restricted) + '. Изменить, кто видит блок'}
      >
        <Icon name={'lock'} size={14} strokeWidth={1.8} />
        {audienceLabel(props.restricted)}
      </button>
    ) : (
      <span className={'kms-restricted__label kms-restricted__label--static'}>
        <Icon name={'lock'} size={14} strokeWidth={1.8} />
        {audienceLabel(props.restricted)}
      </span>
    )
  ) : null;
  var inner = props.restricted ? (
    <div className={'kms-restricted'}>
      {label}
      <div className={'kms-restricted__body'}>{content}</div>
    </div>
  ) : (
    content
  );
  return (
    <div
      className={cx(
        'kms-block',
        props.active && 'kms-block--active',
        props.selected && 'kms-block--selected',
        props.restricted && 'kms-block--restricted',
      )}
      style={props.style}
    >
      {props.editable ? <BlockGutter menuOpen={props.menuOpen} /> : null}
      {inner}
      {props.popover ? <div className={'kms-block__popover'}>{props.popover}</div> : null}
    </div>
  );
}
