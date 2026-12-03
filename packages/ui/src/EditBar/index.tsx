import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { EditBarProps } from '../types';

export function EditBar(props: EditBarProps) {
  if (props.layout === 'phone') {
    return (
      <div className={'kms-editbar kms-editbar--phone'}>
        <div className={'kms-editbar__text'}>
          <h2 id={props.id} className={'kms-editbar__title'}>
            {props.title || 'Настройка главной'}
          </h2>
          <p className={'kms-editbar__desc'}>
            {props.description || 'Изменения сохраняются сразу и видны только вам.'}
          </p>
        </div>
        <Button
          variant={'secondary'}
          icon={'dots'}
          iconOnly={true}
          hasPopup={'dialog'}
          expanded={!!props.moreOpen}
          ariaLabel={'Главная по умолчанию: установить или вернуть'}
          className={'kms-editbar__more'}
        />
        <Button style={{ padding: '0 20px', fontWeight: 600, minHeight: 44 }}>
          {props.doneLabel || 'Готово'}
        </Button>
      </div>
    );
  }
  return (
    <div className={'kms-editbar'}>
      <Icon name={'layout'} color={'var(--navy)'} />
      <div className={'kms-editbar__text'}>
        <h2 id={props.id} className={'kms-editbar__title'}>
          {props.title || 'Настройка главной'}
        </h2>
        <p className={'kms-editbar__desc'}>
          {props.description || 'Изменения сохраняются сразу и видны только вам.'}
        </p>
      </div>
      {props.canSetDefault === false ? null : (
        <Button variant={'secondary'}>{'Установить как главную по умолчанию'}</Button>
      )}
      <Button
        variant={'secondary'}
        hasPopup={'dialog'}
        expanded={props.resetOpen ? true : undefined}
      >
        {'Вернуть главную по умолчанию'}
      </Button>
      <Button style={{ padding: '0 20px', fontWeight: 600 }}>{props.doneLabel || 'Готово'}</Button>
    </div>
  );
}
