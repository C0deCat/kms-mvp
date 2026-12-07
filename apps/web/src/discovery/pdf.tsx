import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from '@tanstack/react-router';
import {
  fragmentComment,
  pdfDocument,
  type FragmentComment,
  type PdfDocument,
  type Workspace,
} from '@kms/contracts';
import { Button, EmptyState, Field, Icon, Notice, PageHeader, QuoteBlock } from '@kms/ui';
import { ApiError, request } from '../api';
import { address } from '../scenarios';
import { materialPath } from '../workspace/home';
import { homePath } from '../workspace/switcher';
import { safeLibraryReturn, pdfPath, safeSearchReturn } from './location';
import { forgetSearch } from './search-run';
import { PdfContents } from './pdf-contents';
import { formatPdfRegion, parsePdfRegion, PdfRegionPreview } from './pdf-region';
import { PdfSurface, usePdfFile, type Selection } from './pdf-surface';

function denied(error: unknown) {
  return (
    error instanceof ApiError &&
    ['unauthenticated', 'denied', 'revoked', 'missing'].includes(error.data.code)
  );
}

export function PdfScreen({
  workspace,
  book,
  page,
  mark,
  regionReference,
  from,
  member,
}: {
  workspace: Workspace;
  book: string;
  page: number;
  mark?: string;
  regionReference?: string;
  from?: string;
  member: string;
}) {
  const path =
    '/workspaces/' + encodeURIComponent(workspace.id) + '/pdf/' + encodeURIComponent(book);
  const previous = safeSearchReturn(from, workspace.id);
  const [metadata, setMetadata] = useState<PdfDocument>();
  const [status, setStatus] = useState<'waiting' | 'failed' | 'denied' | 'ready'>('waiting');
  const [attempt, setAttempt] = useState(0);
  const blocked = useRef(false);
  const generation = useRef(0);
  const loseAccess = useCallback(() => {
    blocked.current = true;
    if (previous) forgetSearch(member + ':' + previous);
    setMetadata(undefined);
    setStatus('denied');
  }, [member, previous]);
  const recordComment = useCallback((comment: FragmentComment) => {
    generation.current++;
    setMetadata((current) => current && { ...current, comments: [...current.comments, comment] });
  }, []);

  useEffect(() => {
    let active: AbortController | undefined;
    function refresh() {
      if (blocked.current) return;
      active?.abort();
      const controller = new AbortController();
      const version = generation.current;
      active = controller;
      void request(path, pdfDocument, { signal: controller.signal })
        .then((next) => {
          if (controller.signal.aborted || blocked.current) return;
          if (generation.current === version) setMetadata(next);
          setStatus('ready');
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted) return;
          if (denied(error)) loseAccess();
          else {
            setMetadata(undefined);
            setStatus('failed');
          }
        });
    }
    refresh();
    window.addEventListener('focus', refresh);
    const timer = window.setInterval(refresh, 3000);
    return () => {
      active?.abort();
      window.removeEventListener('focus', refresh);
      window.clearInterval(timer);
    };
  }, [attempt, loseAccess, path]);

  const router = useRouter();
  const library =
    safeLibraryReturn(from, workspace.id) ?? address(materialPath(workspace.id, 'files'));
  const query = previous && new URL(previous, location.origin).searchParams.get('q');
  const back = (
    <div>
      <Button
        href={previous ?? library}
        icon="chevronLeft"
        variant="secondary"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          router.history.push(previous ?? library);
        }}
      >
        {query ? 'К результатам «' + query + '»' : 'К файлам'}
      </Button>
    </div>
  );

  return (
    <section className="reader">
      {status === 'denied' && (
        <>
          <EmptyState title="Материал недоступен" />
          {back}
        </>
      )}
      {status === 'failed' && (
        <Notice tone="warning" title="Не удалось открыть документ">
          <Button onClick={() => setAttempt((count) => count + 1)}>Повторить</Button>
        </Notice>
      )}
      {status === 'waiting' && <p role="status">Открываем документ…</p>}
      {status === 'ready' && metadata && (
        <>
          <PageHeader
            title={metadata.title}
            breadcrumbs={[
              { text: workspace.name, href: address(homePath(workspace.id)) },
              { text: 'Файлы', href: library },
              { text: metadata.title },
            ]}
            meta={['PDF', metadata.pages + ' стр.']}
          />
          {back}
          <PdfReader
            path={path}
            route={pdfPath(workspace.id, book)}
            member={member}
            book={metadata}
            page={Math.max(1, Math.min(page, metadata.pages))}
            mark={mark}
            regionReference={regionReference}
            from={previous}
            onDenied={loseAccess}
            recordComment={recordComment}
          />
        </>
      )}
    </section>
  );
}

