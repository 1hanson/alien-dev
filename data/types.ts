/**
 * Shared TypeScript types for the ALIEN DEV platform.
 * Mirrors the Supabase database schema (see /sql/schema.sql).
 */

export interface Profile {
  id: string;
  name: string | null;
  title: string | null;
  bio: string | null;
  email: string | null;
  location: string | null;
  profile_image_url: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  x_url: string | null;
  instagram_url: string | null;
  whatsapp_url: string | null;
  availability_status: string | null;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  short_description: string | null;
  description: string | null;
  problem: string | null;
  solution: string | null;
  outcome: string | null;
  features: string[] | null;
  category: string | null;
  image_url: string | null;
  live_url: string | null;
  github_url: string | null;
  technologies: string[] | null;
  featured: boolean;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  alt_text: string | null;
  display_order: number;
  created_at: string;
}

export interface ProjectWithImages extends Project {
  images: ProjectImage[];
}

export interface Service {
  id: string;
  title: string;
  description: string | null;
  icon: string | null;
  technologies: string[] | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string | null;
  icon: string | null;
  proficiency: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type ContactMessageStatus = "new" | "read" | "replied" | "archived";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  status: ContactMessageStatus;
  created_at: string;
}

/** site_settings is a key/value store. */
export interface SiteSetting {
  id: string;
  key: string;
  value: string | null;
  updated_at: string;
}

/** Convenience map of the site_settings rows used across the app. */
export interface SiteSettings {
  site_name: string;
  site_description: string;
  hero_eyebrow: string;
  hero_title: string;
  hero_subtitle: string;
  hero_description: string;
  contact_email: string;
  location: string;
  availability: string;
  github_url: string;
  linkedin_url: string;
  x_url: string;
  instagram_url: string;
  whatsapp_url: string;
  resume_url: string;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  site_name: "ALIEN.DEV",
  site_description:
    "Hanson Nuertey (ALIEN.DEV) — AI Developer, Web Developer, Prompt Engineer & Designer in Accra, Ghana. I build AI websites and AI UGC ads that sell.",
  hero_eyebrow: "Accra, Ghana · Open to remote",
  hero_title: "I Build AI Websites & AI UGC Ads That Sell",
  hero_subtitle: "Web Dev + Prompt Engineering + Design — for startups & brands. Based in Accra, open to remote.",
  hero_description:
    "AI Developer, Web Developer, Prompt Engineer & Designer. I build modern web applications, create AI solutions, design stunning visuals and turn ideas into digital products.",
  contact_email: "nuerteyhanson9@gmail.com",
  location: "Accra, Ghana",
  availability: "Open to remote",
  github_url: "https://github.com/nuerteyhanson9-sys",
  linkedin_url: "https://www.linkedin.com/in/hanson-nuertey-633b053b6",
  x_url: "",
  instagram_url: "",
  whatsapp_url: "https://wa.me/233509120845?text=Hi%20Hanson!%20I%27d%20like%20to%20work%20with%20you.",
  resume_url: "",
};

export type ProjectCategory =
  | "Web Development"
  | "AI / UGC"
  | "Design"
  | "Mobile App"
  | "Data";

export interface DashboardStats {
  totalProjects: number;
  featuredProjects: number;
  activeServices: number;
  skillsCount: number;
  contactMessages: number;
  unreadMessages: number;
}