"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight, Check, ExternalLink } from "lucide-react"

import { GitHubIcon } from "@/components/brand-icons"
import { ProjectVisual } from "@/components/ProjectVisual"
import { SectionHeading } from "@/components/SectionHeading"
import {
  FEATURED_PROJECT_SLUGS,
  PROFESSIONAL_IDENTITY,
  PROJECT_FILTER_ORDER,
  PROJECT_PAGE_META,
} from "@/data/portfolio"
import type { Project, ProjectFilter, ProjectFilterCategory } from "@/data/types"
import { fadeInUp, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface ProjectsPageContentProps {
  projects: Project[]
}

const identityParts = PROFESSIONAL_IDENTITY.split("|").map((part) => part.trim())

function pageCategory(project: Project) {
  return PROJECT_PAGE_META[project.slug]?.displayCategory ?? project.category ?? "Project"
}

function pageSummary(project: Project) {
  return (
    PROJECT_PAGE_META[project.slug]?.summary ??
    project.short_description ??
    "A documented project from the ALIEN DEV WORKS portfolio."
  )
}

function filterCategory(project: Project): ProjectFilterCategory {
  const meta = PROJECT_PAGE_META[project.slug]
  if (meta) return meta.filterCategory

  const category = project.category ?? ""
  const technologies = (project.technologies ?? []).join(" ")

  if (/linux|bash|system/i.test(category)) return "Linux & Systems"
  if (/data|postgres|sql/i.test(category)) return "Databases"
  if (/web|full.?stack/i.test(category)) return "Full Stack & Web"
  if (/design|creative/i.test(category)) return "Creative Work"
  if (/go|software|cli/i.test(category)) return "Software Development"

  if (/linux|bash|shell|system monitoring/i.test(technologies)) return "Linux & Systems"
  if (/postgres|sql|data analysis|database/i.test(technologies)) return "Databases"
  if (/react|next\.?js|tailwind|html|css|web|full.?stack/i.test(technologies)) {
    return "Full Stack & Web"
  }
  if (/design|creative|prompt|photoshop|brand/i.test(technologies)) return "Creative Work"

  return "Software Development"
}

function ProjectPortfolioCard({
  project,
  variant = "standard",
  priority = false,
}: {
  project: Project
  variant?: "featured" | "standard"
  priority?: boolean
}) {
  const detailHref = `/projects/${project.slug}`
  const isFeatured = variant === "featured"
  const category = pageCategory(project)
  const summary = pageSummary(project)
  const features = isFeatured ? (project.features ?? []).slice(0, 4) : []
  const technologies = (project.technologies ?? []).slice(0, isFeatured ? 6 : 4)

  return (
    <motion.article
      variants={fadeInUp}
      data-project-slug={project.slug}
      data-project-variant={variant}
      data-project-category={category}
      className={cn(
        "interactive-panel group flex h-full flex-col overflow-hidden",
        isFeatured && "border-t-2 border-t-primary/60 border-primary/30 bg-primary/[0.03]"
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border/70">
        <Link href={detailHref} className="relative block h-full w-full">
          {project.image_url ? (
            <Image
              src={project.image_url}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              priority={priority}
            />
          ) : (
            <ProjectVisual title={project.title} category={project.category} />
          )}

          <span className="sr-only">View {project.title} project</span>

          <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>

        <span className="pointer-events-none absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur-sm">
          {category}
        </span>
      </div>

      <div className={cn("flex flex-1 flex-col", isFeatured ? "p-5 md:p-6" : "p-5")}>
        {isFeatured ? <p className="eyebrow mb-2">Featured project</p> : null}

        <h3
          className={cn(
            "font-display font-bold tracking-tight",
            isFeatured ? "text-xl md:text-2xl" : "text-lg"
          )}
        >
          <Link href={detailHref} className="transition-colors hover:text-primary">
            {project.title}
          </Link>
        </h3>

        <p
          className={cn(
            "mt-2 text-sm leading-relaxed text-muted-foreground",
            !isFeatured && "line-clamp-3"
          )}
        >
          {summary}
        </p>

        {features.length > 0 ? (
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-xs text-muted-foreground">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                {feature}
              </li>
            ))}
          </ul>
        ) : null}

        {technologies.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {technologies.map((technology) => (
              <span key={technology} className="tag">
                {technology}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-auto flex flex-wrap gap-2 border-t border-border/70 pt-4">
          <Link
            href={detailHref}
            className="inline-flex h-9 min-w-[7rem] flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 font-mono text-[11px] uppercase tracking-wider text-primary-foreground transition-all hover:brightness-105"
          >
            View Project <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          {project.live_url ? (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border/70 px-3 font-mono text-[11px] uppercase tracking-wider transition-colors hover:border-primary/45 hover:text-primary"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> Live
              <span className="sr-only"> {project.title} (opens in a new tab)</span>
            </a>
          ) : null}

          {project.github_url ? (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border/70 px-3 font-mono text-[11px] uppercase tracking-wider transition-colors hover:border-primary/45 hover:text-primary"
            >
              <GitHubIcon className="h-3.5 w-3.5" /> Code
              <span className="sr-only"> {project.title} (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}

export function ProjectsPageContent({ projects }: ProjectsPageContentProps) {
  const [filter, setFilter] = useState<ProjectFilter>("All Projects")

  const filterOptions = useMemo(
    () =>
      PROJECT_FILTER_ORDER.map((value) => ({
        value,
        count:
          value === "All Projects"
            ? projects.length
            : projects.filter((project) => filterCategory(project) === value).length,
      })).filter((option) => option.value === "All Projects" || option.count > 0),
    [projects]
  )

  const activeFilter = filterOptions.some((option) => option.value === filter)
    ? filter
    : "All Projects"

  const featuredProjects = useMemo(() => {
    const bySlug = new Map(projects.map((project) => [project.slug, project]))
    return FEATURED_PROJECT_SLUGS.map((slug) => bySlug.get(slug)).filter(
      (project): project is Project => Boolean(project)
    )
  }, [projects])

  const featuredSlugs = useMemo(
    () => new Set(featuredProjects.map((project) => project.slug)),
    [featuredProjects]
  )

  const moreProjects = useMemo(
    () => projects.filter((project) => !featuredSlugs.has(project.slug)),
    [featuredSlugs, projects]
  )

  const filteredProjects = useMemo(
    () =>
      activeFilter === "All Projects"
        ? moreProjects
        : projects.filter((project) => filterCategory(project) === activeFilter),
    [activeFilter, moreProjects, projects]
  )

  const isAllProjects = activeFilter === "All Projects"
  const shownCount = isAllProjects ? projects.length : filteredProjects.length
  const resultLabel = `${shownCount} project${shownCount === 1 ? "" : "s"}`

  return (
    <>
      <section className="site-shell pb-10 pt-10 md:pb-12 md:pt-12">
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
            Projects are drawn from practical builds, technical experiments and documented project
            work. Featured work appears first; the full portfolio follows.
          </p>
        </motion.div>
      </section>

      <section className="site-shell pb-24 pt-2">
        <div className="mb-10 rounded-2xl border border-border/70 bg-card/60 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow">Filter portfolio</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Showing {resultLabel}
                {isAllProjects ? " across featured and additional work." : " in this focus area."}
              </p>
            </div>
            <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
              {activeFilter}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFilter(option.value)}
                data-filter={option.value}
                data-count={option.count}
                aria-pressed={activeFilter === option.value}
                aria-controls="project-results"
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  activeFilter === option.value
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/70 bg-card text-muted-foreground hover:border-primary/40 hover:text-primary"
                )}
              >
                {option.value}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[9px]",
                    activeFilter === option.value
                      ? "bg-primary-foreground/90 text-primary"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {option.count}
                </span>
              </button>
            ))}
          </div>

          <p className="sr-only" aria-live="polite">
            {resultLabel} shown.
          </p>
        </div>

        <div id="project-results">
          {isAllProjects ? (
            <>
              {featuredProjects.length > 0 ? (
                <>
                  <SectionHeading
                    index="01"
                    kicker="Featured work"
                    title="FEATURED PROJECTS"
                    description="Practical systems tooling, Go software and a full-stack platform selected for their technical focus."
                    align="left"
                  />

                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
                  >
                    {featuredProjects.map((project, index) => (
                      <ProjectPortfolioCard
                        key={project.id}
                        project={project}
                        variant="featured"
                        priority={index === 0}
                      />
                    ))}
                  </motion.div>
                </>
              ) : null}

              {moreProjects.length > 0 ? (
                <div className="mt-16">
                  <SectionHeading
                    index="02"
                    kicker="Project index"
                    title="MORE PROJECTS"
                    description="Additional web, data and creative work from the portfolio."
                    align="left"
                  />

                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {moreProjects.map((project) => (
                      <ProjectPortfolioCard key={project.id} project={project} />
                    ))}
                  </motion.div>
                </div>
              ) : null}
            </>
          ) : (
            <>
              <SectionHeading
                index="01"
                kicker="Filtered work"
                title={activeFilter.toUpperCase()}
                description={`${resultLabel} matching this focus area.`}
                align="left"
              />

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProjects.map((project) => (
                  <ProjectPortfolioCard key={project.id} project={project} />
                ))}
              </motion.div>

              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setFilter("All Projects")}
                  className="action-secondary"
                >
                  Show all projects <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </div>

        <p className="mt-12 max-w-3xl border-l-2 border-primary/50 pl-4 text-sm leading-relaxed text-muted-foreground">
          Project notes are grounded in the work recorded for each build. Live demos and source
          repositories are shown only where a destination is recorded in the portfolio.
        </p>
      </section>
    </>
  )
}
