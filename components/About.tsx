"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

import { SectionHeading } from "@/components/SectionHeading"
import { fadeInUp, staggerContainer } from "@/lib/motion"
import type { Profile, SiteSettings, Skill } from "@/data/types"

interface AboutProps {
  settings: SiteSettings
  profile?: Profile | null
  skills: Skill[]
}

export function About({ settings, profile, skills }: AboutProps) {
  const bio = profile?.bio ?? ""
  const name = profile?.name || settings.site_name
  const title = profile?.title || ""
  const skillsOverview = skills.slice(0, 8)

  return (
    <section id="about" className="border-t border-border bg-background/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          kicker="Who I am"
          title="Turning Ideas Into Digital Solutions."
          description="Short bio, no fluff."
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-5 md:gap-16">
          {/* Editorial bio */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:col-span-3"
          >
            <motion.h3
              variants={fadeInUp}
              className="font-display text-2xl font-bold tracking-tight md:text-3xl"
            >
              {name}
              {title ? (
                <span className="mt-2 block font-mono text-sm font-normal uppercase tracking-[0.2em] text-primary">
                  {title}
                </span>
              ) : null}
            </motion.h3>

            <motion.div
              variants={fadeInUp}
              className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {bio.split("\n\n").map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.15em] text-primary transition-colors hover:underline underline-offset-4"
              >
                Read the full story <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Skills overview -> links to the skills detail on /about */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:col-span-2"
          >
            <motion.p
              variants={fadeInUp}
              className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground"
            >
              Core skills
            </motion.p>
            <motion.ul variants={fadeInUp} className="grid grid-cols-2 gap-3">
              {skillsOverview.map((skill) => (
                <li
                  key={skill.id}
                  className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2.5 text-sm"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span className="truncate font-medium">{skill.name}</span>
                </li>
              ))}
            </motion.ul>
            {skills.length > skillsOverview.length ? (
              <motion.p variants={fadeInUp} className="mt-5 font-mono text-xs text-muted-foreground">
                +{skills.length - skillsOverview.length} more skills on the about page
              </motion.p>
            ) : null}
          </motion.div>
        </div>
      </div>
    </section>
  )
}