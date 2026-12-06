import { Button } from '../Button/index';
import { DeviceStatus } from '../DeviceStatus/index';
import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { DeviceListProps } from '../types';

export function DeviceList(props: DeviceListProps) {
  var items = props.items || [];
  return (
    <ul className={'kms-devices'} aria-label={props.label || 'Подключённые помощники'}>
      {items.map(function (d, i) {
        return (
          <li key={i} className={'kms-devices__row'}>
            <Icon name={'monitor'} size={22} strokeWidth={1.5} color={'var(--navy)'} />
            <span className={'kms-devices__text'}>
              <span className={'kms-devices__name'}>
                {d.name}
                {d.current ? (
                  <span className={'kms-devices__current'}>{' · этот компьютер'}</span>
                ) : null}
              </span>
              <span className={'kms-devices__meta'}>
                <DeviceStatus status={d.status}>{d.statusText}</DeviceStatus>
                {d.meta ? ' · ' + d.meta : null}
              </span>
            </span>
            <Button
              variant={'secondary'}
              size={'sm'}
              icon={'unlink'}
              ariaLabel={'Отключить помощник «' + d.name + '»'}
              onClick={d.onDisconnect}
            >
              {'Отключить'}
            </Button>
          </li>
        );
      })}
    </ul>
  );
}
