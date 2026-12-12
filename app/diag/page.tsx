import type { Metadata } from "next"
import { headers } from "next/headers"
import { notFound } from "next/navigation"

import { createPublicClient } from "@/lib/supabase/public"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Device Diagnostic",
  robots: { index: false, follow: false },
}

export default async function DiagPage() {
  if (process.env.NODE_ENV === "production") notFound()

  const h = await headers()
  const ua = h.get("user-agent") ?? "unknown"
  const secChUa = h.get("sec-ch-ua") ?? null
  const via = h.get("via") ?? null
  const cfIp = h.get("cf-connecting-ip") ?? null

  let saved = false
  try {
    const supabase = createPublicClient()
    const { error } = await supabase.from("contact_messages").insert({
      name: "device-diag",
      email: "server@diag.local",
      subject: `server-captured: ${ua.slice(0, 200)}`,
      message: JSON.stringify({
        serverCaption: true,
        ua,
        secChUa,
        via,
        cfIp: cfIp ? cfIp.slice(0, 40) : null,
      }),
    })
    saved = !error
  } catch {
    saved = false
  }

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-5 py-24 font-mono text-sm">
      <h1 className="font-display text-2xl font-bold">DEVICE DIAGNOSTIC</h1>
      <p className="mb-6 mt-1 text-muted-foreground">
        Server-side report:{" "}
        <span className="font-bold text-primary">{saved ? "SAVED" : "SAVE-FAILED"}</span>
      </p>
      <div className="rounded-md border border-border bg-card p-3">
        <span className="text-primary">user-agent:</span>{" "}
        <span className="break-all">{ua}</span>
      </div>
      {secChUa ? (
        <div className="mt-2 rounded-md border border-border bg-card p-3">
          <span className="text-primary">client-hints:</span>{" "}
          <span className="break-all">{secChUa}</span>
        </div>
      ) : null}
      <noscript>
        <p className="mt-6 rounded-md border border-primary/40 bg-primary/10 p-3 text-primary">
          JavaScript is disabled in this browser. The report above was still saved
          by the server.
        </p>
      </noscript>
      <p className="mt-6 text-muted-foreground">
        This report was captured by the server automatically. No action needed —
        just close this page.
      </p>
    </div>
  )
}