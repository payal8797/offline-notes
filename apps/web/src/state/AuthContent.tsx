import { createContext, useContext, useEffect, useState } from 'react';
import { getSupabase, isRealAuth } from '../lib/supabase';
import { fakeIsLoggedIn, fakeLogout } from '../lib/auth.fake';

type Session =
  | { status: 'checking' }
  | { status: 'anon' }
  | { status: 'authed'; email: string | null };

type AuthContextValue = {
  session: Session;
  logout: () => Promise<void>;
  real: boolean;
};

const AuthContext = createContext<AuthContextValue>({
  session: { status: 'checking' },
  logout: async () => {},
  real: false,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session>({ status: 'checking' });

  useEffect(() => {
    if (!isRealAuth) {
      setSession(fakeIsLoggedIn() ? { status: 'authed', email: 'local@fake.dev' } : { status: 'anon' });
      return;
    }

    const supabase = getSupabase();
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ? { status: 'authed', email: data.session.user?.email ?? null } : { status: 'anon' });
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_evt, sess) => {
      setSession(sess ? { status: 'authed', email: sess.user?.email ?? null } : { status: 'anon' });
    });

    return () => sub.subscription?.unsubscribe();
  }, []);

  async function logout() {
    if (isRealAuth) {
      await getSupabase()?.auth.signOut();
    } else {
      fakeLogout();
    }
    setSession({ status: 'anon' });
  }

  return (
    <AuthContext.Provider value={{ session, logout, real: isRealAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
