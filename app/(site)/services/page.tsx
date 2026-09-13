import type { Metadata } from "next"

import { PageHeader } from "@/components/PageHeader"
import { ServiceCard } from "@/components/ServiceCard"
import { getServices } from "@/lib/site"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Services by Hanson Nuertey (ALIEN.DEV): web development, AI engineering, prompt engineering, graphic design, AI UGC and mobile app development.",
}

export const revalidate = 60

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <>
      <PageHeader
        kicker="What I offer"
        title="SERVICES"
        description="Web development, AI engineering, prompt engineering, graphic design, AI UGC and mobile apps — practical packages for startups and brands."
      />

      <section className="mx-auto max-w-6xl px-5 pb-24">
        {services.length === 0 ? (
          <p className="py-16 text-center font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Services coming soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 bg-[#080808] p-6 sm:grid-cols-2 lg:grid-cols-3 sm:p-10 rounded-2xl">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}