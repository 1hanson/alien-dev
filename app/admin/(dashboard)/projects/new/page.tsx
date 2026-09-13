import { ProjectForm } from "@/components/admin/ProjectForm"
import { getAdminProjects } from "@/lib/admin-data"

export const revalidate = 0

export default async function NewProjectPage() {
  const projects = await getAdminProjects()
  const usedSlugs = new Set(projects.map((p) => p.slug))

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        Used slugs: {projects.length > 0 ? [...usedSlugs].join(", ") : "none yet"}.
      </p>
      <ProjectForm project={null} />
    </div>
  )
}