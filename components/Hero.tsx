"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, UserRound } from "lucide-react";

import { AlienArtRibbon } from "@/components/icons";
import { HERO_COPY, PROFILE_CARD_ROLES } from "@/data/portfolio";
import type { Profile, SiteSettings } from "@/data/types";
import { fadeInUp, staggerContainer } from "@/lib/motion";

interface HeroProps {
  settings: SiteSettings;
  profile?: Profile | null;
}

function ProfileVisual({ profile }: { profile?: Profile | null }) {
  const [imageFailed, setImageFailed] = useState(false);
  // Uses the original portrait photograph when provided (local or remote).
  // Place the original photo at public/portrait.jpg (or set profile_image_url).
  // The robot artwork remains the fallback when no portrait is available.
  const imageUrl = profile?.profile_image_url?.trim() || "/portrait.jpg";
  const showImage = Boolean(imageUrl) && !imageFailed;
  const name = profile?.name?.trim() || "Hanson Nuertey";

  return (
    <motion.div
      variants={fadeInUp}
      className="relative mx-auto w-full max-w-[20rem] sm:max-w-[24rem] lg:mx-0 lg:max-w-[31rem]"
    >
      <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_30px_80px_-55px_rgba(15,23,42,0.65)]">
        {showImage ? (
          <Image
            src={imageUrl}
            alt={`${name} portrait`}
            width={900}
            height={1125}
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 52vw, 34vw"
            className="block h-auto w-full"
            priority
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex aspect-[4/5] w-full items-center justify-center bg-[radial-gradient(circle_at_50%_35%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_65%)]">
            <AlienArtRibbon className="h-4/5 w-4/5" />
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function Hero({ settings, profile }: HeroProps) {
  const headline = settings.hero_title || HERO_COPY.title;
  const name = profile?.name?.trim() || "Hanson Nuertey";

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] subtle-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="site-shell relative grid min-h-[calc(100vh-4rem)] grid-cols-1 items-center gap-10 py-16 lg:min-h-screen lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:py-24 xl:gap-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="order-2 flex flex-col items-start lg:order-1"
        >
          <motion.span variants={fadeInUp} className="eyebrow">
            {settings.hero_eyebrow || HERO_COPY.eyebrow}
          </motion.span>

          <motion.p
            variants={fadeInUp}
            className="mt-5 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {name}
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            className="mt-3 font-display text-balance text-[2rem] font-bold leading-[1.18] tracking-[-0.03em] sm:text-[2.55rem] sm:leading-[1.16] lg:text-[2.75rem] lg:leading-[1.15] xl:text-[clamp(3rem,3.6vw,3.2rem)] xl:leading-[1.14]"
          >
            {headline.split(" ").map((word, index) => (
              <span
                key={`${word}-${index}`}
                className={
                  word === "|" || word === "&" ? "text-primary" : undefined
                }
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
            aria-label="Professional roles"
            className="mt-7 flex flex-wrap gap-2"
          >
            {PROFILE_CARD_ROLES.map((role) => (
              <li key={role} className="technology-tag">
                {role}
              </li>
            ))}
          </motion.ul>

          <motion.div
            variants={fadeInUp}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link href="/projects" className="action-primary">
              Explore My Projects <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/about" className="action-secondary">
              <UserRound className="h-4 w-4" /> About Me
            </Link>
            {settings.resume_url ? (
              <a
                href={settings.resume_url}
                target={
                  settings.resume_url.startsWith("http") ? "_blank" : undefined
                }
                rel="noopener noreferrer"
                download={
                  settings.resume_url.startsWith("/")
                    ? "hanson-nuertey-cv.pdf"
                    : undefined
                }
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
          className="order-1 flex w-full justify-center lg:order-2 lg:justify-end"
        >
          <ProfileVisual profile={profile} />
        </motion.div>
      </div>
    </section>
  );
}
