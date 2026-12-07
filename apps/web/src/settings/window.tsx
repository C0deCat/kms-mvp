import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  accountSettings,
  inviteMember,
  workspaceArchive,
  workspaceRename,
  workspaceSettings,
  type AccountSettings,
  type AiProvider,
  type AiTaskModel,
  type Workspace,
  type WorkspaceSettings,
} from '@kms/contracts';
import {
  AiConnection,
  Button,
  ConfirmDialog,
  DeviceList,
  EmptyState,
  Field,
  MemberList,
  Notice,
  Select,
  SettingRow,
  SettingsWindow,
  SourceVersionList,
  StatusLine,
  TaskProgress,
} from '@kms/ui';
import { z } from 'zod';
import { ApiError, request } from '../api';
import { PairHelper } from '../files/create-recording';
import { useSession } from '../session';
import { type SettingsSection } from './location';
import { zip } from './zip';
import './styles.css';

const accountKey = (id?: string) => ['account', id];
export const workspaceSettingsKey = (id: string, member?: string) => ['workspace-settings', member, id];

export function useAccountSettings() {
  const session = useSession();
  return useQuery({
    queryKey: accountKey(session.id),
    queryFn: ({ signal }) => request('/account', accountSettings, { signal }),
    enabled: !!session.id,
  });
}

const titles: Record<Exclude<SettingsSection, 'ai'>, string> = {
  account: 'Аккаунт',
  kms: 'KMS',
  workspace: 'Общие настройки',
  members: 'Участники',
  files: 'Доступ к файлам',
  export: 'Экспорт',
  module: 'Модуль НРИ',
};

export function SettingsDialog({
  workspace,
  section,
  navigate,
  close,
}: {
  workspace: Workspace;
  section: SettingsSection;
  navigate: (section: SettingsSection) => void;
  close: () => void;
}) {
  const session = useSession();
  const owner = workspace.role === 'owner';
  const module = workspace.template === 'ttrpg';
  const allowed =
    (section === 'export' && !owner) || (section === 'module' && !module) ? 'workspace' : section;
  const active = allowed === 'ai' ? 'account' : allowed;
  const content = useRef<HTMLElement>(null);
  const ai = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    (allowed === 'ai' ? ai.current : content.current)?.focus();
  }, [allowed]);
  useEffect(() => {
    // Focus stays inside the window: Tab wraps at its edges (S12-B1).
    function trap(event: KeyboardEvent) {
      const root = dialog.current?.querySelector<HTMLElement>('[role="dialog"]');
      if (event.key !== 'Tab' || !root || document.querySelector('.settings-nested')) return;
      const focusable = [
        ...root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
        ),
      ].filter((element) => element.offsetParent !== null);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!root.contains(document.activeElement)) {
        event.preventDefault();
        first?.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    // A browser may Tab to an element the list above misses, such as a scrollable region in
    // Firefox. Focus that lands outside the window returns to it (F-57).
    let backwards = false;
    let tabbed = 0;
    function direction(event: KeyboardEvent) {
      if (event.key !== 'Tab') return;
      backwards = event.shiftKey;
      tabbed = performance.now();
    }
    function guard(event: FocusEvent) {
      const root = dialog.current?.querySelector<HTMLElement>('[role="dialog"]');
      const target = event.target as Node | null;
      if (
        !root ||
        !target ||
        root.contains(target) ||
        performance.now() - tabbed > 500 ||
        document.querySelector('.settings-nested')
      )
        return;
      const focusable = [
        ...root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
        ),
      ].filter((element) => element.getClientRects().length > 0);
      (backwards ? focusable[focusable.length - 1] : focusable[0])?.focus();
    }
    document.addEventListener('keydown', trap);
    document.addEventListener('keydown', direction, true);
    document.addEventListener('focusin', guard);
    return () => {
      document.removeEventListener('keydown', trap);
      document.removeEventListener('keydown', direction, true);
      document.removeEventListener('focusin', guard);
    };
  }, []);
  const sections = [
    {
      items: [
        { id: 'account', label: 'Аккаунт', href: '?settings=account' },
        { id: 'kms', label: 'KMS', href: '?settings=kms' },
      ],
    },
    {
      label: 'Пространство',
      items: [
        { id: 'workspace', label: 'Общие', href: '?settings=workspace' },
        { id: 'members', label: 'Участники', href: '?settings=members' },
        { id: 'files', label: 'Доступ к файлам', href: '?settings=files' },
        ...(owner ? [{ id: 'export', label: 'Экспорт', href: '?settings=export' }] : []),
        ...(module ? [{ id: 'module', label: 'Модуль НРИ', href: '?settings=module' }] : []),
      ],
    },
  ];
  return (
    <div ref={dialog} className="settings-layer">
      <SettingsWindow
        title="Настройки"
        sections={sections}
        active={active}
        sectionLabel={titles[active]}
        placement="top"
        sectionRef={content}
        onNavigate={(id) => navigate(id as SettingsSection)}
        onClose={close}
      >
        <h3>{titles[active]}</h3>
        {active === 'account' && <AccountSection aiRef={ai} />}
        {active === 'kms' && <KmsSection />}
        {active !== 'account' && active !== 'kms' && session.id && (
          <WorkspaceSections
            key={active}
            workspace={workspace}
            section={active}
            member={session.id}
            navigate={navigate}
          />
        )}
      </SettingsWindow>
    </div>
  );
}

