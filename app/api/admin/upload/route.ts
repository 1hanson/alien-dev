import { isAdmin } from "@/lib/auth"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"
export const maxDuration = 15

const BUCKET = "project-images"
const MAX_SIZE = 4 * 1024 * 1024 // 4 MB
const ALLOWED_TYPES = ["image/avif", "image/jpeg", "image/png", "image/webp"]

export async function POST(request: Request) {
  const admin = await isAdmin()
  if (!admin) {
    return Response.json({ error: "Not authorized." }, { status: 401 })
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 })
  }

  const file = formData.get("file")
  const folder = (typeof formData.get("folder") === "string" ? formData.get("folder") : "") as string

  if (!file || !(file instanceof File)) {
    return Response.json({ error: "A file is required." }, { status: 400 })
  }

  if (file.size > MAX_SIZE) {
    return Response.json({ error: "File must be 4 MB or smaller." }, { status: 400 })
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return Response.json({ error: "Only AVIF, JPEG, PNG or WebP images are allowed." }, { status: 400 })
  }

  const safeFolder = folder.replace(/[^a-zA-Z0-9/_-]/g, "").slice(0, 120) || "uploads"
  const timestamp = Date.now()
  const safeName = file.name
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .slice(0, 100)
  const path = `${safeFolder}/${timestamp}-${safeName}`

  try {
    const supabase = await createServerSupabaseClient()

    const buffer = Buffer.from(await file.arrayBuffer())
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, buffer, {
        contentType: file.type,
        cacheControl: "31536000",
        upsert: false,
      })
    if (uploadError) throw uploadError

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)

    return Response.json({ path, url: data.publicUrl }, { status: 200 })
  } catch (error) {
    console.error("[upload] failed:", error)
    return Response.json({ error: "Upload failed." }, { status: 500 })
  }
}