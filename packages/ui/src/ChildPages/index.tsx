import { Block } from '../Block/index';
import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { ChildPagesProps } from '../types';

export function ChildPages(props: ChildPagesProps) {
  return (
    <Block kind={'custom'} editable={props.editable} active={props.active}>
      <ul className={'kms-children'} aria-label={props.label || 'Вложенные страницы'}>
        {(props.items || []).map(function (it, i) {
          return (
            <li key={i}>
              <a href={it.href || '#'} className={'kms-child'}>
                <Icon name={it.icon || 'page'} size={18} strokeWidth={1.5} color={'var(--navy)'} />
                <span className={'kms-child__title'}>{it.title}</span>
                {it.meta ? <span className={'kms-child__meta'}>{it.meta}</span> : null}
              </a>
            </li>
          );
        })}
      </ul>
    </Block>
  );
}
