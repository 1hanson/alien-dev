import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin",
  description: "ALIEN DEV WORKS content management.",
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children
}