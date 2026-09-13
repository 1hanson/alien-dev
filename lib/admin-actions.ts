"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import type { ContactMessageStatus } from "@/data/types"
import { isAdmin } from "@/lib/auth"
import { createServiceClient } from "@/lib/supabase/admin"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import {
  profileSchema,
  projectSchema,
  sanitizeInput,
  serviceSchema,
  settingsSchema,
  skillSchema,
  type SettingsInput,
} from "@/lib/validations"

export type ActionResult =
  | { ok: true; id?: string; message: string }
  | { ok: false; error: string }

/** Guard that every server action passes. */
async function requireAdmin(): Promise<void> {
  const admin = await isAdmin()
  if (!admin) redirect("/admin/login")
}

function revalidateContent(kind: "Project" | "Service" | "Skill", slug?: string) {
  revalidatePath("/", "layout")
  revalidatePath("/about")
  revalidatePath("/services")
  revalidatePath("/projects")
  if (kind === "Project") {
    revalidatePath("/projects/[slug]", "page")
    revalidatePath(`/projects/${slug ?? "_"}`, "page")
  }
  revalidatePath("/admin")
}

function emptyToNull(value: string | undefined): string | null {
  return value && value.trim().length > 0 ? value.trim() : null
}

/* -------------------------------------- Projects -------------------------------------- */

export interface ProjectImageInput {
  url: string
  existingId?: string
}

export async function createProject(
  rawInput: unknown,
  rawImages: ProjectImageInput[]
): Promise<ActionResult> {
  await requireAdmin()

  const parsed = projectSchema.safeParse(rawInput)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid project data." }
  }
  const input = parsed.data

  try {
    const client = createServiceClient()
    const { data: maxRow } = await client
      .from("projects")
      .select("display_order")
      .order("display_order", { ascending: false })
      .limit(1)
      .maybeSingle()
    const nextOrder = ((maxRow?.display_order as number | undefined) ?? 0) + 1

    const { data, error } = await client
      .from("projects")
      .insert({
        title: sanitizeInput(input.title),
        slug: input.slug.toLowerCase(),
        short_description: emptyToNull(input.short_description),
        description: emptyToNull(input.description),
        problem: emptyToNull(input.problem),
        solution: emptyToNull(input.solution),
        outcome: emptyToNull(input.outcome),
        category: emptyToNull(input.category),
        image_url: emptyToNull(input.image_url),
        live_url: emptyToNull(input.live_url),
        github_url: emptyToNull(input.github_url),
        technologies: input.technologies.map((t) => sanitizeInput(t)).filter(Boolean),
        features: input.features.map((f) => sanitizeInput(f)).filter(Boolean),
        featured: input.featured,
        is_active: input.is_active,
        display_order: nextOrder,
      })
      .select("id")
      .single()

    if (error) throw error
    if (!data) throw new Error("Created project returned no id.")

    const projectId = data.id as string
    const images = (rawImages ?? [])
      .filter((i) => i.url)
      .map((img, index) => ({
        project_id: projectId,
        image_url: img.url,
        display_order: index,
        alt_text: null,
      }))
    if (images.length > 0) {
      const { error: imageError } = await client.from("project_images").insert(images)
      if (imageError) throw imageError
    }

    revalidateContent("Project", input.slug)
    return { ok: true, id: projectId, message: "Project created." }
  } catch (error) {
    console.error("[admin] createProject failed:", error)
    return { ok: false, error: "Failed to create project." }
  }
}

