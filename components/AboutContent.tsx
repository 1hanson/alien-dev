"use client"

import { motion } from "framer-motion"

import { IconByName } from "@/components/icons"
import { SectionHeading } from "@/components/SectionHeading"
import {
  ABOUT_BACKGROUND_PARAGRAPHS,
  ABOUT_INTRODUCTION_PARAGRAPHS,
  PERSONAL_APPROACH,
  PROFESSIONAL_IDENTITY,
  TECHNICAL_INTEREST_GROUPS,
} from "@/data/portfolio"
import { fadeInUp, staggerContainer } from "@/lib/motion"

interface AboutContentProps {
  name: string
  location: string
  availability: string
}

const identityParts = PROFESSIONAL_IDENTITY.split("|").map((part) => part.trim())

const currentFocus = [
  "Full stack web development",
  "Go programming",
  "Linux system administration",
  "Networking and infrastructure",
] as const

export function AboutContent({ name, location, availability }: AboutContentProps) {
  return (
    <>
      <section className="site-shell pb-16 pt-12 md:pb-20 md:pt-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-5xl"
        >
          <motion.div variants={fadeInUp} className="soft-panel p-6 md:p-10">
            <div className="border-l-2 border-primary pl-6 md:pl-8">
              <p className="eyebrow">{name}</p>
              <h2 className="mt-3 font-display text-balance text-lg font-bold tracking-tight sm:text-xl md:text-2xl">
                {identityParts.map((role, index) => (
                  <span key={role}>
                    {index > 0 ? <span className="text-primary"> | </span> : null}
                    {role}
                  </span>
                ))}
              </h2>
              <div className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                {ABOUT_INTRODUCTION_PARAGRAPHS.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-4 border-t border-border/70 pt-8 sm:grid-cols-3">
              <div>
                <p className="eyebrow">Location</p>
                <p className="mt-2 text-sm font-medium">{location}</p>
              </div>
              <div>
                <p className="eyebrow">Availability</p>
                <p className="mt-2 text-sm font-medium">{availability}</p>
              </div>
              <div>
                <p className="eyebrow">Focus</p>
                <p className="mt-2 text-sm font-medium">Software, systems and infrastructure</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="section-block bg-surface-soft/50">
        <div className="site-shell">
          <SectionHeading
            index="01"
            kicker="Background"
            title="A practical path into software and systems"
            description="A grounded view of the interests and foundations shaping my technical direction."
            align="left"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-4 md:grid-cols-12"
          >
            <motion.div variants={fadeInUp} className="soft-panel p-6 md:col-span-8 md:p-8">
              <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                {ABOUT_BACKGROUND_PARAGRAPHS.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            <motion.aside variants={fadeInUp} className="soft-panel p-6 md:col-span-4">
              <p className="eyebrow">Long-term direction</p>
              <p className="mt-3 font-display text-xl font-bold tracking-tight">Cloud Engineering</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Building on Linux, networking and server-management fundamentals as I work towards
                cloud engineering.
              </p>
              <div className="mt-6 h-px w-12 bg-primary" />
              <p className="eyebrow mt-6">Current focus</p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {currentFocus.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.aside>
          </motion.div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-shell">
          <SectionHeading
            index="02"
            kicker="Technical interests"
            title="Areas I'm actively developing"
            description="A working view of where my current practice is focused. Some areas are established foundations; cloud engineering is a direction I'm building towards, not a claim of professional expertise."
            align="left"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {TECHNICAL_INTEREST_GROUPS.map((group, index) => (
              <motion.article
                key={group.title}
                variants={fadeInUp}
                className="interactive-panel flex h-full flex-col p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <IconByName name={group.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-sm text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-bold tracking-tight">{group.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {group.description}
                </p>

                <ul className="mt-5 flex flex-1 flex-col gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </motion.div>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            className="mt-6 max-w-3xl border-l-2 border-primary/50 pl-4 text-sm leading-relaxed text-muted-foreground"
          >
            I continue to learn by applying these areas in practical work, and I am careful not to
            present developing interests as established expertise.
          </motion.p>
        </div>
      </section>

      <section className="section-block bg-surface-soft/60">
        <div className="site-shell">
          <SectionHeading
            index="03"
            kicker="Approach"
            title="How I work"
            description="A practical, systems-first approach to learning and building."
            align="left"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="soft-panel divide-y divide-border/70 overflow-hidden"
          >
            {PERSONAL_APPROACH.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="grid gap-2 p-5 transition-colors hover:bg-muted/30 sm:grid-cols-[3rem_1fr] sm:gap-5 md:p-6"
              >
                <span className="font-mono text-xs text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold tracking-tight">{item.title}</h3>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