function Section({ label, children, sectionRef }: { label: string; children: ReactNode; sectionRef?: React.Ref<HTMLElement> }) {
  return (
    <section aria-label={label} ref={sectionRef} tabIndex={sectionRef ? -1 : undefined} className="settings-section">
      <h4>{label}</h4>
      {children}
    </section>
  );
}

function Status({ children }: { children: ReactNode }) {
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => node.current?.focus(), []);
  return (
    <div ref={node} role="status" tabIndex={-1} className="settings-status">
      {children}
    </div>
  );
}

function AccountSection({ aiRef }: { aiRef: React.Ref<HTMLElement> }) {
  const session = useSession();
  const data = useAccountSettings();
  if (!data.data) return <p role="status">Загружаем аккаунт…</p>;
  return (
    <>
      <Section label="Профиль">
        <SettingRow label={data.data.name} description={data.data.email + ' · вход через Google'}>
          <Button variant="secondary" icon="logout" onClick={session.signOut}>
            Выйти
          </Button>
        </SettingRow>
      </Section>
      <Section label="Доступ к AI" sectionRef={aiRef}>
        <AiSection account={data.data} />
      </Section>
    </>
  );
}

type AiForm = { provider: AiProvider; address: string; key: string };
const defaultAddress: Record<AiProvider, string> = {
  openai: 'https://api.openai.com/v1',
  anthropic: 'https://api.anthropic.com/v1',
  google: 'https://generativelanguage.googleapis.com/v1beta',
  compatible: '',
};

function AiSection({ account }: { account: AccountSettings }) {
  const queryClient = useQueryClient();
  const session = useSession();
  const connection = account.ai;
  const [editing, setEditing] = useState(!connection);
  const [form, setForm] = useState<AiForm>({
    provider: connection?.provider ?? 'openai',
    address: connection?.address ?? defaultAddress.openai,
    key: '',
  });
  const [state, setState] = useState<'empty' | 'checking' | 'invalid' | 'unreachable'>('empty');
  const [confirm, setConfirm] = useState(false);
  const [manual, setManual] = useState<Partial<Record<AiTaskModel['task'], string>>>({});
  const [status, setStatus] = useState('');
  const removeButton = useRef<HTMLElement | null>(null);

  function update(next: AccountSettings) {
    queryClient.setQueryData(accountKey(session.id), next);
    // AI states on search, recognition and Summarize follow the connection (S12-B12).
    void queryClient.invalidateQueries({ predicate: (query) => query.queryKey[0] !== 'account' });
  }

  async function check() {
    setState('checking');
    try {
      const next = await request('/account/ai', accountSettings, { method: 'POST', body: form });
      update(next);
      setEditing(false);
      setState('empty');
      setForm((current) => ({ ...current, key: '' }));
      setStatus('Подключение проверено и сохранено.');
    } catch (error) {
      const code = error instanceof ApiError ? error.data.code : '';
      setState(code === 'unreachable' ? 'unreachable' : 'invalid');
    }
  }

  async function changeModel(task: AiTaskModel['task'], value: string, isManual: boolean) {
    if (isManual) setManual((current) => ({ ...current, [task]: value }));
    else setManual((current) => ({ ...current, [task]: undefined }));
    if (isManual && !value) return;
    update(await request('/account/ai/models', accountSettings, { method: 'PUT', body: { task, value, manual: isManual } }));
  }

  if (!editing && connection) {
    const models = connection.models.map((model) =>
      manual[model.task] !== undefined
        ? { ...model, manual: true, value: manual[model.task], justOpened: manual[model.task] === '' }
        : model,
    );
    return (
      <>
        {status && <Status><StatusLine>{status}</StatusLine></Status>}
        <AiConnection
          state="connected"
          provider={connection.provider}
          address={connection.address}
          suffix={connection.suffix}
          models={models.map((model) => ({ ...model, options: model.options?.map((option) => ({ value: option, label: option })) }))}
          onEdit={() => {
            setForm({ provider: connection.provider, address: connection.address, key: '' });
            setState('empty');
            setStatus('');
            setEditing(true);
          }}
          onRemove={() => {
            removeButton.current = document.activeElement as HTMLElement;
            setConfirm(true);
          }}
          onModelChange={(task, value, isManual) => void changeModel(task, value, isManual)}
        />
        {confirm && (
          <div className="settings-nested">
            <ConfirmDialog
              title="Отключить AI?"
              description="Поиск по смыслу, распознавание на сервере KMS и краткое содержание станут недоступны. Ключ будет удалён из аккаунта."
              confirmLabel="Отключить"
              tone="danger"
              placement="top"
              onCancel={() => {
                setConfirm(false);
                removeButton.current?.focus();
              }}
              onConfirm={async () => {
                const next = await request('/account/ai/disconnect', accountSettings, { method: 'POST' });
                setConfirm(false);
                update(next);
                setForm({ provider: 'openai', address: defaultAddress.openai, key: '' });
                setEditing(true);
                setStatus('AI отключён.');
              }}
            />
          </div>
        )}
      </>
    );
  }
  return (
    <>
      {status && <Status><StatusLine>{status}</StatusLine></Status>}
      <AiConnection
        state={state}
        provider={form.provider}
        address={form.address}
        value={form.key}
        error={
          state === 'invalid'
            ? 'Провайдер отклонил ключ. Проверьте, что ключ скопирован полностью и не отозван.'
            : state === 'unreachable'
              ? 'Адрес не отвечает. Уберите косую черту в конце адреса и проверьте, что сервер доступен.'
              : undefined
        }
        onChange={(values) => {
          setForm(values);
          if (state !== 'checking') setState('empty');
        }}
        onCheck={() => void check()}
        onCancel={
          connection
            ? () => {
                setEditing(false);
                setState('empty');
              }
            : undefined
        }
      />
    </>
  );
}

