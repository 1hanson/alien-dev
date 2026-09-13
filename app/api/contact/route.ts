import { createPublicClient } from "@/lib/supabase/public"
import { parseContactInput } from "@/lib/validations"
import { clientIp, isRateLimited } from "@/lib/rate-limit"

export const dynamic = "force-dynamic"

export const maxDuration = 10

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)

  if (!body || typeof body !== "object") {
    return Response.json({ error: "Invalid submission." }, { status: 400 })
  }

  const parsed = parseContactInput(body)
  if (!parsed.ok) {
    return Response.json(
      { error: parsed.error, field: parsed.field },
      { status: 400 }
    )
  }

  const { name, email, subject, message } = parsed.data

  // Rate limit (in-memory, plus a database backstop below).
  const ip = clientIp(request)
  if (isRateLimited(email) || isRateLimited(ip)) {
    return Response.json(
      { error: "Too many messages. Please wait a minute and try again." },
      { status: 429 }
    )
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return Response.json(
      { error: "Unable to reach the backend right now. Please try again later." },
      { status: 503 }
    )
  }

  const supabase = createPublicClient()

  // DB rate-limit backstop: reject duplicates from the same email within
  // the last 60 seconds, even across serverless instances.
  const { data: recent } = await supabase
    .from("contact_messages")
    .select("id")
    .eq("email", email)
    .gte("created_at", new Date(Date.now() - 60_000).toISOString())
    .limit(1)

  if (recent && recent.length > 0) {
    return Response.json(
      { error: "Too many messages. Please wait a minute and try again." },
      { status: 429 }
    )
  }

  // Store the message (public INSERT allowed by RLS).
  const { error: insertError } = await supabase.from("contact_messages").insert({
    name,
    email,
    subject: subject || null,
    message,
  })

  if (insertError) {
    console.error("[contact] insert failed:", insertError.message)
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    )
  }

  // Send a notification email via Resend (server-side only — the API key
  // never leaves the server).
  try {
    const apiKey = process.env.RESEND_API_KEY
    const to = process.env.CONTACT_EMAIL || "nuerteyhanson9@gmail.com"

    if (apiKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Alien Dev Contact <onboarding@resend.dev>",
          to: [to],
          reply_to: email,
          subject: `[Portfolio] ${subject || "New message"} — from ${name}`,
          text: `New contact message from the portfolio.\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject || "—"}\n\nMessage:\n${message}`,
        }),
      })
    }
  } catch (error) {
    // The message is stored; a failed email shouldn't fail the submission.
    console.error("[contact] notification email failed:", error)
  }

  return Response.json({ ok: true }, { status: 200 })
}