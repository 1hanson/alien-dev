import { SectionHeading } from "@/components/SectionHeading"
import { ServiceCard } from "@/components/ServiceCard"
import type { Service } from "@/data/types"

interface ServicesProps {
  services: Service[]
}

export function Services({ services }: ServicesProps) {
  return (
    <section id="services" className="bg-[#080808] py-24 text-white md:py-32 dark:border-y dark:border-border">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          kicker="What I offer"
          title="SERVICES"
          description="Web development, AI engineering, prompt engineering, graphic design, AI UGC and mobile apps — multipurpose builds for startups and brands."
          className="text-white [&_h2]:text-white [&_p]:text-zinc-400 [&_span]:text-primary"
        />

        {services.length === 0 ? (
          <p className="text-center font-mono text-sm uppercase tracking-[0.2em] text-zinc-500">
            Services coming soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}