"use client"

import { ArrowUp, Mail } from "lucide-react"
import Link from "next/link"

import { SocialLinks } from "@/components/SocialLinks"
import type { Profile, SiteSettings } from "@/data/types"

interface FooterProps {
  settings: SiteSettings
  profile?: Profile | null
}

export function Footer({ settings, profile }: FooterProps) {
  const email = profile?.email || settings.contact_email
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 md:flex-row">
        <div className="flex flex-col items-center gap-4 md:items-start">
          <Link
            href="/"
            className="font-display text-base font-bold tracking-wide"
            aria-label="ALIEN.DEV home"
          >
            ALIEN<span className="text-primary">.DEV</span>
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
          <SocialLinks settings={settings} profile={profile} />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            © {year} {settings.site_name} · Hanson Nuertey
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  )
}