import { redirect } from "next/navigation"

import { AdminShell } from "@/components/admin/AdminShell"
import { isAdmin } from "@/lib/auth"
import { getAdminSettings } from "@/lib/admin-data"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const admin = await isAdmin()
  if (!admin) redirect("/admin/login")

  const settings = await getAdminSettings()

  return <AdminShell siteName={settings.site_name}>{children}</AdminShell>
}