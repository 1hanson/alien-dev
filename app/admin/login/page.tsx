import type { Metadata } from "next"
import Link from "next/link"

import { AlienArtRibbon } from "@/components/icons"
import { AdminLoginForm } from "@/components/admin/AdminLoginForm"

export const metadata: Metadata = {
  title: "Admin login",
  description: "Sign in to manage ALIEN DEV WORKS content.",
}

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-card">
            <AlienArtRibbon className="h-8 w-8" />
          </span>
          <div className="text-center">
            <h1 className="font-display text-2xl font-bold tracking-tight">ALIEN DEV WORKS</h1>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Admin Login
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <AdminLoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          <Link href="/" className="hover:text-primary">
            Public site →
          </Link>
        </p>
      </div>
    </main>
  )
}