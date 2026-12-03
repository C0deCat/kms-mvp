import { createContext, useContext, useState, type ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { account, type Account, type AccountId } from '@kms/contracts';
import { getAccount, request, setAccount } from './api';

type Session = {
  id?: AccountId;
  account?: Account;
  signIn: (id: AccountId) => void;
  signOut: () => void;
};
const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState(getAccount);
  const queryClient = useQueryClient();
  const profile = useQuery({
    queryKey: ['session', id],
    queryFn: ({ signal }) => request('/session', account, { signal }),
    enabled: !!id,
  });

  function update(next?: AccountId) {
    setAccount(next);
    void queryClient.cancelQueries();
    queryClient.removeQueries({ type: 'inactive' });
    setId(next);
  }
  return (
    <SessionContext.Provider
      value={{ id, account: profile.data, signIn: update, signOut: () => update() }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const session = useContext(SessionContext);
  if (!session) throw new Error('SessionProvider is required.');
  return session;
}
