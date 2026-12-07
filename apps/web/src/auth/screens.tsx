import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
  acceptInvitation,
  declineInvitation,
  invitation,
  workspaceList,
  type ApiFailure,
} from '@kms/contracts';
import { AuthCard, Button, Notice, WorkspaceList } from '@kms/ui';
import { ApiError, draftKey, request } from '../api';
import { address } from '../scenarios';
import { useSession } from '../session';
import { useGoogle } from './google';

function AuthStage({ children }: { children: ReactNode }) {
  return <main className="auth-stage">{children}</main>;
}

export function SignIn({ onDone }: { onDone?: () => void }) {
  const session = useSession();
  const google = useGoogle((id) => {
    session.signIn(id);
    onDone?.();
  });
  return (
    <AuthStage>
      <AuthCard
        title="Вход в KMS"
        notice={google.notice}
        description={
          google.state === 'pending'
            ? 'Завершите вход в окне Google. Если окна не видно, вернитесь на вкладку с ним.'
            : 'Страницы, базы, файлы и поиск по ним в общих пространствах. Аккаунт создаётся при первом входе.'
        }
        foot="KMS получает от Google только имя, адрес почты и фото профиля."
      >
        {google.action()}
      </AuthCard>
    </AuthStage>
  );
}

const inviteQuery = (token: string) => '/invitations/' + encodeURIComponent(token);
const expiry = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' });

export function InvitationScreen({ token }: { token: string }) {
  const session = useSession();
  const [declined, setDeclined] = useState<string>();
  const google = useGoogle(session.signIn);
  const info = useQuery({
    queryKey: ['invite', token, session.id],
    queryFn: ({ signal }) => request(inviteQuery(token), invitation, { signal }),
  });
  const accept = useMutation({
    mutationFn: () => request(inviteQuery(token) + '/accept', acceptInvitation, { method: 'POST' }),
    onSuccess: (data) => location.assign(address('/w/' + data.workspaceId)),
    onError: () => {
      void info.refetch();
    },
  });
  const decline = useMutation({
    mutationFn: () =>
      request(inviteQuery(token) + '/decline', declineInvitation, { method: 'POST' }),
    onSuccess: (data) => setDeclined(data.name),
    onError: () => {
      void info.refetch();
    },
  });

  if (declined)
    return (
      <AuthStage>
        <AuthCard
          icon="close"
          title={'Вы отклонили приглашение в «' + declined + '»'}
          description="Ссылка больше не действует. Если передумаете, попросите прислать новое приглашение."
        >
          <Button href={address('/')}>К моим пространствам</Button>
        </AuthCard>
      </AuthStage>
    );

  if (info.isError) return <LoadError retry={() => void info.refetch()} />;
  const data = info.data;
  if (!data)
    return (
      <AuthStage>
        <p role="status">Проверяем приглашение…</p>
      </AuthStage>
    );

  if (data.status === 'expired')
    return (
      <AuthStage>
        <AuthCard
          icon="clock"
          title="Это приглашение больше не действует"
          description="Приглашения действуют 7 дней. Владелец также может отменить приглашение. Попросите прислать новое."
        >
          <Button href={address('/')}>К моим пространствам</Button>
        </AuthCard>
      </AuthStage>
    );

  if (data.status === 'accepted')
    return (
      <AuthStage>
        <AuthCard
          icon="check"
          title={'Вы уже участник «' + data.name + '»'}
          description="Повторно принимать приглашение не нужно."
        >
          <Button href={address('/w/' + data.workspaceId)}>Открыть пространство</Button>
        </AuthCard>
      </AuthStage>
    );

  if (data.status === 'wrong-account')
    return (
      <AuthStage>
        <AuthCard
          icon="mail"
          tone="warning"
          title="Приглашение отправлено на другой адрес"
          description={
            data.inviter +
            ' пригласила ' +
            data.maskedEmail +
            '. Войдите нужным аккаунтом или попросите новое приглашение.'
          }
          account={session.account && { ...session.account, switchLabel: false }}
          notice={google.notice}
        >
          {google.action('Войти другим аккаунтом')}
        </AuthCard>
      </AuthStage>
    );

  const details = [
    { label: 'Пригласила', value: data.inviter, person: true },
    { label: 'Роль', value: 'Участник' },
    { label: 'Для адреса', value: data.status === 'ready' ? data.email : data.maskedEmail },
    { label: 'Действует до', value: expiry.format(data.expiresAt) },
  ];

  if (data.status === 'sign-in')
    return (
      <AuthStage>
        <AuthCard
          title={data.inviter + ' приглашает вас в «' + data.name + '»'}
          description="Войдите через Google аккаунтом, на который пришло приглашение."
          details={details}
          notice={google.notice}
          foot="Адрес скрыт до входа. Без входа приглашение не примется."
        >
          {google.action('Войти через Google и принять')}
        </AuthCard>
      </AuthStage>
    );

  const pending = accept.isPending || decline.isPending;
  return (
    <AuthStage>
      <AuthCard
        title={'Приглашение в «' + data.name + '»'}
        description="Вы примете его как этот аккаунт. Пространство появится в списке ваших пространств."
        details={details}
        account={
          session.account && {
            ...session.account,
            switchLabel: google.state === 'idle' ? undefined : false,
          }
        }
        onSwitchAccount={google.start}
        notice={google.notice}
      >
        {google.state !== 'idle' && google.action('Сменить аккаунт')}
        <Button disabled={pending || google.state === 'pending'} onClick={() => accept.mutate()}>
          Принять приглашение
        </Button>
        <Button
          variant="secondary"
          disabled={pending || google.state === 'pending'}
          onClick={() => decline.mutate()}
        >
          Отклонить
        </Button>
      </AuthCard>
    </AuthStage>
  );
}

