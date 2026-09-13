import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, Check, ExternalLink, FolderKanban } from "lucide-react"

import { GitHubIcon } from "@/components/brand-icons"
import { ProjectGallery } from "@/components/ProjectGallery"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { getAllProjectSlugs, getProjectBySlug, getProjects } from "@/lib/site"
import type { Project } from "@/data/types"
import { cn } from "@/lib/utils"

export const revalidate = 60

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project) return { title: "Project not found" }

  const projectTitle = `${project.title} — Project`
  return {
    title: project.title,
    description: project.short_description ?? project.description ?? undefined,
    openGraph: {
      type: "article",
      title: projectTitle,
      description: project.short_description ?? project.description ?? undefined,
      images: project.image_url ? [{ url: project.image_url }] : undefined,
      url: `/projects/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: projectTitle,
      description: project.short_description ?? project.description ?? undefined,
      images: project.image_url ? [project.image_url] : undefined,
    },
  }
}

function isVideoUrl(url: string | null | undefined) {
  return Boolean(url && (url.endsWith(".mp4") || url.endsWith(".webm") || url.endsWith(".mov")))
}

function HeroMedia({ project }: { project: Project }) {
  if (isVideoUrl(project.live_url)) {
    return (
      <video
        className="aspect-video h-auto w-full rounded-2xl border border-border object-cover shadow-lg"
        controls
        preload="metadata"
        poster={project.image_url ?? undefined}
        aria-label={`${project.title} video preview`}
      >
        <source src={project.live_url!} />
        Your browser does not support embedded video.
      </video>
    )
  }

  if (project.image_url) {
    return (
      <Image
        src={project.image_url}
        alt={`${project.title} hero image`}
        width={1600}
        height={900}
        className="aspect-video h-auto w-full rounded-2xl border border-border object-cover shadow-lg"
        priority
      />
    )
  }

  return (
    <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-border bg-gradient-to-br from-[#111319] via-[#0b0c10] to-[#101410]">
      <span className="px-6 text-center font-display text-2xl font-bold uppercase tracking-tight text-primary/80 sm:text-4xl">
        {project.title}
      </span>
    </div>
  )
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) notFound()

  const related = await getProjects()
  const moreProjects = related.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <article>
      {/* Back link */}
      <div className="mx-auto max-w-5xl px-5 pt-28 md:pt-36">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>
      </div>

      <div className="mx-auto max-w-5xl px-5 pb-24">
        {/* Header */}
        <header className="py-8">
          {project.category ? (
            <p className="mb-4 inline-block rounded-sm bg-primary/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              {project.category}
            </p>
          ) : null}
          <h1 className="font-display text-balance text-4xl font-bold tracking-tight md:text-5xl">
            {project.title}
          </h1>
          {project.short_description ? (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {project.short_description}
            </p>
          ) : null}

          {/* Actions */}
          <div className="mt-6 flex flex-wrap gap-3">
            {project.live_url ? (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 font-mono text-sm uppercase tracking-[0.15em] text-primary-foreground transition-all hover:brightness-110",
                  project.live_url.endsWith(".apk") && "",
                  isVideoUrl(project.live_url) && ""
                )}
              >
                {isVideoUrl(project.live_url)
                  ? "Watch the ad"
                  : project.live_url.endsWith(".apk")
                    ? "Download APK"
                    : "Live Demo"}
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : null}
            {project.github_url ? (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-6 font-mono text-sm uppercase tracking-[0.15em] transition-colors hover:border-primary/50 hover:text-primary"
              >
                <GitHubIcon className="h-4 w-4" /> GitHub
              </a>
            ) : null}
          </div>
        </header>

        {/* Hero media */}
        <HeroMedia project={project} />

        {/* Body */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            {project.description ? (
              <section>
                <h2 className="mb-3 font-display text-xl font-bold tracking-tight">
                  The project
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </section>
            ) : null}

            {project.problem ? (
              <section>
                <h2 className="mb-3 font-display text-xl font-bold tracking-tight">
                  The problem
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {project.problem}
                </p>
              </section>
            ) : null}

            {project.solution ? (
              <section>
                <h2 className="mb-3 font-display text-xl font-bold tracking-tight">
                  The solution
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {project.solution}
                </p>
              </section>
            ) : null}

            {project.outcome ? (
              <section>
                <h2 className="mb-3 font-display text-xl font-bold tracking-tight">
                  Outcome
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {project.outcome}
                </p>
              </section>
            ) : null}

            {project.features && project.features.length > 0 ? (
              <section>
                <h2 className="mb-4 font-display text-xl font-bold tracking-tight">
                  Features
                </h2>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-md border border-border bg-card px-3.5 py-3 text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {project.technologies && project.technologies.length > 0 ? (
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="font-mono text-[11px] uppercase">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : null}

            <Card>
              <CardContent className="space-y-3 p-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
                  Project info
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">Category</dt>
                    <dd className="font-medium">{project.category ?? "—"}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">Featured</dt>
                    <dd>{project.featured ? "Yes" : "No"}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">Status</dt>
                    <dd>Live</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </aside>
        </div>

        {/* Gallery */}
        {project.images.length > 0 ? (
          <section className="mt-14">
            <h2 className="mb-5 font-display text-xl font-bold tracking-tight">
              Gallery
            </h2>
            <ProjectGallery images={project.images} />
          </section>
        ) : null}

        {/* More projects */}
        {moreProjects.length > 0 ? (
          <section className="mt-16 border-t border-border pt-10">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold tracking-tight">
              <FolderKanban className="h-5 w-5 text-primary" /> More work
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {moreProjects.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.slug}`}
                  className="group rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40"
                >
                  <div className="mb-2 flex items-center justify-between">
                    {p.image_url ? (
                      <Image
                        src={p.image_url}
                        alt={`${p.title} preview`}
                        width={64}
                        height={48}
                        className="aspect-[4/3] w-16 rounded object-cover"
                      />
                    ) : (
                      <span className="flex h-12 w-16 items-center justify-center rounded bg-muted font-mono text-[10px] uppercase text-muted-foreground">
                        Art
                      </span>
                    )}
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
                  <p className="text-sm font-medium group-hover:text-primary">{p.title}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  )
}