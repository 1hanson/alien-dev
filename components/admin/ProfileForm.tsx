"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Field } from "@/components/admin/form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { updateProfile } from "@/lib/admin-actions"
import type { Profile } from "@/data/types"

export function ProfileForm({ profile }: { profile: Profile | null }) {
  const router = useRouter()
  const [form, setForm] = useState({
    name: profile?.name ?? "",
    title: profile?.title ?? "",
    bio: profile?.bio ?? "",
    email: profile?.email ?? "",
    location: profile?.location ?? "",
    profile_image_url: profile?.profile_image_url ?? "",
    github_url: profile?.github_url ?? "",
    linkedin_url: profile?.linkedin_url ?? "",
    x_url: profile?.x_url ?? "",
    instagram_url: profile?.instagram_url ?? "",
    whatsapp_url: profile?.whatsapp_url ?? "",
    availability_status: profile?.availability_status ?? "",
  })
  const [saving, setSaving] = useState(false)

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const result = await updateProfile(form)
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
        <h2 className="font-display text-lg font-bold tracking-tight">Identity</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Full name">
            <Input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Hanson Nuertey" />
          </Field>
          <Field label="Title / role tagline">
            <Input value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Full Stack Developer & Linux System Administrator" />
          </Field>
          <Field label="Location" className="md:col-span-1">
            <Input value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="Accra, Ghana" />
          </Field>
          <Field label="Availability status" className="md:col-span-1">
            <Input value={form.availability_status} onChange={(e) => set("availability_status", e.target.value)} placeholder="Open to remote" />
          </Field>
          <Field label="Email">
            <Input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
          </Field>
          <Field label="Profile image URL" hint="Leave empty to show the ALIEN DEV WORKS illustration.">
            <Input value={form.profile_image_url} onChange={(e) => set("profile_image_url", e.target.value)} placeholder="https://…" />
          </Field>
        </div>
      </section>

      <section className="max-w-4xl space-y-5 rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-lg font-bold tracking-tight">Bio</h2>
        <Field label="Biography" hint="Displayed on the home about section and the /about page. Paragraphs separated by blank lines.">
          <Textarea value={form.bio} onChange={(e) => set("bio", e.target.value)} rows={10} />
        </Field>
      </section>

      <section className="max-w-4xl space-y-5 rounded-xl border border-border bg-card p-5">
        <h2 className="font-display text-lg font-bold tracking-tight">Social profiles</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="GitHub">
            <Input value={form.github_url} onChange={(e) => set("github_url", e.target.value)} placeholder="https://github.com/…" />
          </Field>
          <Field label="LinkedIn">
            <Input value={form.linkedin_url} onChange={(e) => set("linkedin_url", e.target.value)} placeholder="https://linkedin.com/in/…" />
          </Field>
          <Field label="X / Twitter" hint="Optional — leave empty to hide.">
            <Input value={form.x_url} onChange={(e) => set("x_url", e.target.value)} placeholder="https://x.com/…" />
          </Field>
          <Field label="Instagram" hint="Optional — leave empty to hide.">
            <Input value={form.instagram_url} onChange={(e) => set("instagram_url", e.target.value)} placeholder="https://instagram.com/…" />
          </Field>
          <Field label="WhatsApp link" className="md:col-span-2">
            <Input value={form.whatsapp_url} onChange={(e) => set("whatsapp_url", e.target.value)} placeholder="https://wa.me/…" />
          </Field>
        </div>
      </section>

      <div className="max-w-4xl">
        <Button type="submit" disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {saving ? "Saving…" : "Save profile"}
        </Button>
      </div>
    </form>
  )
}