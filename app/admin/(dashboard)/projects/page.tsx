import Link from "next/link"
import { Plus } from "lucide-react"

import { ProjectsTable } from "@/components/admin/ProjectsTable"
import { Button } from "@/components/ui/button"
import { getAdminProjects } from "@/lib/admin-data"

export const revalidate = 0

export default async function AdminProjectsPage() {
  const projects = await getAdminProjects()

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {projects.length} project{projects.length === 1 ? "" : "s"} on file.
        </p>
        <Button asChild>
          <Link href="/admin/projects/new">
            <Plus className="h-4 w-4" /> New project
          </Link>
        </Button>
      </div>
      <ProjectsTable projects={projects} />
    </div>
  )
}