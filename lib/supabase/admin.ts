import { createClient } from "@supabase/supabase-js";

/**
 * SERVICE-ROLE client.
 *
 * WARNING: Possesses the service_role key which bypasses Row Level
 * Security. Never import this module from client components, never
 * send it to the browser, and never expose the key in a
 * NEXT_PUBLIC_ prefix. Only use in server-only modules / API routes
 * for trusted operations (e.g. seed scripts, server-side system jobs).
 */
export function createServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "Missing SUPABASE_SERVICE_ROLE_KEY. This key must never be exposed to the client."
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}