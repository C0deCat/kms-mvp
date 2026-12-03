import { renderParts } from '../Breadcrumbs/index';
import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { Person } from '../Person/index';
import { cx, h } from '../lib/react';
import type { FragmentActionsProps } from '../types';

// Actions for a selected text fragment or scan region, the copied-reference confirmation, and fragment comments.
export function FragmentActions(props: FragmentActionsProps) {
  var region = props.kind === 'region';
  var comments = props.comments || [];
  return (
    <div className={'kms-fragment'}>
      <section className={'kms-fragment__group'} aria-labelledby={'kms-fr-sel'}>
        <h2 id={'kms-fr-sel'} className={'kms-pdf__label'}>
          {region ? 'Выделенная область' : 'Выделенный текст'}
        </h2>
        {props.copied ? (
          <div className={'kms-fragment__copied'} role={'status'}>
            <p className={'kms-fragment__ok'}>
              <Icon name={'check'} size={16} strokeWidth={2} />
              {'Ссылка на фрагмент скопирована'}
            </p>
            <p className={'kms-fragment__hint'}>
              {props.copiedHint ||
                'Вставьте её в страницу: появится цитата со ссылкой на источник.'}
            </p>
          </div>
        ) : null}
        {region && !props.composing ? (
          <p className={'kms-fragment__hint'}>
            {props.regionHint ||
              'С клавиатуры: стрелки двигают угол, Enter закрепляет его, Escape отменяет выделение.'}
          </p>
        ) : null}
        {props.composing ? null : (
          <div className={'kms-fragment__actions'}>
            {region ? (
              <Button variant={'secondary'} size={'sm'} icon={'layout'} href={props.adjustHref}>
                {'Изменить границы'}
              </Button>
            ) : null}
            <Button variant={'secondary'} size={'sm'} icon={'comment'} href={props.commentHref}>
              {'Комментировать'}
            </Button>
            <Button
              variant={props.copied ? 'secondary' : 'primary'}
              size={'sm'}
              icon={'copy'}
              href={props.copyHref}
            >
              {props.copied ? 'Скопировать снова' : 'Копировать ссылку на фрагмент'}
            </Button>
          </div>
        )}
        {props.children}
      </section>
      <section className={'kms-fragment__group'} aria-labelledby={'kms-fr-com'}>
        <h2 id={'kms-fr-com'} className={'kms-pdf__label'}>
          {'Комментарии к фрагменту'}
          <span className={'kms-fragment__count'}>{comments.length}</span>
        </h2>
        {comments.length ? (
          <ul className={'kms-fragment__comments'}>
            {comments.map(function (c, i) {
              return (
                <li key={i}>
                  <p className={'kms-fragment__who'}>
                    <Person name={c.author} size={20} />
                    <span
                      className={cx(
                        'kms-badge',
                        c.audience === 'group' ? 'kms-badge--group' : 'kms-badge--private',
                      )}
                    >
                      <Icon
                        name={c.audience === 'group' ? 'users' : 'lock'}
                        size={12}
                        strokeWidth={1.8}
                      />
                      {c.audience === 'group' ? 'Группе' : 'Только мне'}
                    </span>
                  </p>
                  <p className={'kms-fragment__text'}>{renderParts(c.text)}</p>
                  {c.link ? (
                    <a href={c.link.href || '#'} className={'kms-pagelink'}>
                      <Icon name={'page'} size={15} />
                      {c.link.text}
                    </a>
                  ) : null}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className={'kms-pdf__none'}>{'Комментариев пока нет.'}</p>
        )}
      </section>
    </div>
  );
}
