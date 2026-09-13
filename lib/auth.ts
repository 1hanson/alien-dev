import { createServerSupabaseClient } from "@/lib/supabase/server";

export interface SessionUser {
  id: string;
  email?: string;
  name?: string;
}

/** Returns the authenticated user from the request cookies, or null. */
export async function getSessionUser(): Promise<SessionUser | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;
    return {
      id: user.id,
      email: user.email ?? undefined,
      name: user.user_metadata?.name ?? user.email?.split("@")[0],
    };
  } catch {
    return null;
  }
}

/**
 * Server-side admin check. Combines a session check (frontend layers)
 * with a database-level admin_users lookup, so even a logged-in user
 * who is not an approved admin cannot operate.
 */
export async function isAdmin(): Promise<boolean> {
  const user = await getSessionUser();
  if (!user) return false;

  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.rpc("is_admin");
    if (error) return false;
    return Boolean(data);
  } catch {
    return false;
  }
}