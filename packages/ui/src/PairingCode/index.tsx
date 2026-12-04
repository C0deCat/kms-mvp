import { renderParts } from '../Breadcrumbs/index';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { PairingCodeProps } from '../types';

// The one-time code that connects the local helper to the account (ADR 0030).
export function PairingCode(props: PairingCodeProps) {
  var state = props.state || 'waiting';
  var steps = props.steps || [
    [
      'Скачайте и установите помощник распознавания: ',
      { link: 'для Windows', href: '#' },
      ' · ',
      { link: 'для macOS', href: '#' },
      '.',
    ],
    'Запустите его и введите код ниже.',
    'Готово: дальше KMS отправляет записи помощнику без кода.',
  ];
  if (state === 'paired') {
    return (
      <div className={'kms-pairing kms-pairing--paired'} role={'status'}>
        <Icon name={'check'} size={22} strokeWidth={2} className={'kms-pairing__ok'} />
        <div>
          <p className={'kms-pairing__title'}>
            {'Помощник подключён: '}
            {props.device}
          </p>
          <p className={'kms-peek__desc'}>
            {props.pairedNote ||
              'Теперь KMS отправляет ему записи сам. Отключить помощник можно в Настройках KMS › Локальный помощник.'}
          </p>
        </div>
      </div>
    );
  }
  var expired = state === 'expired';
  return (
    <div className={'kms-pairing'}>
      <ol className={'kms-pairing__steps'}>
        {steps.map(function (s, i) {
          return <li key={i}>{renderParts(s)}</li>;
        })}
      </ol>
      <div className={cx('kms-pairing__codebox', expired && 'kms-pairing__codebox--expired')}>
        <span className={'kms-pairing__label'}>{'Код подключения'}</span>
        <span className={'kms-pairing__code'} aria-hidden={'true'}>
          {props.code}
        </span>
        <span className={'kms-vh'}>
          {expired
            ? 'Код истёк'
            : String(props.code || '')
                .split('')
                .join(' ')}
        </span>
        {expired ? null : (
          <Button variant={'secondary'} size={'sm'} icon={'copy'} onClick={props.onCopy}>
            {props.copied ? 'Скопировано' : 'Скопировать'}
          </Button>
        )}
      </div>
      <p
        className={cx('kms-pairing__expiry', expired && 'kms-pairing__expiry--expired')}
        role={'status'}
      >
        <Icon name={expired ? 'warning' : 'clock'} size={15} strokeWidth={1.8} />
        {expired
          ? 'Код истёк. Получите новый: старый больше не подойдёт.'
          : props.expiry || 'Одноразовый, действует 15 минут'}
      </p>
      <div className={'kms-actions'}>
        <Button
          variant={expired ? 'primary' : 'text'}
          icon={'refresh'}
          onClick={props.onRenew}
          ref={props.renewRef}
          size={expired ? 'sm' : undefined}
        >
          {'Новый код'}
        </Button>
        {expired ? null : (
          <span className={'kms-note'} role={'status'}>
            <Icon name={'refresh'} size={15} strokeWidth={1.8} />
            {props.waitingText || 'Ждём, когда вы введёте код в помощнике…'}
          </span>
        )}
      </div>
    </div>
  );
}
