import type { Metadata } from "next"
import Link from "next/link"

import { PageHeader } from "@/components/PageHeader"
import { SectionHeading } from "@/components/SectionHeading"
import { Skills } from "@/components/Skills"
import { getProfile, getSettings, getSkills } from "@/lib/site"

export const metadata: Metadata = {
  title: "About — Hanson Nuertey",
  description:
    "Hanson Nuertey (ALIEN.DEV) — BIT student and multidisciplinary builder based in Accra, Ghana: AI development, prompt engineering, web builds and visual design.",
}

export const revalidate = 60

export default async function AboutPage() {
  const [settings, profile, skills] = await Promise.all([
    getSettings(),
    getProfile(),
    getSkills(),
  ])

  const name = profile?.name || settings.site_name
  const title = profile?.title || ""
  const bio = profile?.bio ?? ""

  return (
    <>
      <PageHeader
        kicker="Who I am"
        title="ABOUT"
        description="Short bio, no fluff."
      />

      <section className="mx-auto max-w-4xl px-5 pb-20">
        <div className="border-l-2 border-primary pl-6 md:pl-10">
          <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            {name}
          </h2>
          {title ? (
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.25em] text-primary md:text-sm">
              {title}
            </p>
          ) : null}
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {(bio || settings.hero_description).split("\n\n").map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex h-11 items-center rounded-md bg-primary px-6 font-mono text-sm uppercase tracking-[0.15em] text-primary-foreground transition-all hover:brightness-110"
            >
              See My Work
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-md border border-border px-6 font-mono text-sm uppercase tracking-[0.15em] transition-colors hover:border-primary/50 hover:text-primary"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      </section>

      <Skills skills={skills} />

      <section className="border-t border-border py-20">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <SectionHeading
            kicker="What I offer"
            title="Ready to work together?"
            description="Websites, AI UGC, prompt engineering and design — from a single flyer to a full product."
          />
          <Link
            href="/services"
            className="inline-flex h-11 items-center rounded-md border border-border px-7 font-mono text-sm uppercase tracking-[0.15em] transition-colors hover:border-primary/50 hover:text-primary"
          >
            View services
          </Link>
        </div>
      </section>
    </>
  )
}