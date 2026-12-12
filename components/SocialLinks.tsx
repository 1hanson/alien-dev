"use client"

import { GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "@/components/brand-icons"
import { DEFAULT_SETTINGS } from "@/data/types"
import type { Profile, SiteSettings } from "@/data/types"
import { cn } from "@/lib/utils"

interface SocialLinksProps {
  settings?: SiteSettings | null
  profile?: Profile | null
  variant?: "horizontal" | "vertical"
  className?: string
}

export function SocialLinks({
  settings,
  profile,
  variant = "horizontal",
  className,
}: SocialLinksProps) {
  const resolved = settings ?? DEFAULT_SETTINGS

  const links = [
    { label: "GitHub", href: profile?.github_url || resolved.github_url, icon: GitHubIcon },
    { label: "LinkedIn", href: profile?.linkedin_url || resolved.linkedin_url, icon: LinkedInIcon },
    { label: "WhatsApp", href: profile?.whatsapp_url || resolved.whatsapp_url, icon: WhatsAppIcon },
    { label: "X / Twitter", href: profile?.x_url || resolved.x_url, icon: XIcon },
    { label: "Instagram", href: profile?.instagram_url || resolved.instagram_url, icon: InstagramIcon },
  ].filter((link): link is { label: string; href: string; icon: typeof GitHubIcon } =>
    Boolean(link.href && link.href.length > 0)
  )

  if (links.length === 0) return null

  return (
    <ul
      className={cn(
        "flex items-center gap-1",
        variant === "vertical" && "flex-col gap-2",
        className
      )}
    >
      {links.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/70 text-muted-foreground transition-all hover:border-primary/45 hover:bg-primary/10 hover:text-primary"
          >
            <Icon className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  )
}
