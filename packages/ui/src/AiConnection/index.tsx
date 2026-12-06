import * as React from 'react';
import { BottomSheet } from '../BottomSheet/index';
import { Button } from '../Button/index';
import { Field } from '../Field/index';
import { MobileBar } from '../MobileBar/index';
import { Notice } from '../Notice/index';
import { Select } from '../Select/index';
import { SettingRow } from '../SettingRow/index';
import { SheetActions } from '../SheetActions/index';
import { h } from '../lib/react';
import type { AiConnectionProps, AiTaskModel } from '../types';

export var AI_PROVIDERS = [
  { value: 'openai', label: 'OpenAI', address: 'https://api.openai.com/v1' },
  { value: 'anthropic', label: 'Anthropic', address: 'https://api.anthropic.com/v1' },
  { value: 'google', label: 'Google', address: 'https://generativelanguage.googleapis.com/v1beta' },
  { value: 'compatible', label: 'Совместимый с OpenAI' },
];

export const AI_TASKS: { task: AiTaskModel['task']; label: string; description: string }[] = [
  {
    task: 'speech',
    label: 'Распознавание речи',
    description: 'Транскрипты аудиозаписей на сервере KMS',
  },
  {
    task: 'text',
    label: 'Тексты и краткое содержание',
    description: 'Краткое содержание записей и черновики',
  },
  { task: 'search', label: 'Поиск по смыслу', description: 'Поиск по смыслу и на других языках' },
];

