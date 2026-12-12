"use client"

import { motion } from "framer-motion"

import { fadeInUp, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  kicker?: string
  index?: string
  title: string
  description?: string
  align?: "left" | "center"
  className?: string
}

export function SectionHeading({
  kicker,
  index,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={cn(
        "mb-12 flex flex-col gap-4 md:mb-14",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {kicker || index ? (
        <motion.span variants={fadeInUp} className="eyebrow flex items-center gap-3">
          {index ? <span className="text-muted-foreground">{index} /</span> : null}
          {kicker}
        </motion.span>
      ) : null}
      <motion.h2
        variants={fadeInUp}
        className="font-display text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-[2.75rem] md:leading-[1.1]"
      >
        {title}
      </motion.h2>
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
