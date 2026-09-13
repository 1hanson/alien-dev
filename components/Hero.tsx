"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ChevronDown, UserRound } from "lucide-react"

import { SocialLinks } from "@/components/SocialLinks"
import { AlienArtRibbon } from "@/components/icons"
import { fadeInUp, staggerContainer } from "@/lib/motion"
import type { Profile, SiteSettings } from "@/data/types"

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
  const imageUrl = profile?.profile_image_url

  return (
    <motion.div
      variants={fadeInUp}
      className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-lg"
    >
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={`${profile?.name ?? settings.site_name} portrait`}
          fill
          sizes="(max-width: 768px) 90vw, 40vw"
          className="object-cover"
          priority
        />
      ) : (
        <AlienArtRibbon />
      )}

      {/* Brand ticker across the visual */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-primary/30 bg-background/80 px-4 py-3 backdrop-blur-sm">
        <span className="font-display text-sm font-bold tracking-wide">
          {settings.site_name}
        </span>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          {settings.availability || "Open to remote"}
        </span>
      </div>
    </motion.div>
  )
}

export function Hero({ settings, profile }: HeroProps) {
  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-10 px-5 pb-24 pt-28 md:grid-cols-2 lg:gap-16"
    >
      {/* Left: profile visual + vertical social rail */}
      <div className="relative order-2 md:order-1">
        <div className="absolute -left-14 top-1/2 hidden -translate-y-1/2 md:block">
          <SocialLinks
            variant="vertical"
            settings={settings}
            profile={profile}
            className="!gap-1"
          />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <ProfileVisual profile={profile} settings={settings} />

          <motion.p
            variants={fadeInUp}
            className="text-center font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground md:text-left"
          >
            {profile?.location || settings.location}
            {settings.availability ? ` · ${settings.availability}` : ""}
          </motion.p>
        </motion.div>
      </div>

      {/* Right: headline + copy */}
      <div className="order-1 md:order-2">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-5"
        >
          <motion.span
            variants={fadeInUp}
            className="font-mono text-xs uppercase tracking-[0.25em] text-primary"
          >
            ✦ HI, I&apos;M {profile?.name?.split(" ")[0] || "ALIEN DEV"}
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            className="font-display text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl"
          >
            {(settings.hero_title || "I Build AI Websites & AI UGC Ads That Sell")
              .split(" ")
              .map((word, i, arr) => {
                const isAccent =
                  arr.length - i <= 2 && /^[A-Za-z&]+/.test(word) && i > 0
                return (
                  <span
                    key={i}
                    className={isAccent ? "text-primary" : undefined}
                  >
                    {word}{" "}
                  </span>
                )
              })}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {settings.hero_subtitle}
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="max-w-xl text-sm leading-relaxed text-muted-foreground"
          >
            {settings.hero_description}
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/projects"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 font-mono text-sm uppercase tracking-[0.15em] text-primary-foreground transition-all hover:brightness-110 hover:shadow-[0_0_20px_rgba(34,197,94,0.35)]"
            >
              VIEW MY WORK <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-transparent px-6 font-mono text-sm uppercase tracking-[0.15em] transition-colors hover:border-primary/50 hover:text-primary"
            >
              <UserRound className="h-4 w-4" /> ABOUT ME
            </Link>
          </motion.div>

          <motion.a
            variants={fadeInUp}
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              const el = document.getElementById("about")
              if (el) el.scrollIntoView({ behavior: "smooth" })
            }}
            aria-label="Scroll to about section"
            className="mt-8 hidden items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary md:inline-flex"
          >
            Explore <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}