function KmsSection() {
  const queryClient = useQueryClient();
  const session = useSession();
  const data = useAccountSettings();
  const [pairing, setPairing] = useState(false);
  const [notice, setNotice] = useState('');
  const pairButton = useRef<HTMLButtonElement | null>(null);
  if (!data.data) return <p role="status">Загружаем настройки…</p>;
  const update = (next: AccountSettings) => queryClient.setQueryData(accountKey(session.id), next);
  return (
    <>
      <Section label="Интерфейс">
        <SettingRow label="Язык интерфейса">
          <Field
            label="Язык интерфейса"
            kind="select"
            hideLabel
            width={180}
            controlled
            value={data.data.language}
            options={[
              { value: 'ru', label: 'Русский' },
              { value: 'en', label: 'English' },
            ]}
            onChange={async (event) => {
              update(
                await request('/account/language', accountSettings, {
                  method: 'PUT',
                  body: { language: event.target.value },
                }),
              );
              setNotice(
                event.target.value === 'en'
                  ? 'English is used where a translation exists: workspace search. Other screens stay in Russian.'
                  : 'Язык интерфейса сохранён.',
              );
            }}
          />
        </SettingRow>
        <SettingRow label="Тема">
          <Field
            label="Тема"
            kind="select"
            hideLabel
            width={180}
            value="Системная"
            options={['Системная', 'Светлая', 'Тёмная']}
          />
        </SettingRow>
        {notice && <p className="kms-settingrow__detail" role="status">{notice}</p>}
      </Section>
      <Section label="Локальный помощник">
        <p className="settings-lead">
          Помощник распознаёт записи на компьютере, где он запущен. Подключение действует для вашего аккаунта.
        </p>
        {data.data.devices.length ? (
          <DeviceList
            items={data.data.devices.map((device) => ({
              name: device.name,
              status: device.status,
              statusText: device.status === 'online' ? 'На связи' : 'Не в сети',
              meta: device.meta,
              current: device.current,
              onDisconnect: async () => {
                update(
                  await request('/account/devices/' + device.id + '/disconnect', accountSettings, {
                    method: 'POST',
                  }),
                );
                setNotice('Помощник «' + device.name + '» отключён.');
              },
            }))}
          />
        ) : (
          <EmptyState
            icon="monitor"
            title="Нет подключённых устройств"
            description="Откройте помощник на компьютере и подключите его один раз."
          />
        )}
        <div className="kms-actions">
          <Button
            variant="secondary"
            icon="monitor"
            onClick={(event) => {
              pairButton.current = event.currentTarget as HTMLButtonElement;
              void request('/helper', z.unknown(), { method: 'POST', body: { action: 'issue' } }).then(
                () => setPairing(true),
              );
            }}
          >
            Подключить помощник
          </Button>
          <Button
            variant="text"
            icon="download"
            onClick={() => setNotice('Установщик помощника появится в MVP. В прототипе помощник подключается кодом.')}
          >
            Скачать помощник
          </Button>
        </div>
      </Section>
      {pairing && (
        <div className="settings-nested">
          <PairHelper
            close={() => {
              setPairing(false);
              void data.refetch();
              pairButton.current?.focus();
            }}
          />
        </div>
      )}
    </>
  );
}