// The workbench exercises these phone states locally. Production checks run with the selected provider.
export function PhoneAiConnection(props: AiConnectionProps) {
  var [providerId, setProvider] = React.useState<string>(props.provider || 'openai');
  var [customAddress, setCustomAddress] = React.useState(props.address || '');
  var [stage, setStage] = React.useState(props.state || 'empty');
  var [message, setMessage] = React.useState(props.error || '');
  var [models, setModels] = React.useState(props.models || []);
  var provider =
    AI_PROVIDERS.find(function (item) {
      return item.value === providerId;
    }) ?? AI_PROVIDERS[0];
  var address = provider.address || customAddress;
  var checking = stage === 'checking';
  var form = React.useRef<HTMLFormElement>(null);
  var timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  var checked = React.useRef(false);
  var usedKey = React.useRef(false);
  var connectedHeading = React.useRef<HTMLDivElement>(null);
  var disconnectDialog = React.useRef<HTMLDialogElement>(null);
  var disconnected = React.useRef(false);

  React.useEffect(function () {
    return function () {
      clearTimeout(timer.current);
    };
  }, []);
  React.useEffect(
    function () {
      if (stage === 'empty' && disconnected.current) {
        disconnected.current = false;
        form.current?.querySelector('select')?.focus();
      }
      if (!checked.current) return;
      if (stage === 'connected') connectedHeading.current?.focus();
      else if (stage === 'invalid' || stage === 'unreachable')
        form.current?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus();
    },
    [stage],
  );

  function clearError() {
    if (stage === 'invalid' || stage === 'unreachable') setStage('empty');
  }

  function selectProvider(event: React.ChangeEvent<HTMLSelectElement>) {
    setProvider(event.target.value);
    clearError();
  }

  function check(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checking) return;
    checked.current = true;
    var key =
      event.currentTarget.querySelector<HTMLInputElement>('input[type=password]')?.value.trim() ??
      '';
    var url: URL | undefined;
    try {
      url = new URL(address);
    } catch (_) {
      /* Invalid address stays available for correction. */
    }
    if (!url || !['https:', 'http:'].includes(url.protocol) || url.username || url.password) {
      setMessage('Введите полный адрес API, например https://example.test/v1.');
      setStage('unreachable');
      return;
    }
    var local = /^(localhost$|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)|\.local$/i.test(
      url.hostname,
    );
    if (!key && (providerId !== 'compatible' || !local)) {
      setMessage('Введите ключ API для этого провайдера.');
      setStage('invalid');
      return;
    }
    usedKey.current = !!key;
    setStage('checking');
    const acceptedUrl = url;
    timer.current = setTimeout(function () {
      if (acceptedUrl.hostname.endsWith('.invalid')) {
        setMessage('Адрес не отвечает. Проверьте адрес API и повторите.');
        setStage('unreachable');
      } else if (key === 'demo-rejected') {
        setMessage('Провайдер отклонил ключ. Проверьте его и повторите.');
        setStage('invalid');
      } else {
        setModels((props.presets || {})[providerId] || []);
        setStage('connected');
      }
    }, 280);
  }

  function updateModel(task: AiTaskModel['task'], changes: Partial<AiTaskModel>) {
    setModels(function (earlier) {
      var row = earlier.find(function (item) {
        return item.task === task;
      }) || { task: task };
      return earlier
        .filter(function (item) {
          return item.task !== task;
        })
        .concat(Object.assign({}, row, changes));
    });
  }

  function closeDisconnect() {
    disconnectDialog.current?.close();
  }

  function disconnect() {
    closeDisconnect();
    checked.current = false;
    usedKey.current = false;
    disconnected.current = true;
    setModels([]);
    setStage('empty');
  }

  function withRecoveryBar(content: React.ReactNode, canResume?: boolean) {
    return props.recoveryTask ? (
      <div className={'kms-ai-recovery'}>
        <MobileBar
          title={'Доступ к AI'}
          subtitle={'Аккаунт'}
          titleHeading={true}
          more={false}
          backLabel={'К исходному экрану'}
          backHref={canResume ? props.successHref : props.cancelHref}
        />
        {content}
      </div>
    ) : (
      content
    );
  }

  if (stage === 'connected') {
    var recoveryModel = models.find(function (item) {
      return item.task === props.recoveryTask;
    });
    var canResume =
      recoveryModel && !recoveryModel.unsupported && !!(recoveryModel.value || '').trim();
    return withRecoveryBar(
      <div className={'kms-ai kms-ai--phone'}>
        <div ref={connectedHeading} role={'status'} tabIndex={-1}>
          <SettingRow
            label={provider.label}
            description={
              address +
              (checked.current
                ? usedKey.current
                  ? ' · ключ скрыт'
                  : ' · без ключа'
                : props.suffix
                  ? ' · ключ •••• ' + props.suffix
                  : '')
            }
          >
            <Select tone={'success'}>{'Подключено'}</Select>
          </SettingRow>
        </div>
        {props.recoveryTask ? (
          canResume ? (
            <Notice
              title={'Доступ к AI настроен'}
              description={props.returnDescription}
              icon={'check'}
            >
              <Button href={props.successHref}>{props.successLabel}</Button>
            </Notice>
          ) : (
            <Notice
              title={'Для этой задачи нужна модель'}
              description={'Выберите модель ниже или подключите другого провайдера.'}
              icon={'warning'}
              tone={'warning'}
            />
          )
        ) : null}
        <div className={'kms-actions'}>
          <Button
            variant={'secondary'}
            onClick={function () {
              checked.current = false;
              setStage('empty');
            }}
          >
            {'Изменить подключение'}
          </Button>
          {props.disconnectDescription ? (
            <Button
              variant={'text'}
              tone={'danger'}
              hasPopup={'dialog'}
              onClick={function () {
                disconnectDialog.current?.showModal();
                disconnectDialog.current?.querySelector<HTMLElement>('.kms-btn--primary')?.focus();
              }}
            >
              {'Отключить'}
            </Button>
          ) : props.removeHref ? (
            <Button variant={'text'} tone={'danger'} href={props.removeHref}>
              {'Отключить'}
            </Button>
          ) : null}
        </div>
        {props.disconnectDescription ? (
          <dialog
            ref={disconnectDialog}
            className={'kms-ai__disconnect'}
            role={'alertdialog'}
            aria-label={'Отключить AI?'}
          >
            <BottomSheet
              title={'Отключить AI?'}
              description={props.disconnectDescription}
              role={'presentation'}
              modal={false}
              scrim={false}
              closable={false}
            >
              <p className={'kms-settingrow__detail'}>{provider.label}</p>
              <SheetActions stack={true}>
                <Button variant={'secondary'} tone={'danger'} onClick={disconnect}>
                  {'Отключить AI'}
                </Button>
                <Button onClick={closeDisconnect}>{'Отменить'}</Button>
              </SheetActions>
            </BottomSheet>
          </dialog>
        ) : null}
        <div className={'kms-ai__models'} role={'group'} aria-label={'Модели по задачам'}>
          <p className={'kms-ai__heading'}>{'Модели по задачам'}</p>
          {AI_TASKS.map(function (task) {
            var model: Partial<AiTaskModel> =
              models.find(function (item) {
                return item.task === task.task;
              }) || {};
            if (model.unsupported)
              return (
                <SettingRow key={task.task} label={task.label} description={model.note}>
                  <Select>{'Недоступно'}</Select>
                </SettingRow>
              );
            var options = model.options || [];
            var manual = model.manual || !options.length;
            var label = task.label + (manual ? ' · ID модели' : ' · модель');
            return (
              <SettingRow key={task.task} label={task.label} description={task.description}>
                {manual ? (
                  <div className={'kms-ai__manual'}>
                    <Field
                      key={'manual'}
                      label={label}
                      hideLabel={true}
                      placeholder={'ID модели'}
                      value={model.value}
                      autoFocus={!!model.justOpened}
                      onChange={function (event) {
                        updateModel(task.task, { value: event.target.value });
                      }}
                    />
                    {options.length ? (
                      <Button
                        variant={'text'}
                        onClick={function () {
                          updateModel(task.task, {
                            manual: false,
                            value: typeof options[0] === 'string' ? options[0] : options[0].value,
                          });
                        }}
                      >
                        {'Выбрать из списка'}
                      </Button>
                    ) : null}
                  </div>
                ) : (
                  <Field
                    key={'list'}
                    kind={'select'}
                    label={label}
                    hideLabel={true}
                    value={model.value}
                    options={options.concat([{ value: '__manual', label: 'Ввести вручную…' }])}
                    onChange={function (event) {
                      var value = event.target.value;
                      updateModel(
                        task.task,
                        value === '__manual'
                          ? { manual: true, justOpened: true, value: '' }
                          : { value: value },
                      );
                    }}
                  />
                )}
              </SettingRow>
            );
          })}
        </div>
      </div>,
      canResume,
    );
  }

  return withRecoveryBar(
    <form
      ref={form}
      className={'kms-ai kms-ai--phone'}
      aria-label={'Подключение AI'}
      aria-busy={checking ? 'true' : undefined}
      onSubmit={check}
    >
      <Field
        kind={'select'}
        label={'Провайдер'}
        value={providerId}
        options={AI_PROVIDERS}
        disabled={checking}
        onChange={selectProvider}
      />
      <Field
        key={'address-' + providerId}
        label={'Адрес API'}
        value={address}
        readOnly={!!provider.address}
        disabled={checking}
        placeholder={'https://'}
        hint={provider.address ? 'Адрес задан провайдером.' : 'Введите адрес сервера API.'}
        error={stage === 'unreachable' ? message : undefined}
        onChange={function (event) {
          setCustomAddress(event.target.value);
          clearError();
        }}
      />
      <Field
        key={'key-' + providerId}
        label={'Ключ API'}
        kind={'password'}
        value={props.value}
        placeholder={'Вставьте ключ'}
        autoComplete={'off'}
        disabled={checking}
        hint={
          providerId === 'compatible'
            ? 'Для сервера в локальной сети ключ можно не указывать.'
            : 'После сохранения ключ будет скрыт.'
        }
        error={stage === 'invalid' ? message : undefined}
        onChange={clearError}
      />
      <div className={'kms-actions'}>
        <Button type={'submit'} icon={checking ? 'refresh' : 'link'} disabled={checking}>
          {checking ? 'Проверяем подключение…' : 'Проверить подключение'}
        </Button>
        {props.cancelHref ? (
          <Button variant={'secondary'} href={props.cancelHref}>
            {'Отменить'}
          </Button>
        ) : null}
      </div>
      <p className={'kms-settingrow__detail'} role={'status'}>
        {checking
          ? 'Проверяем адрес и ключ. Введённые данные сохранятся.'
          : 'Подключение сохранится после успешной проверки.'}
      </p>
    </form>,
  );
}

