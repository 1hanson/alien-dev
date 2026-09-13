import { MessagesManager } from "@/components/admin/MessagesManager"
import { getAdminMessages } from "@/lib/admin-data"

export const revalidate = 0

export default async function AdminMessagesPage() {
  const messages = await getAdminMessages()
  return <MessagesManager messages={messages} />
}