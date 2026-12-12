"use client"

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react"
import { MotionConfig } from "framer-motion"

type Theme = "light" | "dark"

interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

const STORAGE_KEY = "alien-theme"
const THEME_EVENT = "alien:themechange"

function currentTheme(): Theme {
  if (typeof window === "undefined") return "light"
  return document.documentElement.classList.contains("dark") ? "dark" : "light"
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  if (theme === "dark") root.classList.add("dark")
  else root.classList.remove("dark")
  root.style.colorScheme = theme
  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Safari private/blocked-storage mode: ignore, theme still works in-session.
  }
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(THEME_EVENT, onStoreChange)
  return () => window.removeEventListener(THEME_EVENT, onStoreChange)
}

function getServerSnapshot(): Theme {
  return "light"
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // The inline boot script applies the saved theme before hydration. Reading
  // the document class keeps React's toggle label in sync after reload without
  // causing a hydration mismatch.
  const theme = useSyncExternalStore(subscribe, currentTheme, getServerSnapshot)

  const setTheme = useCallback((next: Theme) => {
    applyTheme(next)
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }))
  }, [])

  const toggleTheme = useCallback(() => {
    const next = currentTheme() === "dark" ? "light" : "dark"
    applyTheme(next)
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }))
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
        {children}
      </ThemeContext.Provider>
    </MotionConfig>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider")
  return ctx
}
