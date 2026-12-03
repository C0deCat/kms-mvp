import { Button } from '../Button/index';
import { h } from '../lib/react';
import type { HomeIntroProps } from '../types';

export function HomeIntro(props: HomeIntroProps) {
  return (
    <div className={'kms-homeintro'}>
      <p>{props.children || 'Ваша главная: её видите только вы.'}</p>
      <Button
        variant={'secondary'}
        icon={'layout'}
        className={'kms-btn--customize'}
        onClick={props.onCustomize}
      >
        {props.customizeLabel || 'Настроить'}
      </Button>
    </div>
  );
}
