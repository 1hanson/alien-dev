"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

import { ProjectCard } from "@/components/ProjectCard"
import { SectionHeading } from "@/components/SectionHeading"
import type { Project } from "@/data/types"
import { cn } from "@/lib/utils"

interface ProjectsProps {
  projects: Project[]
}

type Filter = "All" | "Systems & Go" | "Web" | "Design"

const FILTERS: Filter[] = ["All", "Systems & Go", "Web", "Design"]

function matchesFilter(project: Project, filter: Filter) {
  if (filter === "All") return true
  const category = project.category ?? ""
  if (filter === "Systems & Go") {
    return /linux|go|data|postgres|sql/i.test(category) ||
      (project.technologies ?? []).some((tech) => /go|linux|bash|sql|postgres/i.test(tech))
  }
  if (filter === "Web") return /web/i.test(category)
  return /design/i.test(category)
}

export function Projects({ projects }: ProjectsProps) {
  const [filter, setFilter] = useState<Filter>("All")
  const visible = useMemo(
    () => projects.filter((project) => matchesFilter(project, filter)).slice(0, 9),
    [projects, filter]
  )

  return (
    <section id="projects" className="section-block">
      <div className="site-shell">
        <SectionHeading
          index="04"
          kicker="Projects"
          title="Selected work"
          description="A mix of systems tooling, Go programs, web applications and design work. Each card links to a short project note."
          align="left"
        />

        {projects.length === 0 ? (
          <p className="text-center font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Projects coming soon.
          </p>
        ) : (
          <>
            <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                  className={cn(
                    "rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors",
                    filter === item
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border/70 bg-card text-muted-foreground hover:border-primary/40 hover:text-primary"
                  )}
                >
                  {item}
                </button>
              ))}
            </div>

            <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </motion.div>

            <div className="mt-10 flex justify-center">
              <Link href="/projects" className="action-secondary">
                View all projects <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
