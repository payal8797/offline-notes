import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../state/AuthContent';

export default function Shell() {
  const { session } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (session.status === 'anon') nav('/login', { replace: true });
  }, [session, nav]);

  if (session.status !== 'authed') {
    return <div style={{ padding: 20 }}>Loading…</div>;
  }

  return (
    <div className="shell">
      <h2>Welcome, {session.email}</h2>
    </div>
  );
}
