import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"

import { PageHeader } from "@/components/PageHeader"
import { SectionHeading } from "@/components/SectionHeading"
import { ServicesPageContent } from "@/components/ServicesPageContent"
import { BRAND_NAME, SERVICE_PAGE_CATEGORIES, SOCIAL_IMAGE } from "@/data/portfolio"
import type { Project } from "@/data/types"
import { getProjects } from "@/lib/site"

const DESCRIPTION =
  "Technical and creative services from Hanson Nuertey of ALIEN DEV WORKS: full stack development, Go software, Linux system administration, networking and infrastructure, graphic design, and AI prompt engineering."

export const metadata: Metadata = {
  title: "Services — Hanson Nuertey",
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "/services",
    siteName: BRAND_NAME,
    locale: "en_US",
    title: `Services — Hanson Nuertey | ${BRAND_NAME}`,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `Services — Hanson Nuertey | ${BRAND_NAME}`,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE.url],
  },
}

export const revalidate = 60

export default async function ServicesPage() {
  const projects = await getProjects()
  const projectBySlug = new Map(projects.map((project) => [project.slug, project]))

  const entries = SERVICE_PAGE_CATEGORIES.map((service) => ({
    service,
    projects: (service.relatedProjectSlugs ?? [])
      .map((slug) => projectBySlug.get(slug))
      .filter((project): project is Project => Boolean(project)),
  }))

  return (
    <>
      <PageHeader
        kicker="TECHNICAL & CREATIVE SERVICES"
        title="WHAT I DO"
        description="I work across software development, Linux systems, networking and creative technologies. My focus is building practical solutions, developing technical capabilities and delivering functional digital experiences."
      />

      <ServicesPageContent entries={entries} />

      <section className="section-block py-16 md:py-20">
        <div className="site-shell text-center">
          <SectionHeading
            kicker="Contact"
            title="HAVE A PROJECT IN MIND?"
            description="Whether it's software development, Linux systems, networking or a creative project, I'd be happy to connect and discuss possibilities."
          />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" className="action-primary">
              GET IN TOUCH <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/projects" className="action-secondary">
              VIEW PROJECTS <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