function PdfReader({
  path,
  route,
  member,
  book,
  page,
  mark,
  regionReference,
  from,
  onDenied,
  recordComment,
}: {
  path: string;
  route: string;
  member: string;
  book: PdfDocument;
  page: number;
  mark?: string;
  regionReference?: string;
  from?: string;
  onDenied: () => void;
  recordComment: (comment: FragmentComment) => void;
}) {
  const router = useRouter();
  const [fileAttempt, setFileAttempt] = useState(0);
  const { file, failed } = usePdfFile(path, onDenied, fileAttempt);
  const [sourcePage] = useState(page);
  const [readyPage, setReadyPage] = useState<number>();
  const onPageReady = useCallback(() => setReadyPage(page), [page]);
  const [mode, setMode] = useState<Selection['kind']>('text');
  const [selection, setSelection] = useState<Selection>();
  const [draftPage, setDraftPage] = useState(String(page));
  const [pageError, setPageError] = useState(false);
  const [zoom, setZoom] = useState('fit');
  const pinKey = 'kms-pdf-pin:' + member;
  const [pinned, setPinned] = useState(() => localStorage.getItem(pinKey) === 'true');
  const [overlay, setOverlay] = useState(false);
  const [treeFocus, setTreeFocus] = useState(0);
  const toggle = useRef<HTMLButtonElement>(null);
  const region = useRef<HTMLButtonElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const skipFocus = useRef(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const sideContents = pinned && !selection;
  const showOverlay = overlay && !sideContents;

  useEffect(() => {
    setDraftPage(String(page));
    setPageError(false);
    const referenced = parsePdfRegion(regionReference);
    if (referenced) {
      setMode('region');
      setSelection({
        kind: 'region',
        fragment: formatPdfRegion(referenced),
        region: referenced,
      });
    } else setSelection(undefined);
  }, [page, regionReference]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  function go(target: number) {
    if (!Number.isSafeInteger(target) || target < 1 || target > book.pages) {
      setDraftPage(String(page));
      setPageError(true);
      return;
    }
    setPageError(false);
    setDraftPage(String(target));
    if (target === page) return;
    router.history.replace(
      address(route, {
        page: String(target),
        ...(from ? { from } : {}),
        ...(mark ? { mark } : {}),
      }),
    );
  }

  function open() {
    window.clearTimeout(closeTimer.current);
    setOverlay(true);
  }

  function close(restore = true) {
    window.clearTimeout(closeTimer.current);
    setOverlay(false);
    if (restore && document.activeElement !== toggle.current) {
      skipFocus.current = true;
      toggle.current?.focus({ preventScroll: true });
      skipFocus.current = false;
    }
  }

  function delayedClose() {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      if (showOverlay)
        close(document.getElementById('prototype-pdf-toc')?.contains(document.activeElement));
    }, 250);
  }

  function updateSelection(next?: Selection) {
    if (next && pinned && !selection) setOverlay(true);
    if (!next && pinned) setOverlay(false);
    setSelection(next);
  }

  function selectText() {
    if (mode === 'region') {
      setMode('text');
      updateSelection();
      return;
    }
    const text =
      surface.current?.querySelector('mark')?.textContent ??
      surface.current?.querySelector('.pdf-text-line')?.textContent;
    if (text) updateSelection({ kind: 'text', fragment: text });
  }

  const contents = (
    <PdfContents
      key={page}
      entries={book.toc}
      page={page}
      pinned={pinned}
      overlay={showOverlay}
      focus={treeFocus}
      navigate={(target) => {
        go(target);
        if (showOverlay) close();
      }}
      pin={() => {
        localStorage.setItem(pinKey, String(!pinned));
        setPinned(!pinned);
        setOverlay(pinned || !!selection);
        if (!pinned && !selection) requestAnimationFrame(() => setTreeFocus((count) => count + 1));
      }}
      close={() => close()}
      pointerEnter={open}
      pointerLeave={delayedClose}
      focusLeave={(next) => {
        if (showOverlay && next !== toggle.current) close();
      }}
    />
  );

  return (
    <div
      className={'kms-pdf reader-view' + (sideContents || selection ? ' kms-pdf--side' : '')}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || event.defaultPrevented) return;
        if (showOverlay) close();
        else if (selection) setSelection(undefined);
      }}
    >
      <div className="kms-pdf__toolbar" role="group" aria-label="Просмотр документа">
        <form
          className="kms-pdf__pages"
          onSubmit={(event) => {
            event.preventDefault();
            go(Number(draftPage));
          }}
          noValidate
        >
          <Button
            variant="secondary"
            size="sm"
            iconOnly
            icon="chevronLeft"
            ariaLabel="Предыдущая страница"
            disabled={page <= 1}
            onClick={() => go(page - 1)}
          />
          <label className="reader-page">
            <span className="kms-vh">Страница</span>
            <input
              type="number"
              value={draftPage}
              min={1}
              max={book.pages}
              onChange={(event) => setDraftPage(event.target.value)}
            />
            <span>из {book.pages}</span>
          </label>
          <Button
            variant="secondary"
            size="sm"
            iconOnly
            icon="chevronRight"
            ariaLabel="Следующая страница"
            disabled={page >= book.pages}
            onClick={() => go(page + 1)}
          />
        </form>
        <label>
          <span className="kms-vh">Масштаб</span>
          <select value={zoom} onChange={(event) => setZoom(event.target.value)}>
            <option value="fit">По ширине</option>
            <option value="page">Страница целиком</option>
            <option value="100">100 %</option>
          </select>
        </label>
        <Button variant="text" icon="text" disabled={readyPage !== page} onClick={selectText}>
          Выделить текст
        </Button>
        <button
          type="button"
          className="kms-btn kms-btn--text"
          aria-pressed={mode === 'region'}
          onClick={() => {
            setMode('region');
            if (selection?.kind === 'text') updateSelection();
            requestAnimationFrame(() => region.current?.focus({ preventScroll: true }));
          }}
        >
          <Icon name="layout" size={16} />
          Выделить область
        </button>
        <span className="kms-pdf__spacer" />
        <button
          type="button"
          className="kms-btn kms-btn--secondary kms-btn--sm kms-pdf__toctoggle"
          ref={toggle}
          aria-expanded={showOverlay || sideContents}
          aria-controls={showOverlay || sideContents ? 'prototype-pdf-toc' : undefined}
          onPointerEnter={open}
          onPointerLeave={delayedClose}
          onFocus={() => {
            if (!skipFocus.current) open();
          }}
          onBlur={(event) => {
            if (
              showOverlay &&
              !document.getElementById('prototype-pdf-toc')?.contains(event.relatedTarget)
            )
              close(false);
          }}
          onClick={() => {
            open();
            setTreeFocus((count) => count + 1);
          }}
        >
          <Icon name="list" size={16} />
          Оглавление
        </button>
      </div>
      {pageError && <p role="status">Введите номер от 1 до {book.pages}</p>}
      <div className="kms-pdf__body">
        <div className="kms-pdf__stage">
          <div ref={surface}>
            {failed && (
              <Notice tone="warning" title="Не удалось загрузить файл">
                <Button onClick={() => setFileAttempt((count) => count + 1)}>Повторить</Button>
              </Notice>
            )}
            {!file && !failed && <p role="status">Загружаем PDF…</p>}
            {file && (
              <PdfSurface
                key={page + ':' + fileAttempt}
                file={file}
                page={page}
                zoom={zoom}
                mark={page === sourcePage ? mark : undefined}
                mode={mode}
                selection={selection}
                select={updateSelection}
                regionRef={region}
                searchEntry={!!from && sourcePage === page}
                onReady={onPageReady}
              />
            )}
          </div>
          {!sideContents && (
            <span
              className="kms-pdf__edge"
              aria-hidden="true"
              onPointerEnter={open}
              onPointerLeave={delayedClose}
            />
          )}
          {showOverlay && contents}
        </div>
        {sideContents && <aside className="kms-pdf__side">{contents}</aside>}
        {selection && (
          <aside className="kms-pdf__side">
            <FragmentPanel
              key={page + ':' + selection.fragment}
              selection={selection}
              title={book.title}
              page={page}
              path={path}
              route={route}
              comments={book.comments.filter(
                (comment) =>
                  comment.page === page &&
                  (comment.fragment === selection.fragment ||
                    (selection.kind === 'text' &&
                      comment.fragment.toLowerCase().startsWith(selection.fragment.toLowerCase()))),
              )}
              onDenied={onDenied}
              recordComment={recordComment}
              clear={() => {
                updateSelection();
                window.getSelection()?.removeAllRanges();
              }}
            />
          </aside>
        )}
      </div>
    </div>
  );
}

