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
import {
  CANONICAL_PROFILE,
  CANONICAL_PROJECTS,
  CANONICAL_SERVICES,
  CANONICAL_SETTINGS_OVERRIDES,
  CANONICAL_SKILLS,
  REMOVED_PROJECT_SLUGS,
} from "@/data/portfolio";

const removedProjectSlugs = new Set<string>(REMOVED_PROJECT_SLUGS);

/**
 * Data helpers for the PUBLIC website.
 *
 * Every helper is defensive: if the database is not configured, or a
 * query fails, it falls back to the curated portfolio content so the site
 * still renders complete, useful pages instead of empty states.
 */

function envConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

/** Read site_settings key/value rows into a typed map merged over defaults. */
export async function getSettings(): Promise<SiteSettings> {
  const stored: Partial<SiteSettings> = {};

  if (envConfigured()) {
    try {
      const client = createPublicClient();
      const { data, error } = await client
        .from("site_settings")
        .select("key, value");

      if (!error) {
        const map = new Map<string, string>();
        for (const row of data ?? []) {
          if (row.key && row.value) map.set(row.key, row.value);
        }
        for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof SiteSettings)[]) {
          const value = map.get(key);
          if (value !== undefined) {
            (stored as unknown as Record<string, string>)[key] = value;
          }
        }
      }
    } catch {
      // Keep the curated defaults below.
    }
  }

  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    ...CANONICAL_SETTINGS_OVERRIDES,
  };
}

/** Get the public profile, falling back to the curated portfolio profile. */
export async function getProfile(): Promise<Profile | null> {
  if (envConfigured()) {
    try {
      const client = createPublicClient();
      const { data, error } = await client
        .from("profiles")
        .select("*")
        .limit(1)
        .maybeSingle();

      if (!error && data) {
        return {
          ...CANONICAL_PROFILE,
          ...(data as Partial<Profile>),
          name: (data as Partial<Profile>).name || CANONICAL_PROFILE.name,
          title: CANONICAL_PROFILE.title,
          bio: CANONICAL_PROFILE.bio,
          email: (data as Partial<Profile>).email || CANONICAL_PROFILE.email,
          location: (data as Partial<Profile>).location || CANONICAL_PROFILE.location,
          github_url: CANONICAL_PROFILE.github_url,
          linkedin_url: CANONICAL_PROFILE.linkedin_url,
          profile_image_url:
            (data as Partial<Profile>).profile_image_url ||
            CANONICAL_PROFILE.profile_image_url,
        };
      }
    } catch {
      // Return the curated profile below.
    }
  }

  return CANONICAL_PROFILE;
}

async function getStoredProjects(): Promise<Project[]> {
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

export async function getProjects(): Promise<Project[]> {
  const stored = await getStoredProjects();
  const knownSlugs = new Set(CANONICAL_PROJECTS.map((project) => project.slug));
  const extra = stored
    .filter(
      (project) =>
        project.slug &&
        !knownSlugs.has(project.slug) &&
        !removedProjectSlugs.has(project.slug),
    )
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));

  return [...CANONICAL_PROJECTS, ...extra];
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((p) => p.featured).concat(projects.filter((p) => !p.featured));
}

/** The public services list is curated and intentionally excludes experience claims. */
export async function getServices(): Promise<Service[]> {
  return CANONICAL_SERVICES;
}

/** The public skills list is curated and intentionally excludes confidence claims. */
export async function getSkills(): Promise<Skill[]> {
  return CANONICAL_SKILLS;
}

async function findProject(slug: string): Promise<ProjectWithImages | null> {
  const local = CANONICAL_PROJECTS.find((project) => project.slug === slug)
  if (local) return { ...local, images: [] }

  if (!envConfigured()) return null

  try {
    const client = createPublicClient();
    const { data, error } = await client
      .from("projects")
      .select("*, project_images(*)")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (error || !data) return null;

    const { project_images, ...project } = data as unknown as {
      project_images: ProjectWithImages["images"];
    } & Project;

    return { ...project, images: (project_images ?? []) as ProjectWithImages["images"] };
  } catch {
    return null;
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectWithImages | null> {
  if (removedProjectSlugs.has(slug)) return null;

  return findProject(slug);
}

export async function getAllProjectSlugs(): Promise<string[]> {
  const projects = await getProjects();
  return projects.map((project) => project.slug)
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
