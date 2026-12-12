import { IconByName } from "@/components/icons"

const CATEGORY_ICON: Record<string, string> = {
  "Linux / Bash": "terminal",
  "Linux / System Administration": "terminal",
  Go: "go",
  "Data / PostgreSQL": "database",
  "Go / PostgreSQL": "go",
  "Web Development": "web",
  "Creative Design": "sparkles",
  "Graphic Design": "palette",
  Design: "palette",
}

/** A restrained, code-themed cover used when a project has no screenshot. */
export function ProjectVisual({
  title,
  category,
}: {
  title: string
  category?: string | null
}) {
  const icon = (category && CATEGORY_ICON[category]) || "code"

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0c1210]">
      <div className="subtle-grid absolute inset-0 opacity-25" />
      <div className="absolute left-8 top-8 h-16 w-16 rounded-full border border-primary/20" />
      <div className="absolute bottom-6 right-8 h-24 w-24 rounded-full border border-accent/15" />
      <div className="relative flex max-w-[85%] flex-col items-center gap-3 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
          <IconByName name={icon} className="h-5 w-5" />
        </span>
        <span className="font-display text-lg font-bold tracking-tight text-white">
          {title}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-300/70">
          {category || "Project"}
        </span>
      </div>
    </div>
  )
}
