import { createClient } from '@supabase/supabase-js';

/**
 * Client-side Supabase instance, used ONLY to kick off Google OAuth
 * (supabase.auth.signInWithOAuth) and read back the resulting session's
 * access_token. That token is then handed to our own Gateway via
 * POST /api/auth/google-sync — the frontend never talks to Supabase
 * for anything else (email/password auth stays on the Gateway).
 *
 * Requires VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.
 * Both are public/safe-for-frontend values from the Supabase project's
 * Settings -> API page (Project URL and anon/public key — never the
 * service-role key).
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

if (!supabase) {
  console.warn(
    'Google Sign-In is disabled: VITE_SUPABASE_URL and/or VITE_SUPABASE_ANON_KEY are missing from .env.'
  );
}
