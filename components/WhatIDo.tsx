"use client"

import Link from "next/link"
import type { MouseEvent } from "react"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"

import { fadeInUp, staggerContainer } from "@/lib/motion"

const SPECIALIZATIONS = [
  {
    number: "01",
    title: "FULL STACK DEVELOPMENT",
    description:
      "Building responsive, scalable web applications and digital platforms from frontend to backend.",
  },
  {
    number: "02",
    title: "AI & AUTOMATION",
    description:
      "Creating AI-powered experiences, intelligent workflows, and practical automation solutions.",
  },
  {
    number: "03",
    title: "CREATIVE DEVELOPMENT",
    description:
      "Combining development, UI/UX thinking, and visual design to create polished digital experiences.",
  },
  {
    number: "04",
    title: "PROMPT ENGINEERING",
    description:
      "Designing structured prompts and AI workflows for content creation, product development, and creative production.",
  },
] as const

const PERSONAL_STATEMENT =
  "I believe great digital products sit at the intersection of technology, design, and clear thinking. My goal is to keep learning, build better systems, and turn ambitious ideas into products people can actually use."

function scrollToSection(e: MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

interface WhatIDoProps {
  linkMode?: "sections" | "routes"
  className?: string
}

export function WhatIDo({ linkMode = "sections", className }: WhatIDoProps) {
  return (
    <div className={className}>
      {/* Specializations */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.p
          variants={fadeInUp}
          className="font-mono text-xs uppercase tracking-[0.25em] text-primary"
        >
          Specializations
        </motion.p>
        <motion.h3
          variants={fadeInUp}
          className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl"
        >
          WHAT I DO
        </motion.h3>

        <motion.div
          variants={fadeInUp}
          className="mt-10 grid grid-cols-1 overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4"
        >
          {SPECIALIZATIONS.map((item) => (
            <div
              key={item.number}
              className="group flex h-full flex-col bg-card p-6 transition-colors duration-300 hover:bg-muted/40"
            >
              <span className="font-mono text-sm font-semibold tracking-widest text-primary">
                {item.number}
              </span>
              <span className="mt-3 block h-px w-8 bg-primary/60 transition-all duration-300 group-hover:w-14 group-hover:bg-primary" />
              <h4 className="mt-5 font-display text-base font-bold tracking-wide">{item.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Personal statement */}
      <motion.blockquote
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="mt-14 border-l-2 border-primary pl-6 md:mt-20 md:pl-8"
      >
        <p className="max-w-3xl font-display text-xl font-medium leading-relaxed tracking-tight text-foreground md:text-2xl">
          {PERSONAL_STATEMENT}
        </p>
      </motion.blockquote>

      {/* CTAs */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="mt-10 flex flex-wrap items-center gap-3 md:mt-12"
      >
        <Link
          href={linkMode === "routes" ? "/projects" : "#projects"}
          onClick={
            linkMode === "routes" ? undefined : (e) => scrollToSection(e, "projects")
          }
          className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 font-mono text-sm uppercase tracking-[0.15em] text-primary-foreground transition-all hover:brightness-110"
        >
          VIEW MY WORK <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href={linkMode === "routes" ? "/contact" : "#contact"}
          onClick={
            linkMode === "routes" ? undefined : (e) => scrollToSection(e, "contact")
          }
          className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-transparent px-6 font-mono text-sm uppercase tracking-[0.15em] transition-colors hover:border-primary/50 hover:text-primary"
        >
          LET&apos;S BUILD TOGETHER <ArrowUpRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </div>
  )
}