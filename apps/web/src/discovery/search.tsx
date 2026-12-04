import { useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { useRouter } from '@tanstack/react-router';
import { resultType, type SearchHit, type Workspace } from '@kms/contracts';
import { Button, EmptyState, Icon, Notice, SearchResult } from '@kms/ui';
import { address } from '../scenarios';
import { recordingPath } from '../files/api';
import { materialPath } from '../workspace/home';
import { copy } from './copy';
import { pdfPath, resultsAnchor, searchAddress, type SearchState } from './location';
import { forgetSearch, rememberSearch, takeSearch, useSearchRun } from './search-run';

const types = [undefined, ...resultType.options];
const icons = ['', 'page', 'database', 'pdf', 'audio', 'board', 'externalLink'];

function marked(excerpt: string, match?: string) {
  const index = match ? excerpt.toLocaleLowerCase().indexOf(match.toLocaleLowerCase()) : -1;
  if (index < 0 || !match) return [excerpt];
  const end = index + match.length;
  return [excerpt.slice(0, index), { mark: excerpt.slice(index, end) }, excerpt.slice(end)];
}

export function SearchSettings({
  member,
  workspace,
  state,
  settings,
  language,
}: {
  member: string;
  workspace: Workspace;
  state: SearchState;
  settings: string;
  language: 'ru' | 'en';
}) {
  const text = copy[language];
  const ai = settings === 'ai';
  const key = 'kms-search-notice:' + member + ':' + workspace.id;
  const [hidden, setHidden] = useState(!!localStorage.getItem(key));
  const [saved, setSaved] = useState(false);
  return (
    <section className="material-view">
      <h2>{ai ? text.aiSettings : text.workspaceSettings}</h2>
      {workspace.role === 'owner' &&
        (ai ? (
          <form
            className="form-stack"
            onSubmit={(event) => {
              event.preventDefault();
              const key = String(new FormData(event.currentTarget).get('key') ?? '').trim();
              if (!key) return;
              localStorage.setItem('kms-demo-ai:' + member, 'connected');
              event.currentTarget.reset();
              setSaved(true);
            }}
          >
            <label className="discovery-key">
              {text.key}
              <input type="password" name="key" required autoComplete="off" />
            </label>
            <div className="kms-actions">
              <Button type="submit">{text.save}</Button>
            </div>
            {saved && <p role="status">{text.saved}</p>}
          </form>
        ) : (
          <label>
            <input
              type="checkbox"
              checked={!hidden}
              onChange={(event) => {
                if (event.target.checked) localStorage.removeItem(key);
                else localStorage.setItem(key, 'hidden');
                setHidden(!event.target.checked);
              }}
            />{' '}
            {text.show}
          </label>
        ))}
      <div className="kms-actions">
        <Button href={searchAddress(workspace.id, state)} variant="secondary">
          {text.back}
        </Button>
      </div>
    </section>
  );
}

export function WorkspaceSearch({
  workspace,
  member,
  state,
  language,
  onSubmit,
}: {
  workspace: Workspace;
  member: string;
  state: SearchState;
  language: 'ru' | 'en';
  onSubmit: (q: string) => void;
}) {
  const router = useRouter();
  const text = copy[language];
  const returnUrl = searchAddress(workspace.id, state);
  const returnKey = member + ':' + returnUrl;
  const [restore] = useState(() => takeSearch(returnKey));
  const [expanded, setExpanded] = useState(restore?.expanded ?? []);
  const list = useRef<HTMLOListElement>(null);
  const restored = useRef(false);
  const run = useSearchRun(workspace.id, state.q, restore?.results);
  const { results, loading } = run;
  const noticeKey = 'kms-search-notice:' + member + ':' + workspace.id;
  const [noticeHidden, hideNotice] = useState(() => !!localStorage.getItem(noticeKey));
  const local = results?.local.results ?? [];
  const references = results?.references ?? [];
  const tagged = (hits: SearchHit[]) => hits.filter((hit) => !state.tag || hit.tag === state.tag);
  const all = tagged([...local, ...references]);
  const orderedLocal = tagged(local).sort((a, b) => {
    const priority = Number(!!b.houseRule) - Number(!!a.houseRule);
    if (priority || !state.sort) return priority;
    if (state.sort === 'source') return (a.source ?? '').localeCompare(b.source ?? '', language);
    return a.title.localeCompare(b.title, language);
  });
  const visible = [...orderedLocal, ...tagged(references)].filter(
    (hit) => !state.type || hit.type === state.type,
  );
  const editor = workspace.role === 'owner';
  const ai = results?.local.ai;
  const ready = results?.q === state.q;

  useLayoutEffect(() => {
    if (!restore || !results || restored.current || !list.current) return;
    restored.current = true;
    forgetSearch(returnKey);
    const row = Array.from(list.current.children).find(
      (item) => (item as HTMLElement).dataset.hit === restore.result,
    );
    row?.querySelectorAll<HTMLAnchorElement>('a')[restore.action]?.focus({ preventScroll: true });
    window.scrollTo(0, restore.scroll);
  }, [restore, results, returnKey]);

  function change(next: SearchState) {
    router.history.push(searchAddress(workspace.id, next));
  }

  function destination(hit: SearchHit) {
    if (hit.url) return hit.url;
    if (hit.uploadedFile) return hit.uploadedFile.kind === 'audio'
      ? address(recordingPath(workspace.id, hit.id))
      : address(materialPath(workspace.id, 'files'), { file: hit.id });
    if (hit.type === 'pdf')
      return address(pdfPath(workspace.id, hit.id), {
        page: String(hit.page ?? 1),
        from: returnUrl,
        ...(hit.mark ? { mark: hit.mark } : {}),
      });
    return address(materialPath(workspace.id, hit.id), { from: returnUrl }) + '#material-passage';
  }

  function openResult(event: MouseEvent<HTMLLIElement>, key: string) {
    const target =
      event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]');
    if (
      !target ||
      event.defaultPrevented ||
      target.target ||
      target.origin !== location.origin ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (!results) return;
    event.preventDefault();
    rememberSearch(returnKey, {
      results,
      expanded,
      result: key,
      action: Array.from(event.currentTarget.querySelectorAll('a')).indexOf(target),
      scroll: window.scrollY,
    });
    router.history.push(target.pathname + target.search + target.hash);
  }

  if (run.accessLost) {
    forgetSearch(returnKey);
    return (
      <section id={resultsAnchor} tabIndex={-1}>
        <EmptyState title={text.unavailable} />
      </section>
    );
  }

  return (
    <section
      id={resultsAnchor}
      tabIndex={-1}
      className="discovery-results"
      aria-label={text.results}
    >
      <div className="discovery-summary">
        <div aria-hidden="true">
          {results && text.count(all.length, results.q)}
          {results &&
            visible.length !== all.length &&
            ' · ' + text.shown(visible.length, all.length)}
        </div>
        <span className="kms-vh" role="status" aria-atomic="true">
          {results && text.count(results.local.results.length, results.q)}
        </span>
        <label>
          <span className="kms-vh">{text.sort}</span>
          <select
            value={state.sort ?? ''}
            onChange={(event) => change({ ...state, sort: event.target.value || undefined })}
          >
            <option value="">{text.relevance}</option>
            <option value="title">{text.byTitle}</option>
            <option value="source">{text.bySource}</option>
          </select>
        </label>
      </div>
      <div className="kms-filters" role="group" aria-label={text.results}>
        {types.map((type, index) => {
          const count = type ? all.filter((hit) => hit.type === type).length : all.length;
          const active = state.type === type;
          return (
            <button
              key={type ?? 'all'}
              type="button"
              className={'kms-chip' + (active ? ' kms-chip--active' : '')}
              aria-pressed={active}
              disabled={!count && !active && !!type}
              onClick={() => change({ ...state, type: active ? undefined : type })}
            >
              {icons[index] && <Icon name={icons[index]} size={15} />}
              {text.types[index]} <span className="kms-chip__count">{count}</span>
            </button>
          );
        })}
        <label className="discovery-tags">
          <span className="kms-vh">{text.tags}</span>
          <select
            value={state.tag ?? ''}
            onChange={(event) => change({ ...state, tag: event.target.value || undefined })}
          >
            <option value="">{text.tags}</option>
            <option value="rules">{text.rules}</option>
            <option value="travel">{text.travel}</option>
          </select>
        </label>
        {(state.type || state.tag) && (
          <Button
            variant="text"
            icon="close"
            onClick={() => change({ ...state, type: undefined, tag: undefined })}
          >
            {text.clear}
          </Button>
        )}
      </div>
      {editor && ai && ai !== 'available' && (
        <Notice tone="warning" title={text.ai}>
          <Button variant="text" href={searchAddress(workspace.id, state, 'ai')}>
            {text.connect}
          </Button>
        </Notice>
      )}
      {results?.local.references === false &&
        editor &&
        !noticeHidden &&
        workspace.template === 'ttrpg' && (
          <Notice tone="warning" title={text.unconfigured}>
            <div className="kms-actions">
              <Button variant="text" href={searchAddress(workspace.id, state, 'references')}>
                {text.settings}
              </Button>
              <Button
                variant="text"
                onClick={() => {
                  localStorage.setItem(noticeKey, 'hidden');
                  hideNotice(true);
                }}
              >
                {text.hide}
              </Button>
            </div>
          </Notice>
        )}
      {results?.referenceStatus === 'failed' && (
        <Notice tone="warning" title={text.down}>
          <Button variant="text" onClick={() => void run.retryReference()} disabled={run.retrying}>
            {run.retrying ? text.retrying : text.retry}
          </Button>
          {results.lastAttempt && (
            <p>
              {text.attempted} {new Date(results.lastAttempt).toLocaleTimeString(language)}
            </p>
          )}
        </Notice>
      )}
      {run.error && (
        <Notice tone="warning" title={text.unavailable}>
          <Button variant="text" onClick={run.rerun}>
            {text.retry}
          </Button>
        </Notice>
      )}
      {(loading === 'skeleton' || loading === 'slow') && (
        <div data-search-loading className="discovery-loading">
          <p role="status">{text.searching(state.q, workspace.name)}</p>
          <div className="discovery-skeleton" aria-hidden="true" />
          {loading === 'slow' && (
            <Notice title={text.long}>
              <Button
                onClick={() => {
                  run.cancel();
                  if (results)
                    router.history.replace(searchAddress(workspace.id, { ...state, q: results.q }));
                }}
              >
                {text.cancel}
              </Button>
            </Notice>
          )}
        </div>
      )}
      <p className="kms-vh" role="status">
        {run.appended > 0 ? text.added(run.appended) : ''}
      </p>
      {!loading && !state.q && <EmptyState title={text.enter} />}
      {!loading && ready && !visible.length && (
        <EmptyState
          title={text.empty}
          description={ai === 'available' ? text.meaning : text.spelling}
        >
          {results?.local.suggested && (
            <Button onClick={() => onSubmit(results.local.suggested!)}>
              {text.suggest(results.local.suggested)}
            </Button>
          )}
          {state.type && (
            <Button variant="text" onClick={() => change({ ...state, type: undefined })}>
              {text.all}
            </Button>
          )}
        </EmptyState>
      )}
      <ol
        className="kms-results"
        ref={list}
        aria-label={text.results}
        onKeyDown={(event) => {
          if (
            !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key) ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey
          )
            return;
          const titles = Array.from(
            event.currentTarget.querySelectorAll<HTMLAnchorElement>('.kms-result__title a'),
          );
          const row = (event.target as Element).closest('li[data-hit]');
          const index = titles.findIndex((title) => title.closest('li[data-hit]') === row);
          const next =
            event.key === 'Home'
              ? 0
              : event.key === 'End'
                ? titles.length - 1
                : Math.max(
                    0,
                    Math.min(titles.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1)),
                  );
          if (titles[next]) {
            event.preventDefault();
            titles[next].focus();
          }
        }}
      >
        {visible.map((hit) => {
          const key = hit.type + ':' + hit.id;
          const index = types.indexOf(hit.type);
          const external = hit.type === 'references';
          const house =
            address(materialPath(workspace.id, 'house-rules'), {
              from: returnUrl,
            }) + '#material-passage';
          return (
            <li key={key} data-hit={key} onClick={(event) => openResult(event, key)}>
              <SearchResult
                title={hit.title}
                type={text.types[index]}
                icon={icons[index]}
                lang={hit.lang}
                houseRule={hit.houseRule}
                service={external ? '5etools' : undefined}
                externalTab={external}
                href={destination(hit)}
                callNumber={hit.page ? 'PDF · ' + hit.page : undefined}
                source={hit.source ? [hit.source] : undefined}
                excerpt={marked(hit.excerpt, hit.mark)}
                match={hit.match}
                matchNote={hit.match === 'crossLanguage' ? text.cross : text.semantic}
                replaces={
                  hit.replaces && hit.replacement
                    ? {
                        text: hit.replaces,
                        href:
                          hit.replacement.kind === 'reference'
                            ? hit.replacement.target
                            : address(pdfPath(workspace.id, hit.replacement.target), {
                                page: String(hit.replacement.page ?? 1),
                                from: returnUrl,
                                mark: hit.replacement.mark,
                              }),
                        openLabel: text.original,
                      }
                    : undefined
                }
                replacedBy={hit.replacedBy ? { text: hit.replacedBy, href: house } : undefined}
                references={hit.replacedBy ? [{ text: hit.replacedBy, href: house }] : undefined}
                comments={hit.comments?.map((comment) => ({
                  ...comment,
                  visibility: comment.audience,
                }))}
                text={hit.text}
                expandedText={hit.type === 'pdf' ? hit.excerpt : undefined}
                expanded={expanded.includes(key)}
                onExpandedChange={(open) =>
                  setExpanded((current) =>
                    open ? [...current, key] : current.filter((entry) => entry !== key),
                  )
                }
                openLabel={external ? text.external + ' (' + text.newTab + ')' : text.open}
                labels={{
                  ...text,
                  references: text.refs,
                  replacedBy: (title) =>
                    text.replacedBy + (language === 'en' ? ' “' + title + '”' : ' «' + title + '»'),
                }}
              />
            </li>
          );
        })}
      </ol>
    </section>
  );
}
