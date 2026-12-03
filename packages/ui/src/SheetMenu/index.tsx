import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { SheetMenuProps } from '../types';

// A list of actions inside a BottomSheet: rows of at least 52 px with an icon, a label and an optional hint.
export function SheetMenu(props: SheetMenuProps) {
  // A menu with no icons at all (a list of values) drops the icon column.
  var plain = !(props.items || []).some(function (it) {
    return it.icon;
  });
  return (
    <ul
      className={cx('kms-sheetmenu', plain && 'kms-sheetmenu--plain')}
      role={'menu'}
      aria-label={props.label}
    >
      {(props.items || []).map(function (it, i) {
        if (it.separator) return <li key={i} role={'separator'} className={'kms-sheetmenu__sep'} />;
        if (it.heading)
          return (
            <li key={i} role={'presentation'} className={'kms-sheetmenu__heading'}>
              {it.heading}
            </li>
          );
        return (
          <li key={i} role={'none'}>
            {h(
              it.href ? 'a' : 'button',
              {
                type: it.href ? undefined : 'button',
                href: it.href,
                role: it.checked === undefined ? 'menuitem' : 'menuitemradio',
                'aria-checked': it.checked === undefined ? undefined : String(!!it.checked),
                'aria-disabled': it.unavailable ? 'true' : undefined,
                className: cx(
                  'kms-sheetmenu__item',
                  it.danger && 'kms-sheetmenu__item--danger',
                  it.unavailable && 'kms-sheetmenu__item--unavailable',
                ),
              },
              it.icon ? (
                <Icon name={it.icon} size={20} />
              ) : plain ? null : (
                <span aria-hidden={'true'} />
              ),
              <span className={'kms-sheetmenu__text'}>
                <span className={'kms-sheetmenu__label'}>{it.label}</span>
                {it.hint ? <span className={'kms-sheetmenu__hint'}>{it.hint}</span> : null}
              </span>,
              it.checked ? (
                <Icon name={'check'} size={18} />
              ) : it.chevron ? (
                <Icon name={'chevronRight'} size={18} />
              ) : it.meta ? (
                <span className={'kms-sheetmenu__meta'}>{it.meta}</span>
              ) : (
                <span />
              ),
            )}
          </li>
        );
      })}
    </ul>
  );
}
