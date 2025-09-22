/**
 * Fake localStorage-based auth for when Supabase env is missing.
 */
const SESSION_KEY = 'offline-notes.session';

export type AuthResult = { ok: true } | { ok: false; error: string };

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

export async function fakeLogin(email: string, password: string): Promise<AuthResult> {
  await sleep(500);
  if (!/.+@.+\..+/.test(email)) return { ok: false, error: 'Invalid email' };
  if (password.length < 6) return { ok: false, error: 'Password too short' };
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email }));
  return { ok: true };
}

export async function fakeRegister(email: string, password: string, confirm: string): Promise<AuthResult> {
  await sleep(500);
  if (password !== confirm) return { ok: false, error: 'Passwords do not match' };
  return fakeLogin(email, password);
}

export function fakeIsLoggedIn(): boolean {
  return Boolean(localStorage.getItem(SESSION_KEY));
}

export function fakeLogout() {
  localStorage.removeItem(SESSION_KEY);
}
