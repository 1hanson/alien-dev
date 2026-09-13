import { createPublicClient } from "@/lib/supabase/public";
import type {
  Project,
  ProjectWithImages,
  Profile,
  Service,
  SiteSettings,
  Skill,
} from "@/data/types";
import { DEFAULT_SETTINGS, type ContactMessage } from "@/data/types";

/**
 * Data helpers for the PUBLIC website.
 * Every helper is defensive: if the database is not configured, or a
 * query fails, it falls back to defaults / empty arrays so pages still
 * build and render (with empty states) instead of crashing.
 */

function envConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

/** Read site_settings key/value rows into a typed map merged over defaults. */
export async function getSettings(): Promise<SiteSettings> {
  if (!envConfigured()) return DEFAULT_SETTINGS;

  try {
    const client = createPublicClient();
    const { data, error } = await client
      .from("site_settings")
      .select("key, value");

    if (error) return DEFAULT_SETTINGS;

    const map = new Map<string, string>();
    for (const row of data ?? []) {
      if (row.key && row.value) map.set(row.key, row.value);
    }

    const merged: SiteSettings = { ...DEFAULT_SETTINGS };
    for (const key of Object.keys(merged) as (keyof SiteSettings)[]) {
      const value = map.get(key);
      if (value !== undefined) {
        (merged as unknown as Record<string, string>)[key] = value;
      }
    }
    return merged;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/** Get the public profile (first row of the profiles table). */
export async function getProfile(): Promise<Profile | null> {
  if (!envConfigured()) return null;

  try {
    const client = createPublicClient();
    const { data, error } = await client
      .from("profiles")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (error) return null;
    return data;
  } catch {
    return null;
  }
}

export async function getProjects(): Promise<Project[]> {
  if (!envConfigured()) return [];

  try {
    const client = createPublicClient();
    const { data, error } = await client
      .from("projects")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error) return [];
    return (data ?? []) as Project[];
  } catch {
    return [];
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((p) => p.featured).concat(projects.filter((p) => !p.featured));
}

export async function getServices(): Promise<Service[]> {
  if (!envConfigured()) return [];

  try {
    const client = createPublicClient();
    const { data, error } = await client
      .from("services")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error) return [];
    return (data ?? []) as Service[];
  } catch {
    return [];
  }
}

export async function getSkills(): Promise<Skill[]> {
  if (!envConfigured()) return [];

  try {
    const client = createPublicClient();
    const { data, error } = await client
      .from("skills")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error) return [];
    return (data ?? []) as Skill[];
  } catch {
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectWithImages | null> {
  if (!envConfigured()) return null;

  try {
    const client = createPublicClient();
    const { data, error } = await client
      .from("projects")
      .select("*, project_images(*)")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (error) return null;
    if (!data) return null;

    const { project_images, ...project } = data as unknown as {
      project_images: ProjectWithImages["images"];
    } & Project;

    return { ...project, images: (project_images ?? []) as ProjectWithImages["images"] };
  } catch {
    return null;
  }
}

export async function getAllProjectSlugs(): Promise<string[]> {
  if (!envConfigured()) return [];

  try {
    const client = createPublicClient();
    const { data, error } = await client
      .from("projects")
      .select("slug")
      .eq("is_active", true);

    if (error) return [];
    return (data ?? []).map((row) => row.slug as string);
  } catch {
    return [];
  }
}

export async function getNewestMessages(): Promise<ContactMessage[]> {
  if (!envConfigured()) return [];

  try {
    const client = createPublicClient();
    const { data, error } = await client
      .from("contact_messages")
      .select("id, name, email, subject, status, created_at")
      .eq("status", "new")
      .order("created_at", { ascending: false })
      .limit(5);

    if (error) return [];
    return (data ?? []) as ContactMessage[];
  } catch {
    return [];
  }
}