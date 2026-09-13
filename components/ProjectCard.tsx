"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight, ExternalLink } from "lucide-react"

import { GitHubIcon } from "@/components/brand-icons"
import { Badge } from "@/components/ui/badge"
import type { Project } from "@/data/types"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const hasLive = Boolean(project.live_url)
  const hasGitHub = Boolean(project.github_url)
  const imageUrl = project.image_url

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_-24px_rgba(34,197,94,0.3)]"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden border-b border-border"
        aria-label={`View ${project.title}`}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#111319] via-[#0b0c10] to-[#101410]">
            <span className="font-display text-2xl font-bold uppercase tracking-tight text-primary/80">
              {project.title.slice(0, 12)}
            </span>
          </div>
        )}

        {project.featured ? (
          <span className="absolute left-3 top-3 rounded-sm bg-primary px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-primary-foreground">
            Featured
          </span>
        ) : null}

        {project.category ? (
          <span className="absolute right-3 top-3 rounded-sm border border-white/20 bg-black/50 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-sm">
            {project.category}
          </span>
        ) : null}

        <span className="absolute inset-x-0 bottom-0 flex h-12 items-center justify-center gap-2 bg-gradient-to-t from-black/80 to-transparent font-mono text-[10px] uppercase tracking-[0.2em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          View project <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className={cn("font-display text-lg font-bold tracking-tight")}>
          <Link href={`/projects/${project.slug}`} className="hover:text-primary">
            {project.title}
          </Link>
        </h3>

        {project.short_description ? (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {project.short_description}
          </p>
        ) : null}

        {project.technologies && project.technologies.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <Badge key={tech} variant="outline" className="font-mono text-[10px] uppercase">
                {tech}
              </Badge>
            ))}
          </div>
        ) : null}

        <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
          {hasLive ? (
            <a
              href={project.live_url ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-primary font-mono text-[11px] uppercase tracking-wider text-primary-foreground transition-all hover:brightness-110"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Live Demo
            </a>
          ) : null}
          {hasGitHub ? (
            <a
              href={project.github_url ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md border border-border font-mono text-[11px] uppercase tracking-wider transition-colors hover:border-primary/50 hover:text-primary",
                !hasLive && "flex-1"
              )}
            >
              <GitHubIcon className="h-3.5 w-3.5" /> GitHub
            </a>
          ) : null}
          {!hasLive && !hasGitHub ? (
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md border border-border font-mono text-[11px] uppercase tracking-wider transition-colors hover:border-primary/50 hover:text-primary"
            >
              Details
            </Link>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}