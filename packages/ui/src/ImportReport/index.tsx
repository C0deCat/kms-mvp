import { SkippedTable } from '../FieldMapping/index';
import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { ImportReportProps } from '../types';

// What an import created, where to check it, and what it skipped.
export function ImportReport(props: ImportReportProps) {
  return (
    <div className={'kms-import'}>
      <section className={'kms-import__section'}>
        <p className={'kms-import__done'} role={'status'}>
          <Icon name={'check'} size={18} strokeWidth={2} />
          {props.summary}
        </p>
        <h3 className={'kms-import__title'}>{props.checksTitle || 'Что проверить'}</h3>
        <ul className={'kms-import__checks'}>
          {(props.checks || []).map(function (c, i) {
            return (
              <li key={i}>
                <span>
                  {c.label}
                  {c.description ? (
                    <span className={'kms-import__meta'}>{c.description}</span>
                  ) : null}
                </span>
                <a href={c.href || '#'} className={'kms-import__open'}>
                  <Icon name={c.icon || 'page'} size={15} />
                  {c.link}
                </a>
              </li>
            );
          })}
        </ul>
      </section>
      <SkippedTable items={props.skipped} title={props.skippedTitle || 'Не перенесено'} />
    </div>
  );
}
