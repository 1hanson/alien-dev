import { SectionHeading } from "@/components/SectionHeading"
import { ServiceCard } from "@/components/ServiceCard"
import type { Service } from "@/data/types"

interface ServicesProps {
  services: Service[]
}

export function Services({ services }: ServicesProps) {
  return (
    <section id="services" className="section-block bg-surface-soft/60">
      <div className="site-shell">
        <SectionHeading
          index="03"
          kicker="Services"
          title="Areas of capability"
          description="These are areas I work in and continue to develop — not claims of established professional service experience."
          align="left"
        />

        {services.length === 0 ? (
          <p className="text-center font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Services coming soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
