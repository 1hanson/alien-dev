import { createBrowserClient } from "@supabase/ssr";

/**
 * Browser Supabase client. Persists the auth session in cookies,
 * so authenticated (admin) requests carry the user's JWT and are
 * checked against Row Level Security policies on the database.
 */
export function createBrowserSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing Supabase environment variables. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
  }

  return createBrowserClient(url, anonKey);
}