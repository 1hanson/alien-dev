import { SkillsManager } from "@/components/admin/SkillsManager"
import { getAdminSkills } from "@/lib/admin-data"

export const revalidate = 0

export default async function AdminSkillsPage() {
  const skills = await getAdminSkills()
  return <SkillsManager skills={skills} />
}