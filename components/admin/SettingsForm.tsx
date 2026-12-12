"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Field } from "@/components/admin/form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { updateSettings } from "@/lib/admin-actions"
import type { SiteSettings } from "@/data/types"

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const router = useRouter()
  const [form, setForm] = useState<SiteSettings>({ ...settings })
  const [saving, setSaving] = useState(false)

  function set<K extends keyof SiteSettings>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const result = await updateSettings(form)
      if (result.ok) {
        toast.success(result.message)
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

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="max-w-4xl space-y-5 rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-lg font-bold tracking-tight">Site identity</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Site name">
            <Input value={form.site_name} onChange={(e) => set("site_name", e.target.value)} placeholder="ALIEN DEV WORKS" />
          </Field>
          <Field label="Site description" className="md:col-span-2">
            <Textarea value={form.site_description} onChange={(e) => set("site_description", e.target.value)} rows={3} />
          </Field>
          <Field label="Contact email" className="md:col-span-2">
            <Input type="email" value={form.contact_email} onChange={(e) => set("contact_email", e.target.value)} />
          </Field>
        </div>
      </section>

      <section className="max-w-4xl space-y-5 rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-lg font-bold tracking-tight">Hero section</h2>
        <div className="grid grid-cols-1 gap-5">
          <Field label="Eyebrow" hint="Small line above the title.">
            <Input value={form.hero_eyebrow} onChange={(e) => set("hero_eyebrow", e.target.value)} placeholder="Accra, Ghana · Open to remote" />
          </Field>
          <Field label="Title">
            <Textarea value={form.hero_title} onChange={(e) => set("hero_title", e.target.value)} rows={2} />
          </Field>
          <Field label="Subtitle">
            <Textarea value={form.hero_subtitle} onChange={(e) => set("hero_subtitle", e.target.value)} rows={2} />
          </Field>
          <Field label="Description">
            <Textarea value={form.hero_description} onChange={(e) => set("hero_description", e.target.value)} rows={3} />
          </Field>
        </div>
      </section>

      <section className="max-w-4xl space-y-5 rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-lg font-bold tracking-tight">Contact info</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Location">
            <Input value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="Accra, Ghana" />
          </Field>
          <Field label="Availability">
            <Input value={form.availability} onChange={(e) => set("availability", e.target.value)} placeholder="Open to remote" />
          </Field>
          <Field label="Resume URL" className="md:col-span-2">
            <Input value={form.resume_url} onChange={(e) => set("resume_url", e.target.value)} placeholder="https://…" />
          </Field>
        </div>
      </section>

      <section className="max-w-4xl space-y-5 rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-lg font-bold tracking-tight">Social links</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="GitHub">
            <Input value={form.github_url} onChange={(e) => set("github_url", e.target.value)} />
          </Field>
          <Field label="LinkedIn">
            <Input value={form.linkedin_url} onChange={(e) => set("linkedin_url", e.target.value)} />
          </Field>
          <Field label="X / Twitter" hint="Optional — leave empty to hide.">
            <Input value={form.x_url} onChange={(e) => set("x_url", e.target.value)} />
          </Field>
          <Field label="Instagram" hint="Optional — leave empty to hide.">
            <Input value={form.instagram_url} onChange={(e) => set("instagram_url", e.target.value)} />
          </Field>
          <Field label="WhatsApp (wa.me link)" className="md:col-span-2">
            <Input value={form.whatsapp_url} onChange={(e) => set("whatsapp_url", e.target.value)} />
          </Field>
        </div>
      </section>

      <div>
        <Button type="submit" disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {saving ? "Saving…" : "Save settings"}
        </Button>
      </div>
    </form>
  )
}