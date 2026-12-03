import { useEffect, useRef, useState, type FormEvent } from 'react';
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
  Button,
  CallNumberList,
  EmptyState,
  Field,
  NavGroup,
  NavItem,
  Notice,
  PageHeader,
  Root,
  Sidebar,
  SidebarFooter,
  WorkspaceList,
} from '@kms/ui';
import { useTranslation } from 'react-i18next';
import { draftKey, request } from '../api';
import { AccessLost, isAccessError, LoadError, SignIn } from '../auth/screens';
import { address } from '../scenarios';
import { useSession } from '../session';
import { CreateWorkspaceDialog } from './create-workspace';
import { HomeWidgets, materialPath } from './home';
import { usePreferences } from './preferences';
import { focusKey, homePath, WorkspaceSwitcher } from './switcher';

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
  { kind: 'home' } | { kind: 'search'; query: string } | { kind: 'material'; materialId: string };

export function WorkspaceScreen({ id, view }: { id: string; view: View }) {
  const session = useSession();
  const url = '/workspaces/' + encodeURIComponent(id);
  const data = useQuery({
    queryKey: ['workspace', session.id, id, view],
    queryFn: ({ signal }) => request(url, workspace, { signal }),
    enabled: !!session.id,
  });
  const list = useWorkspaces(session.id);
  const [accessLost, setAccessLost] = useState<{ account: string; failure: ApiFailure }>();
  const [creating, setCreating] = useState(false);
  const main = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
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
      <Root className="app-shell" inert={creating}>
        <a href="#main" className="skip-link">
          К содержанию
        </a>
        <WorkspaceSidebar
          workspace={selected}
          view={view}
          member={session.id}
          onCreate={beginCreate}
        />
        <main id="main" className="workspace-main" ref={main} tabIndex={-1}>
          {view.kind === 'home' && (
            <>
              <HomeBanner
                workspace={selected}
                member={session.id}
                refresh={() => void data.refetch()}
              />
              <WorkspaceSwitcher workspace={selected} all={list.data} onCreate={beginCreate} />
              <HomeWidgets workspace={selected} member={session.id} />
            </>
          )}
          {view.kind === 'search' && (
            <>
              <WorkspaceSwitcher workspace={selected} all={list.data} onCreate={beginCreate} />
              <ScopedSearch workspace={selected} query={view.query} />
            </>
          )}
          {view.kind === 'material' && (
            <MaterialView
              key={view.materialId}
              workspace={selected}
              entry={view.materialId}
              onAccessLost={(failure) => {
                if (session.id) setAccessLost({ account: session.id, failure });
              }}
            />
          )}
        </main>
      </Root>
      {creating && <CreateWorkspaceDialog onClose={closeCreate} onCreated={openCreated} />}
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
  const [accountMenu, showAccount] = useState(false);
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
      footer={
        <SidebarFooter>
          <NavItem
            as="button"
            variant="account"
            label={session.account?.name ?? 'Аккаунт'}
            expanded={accountMenu}
            onClick={() => showAccount(!accountMenu)}
          />
          {accountMenu && (
            <div className="sidebar-account">
              <span>{session.account?.email}</span>
              <Button variant="secondary" size="sm" onClick={session.signOut}>
                Выйти
              </Button>
            </div>
          )}
        </SidebarFooter>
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
                href={address(materialPath(workspace.id, entry.id))}
                count={entry.count}
                current={view.kind === 'material' && entry.id === view.materialId}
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

function ScopedSearch({ workspace, query }: { workspace: Workspace; query: string }) {
  const value = query.toLocaleLowerCase('ru').trim();
  const results = value
    ? workspace.materials.filter((entry) => entry.title.toLocaleLowerCase('ru').includes(value))
    : [];
  return (
    <section aria-labelledby="scoped-results" className="material-view">
      <h2 id="scoped-results">Результаты поиска</h2>
      {results.length ? (
        <CallNumberList
          items={results.map((entry) => ({
            callNumber: workspace.name,
            title: entry.title,
            href: address(materialPath(workspace.id, entry.id)),
          }))}
        />
      ) : (
        <EmptyState title={value ? 'Ничего не найдено' : 'Введите запрос'} />
      )}
    </section>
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
  const result = useQuery({
    queryKey: ['material', workspace.id, entry, workspace.role],
    queryFn: ({ signal }) => request(path, pageContent, { signal }),
  });
  useEffect(() => {
    if (isAccessError(result.error)) onAccessLost(result.error.data);
  }, [result.error, onAccessLost]);
  if (result.isError) return <EmptyState title="Материал недоступен" />;
  if (!result.data) return <p role="status">Открываем материал…</p>;
  return (
    <section className="material-view">
      <PageHeader
        title={result.data.title}
        breadcrumbs={[
          { text: workspace.name, href: address(homePath(workspace.id)) },
          { text: result.data.title },
        ]}
      />
      {result.data.category === 'pages' ? (
        <MockPageEditor
          path={path}
          workspaceId={workspace.id}
          initial={result.data.body}
          onAccessLost={onAccessLost}
        />
      ) : (
        <p className="kms-note">Обзор материала в этом пространстве.</p>
      )}
    </section>
  );
}

function MockPageEditor({
  path,
  workspaceId,
  initial,
  onAccessLost,
}: {
  path: string;
  workspaceId: string;
  initial: string;
  onAccessLost: (error: ApiFailure) => void;
}) {
  const [value, setValue] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const save = useMutation({
    mutationFn: (text: string) =>
      request(path, z.undefined(), { method: 'PUT', body: { body: text } }),
    onSuccess: (_, text) => {
      setSaved(text);
      if (value === text) sessionStorage.removeItem(draftKey(workspaceId));
    },
    onError: (error) => {
      if (isAccessError(error)) onAccessLost(error.data);
    },
  });
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!save.isPending) save.mutate(value);
  }
  return (
    <form className="form-stack" onSubmit={submit}>
      <Field
        controlled
        kind="textarea"
        label="Заметка"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (e.target.value === saved) sessionStorage.removeItem(draftKey(workspaceId));
          else sessionStorage.setItem(draftKey(workspaceId), 'dirty');
        }}
        rows={5}
      />
      <div className="kms-actions">
        <Button type="submit" disabled={save.isPending}>
          Сохранить
        </Button>
        {save.isSuccess && <p role="status">Сохранено</p>}
      </div>
      {save.isError && (
        <Notice
          tone="warning"
          title="Не удалось сохранить изменения"
          description="Черновик остался в поле. Попробуйте ещё раз."
        />
      )}
    </form>
  );
}
