"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  ExternalLink,
  FileText,
  FolderKanban,
  Home,
  Inbox,
  Layers,
  LogOut,
  Menu,
  Settings,
  Sparkles,
  UserRound,
  X,
} from "lucide-react"

import { AlienArtRibbon } from "@/components/icons"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { signOut } from "@/lib/admin-actions"

interface AdminShellProps {
  siteName: string
  children: React.ReactNode
}

const NAV = [
  { href: "/admin", label: "Dashboard", icon: Home },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/services", label: "Services", icon: Sparkles },
  { href: "/admin/skills", label: "Skills", icon: Layers },
  { href: "/admin/messages", label: "Messages", icon: Inbox },
  { href: "/admin/profile", label: "Profile", icon: UserRound },
  { href: "/admin/settings", label: "Settings", icon: Settings },
]

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-1 flex-col gap-1">
      {NAV.map((item) => {
        const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href)
        const Icon = item.icon
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}

export function AdminShell({ siteName, children }: AdminShellProps) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-background px-4 py-3 lg:hidden">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-card">
            <AlienArtRibbon className="h-5 w-5" />
          </span>
          <span className="font-display text-sm font-bold">{siteName} admin</span>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </header>

      <div className="mx-auto flex max-w-[1400px]">
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-64 flex-col border-r border-border bg-background p-4 lg:static lg:sticky lg:top-0 lg:z-auto lg:flex lg:h-screen",
            open ? "flex" : "hidden"
          )}
        >
          <div className="mb-6 flex items-center gap-2 px-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card">
              <AlienArtRibbon className="h-6 w-6" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-bold">{siteName}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                Admin panel
              </p>
            </div>
          </div>

          <NavLinks onNavigate={() => setOpen(false)} />

          <div className="mt-4 space-y-2 border-t border-border pt-4">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <ExternalLink className="h-4 w-4" />
              View site
            </Link>
            <div className="flex items-center justify-between gap-2 px-3">
              <button
                type="button"
                onClick={async () => {
                  await signOut()
                }}
                className="flex items-center gap-3 rounded-md px-0 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-destructive"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
              <ThemeToggle />
            </div>
          </div>
        </aside>

        {open ? (
          <button
            aria-label="Close menu"
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setOpen(false)}
          />
        ) : null}

        {/* Content */}
        <main className="min-w-0 flex-1 py-8 px-5 md:px-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                Section
              </p>
              <p className="font-display text-2xl font-bold tracking-tight">
                {NAV.find((n) => n.href !== "/admin" && pathname.startsWith(n.href))?.label ??
                  (pathname === "/admin/login" ? "Login" : "Dashboard")}
              </p>
            </div>
            <Link
              href="/"
              className="hidden items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-primary sm:flex"
            >
              <FileText className="h-3.5 w-3.5" /> site
            </Link>
          </div>
          {children}
        </main>
      </div>
    </div>
  )
}