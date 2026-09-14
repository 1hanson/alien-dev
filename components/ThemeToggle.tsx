"use client"

import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useTheme } from "@/lib/theme"

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <Button
      type="button"
      data-theme-toggle
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="relative select-none touch-manipulation"
    >
      <Sun className="h-4 w-4 dark:block hidden" aria-hidden="true" />
      <Moon className="h-4 w-4 block dark:hidden" aria-hidden="true" />
    </Button>
  )
}