import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router';
import { EmptyState, Root } from '@kms/ui';
import { GooglePopup } from './auth/google';
import { InvitationScreen } from './auth/screens';
import { readSearch } from './discovery/location';
import { MemberMessages } from './files/messages';
import { ScenarioPanel } from './scenario-panel';
import { WorkspaceIndex, WorkspaceScreen } from './workspace/screens';

const root = createRootRoute({
  component: () => (
    <Root>
      <Outlet />
      <MemberMessages />
      <ScenarioPanel />
    </Root>
  ),
  notFoundComponent: () => (
    <main className="auth-stage">
      <EmptyState title="Страница недоступна" />
    </main>
  ),
});
const index = createRoute({
  getParentRoute: () => root,
  path: '/',
  component: WorkspaceIndex,
});
const google = createRoute({
  getParentRoute: () => root,
  path: '/mock/google',
  component: GooglePopup,
});
const invite = createRoute({
  getParentRoute: () => root,
  path: '/invite/$token',
  component: () => <InvitationScreen token={invite.useParams().token} />,
});
const workspace = createRoute({
  getParentRoute: () => root,
  path: '/w/$workspaceId',
  component: () => (
    <WorkspaceScreen id={workspace.useParams().workspaceId} view={{ kind: 'home' }} />
  ),
});
const material = createRoute({
  getParentRoute: () => root,
  path: '/w/$workspaceId/page/$materialId',
  component: () => {
    const { workspaceId, materialId } = material.useParams();
    return <WorkspaceScreen id={workspaceId} view={{ kind: 'material', materialId }} />;
  },
});
const board = createRoute({
  getParentRoute: () => root,
  path: '/w/$workspaceId/board/$boardId',
  component: () => {
    const { workspaceId, boardId } = board.useParams();
    return <WorkspaceScreen id={workspaceId} view={{ kind: 'board', boardId }} />;
  },
});
const search = createRoute({
  getParentRoute: () => root,
  path: '/w/$workspaceId/search',
  validateSearch: (raw) => ({
    ...readSearch(raw),
    settings: typeof raw.settings === 'string' ? raw.settings : undefined,
    lang: raw.lang === 'en' ? ('en' as const) : ('ru' as const),
  }),
  component: () => {
    const { settings, lang, ...state } = search.useSearch();
    return (
      <WorkspaceScreen
        id={search.useParams().workspaceId}
        view={{ kind: 'search', state, settings, lang }}
      />
    );
  },
});
const pdf = createRoute({
  getParentRoute: () => root,
  path: '/w/$workspaceId/pdf/$book',
  validateSearch: (raw) => ({
    page: typeof raw.page === 'number' && Number.isSafeInteger(raw.page) ? raw.page : 1,
    from: typeof raw.from === 'string' ? raw.from : undefined,
    mark: typeof raw.mark === 'string' ? raw.mark : undefined,
    region: typeof raw.region === 'string' ? raw.region : undefined,
  }),
  component: () => {
    const { workspaceId, book } = pdf.useParams();
    const { page, from, mark, region } = pdf.useSearch() as {
      page: number;
      from?: string;
      mark?: string;
      region?: string;
    };
    return (
      <WorkspaceScreen id={workspaceId} view={{ kind: 'pdf', book, page, from, mark, region }} />
    );
  },
});

const recording = createRoute({
  getParentRoute: () => root,
  path: '/w/$workspaceId/file/$fileId',
  component: () => {
    const { workspaceId, fileId } = recording.useParams();
    return <WorkspaceScreen id={workspaceId} view={{ kind: 'recording', fileId }} />;
  },
});

const recapSettings = createRoute({
  getParentRoute: () => root,
  path: '/w/$workspaceId/file/$fileId/summary',
  validateSearch: (raw) => ({ repeat: raw.repeat ? 1 : undefined }),
  component: () => {
    const { workspaceId, fileId } = recapSettings.useParams();
    const { repeat } = recapSettings.useSearch() as { repeat?: number };
    return (
      <WorkspaceScreen
        id={workspaceId}
        view={{ kind: 'recording', fileId, summary: true, repeat: !!repeat }}
      />
    );
  },
});

const importRoute = createRoute({
  getParentRoute: () => root,
  path: '/w/$workspaceId/import',
  validateSearch: (raw) => ({ job: typeof raw.job === 'string' ? raw.job : undefined }),
  component: () => {
    const { workspaceId } = importRoute.useParams();
    const { job } = importRoute.useSearch() as { job?: string };
    return <WorkspaceScreen id={workspaceId} view={{ kind: 'import', job }} />;
  },
});

export const router = createRouter({
  routeTree: root.addChildren([index, google, invite, workspace, material, board, search, pdf, recording, recapSettings, importRoute]),
});
