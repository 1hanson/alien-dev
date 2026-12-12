"use client"

import { motion } from "framer-motion"
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
  Mail,
  MapPin,
} from "lucide-react"

import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/brand-icons"
import { SectionHeading } from "@/components/SectionHeading"
import { Button } from "@/components/ui/button"
import { PROFESSIONAL_IDENTITY } from "@/data/portfolio"
import type { Profile, SiteSettings } from "@/data/types"
import { fadeInUp, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface ContactPageContentProps {
  settings: SiteSettings
  profile?: Profile | null
}

type ContactIconName = "mail" | "github" | "linkedin" | "whatsapp"

interface ContactItem {
  label: string
  detail: string
  description: string
  href: string
  icon: ContactIconName
  external: boolean
}

const identityParts = PROFESSIONAL_IDENTITY.split("|").map((part) => part.trim())

function githubUsername(url: string) {
  try {
    const username = new URL(url).pathname.split("/").filter(Boolean)[0]
    return username ? `@${username}` : "GitHub profile"
  } catch {
    return "GitHub profile"
  }
}

function formatWhatsAppNumber(url: string) {
  try {
    const digits = new URL(url).pathname.replace(/\D/g, "")
    if (!digits) return "Direct message"
    if (digits.startsWith("233") && digits.length === 12) {
      return `+233 ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`
    }
    return `+${digits}`
  } catch {
    return "Direct message"
  }
}

function ContactIcon({ name }: { name: ContactIconName }) {
  if (name === "github") return <GitHubIcon className="h-5 w-5" />
  if (name === "linkedin") return <LinkedInIcon className="h-5 w-5" />
  if (name === "whatsapp") return <WhatsAppIcon className="h-5 w-5" />
  return <Mail className="h-5 w-5" aria-hidden="true" />
}

function ContactCard({ item }: { item: ContactItem }) {
  const Arrow = item.external ? ArrowUpRight : ArrowRight

  return (
    <motion.a
      variants={fadeInUp}
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
      className="interactive-panel group flex min-h-[92px] min-w-0 items-start gap-4 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-colors group-hover:border-primary/40 group-hover:bg-primary/15">
        <ContactIcon name={item.icon} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-3">
          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {item.label}
          </span>
          <Arrow
            className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
            aria-hidden="true"
          />
        </span>
        <span className="mt-1 block break-words text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
          {item.detail}
        </span>
        <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
          {item.description}
        </span>
      </span>
    </motion.a>
  )
}

export function ContactPageContent({ settings, profile }: ContactPageContentProps) {
  const email = profile?.email || settings.contact_email
  const github = profile?.github_url || settings.github_url
  const linkedin = profile?.linkedin_url || settings.linkedin_url
  const whatsapp = profile?.whatsapp_url || settings.whatsapp_url
  const location = profile?.location || settings.location
  const resumeUrl = settings.resume_url
  const emailHref = email
    ? `mailto:${email}?subject=${encodeURIComponent("Portfolio inquiry")}`
    : null

  const contactItems: ContactItem[] = []

  if (email) {
    contactItems.push({
      label: "Email",
      detail: email,
      description: "Send a direct email.",
      href: `mailto:${email}`,
      icon: "mail",
      external: false,
    })
  }

  if (github) {
    contactItems.push({
      label: "GitHub",
      detail: githubUsername(github),
      description: "Projects and source repositories.",
      href: github,
      icon: "github",
      external: true,
    })
  }

  if (linkedin) {
    contactItems.push({
      label: "LinkedIn",
      detail: profile?.name || "Hanson Nuertey",
      description: "Professional profile.",
      href: linkedin,
      icon: "linkedin",
      external: true,
    })
  }

  if (whatsapp) {
    contactItems.push({
      label: "WhatsApp",
      detail: formatWhatsAppNumber(whatsapp),
      description: "Start a direct conversation.",
      href: whatsapp,
      icon: "whatsapp",
      external: true,
    })
  }

  return (
    <>
      <section className="site-shell pb-12 pt-10 md:pb-16 md:pt-12">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="soft-panel flex flex-col gap-5 p-5 md:flex-row md:items-center md:justify-between md:p-6"
        >
          <div className="min-w-0">
            <p className="eyebrow">Professional identity</p>
            <p className="mt-2 font-display text-sm font-bold tracking-tight sm:text-base">
              {identityParts.map((role, index) => (
                <span key={role}>
                  {index > 0 ? <span className="text-primary"> | </span> : null}
                  {role}
                </span>
              ))}
            </p>
          </div>

          {location ? (
            <div className="flex flex-col gap-2 border-t border-border/70 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <p className="eyebrow">Based in</p>
              <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {location}
              </p>
            </div>
          ) : null}
        </motion.div>
      </section>

      <section className="section-block bg-surface-soft/50">
        <div className="site-shell">
          <SectionHeading
            index="01"
            kicker="Contact information"
            title="Reach me directly"
            description="Choose the channel that fits the conversation, or use the direct contact options."
            align="left"
          />

          <div className="grid gap-5 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
            <div className="flex min-w-0 flex-col gap-4">
              {contactItems.length > 0 ? (
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  className={cn(
                    "grid gap-3",
                    contactItems.length > 1 && "sm:grid-cols-2 lg:grid-cols-1"
                  )}
                >
                  {contactItems.map((item) => (
                    <ContactCard key={item.label} item={item} />
                  ))}
                </motion.div>
              ) : null}

              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="soft-panel border-primary/25 bg-primary/[0.04] p-5 md:p-6"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                    <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-primary">
                      Open to opportunities
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Interested in opportunities involving software development, Linux system
                      administration, IT infrastructure and related technical fields.
                    </p>
                  </div>
                </div>

                {resumeUrl ? (
                  <a
                    href={resumeUrl}
                    download="hanson-nuertey-cv.pdf"
                    className="mt-5 flex w-full items-center gap-2 border-t border-border/70 pt-4 text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Download CV
                  </a>
                ) : null}
              </motion.div>
            </div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="soft-panel min-w-0 p-5 md:p-8"
            >
              <div className="mb-6">
                <p className="eyebrow">Direct contact</p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                  Start a conversation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  For opportunities, collaborations or project questions, reach me directly by
                  email or WhatsApp. Include a short subject and some context so I can respond
                  usefully.
                </p>
              </div>

              <div className={cn("grid gap-3", email && whatsapp && "sm:grid-cols-2")}>
                {email && emailHref ? (
                  <Button asChild className="h-11 w-full">
                    <a href={emailHref}>
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Email me
                    </a>
                  </Button>
                ) : null}

                {whatsapp ? (
                  <Button asChild variant="outline" className="h-11 w-full">
                    <a
                      href={whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      WhatsApp
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </Button>
                ) : null}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Email opens your mail app. WhatsApp opens a direct chat.
              </p>

              <div className="mt-6 rounded-xl border border-border/70 bg-muted/20 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  What to include
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {[
                    "The opportunity, project or collaboration you have in mind.",
                    "Relevant context, timeline or links.",
                    "The best way to reach you.",
                  ].map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {email ? (
                <p className="mt-5 border-t border-border/70 pt-4 text-sm leading-relaxed text-muted-foreground">
                  Prefer a direct email?{" "}
                  <a
                    href={`mailto:${email}`}
                    className="font-medium break-all text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {email}
                  </a>
                </p>
              ) : null}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
