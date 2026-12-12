"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

import { IconByName } from "@/components/icons"
import { SectionHeading } from "@/components/SectionHeading"
import { PROFESSIONAL_IDENTITY } from "@/data/portfolio"
import type { Project, ServicePageCategory } from "@/data/types"
import { fadeInUp, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"

export interface ServicePageEntry {
  service: ServicePageCategory
  projects: Project[]
}

interface ServicesPageContentProps {
  entries: ServicePageEntry[]
}

const identityParts = PROFESSIONAL_IDENTITY.split("|").map((part) => part.trim())

const badgeStyles: Record<NonNullable<ServicePageCategory["badge"]>, string> = {
  Core: "border-primary/25 bg-primary/10 text-primary",
  Developing: "border-border/80 bg-muted/40 text-muted-foreground",
  Creative: "border-border/80 bg-muted/40 text-muted-foreground",
  Supporting: "border-border/80 bg-muted/40 text-muted-foreground",
}

function ServicePageCard({ entry, index }: { entry: ServicePageEntry; index: number }) {
  const { service, projects } = entry

  return (
    <motion.article
      variants={fadeInUp}
      className="interactive-panel flex h-full flex-col p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
          <IconByName name={service.icon} className="h-5 w-5" />
        </span>
        <div className="flex items-center gap-2">
          {service.badge ? (
            <span
              className={cn(
                "rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em]",
                badgeStyles[service.badge]
              )}
            >
              {service.badge}
            </span>
          ) : null}
          <span className="font-mono text-sm text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      <h3 className="mt-6 font-display text-xl font-bold tracking-tight">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>

      <ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-border/60 pt-5">
        {service.capabilities.map((capability) => (
          <li
            key={capability}
            className="flex items-start gap-2.5 text-sm text-muted-foreground"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
            {capability}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {service.technologies.map((technology) => (
          <span key={technology} className="tag">
            {technology}
          </span>
        ))}
      </div>

      {service.note ? (
        <p className="mt-4 border-l-2 border-primary/40 pl-3 text-xs leading-relaxed text-muted-foreground">
          {service.note}
        </p>
      ) : null}

      {projects.length > 0 ? (
        <div className="mt-5 overflow-hidden rounded-xl border border-border/70 bg-muted/20">
          {projects.map((project, projectIndex) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className={cn(
                "group/project flex items-center justify-between gap-3 px-3.5 py-3 transition-colors hover:bg-primary/5",
                projectIndex > 0 && "border-t border-border/60"
              )}
            >
              <span className="min-w-0">
                <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                  {projectIndex === 0 ? "Related project" : "Also related"}
                </span>
                <span className="mt-0.5 block break-words text-sm font-semibold text-foreground transition-colors group-hover/project:text-primary">
                  {project.title}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover/project:text-primary" />
            </Link>
          ))}
        </div>
      ) : null}
    </motion.article>
  )
}

export function ServicesPageContent({ entries }: ServicesPageContentProps) {
  return (
    <>
      <section className="site-shell pb-12 pt-10 md:pb-16 md:pt-12">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="soft-panel grid gap-6 p-6 md:grid-cols-[1.1fr_0.9fr] md:items-center md:p-8"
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

          <p className="border-t border-border/70 pt-4 text-sm leading-relaxed text-muted-foreground md:border-l md:border-t-0 md:pl-6 md:pt-0">
            These service areas reflect demonstrated skills and ongoing development. They describe
            what I can work on, not an established agency or a formal service history.
          </p>
        </motion.div>
      </section>

      <section className="section-block bg-surface-soft/50">
        <div className="site-shell">
          <SectionHeading
            index="01"
            kicker="Service areas"
            title="Six areas of capability"
            description="Practical work across software, Linux systems, networking and creative technology."
            align="left"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          >
            {entries.map((entry, index) => (
              <ServicePageCard key={entry.service.title} entry={entry} index={index} />
            ))}
          </motion.div>

          <p className="mt-6 max-w-3xl border-l-2 border-primary/50 pl-4 text-sm leading-relaxed text-muted-foreground">
            Each area is grounded in practical project work and ongoing learning. Linked projects
            are documented case studies, not claims of completed commercial engagements.
          </p>
        </div>
      </section>
    </>
  )
}
