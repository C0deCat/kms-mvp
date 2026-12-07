import { Field } from '../Field/index';
import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { FieldMappingProps } from '../types';

export function SkippedTable(props: {
  items?: FieldMappingProps['skipped'];
  title?: string;
  description?: string;
}) {
  var items = props.items || [];
  if (!items.length) return null;
  return (
    <section className={'kms-import__section'}>
      <h3 className={'kms-import__title'}>{props.title || 'Не будут перенесены'}</h3>
      {props.description ? <p className={'kms-import__desc'}>{props.description}</p> : null}
      <table className={'kms-import__table kms-import__table--skip'}>
        <thead>
          <tr>
            <th scope={'col'}>{'Объект в Notion'}</th>
            <th scope={'col'}>{'Причина'}</th>
          </tr>
        </thead>
        <tbody>
          {items.map(function (s, i) {
            return (
              <tr key={i}>
                <td>{s.item}</td>
                <td>{s.reason}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

// How each Notion database maps to KMS properties, and what the import will skip.
export function FieldMapping(props: FieldMappingProps) {
  return (
    <div className={'kms-import'}>
      {(props.databases || []).map(function (db, d) {
        return (
          <section key={d} className={'kms-import__section'}>
            <h3 className={'kms-import__title'}>
              <Icon name={'database'} size={18} />
              {db.name}
              {db.meta ? <span className={'kms-import__meta'}>{db.meta}</span> : null}
            </h3>
            <table className={'kms-import__table kms-import__table--map'}>
              <thead>
                <tr>
                  <th scope={'col'}>{'Поле в Notion'}</th>
                  <th scope={'col'}>{'Тип'}</th>
                  <th scope={'col'}>{'Свойство в KMS'}</th>
                </tr>
              </thead>
              <tbody>
                {(db.rows || []).map(function (r, i) {
                  return (
                    <tr key={i}>
                      <th scope={'row'}>{r.field}</th>
                      <td>{r.type}</td>
                      <td>
                        {r.options ? (
                          <Field
                            kind={'select'}
                            label={'Свойство для «' + r.field + '»'}
                            hideLabel={true}
                            value={r.value}
                            options={r.options}
                            hint={r.hint}
                            controlled={!!props.onChange}
                            onChange={
                              props.onChange
                                ? function (event) {
                                    props.onChange!(d, i, event.target.value);
                                  }
                                : undefined
                            }
                          />
                        ) : (
                          <span className={'kms-import__fixed'}>
                            {r.value}
                            {r.hint ? <span className={'kms-import__meta'}>{r.hint}</span> : null}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        );
      })}
      <SkippedTable
        items={props.skipped}
        title={props.skippedTitle}
        description={props.skippedDescription}
      />
    </div>
  );
}