function ReadOnlyNotice({ owner }: { owner: string }) {
  return (
    <Notice
      title="Только просмотр"
      description={'Изменять настройки пространства может ' + owner + ', владелец пространства.'}
      icon="lock"
    />
  );
}

const fileDefaults = [
  { label: 'Участники могут читать', value: 'read' },
  { label: 'Участники могут редактировать', value: 'edit' },
  { label: 'Только владелец', value: 'owner' },
];
const folderRules = [
  { label: 'Показывать тем, кто может создавать папки', value: 'creators' },
  { label: 'Скрывать для всех без доступа к файлам', value: 'hide' },
];
const genitive: Record<string, [string, string]> = {
  boris: ['Бориса', 'Его'],
  oleg: ['Олега', 'Его'],
  anya: ['Ани', 'Её'],
};

function WorkspaceSections({
  workspace,
  section,
  member,
  navigate,
}: {
  workspace: Workspace;
  section: Exclude<SettingsSection, 'account' | 'ai' | 'kms'>;
  member: string;
  navigate: (section: SettingsSection) => void;
}) {
  const queryClient = useQueryClient();
  const path = '/workspaces/' + encodeURIComponent(workspace.id) + '/settings';
  const data = useQuery({
    queryKey: workspaceSettingsKey(workspace.id, member),
    queryFn: ({ signal }) => request(path, workspaceSettings, { signal }),
    refetchInterval: (query) => (query.state.data?.export?.state === 'running' ? 400 : false),
  });
  if (!data.data) return <p role="status">Загружаем настройки пространства…</p>;
  const settings = data.data;
  const update = (next: WorkspaceSettings) => {
    queryClient.setQueryData(workspaceSettingsKey(workspace.id, member), next);
  };
  if (section === 'workspace')
    return (
      <General
        settings={settings}
        path={path}
        update={(next) => {
          update(next);
          void queryClient.invalidateQueries({ queryKey: ['workspace'] });
          void queryClient.invalidateQueries({ queryKey: ['workspaces'] });
        }}
        openModule={() => navigate('module')}
      />
    );
  if (section === 'members') return <Members settings={settings} path={workspace.id} update={update} />;
  if (section === 'files')
    return (
      <Files
        settings={settings}
        path={path}
        update={(next) => {
          update(next);
          void queryClient.invalidateQueries({ queryKey: ['library'] });
          void queryClient.invalidateQueries({ queryKey: ['workspace'] });
        }}
      />
    );
  if (section === 'export') return <Export settings={settings} workspace={workspace} update={update} />;
  return <Module settings={settings} workspace={workspace} member={member} update={update} />;
}