export async function updateProject(
  projectId: string,
  rawInput: unknown,
  rawImages: ProjectImageInput[]
): Promise<ActionResult> {
  await requireAdmin()

  const parsed = projectSchema.safeParse(rawInput)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid project data." }
  }
  const input = parsed.data

  try {
    const client = createServiceClient()

    const { data: existing } = await client
      .from("projects")
      .select("slug")
      .eq("id", projectId)
      .maybeSingle()
    const oldSlug = existing?.slug as string | undefined

    const { error } = await client
      .from("projects")
      .update({
        title: sanitizeInput(input.title),
        slug: input.slug.toLowerCase(),
        short_description: emptyToNull(input.short_description),
        description: emptyToNull(input.description),
        problem: emptyToNull(input.problem),
        solution: emptyToNull(input.solution),
        outcome: emptyToNull(input.outcome),
        category: emptyToNull(input.category),
        image_url: emptyToNull(input.image_url),
        live_url: emptyToNull(input.live_url),
        github_url: emptyToNull(input.github_url),
        technologies: input.technologies.map((t) => sanitizeInput(t)).filter(Boolean),
        features: input.features.map((f) => sanitizeInput(f)).filter(Boolean),
        featured: input.featured,
        is_active: input.is_active,
      })
      .eq("id", projectId)

    if (error) throw error

    // Reconcile gallery images.
    const { data: currentRows } = await client
      .from("project_images")
      .select("id, image_url, display_order")
      .eq("project_id", projectId)

    const desired = (rawImages ?? []).filter((i) => i.url)
    const current = (currentRows ?? []) as { id: string; image_url: string }[]

    const keep = new Set(
      desired
        .filter((img) => img.existingId)
        .map((img) => img.existingId)
    )
    const removed = current.filter((row) => !keep.has(row.id))
    if (removed.length > 0) {
      await client
        .from("project_images")
        .delete()
        .in("id", removed.map((row) => row.id))
    }

    for (const [index, img] of desired.entries()) {
      if (img.existingId) {
        await client
          .from("project_images")
          .update({ image_url: img.url, display_order: index })
          .eq("id", img.existingId)
      } else {
        await client.from("project_images").insert({
          project_id: projectId,
          image_url: img.url,
          display_order: index,
          alt_text: null,
        })
      }
    }

    if (oldSlug && oldSlug !== input.slug) {
      revalidateContent("Project", oldSlug)
    }
    revalidateContent("Project", input.slug)
    return { ok: true, id: projectId, message: "Project updated." }
  } catch (error) {
    console.error("[admin] updateProject failed:", error)
    return { ok: false, error: "Failed to update project." }
  }
}

export async function deleteProject(projectId: string): Promise<ActionResult> {
  await requireAdmin()
  try {
    const client = createServiceClient()
    const { data: proj } = await client
      .from("projects")
      .select("slug")
      .eq("id", projectId)
      .maybeSingle()

    await client.from("project_images").delete().eq("project_id", projectId)
    const { error } = await client.from("projects").delete().eq("id", projectId)
    if (error) throw error

    revalidateContent("Project", proj?.slug as string | undefined)
    return { ok: true, message: "Project deleted." }
  } catch (error) {
    console.error("[admin] deleteProject failed:", error)
    return { ok: false, error: "Failed to delete project." }
  }
}

export async function setProjectFeatured(projectId: string): Promise<ActionResult> {
  await requireAdmin()
  try {
    const client = createServiceClient()
    const { data: project } = await client
      .from("projects")
      .select("featured, slug")
      .eq("id", projectId)
      .maybeSingle()

    if (!project) return { ok: false, error: "Project not found." }

    await client.from("projects").update({ featured: !project.featured }).eq("id", projectId)
    revalidateContent("Project", project.slug as string)
    return { ok: true, message: project.featured ? "Unfeatured." : "Featured." }
  } catch (error) {
    console.error("[admin] setProjectFeatured failed:", error)
    return { ok: false, error: "Failed to update project." }
  }
}

export async function setProjectActive(projectId: string): Promise<ActionResult> {
  await requireAdmin()
  try {
    const client = createServiceClient()
    const { data: project } = await client
      .from("projects")
      .select("is_active, slug")
      .eq("id", projectId)
      .maybeSingle()

    if (!project) return { ok: false, error: "Project not found." }

    await client.from("projects").update({ is_active: !project.is_active }).eq("id", projectId)
    revalidateContent("Project", project.slug as string)
    return { ok: true, message: project.is_active ? "Hidden from site." : "Published to site." }
  } catch (error) {
    console.error("[admin] setProjectActive failed:", error)
    return { ok: false, error: "Failed to update project." }
  }
}

/* -------------------------------------- Services -------------------------------------- */

