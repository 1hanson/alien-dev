"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

import { ProjectCard } from "@/components/ProjectCard"
import { SectionHeading } from "@/components/SectionHeading"
import { fadeInUp } from "@/lib/motion"
import type { Project } from "@/data/types"

interface ProjectsProps {
  projects: Project[]
}

export function Projects({ projects }: ProjectsProps) {
  const featured = projects.slice(0, 6)

  return (
    <section id="projects" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          kicker="Selected work"
          title="SITES, APPS & AI UGC"
          description="Selected projects across web development, AI UGC, design and mobile — hover a card, open a live site, or click through to the full story."
        />

        {featured.length === 0 ? (
          <p className="text-center font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Projects coming soon.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              className="mt-12 flex justify-center"
            >
              <Link
                href="/projects"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-7 font-mono text-sm uppercase tracking-[0.15em] transition-colors hover:border-primary/50 hover:text-primary"
              >
                View all projects <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </>
        )}
      </div>
    </section>
  )
}