function General({
  settings,
  path,
  update,
  openModule,
}: {
  settings: WorkspaceSettings;
  path: string;
  update: (next: WorkspaceSettings) => void;
  openModule: () => void;
}) {
  const [form, setForm] = useState<{ name: string; description: string }>();
  const [errors, setErrors] = useState<{ name?: string }>({});
  const [result, setResult] = useState<'saved' | 'failed'>();
  const [pending, setPending] = useState(false);
  const editButton = useRef<HTMLButtonElement | null>(null);
  const nameField = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (form && !result) nameField.current?.focus();
  }, [!!form]);

  async function save() {
    if (!form) return;
    const parsed = workspaceRename.safeParse(form);
    if (!parsed.success) {
      setErrors({ name: parsed.error.issues[0]?.message });
      nameField.current?.focus();
      return;
    }
    setPending(true);
    try {
      update(await request(path, workspaceSettings, { method: 'PUT', body: parsed.data }));
      setForm(undefined);
      setResult('saved');
    } catch {
      setResult('failed');
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      {!settings.canEdit && <ReadOnlyNotice owner={settings.owner} />}
      {result === 'saved' && (
        <Status>
          <Notice title="Изменения сохранены" description="Новое название видно участникам пространства." icon="check" />
        </Status>
      )}
      {result === 'failed' && (
        <Status>
          <Notice
            title="Не удалось сохранить"
            description="Нет связи с сервером. Изменения остались в форме. Повторите, когда связь восстановится."
            tone="warning"
            icon="warning"
          />
        </Status>
      )}
      <Section label="Сведения">
        {form ? (
          <form
            className="settings-form"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              void save();
            }}
          >
            <Field
              ref={nameField as React.Ref<HTMLInputElement>}
              label="Название пространства"
              value={form.name}
              controlled
              error={errors.name}
              onChange={(event) => {
                setForm({ ...form, name: event.target.value });
                setErrors({});
              }}
            />
            <Field
              kind="textarea"
              label="Описание пространства"
              rows={2}
              value={form.description}
              controlled
              onChange={(event) => setForm({ ...form, description: event.target.value })}
            />
            <div className="kms-actions">
              <Button type="submit" disabled={pending}>
                Сохранить
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setForm(undefined);
                  setResult(undefined);
                  requestAnimationFrame(() => editButton.current?.focus());
                }}
              >
                Отмена
              </Button>
            </div>
          </form>
        ) : (
          <>
            <SettingRow label="Название" description={settings.name}>
              {settings.canEdit && (
                <Button
                  variant="secondary"
                  ref={editButton}
                  onClick={() => {
                    setResult(undefined);
                    setForm({ name: settings.name, description: settings.description });
                  }}
                >
                  Изменить
                </Button>
              )}
            </SettingRow>
            <SettingRow label="Описание" description={settings.description || 'Описания нет.'} />
          </>
        )}
      </Section>
      {settings.module && (
        <Section label="Подключённые модули">
          <SettingRow label="Модуль НРИ" description="Пак D&D 2024, источники правил и внешние справочники">
            {settings.canEdit ? (
              <Button variant="secondary" onClick={openModule}>
                Открыть настройки модуля
              </Button>
            ) : (
              <Select tone="success">Включён</Select>
            )}
          </SettingRow>
        </Section>
      )}
    </>
  );
}

function Members({
  settings,
  path,
  update,
}: {
  settings: WorkspaceSettings;
  path: string;
  update: (next: WorkspaceSettings) => void;
}) {
  const base = '/workspaces/' + encodeURIComponent(path);
  const [inviting, setInviting] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState<{ title: string; description: string }>();
  const [revoke, setRevoke] = useState<{ id: string; name: string; trigger: HTMLElement | null }>();
  const requestId = useRef(crypto.randomUUID());
  const inviteButton = useRef<HTMLButtonElement | null>(null);
  const emailField = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (inviting) emailField.current?.focus();
  }, [inviting]);
  const people = settings.members.map((person) => ({
    name: person.name,
    role: person.role === 'owner' ? 'Владелец пространства' : 'Участник',
    meta: person.you ? 'Вы' : undefined,
    you: person.you,
    actionLabel: settings.canEdit && !person.you && person.role !== 'owner' ? 'Отозвать доступ' : undefined,
    danger: true,
    onAction: () =>
      setRevoke({ id: person.id, name: person.name, trigger: document.activeElement as HTMLElement }),
  }));

  async function send() {
    const parsed = inviteMember.safeParse({ email: email.trim(), requestId: requestId.current });
    if (!parsed.success) {
      setError('Введите полный адрес, например ira@example.test.');
      emailField.current?.focus();
      return;
    }
    update(await request(base + '/invitations', workspaceSettings, { method: 'POST', body: parsed.data }));
    requestId.current = crypto.randomUUID();
    setInviting(false);
    setEmail('');
    setNotice({ title: 'Приглашение отправлено', description: parsed.data.email + ' получит письмо со ссылкой для входа.' });
  }

  return (
    <>
      {!settings.canEdit && <ReadOnlyNotice owner={settings.owner} />}
      {notice && (
        <Status key={notice.title + notice.description}>
          <Notice title={notice.title} description={notice.description} icon="check" />
        </Status>
      )}
      <Section label="Участники пространства">
        <MemberList label="Участники" items={people} readOnly={!settings.canEdit} />
        {settings.canEdit && !inviting && (
          <div className="kms-actions">
            <Button
              icon="mail"
              ref={inviteButton}
              onClick={() => {
                setNotice(undefined);
                setInviting(true);
              }}
            >
              Пригласить участника
            </Button>
          </div>
        )}
      </Section>
      {settings.canEdit && inviting && (
        <Section label="Новое приглашение">
          <form
            className="settings-form"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              void send();
            }}
          >
            <Field
              ref={emailField as React.Ref<HTMLInputElement>}
              kind="email"
              label="Электронная почта"
              autoComplete="email"
              placeholder="name@example.test"
              value={email}
              controlled
              error={error || undefined}
              onChange={(event) => {
                setEmail(event.target.value);
                setError('');
              }}
            />
            <div className="kms-actions">
              <Button type="submit" icon="mail">
                Отправить приглашение
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setInviting(false);
                  setError('');
                  requestAnimationFrame(() => inviteButton.current?.focus());
                }}
              >
                Отмена
              </Button>
            </div>
          </form>
        </Section>
      )}
      {settings.canEdit && (
        <Section label="Приглашения">
          <MemberList
            label="Ожидающие приглашения"
            emptyTitle="Нет ожидающих приглашений"
            emptyDescription="Отправленные приглашения появятся здесь до ответа."
            items={(settings.invitations ?? []).map((invite) => ({
              name: invite.email,
              meta: 'Ожидает ответа',
              pending: true,
              actionLabel: 'Отменить приглашение',
              onAction: async () => {
                update(
                  await request(base + '/invitations/' + encodeURIComponent(invite.token) + '/cancel', workspaceSettings, {
                    method: 'POST',
                  }),
                );
                setNotice({ title: 'Приглашение отменено', description: 'Ссылка из письма больше не даёт доступа.' });
              },
            }))}
          />
        </Section>
      )}
      {revoke && (
        <div className="settings-nested">
          <ConfirmDialog
            title={'Отозвать доступ у ' + (genitive[revoke.id]?.[0] ?? revoke.name) + '?'}
            description={
              revoke.name +
              ' больше не сможет открыть материалы пространства. ' +
              (genitive[revoke.id]?.[1] ?? 'Его') +
              ' личные заметки останутся в пространстве.'
            }
            confirmLabel="Отозвать доступ"
            tone="danger"
            placement="top"
            onCancel={() => {
              revoke.trigger?.focus();
              setRevoke(undefined);
            }}
            onConfirm={async () => {
              update(await request(base + '/members/' + revoke.id + '/revoke', workspaceSettings, { method: 'POST' }));
              const [name, pronoun] = genitive[revoke.id] ?? [revoke.name, 'Его'];
              setRevoke(undefined);
              setNotice({
                title: 'Доступ ' + name + ' отозван',
                description: pronoun + ' личные заметки остались в пространстве.',
              });
            }}
          />
        </div>
      )}
    </>
  );
}

