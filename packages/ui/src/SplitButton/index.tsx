import { Button } from '../Button/index';
import { h } from '../lib/react';
import type { SplitButtonProps } from '../types';

export function SplitButton(props: SplitButtonProps) {
  return (
    <div className={'kms-split'}>
      <Button size={'sm'} href={props.href} onClick={props.onClick}>
        {props.children || 'Новая'}
      </Button>
      <Button
        size={'sm'}
        icon={'chevronDown'}
        iconOnly={true}
        hasPopup={'menu'}
        href={props.menuHref}
        onClick={props.onMenu}
        expanded={props.expanded}
        ariaLabel={props.menuLabel || 'Создать из шаблона'}
      />
    </div>
  );
}
