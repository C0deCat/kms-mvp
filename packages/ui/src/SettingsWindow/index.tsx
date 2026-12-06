import * as React from 'react';
import { Button } from '../Button/index';
import { Dialog } from '../Dialog/index';
import { Field } from '../Field/index';
import { Icon } from '../Icon/index';
import { h, inertAttribute } from '../lib/react';
import type { FieldProps, SettingsPhoneForm, SettingsWindowProps } from '../types';

export function readSettingsPreview(key: string): Record<string, string> {
  try {
    return JSON.parse(window.sessionStorage.getItem('kms:preview:settings:' + key) ?? 'null') || {};
  } catch (_) {
    return {};
  }
}

export function PhoneSettingsForm(props: { config: SettingsPhoneForm; label?: string }) {
  var config = props.config;
  var [values, setValues] = React.useState(function () {
    var previous = config.prefill === false ? {} : readSettingsPreview(config.key);
    return Object.fromEntries(
      config.fields.map(function (field) {
        return [field.id, field.error ? field.value : (previous[field.id] ?? field.value ?? '')];
      }),
    );
  });
  var [errors, setErrors] = React.useState(function () {
    return Object.fromEntries(
      config.fields.map(function (field) {
        return [field.id, field.error];
      }),
    );
  });
  var follow = React.useRef<HTMLAnchorElement>(null);

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Record<string, string> = {};
    const invalid: Record<string, FieldProps['error']> = {};
    config.fields.forEach(function (field) {
      var text = String(values[field.id] ?? '').trim();
      next[field.id] = text;
      if (field.kind === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text))
        invalid[field.id] = 'Введите полный адрес, например ira@example.test.';
      else if (field.required && !text) invalid[field.id] = 'Заполните поле «' + field.label + '».';
    });
    setErrors(invalid);
    if (Object.keys(invalid).length) {
      var inputs = event.currentTarget.querySelectorAll<HTMLElement>('input, select, textarea');
      var first = config.fields.findIndex(function (field) {
        return invalid[field.id];
      });
      inputs[first]?.focus();
      return;
    }
    try {
      window.sessionStorage.setItem('kms:preview:settings:' + config.key, JSON.stringify(next));
    } catch (_) {
      /* Preview only. */
    }
    follow.current?.click();
  }

  return (
    <form
      className={'kms-settings__content'}
      noValidate={true}
      onSubmit={save}
      aria-label={props.label}
    >
      {config.fields.map(function (field) {
        return h(
          Field,
          Object.assign({}, field, {
            key: field.id,
            value: values[field.id],
            error: errors[field.id],
            onChange: function (
              event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
            ) {
              var value = event.target.value;
              setValues(function (previous) {
                return Object.assign({}, previous, { [field.id]: value });
              });
              setErrors(function (previous) {
                return Object.assign({}, previous, { [field.id]: undefined });
              });
            },
          }),
        );
      })}
      <div className={'kms-actions'}>
        <Button type={'submit'} icon={config.icon}>
          {config.submitLabel}
        </Button>
        <Button variant={'secondary'} href={config.cancelHref}>
          {'Отменить'}
        </Button>
      </div>
      <a hidden={true} tabIndex={-1} ref={follow} href={config.submitHref} />
    </form>
  );
}

export function SettingsWindow(props: SettingsWindowProps) {
  var sections = props.sections || [];
  React.useEffect(
    function () {
      if (!props.clearPreview) return;
      try {
        window.sessionStorage.removeItem('kms:preview:settings:' + props.clearPreview);
      } catch (_) {
        /* Preview only. */
      }
    },
    [props.clearPreview],
  );
  if (props.layout === 'phone') {
    return (
      <div className={'kms-settings--phone'}>
        {props.form ? (
          <PhoneSettingsForm config={props.form} label={props.sectionLabel} />
        ) : props.children ? (
          <section className={'kms-settings__content'} aria-label={props.sectionLabel}>
            {props.children}
          </section>
        ) : (
          <nav className={'kms-settings__nav'} aria-label={'Разделы настроек'}>
            {sections.map(function (section, index) {
              return (
                <div key={section.label || index} className={'kms-settings__group'}>
                  {section.label ? <p>{section.label}</p> : null}
                  <ul>
                    {section.items.map(function (item) {
                      return (
                        <li key={item.id}>
                          <a href={item.href}>
                            <Icon name={item.icon ?? 'page'} size={19} />
                            {item.label}
                            <Icon name={'chevronRight'} size={18} />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </nav>
        )}
      </div>
    );
  }
  var interior = (
    <div className={'kms-settings'}>
      <nav className={'kms-settings__nav'} aria-label={'Разделы настроек'}>
        {sections.map(function (section, index) {
          return (
            <div key={section.label || index} className={'kms-settings__group'}>
              {section.label ? <p>{section.label}</p> : null}
              <ul>
                {section.items.map(function (item) {
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href || '#'}
                        aria-current={props.active === item.id ? 'page' : undefined}
                        onClick={
                          props.onNavigate
                            ? function (event) {
                                if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                                event.preventDefault();
                                props.onNavigate!(item.id);
                              }
                            : undefined
                        }
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>
      <section
        ref={props.sectionRef}
        tabIndex={props.sectionRef ? -1 : undefined}
        className={'kms-settings__content'}
        aria-label={props.sectionLabel}
      >
        {props.children}
      </section>
    </div>
  );
  if (props.background) {
    return h(
      'div',
      { className: 'kms-settings__background', inert: inertAttribute(true), 'aria-hidden': true },
      <p className={'kms-dialog__title'}>{props.title || 'Настройки'}</p>,
      interior,
    );
  }
  return (
    <Dialog
      title={props.title || 'Настройки'}
      width={880}
      modal={props.modal}
      scrim={props.scrim}
      placement={props.placement}
      onOpenChange={
        props.onClose
          ? function (open: boolean) {
              if (!open) props.onClose!();
            }
          : undefined
      }
      style={{ boxSizing: 'border-box', maxHeight: 'calc(100vh - 48px)', overflow: 'auto' }}
    >
      {interior}
    </Dialog>
  );
}
