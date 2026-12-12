import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"

import { Toaster } from "@/components/Toaster"
import { BRAND_NAME, SITE_DESCRIPTION } from "@/data/portfolio"
import { ThemeProvider } from "@/lib/theme"
import "@/app/globals.css"

const body = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-alien-body",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
})

const display = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  weight: "300 700",
  style: "normal",
  display: "swap",
  variable: "--font-alien-display",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
})

const mono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "100 800",
  style: "normal",
  display: "swap",
  variable: "--font-alien-mono",
  fallback: ["ui-monospace", "monospace"],
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alien-dev-seven.vercel.app"
const TITLE =
  "Hanson Nuertey — Full Stack Developer, Linux System Administrator & Go Developer"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} — Hanson Nuertey`,
    template: `%s | ${BRAND_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Hanson Nuertey",
    "ALIEN DEV WORKS",
    "full stack developer",
    "Linux system administrator",
    "Go developer",
    "software developer",
    "networking",
    "graphic designer",
    "prompt engineer",
    "Accra Ghana developer",
  ],
  creator: "Hanson Nuertey",
  authors: [{ name: "Hanson Nuertey", url: SITE_URL }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: BRAND_NAME,
    title: TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1f" },
  ],
  width: "device-width",
  initialScale: 1,
}

function ThemeInitScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){
  var STORE='alien-theme', EVENT='alien:themechange';
  function current(){return document.documentElement.classList.contains('dark')?'dark':'light'}
  function apply(t){
    var root=document.documentElement;
    if(t==='dark'){root.classList.add('dark')}else{root.classList.remove('dark')}
    root.style.colorScheme=t;
    try{localStorage.setItem(STORE,t)}catch(e){}
    var i,bs=document.querySelectorAll('[data-theme-toggle]');
    for(i=0;i<bs.length;i++){bs[i].setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode')}
    try{document.dispatchEvent(new CustomEvent(EVENT,{detail:t}))}catch(e){}
  }
  var t=null;
  try{t=localStorage.getItem(STORE)}catch(e){}
  if(t!=='light'&&t!=='dark'){t='light'}
  apply(t);
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest?e.target.closest('[data-theme-toggle]'):null;
    if(!b)return;
    e.preventDefault();
    if(e.stopImmediatePropagation)e.stopImmediatePropagation();
    apply(current()==='dark'?'light':'dark');
  },true);
})();`,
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
