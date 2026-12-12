import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, Check, ExternalLink, FolderKanban } from "lucide-react"

import { GitHubIcon } from "@/components/brand-icons"
import { ProjectGallery } from "@/components/ProjectGallery"
import { ProjectVisual } from "@/components/ProjectVisual"
import {
  BRAND_NAME,
  FEATURED_PROJECT_SLUGS,
  PROJECT_PAGE_META,
  SOCIAL_IMAGE,
} from "@/data/portfolio"
import type { Project } from "@/data/types"
import { getAllProjectSlugs, getProjectBySlug, getProjects } from "@/lib/site"

export const revalidate = 60

const featuredProjectSlugs = new Set<string>(FEATURED_PROJECT_SLUGS)

function projectPageMeta(slug: string) {
  return PROJECT_PAGE_META[slug]
}

function projectDisplayCategory(project: Project) {
  return projectPageMeta(project.slug)?.displayCategory ?? project.category
}

function projectSummary(project: Project) {
  return projectPageMeta(project.slug)?.summary ?? project.short_description
}

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

function projectSocialImages(project: Project) {
  const rasterImage =
    project.image_url && /\.(jpe?g|png|webp)$/i.test(project.image_url)
      ? project.image_url
      : null

  return rasterImage
    ? [{ url: rasterImage, alt: `${project.title} preview` }]
    : [SOCIAL_IMAGE]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project) return { title: "Project not found" }

  const description = projectSummary(project) ?? project.description ?? undefined
  const projectTitle = `${project.title} — Project | ${BRAND_NAME}`
  const socialImages = projectSocialImages(project)

  return {
    title: project.title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: projectTitle,
      description,
      images: socialImages,
      url: `/projects/${project.slug}`,
      siteName: BRAND_NAME,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: projectTitle,
      description,
      images: socialImages.map((image) => image.url),
    },
  }
}

function isVideoUrl(url: string | null | undefined) {
  return Boolean(url && (url.endsWith(".mp4") || url.endsWith(".webm") || url.endsWith(".mov")))
}

function HeroMedia({ project }: { project: Project }) {
  if (isVideoUrl(project.live_url)) {
    return (
      <div className="soft-panel aspect-video w-full overflow-hidden">
        <video
          className="h-full w-full object-cover"
          controls
          preload="metadata"
          poster={project.image_url ?? undefined}
          aria-label={`${project.title} video preview`}
        >
          <source src={project.live_url!} />
          Your browser does not support embedded video.
        </video>
      </div>
    )
  }

  if (project.image_url) {
    return (
      <div className="soft-panel relative aspect-video w-full overflow-hidden">
        <Image
          src={project.image_url}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 1024px) 100vw, 960px"
          className="object-cover"
          priority
        />
      </div>
    )
  }

  return (
    <div className="soft-panel aspect-video w-full overflow-hidden">
      <ProjectVisual title={project.title} category={project.category} />
    </div>
  )
}

function liveLinkLabel(url: string) {
  if (isVideoUrl(url)) return "Watch video"
  if (url.endsWith(".apk")) return "Download APK"
  return "Live demo"
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) notFound()

  const displayCategory = projectDisplayCategory(project)
  const summary = projectSummary(project)
  const learning = projectPageMeta(project.slug)?.learning
  const isFeatured = featuredProjectSlugs.has(project.slug)

  const related = await getProjects()
  const moreProjects = related.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <article>
      <div className="mx-auto max-w-5xl px-5 pt-28 md:px-7 md:pt-36">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>
      </div>

      <div className="mx-auto max-w-5xl px-5 pb-24 md:px-7">
        <header className="py-8">
          {displayCategory ? <p className="eyebrow">{displayCategory}</p> : null}
          <h1 className="mt-3 font-display text-balance text-4xl font-bold tracking-tight md:text-5xl">
            {project.title}
          </h1>
          {summary ? (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {summary}
            </p>
          ) : null}

          <div className="mt-7 flex flex-wrap gap-3">
            {project.live_url ? (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="action-primary"
              >
                {liveLinkLabel(project.live_url)} <ExternalLink className="h-4 w-4" />
              </a>
            ) : null}
            {project.github_url ? (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="action-secondary"
              >
                <GitHubIcon className="h-4 w-4" /> Source code
              </a>
            ) : null}
          </div>
        </header>

        <HeroMedia project={project} />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {[
              ["Overview", project.description],
              ["The problem", project.problem],
              ["The solution", project.solution],
              ["Outcome", project.outcome],
            ].map(([heading, body]) =>
              body ? (
                <section key={heading} className="soft-panel p-5 md:p-6">
                  <h2 className="font-display text-lg font-bold tracking-tight">{heading}</h2>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">{body}</p>
                </section>
              ) : null
            )}

            {project.features && project.features.length > 0 ? (
              <section className="soft-panel p-5 md:p-6">
                <h2 className="font-display text-lg font-bold tracking-tight">Key features</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="tag gap-1.5 normal-case tracking-normal">
                      <Check className="h-3.5 w-3.5 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {learning ? (
              <section className="soft-panel p-5 md:p-6">
                <h2 className="font-display text-lg font-bold tracking-tight">What I learned</h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{learning}</p>
              </section>
            ) : null}
          </div>

          <aside className="space-y-4">
            {project.technologies && project.technologies.length > 0 ? (
              <div className="soft-panel p-5">
                <h2 className="eyebrow">Technologies</h2>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="soft-panel p-5">
              <h2 className="eyebrow">Project info</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Category</dt>
                  <dd className="text-right font-medium">{displayCategory ?? "—"}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Featured</dt>
                  <dd className="font-medium">{isFeatured ? "Yes" : "No"}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Live demo</dt>
                  <dd className="font-medium">{project.live_url ? "Available" : "—"}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Source code</dt>
                  <dd className="font-medium">{project.github_url ? "Available" : "—"}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {project.images.length > 0 ? (
          <section className="mt-14">
            <h2 className="mb-5 flex items-center gap-2 font-display text-xl font-bold tracking-tight">
              <FolderKanban className="h-5 w-5 text-primary" /> Gallery
            </h2>
            <ProjectGallery images={project.images} />
          </section>
        ) : null}

        {moreProjects.length > 0 ? (
          <section className="mt-16 border-t border-border/70 pt-10">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold tracking-tight">
              <FolderKanban className="h-5 w-5 text-primary" /> More work
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {moreProjects.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="soft-panel group overflow-hidden transition-colors hover:border-primary/45"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-border/70">
                    {item.image_url ? (
                      <Image
                        src={item.image_url}
                        alt={`${item.title} preview`}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <ProjectVisual title={item.title} category={item.category} />
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4">
                    <p className="text-sm font-medium group-hover:text-primary">{item.title}</p>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  )
}
