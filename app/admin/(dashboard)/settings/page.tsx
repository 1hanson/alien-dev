import { SettingsForm } from "@/components/admin/SettingsForm"
import { getAdminSettings } from "@/lib/admin-data"

export const revalidate = 0

export default async function AdminSettingsPage() {
  const settings = await getAdminSettings()
  return <SettingsForm settings={settings} />
}