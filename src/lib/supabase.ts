import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isRealCredentials = 
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('placeholder') && 
  !supabaseAnonKey.includes('placeholder');

export const hasRealSupabase = isRealCredentials;
export const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true' || !hasRealSupabase;

if (!hasRealSupabase) {
  console.warn(
    '[Supabase] Credentials not configured. Auto-enabling Demo Mode.'
  );
}

// Use placeholder if not configured to avoid crash
export const supabase = createClient(
  isRealCredentials ? supabaseUrl : 'https://placeholder.supabase.co',
  isRealCredentials ? supabaseAnonKey : 'placeholder_key'
);
