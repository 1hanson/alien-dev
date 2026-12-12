"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight, ExternalLink } from "lucide-react"

import { GitHubIcon } from "@/components/brand-icons"
import { ProjectVisual } from "@/components/ProjectVisual"
import { FEATURED_PROJECT_SLUGS } from "@/data/portfolio"
import type { Project } from "@/data/types"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  project: Project
  index: number
}

const featuredProjectSlugs = new Set<string>(FEATURED_PROJECT_SLUGS)

export function ProjectCard({ project, index }: ProjectCardProps) {
  const hasLive = Boolean(project.live_url)
  const hasGitHub = Boolean(project.github_url)
  const detailHref = `/projects/${project.slug}`

  return (
    <motion.article
      initial={{ opacity: 1, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="interactive-panel group flex h-full flex-col overflow-hidden"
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
            />
          ) : (
            <ProjectVisual title={project.title} category={project.category} />
          )}

          <span className="sr-only">View {project.title} project</span>

          <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>

        {project.category ? (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur-sm">
            {project.category}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        {featuredProjectSlugs.has(project.slug) ? (
          <p className="eyebrow mb-2">Featured project</p>
        ) : null}
        <h3 className="font-display text-lg font-bold tracking-tight">
          <Link href={detailHref} className="transition-colors hover:text-primary">
            {project.title}
          </Link>
        </h3>

        {project.short_description ? (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {project.short_description}
          </p>
        ) : null}

        {project.technologies && project.technologies.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border/70 pt-4">
          <Link
            href={detailHref}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border/70 font-mono text-[11px] uppercase tracking-wider transition-colors hover:border-primary/45 hover:text-primary"
          >
            Details
          </Link>
          {hasLive ? (
            <a
              href={project.live_url ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary font-mono text-[11px] uppercase tracking-wider text-primary-foreground transition-all hover:brightness-105"
              )}
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> Live
              <span className="sr-only"> {project.title} (opens in a new tab)</span>
            </a>
          ) : null}
          {hasGitHub ? (
            <a
              href={project.github_url ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border/70 font-mono text-[11px] uppercase tracking-wider transition-colors hover:border-primary/45 hover:text-primary"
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