function Files({
  settings,
  path,
  update,
}: {
  settings: WorkspaceSettings;
  path: string;
  update: (next: WorkspaceSettings) => void;
}) {
  const [draft, setDraft] = useState(settings.files);
  const [result, setResult] = useState<'saved' | 'failed'>();
  if (!settings.canEdit)
    return (
      <>
        <ReadOnlyNotice owner={settings.owner} />
        <Section label="Правила доступа">
          <SettingRow
            label="Доступ к файлам по умолчанию"
            description={fileDefaults.find((option) => option.value === settings.files.access)?.label}
          />
          <SettingRow
            label="Папки без доступных файлов"
            description={
              settings.files.folders === 'creators'
                ? 'Показываются участникам с правом создавать папки.'
                : 'Скрываются для всех без доступа к файлам.'
            }
          />
        </Section>
      </>
    );
  return (
    <>
      {result === 'saved' && (
        <Status>
          <Notice title="Правила сохранены" description="Файлы без своего доступа следуют новым правилам." icon="check" />
        </Status>
      )}
      {result === 'failed' && (
        <Status>
          <Notice
            title="Не удалось сохранить правила"
            description="Нет связи с сервером. Выбор остался в форме. Повторите, когда связь восстановится."
            tone="warning"
            icon="warning"
          />
        </Status>
      )}
      <Section label="Правила доступа">
        <form
          className="settings-form"
          onSubmit={async (event) => {
            event.preventDefault();
            try {
              update(await request(path + '/files', workspaceSettings, { method: 'PUT', body: draft }));
              setResult('saved');
            } catch {
              setResult('failed');
            }
          }}
        >
          <Field
            label="Доступ к файлам по умолчанию"
            kind="select"
            options={fileDefaults}
            value={draft.access}
            controlled
            hint="Свой доступ файла переопределяет доступ папки. Доступ папки переопределяет настройку пространства. Владелец пространства может открыть любой файл."
            onChange={(event) => {
              setDraft({ ...draft, access: event.target.value as WorkspaceSettings['files']['access'] });
              setResult(undefined);
            }}
          />
          <Field
            label="Папки без доступных файлов"
            kind="select"
            options={folderRules}
            value={draft.folders}
            controlled
            hint="Участники без права создавать папки видят только папки с файлами, к которым у них есть доступ."
            onChange={(event) => {
              setDraft({ ...draft, folders: event.target.value as WorkspaceSettings['files']['folders'] });
              setResult(undefined);
            }}
          />
          <div className="kms-actions">
            <Button type="submit">Сохранить правила</Button>
          </div>
        </form>
      </Section>
    </>
  );
}

