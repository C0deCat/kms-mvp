import { Button } from '../Button/index';
import { SheetMenu } from '../SheetMenu/index';
import { h } from '../lib/react';
import type { SheetMenuProps, TemplateMenuProps } from '../types';

export function TemplateMenu(props: TemplateMenuProps) {
  if (props.layout === 'phone')
    return (
      <SheetMenu
        label={'Создать запись'}
        items={(
          [
            { icon: 'plus', label: 'Пустая запись', href: props.blankHref },
            { heading: 'Шаблоны' },
          ] as SheetMenuProps['items']
        )
          .concat(
            (props.items || []).map(function (item) {
              return { icon: 'page', label: item.name, href: item.createHref };
            }),
          )
          .concat(
            props.readOnly
              ? []
              : [
                  { separator: true },
                  { icon: 'edit', label: 'Изменить шаблоны', chevron: true, href: props.editHref },
                  { icon: 'plus', label: 'Новый шаблон', href: props.createTemplateHref },
                ],
          )}
      />
    );
  return (
    <section className={'kms-menu kms-dbmenu'} aria-label={'Шаблоны записей'}>
      <div className={'kms-dbmenu__head'}>
        <h2>{'Создать запись'}</h2>
      </div>
      <Button size={'sm'} variant={'ghost'} icon={'plus'} href={props.blankHref} onClick={props.onBlank}>
        {'Пустая запись'}
      </Button>
      <div className={'kms-menu__sep'} />
      <p className={'kms-menu__foot'}>{'Шаблоны'}</p>
      {(props.items || []).map(function (item) {
        return (
          <div key={item.name} className={'kms-dbtemplate'}>
            <Button size={'sm'} variant={'ghost'} icon={'page'} href={item.createHref} onClick={item.onCreate}>
              {item.name}
            </Button>
            {props.readOnly ? null : (
              <Button
                size={'sm'}
                variant={'ghost'}
                icon={'edit'}
                iconOnly={true}
                ariaLabel={'Изменить шаблон «' + item.name + '»'}
                href={item.editHref}
                onClick={item.onEdit}
              />
            )}
          </div>
        );
      })}
      {props.readOnly ? null : (
        <Button size={'sm'} variant={'text'} icon={'plus'} href={props.createTemplateHref} onClick={props.onCreateTemplate}>
          {'Новый шаблон'}
        </Button>
      )}
    </section>
  );
}
