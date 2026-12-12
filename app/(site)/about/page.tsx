import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"

import { AboutContent } from "@/components/AboutContent"
import { PageHeader } from "@/components/PageHeader"
import { SectionHeading } from "@/components/SectionHeading"
import { BRAND_NAME, SOCIAL_IMAGE } from "@/data/portfolio"
import { getProfile, getSettings } from "@/lib/site"

const DESCRIPTION =
  "About Hanson Nuertey of ALIEN DEV WORKS: full stack developer, Linux system administrator and Go developer working across software, networking, infrastructure and cloud fundamentals."

export const metadata: Metadata = {
  title: "About — Hanson Nuertey",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
    siteName: BRAND_NAME,
    locale: "en_US",
    title: `About — Hanson Nuertey | ${BRAND_NAME}`,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `About — Hanson Nuertey | ${BRAND_NAME}`,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE.url],
  },
}

export const revalidate = 60

export default async function AboutPage() {
  const [settings, profile] = await Promise.all([getSettings(), getProfile()])

  const name = profile?.name || "Hanson Nuertey"
  const location = profile?.location || settings.location || "Accra, Ghana"
  const availability = profile?.availability_status || settings.availability || "Open to remote"

  return (
    <>
      <PageHeader
        kicker="Who I am"
        title="ABOUT ME"
        description="Building software. Managing systems. Creating digital experiences."
      />

      <AboutContent name={name} location={location} availability={availability} />

      <section className="section-block py-16 md:py-20">
        <div className="site-shell text-center">
          <SectionHeading
            kicker="Continue"
            title="Explore the work behind the approach"
            description="Projects, services and technical areas built around software, Linux systems and infrastructure."
          />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/projects" className="action-primary">
              View projects <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/services" className="action-secondary">
              View services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
