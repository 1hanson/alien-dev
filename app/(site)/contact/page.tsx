import type { Metadata } from "next"

import { ContactSection } from "@/components/Contact"
import { PageHeader } from "@/components/PageHeader"
import { getProfile, getSettings } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Hanson Nuertey (ALIEN.DEV) about websites, AI UGC, prompt engineering or design projects. Based in Accra, open to remote work.",
}

export const revalidate = 60

export default async function ContactPage() {
  const [settings, profile] = await Promise.all([getSettings(), getProfile()])

  return (
    <>
      <PageHeader
        kicker="Get in touch"
        title="CONTACT"
        description="Tell me about your project — websites, AI UGC or design. I reply fast."
      />
      <ContactSection settings={settings} profile={profile} />
    </>
  )
}