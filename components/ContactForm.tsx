"use client"

import { useState } from "react"
import { Loader2, Send } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { SiteSettings } from "@/data/types"
import { contactSchema } from "@/lib/validations"

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

interface Errors {
  name?: string
  email?: string
  subject?: string
  message?: string
  form?: string
}

const initialForm: FormState = { name: "", email: "", subject: "", message: "" }

export function ContactForm({ settings }: { settings: SiteSettings }) {
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function setField(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting) return

    const parsed = contactSchema.safeParse(form)
    if (!parsed.success) {
      const next: Errors = {}
      for (const issue of parsed.error.issues) {
        next[issue.path[0] as keyof Errors] = issue.message
      }
      setErrors(next)
      return
    }

    setSubmitting(true)
    setErrors({})

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      })

      const result = await res.json().catch(() => ({ error: "Something went wrong. Please try again." }))

      if (!res.ok) {
        if (res.status === 429) {
          setErrors({ form: result.error ?? "Too many messages. Please wait a minute and try again." })
          toast.error(result.error ?? "Too many messages. Please wait a minute and try again.")
          return
        }
        setErrors({ form: result.error ?? "Something went wrong. Please try again." })
        toast.error(result.error ?? "Something went wrong. Please try again.")
        return
      }

      setSubmitted(true)
      toast.success("Message sent. I'll get back to you soon.")
    } catch {
      setErrors({ form: "Something went wrong. Please try again." })
      toast.error("Something went wrong. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-xl border border-primary/40 bg-primary/5 p-8">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
          Message sent
        </span>
        <p className="text-lg font-medium">
          Message sent. I&apos;ll get back to you soon.
        </p>
        <p className="text-sm text-muted-foreground">
          Thanks for reaching out — expect a reply shortly. In the meantime you can
          also email{" "}
          <a
            href={`mailto:${settings.contact_email}`}
            className="font-medium text-primary underline underline-offset-4"
          >
            {settings.contact_email}
          </a>{" "}
          directly.
        </p>
        <Button variant="outline" size="sm" onClick={() => {
          setForm(initialForm)
          setSubmitted(false)
        }}>
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
      {errors.form ? (
        <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {errors.form}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="cf-name" className="font-mono text-xs uppercase tracking-wider">
            Name <span className="text-primary">*</span>
          </Label>
          <Input
            id="cf-name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            autoFocus
          />
          {errors.name ? (
            <p role="alert" className="text-xs text-destructive">{errors.name}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="cf-email" className="font-mono text-xs uppercase tracking-wider">
            Email <span className="text-primary">*</span>
          </Label>
          <Input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setField("email", e.target.value)}
            placeholder="you@email.com"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? (
            <p role="alert" className="text-xs text-destructive">{errors.email}</p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="cf-subject" className="font-mono text-xs uppercase tracking-wider">
          Subject
        </Label>
        <Input
          id="cf-subject"
          name="subject"
          value={form.subject}
          onChange={(e) => setField("subject", e.target.value)}
          placeholder="e.g. Website project, AI UGC ad, design"
          aria-invalid={Boolean(errors.subject)}
        />
        {errors.subject ? (
          <p role="alert" className="text-xs text-destructive">{errors.subject}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="cf-message" className="font-mono text-xs uppercase tracking-wider">
          Message <span className="text-primary">*</span>
        </Label>
        <Textarea
          id="cf-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={(e) => setField("message", e.target.value)}
          placeholder="Tell me about your project — websites, AI UGC or design."
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? (
          <p role="alert" className="text-xs text-destructive">{errors.message}</p>
        ) : null}
      </div>

      <Button type="submit" disabled={submitting} className="h-11 w-full font-mono uppercase tracking-[0.15em]">
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            Send Message <Send className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  )
}