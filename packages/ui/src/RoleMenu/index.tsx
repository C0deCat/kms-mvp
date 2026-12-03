import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { RoleMenuProps } from '../types';

export function RoleMenu(props: RoleMenuProps) {
  var v = props.value || 'none';
  function item(val: string, title: string, hint: string) {
    var on = v === val;
    return (
      <button
        type={'button'}
        role={'menuitemradio'}
        aria-checked={Boolean(on)}
        className={'kms-menuitem'}
        data-focused={
          (props.focus ? props.focus === val : on && props.focusChecked !== false)
            ? 'true'
            : undefined
        }
        tabIndex={(props.focus ? props.focus === val : on) ? 0 : -1}
      >
        {on ? <Icon name={'check'} size={18} strokeWidth={2} color={'var(--navy)'} /> : <span />}
        <span>
          <span className={'kms-menuitem__title'}>{title}</span>
          {hint ? <span className={'kms-menuitem__hint'}>{hint}</span> : null}
        </span>
      </button>
    );
  }
  var phone = props.layout === 'phone';
  return (
    <div
      role={'menu'}
      aria-label={'Роль ссылки'}
      className={cx('kms-menu', phone && 'kms-menu--sheet')}
      style={phone ? undefined : { width: 340 }}
    >
      {item('none', 'Без роли', 'Обычная цитата с ссылкой на источник.')}
      {item(
        'replaces',
        'Заменяет',
        'Страница становится домашним правилом. В поиске по этому пространству она стоит выше оригинала.',
      )}
      <p className={'kms-menu__foot'}>{'Роль «Заменяет» добавляет модуль НРИ.'}</p>
    </div>
  );
}
