import { Mail, MapPin } from "lucide-react"

import { ContactForm } from "@/components/ContactForm"
import { SectionHeading } from "@/components/SectionHeading"
import { SocialLinks } from "@/components/SocialLinks"
import { Card, CardContent } from "@/components/ui/card"
import type { Profile, SiteSettings } from "@/data/types"

interface ContactProps {
  settings: SiteSettings
  profile?: Profile | null
}

export function ContactSection({ settings, profile }: ContactProps) {
  const email = profile?.email || settings.contact_email

  return (
    <section id="contact" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          kicker="Get in touch"
          title="Let&apos;s build something"
          description="Tell me about your project — websites, AI UGC or design. I reply fast."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <Card className="lg:col-span-2">
            <CardContent className="space-y-6 p-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
                  Contact details
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {email ? (
                    <li>
                      <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                      >
                        <Mail className="h-4 w-4 text-primary" />
                        {email}
                      </a>
                    </li>
                  ) : null}
                  <li className="inline-flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" />
                    {profile?.location || settings.location || "Accra, Ghana"}
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
                  Around the web
                </h3>
                <SocialLinks settings={settings} profile={profile} className="mt-4" />
              </div>

              <p className="rounded-md border border-primary/30 bg-primary/5 px-4 py-3 text-sm">
                {settings.availability
                  ? `Availability: ${settings.availability}`
                  : "Open to remote work"}
              </p>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3">
            <CardContent className="p-6 md:p-8">
              <ContactForm settings={settings} />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}