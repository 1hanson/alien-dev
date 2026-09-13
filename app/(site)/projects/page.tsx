import type { Metadata } from "next"

import { PageHeader } from "@/components/PageHeader"
import { ProjectCard } from "@/components/ProjectCard"
import { getProjects } from "@/lib/site"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Hanson Nuertey (ALIEN.DEV): BeKind Hotel, Chow Heaven, digital wedding invitation, ShopWave app, flyer sets and AI UGC ads.",
}

export const revalidate = 60

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <>
      <PageHeader
        kicker="Portfolio"
        title="WORK"
        description="Selected projects across web development, AI UGC, design and mobile — open a live site, browse a gallery, or read the full story."
      />

      <section className="mx-auto max-w-6xl px-5 pb-24">
        {projects.length === 0 ? (
          <p className="py-16 text-center font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Projects coming soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}