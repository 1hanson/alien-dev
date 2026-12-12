"use client"

import { motion } from "framer-motion"

import { fadeInUp, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface PageHeaderProps {
  kicker: string
  title: string
  description?: string
  className?: string
}

export function PageHeader({ kicker, title, description, className }: PageHeaderProps) {
  return (
    <motion.header
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn(
        "relative overflow-hidden border-b border-border/70 bg-surface-soft/40",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 subtle-grid opacity-25 [mask-image:linear-gradient(to_right,black,transparent)]" />
      <div className="site-shell relative flex flex-col items-start gap-4 py-14 md:py-20">
        <motion.span variants={fadeInUp} className="eyebrow">
          {kicker}
        </motion.span>
        <motion.h1
          variants={fadeInUp}
          className="font-display text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
        >
          {title}
        </motion.h1>
        {description ? (
          <motion.p
            variants={fadeInUp}
            className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {description}
          </motion.p>
        ) : null}
      </div>
    </motion.header>
  )
}
