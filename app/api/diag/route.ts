import { createPublicClient } from "@/lib/supabase/public"

export const dynamic = "force-dynamic"

export const maxDuration = 10

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return Response.json({ error: "Not found." }, { status: 404 })
  }

  const body = await request.json().catch(() => null)
  if (!body || typeof body !== "object") {
    return Response.json({ error: "Invalid diagnostic." }, { status: 400 })
  }

  const {
    ua,
    theme,
    inline,
    hydrated,
    storageOk,
    vw,
    url,
  } = body as Record<string, unknown>

  const name = "device-diag"
  const subject = String(ua ?? "unknown-ua").slice(0, 200)
  const message = JSON.stringify({
    theme: theme ?? null,
    inline: inline ?? null,
    hydrated: hydrated ?? null,
    storageOk: storageOk ?? null,
    vw: vw ?? null,
    url: String(url ?? "").slice(0, 300),
    ts: new Date().toISOString(),
  })

  const supabase = createPublicClient()
  const { error } = await supabase.from("contact_messages").insert({
    name,
    email: `${Date.now()}@diag.local`,
    subject,
    message,
  })

  if (error) {
    console.error("[diag] insert failed:", error.message)
    return Response.json({ ok: false }, { status: 500 })
  }

  return Response.json({ ok: true }, { status: 200 })
}