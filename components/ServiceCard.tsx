"use client"

import { Badge } from "@/components/ui/badge"
import { IconByName } from "@/components/icons"
import { cn } from "@/lib/utils"
import type { Service } from "@/data/types"
import { motion } from "framer-motion"

interface ServiceCardProps {
  service: Service
  index: number
}

export function ServiceCard({ service, index }: ServiceCardProps) {

  return (
    <motion.article
      initial={{ opacity: 1, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-white/[0.07] hover:shadow-[0_20px_60px_-20px_rgba(34,197,94,0.25)]"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl transition-opacity opacity-50 group-hover:opacity-100" />

      <div className="mb-5 flex items-center justify-between">
        <span
          className={cn(
            "inline-flex h-12 w-12 items-center justify-center rounded-lg border",
            "border-primary/40 bg-primary/10 text-primary"
          )}
        >
          <IconByName name={service.icon} className="h-5 w-5" />
        </span>
        <span className="font-mono text-2xl font-bold text-white/10">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="font-display text-lg font-bold tracking-tight text-white">
        {service.title}
      </h3>

      {service.description ? (
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          {service.description}
        </p>
      ) : null}

      {service.technologies && service.technologies.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {service.technologies.map((tech) => (
            <Badge key={tech} variant="neon" className="!text-primary">
              {tech}
            </Badge>
          ))}
        </div>
      ) : null}
    </motion.article>
  )
}