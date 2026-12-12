"use client"

import { motion } from "framer-motion"

import { SectionHeading } from "@/components/SectionHeading"
import { WhatIDo } from "@/components/WhatIDo"
import { ABOUT_PARAGRAPHS, PROFILE_CARD_ROLES } from "@/data/portfolio"
import type { Profile, SiteSettings } from "@/data/types"
import { fadeInUp, staggerContainer } from "@/lib/motion"

interface AboutProps {
  settings: SiteSettings
  profile?: Profile | null
}

export function About({ settings, profile }: AboutProps) {
  const name = profile?.name || "Hanson Nuertey"

  return (
    <section id="about" className="section-block bg-background/60">
      <div className="site-shell">
        <SectionHeading
          index="01"
          kicker="About"
          title="A developer with a systems mindset"
          description="Software, Linux systems and creative work — connected by an interest in how things work and how to make them useful."
          align="left"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-14"
        >
          <motion.div variants={fadeInUp} className="md:col-span-4">
            <div className="soft-panel p-6">
              <p className="eyebrow">Based in</p>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight">
                {profile?.location || settings.location || "Accra, Ghana"}
              </p>
              <div className="mt-6 h-px w-12 bg-primary" />
              <p className="mt-6 font-display text-xl font-bold tracking-tight">{name}</p>
              <ul className="mt-2 space-y-1 text-sm leading-relaxed text-muted-foreground">
                {PROFILE_CARD_ROLES.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="space-y-5 text-base leading-relaxed text-muted-foreground md:col-span-8 md:text-lg"
          >
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              Full Stack Development and Linux System Administration are the core of my work. Go
              is the programming language I focus on, and I bring the same practical approach to
              networking, design and AI-assisted content.
            </p>
          </motion.div>
        </motion.div>

        <div className="mt-16 md:mt-20">
          <WhatIDo linkMode="sections" />
        </div>
      </div>
    </section>
  )
}
