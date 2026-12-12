import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"

import { PageHeader } from "@/components/PageHeader"
import { SectionHeading } from "@/components/SectionHeading"
import { SkillsPageContent } from "@/components/SkillsPageContent"
import { BRAND_NAME, SKILL_PROJECT_CONNECTIONS, SOCIAL_IMAGE } from "@/data/portfolio"
import { getProjects } from "@/lib/site"

const DESCRIPTION =
  "Technical skills and expertise of Hanson Nuertey: Go, SQL, web development, Linux system administration, networking, cloud and infrastructure, creative and AI."

export const metadata: Metadata = {
  title: "Technical Skills & Expertise — Hanson Nuertey",
  description: DESCRIPTION,
  alternates: { canonical: "/skills" },
  openGraph: {
    type: "website",
    url: "/skills",
    siteName: BRAND_NAME,
    locale: "en_US",
    title: `Technical Skills & Expertise — Hanson Nuertey | ${BRAND_NAME}`,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `Technical Skills & Expertise — Hanson Nuertey | ${BRAND_NAME}`,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE.url],
  },
}

export const revalidate = 60

export default async function SkillsPage() {
  const projects = await getProjects()
  const projectBySlug = new Map(projects.map((project) => [project.slug, project]))

  const connections = SKILL_PROJECT_CONNECTIONS.flatMap((connection) => {
    const project = projectBySlug.get(connection.slug)
    return project ? [{ project, skills: [...connection.skills] }] : []
  })

  return (
    <>
      <PageHeader
        kicker="Toolkit"
        title="TECHNICAL SKILLS & EXPERTISE"
        description="My technical skill set spans software development, web technologies, Linux system administration, networking and infrastructure. I continuously develop my capabilities through practical projects, experimentation and hands-on learning."
      />

      <SkillsPageContent connections={connections} />

      <section className="section-block py-16 md:py-20">
        <div className="site-shell text-center">
          <SectionHeading
            kicker="Continue"
            title="See the work behind the skills"
            description="Browse the projects where these skills are applied, or get in touch to discuss software, Linux systems and infrastructure."
          />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/projects" className="action-primary">
              View all projects <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="action-secondary">
              Get in touch <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
