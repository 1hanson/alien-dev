"use client"

import { motion } from "framer-motion"
import { Gauge } from "lucide-react"

import { IconByName } from "@/components/icons"
import { SectionHeading } from "@/components/SectionHeading"
import { fadeInUp, staggerContainer } from "@/lib/motion"
import type { Skill } from "@/data/types"

interface SkillsProps {
  skills: Skill[]
}

const CATEGORY_ORDER = ["Frontend", "Backend", "Full Stack", "AI", "Design", "Mobile", "Tools", "Data"]

export function Skills({ skills }: SkillsProps) {
  const grouped = new Map<string, Skill[]>()
  for (const skill of skills) {
    const category = skill.category || "Tools"
    if (!grouped.has(category)) grouped.set(category, [])
    grouped.get(category)!.push(skill)
  }

  const categories = [...grouped.entries()].sort((a, b) => {
    const ai = CATEGORY_ORDER.indexOf(a[0])
    const bi = CATEGORY_ORDER.indexOf(b[0])
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
  })

  return (
    <section id="skills" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          kicker="What I work with"
          title="SKILLS"
          description="A focused stack — deep enough to ship products, wide enough to cover code, AI, mobile and design."
        />

        {skills.length === 0 ? (
          <p className="text-center font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Skills coming soon.
          </p>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3"
          >
            {categories.map(([category, list]) => (
              <motion.div key={category} variants={fadeInUp}>
                <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-primary">
                  {category}
                </h3>
                <ul className="space-y-2">
                  {list.map((skill) => (
                      <li
                        key={skill.id}
                        className="group flex items-center justify-between rounded-md border border-border bg-card px-3.5 py-2.5 transition-colors hover:border-primary/40"
                      >
                        <span className="flex items-center gap-2.5 text-sm font-medium">
                          <IconByName name={skill.icon} className="h-4 w-4 text-primary" />
                          {skill.name}
                        </span>
                        {skill.proficiency ? (
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            <Gauge className="h-3 w-3 text-primary" />
                            {skill.proficiency}
                          </span>
                        ) : null}
                      </li>
                    ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}