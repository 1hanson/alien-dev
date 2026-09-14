"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"

import { ThemeToggle } from "@/components/ThemeToggle"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { label: "HOME", href: "/", section: "home" },
  { label: "ABOUT", href: "/about", section: "about" },
  { label: "SERVICES", href: "/services", section: "services" },
  { label: "PROJECTS", href: "/projects", section: "projects" },
  { label: "CONTACT", href: "/contact", section: "contact" },
]

function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      aria-label="ALIEN.DEV home"
      onClick={onNavigate}
      className="font-display text-base font-bold tracking-wide"
    >
      ALIEN<span className="text-primary">.DEV</span>
    </Link>
  )
}

export function Navbar({ siteName }: { siteName?: string }) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden"
    else document.body.style.overflow = ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const handleLinkClick = (href: string) => {
    if (pathname === "/") {
      const section = href.slice(1)
      if (section) {
        const el = document.getElementById(section)
        if (el) {
          el.scrollIntoView({ behavior: "smooth" })
        }
      }
    }
  }

  return (
    <>
      {/* Floating navigation */}
      <motion.header
        initial={{ y: -80, opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-border/70 bg-background/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"
        >
          <Logo />

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href))
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    className={cn(
                      "inline-flex items-center rounded-sm px-3 py-2 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:text-primary",
                      active ? "text-primary" : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 -bottom-px h-px bg-primary"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    ) : null}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:text-primary md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-background md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="flex h-16 items-center justify-between px-5 border-b border-border">
              <Logo onNavigate={() => setIsOpen(false)} />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:text-primary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Primary mobile" className="flex flex-1 flex-col justify-center px-8">
              {NAV_ITEMS.map((item, i) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href))
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.07, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        handleLinkClick(item.href)
                        setIsOpen(false)
                      }}
                      className={cn(
                        "block border-b border-border/60 py-5 font-display text-3xl font-bold tracking-tight transition-colors hover:text-primary",
                        active ? "text-primary" : ""
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mb-10 px-8 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground"
            >
              {siteName ? `${siteName} — Accra, Ghana` : "Portfolio — Accra, Ghana"}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}