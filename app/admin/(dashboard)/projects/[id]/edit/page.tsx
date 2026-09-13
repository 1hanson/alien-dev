import { notFound } from "next/navigation"

import { ProjectForm } from "@/components/admin/ProjectForm"
import { getAdminProject } from "@/lib/admin-data"

export const revalidate = 0

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const project = await getAdminProject(id)
  if (!project) notFound()

  return <ProjectForm project={project} />
}