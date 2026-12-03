import { useEffect, useRef, useState } from 'react';
import { accountId, type AccountId } from '@kms/contracts';
import { AuthCard, Button, GoogleButton, Notice } from '@kms/ui';
import { accounts } from '../mocks/seed';

type Outcome = 'idle' | 'pending' | 'failed';

export function useGoogle(onAuthenticated: (id: AccountId) => void) {
  const [state, setState] = useState<Outcome>('idle');
  const buttonRef = useRef<HTMLButtonElement>(null);
  const stop = useRef<(() => void) | undefined>(undefined);
  useEffect(() => () => stop.current?.(), []);
  useEffect(() => {
    if (state !== 'idle') buttonRef.current?.focus();
  }, [state]);

  function start() {
    if (stop.current) return;
    const token = crypto.randomUUID();
    const popup = window.open(
      '/mock/google?request=' + token,
      'kms-google',
      'popup,width=440,height=580',
    );
    if (!popup) {
      setState('failed');
      return;
    }
    setState('pending');
    const interval = window.setInterval(() => {
      if (!popup.closed) return;
      finish();
      setState('failed');
    }, 200);
    function finish() {
      window.clearInterval(interval);
      window.removeEventListener('message', receive);
      stop.current = undefined;
    }
    function receive(event: MessageEvent) {
      if (event.origin !== location.origin || event.source !== popup || event.data?.token !== token)
        return;
      const account = accountId.safeParse(event.data.account);
      finish();
      if (account.success) {
        setState('idle');
        onAuthenticated(account.data);
      } else setState('failed');
    }
    stop.current = () => {
      finish();
      popup.close();
    };
    window.addEventListener('message', receive);
  }

  function action(label?: string) {
    return (
      <GoogleButton
        buttonRef={buttonRef}
        state={state === 'pending' ? 'pending' : undefined}
        onClick={start}
      >
        {state === 'failed' ? 'Повторить вход' : label}
      </GoogleButton>
    );
  }

  const notice =
    state === 'failed' ? (
      <Notice
        title="Не удалось войти через Google"
        tone="warning"
        description="Окно закрылось до конца входа, или Google не ответил. Попробуйте ещё раз."
      />
    ) : null;
  return { action, notice, start, state };
}

export function GooglePopup() {
  const token = new URLSearchParams(location.search).get('request');
  function finish(account?: AccountId) {
    window.opener?.postMessage({ token, account }, location.origin);
    window.close();
  }
  return (
    <main className="auth-stage">
      <AuthCard title="Вход через Google" description="Выберите тестовый аккаунт." brand={false}>
        {Object.values(accounts).map((account) => (
          <Button key={account.id} variant="secondary" onClick={() => finish(account.id)}>
            {account.name} · {account.email}
          </Button>
        ))}
        <Button variant="text" onClick={() => finish()}>
          Ошибка входа
        </Button>
      </AuthCard>
    </main>
  );
}
