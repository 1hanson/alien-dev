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
  try{document.documentElement.setAttribute('data-diag','inline-ran:'+t)}catch(e){}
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