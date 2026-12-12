import type { Metadata } from "next"

import { ContactPageContent } from "@/components/ContactPageContent"
import { PageHeader } from "@/components/PageHeader"
import { BRAND_NAME, SOCIAL_IMAGE } from "@/data/portfolio"
import { getProfile, getSettings } from "@/lib/site"

const DESCRIPTION =
  "Get in touch with Hanson Nuertey of ALIEN DEV WORKS about software development, Linux systems, Go programming, technical collaborations and creative technology."

export const metadata: Metadata = {
  title: "Contact — Hanson Nuertey",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
    siteName: BRAND_NAME,
    locale: "en_US",
    title: `Contact — Hanson Nuertey | ${BRAND_NAME}`,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact — Hanson Nuertey | ${BRAND_NAME}`,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE.url],
  },
}

export const revalidate = 60

export default async function ContactPage() {
  const [settings, profile] = await Promise.all([getSettings(), getProfile()])

  return (
    <>
      <PageHeader
        kicker="GET IN TOUCH"
        title="LET'S CONNECT"
        description="I'm open to opportunities, technical collaborations and conversations about software development, Linux systems, Go programming and creative technology. If you'd like to discuss an opportunity or a project, feel free to reach out."
      />
      <ContactPageContent settings={settings} profile={profile} />
    </>
  )
}
