"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { ImagePlus, Loader2, Star, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, TagInput, ToggleRow } from "@/components/admin/form"
import { createProject, type ProjectImageInput, updateProject } from "@/lib/admin-actions"
import type { ProjectWithImages } from "@/data/types"
import { cn } from "@/lib/utils"

interface ProjectFormProps {
  project?: ProjectWithImages | null
}

interface ImageRow {
  existingId?: string
  url: string
}

type FormState = {
  title: string
  slug: string
  category: string
  short_description: string
  description: string
  problem: string
  solution: string
  outcome: string
  image_url: string
  live_url: string
  github_url: string
  technologies: string[]
  features: string[]
  featured: boolean
  is_active: boolean
}

function emptyState(): FormState {
  return {
    title: "",
    slug: "",
    category: "",
    short_description: "",
    description: "",
    problem: "",
    solution: "",
    outcome: "",
    image_url: "",
    live_url: "",
    github_url: "",
    technologies: [],
    features: [],
    featured: false,
    is_active: true,
  }
}

function fromProject(project: ProjectWithImages): FormState {
  return {
    title: project.title,
    slug: project.slug,
    category: project.category ?? "",
    short_description: project.short_description ?? "",
    description: project.description ?? "",
    problem: project.problem ?? "",
    solution: project.solution ?? "",
    outcome: project.outcome ?? "",
    image_url: project.image_url ?? "",
    live_url: project.live_url ?? "",
    github_url: project.github_url ?? "",
    technologies: project.technologies ?? [],
    features: project.features ?? [],
    featured: project.featured,
    is_active: project.is_active,
  }
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
}

