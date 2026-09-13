import { z } from "zod";

/** Strip <script> / <style> blocks and obvious markup from user input. */
export function sanitizeInput(value: string): string {
  return value
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/on\w+\s*=/gi, "")
    .replace(/javascript:/gi, "")
    .trim();
}

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(100),
  email: z
    .string()
    .trim()
    .min(3, "Please enter your email.")
    .email("Please enter a valid email address.")
    .max(254),
  subject: z.string().trim().max(200).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Your message should be at least 10 characters.")
    .max(5000, "Your message is too long (5000 characters max)."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function parseContactInput(body: unknown) {
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return {
      ok: false as const,
      error: first?.message ?? "Invalid submission.",
      field: first?.path?.[0],
    };
  }

  const input = parsed.data;
  return {
    ok: true as const,
    data: {
      name: sanitizeInput(input.name),
      email: sanitizeInput(input.email).toLowerCase(),
      subject: sanitizeInput(input.subject),
      message: sanitizeInput(input.message),
    },
  };
}

const urlOrEmpty = z
  .union([z.string().trim().url("Enter a valid URL (include https://)."), z.literal("")])
  .optional()
  .default("");

export const projectSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(200),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required.")
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase letters, numbers and dashes."),
  short_description: z.string().trim().max(400).optional().default(""),
  description: z.string().trim().max(10000).optional().default(""),
  problem: z.string().trim().max(4000).optional().default(""),
  solution: z.string().trim().max(4000).optional().default(""),
  outcome: z.string().trim().max(4000).optional().default(""),
  category: z.string().trim().max(120).optional().default(""),
  image_url: urlOrEmpty,
  live_url: urlOrEmpty,
  github_url: urlOrEmpty,
  technologies: z.array(z.string().trim().max(80)).max(50),
  features: z.array(z.string().trim().max(500)).max(100),
  featured: z.boolean().default(false),
  is_active: z.boolean().default(true),
});

export type ProjectInput = z.infer<typeof projectSchema>;

export const serviceSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(200),
  description: z.string().trim().max(4000).optional().default(""),
  icon: z.string().trim().max(120).optional().default(""),
  technologies: z.array(z.string().trim().max(80)).max(50).optional().default([]),
  is_active: z.boolean().default(true),
});

export type ServiceInput = z.infer<typeof serviceSchema>;

export const skillSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(120),
  category: z.string().trim().max(120).optional().default(""),
  icon: z.string().trim().max(120).optional().default(""),
  proficiency: z.string().trim().max(60).optional().default(""),
  is_active: z.boolean().default(true),
});

export type SkillInput = z.infer<typeof skillSchema>;

export const profileSchema = z.object({
  name: z.string().trim().max(200).optional().default(""),
  title: z.string().trim().max(300).optional().default(""),
  bio: z.string().trim().max(8000).optional().default(""),
  email: z.union([z.string().trim().email("Invalid email."), z.literal("")]).default(""),
  location: z.string().trim().max(200).optional().default(""),
  profile_image_url: urlOrEmpty,
  github_url: urlOrEmpty,
  linkedin_url: urlOrEmpty,
  x_url: urlOrEmpty,
  instagram_url: urlOrEmpty,
  whatsapp_url: urlOrEmpty,
  availability_status: z.string().trim().max(120).optional().default(""),
});

export type ProfileInput = z.infer<typeof profileSchema>;

export const settingsSchema = z.object({
  site_name: z.string().trim().max(120).optional().default(""),
  site_description: z.string().trim().max(1000).optional().default(""),
  hero_eyebrow: z.string().trim().max(300).optional().default(""),
  hero_title: z.string().trim().max(500).optional().default(""),
  hero_subtitle: z.string().trim().max(1000).optional().default(""),
  hero_description: z.string().trim().max(2000).optional().default(""),
  contact_email: z.union([z.string().trim().email("Invalid email."), z.literal("")]).default(""),
  location: z.string().trim().max(300).optional().default(""),
  availability: z.string().trim().max(300).optional().default(""),
  github_url: urlOrEmpty,
  linkedin_url: urlOrEmpty,
  x_url: urlOrEmpty,
  instagram_url: urlOrEmpty,
  whatsapp_url: urlOrEmpty,
  resume_url: urlOrEmpty,
});

export type SettingsInput = z.infer<typeof settingsSchema>;

/** Zod schema for the resolver — projects etc. may be empty; still validate. */
export const noOp = z.unknown();