export function AccessLost({ failure, workspaceId }: { failure: ApiFailure; workspaceId: string }) {
  const session = useSession();
  const google = useGoogle(session.signIn);
  const heading = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const title = heading.current?.querySelector('h1');
    if (title) {
      title.tabIndex = -1;
      title.focus();
    }
    if (failure.code === 'revoked') sessionStorage.removeItem(draftKey(workspaceId));
  }, [failure.code, workspaceId]);
  const others = useQuery({
    queryKey: ['list-after-denial', session.id, failure.knownWorkspace],
    queryFn: ({ signal }) => request('/workspaces', workspaceList, { signal }),
  });
  return (
    <AuthStage>
      <div ref={heading}>
        <AuthCard
          icon="lock"
          title={
            failure.knownWorkspace
              ? 'У вас больше нет доступа к «' + failure.knownWorkspace + '»'
              : 'Пространство недоступно'
          }
          description={
            failure.knownWorkspace
              ? 'Владелец пространства отозвал ваш доступ. Его страницы, базы, файлы и поиск вам больше не открываются, в том числе по сохранённым ссылкам.'
              : 'Проверьте ссылку или откройте одно из своих пространств.'
          }
          account={
            session.account && {
              ...session.account,
              switchLabel: google.state === 'idle' ? 'Войти другим аккаунтом' : false,
            }
          }
          onSwitchAccount={google.start}
          foot={
            failure.knownWorkspace
              ? 'Если это ошибка, попросите владельца пространства пригласить вас снова. Новое приглашение придёт на вашу почту.'
              : undefined
          }
          notice={
            failure.lostEdits ? (
              <Notice
                tone="warning"
                title="Несохранённые изменения потеряны."
                description="После отзыва доступа сохранить их не удалось."
              />
            ) : (
              google.notice
            )
          }
          after={
            <WorkspaceList
              create={false}
              items={others.data?.map((w) => ({ name: w.name, href: address('/w/' + w.id) })) ?? []}
            />
          }
        >
          {(google.state !== 'idle' || !session.account) && google.action('Войти другим аккаунтом')}
        </AuthCard>
      </div>
    </AuthStage>
  );
}

export function LoadError({ retry }: { retry: () => void }) {
  return (
    <AuthStage>
      <AuthCard
        icon="cloudOff"
        tone="warning"
        title="Нет связи с KMS"
        description="Проверьте подключение и попробуйте ещё раз."
      >
        <Button variant="secondary" icon="refresh" onClick={retry}>
          Повторить
        </Button>
      </AuthCard>
    </AuthStage>
  );
}

export function isAccessError(error: unknown): error is ApiError {
  return (
    error instanceof ApiError && (error.data.code === 'revoked' || error.data.code === 'denied')
  );
}
