import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useRouter } from '@tanstack/react-router';
import { useMutation, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import {
  workspace,
  workspaceList,
  pageContent,
  type ApiFailure,
  type Material,
  type Workspace,
  type WorkspaceSummary,
} from '@kms/contracts';
import {
  AccountMenu,
  Button,
  EmptyState,
  NavGroup,
  NavItem,
  Notice,
  PageHeader,
  Root,
  Sidebar,
  WorkspaceList,
} from '@kms/ui';
import { useTranslation } from 'react-i18next';
import { request } from '../api';
import { AccessLost, isAccessError, LoadError, SignIn } from '../auth/screens';
import { address } from '../scenarios';
import { copy } from '../discovery/copy';
import {
  pdfPath,
  resultsAnchor,
  safeSearchReturn,
  searchAddress,
  type SearchState,
} from '../discovery/location';
import { WorkspaceSearch } from '../discovery/search';
import {
  settingsAddress,
  settingsTrigger,
  useOpenSettings,
  useSettingsSection,
} from '../settings/location';
import { SettingsDialog, useAccountSettings } from '../settings/window';
import { FileLibrary } from '../files/library';
import { RecapSettingsScreen } from '../files/recap-settings';
import { RecordingScreen } from '../files/recording';
import { useResumeUploads } from '../files/uploads';
import { useSession } from '../session';
import { CreateWorkspaceDialog } from './create-workspace';
import { entryPath, HomeWidgets, materialPath } from './home';
import { useBoard } from '../boards/api';
import { BoardNoAccess } from '../boards/closed';
import { usePreferences } from './preferences';
import { focusKey, homePath, WorkspaceSwitcher } from './switcher';

const NoteEditor = lazy(() =>
  import('../notes/editor').then(({ NoteEditor }) => ({ default: NoteEditor })),
);
import { ImportWizard } from '../import/wizard';
import { registerColumns } from '../records/model';
const RecordDatabase = lazy(() =>
  import('../records/database').then(({ RecordDatabase }) => ({ default: RecordDatabase })),
);

const BoardScreen = lazy(() =>
  import('../boards/board').then(({ BoardScreen }) => ({ default: BoardScreen })),
);

const PdfScreen = lazy(() =>
  import('../discovery/pdf').then(({ PdfScreen }) => ({ default: PdfScreen })),
);

function useWorkspaces(id?: string) {
  return useQuery({
    queryKey: ['workspaces', id],
    queryFn: ({ signal }) => request('/workspaces', workspaceList, { signal }),
    enabled: !!id,
  });
}

function openCreated(target: WorkspaceSummary) {
  sessionStorage.setItem(focusKey, target.id);
  location.assign(address(homePath(target.id)));
}

export function WorkspaceIndex() {
  const session = useSession();
  const list = useWorkspaces(session.id);
  const [creating, setCreating] = useState(false);
  if (!session.id) return <SignIn />;
  if (list.isError) return <LoadError retry={() => void list.refetch()} />;
  if (!list.data)
    return (
      <main className="auth-stage">
        <p role="status">Загружаем пространства…</p>
      </main>
    );
  return (
    <>
      <Root inert={creating}>
        <main className="auth-stage">
          <div className="workspace-index">
            <h1>Ваши пространства</h1>
            <WorkspaceList
              title="Доступные пространства"
              create={false}
              items={list.data.map((entry) => ({
                name: entry.name,
                href: address(homePath(entry.id)),
              }))}
            />
            <div className="kms-actions">
              <Button icon="plus" onClick={() => setCreating(true)}>
                Создать пространство
              </Button>
              <Button variant="secondary" onClick={session.signOut}>
                Выйти
              </Button>
            </div>
          </div>
        </main>
      </Root>
      {creating && (
        <CreateWorkspaceDialog onClose={() => setCreating(false)} onCreated={openCreated} />
      )}
    </>
  );
}

type View =
  | { kind: 'home' }
  | { kind: 'search'; state: SearchState; settings?: string; lang: 'ru' | 'en' }
  | { kind: 'material'; materialId: string }
  | { kind: 'board'; boardId: string }
  | { kind: 'recording'; fileId: string; summary?: boolean; repeat?: boolean }
  | { kind: 'import'; job?: string }
  | {
      kind: 'pdf';
      book: string;
      page: number;
      from?: string;
      mark?: string;
      region?: string;
    };

export function WorkspaceScreen({ id, view }: { id: string; view: View }) {
  const session = useSession();
  useResumeUploads(session.id, id);
  const router = useRouter();
  const url = '/workspaces/' + encodeURIComponent(id);
  const data = useQuery({
    queryKey: [
      'workspace',
      session.id,
      id,
      view.kind,
      view.kind === 'material' ? view.materialId : view.kind === 'board' ? view.boardId : null,
    ],
    queryFn: ({ signal }) => request(url, workspace, { signal }),
    refetchOnWindowFocus: view.kind === 'search',
    enabled: !!session.id,
  });
  const list = useWorkspaces(session.id);
  const [accessLost, setAccessLost] = useState<{
    account: string;
    failure: ApiFailure;
  }>();
  const [creating, setCreating] = useState(false);
  const main = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const settings = useSettingsSection();
  const preferences = useAccountSettings();
  const boardQuery = useBoard(id, view.kind === 'board' ? view.boardId : '', view.kind === 'board');
  if (!session.id) return <SignIn />;
  const failure =
    (accessLost?.account === session.id ? accessLost.failure : undefined) ??
    (isAccessError(data.error) ? data.error.data : undefined);
  if (failure) return <AccessLost key={id} failure={failure} workspaceId={id} />;
  if (data.isError || list.isError)
    return (
      <LoadError
        retry={() => {
          void data.refetch();
          void list.refetch();
        }}
      />
    );
  if (!data.data || !list.data)
    return (
      <main className="auth-stage">
        <p role="status">Загружаем пространство…</p>
      </main>
    );
  const selected = data.data;
  const language =
    view.kind === 'search' && (view.lang === 'en' || preferences.data?.language === 'en')
      ? 'en'
      : 'ru';
  // An old page address of a board still opens the board.
  const boardId =
    view.kind === 'board'
      ? view.boardId
      : view.kind === 'material' &&
          selected.materials.some(
            (entry) => entry.id === view.materialId && entry.category === 'boards',
          )
        ? view.materialId
        : undefined;
  const boardClosed = view.kind === 'board' && boardQuery.isError;
  const board = !!boardId && !boardClosed;

  function closeSettings() {
    router.history.push(settingsAddress());
    requestAnimationFrame(() => {
      const back = settingsTrigger();
      if (back) back.focus();
      else
        (
          document.querySelector<HTMLElement>('.kms-board__surface [tabindex="0"]') ?? main.current
        )?.focus();
    });
  }

  function beginCreate() {
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setCreating(true);
  }

  function closeCreate() {
    setCreating(false);
    requestAnimationFrame(() => {
      if (trigger.current?.isConnected) trigger.current.focus();
      else main.current?.querySelector<HTMLElement>('.kms-switcher')?.focus();
    });
  }

  return (
    <>
      <Root
        className={
          'app-shell' +
          (view.kind === 'search' ? ' app-shell--search' : '') +
          (board ? ' app-shell--board' : '')
        }
        inert={creating || !!settings}
      >
        <a
          href={view.kind === 'search' && !view.settings ? '#' + resultsAnchor : '#main'}
          className="skip-link"
        >
          {view.kind === 'search' && !view.settings ? copy[view.lang].skip : 'К содержанию'}
        </a>
        {view.kind !== 'search' && !board && (
          <WorkspaceSidebar
            workspace={selected}
            view={view}
            member={session.id}
            onCreate={beginCreate}
          />
        )}
        <main id="main" className="workspace-main" ref={main} tabIndex={-1}>
          {view.kind === 'home' && (
            <>
              <HomeBanner
                workspace={selected}
                member={session.id}
                refresh={() => void data.refetch()}
              />
              <WorkspaceSwitcher workspace={selected} all={list.data} onCreate={beginCreate} />
              <HomeWidgets
                key={session.id + '/' + selected.id}
                workspace={selected}
                member={session.id}
              />
            </>
          )}
          {view.kind === 'search' && (
            <div className="discovery-layout" lang={language}>
              <WorkspaceSwitcher
                workspace={selected}
                all={list.data}
                onCreate={beginCreate}
                discovery={{
                  query: view.state.q,
                  english: language === 'en',
                  searchLabel:
                    language === 'en'
                      ? 'Search in workspace “' + selected.name + '”'
                      : 'Поиск в пространстве «' + selected.name + '»',
                  submitLabel: copy[language].submit,
                  submit: (q) => router.history.push(searchAddress(id, { ...view.state, q })),
                  href: (target) => searchAddress(target, { ...view.state, tag: undefined }),
                  select: (target) =>
                    router.history.push(searchAddress(target, { ...view.state, tag: undefined })),
                }}
              />
              <WorkspaceSearch
                key={session.id + ':' + id}
                member={session.id}
                workspace={selected}
                state={view.state}
                language={language}
                onSubmit={(q) => router.history.push(searchAddress(id, { ...view.state, q }))}
              />
            </div>
          )}
          {view.kind === 'pdf' && (
            <Suspense fallback={<p role="status">Открываем документ…</p>}>
              <PdfScreen
                key={session.id + ':' + id + ':' + view.book}
                workspace={selected}
                member={session.id}
                book={view.book}
                page={view.page}
                from={view.from}
                mark={view.mark}
                regionReference={view.region}
              />
            </Suspense>
          )}
          {view.kind === 'import' && (
            <ImportWizard key={view.job ?? 'setup'} workspace={selected} job={view.job} />
          )}
          {view.kind === 'recording' &&
            (view.summary ? (
              <RecapSettingsScreen
                key={view.fileId}
                id={view.fileId}
                workspace={selected}
                repeat={view.repeat}
              />
            ) : (
              <RecordingScreen key={view.fileId} id={view.fileId} workspace={selected} />
            ))}
          {view.kind === 'material' &&
            (selected.materials.some(
              (entry) => entry.id === view.materialId && entry.category === 'files',
            ) ||
              view.materialId === 'audio') && (
              <FileLibrary
                key={view.materialId}
                workspace={selected}
                folderId={view.materialId === 'audio' ? 'audio-files' : view.materialId}
              />
            )}
          {board && boardId && (
            <Suspense fallback={<p role="status">Открываем доску…</p>}>
              <BoardScreen
                key={session.id + ':' + id + ':' + boardId}
                workspace={selected}
                id={boardId}
                sidebar={() => (
                  <WorkspaceSidebar
                    workspace={selected}
                    view={view}
                    member={session.id!}
                    onCreate={beginCreate}
                  />
                )}
              />
            </Suspense>
          )}
          {boardClosed && <BoardNoAccess workspace={selected} />}
          {view.kind === 'material' &&
            !board &&
            !selected.materials.some(
              (entry) => entry.id === view.materialId && entry.category === 'files',
            ) &&
            view.materialId !== 'audio' && (
              <MaterialView
                key={session.id + ':' + id + ':' + view.materialId}
                workspace={selected}
                entry={view.materialId}
                onAccessLost={(failure) => {
                  if (session.id) setAccessLost({ account: session.id, failure });
                }}
              />
            )}
        </main>
        {view.kind === 'search' && (
          <WorkspaceSidebar
            workspace={selected}
            view={view}
            member={session.id}
            onCreate={beginCreate}
          />
        )}
      </Root>
      {creating && <CreateWorkspaceDialog onClose={closeCreate} onCreated={openCreated} />}
      {settings && !creating && (
        <SettingsDialog
          workspace={selected}
          section={settings}
          navigate={(section) => router.history.push(settingsAddress(section))}
          close={closeSettings}
        />
      )}
    </>
  );
}

const groups: { id: Material['category']; label: string }[] = [
  { id: 'pages', label: 'Страницы' },
  { id: 'databases', label: 'Базы' },
  { id: 'boards', label: 'Доски' },
  { id: 'files', label: 'Файлы' },
];

function WorkspaceSidebar({
  workspace,
  member,
  view,
  onCreate,
}: {
  workspace: Workspace;
  member: string;
  view: View;
  onCreate: () => void;
}) {
  const session = useSession();
  const openSettings = useOpenSettings();
  const settings = useSettingsSection();
  const [accountMenu, showAccount] = useState(false);
  const accountButton = useRef<HTMLDivElement>(null);
  const collapsed = usePreferences((state) => state.collapsed[member]);
  const collapse = usePreferences((state) => state.setCollapsed);
  const { t } = useTranslation();
  return (
    <Sidebar
      className="workspace-sidebar"
      onCreate={onCreate}
      createLabel="Создать пространство"
      collapsed={collapsed}
      onToggle={(value) => collapse(member, value)}
      // Sidebar wraps the footer in its own `.kms-sidebar__footer`, so a SidebarFooter here would add a second divider (F-59).
      footer={
        <>
          <NavItem
            as="button"
            icon="settings"
            label="Настройки"
            ariaLabel="Настройки пространства"
            current={!!settings && !['account', 'ai', 'kms'].includes(settings)}
            onClick={() => openSettings('workspace')}
          />
          <div ref={accountButton} className="sidebar-account-button">
            <NavItem
              as="button"
              variant="account"
              label={session.account?.name ?? 'Аккаунт'}
              expanded={accountMenu}
              onClick={() => showAccount(!accountMenu)}
            />
          </div>
          {accountMenu && (
            <AccountMenu
              name={session.account?.name ?? ''}
              email={session.account?.email}
              docked
              autoFocus
              onAccount={() => {
                showAccount(false);
                accountButton.current?.querySelector('button')?.focus();
                openSettings('account');
              }}
              onKms={() => {
                showAccount(false);
                accountButton.current?.querySelector('button')?.focus();
                openSettings('kms');
              }}
              onSignOut={session.signOut}
              onClose={() => {
                showAccount(false);
                accountButton.current?.querySelector('button')?.focus();
              }}
            />
          )}
        </>
      }
    >
      <NavItem
        label={t('home')}
        icon="home"
        href={address(homePath(workspace.id))}
        current={view.kind === 'home'}
      />
      {groups.map((group) => {
        const items = workspace.materials.filter((entry) => entry.category === group.id);
        return items.length ? (
          <NavGroup key={group.id} label={group.label}>
            {items.map((entry) => (
              <NavItem
                key={entry.id}
                label={entry.title}
                icon={entry.icon}
                indent={entry.indent}
                href={address(entryPath(workspace, entry.id))}
                count={entry.count}
                current={
                  (view.kind === 'material' && entry.id === view.materialId) ||
                  (view.kind === 'board' && entry.id === view.boardId) ||
                  (view.kind === 'recording' && entry.id === 'audio-files')
                }
              />
            ))}
          </NavGroup>
        ) : null;
      })}
    </Sidebar>
  );
}

function HomeBanner({
  workspace,
  member,
  refresh,
}: {
  workspace: Workspace;
  member: string;
  refresh: () => void;
}) {
  const key = member + '/' + workspace.id + '/' + workspace.banner;
  const dismissed = usePreferences((state) => state.dismissedBanners[key]);
  const remember = usePreferences((state) => state.dismissBanner);
  const dismiss = useMutation({
    mutationFn: () =>
      request('/workspaces/' + encodeURIComponent(workspace.id) + '/banner', z.undefined(), {
        method: 'POST',
      }),
    onSuccess: refresh,
  });
  if (!workspace.banner || dismissed || dismiss.isSuccess) return null;
  const created = workspace.banner === 'created';
  return (
    <Notice
      icon={created ? 'check' : 'users'}
      dismissible
      dismissLabel="Закрыть уведомление"
      title={
        created
          ? 'Пространство «' + workspace.name + '» создано'
          : 'Вы в пространстве «' + workspace.name + '»'
      }
      description={
        created
          ? 'Это главная по умолчанию. Пригласите участников, когда будете готовы.'
          : 'Это главная по умолчанию. Настройте её под себя: изменения увидите только вы. Владелец может открыть материалы пространства, в том числе личные заметки.'
      }
      onDismiss={() => {
        remember(key);
        dismiss.mutate();
      }}
    />
  );
}

function MaterialView({
  workspace,
  entry,
  onAccessLost,
}: {
  workspace: Workspace;
  entry: string;
  onAccessLost: (error: ApiFailure) => void;
}) {
  const path =
    '/workspaces/' + encodeURIComponent(workspace.id) + '/pages/' + encodeURIComponent(entry);
  const router = useRouter();
  const from = safeSearchReturn(
    new URLSearchParams(location.search).get('from') ?? undefined,
    workspace.id,
  );
  const passage = useRef<HTMLElement>(null);
  const fromSearch = !!from;
  const result = useQuery({
    queryKey: ['material', workspace.id, entry, workspace.role, useSession().id],
    queryFn: ({ signal }) => request(path, pageContent, { signal }),
  });
  useEffect(() => {
    if (isAccessError(result.error)) onAccessLost(result.error.data);
  }, [result.error, onAccessLost]);
  const loaded = !!result.data;
  useEffect(() => {
    if (fromSearch && loaded) passage.current?.focus();
  }, [fromSearch, loaded]);
  if (result.isError) return <EmptyState title="Материал недоступен" />;
  if (!result.data) return <p role="status">Открываем материал…</p>;
  registerColumns(result.data.note?.schemas);
  return (
    <section
      className={
        result.data.category === 'databases'
          ? 'material-view material-view--database'
          : 'material-view'
      }
    >
      {from && (
        <div>
          <Button
            href={from}
            variant="secondary"
            icon="chevronLeft"
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              router.history.push(from);
            }}
          >
            К результатам «{new URL(from, location.origin).searchParams.get('q')}»
          </Button>
        </div>
      )}
      {result.data.category !== 'pages' && result.data.category !== 'databases' && (
        <PageHeader
          access={false}
          menu={false}
          title={result.data.title}
          breadcrumbs={[
            { text: workspace.name, href: address(homePath(workspace.id)) },
            { text: result.data.title },
          ]}
        />
      )}
      {!!result.data.pdfFiles?.length && (
        <ul>
          {result.data.pdfFiles.map((file) => (
            <li key={file.id}>
              <a href={address(pdfPath(workspace.id, file.id))}>{file.title}</a>
            </li>
          ))}
        </ul>
      )}
      {from && (
        <article id="material-passage" tabIndex={-1} ref={passage} className="material-passage">
          {result.data.passage?.label && <p className="kms-note">{result.data.passage.label}</p>}
          {result.data.passage && <h2>{result.data.passage.title}</h2>}
          <p>{result.data.passage?.text || result.data.body || result.data.title}</p>
        </article>
      )}
      <Suspense fallback={<p role="status">Открываем материал…</p>}>
        {result.data.category === 'pages' && result.data.note ? (
          <NoteEditor
            initial={result.data.note}
            title={result.data.title}
            id={entry}
            workspace={workspace}
            path={path}
            onAccessLost={onAccessLost}
          />
        ) : result.data.category === 'databases' && result.data.note ? (
          <RecordDatabase
            source={entry}
            workspace={workspace}
            title={result.data.title}
            initial={result.data.note}
            onAccessLost={onAccessLost}
          />
        ) : (
          result.data.category !== 'files' && (
            <p className="kms-note">Обзор материала в этом пространстве.</p>
          )
        )}
      </Suspense>
    </section>
  );
}
