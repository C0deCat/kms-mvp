import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { KeyboardBarProps } from '../types';

// The page editing bar above the phone keyboard (ADR 0053). It replaces the hover handles of Block.
export function KeyboardBar(props: KeyboardBarProps) {
  var items = props.items || [
    { icon: 'plus', label: 'Вставить блок' },
    { icon: 'text', label: 'Преобразовать блок' },
    { icon: 'link', label: 'Ссылка' },
    { icon: 'lock', label: 'Доступ к блоку' },
    { icon: 'dots', label: 'Действия с блоком' },
  ];
  return (
    <div
      className={'kms-kbdbar'}
      style={props.contained === false ? { position: 'fixed' } : undefined}
    >
      <div
        role={'toolbar'}
        aria-label={props.label || 'Редактирование блока'}
        className={'kms-kbdbar__bar'}
      >
        {items.map(function (it, i) {
          return (
            <button
              key={i}
              type={'button'}
              className={'kms-kbdbar__btn'}
              aria-label={it.label}
              title={it.label}
              aria-pressed={it.pressed}
              aria-haspopup={it.popup ? 'dialog' : undefined}
            >
              <Icon name={it.icon} size={22} />
            </button>
          );
        })}
        <span className={'kms-kbdbar__spacer'} />
        <button type={'button'} className={'kms-kbdbar__done'}>
          {props.doneLabel || 'Готово'}
        </button>
      </div>
      {props.keyboard === false ? null : (
        <div className={'kms-kbdbar__keyboard'} aria-hidden={'true'}>
          {['йцукенгшщзх', 'фывапролджэ', 'ячсмитьбю'].map(function (row, r) {
            return (
              <div key={r} className={'kms-kbdbar__row'}>
                {row.split('').map(function (k, i) {
                  return (
                    <span key={i} className={'kms-kbdbar__key'}>
                      {k}
                    </span>
                  );
                })}
              </div>
            );
          })}
          <div className={'kms-kbdbar__row'}>
            <span className={'kms-kbdbar__key kms-kbdbar__key--wide'}>{'123'}</span>
            <span className={'kms-kbdbar__key kms-kbdbar__key--space'}>{'пробел'}</span>
            <span className={'kms-kbdbar__key kms-kbdbar__key--wide'}>{'↵'}</span>
          </div>
        </div>
      )}
    </div>
  );
}