function Export({
  settings,
  workspace,
  update,
}: {
  settings: WorkspaceSettings;
  workspace: Workspace;
  update: (next: WorkspaceSettings) => void;
}) {
  const base = '/workspaces/' + encodeURIComponent(workspace.id);
  const exported = settings.export ?? { state: 'idle', progress: 0 };
  async function start() {
    await request(base + '/export', z.unknown(), { method: 'POST' });
    update(await request(base + '/settings', workspaceSettings));
  }
  async function download() {
    const data = await request(base + '/export/archive', workspaceArchive);
    const blob = zip([
      { name: 'workspace.json', text: JSON.stringify(data.workspace, null, 2) },
      { name: 'pages.json', text: JSON.stringify(data.pages, null, 2) },
      { name: 'records.json', text: JSON.stringify(data.records, null, 2) },
    ]);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = workspace.name + '.zip';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
  return (
    <Section label="Архив пространства">
      <p className="settings-lead">
        В архив входят страницы, записи и связи между ними. Записи сохраняют свои идентификаторы.
      </p>
      {exported.state === 'idle' && (
        <Button icon="download" onClick={() => void start()}>
          Подготовить архив
        </Button>
      )}
      {exported.state === 'running' && (
        <TaskProgress
          title="Готовим архив"
          description="Собираем записи и проверяем связи. Можно закрыть настройки и вернуться позже."
          progress={exported.progress}
        />
      )}
      {exported.state === 'failed' && (
        <Status>
          <Notice
            title="Не удалось подготовить архив"
            description="Нет связи с сервером. Данные пространства сохранены. Повторите, когда связь восстановится."
            tone="warning"
            icon="warning"
          >
            <Button variant="secondary" icon="refresh" onClick={() => void start()}>
              Повторить
            </Button>
          </Notice>
        </Status>
      )}
      {exported.state === 'done' && (
        <Status>
          <Notice title="Архив готов" description={workspace.name + ' · ZIP'} icon="check">
            <Button icon="download" onClick={() => void download()}>
              Скачать архив
            </Button>
          </Notice>
        </Status>
      )}
    </Section>
  );
}

function Module({
  settings,
  workspace,
  member,
  update,
}: {
  settings: WorkspaceSettings;
  workspace: Workspace;
  member: string;
  update: (next: WorkspaceSettings) => void;
}) {
  // The member's own choice to hide the search notice about unconfigured references (S07-S7).
  const noticeKey = 'kms-search-notice:' + member + ':' + workspace.id;
  const [noticeHidden, setNoticeHidden] = useState(() => !!localStorage.getItem(noticeKey));
  const [noticeShown, setNoticeShown] = useState(false);
  const queryClient = useQueryClient();
  const base = '/workspaces/' + encodeURIComponent(workspace.id);
  const [versions, setVersions] = useState<Record<string, string>>({});
  const [menu, setMenu] = useState(false);
  const [result, setResult] = useState<'saved' | 'failed'>();
  const [probe, setProbe] = useState<'checking' | 'ok' | 'down'>('checking');
  const enabled = settings.reference.enabled;
  async function check(retry = false) {
    setProbe('checking');
    try {
      await request(base + '/references?q=5etools' + (retry ? '&retry=1' : ''), z.unknown());
      setProbe('ok');
    } catch {
      setProbe('down');
    }
  }
  useEffect(() => {
    if (enabled) void check();
  }, [enabled]);
  async function change(body: unknown) {
    try {
      update(await request(base + '/settings/module', workspaceSettings, { method: 'PUT', body }));
      void queryClient.invalidateQueries({ predicate: (query) => query.queryKey[0] !== 'workspace-settings' });
      return true;
    } catch {
      setResult('failed');
      return false;
    }
  }
  const sources = settings.sources.map((source) => ({
    title: source.title,
    lang: 'en',
    description: source.description,
    version: versions[source.id] ?? source.version,
    versions: source.versions,
  }));
  return (
    <>
      {!settings.canEdit && <ReadOnlyNotice owner={settings.owner} />}
      {result === 'saved' && (
        <Status>
          <Notice title="Версии сохранены" description="Поиск и цитаты используют выбранные версии." icon="check" />
        </Status>
      )}
      {result === 'failed' && (
        <Status>
          <Notice
            title="Не удалось сохранить"
            description="Нет связи с сервером. Выбор остался в форме. Повторите, когда связь восстановится."
            tone="warning"
            icon="warning"
          />
        </Status>
      )}
      <Section label="Пак игровой системы">
        <SettingRow label="D&D 2024" lang="en">
          <Select tone="success">Активен</Select>
        </SettingRow>
      </Section>
      <Section label="Источники правил">
        <SourceVersionList
          items={sources}
          readOnly={!settings.canEdit}
          emptyDescription="Добавьте источник, чтобы выбрать его версию."
          onVersionChange={(title, version) => {
            const id = settings.sources.find((source) => source.title === title)?.id;
            if (id) setVersions((current) => ({ ...current, [id]: version }));
            setResult(undefined);
          }}
        />
        {settings.canEdit && (
          <div className="kms-actions settings-sources">
            {!!sources.length && (
              <Button
                variant="secondary"
                onClick={async () => {
                  if (await change({ versions })) {
                    setVersions({});
                    setResult('saved');
                  }
                }}
              >
                Сохранить версии
              </Button>
            )}
            {!!settings.available.length && (
              <span className="settings-menu-anchor">
                <Button
                  variant="secondary"
                  icon="plus"
                  hasPopup="menu"
                  expanded={menu}
                  onClick={() => setMenu(!menu)}
                >
                  Добавить источник
                </Button>
                {menu && (
                  <div
                    className="kms-menu settings-menu"
                    role="menu"
                    aria-label="Доступные источники"
                    onKeyDown={(event) => {
                      const items = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]')];
                      const index = items.indexOf(document.activeElement as HTMLElement);
                      if (event.key === 'ArrowDown') items[(index + 1) % items.length]?.focus();
                      else if (event.key === 'ArrowUp') items[(index - 1 + items.length) % items.length]?.focus();
                      else if (event.key === 'Escape') {
                        event.stopPropagation();
                        setMenu(false);
                      } else return;
                      event.preventDefault();
                    }}
                    ref={(node) => node?.querySelector<HTMLElement>('[role="menuitem"]')?.focus()}
                  >
                    {settings.available.map((source) => (
                      <button
                        key={source.id}
                        type="button"
                        role="menuitem"
                        className="kms-menuitem"
                        lang="en"
                        onClick={async () => {
                          setMenu(false);
                          if (await change({ add: source.id })) setResult(undefined);
                        }}
                      >
                        {source.title}
                      </button>
                    ))}
                  </div>
                )}
              </span>
            )}
          </div>
        )}
      </Section>
      <Section label="Внешние справочники">
        <SettingRow
          label="5etools"
          description={
            settings.canEdit
              ? 'Поиск по заголовкам статей. Статьи открываются по ссылке.'
              : enabled
                ? 'Включён'
                : 'Выключен'
          }
        >
          {settings.canEdit && (
            <Field
              kind="select"
              label="5etools"
              hideLabel
              width={160}
              controlled
              value={enabled ? 'on' : 'off'}
              options={[
                { value: 'on', label: 'Включён' },
                { value: 'off', label: 'Выключен' },
              ]}
              onChange={(event) => void change({ reference: event.target.value === 'on' })}
            />
          )}
        </SettingRow>
        {settings.canEdit && !enabled && (
          <StatusLine>5etools выключен. Поиск показывает его как не подключённый.</StatusLine>
        )}
        {settings.canEdit && enabled && probe === 'checking' && <StatusLine>Проверяем 5etools…</StatusLine>}
        {settings.canEdit && enabled && probe === 'ok' && <StatusLine>5etools доступен</StatusLine>}
        {settings.canEdit && enabled && probe === 'down' && (
          <Notice
            title="5etools недоступен"
            description="Справочник не ответил. Проверьте подключение и повторите. Поиск по материалам пространства доступен."
            tone="warning"
            icon="warning"
          >
            <Button variant="secondary" icon="refresh" onClick={() => void check(true)}>
              Проверить ещё раз
            </Button>
          </Notice>
        )}
        {noticeHidden && (
          <SettingRow
            label="Уведомление в поиске"
            description="Вы скрыли уведомление «Справочники не подключены». Это касается только вас."
          >
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                localStorage.removeItem(noticeKey);
                setNoticeHidden(false);
                setNoticeShown(true);
              }}
            >
              Показывать снова
            </Button>
          </SettingRow>
        )}
        {noticeShown && (
          <Status>
            <StatusLine>Уведомление снова показывается в поиске.</StatusLine>
          </Status>
        )}
      </Section>
    </>
  );
}
