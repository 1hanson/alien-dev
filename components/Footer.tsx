"use client"

import { ArrowUp, Mail } from "lucide-react"
import Link from "next/link"

import { SocialLinks } from "@/components/SocialLinks"
import { BRAND_NAME } from "@/data/portfolio"
import type { Profile, SiteSettings } from "@/data/types"

interface FooterProps {
  settings: SiteSettings
  profile?: Profile | null
}

export function Footer({ settings, profile }: FooterProps) {
  const email = profile?.email || settings.contact_email
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/70 bg-background">
      <div className="site-shell flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <Link
            href="/"
            className="flex items-center gap-3 font-display text-base font-bold tracking-tight"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-sm text-primary"
            >
              A
            </span>
            {BRAND_NAME}
            <span className="sr-only">Home</span>
          </Link>
          {email ? (
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5" />
              {email}
            </a>
          ) : null}
        </div>

        <div className="flex flex-col items-center gap-3">
          <SocialLinks settings={settings} profile={profile} className="gap-2" />
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            © {year} {BRAND_NAME} · Hanson Nuertey
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 text-muted-foreground transition-colors hover:border-primary/45 hover:text-primary"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  )
}
