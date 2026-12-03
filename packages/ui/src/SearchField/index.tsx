import * as React from 'react';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { SearchFieldProps } from '../types';

export function SearchField(props: SearchFieldProps) {
  var id = React.useId ? React.useId() : 'kms-q';
  var phone = props.layout === 'phone';
  return (
    <form
      role={'search'}
      className={cx('kms-search', phone && 'kms-search--phone')}
      onSubmit={function (e) {
        e.preventDefault();
        if (props.onSubmit)
          props.onSubmit(String(new FormData(e.currentTarget).get('query') ?? ''));
      }}
    >
      <label htmlFor={id} className={'kms-vh'}>
        {props.label || 'Поиск'}
      </label>
      <div className={'kms-search__field'}>
        <Icon name={'search'} size={20} strokeWidth={1.7} className={'kms-search__icon'} />
        <input
          id={id}
          type={'search'}
          className={'kms-search__input'}
          placeholder={
            props.placeholder ||
            (phone ? 'Поиск в пространстве' : 'Страницы, записи баз, файлы и фрагменты PDF')
          }
          name={'query'}
          ref={props.ref}
          defaultValue={props.value === undefined ? props.defaultValue : undefined}
          value={props.value}
          onChange={props.onChange}
        />
        {props.shortcut === false || phone ? null : (
          <kbd className={'kms-kbd'}>{props.shortcut || 'Ctrl K'}</kbd>
        )}
      </div>
      <Button type={'submit'} size={phone ? undefined : 'lg'}>
        {props.submitLabel || 'Найти'}
      </Button>
    </form>
  );
}
