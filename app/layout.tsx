import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google"

import { Toaster } from "@/components/Toaster"
import { ThemeProvider } from "@/lib/theme"
import "@/app/globals.css"

const body = Inter({
  subsets: ["latin"],
  variable: "--font-alien-body",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
})

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-alien-display",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
})

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-alien-mono",
  fallback: ["ui-monospace", "monospace"],
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alien-dev.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hanson — AI Developer & Designer | Websites & UGC",
    template: "%s — ALIEN.DEV",
  },
  description:
    "Hanson Nuertey (ALIEN.DEV) — AI Developer, Web Developer, Prompt Engineer & Designer in Accra, Ghana. I build AI websites and AI UGC ads that sell.",
  keywords: [
    "Hanson Nuertey",
    "alien.dev",
    "AI developer",
    "web developer",
    "prompt engineer",
    "graphic designer",
    "AI UGC creator",
    "mobile app developer",
    "Ghana developer",
    "Accra",
  ],
  creator: "Hanson Nuertey",
  authors: [{ name: "Hanson Nuertey", url: SITE_URL }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "ALIEN.DEV",
    title: "Hanson — AI Developer & Designer | Websites & UGC",
    description:
      "I build AI websites & AI UGC ads that sell. Web Dev + Prompt Engineering + Design for startups & brands. Based in Accra, open to remote.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hanson — AI Developer & Designer | Websites & UGC",
    description:
      "I build AI websites & AI UGC ads that sell. Based in Accra, open to remote.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
}

function ThemeInitScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){try{var t=localStorage.getItem('alien-theme');var d=t==='dark'||(t!=='light');if(d){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}else{document.documentElement.style.colorScheme='light';}}catch(e){}}());`,
      }}
    />
  )
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeInitScript />
      </head>
      <body className={`${body.variable} ${display.variable} ${mono.variable}`}>
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}