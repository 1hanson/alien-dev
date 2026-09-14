"use client"

import { motion } from "framer-motion"

import { GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "@/components/brand-icons"
import type { Profile, SiteSettings } from "@/data/types"
import { cn } from "@/lib/utils"

interface SocialLinksProps {
  settings: SiteSettings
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
  const links = [
    {
      label: "GitHub",
      href: profile?.github_url || settings.github_url,
      icon: GitHubIcon,
    },
    {
      label: "LinkedIn",
      href: profile?.linkedin_url || settings.linkedin_url,
      icon: LinkedInIcon,
    },
    {
      label: "WhatsApp",
      href: profile?.whatsapp_url || settings.whatsapp_url,
      icon: WhatsAppIcon,
    },
    {
      label: "X / Twitter",
      href: (profile?.x_url ?? "") || settings.x_url,
      icon: XIcon,
    },
    {
      label: "Instagram",
      href: (profile?.instagram_url ?? "") || settings.instagram_url,
      icon: InstagramIcon,
    },
  ].filter((link) => link.href && link.href.length > 0)

  if (links.length === 0) return null

  return (
    <ul
      className={cn(
        "flex items-center gap-1",
        variant === "vertical" && "flex-col gap-2",
        className
      )}
    >
      {links.map(({ label, href, icon: Icon }, i) => (
        <motion.li
          key={label}
          initial={{ opacity: 1, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 + i * 0.12, duration: 0.4 }}
        >
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
          >
            <Icon className="h-4 w-4" />
          </a>
        </motion.li>
      ))}
    </ul>
  )
}