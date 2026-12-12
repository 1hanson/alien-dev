"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Download, UserRound } from "lucide-react"

import { AlienArtRibbon } from "@/components/icons"
import { SocialLinks } from "@/components/SocialLinks"
import {
  HERO_COPY,
  HERO_TECHNOLOGY_TAGS,
  PROFILE_CARD_ROLES,
} from "@/data/portfolio"
import type { Profile, SiteSettings } from "@/data/types"
import { fadeInUp, staggerContainer } from "@/lib/motion"

interface HeroProps {
  settings: SiteSettings
  profile?: Profile | null
}

function ProfileVisual({
  profile,
  settings,
}: {
  profile?: Profile | null
  settings: SiteSettings
}) {
  const [imageFailed, setImageFailed] = useState(false)
  // A future local or remote photograph only needs to be provided here;
  // the robot artwork remains the fallback.
  const imageUrl = profile?.profile_image_url?.trim() || undefined
  const showImage = Boolean(imageUrl) && !imageFailed

  return (
    <motion.div variants={fadeInUp} className="relative w-full max-w-sm">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border/80 bg-card shadow-[0_30px_80px_-55px_rgba(15,23,42,0.6)]">
        {showImage ? (
          <Image
            src={imageUrl!}
            alt={`${profile?.name ?? "Hanson Nuertey"} portrait`}
            fill
            sizes="(max-width: 1024px) 85vw, 26vw"
            className="object-cover"
            priority
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_35%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_65%)]">
            <AlienArtRibbon className="h-4/5 w-4/5" />
          </div>
        )}

        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4">
          <span className="rounded-full border border-white/20 bg-black/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            {settings.location || "Accra, Ghana"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Remote
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 border-t border-white/15 bg-gradient-to-t from-black/70 to-transparent px-5 pb-5 pt-10 xl:flex-row xl:items-end xl:justify-between xl:gap-3">
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-bold text-white">
              {profile?.name ?? "Hanson Nuertey"}
            </p>
            <ul
              aria-label="Professional roles"
              className="mt-1.5 flex flex-col gap-0.5 font-mono text-[9px] uppercase leading-[1.5] tracking-[0.11em] text-white/75 sm:text-[10px]"
            >
              {PROFILE_CARD_ROLES.map((role) => (
                <li key={role} className="whitespace-nowrap">
                  {role}
                </li>
              ))}
            </ul>
          </div>
          <SocialLinks
            settings={settings}
            profile={profile}
            className="shrink-0 text-white"
          />
        </div>
      </div>
    </motion.div>
  )
}

export function Hero({ settings, profile }: HeroProps) {
  const headline = settings.hero_title || HERO_COPY.title

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] subtle-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="site-shell relative grid min-h-[calc(100vh-4rem)] grid-cols-1 items-center gap-14 py-16 lg:min-h-screen lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-24 xl:gap-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start"
        >
          <motion.span variants={fadeInUp} className="eyebrow">
            {settings.hero_eyebrow || HERO_COPY.eyebrow}
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            className="mt-5 font-display text-balance text-[2rem] font-bold leading-[1.18] tracking-[-0.03em] sm:text-[2.55rem] sm:leading-[1.16] lg:text-[2.75rem] lg:leading-[1.15] xl:text-[clamp(3rem,3.6vw,3.2rem)] xl:leading-[1.14]"
          >
            {headline.split(" ").map((word, index) => (
              <span
                key={`${word}-${index}`}
                className={word === "|" || word === "&" ? "text-primary" : undefined}
              >
                {word}{" "}
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-6 font-display text-lg font-semibold tracking-tight text-primary sm:text-xl"
          >
            {settings.hero_subtitle || HERO_COPY.subtitle}
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {settings.hero_description || HERO_COPY.description}
          </motion.p>

          <motion.ul
            variants={fadeInUp}
            aria-label="Core technologies"
            className="mt-7 flex flex-wrap gap-2"
          >
            {HERO_TECHNOLOGY_TAGS.map((tag) => (
              <li key={tag} className="technology-tag">
                {tag}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={fadeInUp} className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="action-primary">
              Explore My Projects <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/about" className="action-secondary">
              <UserRound className="h-4 w-4" /> About Me
            </Link>
            {settings.resume_url ? (
              <a
                href={settings.resume_url}
                target={settings.resume_url.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                download={settings.resume_url.startsWith("/") ? "hanson-nuertey-cv.pdf" : undefined}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
            ) : null}
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-8 lg:items-end"
        >
          <ProfileVisual profile={profile} settings={settings} />
          <motion.p
            variants={fadeInUp}
            className="max-w-sm text-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground lg:text-right"
          >
            Software · Systems · Design
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
