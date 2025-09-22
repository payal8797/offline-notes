import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { ENV } from './env';

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (client) return client;
  if (!ENV.supabaseUrl || !ENV.supabaseAnonKey) return null;
  client = createClient(ENV.supabaseUrl, ENV.supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
  return client;
}

export const isRealAuth = Boolean(ENV.supabaseUrl && ENV.supabaseAnonKey);
