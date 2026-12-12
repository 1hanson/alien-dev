"use client"

import { motion } from "framer-motion"

import { IconByName } from "@/components/icons"
import type { Service } from "@/data/types"

interface ServiceCardProps {
  service: Service
  index: number
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 1, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="interactive-panel flex h-full flex-col p-6"
    >
      <div className="flex items-start justify-between">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
          <IconByName name={service.icon} className="h-5 w-5" />
        </span>
        <span className="font-mono text-sm text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-6 font-display text-lg font-bold tracking-tight">{service.title}</h3>

      {service.description ? (
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
          {service.description}
        </p>
      ) : null}

      {service.technologies && service.technologies.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {service.technologies.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>
      ) : null}
    </motion.article>
  )
}
