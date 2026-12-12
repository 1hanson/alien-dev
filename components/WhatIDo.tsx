"use client"

import Link from "next/link"
import type { MouseEvent } from "react"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"

import { IconByName } from "@/components/icons"
import { SPECIALIZATIONS } from "@/data/portfolio"
import { fadeInUp, staggerContainer } from "@/lib/motion"

function scrollToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

interface WhatIDoProps {
  linkMode?: "sections" | "routes"
  className?: string
}

export function WhatIDo({ linkMode = "sections", className }: WhatIDoProps) {
  return (
    <div className={className}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.p variants={fadeInUp} className="eyebrow">
          Focus areas
        </motion.p>
        <motion.h3
          variants={fadeInUp}
          className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl"
        >
          What I do
        </motion.h3>

        <motion.div
          variants={fadeInUp}
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SPECIALIZATIONS.map((item, index) => (
            <div
              key={item.title}
              className="soft-panel group flex h-full flex-col p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <IconByName name={item.icon} className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h4 className="mt-5 font-display text-base font-bold tracking-tight">{item.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="mt-10 flex flex-wrap items-center gap-3"
      >
        <Link
          href={linkMode === "routes" ? "/projects" : "#projects"}
          onClick={linkMode === "routes" ? undefined : (event) => scrollToSection(event, "projects")}
          className="action-primary"
        >
          View my work <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href={linkMode === "routes" ? "/contact" : "#contact"}
          onClick={linkMode === "routes" ? undefined : (event) => scrollToSection(event, "contact")}
          className="action-secondary"
        >
          Get in touch <ArrowUpRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </div>
  )
}