export function ProjectForm({ project }: ProjectFormProps) {
  const router = useRouter()
  const isEdit = Boolean(project)

  const [form, setForm] = useState<FormState>(() => (project ? fromProject(project) : emptyState()))
  const [images, setImages] = useState<ImageRow[]>(
    () => project?.images.map((img) => ({ existingId: img.id, url: img.image_url })) ?? []
  )
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function handleUpload(file: File) {
    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are supported.")
      return
    }

    setUploading(true)
    try {
      const body = new FormData()
      body.append("file", file)
      body.append("folder", form.slug || "project-images")

      const response = await fetch("/api/admin/upload", { method: "POST", body })
      const result = (await response.json()) as { url?: string; error?: string }

      if (!response.ok || !result.url) {
        toast.error(result.error ?? "Upload failed.")
        return
      }

      setImages((prev) => [...prev, { url: result.url! }])
      if (!form.image_url) set("image_url", result.url)
      toast.success("Image uploaded")
    } catch {
      toast.error("Upload failed.")
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit() {
    if (!form.title.trim() || !form.slug.trim()) {
      toast.error("Title and slug are required.")
      return
    }

    setSaving(true)
    try {
      const payload = {
        title: form.title,
        slug: form.slug,
        category: form.category,
        short_description: form.short_description,
        description: form.description,
        problem: form.problem,
        solution: form.solution,
        outcome: form.outcome,
        image_url: form.image_url,
        live_url: form.live_url,
        github_url: form.github_url,
        technologies: form.technologies,
        features: form.features,
        featured: form.featured,
        is_active: form.is_active,
      }

      const imageInput: ProjectImageInput[] = images.map((img) => ({
        existingId: img.existingId,
        url: img.url,
      }))

      const result = isEdit
        ? await updateProject(project!.id, payload, imageInput)
        : await createProject(payload, imageInput)

      if (result.ok) {
        toast.success(result.message)
        router.push("/admin/projects")
        router.refresh()
      } else {
        toast.error(result.error)
      }
    } catch {
      toast.error("Something went wrong.")
    } finally {
      setSaving(false)
    }
  }

  const galleryLength = images.length

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        handleSubmit()
      }}
      className="space-y-8"
    >
      {/* Core */}
      <section className="grid grid-cols-1 gap-5 rounded-xl border border-border bg-card p-5 md:grid-cols-2">
        <div className="space-y-5 md:col-span-2">
          <h2 className="font-display text-lg font-bold tracking-tight">Core info</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <Field label="Title" className="md:col-span-2">
              <Input
                value={form.title}
                onChange={(e) => {
                  const value = e.target.value
                  set("title", value)
                  if (!isEdit) set("slug", slugify(value))
                }}
                placeholder="e.g. BeKind Hotel — Website"
                required
              />
            </Field>
            <Field label="Slug" hint="Used in the URL: /projects/{slug}">
              <Input
                value={form.slug}
                onChange={(e) => set("slug", slugify(e.target.value))}
                placeholder="bekind-hotel"
                required
              />
            </Field>
            <Field label="Category" hint="e.g. Web Development, Linux / Bash, Go, Data / PostgreSQL, Design">
              <Input
                value={form.category}
                onChange={(e) => set("category", e.target.value)}
                placeholder="Web Development"
                list="project-categories"
              />
            </Field>
            <Field label="Short description" className="md:col-span-2" hint="One line shown on cards & search results.">
              <Textarea
                value={form.short_description}
                onChange={(e) => set("short_description", e.target.value)}
                rows={2}
              />
            </Field>
          </div>
        </div>

        <datalist id="project-categories">
          <option value="Web Development" />
          <option value="Linux / Bash" />
          <option value="Linux / System Administration" />
          <option value="Go" />
          <option value="Data / PostgreSQL" />
          <option value="Go / PostgreSQL" />
          <option value="Creative Design" />
          <option value="Graphic Design" />
        </datalist>

        <div className="space-y-5 md:col-span-2">
          <Field label="Full description" hint="Detail-page intro. Blank paragraphs are fine.">
            <Textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              rows={5}
            />
          </Field>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <Field label="Problem" className="md:col-span-1">
              <Textarea value={form.problem} onChange={(e) => set("problem", e.target.value)} rows={4} />
            </Field>
            <Field label="Solution">
              <Textarea value={form.solution} onChange={(e) => set("solution", e.target.value)} rows={4} />
            </Field>
            <Field label="Outcome">
              <Textarea value={form.outcome} onChange={(e) => set("outcome", e.target.value)} rows={4} />
            </Field>
          </div>
        </div>

        <div className="space-y-5 md:col-span-2">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Field label="Hero image URL">
              <Input
                value={form.image_url}
                onChange={(e) => set("image_url", e.target.value)}
                placeholder="https://… (or pick from gallery below)"
              />
            </Field>
            <Field label="Live URL" hint="Website, demo video or .apk download.">
              <Input
                value={form.live_url}
                onChange={(e) => set("live_url", e.target.value)}
                placeholder="https://example.com"
              />
            </Field>
            <Field label="GitHub URL">
              <Input
                value={form.github_url}
                onChange={(e) => set("github_url", e.target.value)}
                placeholder="https://github.com/…"
              />
            </Field>
          </div>
        </div>

        <div className="space-y-5 md:col-span-2">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Field label="Technologies">
              <TagInput value={form.technologies} onChange={(tags) => set("technologies", tags)} />
            </Field>
            <Field label="Features">
              <TagInput value={form.features} onChange={(tags) => set("features", tags)} />
            </Field>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:col-span-2 md:grid-cols-2">
          <ToggleRow
            checked={form.featured}
            onChange={(v) => set("featured", v)}
            label="Featured project"
            hint="Shown first on the home projects section."
          />
          <ToggleRow
            checked={form.is_active}
            onChange={(v) => set("is_active", v)}
            label="Visible on site"
            hint="Hide to take it down without deleting."
          />
        </div>
      </section>

      {/* Gallery */}
      <section className="rounded-xl border border-border bg-card p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight">Gallery ({galleryLength})</h2>
            <p className="text-xs text-muted-foreground">
              Images shown on the project page. Pick one as the hero image.
            </p>
          </div>
          <label className={cn("relative inline-flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-primary/50 px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-primary transition-colors hover:bg-primary/5", uploading && "pointer-events-none opacity-60")}>
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
            {uploading ? "Uploading…" : "Upload image"}
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              disabled={uploading}
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleUpload(file)
                e.target.value = ""
              }}
            />
          </label>
        </div>

        {images.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border py-8 text-center text-sm text-muted-foreground">
            No gallery images yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {images.map((image, index) => (
              <div key={image.existingId ?? `${image.url}-${index}`} className="group relative">
                <div className={cn("overflow-hidden rounded-lg border", form.image_url === image.url ? "border-2 border-primary" : "border-border")}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image.url} alt="" className="aspect-[4/3] w-full object-cover" />
                </div>
                <div className="mt-2 flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className={cn("h-7 px-2 font-mono text-[10px] uppercase tracking-[0.15em]", form.image_url === image.url && "text-primary")}
                    onClick={() => set("image_url", image.url)}
                  >
                    {form.image_url === image.url ? (
                      <Star className="mr-1 h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ) : (
                      <Star className="mr-1 h-3.5 w-3.5" />
                    )}
                    Hero
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="ml-auto h-7 w-7"
                    aria-label="Remove image"
                    onClick={() => {
                      setImages((prev) => prev.filter((_, i) => i !== index))
                      if (form.image_url === image.url) set("image_url", "")
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Actions */}
      <div className="flex items-center justify-between gap-3">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving || uploading}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {saving ? "Saving…" : isEdit ? "Save changes" : "Create project"}
        </Button>
      </div>
    </form>
  )
}