export async function createService(rawInput: unknown): Promise<ActionResult> {
  await requireAdmin()
  const parsed = serviceSchema.safeParse(rawInput)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid service data." }
  }
  const input = parsed.data

  try {
    const client = createServiceClient()
    const { data: maxRow } = await client
      .from("services")
      .select("display_order")
      .order("display_order", { ascending: false })
      .limit(1)
      .maybeSingle()

    const { data, error } = await client
      .from("services")
      .insert({
        title: sanitizeInput(input.title),
        description: emptyToNull(input.description),
        icon: emptyToNull(input.icon),
        technologies: input.technologies,
        is_active: input.is_active,
        display_order: ((maxRow?.display_order as number | undefined) ?? 0) + 1,
      })
      .select("id")
      .single()

    if (error) throw error
    revalidateContent("Service", undefined)
    return { ok: true, id: data.id as string, message: "Service created." }
  } catch (error) {
    console.error("[admin] createService failed:", error)
    return { ok: false, error: "Failed to create service." }
  }
}

export async function updateService(serviceId: string, rawInput: unknown): Promise<ActionResult> {
  await requireAdmin()
  const parsed = serviceSchema.safeParse(rawInput)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid service data." }
  }
  const input = parsed.data

  try {
    const client = createServiceClient()
    const { error } = await client
      .from("services")
      .update({
        title: sanitizeInput(input.title),
        description: emptyToNull(input.description),
        icon: emptyToNull(input.icon),
        technologies: input.technologies,
        is_active: input.is_active,
      })
      .eq("id", serviceId)
    if (error) throw error

    revalidateContent("Service", undefined)
    return { ok: true, id: serviceId, message: "Service updated." }
  } catch (error) {
    console.error("[admin] updateService failed:", error)
    return { ok: false, error: "Failed to update service." }
  }
}

export async function deleteService(serviceId: string): Promise<ActionResult> {
  await requireAdmin()
  try {
    const client = createServiceClient()
    const { error } = await client.from("services").delete().eq("id", serviceId)
    if (error) throw error
    revalidateContent("Service", undefined)
    return { ok: true, message: "Service deleted." }
  } catch (error) {
    console.error("[admin] deleteService failed:", error)
    return { ok: false, error: "Failed to delete service." }
  }
}

/* -------------------------------------- Skills -------------------------------------- */

export async function createSkill(rawInput: unknown): Promise<ActionResult> {
  await requireAdmin()
  const parsed = skillSchema.safeParse(rawInput)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid skill data." }
  }
  const input = parsed.data

  try {
    const client = createServiceClient()
    const { data: maxRow } = await client
      .from("skills")
      .select("display_order")
      .order("display_order", { ascending: false })
      .limit(1)
      .maybeSingle()

    const { data, error } = await client
      .from("skills")
      .insert({
        name: sanitizeInput(input.name),
        category: emptyToNull(input.category),
        icon: emptyToNull(input.icon),
        proficiency: emptyToNull(input.proficiency),
        is_active: input.is_active,
        display_order: ((maxRow?.display_order as number | undefined) ?? 0) + 1,
      })
      .select("id")
      .single()

    if (error) throw error
    revalidateContent("Skill", undefined)
    return { ok: true, id: data.id as string, message: "Skill created." }
  } catch (error) {
    console.error("[admin] createSkill failed:", error)
    return { ok: false, error: "Failed to create skill." }
  }
}

export async function updateSkill(skillId: string, rawInput: unknown): Promise<ActionResult> {
  await requireAdmin()
  const parsed = skillSchema.safeParse(rawInput)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid skill data." }
  }
  const input = parsed.data

  try {
    const client = createServiceClient()
    const { error } = await client
      .from("skills")
      .update({
        name: sanitizeInput(input.name),
        category: emptyToNull(input.category),
        icon: emptyToNull(input.icon),
        proficiency: emptyToNull(input.proficiency),
        is_active: input.is_active,
      })
      .eq("id", skillId)
    if (error) throw error

    revalidateContent("Skill", undefined)
    return { ok: true, id: skillId, message: "Skill updated." }
  } catch (error) {
    console.error("[admin] updateSkill failed:", error)
    return { ok: false, error: "Failed to update skill." }
  }
}

export async function deleteSkill(skillId: string): Promise<ActionResult> {
  await requireAdmin()
  try {
    const client = createServiceClient()
    const { error } = await client.from("skills").delete().eq("id", skillId)
    if (error) throw error
    revalidateContent("Skill", undefined)
    return { ok: true, message: "Skill deleted." }
  } catch (error) {
    console.error("[admin] deleteSkill failed:", error)
    return { ok: false, error: "Failed to delete skill." }
  }
}

/* -------------------------------------- Messages -------------------------------------- */

