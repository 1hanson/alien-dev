import { ServicesManager } from "@/components/admin/ServicesManager"
import { getAdminServices } from "@/lib/admin-data"

export const revalidate = 0

export default async function AdminServicesPage() {
  const services = await getAdminServices()
  return <ServicesManager services={services} />
}