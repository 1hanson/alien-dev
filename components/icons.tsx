import {
  Code2,
  Sparkles,
  MessageSquareText,
  Palette,
  Clapperboard,
  Smartphone,
  Image as ImageIcon,
  PenTool,
  Package,
  FileCode2,
  LayoutTemplate,
  MonitorSmartphone,
  TerminalSquare,
  Wand2,
  Scissors,
  Palette as PaletteIcon,
  Braces,
  Globe,
  Layers,
  type LucideIcon,
} from "lucide-react"

/**
 * Resolves a stored icon name (from the services/skills tables) to a
 * Lucide icon with a sensible fallback.
 */
const ICON_MAP: Record<string, LucideIcon> = {
  code: Code2,
  sparkles: Sparkles,
  "message-square": MessageSquareText,
  palette: Palette,
  video: Clapperboard,
  smartphone: Smartphone,
  image: ImageIcon,
  "pen-tool": PenTool,
  package: Package,
  html: FileCode2,
  css: PaletteIcon,
  javascript: Braces,
  react: Layers,
  tailwind: MonitorSmartphone,
  responsive: LayoutTemplate,
  python: TerminalSquare,
  web: Globe,
  script: Wand2,
  editing: Scissors,
  clapperboard: Clapperboard,
  brand: Palette,
}

export const ICONS: Record<string, LucideIcon> = ICON_MAP

import { createElement } from "react"

export function IconByName(context: {
  name?: string | null | undefined
  className?: string
}) {
  const key = (context.name ?? "").trim().toLowerCase()
  const Icon = (ICONS[key] as LucideIcon | undefined) ?? Code2
  return createElement(Icon, { className: context.className })
}

/** Brand SVG used as the profile-visual fallback (no photo on file). */
export function AlienArtRibbon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className ?? "h-full w-full"}
      role="img"
      aria-label="ALIEN DEV — futuristic alien astronaut in space"
    >
      <defs>
        <linearGradient id="alien-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.35 0.12 300)" />
          <stop offset="55%" stopColor="oklch(0.2 0.05 270)" />
          <stop offset="100%" stopColor="oklch(0.12 0.03 250)" />
        </linearGradient>
        <radialGradient id="alien-glow" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="oklch(0.78 0.19 155 / 0.35)" />
          <stop offset="100%" stopColor="oklch(0.78 0.19 155 / 0)" />
        </radialGradient>
        <filter id="alien-blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width="200" height="200" fill="url(#alien-bg)" />
      <circle cx="140" cy="40" r="18" fill="oklch(0.78 0.19 155 / 0.25)" filter="url(#alien-blur)" />
      <circle cx="55" cy="160" r="26" fill="oklch(0.66 0.19 295 / 0.18)" filter="url(#alien-blur)" />
      <circle cx="50%" cy="45%" r="80" fill="url(#alien-glow)" />
      <circle cx="100" cy="92" r="46" fill="oklch(0.97 0.003 270 / 0.92)" />
      <ellipse cx="100" cy="100" rx="30" ry="32" fill="oklch(0.72 0.08 300)" />
      <ellipse cx="88" cy="96" rx="8" ry="11" fill="#080808" />
      <ellipse cx="112" cy="96" rx="8" ry="11" fill="#080808" />
      <circle cx="91" cy="92" r="2.5" fill="oklch(0.78 0.19 155)" />
      <circle cx="115" cy="92" r="2.5" fill="oklch(0.78 0.19 155)" />
      <ellipse cx="100" cy="118" rx="7" ry="3" fill="#080808" opacity="0.85" />
      <path
        d="M70 120 Q72 150 100 152 Q128 150 130 120 L126 118 Q126 130 118 134 L82 134 Q74 130 74 118 Z"
        fill="oklch(0.16 0.02 270)"
      />
      <rect x="70" y="122" width="60" height="16" rx="8" fill="oklch(0.16 0.02 270)" />
      <path d="M60 122 L70 122 L70 150 L62 150 Z" fill="oklch(0.2 0.03 270)" />
      <path d="M140 122 L130 122 L130 150 L138 150 Z" fill="oklch(0.2 0.03 270)" />
      <circle cx="100" cy="138" r="5" fill="oklch(0.78 0.19 155)" />
      <circle cx="34" cy="48" r="1.5" fill="white" />
      <circle cx="170" cy="80" r="1.2" fill="white" opacity="0.8" />
      <circle cx="156" cy="150" r="1.5" fill="white" opacity="0.9" />
      <circle cx="28" cy="126" r="1.1" fill="white" opacity="0.7" />
    </svg>
  )
}