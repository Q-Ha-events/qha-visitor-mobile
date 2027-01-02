import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

function create() {
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('Faltam as variáveis do Supabase no .env.local');

  // Sem sessão por agora; o login trata disso mais tarde
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

let client: ReturnType<typeof create> | undefined;

export function getSupabase() {
  return (client ??= create());
}