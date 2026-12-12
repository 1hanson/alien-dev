"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

import { IconByName } from "@/components/icons"
import { SectionHeading } from "@/components/SectionHeading"
import {
  FEATURED_TECHNICAL_STACK,
  PROFESSIONAL_IDENTITY,
  SKILLS_PAGE_CATEGORIES,
} from "@/data/portfolio"
import type { Project, SkillPageItem } from "@/data/types"
import { fadeInUp, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface SkillsPageContentProps {
  connections: Array<{ project: Project; skills: string[] }>
}

const identityParts = PROFESSIONAL_IDENTITY.split("|").map((part) => part.trim())

const evidenceLabels: Record<SkillPageItem["status"], string> = {
  applied: "Applied in practical work",
  developing: "Currently developing",
}

function SkillBadge({ skill }: { skill: SkillPageItem }) {
  const applied = skill.status === "applied"

  return (
    <li
      title={evidenceLabels[skill.status]}
      className={cn(
        "inline-flex max-w-full items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em]",
        applied
          ? "border-primary/25 bg-primary/5 text-foreground"
          : "border-border/70 bg-muted/30 text-muted-foreground",
        skill.emphasis && "border-primary/40 bg-primary/10 text-primary"
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 shrink-0 rounded-full",
          applied ? "bg-primary" : "border border-primary/60"
        )}
      />
      <span className="min-w-0 break-words">{skill.name}</span>
      {skill.emphasis ? (
        <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[8px] tracking-[0.14em] text-primary">
          Primary
        </span>
      ) : null}
    </li>
  )
}

export function SkillsPageContent({ connections }: SkillsPageContentProps) {
  const coreStack = FEATURED_TECHNICAL_STACK.filter((item) => item.featured)
  const supportingStack = FEATURED_TECHNICAL_STACK.filter((item) => !item.featured)

  return (
    <>
      <section className="site-shell pb-12 pt-10 md:pb-16 md:pt-12">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="soft-panel flex flex-col gap-5 p-5 md:flex-row md:items-center md:justify-between md:p-6"
        >
          <div className="min-w-0">
            <p className="eyebrow">Professional identity</p>
            <p className="mt-2 font-display text-sm font-bold tracking-tight sm:text-base">
              {identityParts.map((role, index) => (
                <span key={role}>
                  {index > 0 ? <span className="text-primary"> | </span> : null}
                  {role}
                </span>
              ))}
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-border/70 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <p className="eyebrow">Skill status</p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary" />
                Applied in practical work
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full border border-primary/60"
                />
                Currently developing
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="section-block">
        <div className="site-shell">
          <SectionHeading
            index="01"
            kicker="Capabilities"
            title="Six areas of technical practice"
            description="A clear view of what I apply in practical work and what I'm actively developing — without percentage-based ratings or invented proficiency levels."
            align="left"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          >
            {SKILLS_PAGE_CATEGORIES.map((category, index) => (
              <motion.article
                key={category.title}
                variants={fadeInUp}
                className={cn(
                  "soft-panel flex h-full flex-col p-5 md:p-6",
                  category.featured && "border-primary/30 bg-primary/[0.03]"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                      <IconByName name={category.icon} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-bold tracking-tight">
                          {category.title}
                        </h3>
                        {category.featured ? (
                          <span className="rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-primary">
                            Core
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        {category.skills.length} skills
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>

                <ul className="mt-4 flex flex-1 flex-wrap content-start gap-2">
                  {category.skills.map((skill) => (
                    <SkillBadge key={skill.name} skill={skill} />
                  ))}
                </ul>

                {category.note ? (
                  <p className="mt-4 border-l-2 border-primary/40 pl-3 text-xs leading-relaxed text-muted-foreground">
                    {category.note}
                  </p>
                ) : null}
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-block bg-surface-soft/50">
        <div className="site-shell">
          <SectionHeading
            index="02"
            kicker="Core stack"
            title="Featured technical stack"
            description="The tools behind my development, Linux and infrastructure work. Go and Linux are the centre of my current practice."
            align="left"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-4 lg:grid-cols-2"
          >
            {coreStack.map((item) => (
              <motion.div
                key={item.name}
                variants={fadeInUp}
                className="interactive-panel flex items-start gap-4 border-primary/30 bg-primary/5 p-5 md:p-6"
              >
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                  <IconByName name={item.icon} className="h-7 w-7" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-2xl font-bold tracking-tight">
                      {item.name}
                    </h3>
                    <span className="tag border-primary/30 text-primary">Core</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {supportingStack.map((item) => (
              <motion.div
                key={item.name}
                variants={fadeInUp}
                className="soft-panel flex flex-col gap-3 p-4"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <IconByName name={item.icon} className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold tracking-tight">{item.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-shell">
          <SectionHeading
            index="03"
            kicker="Applied work"
            title="Skills connected to projects"
            description="Selected projects where these capabilities are applied. Each card links to the full project note."
            align="left"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-4 md:grid-cols-2"
          >
            {connections.map(({ project, skills }) => (
              <motion.div key={project.id} variants={fadeInUp} className="h-full">
                <Link
                  href={`/projects/${project.slug}`}
                  className="interactive-panel group flex h-full flex-col p-5 md:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      {project.category ? <p className="eyebrow">{project.category}</p> : null}
                      <h3 className="mt-2 font-display text-xl font-bold tracking-tight transition-colors group-hover:text-primary">
                        {project.title}
                      </h3>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors group-hover:border-primary/40 group-hover:text-primary">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {project.short_description ? (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.short_description}
                    </p>
                  ) : null}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span key={skill} className="tag border-primary/20 bg-primary/5 text-primary">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <p className="mt-auto pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    View project note
                  </p>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <p className="mt-6 max-w-3xl border-l-2 border-primary/50 pl-4 text-sm leading-relaxed text-muted-foreground">
            These project links reflect the work documented in each case study. They are not
            additional experience claims.
          </p>
        </div>
      </section>
    </>
  )
}
