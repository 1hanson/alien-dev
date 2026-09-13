import { ProfileForm } from "@/components/admin/ProfileForm"
import { getAdminProfile } from "@/lib/admin-data"

export const revalidate = 0

export default async function AdminProfilePage() {
  const profile = await getAdminProfile()
  return <ProfileForm profile={profile} />
}