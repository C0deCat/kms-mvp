import { FileAccess } from '../FileAccess/index';
import { FileState } from '../FileState/index';
import { Icon } from '../Icon/index';
import { RelationChip } from '../RelationChip/index';
import { cx, h } from '../lib/react';
import type { FileTableProps } from '../types';

export function PhoneFileList(props: FileTableProps) {
  var rows = props.rows || [];
  return (
    <div className={'kms-files kms-files--phone'}>
      <ul className={'kms-filelist'} aria-label={props.caption || 'Файлы'}>
        {rows.map(function (r, i) {
          return (
            <li key={i}>
              <a
                href={r.href || '#'}
                className={'kms-filelist__name'}
                aria-current={r.selected ? 'true' : undefined}
              >
                <Icon name={r.icon || 'pdf'} size={20} strokeWidth={1.5} color={'var(--navy)'} />
                <span className={'kms-files__label'}>
                  {r.name}
                  {r.kind ? <span className={'kms-files__kind'}>{r.kind}</span> : null}
                </span>
                <Icon name={'chevronRight'} size={18} strokeWidth={1.5} />
                {r.state || r.access ? (
                  <span className={'kms-filelist__meta'}>
                    {r.state ? h(FileState, r.state) : null}
                    {r.access ? h(FileAccess, r.access) : null}
                  </span>
                ) : null}
              </a>
            </li>
          );
        })}
      </ul>
      {props.footer === false ? null : (
        <p className={'kms-filelist__count'}>
          {props.footer || 'Файлов ' + (props.count !== undefined ? props.count : rows.length)}
        </p>
      )}
    </div>
  );
}

export function FileTable(props: FileTableProps) {
  if (props.layout === 'phone') return h(PhoneFileList, props);
  var rows = props.rows || [];
  var compact = !!props.compact;
  return (
    <div className={'kms-tablewrap kms-files'}>
      <table
        className={cx('kms-table', 'kms-files__table', compact && 'kms-files__table--compact')}
      >
        <caption className={'kms-vh'}>{props.caption || 'Файлы'}</caption>
        <thead>
          <tr>
            {(compact
              ? ['Название', 'Текст', 'Доступ', 'Связанные страницы']
              : ['Название', 'Текст', 'Доступ', 'Связанные страницы', 'Размер', 'Изменён']
            ).map(function (c, i) {
              return (
                <th key={i} scope={'col'} className={i >= 4 ? 'kms-files__num' : undefined}>
                  {c}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map(function (r, i) {
            var links = r.links || [];
            return (
              <tr key={i} className={cx(r.selected && 'kms-files__row--selected')}>
                <td>
                  <a
                    href={r.href || '#'}
                    className={'kms-table__title kms-files__name'}
                    aria-current={r.selected ? 'true' : undefined}
                  >
                    <Icon
                      name={r.icon || 'pdf'}
                      size={18}
                      color={'var(--navy)'}
                      strokeWidth={1.5}
                    />
                    <span className={'kms-files__label'}>
                      {r.name}
                      {r.kind ? <span className={'kms-files__kind'}>{r.kind}</span> : null}
                    </span>
                  </a>
                </td>
                <td>
                  {r.state ? (
                    h(FileState, r.state)
                  ) : (
                    <span className={'kms-table__muted'}>{'—'}</span>
                  )}
                </td>
                <td>{r.access ? h(FileAccess, r.access) : null}</td>
                <td>
                  {links.length ? (
                    <span className={'kms-files__links'}>
                      <RelationChip href={links[0].href}>{links[0].text}</RelationChip>
                      {links.length > 1 ? (
                        <span
                          className={'kms-table__muted'}
                          title={links
                            .slice(1)
                            .map(function (link) {
                              return link.text;
                            })
                            .join(', ')}
                        >
                          {'+' + (links.length - 1)}
                        </span>
                      ) : null}
                    </span>
                  ) : (
                    <span className={'kms-table__muted'}>{'—'}</span>
                  )}
                </td>
                {compact ? null : <td className={'kms-files__num'}>{r.size || '—'}</td>}
                {compact ? null : (
                  <td className={'kms-files__num kms-table__muted'}>{r.updated || '—'}</td>
                )}
              </tr>
            );
          })}
        </tbody>
        {props.footer === false ? null : (
          <tfoot>
            <tr>
              <td colSpan={compact ? 4 : 6} className={'kms-table__count'}>
                {props.footer ||
                  'Файлов ' + (props.count !== undefined ? props.count : rows.length)}
              </td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
