import { EmptyState } from '../EmptyState/index';
import { Field } from '../Field/index';
import { SettingRow } from '../SettingRow/index';
import { PhoneSettingsForm } from '../SettingsWindow/index';
import { h } from '../lib/react';
import type { SourceVersionListProps } from '../types';

export function SourceVersionList(props: SourceVersionListProps) {
  var items = props.items || [];
  if (!items.length)
    return (
      <EmptyState
        icon={'page'}
        title={props.emptyTitle || 'Источников правил нет'}
        description={props.emptyDescription}
      />
    );
  if (props.moduleForm)
    return (
      <PhoneSettingsForm
        label={'Версии источников правил'}
        config={Object.assign({}, props.moduleForm, {
          icon: 'check',
          submitLabel: 'Сохранить версии',
          fields: items.map(function (item) {
            return {
              id: item.title,
              label: item.title + ' · версия',
              kind: 'select' as const,
              value: item.version,
              options: item.versions,
            };
          }),
        })}
      />
    );
  return (
    <ul className={'kms-settingslist'} aria-label={'Источники правил'}>
      {items.map(function (item) {
        return (
          <li key={item.title}>
            <SettingRow label={item.title} lang={item.lang} description={item.description}>
              {props.readOnly ? (
                item.version
              ) : (
                <Field
                  kind={'select'}
                  label={item.title + ' · версия'}
                  hideLabel={true}
                  value={item.version}
                  options={item.versions}
                  controlled={props.onVersionChange ? true : undefined}
                  onChange={
                    props.onVersionChange
                      ? function (event) {
                          props.onVersionChange!(item.title, event.target.value);
                        }
                      : undefined
                  }
                />
              )}
            </SettingRow>
          </li>
        );
      })}
    </ul>
  );
}
