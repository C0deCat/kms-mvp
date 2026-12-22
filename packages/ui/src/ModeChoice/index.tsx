import * as React from 'react';
import { renderParts } from '../Breadcrumbs/index';
import { Button } from '../Button/index';
import { DeviceStatus } from '../DeviceStatus/index';
import { Icon } from '../Icon/index';
import { ModuleBadge } from '../ModuleBadge/index';
import { cx, h } from '../lib/react';
import type { ModeChoiceProps } from '../types';

export function ModeChoice(props: ModeChoiceProps) {
  var id = React.useId ? React.useId() : 'kms-mc';
  var value = props.value;
  // The label is stretched over the card so the whole card selects the option; an action button sits above it.
  return (
    <fieldset className={cx('kms-modes', props.layout === 'grid' && 'kms-modes--grid')}>
      <legend className={'kms-modes__legend'}>{props.legend || 'Где распознать'}</legend>
      {(props.options || []).map(function (o) {
        var on = o.value === value;
        var inputId = id + '-' + o.value;
        var action =
          o.action ||
          (o.actionLabel ? (
            <Button variant={'secondary'} size={'sm'} icon={o.actionIcon}>
              {o.actionLabel}
            </Button>
          ) : null);
        return (
          <div
            key={o.value}
            className={cx('kms-mode', on && 'kms-mode--on', o.disabled && 'kms-mode--off')}
          >
            <input
              type={'radio'}
              id={inputId}
              name={id}
              value={o.value}
              checked={props.onChange ? on : undefined}
              defaultChecked={props.onChange ? undefined : on}
              onChange={props.onChange ? () => props.onChange?.(o.value) : undefined}
              disabled={o.disabled}
              aria-describedby={inputId + '-d'}
            />
            <Icon
              name={o.icon || 'monitor'}
              size={22}
              strokeWidth={1.5}
              className={'kms-mode__icon'}
            />
            <span className={'kms-mode__text'}>
              <label htmlFor={inputId} className={'kms-mode__title'}>
                {o.title}
              </label>
              <span id={inputId + '-d'} className={'kms-mode__about'}>
                {o.description ? <span className={'kms-mode__desc'}>{o.description}</span> : null}
                {o.module ? <ModuleBadge>{o.module}</ModuleBadge> : null}
                {o.status ? (
                  <DeviceStatus status={o.status.status}>{o.status.text}</DeviceStatus>
                ) : null}
                {o.reason ? (
                  <span className={'kms-mode__reason'}>{renderParts(o.reason)}</span>
                ) : null}
              </span>
            </span>
            {action ? <span className={'kms-mode__action'}>{action}</span> : null}
          </div>
        );
      })}
    </fieldset>
  );
}
