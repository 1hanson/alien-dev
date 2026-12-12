import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react"

import { GitHubIcon, WhatsAppIcon } from "@/components/brand-icons"
import { SectionHeading } from "@/components/SectionHeading"
import { SocialLinks } from "@/components/SocialLinks"
import type { Profile, SiteSettings } from "@/data/types"

interface ContactProps {
  settings: SiteSettings
  profile?: Profile | null
}

export function ContactSection({ settings, profile }: ContactProps) {
  const email = profile?.email || settings.contact_email
  const github = profile?.github_url || settings.github_url
  const whatsapp = profile?.whatsapp_url || settings.whatsapp_url
  const emailHref = email
    ? `mailto:${email}?subject=${encodeURIComponent("Portfolio inquiry")}`
    : null

  return (
    <section id="contact" className="section-block bg-surface-soft/60">
      <div className="site-shell">
        <SectionHeading
          index="06"
          kicker="Contact"
          title="Let's build something practical"
          description="Have a project, a system to administer, or a question? Reach out directly by email or WhatsApp and I'll get back to you."
          align="left"
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
          <div className="soft-panel flex flex-col justify-between p-6 lg:col-span-2">
            <div>
              <p className="eyebrow">Contact details</p>
              <ul className="mt-5 space-y-4 text-sm">
                {email ? (
                  <li>
                    <a
                      href={`mailto:${email}`}
                      className="inline-flex items-center gap-3 text-foreground transition-colors hover:text-primary"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span className="break-all">{email}</span>
                    </a>
                  </li>
                ) : null}
                <li className="inline-flex items-center gap-3 text-muted-foreground">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-4 w-4" />
                  </span>
                  {profile?.location || settings.location || "Accra, Ghana"}
                </li>
              </ul>
            </div>

            <div className="mt-10">
              <p className="eyebrow">Find me online</p>
              <SocialLinks
                settings={settings}
                profile={profile}
                className="mt-4 gap-2"
              />
            </div>

            <div className="mt-10 rounded-xl border border-primary/25 bg-primary/5 p-4">
              <p className="text-sm font-medium">Open to remote collaboration</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Web projects, Go tools, Linux administration and creative work.
              </p>
            </div>
          </div>

          <div className="soft-panel flex flex-col p-6 md:p-8 lg:col-span-3">
            <div>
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

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {email && emailHref ? (
                <a href={emailHref} className="action-primary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email me
                </a>
              ) : null}

              {whatsapp ? (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-secondary"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Email opens your mail app. WhatsApp opens a direct chat.
            </p>

            <div className="mt-8 rounded-xl border border-border/70 bg-muted/20 p-4">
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

            {github ? (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 border-t border-border/70 pt-5 text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                <GitHubIcon className="h-4 w-4" />
                View my GitHub projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </div>

        {settings.resume_url ? (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/70 bg-card p-5">
            <div>
              <p className="font-display text-base font-bold tracking-tight">Want the full details?</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Download the CV for a concise summary of my profile.
              </p>
            </div>
            <a href={settings.resume_url} download="hanson-nuertey-cv.pdf" className="action-secondary">
              Download CV <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        ) : null}
      </div>
    </section>
  )
}
