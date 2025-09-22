/**
 * Env helper: reads Vite's exposed variables.
 * Warns if missing, so we can fallback to fake auth in dev.
 */
type Env = {
  VITE_SUPABASE_URL?: string;
  VITE_SUPABASE_ANON_KEY?: string;
};

const raw = import.meta.env as unknown as Env;

export const ENV = {
  supabaseUrl: raw.VITE_SUPABASE_URL?.trim(),
  supabaseAnonKey: raw.VITE_SUPABASE_ANON_KEY?.trim(),
};

if (!ENV.supabaseUrl || !ENV.supabaseAnonKey) {
  console.warn('[ENV] Missing Supabase keys — running in fake auth mode.');
}
