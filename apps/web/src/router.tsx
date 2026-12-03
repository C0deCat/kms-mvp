import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router';
import { EmptyState, Root } from '@kms/ui';
import { GooglePopup } from './auth/google';
import { InvitationScreen } from './auth/screens';
import { ScenarioPanel } from './scenario-panel';
import { WorkspaceIndex, WorkspaceScreen } from './workspace/screens';

const root = createRootRoute({
  component: () => (
    <Root>
      <Outlet />
      <ScenarioPanel />
    </Root>
  ),
  notFoundComponent: () => (
    <main className="auth-stage">
      <EmptyState title="Страница недоступна" />
    </main>
  ),
});
const index = createRoute({ getParentRoute: () => root, path: '/', component: WorkspaceIndex });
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
const search = createRoute({
  getParentRoute: () => root,
  path: '/w/$workspaceId/search',
  validateSearch: (search) => ({ q: typeof search.q === 'string' ? search.q : '' }),
  component: () => (
    <WorkspaceScreen
      id={search.useParams().workspaceId}
      view={{ kind: 'search', query: search.useSearch().q }}
    />
  ),
});

export const router = createRouter({
  routeTree: root.addChildren([index, google, invite, workspace, material, search]),
});
