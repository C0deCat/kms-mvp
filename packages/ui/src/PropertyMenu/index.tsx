import { Button } from '../Button/index';
import { SheetMenu } from '../SheetMenu/index';
import { h } from '../lib/react';
import type { PropertyMenuProps } from '../types';

export function PropertyMenu(props: PropertyMenuProps) {
  if (props.layout === 'phone')
    return (
      <SheetMenu
        label={'Свойство: ' + props.title}
        items={(props.items || []).map(function (item) {
          return {
            icon: item.icon,
            label: item.label,
            danger: item.icon === 'trash',
            unavailable: item.unavailable,
            hint: item.unavailable ? item.hint : undefined,
          };
        })}
      />
    );
  return (
    <section className={'kms-menu kms-dbmenu'} aria-label={'Свойство: ' + props.title}>
      <div className={'kms-dbmenu__head'}>
        <h2>{props.title}</h2>
        <p>{props.type}</p>
      </div>
      {(props.items || []).map(function (item) {
        return (
          <Button
            key={item.label}
            size={'sm'}
            variant={'ghost'}
            icon={item.icon}
            href={item.href}
            unavailable={item.unavailable}
            hint={item.hint}
            onClick={item.onClick}
          >
            {item.label}
          </Button>
        );
      })}
    </section>
  );
}
