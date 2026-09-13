import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  FolderKanban,
  Inbox,
  Layers,
  Sparkles,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getAdminMessages, getDashboardStats } from "@/lib/admin-data"

export const revalidate = 0

const STATUS_STYLES: Record<string, string> = {
  new: "bg-primary/15 text-primary border-primary/30",
  read: "bg-blue-500/15 text-blue-500 border-blue-500/30",
  replied: "bg-violet-500/15 text-violet-500 border-violet-500/30",
  archived: "bg-muted text-muted-foreground border-border",
}

export default async function DashboardPage() {
  const [stats, messages] = await Promise.all([getDashboardStats(), getAdminMessages()])
  const recent = messages.slice(0, 6)

  const tiles = [
    { label: "Projects", value: stats.totalProjects, icon: FolderKanban, href: "/admin/projects" },
    {
      label: "Featured",
      value: stats.featuredProjects,
      icon: CheckCircle2,
      href: "/admin/projects",
      hint: "shown on home",
    },
    {
      label: "Active services",
      value: stats.activeServices,
      icon: Sparkles,
      href: "/admin/services",
    },
    { label: "Skills", value: stats.skillsCount, icon: Layers, href: "/admin/skills" },
    { label: "Messages", value: stats.contactMessages, icon: Inbox, href: "/admin/messages" },
    {
      label: "Unread",
      value: stats.unreadMessages,
      icon: Inbox,
      href: "/admin/messages",
      hint: "needs a reply",
    },
  ]

  return (
    <div className="space-y-8">
      <section className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {tiles.map((tile) => (
          <Link key={tile.label} href={tile.href}>
            <Card className="h-full transition-colors hover:border-primary/40">
              <CardContent className="space-y-3 p-5">
                <div className="flex items-center justify-between">
                  <tile.icon className="h-5 w-5 text-primary" />
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-display text-3xl font-bold tracking-tight">{tile.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{tile.label}</p>
                  {tile.hint ? (
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-primary/70">
                      {tile.hint}
                    </p>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Recent messages</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/messages">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recent.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No messages yet. They appear here when someone uses the contact form.
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {recent.map((message) => (
                  <li key={message.id} className="flex items-center justify-between gap-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {message.name} <span className="font-normal text-muted-foreground">· {message.email}</span>
                      </p>
                      <p className="truncate text-sm text-muted-foreground">
                        {message.subject || message.message}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground">
                        {new Date(message.created_at).toLocaleDateString()}
                      </span>
                      <Badge
                        variant="outline"
                        className={STATUS_STYLES[message.status] ?? ""}
                      >
                        {message.status}
                      </Badge>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { href: "/admin/projects/new", label: "Add a project" },
              { href: "/admin/services", label: "Manage services" },
              { href: "/admin/skills", label: "Manage skills" },
              { href: "/admin/profile", label: "Edit profile" },
              { href: "/admin/settings", label: "Edit site settings" },
            ].map((action) => (
              <Button key={action.href} asChild variant="outline" className="w-full justify-start">
                <Link href={action.href}>{action.label}</Link>
              </Button>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  )
}