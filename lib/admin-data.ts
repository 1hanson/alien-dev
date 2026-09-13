import "server-only"

import type {
  ContactMessage,
  DashboardStats,
  Profile,
  ProjectWithImages,
  Service,
  SiteSettings,
  Skill,
} from "@/data/types"
import { DEFAULT_SETTINGS } from "@/data/types"
import { createServiceClient } from "@/lib/supabase/admin"

/**
 * Data helpers for the ADMIN dashboard.
 * These use the service-role client (bypasses RLS) and return full
 * rows including hidden/inactive items. Only ever import from server
 * components / actions behind an isAdmin() gate.
 */

export async function getAdminProfile(): Promise<Profile | null> {
  try {
    const client = createServiceClient()
    const { data } = await client.from("profiles").select("*").limit(1).maybeSingle()
    return (data as Profile | null) ?? null
  } catch (error) {
    console.error("[admin-data] getAdminProfile failed:", error)
    return null
  }
}

export async function getAdminSettings(): Promise<SiteSettings> {
  try {
    const client = createServiceClient()
    const { data, error } = await client.from("site_settings").select("key, value")
    if (error) return DEFAULT_SETTINGS

    const map = new Map<string, string>()
    for (const row of data ?? []) {
      if (row.key && row.value) map.set(row.key, row.value)
    }

    const merged: SiteSettings = { ...DEFAULT_SETTINGS }
    for (const key of Object.keys(merged) as (keyof SiteSettings)[]) {
      const value = map.get(key)
      if (value !== undefined) (merged as unknown as Record<string, string>)[key] = value
    }
    return merged
  } catch {
    return DEFAULT_SETTINGS
  }
}

export async function getAdminProjects(): Promise<ProjectWithImages[]> {
  try {
    const client = createServiceClient()
    const { data, error } = await client
      .from("projects")
      .select("*, project_images(*)")
      .order("display_order", { ascending: true })

    if (error) return []
    return (data ?? []).map((row) => {
      const { project_images, ...project } = row as unknown as {
        project_images: ProjectWithImages["images"]
      } & ProjectWithImages
      return { ...project, images: project_images ?? [] }
    })
  } catch (error) {
    console.error("[admin-data] getAdminProjects failed:", error)
    return []
  }
}

export async function getAdminProject(id: string): Promise<ProjectWithImages | null> {
  try {
    const client = createServiceClient()
    const { data } = await client
      .from("projects")
      .select("*, project_images(*)")
      .eq("id", id)
      .maybeSingle()

    if (!data) return null
    const { project_images, ...project } = data as unknown as {
      project_images: ProjectWithImages["images"]
    } & ProjectWithImages
    return { ...project, images: project_images ?? [] }
  } catch (error) {
    console.error("[admin-data] getAdminProject failed:", error)
    return null
  }
}

export async function getAdminServices(): Promise<Service[]> {
  try {
    const client = createServiceClient()
    const { data, error } = await client
      .from("services")
      .select("*")
      .order("display_order", { ascending: true })
    if (error) return []
    return (data ?? []) as Service[]
  } catch (error) {
    console.error("[admin-data] getAdminServices failed:", error)
    return []
  }
}

export async function getAdminSkills(): Promise<Skill[]> {
  try {
    const client = createServiceClient()
    const { data, error } = await client
      .from("skills")
      .select("*")
      .order("display_order", { ascending: true })
    if (error) return []
    return (data ?? []) as Skill[]
  } catch (error) {
    console.error("[admin-data] getAdminSkills failed:", error)
    return []
  }
}

export async function getAdminMessages(): Promise<ContactMessage[]> {
  try {
    const client = createServiceClient()
    const { data, error } = await client
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false })
    if (error) return []
    return (data ?? []) as ContactMessage[]
  } catch (error) {
    console.error("[admin-data] getAdminMessages failed:", error)
    return []
  }
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const empty: DashboardStats = {
    totalProjects: 0,
    featuredProjects: 0,
    activeServices: 0,
    skillsCount: 0,
    contactMessages: 0,
    unreadMessages: 0,
  }

  try {
    const client = createServiceClient()

    const projects = await client
      .from("projects")
      .select("featured", { count: "exact", head: true })
    const featured = await client
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("featured", true)
    const services = await client
      .from("services")
      .select("id", { count: "exact", head: true })
      .eq("is_active", true)
    const skills = await client.from("skills").select("id", { count: "exact", head: true })
    const messages = await client
      .from("contact_messages")
      .select("id", { count: "exact", head: true })
    const unread = await client
      .from("contact_messages")
      .select("id", { count: "exact", head: true })
      .eq("status", "new")

    return {
      totalProjects: projects.count ?? 0,
      featuredProjects: featured.count ?? 0,
      activeServices: services.count ?? 0,
      skillsCount: skills.count ?? 0,
      contactMessages: messages.count ?? 0,
      unreadMessages: unread.count ?? 0,
    }
  } catch (error) {
    console.error("[admin-data] getDashboardStats failed:", error)
    return empty
  }
}