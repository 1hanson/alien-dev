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

export type ProjectFilterCategory =
  | "Software Development"
  | "Linux & Systems"
  | "Full Stack & Web"
  | "Databases"
  | "Creative Work";

export type ProjectFilter = "All Projects" | ProjectFilterCategory;

export interface ProjectPageMeta {
  displayCategory: string;
  filterCategory: ProjectFilterCategory;
  summary?: string;
  learning?: string;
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

export type SkillEvidenceStatus = "applied" | "developing";

export interface SkillPageItem {
  name: string;
  status: SkillEvidenceStatus;
  emphasis?: boolean;
}

export interface SkillPageCategory {
  title: string;
  icon: string;
  description: string;
  featured?: boolean;
  note?: string;
  skills: SkillPageItem[];
}

export interface FeaturedStackItem {
  name: string;
  icon: string;
  description: string;
  featured?: boolean;
}

export interface SkillProjectConnection {
  slug: string;
  skills: string[];
}

export type ServicePageBadge = "Core" | "Developing" | "Creative" | "Supporting";

export interface ServicePageCategory {
  title: string;
  icon: string;
  description: string;
  capabilities: string[];
  technologies: string[];
  relatedProjectSlugs?: string[];
  badge?: ServicePageBadge;
  note?: string;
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
  site_name: "ALIEN DEV WORKS",
  site_description:
    "ALIEN DEV WORKS — Hanson Nuertey is a full stack developer, Linux system administrator and Go developer building software, web applications and digital experiences.",
  hero_eyebrow: "Technology · Systems · Creativity",
  hero_title: "FULL STACK DEVELOPER | LINUX SYSTEM ADMINISTRATOR | GO DEVELOPER",
  hero_subtitle: "Building software. Managing systems. Creating digital experiences.",
  hero_description:
    "I'm a technology enthusiast and developer focused on building modern web applications, developing software with Go, Linux system administration, networking and creative digital solutions. I enjoy solving problems and turning ideas into practical technology.",
  contact_email: "nuerteyhanson9@gmail.com",
  location: "Accra, Ghana",
  availability: "Open to remote",
  github_url: "https://github.com/1hanson",
  linkedin_url: "https://www.linkedin.com/in/hanson-nuertey-633b053b6",
  x_url: "",
  instagram_url: "",
  whatsapp_url: "https://wa.me/233509120845",
  resume_url: "/resume.pdf",
};

export type ProjectCategory =
  | "Web Development"
  | "Linux / Bash"
  | "Linux / System Administration"
  | "Go"
  | "Data / PostgreSQL"
  | "Go / PostgreSQL"
  | "Creative Design"
  | "Graphic Design"
  | "Design";

export interface DashboardStats {
  totalProjects: number;
  featuredProjects: number;
  activeServices: number;
  skillsCount: number;
  contactMessages: number;
  unreadMessages: number;
}