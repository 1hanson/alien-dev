"use client"

import { motion } from "framer-motion"

import { IconByName } from "@/components/icons"
import { SectionHeading } from "@/components/SectionHeading"
import { SKILL_CATEGORY_ORDER } from "@/data/portfolio"
import type { Skill } from "@/data/types"
import { fadeInUp, staggerContainer } from "@/lib/motion"

interface SkillsProps {
  skills: Skill[]
}

export function Skills({ skills }: SkillsProps) {
  const grouped = new Map<string, Skill[]>()
  for (const skill of skills) {
    const category = skill.category || "Other"
    if (!grouped.has(category)) grouped.set(category, [])
    grouped.get(category)!.push(skill)
  }

  const categories = [...grouped.entries()].sort((a, b) => {
    const ai = SKILL_CATEGORY_ORDER.indexOf(a[0])
    const bi = SKILL_CATEGORY_ORDER.indexOf(b[0])
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
  })

  return (
    <section id="skills" className="section-block">
      <div className="site-shell">
        <SectionHeading
          index="02"
          kicker="Skills"
          title="Tools, technologies and interests"
          description="A practical toolkit across code, Linux systems, networking and design. No proficiency claims — just the areas I learn and work in."
          align="left"
        />

        {categories.length === 0 ? (
          <p className="text-center font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Skills coming soon.
          </p>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
          >
            {categories.map(([category, list], index) => (
              <motion.article key={category} variants={fadeInUp} className="soft-panel flex flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="eyebrow">{category}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {list.length} {list.length === 1 ? "skill" : "skills"}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <ul className="mt-5 space-y-1.5">
                  {list.map((skill) => (
                    <li
                      key={skill.id}
                      className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm transition-colors hover:border-border/70 hover:bg-muted/50"
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <IconByName name={skill.icon} className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-medium">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
