"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import {
  Blocks,
  FolderGit2,
  House,
  Layers3,
  Mail,
  Menu,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react"

import { ThemeToggle } from "@/components/ThemeToggle"
import { SocialLinks } from "@/components/SocialLinks"
import { BRAND_NAME } from "@/data/portfolio"
import type { Profile, SiteSettings } from "@/data/types"
import { cn } from "@/lib/utils"

type NavItem = { label: string; href: string; icon: LucideIcon }

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", icon: House },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Skills", href: "/skills", icon: Blocks },
  { label: "Services", href: "/services", icon: Layers3 },
  { label: "Projects", href: "/projects", icon: FolderGit2 },
  { label: "Contact", href: "/contact", icon: Mail },
]

interface NavbarProps {
  siteName?: string
  settings?: SiteSettings
  profile?: Profile | null
}

function BrandMark({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 font-display text-sm font-bold text-primary"
      >
        A
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-sm font-bold tracking-tight">{label}</span>
        <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
          Portfolio
        </span>
      </span>
    </span>
  )
}

export function Navbar({ siteName, settings, profile }: NavbarProps) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const previousFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = "hidden"

    const menu = menuRef.current
    const focusable = menu?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )

    focusable?.[0]?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false)
        return
      }

      if (event.key !== "Tab" || !focusable || focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKeyDown)

    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = ""
      previousFocus?.focus()
    }
  }, [isOpen])

  function isActive(href: string) {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const navLinks = (variant: "sidebar" | "mobile") =>
    NAV_ITEMS.map(({ label, href, icon: Icon }) => {
      const active = isActive(href)
      return (
        <Link
          key={href}
          href={href}
          onClick={() => setIsOpen(false)}
          aria-current={active ? "page" : undefined}
          className={cn(
            "group flex items-center gap-3 rounded-xl text-sm font-medium transition-colors",
            variant === "sidebar" ? "h-11 px-3" : "border-b border-border/60 py-5 text-2xl font-semibold",
            active
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
          )}
        >
          <Icon className={cn("shrink-0", variant === "sidebar" ? "h-4 w-4" : "h-5 w-5")} />
          {label}
          {variant === "sidebar" && active ? (
            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
          ) : null}
        </Link>
      )
    })

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        initial={{ x: -24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border/70 bg-background/90 px-5 py-6 backdrop-blur-xl lg:flex"
      >
        <Link href="/" className="px-1">
          <BrandMark label={siteName ?? BRAND_NAME} />
          <span className="sr-only">Home</span>
        </Link>

        <nav aria-label="Primary" className="mt-10 flex flex-1 flex-col gap-1">
          <p className="eyebrow px-3 pb-2">Navigate</p>
          {navLinks("sidebar")}
        </nav>

        {settings || profile ? (
          <div className="mb-5">
            <SocialLinks
              variant="horizontal"
              settings={settings}
              profile={profile}
              className="gap-2"
            />
          </div>
        ) : null}

        <div className="flex items-center justify-between border-t border-border/70 pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Accra, GH
          </span>
          <ThemeToggle />
        </div>
      </motion.aside>

      {/* Mobile / tablet top bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-border/70 bg-background/90 px-5 backdrop-blur-xl lg:hidden">
        <Link href="/">
          <BrandMark label={siteName ?? BRAND_NAME} />
          <span className="sr-only">Home</span>
        </Link>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 text-muted-foreground transition-colors hover:text-primary"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-background lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="flex h-16 items-center justify-between border-b border-border/70 px-5">
              <BrandMark label={siteName ?? BRAND_NAME} />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 text-muted-foreground transition-colors hover:text-primary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Primary mobile" className="flex flex-1 flex-col justify-center px-6">
              {navLinks("mobile")}
            </nav>

            <div className="flex items-center justify-between px-6 pb-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {BRAND_NAME} · Accra, Ghana
              </span>
              <SocialLinks settings={settings} profile={profile} />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