function FragmentPanel({
  selection,
  title,
  page,
  path,
  route,
  comments,
  clear,
  onDenied,
  recordComment,
}: {
  selection: Selection;
  title: string;
  page: number;
  path: string;
  route: string;
  comments: FragmentComment[];
  clear: () => void;
  onDenied: () => void;
  recordComment: (comment: FragmentComment) => void;
}) {
  const [draft, setDraft] = useState<{
    id: string;
    text: string;
    audience: FragmentComment['audience'];
  }>();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState<'yes' | 'failed'>();
  const panel = useRef<HTMLDivElement>(null);
  const sending = useRef<AbortController | undefined>(undefined);

  useEffect(() => () => sending.current?.abort(), []);

  function finish() {
    setDraft(undefined);
    setFailed(false);
    requestAnimationFrame(() =>
      panel.current?.querySelector<HTMLButtonElement>('[data-comment]')?.focus(),
    );
  }

  async function submit() {
    if (!draft?.text.trim() || sending.current) return;
    const controller = new AbortController();
    sending.current = controller;
    setPending(true);
    setFailed(false);
    try {
      const added = await request(path + '/comments', fragmentComment, {
        method: 'POST',
        body: { ...draft, page, fragment: selection.fragment },
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      recordComment(added);
      finish();
    } catch (error) {
      if (controller.signal.aborted) return;
      if (denied(error)) onDenied();
      else setFailed(true);
    } finally {
      if (!controller.signal.aborted) {
        sending.current = undefined;
        setPending(false);
      }
    }
  }

  const reference = new URL(route, location.origin);
  reference.searchParams.set('page', String(page));
  if (selection.kind === 'text') reference.searchParams.set('mark', selection.fragment);
  else reference.searchParams.set('region', formatPdfRegion(selection.region));

  async function copyFragment() {
    setCopied(undefined);
    try {
      await navigator.clipboard.writeText(reference.href);
      setCopied('yes');
    } catch {
      setCopied('failed');
    }
  }

  return (
    <div className="kms-pdf__side" ref={panel}>
      <section className="kms-fragment__group">
        <h2 className="kms-pdf__label">
          {selection.kind === 'text' ? 'Выделенный текст' : 'Выделенная область'}
        </h2>
        {selection.kind === 'text' && copied !== 'yes' && (
          <p className="kms-fragment__hint">{selection.fragment}</p>
        )}
        {copied === 'yes' && (
          <div className="kms-fragment__copied" role="status">
            <p className="kms-fragment__ok">
              <Icon name="check" size={16} strokeWidth={2} />
              Ссылка на фрагмент скопирована
            </p>
            <p className="kms-fragment__hint">
              Вставьте её в страницу: появится цитата со ссылкой на источник.
            </p>
          </div>
        )}
        {copied === 'failed' && <p role="status">Не удалось скопировать ссылку</p>}
        {!draft ? (
          <div className="kms-fragment__actions">
            <button
              className="kms-btn kms-btn--secondary kms-btn--sm"
              data-comment
              onClick={() =>
                setDraft({
                  id: crypto.randomUUID(),
                  text: '',
                  audience: 'private',
                })
              }
            >
              <Icon name="comment" size={16} />
              Комментировать
            </button>
            <Button
              variant={copied === 'yes' ? 'secondary' : 'primary'}
              icon="copy"
              size="sm"
              onClick={() => void copyFragment()}
            >
              {copied === 'yes' ? 'Скопировать снова' : 'Копировать ссылку на фрагмент'}
            </Button>
            <Button variant="text" size="sm" onClick={clear}>
              Снять выделение
            </Button>
          </div>
        ) : (
          <form
            className="form-stack"
            onSubmit={(event) => {
              event.preventDefault();
              void submit();
            }}
          >
            <Field
              kind="textarea"
              label="Комментарий"
              value={draft.text}
              controlled
              rows={4}
              onChange={(event) => setDraft({ ...draft, text: event.target.value })}
            />
            <label className="reader-audience">
              Кому видно{' '}
              <select
                value={draft.audience}
                disabled={pending}
                onChange={(event) =>
                  setDraft({
                    ...draft,
                    audience: event.target.value === 'group' ? 'group' : 'private',
                  })
                }
              >
                <option value="private">Только мне</option>
                <option value="group">Группе</option>
              </select>
            </label>
            {failed && <Notice tone="warning" title="Не удалось отправить комментарий" />}
            <div className="kms-actions">
              <Button size="sm" type="submit" disabled={pending || !draft.text.trim()}>
                {failed ? 'Повторить' : 'Отправить'}
              </Button>
              <Button size="sm" variant="secondary" disabled={pending} onClick={finish}>
                Отменить
              </Button>
            </div>
          </form>
        )}
        {copied === 'yes' && (
          <>
            <p className="kms-fragment__hint">
              Так цитата появится на странице. Роль «Заменяет» мастер назначает в редакторе.
            </p>
            {selection.kind === 'region' && <PdfRegionPreview region={selection.region} />}
            <QuoteBlock
              excerpt={selection.kind === 'text' ? selection.fragment : 'Выделенная область'}
              source={{ kind: 'pdf', file: title, page, href: reference.href }}
            />
          </>
        )}
      </section>
      <section className="kms-fragment__group">
        <h2 className="kms-pdf__label">
          Комментарии к фрагменту <span className="kms-fragment__count">{comments.length}</span>
        </h2>
        {comments.length ? (
          <ul className="kms-fragment__comments">
            {comments.map((comment) => (
              <li key={comment.id}>
                <p className="kms-fragment__who">
                  {comment.author}{' '}
                  <span className="kms-badge">
                    {comment.audience === 'group' ? 'Группе' : 'Личный комментарий'}
                  </span>
                </p>
                <p className="kms-fragment__text">{comment.text}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="kms-pdf__none">Комментариев пока нет.</p>
        )}
      </section>
    </div>
  );
}
