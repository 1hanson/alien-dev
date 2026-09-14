import type { Metadata } from "next"
import Link from "next/link"

import { PageHeader } from "@/components/PageHeader"
import { SectionHeading } from "@/components/SectionHeading"
import { Skills } from "@/components/Skills"
import { WhatIDo } from "@/components/WhatIDo"
import { getProfile, getSettings, getSkills } from "@/lib/site"

export const metadata: Metadata = {
  title: "About — Hanson Nuertey",
  description:
    "Hanson Nuertey (ALIEN.DEV) — BIT student and multidisciplinary builder based in Accra, Ghana: AI development, prompt engineering, web builds and visual design.",
}

export const revalidate = 60

const PROFESSIONAL_TITLE = "FULL STACK DEVELOPER • AI BUILDER • CREATIVE TECHNOLOGIST"

const BIO_PARAGRAPHS = [
  "I'm Hanson Nuertey, a developer and creative technologist focused on building modern digital products. I work across full-stack web development, AI-powered solutions, prompt engineering, and digital design — combining technical problem-solving with creativity to turn ideas into useful, engaging experiences.",
  "I'm continuously expanding my skills across software development, databases, AI, and emerging technologies, with a focus on building practical solutions that solve real problems and create meaningful value.",
]

export default async function AboutPage() {
  const [settings, profile, skills] = await Promise.all([
    getSettings(),
    getProfile(),
    getSkills(),
  ])

  const name = profile?.name || settings.site_name

  return (
    <>
      <PageHeader
        kicker="Who I am"
        title="ABOUT ME"
        description="Building digital products where technology meets creativity."
      />

      <section className="mx-auto max-w-4xl px-5 pb-16">
        <div className="border-l-2 border-primary pl-6 md:pl-10">
          <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            {name}
          </h2>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.25em] text-primary md:text-sm">
            {PROFESSIONAL_TITLE}
          </p>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {BIO_PARAGRAPHS.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <WhatIDo linkMode="routes" />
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