// The account's AI connection: provider, API address and key, checked before saving, then a model per task (ADR 0045).
export function AiConnection(props: AiConnectionProps) {
  if (props.layout === 'phone') return h(PhoneAiConnection, props);
  var state = props.state || 'empty';
  var provider =
    AI_PROVIDERS.filter(function (p) {
      return p.value === (props.provider || 'openai');
    })[0] || AI_PROVIDERS[0];
  var compatible = provider.value === 'compatible';
  var address = props.address || provider.address || '';
  if (state === 'connected') {
    var models = props.models || [];
    return (
      <div className={'kms-ai'}>
        <SettingRow
          label={provider.label}
          description={address + ' · ' + (props.suffix ? 'ключ •••• ' + props.suffix : 'без ключа')}
        >
          <Select tone={'success'}>{'Подключено'}</Select>
        </SettingRow>
        {props.readOnly ? null : (
          <div className={'kms-actions'}>
            <Button variant={'secondary'} href={props.editHref} onClick={props.onEdit}>
              {'Изменить подключение'}
            </Button>
            <Button
              variant={'text'}
              tone={'danger'}
              href={props.removeHref}
              onClick={props.onRemove}
            >
              {'Отключить'}
            </Button>
          </div>
        )}
        <div className={'kms-ai__models'} role={'group'} aria-label={'Модели по задачам'}>
          <p className={'kms-ai__heading'}>{'Модели по задачам'}</p>
          <p className={'kms-settingrow__detail'}>
            {
              'Список моделей получен от провайдера. Нужной нет в списке — выберите «Ввести вручную».'
            }
          </p>
          {AI_TASKS.map(function (task) {
            var m =
              models.filter(function (x) {
                return x.task === task.task;
              })[0] || {};
            if (m.unsupported) {
              return (
                <SettingRow
                  key={task.task}
                  label={task.label}
                  description={
                    m.note || 'У провайдера нет модели для этой задачи. Остальные задачи работают.'
                  }
                >
                  <Select>{'Недоступно'}</Select>
                </SettingRow>
              );
            }
            var options = (m.options || []).concat([
              { value: '__manual', label: 'Ввести вручную…' },
            ]);
            return (
              <SettingRow
                key={task.task}
                label={task.label}
                description={
                  m.manual ? task.description + ' · ID модели введён вручную' : task.description
                }
              >
                {m.manual ? (
                  <Field
                    label={task.label + ' · ID модели'}
                    hideLabel={true}
                    value={m.value}
                    width={'300px'}
                    placeholder={'ID модели'}
                    autoFocus={m.justOpened}
                    controlled={props.onModelChange ? true : undefined}
                    onChange={
                      props.onModelChange
                        ? function (event) {
                            props.onModelChange!(task.task, event.target.value, true);
                          }
                        : undefined
                    }
                  />
                ) : (
                  <Field
                    kind={'select'}
                    label={task.label + ' · модель'}
                    hideLabel={true}
                    value={m.value}
                    options={options}
                    width={'300px'}
                    controlled={props.onModelChange ? true : undefined}
                    onChange={
                      props.onModelChange
                        ? function (event) {
                            var value = event.target.value;
                            props.onModelChange!(
                              task.task,
                              value === '__manual' ? '' : value,
                              value === '__manual',
                            );
                          }
                        : undefined
                    }
                  />
                )}
              </SettingRow>
            );
          })}
        </div>
      </div>
    );
  }
  var checking = state === 'checking';
  var change = props.onChange;
  function values(next: Partial<{ provider: string; address: string; key: string }>) {
    var chosen = (next.provider || provider.value) as NonNullable<AiConnectionProps['provider']>;
    var preset = AI_PROVIDERS.filter(function (p) {
      return p.value === chosen;
    })[0];
    return {
      provider: chosen,
      address:
        next.address !== undefined
          ? next.address
          : next.provider
            ? preset?.address || ''
            : props.address || '',
      key: next.key !== undefined ? next.key : props.value || '',
    };
  }
  var keyHint = compatible
    ? 'Для сервера в локальной сети ключ можно не указывать.'
    : 'Ключ хранится в вашем аккаунте и виден только как последние четыре символа.';
  var addressHint = compatible
    ? 'Например, https://openrouter.ai/api/v1. Без косой черты в конце.'
    : 'Адрес задан провайдером.';
  return (
    <form
      className={'kms-ai'}
      aria-label={'Подключение AI'}
      aria-busy={checking ? 'true' : undefined}
      onSubmit={function (e) {
        e.preventDefault();
        if (change && !checking && props.onCheck) props.onCheck();
      }}
    >
      <Field
        kind={'select'}
        label={'Провайдер'}
        value={provider.value}
        options={AI_PROVIDERS}
        width={'320px'}
        controlled={change ? true : undefined}
        disabled={change && checking ? true : undefined}
        onChange={
          change
            ? function (event) {
                change!(values({ provider: event.target.value }));
              }
            : undefined
        }
      />
      <Field
        label={'Адрес API'}
        value={address}
        controlled={change ? true : undefined}
        onChange={
          change
            ? function (event) {
                change!(values({ address: event.target.value }));
              }
            : undefined
        }
        readOnly={!compatible}
        placeholder={compatible ? 'https://' : undefined}
        hint={addressHint}
        error={
          state === 'unreachable'
            ? props.error ||
              'Адрес не отвечает. Проверьте адрес и что сервер доступен из интернета.'
            : undefined
        }
      />
      <Field
        label={compatible ? 'Ключ API (необязательно)' : 'Ключ API'}
        kind={'password'}
        value={props.value}
        controlled={change ? true : undefined}
        onChange={
          change
            ? function (event) {
                change!(values({ key: event.target.value }));
              }
            : undefined
        }
        placeholder={'Вставьте ключ'}
        autoComplete={'off'}
        hint={keyHint}
        error={
          state === 'invalid'
            ? props.error || 'Провайдер отклонил ключ. Проверьте его и повторите.'
            : undefined
        }
      />
      <div className={'kms-actions'}>
        <Button
          type={'submit'}
          icon={checking ? 'refresh' : 'link'}
          disabled={checking}
          className={checking ? 'kms-ai__checking' : undefined}
          onClick={change ? undefined : props.onCheck}
        >
          {checking ? 'Проверяем подключение…' : 'Проверить подключение'}
        </Button>
        {props.cancelHref || props.onCancel ? (
          <Button variant={'secondary'} href={props.cancelHref} onClick={props.onCancel}>
            {'Отмена'}
          </Button>
        ) : null}
      </div>
      <p className={'kms-settingrow__detail'} role={'status'}>
        {checking
          ? 'Отправляем пробный запрос и получаем список моделей. Введённые данные сохранятся.'
          : 'Подключение сохранится, только когда проверка пройдёт.'}
      </p>
    </form>
  );
}
