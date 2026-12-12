import type { Metadata } from "next"

import { About } from "@/components/About"
import { ContactSection } from "@/components/Contact"
import { Hero } from "@/components/Hero"
import { Projects } from "@/components/Projects"
import { Services } from "@/components/Services"
import { Skills } from "@/components/Skills"
import { SITE_DESCRIPTION } from "@/data/portfolio"
import { getProfile, getProjects, getServices, getSettings, getSkills } from "@/lib/site"

export const metadata: Metadata = {
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
}

export const revalidate = 60

export default async function HomePage() {
  const [settings, profile, projects, services, skills] = await Promise.all([
    getSettings(),
    getProfile(),
    getProjects(),
    getServices(),
    getSkills(),
  ])

  return (
    <>
      <Hero settings={settings} profile={profile} />
      <About settings={settings} profile={profile} />
      <Services services={services} />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <ContactSection settings={settings} profile={profile} />
    </>
  )
}
