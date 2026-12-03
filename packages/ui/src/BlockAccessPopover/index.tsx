import * as React from 'react';
import { Avatar } from '../Avatar/index';
import { Button } from '../Button/index';
import { cx, h } from '../lib/react';
import type { BlockAccessPopoverProps } from '../types';

export function BlockAccessPopover(props: BlockAccessPopoverProps) {
  var id = React.useId ? React.useId() : 'kms-ba';
  var phone = props.layout === 'phone';
  return (
    <div
      role={phone ? undefined : 'dialog'}
      aria-labelledby={phone ? undefined : id}
      className={cx('kms-menu kms-access', phone && 'kms-menu--sheet')}
      style={phone ? props.style : Object.assign({ width: 340 }, props.style)}
    >
      {phone ? null : (
        <div className={'kms-access__head'}>
          <h2 id={id} className={'kms-access__title'}>
            {'Кто видит этот блок'}
          </h2>
          <Button variant={'ghost'} icon={'close'} iconOnly={true} ariaLabel={'Закрыть'} />
        </div>
      )}
      <fieldset className={'kms-access__checks'}>
        <legend className={'kms-vh'}>{'Участники, которые видят блок'}</legend>
        <label className={'kms-access__check'}>
          <input type={'radio'} name={id + '-m'} defaultChecked={!props.restricted} />
          <span>{'Все, кто видит страницу'}</span>
        </label>
        <label className={'kms-access__check'}>
          <input type={'radio'} name={id + '-m'} defaultChecked={!!props.restricted} />
          <span>{'Только выбранные участники'}</span>
        </label>
        <ul className={'kms-access__sub'}>
          {(props.members || []).map(function (m, i) {
            return (
              <li key={i}>
                <label className={cx('kms-access__check', m.noAccess && 'kms-access__check--off')}>
                  <input
                    type={'checkbox'}
                    defaultChecked={m.checked}
                    disabled={m.you || m.noAccess}
                  />
                  <Avatar initial={m.name.charAt(0)} size={22} tone={m.you ? 'amber' : 'navy'} />
                  <span className={'kms-access__who'}>
                    <span>
                      {m.name}
                      {m.you ? ' (' + (m.youNote || 'вы') + ')' : ''}
                    </span>
                    {m.noAccess ? (
                      <span className={'kms-access__hint'}>{'Нет доступа к странице'}</span>
                    ) : null}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>
      <p className={'kms-access__note'} style={{ margin: 0 }}>
        {props.note ||
          'Остальные не увидят блок и не узнают о нём: ни на странице, ни в поиске, ни в экспорте. Владелец пространства видит все блоки.'}
      </p>
    </div>
  );
}