export async function updateMessageStatus(
  messageId: string,
  status: ContactMessageStatus
): Promise<ActionResult> {
  await requireAdmin()
  try {
    const client = createServiceClient()
    const { error } = await client.from("contact_messages").update({ status }).eq("id", messageId)
    if (error) throw error
    revalidatePath("/admin")
    revalidatePath("/admin/messages")
    return { ok: true, message: `Message marked as ${status}.` }
  } catch (error) {
    console.error("[admin] updateMessageStatus failed:", error)
    return { ok: false, error: "Failed to update message." }
  }
}

export async function deleteMessage(messageId: string): Promise<ActionResult> {
  await requireAdmin()
  try {
    const client = createServiceClient()
    const { error } = await client.from("contact_messages").delete().eq("id", messageId)
    if (error) throw error
    revalidatePath("/admin")
    revalidatePath("/admin/messages")
    return { ok: true, message: "Message deleted." }
  } catch (error) {
    console.error("[admin] deleteMessage failed:", error)
    return { ok: false, error: "Failed to delete message." }
  }
}

/* -------------------------------------- Profile -------------------------------------- */

export async function updateProfile(rawInput: unknown): Promise<ActionResult> {
  await requireAdmin()
  const parsed = profileSchema.safeParse(rawInput)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid profile data." }
  }
  const input = parsed.data

  const payload: Record<string, unknown> = {
    name: emptyToNull(input.name),
    title: emptyToNull(input.title),
    bio: emptyToNull(input.bio),
    email: emptyToNull(input.email),
    location: emptyToNull(input.location),
    profile_image_url: emptyToNull(input.profile_image_url),
    github_url: emptyToNull(input.github_url),
    linkedin_url: emptyToNull(input.linkedin_url),
    x_url: emptyToNull(input.x_url),
    instagram_url: emptyToNull(input.instagram_url),
    whatsapp_url: emptyToNull(input.whatsapp_url),
    availability_status: emptyToNull(input.availability_status),
  }

  try {
    const client = createServiceClient()
    const { data: existing } = await client.from("profiles").select("id").limit(1).maybeSingle()

    if (existing) {
      const { error } = await client
        .from("profiles")
        .update(payload)
        .eq("id", existing.id as string)
      if (error) throw error
    } else {
      const { error } = await client.from("profiles").insert(payload)
      if (error) throw error
    }

    revalidatePath("/", "layout")
    revalidatePath("/about")
    return { ok: true, message: "Profile saved." }
  } catch (error) {
    console.error("[admin] updateProfile failed:", error)
    return { ok: false, error: "Failed to save profile." }
  }
}

/* -------------------------------------- Settings -------------------------------------- */

const SETTINGS_KEYS: (keyof SettingsInput & string)[] = [
  "site_name",
  "site_description",
  "hero_eyebrow",
  "hero_title",
  "hero_subtitle",
  "hero_description",
  "contact_email",
  "location",
  "availability",
  "github_url",
  "linkedin_url",
  "x_url",
  "instagram_url",
  "whatsapp_url",
  "resume_url",
]

export async function updateSettings(rawInput: unknown): Promise<ActionResult> {
  await requireAdmin()
  const parsed = settingsSchema.safeParse(rawInput)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid settings data." }
  }
  const input = parsed.data

  try {
    const client = createServiceClient()
    for (const key of SETTINGS_KEYS) {
      const value = input[key]
      if (value === undefined) continue
      const final = emptyToNull(value)
      const { error } = await client
        .from("site_settings")
        .upsert({ key, value: final }, { onConflict: "key" })
      if (error) throw error
    }

    revalidatePath("/", "layout")
    revalidatePath("/about")
    revalidatePath("/services")
    revalidatePath("/contact")
    return { ok: true, message: "Settings saved." }
  } catch (error) {
    console.error("[admin] updateSettings failed:", error)
    return { ok: false, error: "Failed to save settings." }
  }
}

/* -------------------------------------- Auth -------------------------------------- */

export async function signOut(): Promise<void> {
  const user = await isAdmin()
  if (!user) redirect("/admin/login")

  try {
    const supabase = await createServerSupabaseClient()
    await supabase.auth.signOut()
  } catch (error) {
    console.error("[admin] signOut failed:", error)
  }

  redirect("/admin/login")
}