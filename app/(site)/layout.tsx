import { Footer } from "@/components/Footer"
import { Navbar } from "@/components/Navbar"
import { getProfile, getSettings } from "@/lib/site"

export const revalidate = 60

export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [settings, profile] = await Promise.all([getSettings(), getProfile()])

  return (
    <div className="min-h-screen lg:pl-64">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <Navbar siteName={settings.site_name} settings={settings} profile={profile} />

      <main id="main" tabIndex={-1} className="min-h-screen pt-16 lg:pt-0">
        {children}
      </main>

      <Footer settings={settings} profile={profile} />
    </div>
  )
}
