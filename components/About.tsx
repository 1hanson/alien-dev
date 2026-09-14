"use client"

import { motion } from "framer-motion"

import { SectionHeading } from "@/components/SectionHeading"
import { WhatIDo } from "@/components/WhatIDo"
import { fadeInUp, staggerContainer } from "@/lib/motion"
import type { Profile, SiteSettings } from "@/data/types"

interface AboutProps {
  settings: SiteSettings
  profile?: Profile | null
}

const PROFESSIONAL_TITLE = "FULL STACK DEVELOPER • AI BUILDER • CREATIVE TECHNOLOGIST"

const BIO_PARAGRAPHS = [
  "I'm Hanson Nuertey, a developer and creative technologist focused on building modern digital products. I work across full-stack web development, AI-powered solutions, prompt engineering, and digital design — combining technical problem-solving with creativity to turn ideas into useful, engaging experiences.",
  "I'm continuously expanding my skills across software development, databases, AI, and emerging technologies, with a focus on building practical solutions that solve real problems and create meaningful value.",
]

export function About({ settings, profile }: AboutProps) {
  const name = profile?.name || settings.site_name

  return (
    <section id="about" className="border-t border-border bg-background/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          kicker="Who I am"
          title="ABOUT ME"
          description="Building digital products where technology meets creativity."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12"
        >
          <motion.div variants={fadeInUp} className="md:col-span-5">
            <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">{name}</h3>
            <span className="mt-5 block h-px w-12 bg-primary" />
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-primary md:text-sm">
              {PROFESSIONAL_TITLE}
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="space-y-5 text-base leading-relaxed text-muted-foreground md:col-span-7 md:text-lg"
          >
            {BIO_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </motion.div>
        </motion.div>

        <div className="mt-16 md:mt-24">
          <WhatIDo linkMode="sections" />
        </div>
      </div>
    </section>
  )
}