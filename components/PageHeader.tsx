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
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn(
        "mx-auto flex max-w-3xl flex-col items-start gap-4 px-5 pb-12 pt-36 md:pt-44",
        className
      )}
    >
      <motion.span
        variants={fadeInUp}
        className="font-mono text-xs uppercase tracking-[0.25em] text-primary"
      >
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
    </motion.div>
  )
}