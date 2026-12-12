import type { Metadata } from "next"

import { PageHeader } from "@/components/PageHeader"
import { ProjectsPageContent } from "@/components/ProjectsPageContent"
import { BRAND_NAME, SOCIAL_IMAGE } from "@/data/portfolio"
import { getProjects } from "@/lib/site"

const DESCRIPTION =
  "Selected projects and technical work by Hanson Nuertey of ALIEN DEV WORKS: Linux systems tooling, Go CLI development, PostgreSQL data analysis, full-stack web applications and creative design."

export const metadata: Metadata = {
  title: "Selected Projects & Technical Work — Hanson Nuertey",
  description: DESCRIPTION,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    url: "/projects",
    siteName: BRAND_NAME,
    locale: "en_US",
    title: `Selected Projects & Technical Work — Hanson Nuertey | ${BRAND_NAME}`,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `Selected Projects & Technical Work — Hanson Nuertey | ${BRAND_NAME}`,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE.url],
  },
}

export const revalidate = 60

export default async function ProjectsPage() {
  const projects = await getProjects()
  const uniqueProjects = Array.from(
    new Map(projects.map((project) => [project.slug, project])).values()
  )

  return (
    <>
      <PageHeader
        kicker="SELECTED PROJECTS & TECHNICAL WORK"
        title="MY WORK"
        description="Explore a selection of projects covering software development, Linux system administration, databases, full stack applications and creative digital work. Each project represents practical problem-solving, technical exploration and continuous learning."
      />

      <ProjectsPageContent projects={uniqueProjects} />
    </>
  )
}
