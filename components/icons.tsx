import {
  Activity,
  Braces,
  Cloud,
  Code2,
  Database,
  FileCode2,
  Folder,
  GitBranch,
  Globe,
  Image as ImageIcon,
  Layers,
  LayoutTemplate,
  LockKeyhole,
  MessageSquareText,
  Network,
  Palette,
  PenTool,
  Route,
  Server,
  Settings2,
  Shield,
  Sparkles,
  Terminal,
  TerminalSquare,
  Waypoints,
  type LucideIcon,
} from "lucide-react"
import { createElement } from "react"

/** Resolves a stored icon name to a Lucide icon with a sensible fallback. */
const ICON_MAP: Record<string, LucideIcon> = {
  activity: Activity,
  braces: Braces,
  cloud: Cloud,
  code: Code2,
  database: Database,
  "file-code": FileCode2,
  folder: Folder,
  git: GitBranch,
  globe: Globe,
  go: Braces,
  image: ImageIcon,
  layers: Layers,
  web: LayoutTemplate,
  lock: LockKeyhole,
  "message-square": MessageSquareText,
  network: Network,
  palette: Palette,
  "pen-tool": PenTool,
  route: Route,
  server: Server,
  settings: Settings2,
  shield: Shield,
  shell: TerminalSquare,
  sparkles: Sparkles,
  terminal: Terminal,
  waypoints: Waypoints,
}

export const ICONS: Record<string, LucideIcon> = ICON_MAP

export function IconByName({
  name,
  className,
}: {
  name?: string | null
  className?: string
}) {
  const key = (name ?? "").trim().toLowerCase()
  const Icon = (ICONS[key] as LucideIcon | undefined) ?? Code2
  return createElement(Icon, { className, "aria-hidden": true })
}

/** Brand artwork used as the profile fallback when no photo is available. */
export function AlienArtRibbon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className ?? "h-full w-full"}
      role="img"
      aria-label="ALIEN DEV WORKS brand artwork"
    >
      <defs>
        <linearGradient id="alien-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.35 0.1 300)" />
          <stop offset="55%" stopColor="oklch(0.2 0.05 270)" />
          <stop offset="100%" stopColor="oklch(0.12 0.03 250)" />
        </linearGradient>
        <radialGradient id="alien-glow" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="oklch(0.78 0.16 158 / 0.32)" />
          <stop offset="100%" stopColor="oklch(0.78 0.16 158 / 0)" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill="url(#alien-bg)" />
      <circle cx="100" cy="92" r="82" fill="url(#alien-glow)" />
      <circle cx="100" cy="92" r="46" fill="oklch(0.96 0.004 150 / 0.92)" />
      <ellipse cx="100" cy="100" rx="30" ry="32" fill="oklch(0.72 0.08 300)" />
      <ellipse cx="88" cy="96" rx="8" ry="11" fill="#080808" />
      <ellipse cx="112" cy="96" rx="8" ry="11" fill="#080808" />
      <circle cx="91" cy="92" r="2.5" fill="oklch(0.78 0.16 158)" />
      <circle cx="115" cy="92" r="2.5" fill="oklch(0.78 0.16 158)" />
      <ellipse cx="100" cy="118" rx="7" ry="3" fill="#080808" opacity="0.85" />
      <path
        d="M70 120 Q72 150 100 152 Q128 150 130 120 L126 118 Q126 130 118 134 L82 134 Q74 130 74 118 Z"
        fill="oklch(0.16 0.02 270)"
      />
      <rect x="70" y="122" width="60" height="16" rx="8" fill="oklch(0.16 0.02 270)" />
      <circle cx="100" cy="138" r="5" fill="oklch(0.78 0.16 158)" />
      <circle cx="34" cy="48" r="1.5" fill="white" />
      <circle cx="170" cy="80" r="1.2" fill="white" opacity="0.8" />
      <circle cx="156" cy="150" r="1.5" fill="white" opacity="0.9" />
      <circle cx="28" cy="126" r="1.1" fill="white" opacity="0.7" />
    </svg>
  )
}
