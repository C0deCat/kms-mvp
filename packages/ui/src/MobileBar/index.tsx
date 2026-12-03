import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { MobileBarProps } from '../types';

// The phone top bar (ADR 0053). With `title` it is a nested screen: back, title, up to two actions and «Ещё».
// Without it, it is the root bar: the sidebar drawer, the workspace name and search.
export function MobileBar(props: MobileBarProps) {
  function btn(
    icon: string | undefined,
    label: string,
    extra?: { href?: string; [name: string]: unknown },
  ) {
    var href = extra && extra.href;
    return h(
      href ? 'a' : 'button',
      Object.assign(
        {
          type: href ? undefined : 'button',
          className: 'kms-mobilebar__btn',
          'aria-label': label,
          title: label,
        },
        extra,
      ),
      <Icon name={icon ?? 'page'} size={22} />,
    );
  }
  if (props.title) {
    var back =
      props.back === false ? null : props.backHref ? (
        <a
          className={'kms-mobilebar__btn'}
          href={props.backHref}
          aria-label={props.backLabel || 'Назад'}
          title={props.backLabel || 'Назад'}
        >
          <Icon name={props.backIcon || 'chevronLeft'} size={22} />
        </a>
      ) : (
        btn(props.backIcon || 'chevronLeft', props.backLabel || 'Назад')
      );
    return (
      <header
        className={cx(
          'kms-mobilebar',
          'kms-mobilebar--nested',
          props.light && 'kms-mobilebar--light',
        )}
      >
        {back}
        <span className={'kms-mobilebar__heading'}>
          {h(
            props.titleHeading ? 'h1' : 'span',
            { className: 'kms-mobilebar__title' },
            props.title,
          )}
          {props.subtitle ? (
            <span className={'kms-mobilebar__subtitle'}>{props.subtitle}</span>
          ) : null}
        </span>
        {(props.actions || []).slice(0, 2).map(function (a, i) {
          var extra = {
            key: i,
            href: a.href,
            'aria-pressed': a.pressed === undefined ? undefined : String(!!a.pressed),
            'aria-haspopup': a.popup ? 'dialog' : undefined,
            'aria-expanded': a.expanded === undefined ? undefined : String(!!a.expanded),
          };
          return a.text
            ? h(
                a.href ? 'a' : 'button',
                Object.assign(
                  { type: a.href ? undefined : 'button', className: 'kms-mobilebar__text' },
                  extra,
                ),
                a.label,
              )
            : btn(a.icon, a.label, extra);
        })}
        {props.more === false
          ? null
          : btn('dots', props.moreLabel || 'Ещё', {
              'aria-haspopup': 'menu',
              'aria-expanded': props.moreOpen ? 'true' : 'false',
            })}
      </header>
    );
  }
  return (
    <header className={'kms-mobilebar'}>
      {btn('menu', 'Открыть боковую панель', {
        href: props.drawerHref,
        'aria-expanded': props.drawerOpen ? 'true' : 'false',
        'aria-haspopup': 'dialog',
      })}
      {props.switcher ? (
        <button
          type={'button'}
          className={'kms-mobilebar__heading kms-mobilebar__switcher'}
          aria-haspopup={'dialog'}
          aria-expanded={props.switcherOpen ? 'true' : 'false'}
        >
          <span className={'kms-mobilebar__title'}>
            {props.workspace}
            <span className={'kms-vh'}>{' (сменить пространство)'}</span>
          </span>
          <Icon
            name={props.switcherOpen ? 'chevronUp' : 'chevronDown'}
            size={18}
            strokeWidth={1.8}
          />
        </button>
      ) : (
        <span className={'kms-mobilebar__heading'}>
          <span className={'kms-mobilebar__title'}>{props.workspace}</span>
        </span>
      )}
      {props.search === false ? null : btn('search', 'Поиск в пространстве')}
    </header>
  );
}
