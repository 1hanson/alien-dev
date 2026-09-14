"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"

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

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light"
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === "light" || stored === "dark") return stored
  } catch {
    // ignore storage failures
  }
  return "light"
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

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    const onThemeChange = (e: Event) => {
      const detail = (e as CustomEvent).detail as Theme | undefined
      setThemeState(detail === "light" || detail === "dark" ? detail : currentTheme())
    }
    window.addEventListener(THEME_EVENT, onThemeChange)
    applyTheme(theme)
    return () => window.removeEventListener(THEME_EVENT, onThemeChange)
  }, [theme])

  const setTheme = useCallback(
    (next: Theme) => {
      applyTheme(next)
      setThemeState(next)
    },
    []
  )
  const toggleTheme = useCallback(() => {
    const next = currentTheme() === "dark" ? "light" : "dark"
    applyTheme(next)
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }))
    setThemeState(next)
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider")
  return ctx
}