import { Icon } from '../Icon/index';
import { SheetMenu } from '../SheetMenu/index';
import { h } from '../lib/react';
import type { BlockMenuProps } from '../types';

export function BlockMenu(props: BlockMenuProps) {
  if (props.layout === 'phone')
    return (
      <SheetMenu
        label={props.label || 'Действия с блоком'}
        items={[
          { icon: 'text', label: 'Превратить в…', chevron: true },
          { icon: 'lock', label: 'Кто видит блок…', chevron: true },
          { icon: 'copy', label: 'Дублировать' },
          { icon: 'link', label: 'Скопировать ссылку на блок' },
          { separator: true },
          { icon: 'arrowUp', label: 'Переместить выше', unavailable: props.first },
          { icon: 'arrowDown', label: 'Переместить ниже', unavailable: props.last },
          { separator: true },
          { icon: 'trash', label: 'Удалить блок', danger: true },
        ]}
      />
    );
  function item(
    icon: string,
    label: string,
    extra?: { danger?: boolean; [name: string]: unknown },
  ) {
    return h(
      'button',
      Object.assign(
        { type: 'button', role: 'menuitem', className: 'kms-menuitem', tabIndex: -1 },
        extra,
      ),
      <Icon
        name={icon}
        size={16}
        color={extra && extra.danger ? 'var(--danger)' : 'var(--navy)'}
        strokeWidth={1.7}
      />,
      label,
    );
  }
  return (
    <div
      role={'menu'}
      aria-label={props.label || 'Действия с блоком'}
      className={'kms-menu kms-menu--compact'}
      style={{ width: 260 }}
    >
      {item('text', 'Превратить в…', { 'aria-haspopup': 'menu' })}
      {item('lock', 'Кто видит блок…', {
        'aria-haspopup': 'dialog',
        'data-focused': props.focusAccess ? 'true' : undefined,
      })}
      {item('copy', 'Дублировать')}
      {item('link', 'Скопировать ссылку на блок')}
      <div role={'separator'} className={'kms-menu__sep'} />
      {item('arrowUp', 'Переместить выше', { disabled: props.first })}
      {item('arrowDown', 'Переместить ниже', { disabled: props.last })}
      <div role={'separator'} className={'kms-menu__sep'} />
      <button
        type={'button'}
        role={'menuitem'}
        className={'kms-menuitem kms-menuitem--danger'}
        tabIndex={-1}
      >
        <Icon name={'trash'} size={16} strokeWidth={1.7} />
        {'Удалить блок'}
      </button>
    </div>
  );
}
