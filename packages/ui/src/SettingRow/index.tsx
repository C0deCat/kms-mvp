import { renderParts } from '../Breadcrumbs/index';
import { readSettingsPreview } from '../SettingsWindow/index';
import { h } from '../lib/react';
import type { SettingRowProps } from '../types';

export function SettingRow(props: SettingRowProps) {
  var preview = props.preview;
  var value = preview ? readSettingsPreview(preview.key)[preview.field] : undefined;
  var description =
    value === undefined ? props.description : preview?.labels ? preview.labels[value] : value;
  return (
    <div className={'kms-settingrow'}>
      <div className={'kms-settingrow__text'}>
        <p lang={props.lang} className={'kms-settingrow__label'}>
          {props.label}
        </p>
        {description ? (
          <p className={'kms-settingrow__detail'}>{renderParts(description)}</p>
        ) : null}
      </div>
      {props.children ? <div className={'kms-settingrow__value'}>{props.children}</div> : null}
    </div>
  );
}
