/**
 * Curated public portfolio content.
 *
 * This file holds the verified, user-provided professional identity and
 * project information. It is used by the public data helpers as a dependable
 * local source when the CMS database is unavailable or empty.
 */

import type {
  FeaturedStackItem,
  Profile,
  Project,
  ProjectFilter,
  ProjectPageMeta,
  Service,
  ServicePageCategory,
  SiteSettings,
  Skill,
  SkillPageCategory,
  SkillProjectConnection,
} from "@/data/types";

const STAMP = "2026-01-01T00:00:00Z";

export const BRAND_NAME = "ALIEN DEV WORKS";

export const HERO_COPY = {
  eyebrow: "Technology · Systems · Creativity",
  title: "FULL STACK DEVELOPER | LINUX SYSTEM ADMINISTRATOR | GO DEVELOPER",
  subtitle:
    "Building software. Managing systems. Creating digital experiences.",
  description:
    "I'm a technology enthusiast and developer focused on building modern web applications, developing software with Go, Linux system administration, networking and creative digital solutions. I enjoy solving problems and turning ideas into practical technology.",
} as const;

export const SITE_DESCRIPTION =
  "ALIEN DEV WORKS — Hanson Nuertey is a full stack developer, Linux system administrator and Go developer building software, web applications and digital experiences.";

export const SOCIAL_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${BRAND_NAME} — Hanson Nuertey`,
};

export const IDENTITY_ROLES = [
  "Full Stack Developer",
  "Linux System Administrator",
  "Go Developer",
  "Graphic Designer",
  "AI Content Creator",
  "Prompt Engineer",
] as const;

export const PROFILE_CARD_ROLES = [
  "Full Stack Developer",
  "Linux System Administrator",
  "Go Developer",
] as const;

export const HERO_TECHNOLOGY_TAGS = [
  "GO",
  "LINUX",
  "BASH",
  "POSTGRESQL",
  "GIT",
  "NETWORKING",
] as const;

export const PROFESSIONAL_IDENTITY =
  PROFILE_CARD_ROLES.join(" | ").toUpperCase();

export const ABOUT_PARAGRAPHS = [
  "I'm Hanson Nuertey, a developer and technology enthusiast working across full-stack web development, Go software and Linux system administration. I build web applications, write practical command-line tools and work with servers, users, permissions and networks.",
  "My interests also cover computer networking, databases and software engineering, alongside graphic design, AI content creation and prompt engineering. I'm continuously learning and improving, and I like turning ideas into working, useful technology.",
] as const;

export const ABOUT_INTRODUCTION_PARAGRAPHS = [
  "I'm Hanson Nuertey, a developer with a strong interest in software development, full stack web development and Go programming. My technical interests also cover Linux system administration, computer networking and the infrastructure that supports modern applications.",
  "I'm expanding my knowledge of infrastructure and cloud technology while building practical and creative digital solutions. I learn best by working through real problems and understanding how the different layers of a system connect.",
] as const;

export const ABOUT_BACKGROUND_PARAGRAPHS = [
  "My interest in Information Technology led me towards software development. I enjoy understanding how applications are designed, how they run on a server and how the different parts of a system connect.",
  "My current development focus is full stack web development and Go, supported by SQL and API development. I'm growing my experience with Go through practical programs and command-line tools, and I'm also developing my experience with Linux system administration — working with the command line, shell scripting, users, permissions, filesystems and system monitoring.",
  "Networking and infrastructure have become a growing part of that work. My long-term direction is cloud engineering, and I'm building towards it by strengthening the fundamentals: TCP/IP, DNS, SSH, Linux-based infrastructure and server management.",
] as const;

export const TECHNICAL_INTEREST_GROUPS = [
  {
    title: "Software Development",
    icon: "braces",
    description:
      "Building applications across the stack, with a growing focus on Go and backend development.",
    items: [
      "Go (Golang)",
      "Backend Development",
      "Frontend Development",
      "SQL",
      "API Development",
    ],
  },
  {
    title: "Linux & Systems",
    icon: "terminal",
    description:
      "Working with Linux systems, the command line and the details of day-to-day system administration.",
    items: [
      "Linux Administration",
      "Shell Scripting",
      "System Monitoring",
      "User Management",
      "File System Management",
    ],
  },
  {
    title: "Networking & Infrastructure",
    icon: "network",
    description:
      "Understanding how systems connect, communicate and are configured across a network.",
    items: [
      "TCP/IP",
      "SSH",
      "DNS",
      "Networking Fundamentals",
      "Infrastructure",
    ],
  },
  {
    title: "Cloud Technology",
    icon: "cloud",
    description:
      "Developing the Linux, networking and server-management foundations needed for cloud engineering.",
    items: [
      "Cloud Engineering",
      "Linux-based Infrastructure",
      "Server Management",
    ],
  },
] as const;

export const PERSONAL_APPROACH = [
  {
    title: "Learning through practical implementation",
    description:
      "Working through concepts by building, testing and refining real examples rather than stopping at theory.",
  },
  {
    title: "Building projects to solve problems",
    description:
      "Using projects to understand requirements, make decisions and turn ideas into working software.",
  },
  {
    title: "Understanding how systems work",
    description:
      "Looking beyond the surface to understand how applications, operating systems and networks fit together.",
  },
  {
    title: "Continuously improving technical skills",
    description:
      "Strengthening the fundamentals across software, Linux, networking and infrastructure over time.",
  },
  {
    title:
      "Exploring the relationship between software, networking and infrastructure",
    description:
      "Exploring how the layers of a system work together, from application code to the server and the network.",
  },
] as const;

export const SPECIALIZATIONS = [
  {
    icon: "web",
    title: "Full Stack Development",
    description:
      "Building responsive web applications from the interface through APIs and databases.",
  },
  {
    icon: "terminal",
    title: "Linux System Administration",
    description:
      "Working with Linux systems: the command line, shell scripting, users, permissions and monitoring.",
  },
  {
    icon: "go",
    title: "Go Development",
    description:
      "Writing software with Go, including command-line tools and backend programs.",
  },
  {
    icon: "network",
    title: "Networking & Systems",
    description:
      "Understanding TCP/IP, DNS, SSH, HTTP/HTTPS and the fundamentals behind connected systems.",
  },
  {
    icon: "palette",
    title: "Graphic Design",
    description:
      "Creating flyers, social graphics and brand visuals with a clear, consistent visual language.",
  },
  {
    icon: "sparkles",
    title: "AI Content & Prompting",
    description:
      "Creating AI-assisted content and visual assets through careful, structured prompting.",
  },
] as const;

export const CANONICAL_SETTINGS_OVERRIDES: Partial<SiteSettings> = {
  site_name: BRAND_NAME,
  site_description: SITE_DESCRIPTION,
  hero_eyebrow: HERO_COPY.eyebrow,
  hero_title: HERO_COPY.title,
  hero_subtitle: HERO_COPY.subtitle,
  hero_description: HERO_COPY.description,
  github_url: "https://github.com/1hanson",
  linkedin_url: "https://www.linkedin.com/in/hanson-nuertey-633b053b6",
  resume_url: "/resume.pdf",
};

export const CANONICAL_PROFILE: Profile = {
  id: "public-profile",
  name: "Hanson Nuertey",
  title: "Full Stack Developer · Linux System Administrator · Go Developer",
  bio: ABOUT_PARAGRAPHS.join(" "),
  email: "nuerteyhanson9@gmail.com",
  location: "Accra, Ghana",
  profile_image_url: null,
  github_url: "https://github.com/1hanson",
  linkedin_url: "https://www.linkedin.com/in/hanson-nuertey-633b053b6",
  x_url: "",
  instagram_url: "",
  whatsapp_url: "https://wa.me/233509120845",
  availability_status: "Open to remote",
  created_at: STAMP,
  updated_at: STAMP,
};

function makeSkill(
  name: string,
  category: string,
  icon: string,
  displayOrder: number,
): Skill {
  return {
    id: `skill-${displayOrder}`,
    name,
    category,
    icon,
    proficiency: null,
    display_order: displayOrder,
    is_active: true,
    created_at: STAMP,
    updated_at: STAMP,
  };
}

export const CANONICAL_SKILLS: Skill[] = [
  makeSkill("Go (Golang)", "Programming", "go", 1),
  makeSkill("SQL", "Programming", "database", 2),

  makeSkill("Frontend Development", "Web Development", "web", 3),
  makeSkill("Backend Development", "Web Development", "server", 4),
  makeSkill("API Development", "Web Development", "braces", 5),

  makeSkill("Linux Command Line", "Linux System Administration", "terminal", 6),
  makeSkill("Shell Scripting", "Linux System Administration", "shell", 7),
  makeSkill("Vim and Nano", "Linux System Administration", "file-code", 8),
  makeSkill(
    "User and Permission Management",
    "Linux System Administration",
    "shield",
    9,
  ),
  makeSkill(
    "File System Management",
    "Linux System Administration",
    "folder",
    10,
  ),
  makeSkill("System Monitoring", "Linux System Administration", "activity", 11),
  makeSkill(
    "Linux Configuration Management",
    "Linux System Administration",
    "settings",
    12,
  ),

  makeSkill("OSI Model", "Networking", "network", 13),
  makeSkill("TCP/IP", "Networking", "route", 14),
  makeSkill("SSH", "Networking", "lock", 15),
  makeSkill("DNS", "Networking", "globe", 16),
  makeSkill("HTTP/HTTPS", "Networking", "globe", 17),
  makeSkill("Networking Fundamentals", "Networking", "network", 18),

  makeSkill("Graphic Design", "Creative Design", "palette", 19),
  makeSkill("Visual Design", "Creative Design", "image", 20),
  makeSkill("Branding", "Creative Design", "pen-tool", 21),

  makeSkill("AI Content Creation", "Artificial Intelligence", "sparkles", 22),
  makeSkill(
    "Prompt Engineering",
    "Artificial Intelligence",
    "message-square",
    23,
  ),
];

export const SKILL_CATEGORY_ORDER = [
  "Programming",
  "Web Development",
  "Linux System Administration",
  "Networking",
  "Creative Design",
  "Artificial Intelligence",
];

export const SKILLS_PAGE_CATEGORIES: SkillPageCategory[] = [
  {
    title: "Programming",
    icon: "go",
    description:
      "Core language and data work for software and backend projects.",
    featured: true,
    skills: [
      { name: "Go (Golang)", status: "applied", emphasis: true },
      { name: "SQL", status: "applied" },
    ],
  },
  {
    title: "Web Development",
    icon: "web",
    description: "Building interfaces, APIs and responsive web applications.",
    skills: [
      { name: "Frontend Development", status: "applied" },
      { name: "Backend Development", status: "applied" },
      { name: "API Development", status: "applied" },
      { name: "Responsive Web Design", status: "applied" },
    ],
  },
  {
    title: "Linux System Administration",
    icon: "terminal",
    description: "Command-line and system-administration practice on Linux.",
    featured: true,
    skills: [
      { name: "Linux Command Line", status: "applied" },
      { name: "Bash / Shell Scripting", status: "applied" },
      { name: "Vim", status: "developing" },
      { name: "Nano", status: "developing" },
      { name: "User and Permission Management", status: "applied" },
      { name: "File System Management", status: "applied" },
      { name: "System Monitoring", status: "applied" },
      { name: "Linux Configuration Management", status: "developing" },
    ],
  },
  {
    title: "Networking",
    icon: "network",
    description: "Protocols and foundations behind connected systems.",
    skills: [
      { name: "TCP/IP", status: "developing" },
      { name: "OSI Model", status: "developing" },
      { name: "SSH", status: "developing" },
      { name: "DNS", status: "developing" },
      { name: "HTTP", status: "applied" },
      { name: "HTTPS", status: "applied" },
      { name: "Networking Fundamentals", status: "developing" },
    ],
  },
  {
    title: "Cloud & Infrastructure",
    icon: "cloud",
    description:
      "Server infrastructure and the foundations for cloud engineering.",
    note: "Cloud Engineering is an area of active development and professional interest, not an established expertise claim.",
    skills: [
      { name: "Cloud Engineering", status: "developing" },
      { name: "Linux Infrastructure", status: "applied" },
      { name: "Server Management", status: "applied" },
      { name: "Infrastructure Fundamentals", status: "developing" },
    ],
  },
  {
    title: "Creative & AI",
    icon: "sparkles",
    description: "Visual communication and prompt-driven creative work.",
    skills: [
      { name: "Graphic Design", status: "applied" },
      { name: "Visual Design", status: "applied" },
      { name: "Branding", status: "applied" },
      { name: "AI Content Creation", status: "applied" },
      { name: "Prompt Engineering", status: "applied" },
    ],
  },
];

export const FEATURED_TECHNICAL_STACK: FeaturedStackItem[] = [
  {
    name: "GO",
    icon: "go",
    description: "Primary language for command-line tools and backend work.",
    featured: true,
  },
  {
    name: "LINUX",
    icon: "terminal",
    description: "Core environment for system administration and server work.",
    featured: true,
  },
  {
    name: "BASH",
    icon: "shell",
    description: "Shell scripting and practical command-line automation.",
  },
  {
    name: "POSTGRESQL",
    icon: "database",
    description: "Relational data, SQL querying and reporting.",
  },
  {
    name: "GIT",
    icon: "git",
    description: "Version control for projects and source history.",
  },
  {
    name: "NETWORKING",
    icon: "network",
    description: "TCP/IP, DNS, HTTP/HTTPS and connected systems.",
  },
];

export const SKILL_PROJECT_CONNECTIONS: SkillProjectConnection[] = [
  { slug: "go-cli-task-tracker", skills: ["Go", "CLI"] },
  {
    slug: "server-performance-stats",
    skills: ["Linux", "Bash", "System Monitoring", "Linux Infrastructure"],
  },
  { slug: "log-archive-tool", skills: ["Linux", "Bash", "tar", "gzip"] },
  { slug: "ecommerce-sales-analysis", skills: ["SQL", "PostgreSQL"] },
  { slug: "bit-clash", skills: ["Go", "PostgreSQL", "API Development"] },
  {
    slug: "bekind-hotel",
    skills: ["Frontend Development", "Responsive Web Design"],
  },
  { slug: "prompt-to-design", skills: ["Visual Design", "Prompt Engineering"] },
];

function makeService(
  title: string,
  description: string,
  icon: string,
  technologies: string[],
  displayOrder: number,
): Service {
  return {
    id: `service-${displayOrder}`,
    title,
    description,
    icon,
    technologies,
    display_order: displayOrder,
    is_active: true,
    created_at: STAMP,
    updated_at: STAMP,
  };
}

export const CANONICAL_SERVICES: Service[] = [
  makeService(
    "Full Stack Development",
    "Building responsive web applications from the interface through APIs and databases.",
    "web",
    ["React", "Next.js", "Tailwind CSS", "SQL"],
    1,
  ),
  makeService(
    "Software Development with Go",
    "Writing command-line tools, services and backend programs with Go.",
    "go",
    ["Go", "CLI", "PostgreSQL"],
    2,
  ),
  makeService(
    "Linux System Administration",
    "Working with Linux systems: users, permissions, filesystems, configuration and monitoring.",
    "terminal",
    ["Linux", "Bash", "SSH", "Monitoring"],
    3,
  ),
  makeService(
    "Technical Support & Networking",
    "Troubleshooting connectivity, DNS, HTTP/HTTPS and SSH issues with a structured approach.",
    "network",
    ["TCP/IP", "DNS", "SSH", "HTTP/HTTPS"],
    4,
  ),
  makeService(
    "Graphic Design",
    "Creating flyers, social graphics and brand visuals with a consistent visual language.",
    "palette",
    ["Photoshop", "Visual Design", "Branding"],
    5,
  ),
  makeService(
    "AI Content Creation & Prompt Engineering",
    "Designing prompts and producing AI-assisted content and visual assets.",
    "sparkles",
    ["Prompt Engineering", "AI Content"],
    6,
  ),
];

export const SERVICE_PAGE_CATEGORIES: ServicePageCategory[] = [
  {
    title: "Full Stack Development",
    icon: "web",
    description:
      "Development of modern web applications, covering frontend interfaces, backend functionality and API integration.",
    capabilities: [
      "Frontend Development",
      "Backend Development",
      "API Development",
      "Responsive Web Applications",
    ],
    technologies: ["Go", "JavaScript", "PostgreSQL", "Git"],
    relatedProjectSlugs: ["bit-clash", "ecommerce-sales-analysis"],
    badge: "Core",
  },
  {
    title: "Go Software Development",
    icon: "go",
    description:
      "Building practical software solutions and command-line applications using Go.",
    capabilities: [
      "Go Programming",
      "CLI Applications",
      "Backend Development",
      "JSON Data Handling",
      "Software Problem Solving",
    ],
    technologies: ["Go", "CLI", "JSON"],
    relatedProjectSlugs: ["go-cli-task-tracker"],
    badge: "Core",
  },
  {
    title: "Linux System Administration",
    icon: "terminal",
    description:
      "Working with Linux environments, command-line tools, system monitoring and administrative tasks.",
    capabilities: [
      "Linux Environment Management",
      "Bash / Shell Scripting",
      "User and Permission Management",
      "File System Management",
      "System Monitoring",
      "Linux Configuration",
    ],
    technologies: ["Linux", "Bash", "SSH", "System Monitoring"],
    relatedProjectSlugs: ["server-performance-stats", "log-archive-tool"],
    badge: "Core",
  },
  {
    title: "Networking & Infrastructure",
    icon: "network",
    description:
      "Developing practical networking and infrastructure knowledge to support reliable systems and services.",
    capabilities: [
      "Networking Fundamentals",
      "TCP/IP",
      "SSH",
      "DNS",
      "Network Troubleshooting Fundamentals",
      "Infrastructure Fundamentals",
    ],
    technologies: ["TCP/IP", "SSH", "DNS", "Linux"],
    relatedProjectSlugs: ["server-performance-stats"],
    badge: "Developing",
    note: "Developing area grounded in Linux systems and networking fundamentals — not an enterprise networking claim.",
  },
  {
    title: "Graphic Design",
    icon: "palette",
    description:
      "Creating visual content and digital design assets with attention to clarity, consistency and branding.",
    capabilities: [
      "Graphic Design",
      "Visual Communication",
      "Branding",
      "Digital Design",
    ],
    technologies: ["Photoshop", "Branding", "Visual Design"],
    relatedProjectSlugs: ["bekind-flyers"],
    badge: "Creative",
  },
  {
    title: "AI & Prompt Engineering",
    icon: "sparkles",
    description:
      "Using AI tools and prompt engineering techniques to support creative workflows and digital content production.",
    capabilities: [
      "Prompt Engineering",
      "AI Content Creation",
      "AI-Assisted Creative Workflows",
    ],
    technologies: ["Prompt Engineering", "AI Content", "Visual Design"],
    relatedProjectSlugs: ["prompt-to-design"],
    badge: "Supporting",
    note: "A supporting creative capability, secondary to the core technical services.",
  },
];

type ProjectInput = Omit<
  Project,
  | "id"
  | "slug"
  | "created_at"
  | "updated_at"
  | "problem"
  | "solution"
  | "outcome"
> &
  Partial<Pick<Project, "problem" | "solution" | "outcome">>;

function makeProject(slug: string, input: ProjectInput): Project {
  return {
    problem: null,
    solution: null,
    outcome: null,
    ...input,
    id: `local-${slug}`,
    slug,
    created_at: STAMP,
    updated_at: STAMP,
  };
}

export const CANONICAL_PROJECTS: Project[] = [
  makeProject("server-performance-stats", {
    title: "Server Performance Stats",
    short_description:
      "A Bash script that reports key Linux server performance statistics in the terminal.",
    description:
      "A Bash script that monitors and displays important Linux server performance statistics directly in the terminal. Built to practise Linux system administration, Bash scripting, command-line tools and basic server monitoring.",
    problem:
      "Checking several system metrics usually means running multiple commands. This project brings the essentials into one readable terminal report.",
    solution:
      "The script gathers CPU, RAM and disk usage, lists the top processes by CPU and memory, and adds OS information and uptime with a generation timestamp.",
    outcome:
      "A practical command-line monitoring report built with Bash and standard Linux utilities.",
    features: [
      "CPU usage monitoring",
      "RAM and disk usage monitoring",
      "Top 5 processes by CPU and memory",
      "Operating system information and uptime",
      "Report generation timestamp",
    ],
    category: "Linux / Bash",
    image_url: "/projects/server-performance-stats.svg",
    live_url: "",
    github_url: "https://github.com/1hanson/Server-Performance-Stats",
    technologies: ["Linux", "Bash", "Shell Scripting", "System Monitoring"],
    featured: true,
    display_order: 1,
    is_active: true,
  }),
  makeProject("go-cli-task-tracker", {
    title: "Go CLI Task Tracker",
    short_description:
      "A command-line task manager written in Go with an interactive terminal menu.",
    description:
      "A small command-line task manager written in Go. It stores tasks in memory during a session and provides a simple menu to add, view, complete and delete tasks from the terminal.",
    problem:
      "A focused beginner-to-intermediate Go exercise for practising structs, slices, loops, switches and interactive command-line input.",
    solution:
      "The program models a task as a struct, keeps tasks in a slice, assigns incremental IDs and exposes five menu actions: add, view, complete, delete and exit.",
    outcome:
      "A working terminal application that demonstrates core Go language features.",
    features: [
      "Add and list tasks",
      "Mark tasks as completed",
      "Delete tasks by ID",
      "Incremental task IDs",
      "Interactive terminal menu",
    ],
    category: "Go",
    image_url: "/projects/go-cli-task-tracker.svg",
    live_url: "",
    github_url: "",
    technologies: ["Go (Golang)", "CLI", "Terminal"],
    featured: true,
    display_order: 2,
    is_active: true,
  }),
  makeProject("ecommerce-sales-analysis", {
    title: "E-commerce Sales Analysis",
    short_description:
      "A PostgreSQL project focused on querying and analysing e-commerce sales data with SQL.",
    description:
      "A data analysis project using PostgreSQL to explore e-commerce sales data through SQL queries, aggregation and reporting.",
    problem:
      "Sales data only becomes useful when it can be grouped, filtered and summarized into clear answers.",
    solution:
      "Relational SQL queries are used to organize sales records and produce aggregate views of the data.",
    outcome:
      "Practice in SQL, relational data and practical data analysis with PostgreSQL.",
    features: [
      "PostgreSQL queries",
      "Sales data aggregation",
      "Relational data exploration",
      "SQL reporting practice",
    ],
    category: "Data / PostgreSQL",
    image_url: "/projects/ecommerce-sales-analysis.svg",
    live_url: "",
    github_url: "",
    technologies: ["PostgreSQL", "SQL", "Data Analysis"],
    featured: true,
    display_order: 3,
    is_active: true,
  }),
  makeProject("bit-clash", {
    title: "BIT CLASH",
    short_description:
      "A university football tournament platform with registration, live stats and an admin dashboard.",
    description:
      "BIT CLASH is a university football tournament platform. It combines a static HTML, CSS and JavaScript frontend with a modular Go and PostgreSQL backend, including public registration, team allocation, live statistics and an admin console.",
    problem:
      "Managing tournament registrations, team allocation and public updates manually is slow and error-prone.",
    solution:
      "A Go API with PostgreSQL migrations handles validation, team allocation, public reporting, sessions and notifications, while the frontend presents live data to players and administrators.",
    outcome:
      "A complete tournament platform with a public site, registration flow and protected admin dashboard.",
    features: [
      "Public registration flow",
      "Go API with PostgreSQL",
      "Live statistics and rosters",
      "Protected admin dashboard",
      "Responsive static frontend",
    ],
    category: "Go / PostgreSQL",
    image_url: "/projects/bit-clash.svg",
    live_url: "https://bit-clash-ns58.vercel.app",
    github_url: "",
    technologies: ["Go (Golang)", "PostgreSQL", "HTML", "CSS", "JavaScript"],
    featured: true,
    display_order: 4,
    is_active: true,
  }),
  makeProject("bekind-hotel", {
    title: "BeKind Hotel & Suites",
    short_description:
      "A responsive, mobile-first booking-style website rebuilt for a hotel.",
    description:
      "BeKind Hotel & Suites needed a modern booking-style website that turns mobile visitors into bookings. The site was rebuilt responsive, fast and focused on the mobile-first hotel guest.",
    features: [
      "Responsive booking-style layout",
      "Mobile-first experience",
      "Conversion-focused design",
      "Rebuilt with React and Tailwind CSS",
    ],
    category: "Web Development",
    image_url: "/projects/bekind.jpg",
    live_url: "",
    github_url: "",
    technologies: ["React", "Tailwind CSS", "Responsive Design"],
    featured: true,
    display_order: 5,
    is_active: true,
  }),
  makeProject("chow-heaven", {
    title: "Chow Heaven",
    short_description:
      "A restaurant platform with online ordering, reservations, a gallery and a full menu.",
    description:
      "A modern restaurant platform for Chow Heaven with online ordering, table reservations, a photo gallery, a full menu with prices and an account system.",
    features: [
      "Online ordering",
      "Table reservations",
      "Gallery",
      "Full menu with prices",
      "Account system",
    ],
    category: "Web Development",
    image_url: "/projects/chow-heaven.jpg",
    live_url: "https://chowheaven.vercel.app/",
    github_url: "https://github.com/1hanson/chowheaven",
    technologies: ["Next.js", "React", "Tailwind CSS", "JavaScript"],
    featured: true,
    display_order: 6,
    is_active: true,
  }),
  makeProject("wedding-invitation", {
    title: "Wedding Invitation",
    short_description:
      "A digital wedding invitation with a story, gallery, schedule and RSVP flow.",
    description:
      "A complete digital wedding invitation with a hero, the couple's story, a photo gallery, the event schedule and an RSVP flow, designed to feel personal and elegant on every device.",
    features: [
      "Hero section",
      "Couple story",
      "Photo gallery",
      "Schedule",
      "RSVP flow",
      "Fully responsive",
    ],
    category: "Web Development",
    image_url: "/projects/wedding.jpg",
    live_url: "https://1hanson.github.io/wedding-invitation/",
    github_url: "https://github.com/1hanson/wedding-invitation",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    featured: false,
    display_order: 7,
    is_active: true,
  }),
  makeProject("prompt-to-design", {
    title: "Prompt to Design",
    short_description:
      "A design experiment turning a structured prompt into a polished visual asset.",
    description:
      "A generative design experiment: starting with a refined prompt, generating an image and then polishing it into a usable visual asset. Demonstrates how prompt engineering and post-production can work together.",
    features: [
      "Refined prompt design",
      "Generated visual direction",
      "Post-production polish",
      "Usable design asset",
    ],
    category: "Creative Design",
    image_url: "",
    live_url: "",
    github_url: "",
    technologies: ["Prompt Engineering", "Photoshop", "Visual Design"],
    featured: false,
    display_order: 8,
    is_active: true,
  }),
  makeProject("bekind-flyers", {
    title: "BeKind Hotel Flyers",
    short_description:
      "A brand flyer set designed for social, print and menu use.",
    description:
      "A brand flyer set for BeKind Hotel & Suites designed in Photoshop: a main promotional flyer, an offer flyer and a premium design.",
    features: ["Main flyer", "Offer flyer", "Premium design"],
    category: "Graphic Design",
    image_url: "/projects/bekind-flyers.jpg",
    live_url: "",
    github_url: "",
    technologies: ["Photoshop", "Branding"],
    featured: false,
    display_order: 9,
    is_active: true,
  }),
  makeProject("abena-foods-flyers", {
    title: "Abena Foods Flyers",
    short_description:
      "A product cover and campaign flyer designed in Photoshop.",
    description:
      "A branding package for Abena Foods: a product cover and a campaign flyer built around strong, food-first visuals.",
    features: ["Product cover", "Campaign flyer"],
    category: "Graphic Design",
    image_url: "/projects/abena-foods.jpg",
    live_url: "",
    github_url: "",
    technologies: ["Photoshop", "Branding"],
    featured: false,
    display_order: 10,
    is_active: true,
  }),
  makeProject("chow-heaven-flyers", {
    title: "Chow Heaven Flyers",
    short_description: "Menu, promo and combos flyers designed in Photoshop.",
    description:
      "A set of flyers for Chow Heaven: a menu flyer, a promo flyer and a combos flyer with appetizing, brand-consistent visuals.",
    features: ["Menu flyer", "Promo flyer", "Combos flyer"],
    category: "Graphic Design",
    image_url: "/projects/chow-heaven-flyers.jpg",
    live_url: "",
    github_url: "",
    technologies: ["Photoshop", "Branding"],
    featured: false,
    display_order: 11,
    is_active: true,
  }),
  makeProject("log-archive-tool", {
    title: "Log Archive Tool",
    short_description:
      "A Bash-based Linux utility that validates a target directory and creates timestamped, logged .tar.gz archives.",
    description:
      "A command-line Bash utility for archiving log directories. It accepts a target directory as an argument, checks that the argument is present and the path is valid, then creates a timestamped .tar.gz archive inside an archives/ directory. After a successful run, it appends a record to logs/archive.log. The original source files remain in place.",
    problem:
      "Log directories grow over time and become awkward to retain, move or review. Archiving them manually is repetitive, and running ad-hoc tar commands leaves no reliable record of what was archived or when.",
    solution:
      "The tool turns the archive workflow into a single command. It validates the supplied path before doing any work, creates a compressed timestamped archive with tar and gzip, keeps generated archives in a dedicated archives/ directory, and writes each successful operation to logs/archive.log.",
    outcome:
      "A repeatable Linux archiving workflow that produces organised, timestamped archives with a simple audit trail.",
    features: [
      "Accepts a directory path as a command-line argument",
      "Validates missing arguments and invalid directories",
      "Creates timestamped .tar.gz archives",
      "Stores archives in a dedicated archives/ directory",
      "Records successful operations in logs/archive.log",
      "Preserves the original source files",
    ],
    category: "Linux / System Administration",
    image_url: "",
    live_url: "",
    github_url: "https://github.com/1hanson/log-archive-tool",
    technologies: ["Bash", "Linux", "tar", "gzip"],
    featured: false,
    display_order: 12,
    is_active: true,
  }),
  makeProject("nextjs-nginx-deployment", {
    title: "Next.js Production Deployment with Nginx",
    short_description:
      "Deployed a Next.js application locally on Ubuntu WSL using Nginx as a reverse proxy.",
    description:
      "Configured and tested a local production deployment of a Next.js application on Ubuntu WSL using Nginx as a reverse proxy. Nginx listens on port 80 and forwards incoming HTTP requests to the Next.js production server running on port 3000.",
    solution:
      "Nginx was configured as a reverse proxy to forward incoming HTTP requests on port 80 to the Next.js production server running on port 3000.",
    outcome:
      "Successfully accessed the locally deployed portfolio through Nginx using the Ubuntu WSL network address.",
    features: [
      "Configured Nginx as a reverse proxy",
      "Forwarded incoming HTTP requests to the Next.js production server",
      "Configured and validated Nginx",
      "Tested application endpoints using cURL",
      "Verified successful HTTP 200 responses",
      "Documented the configuration and deployment process",
      "Captured screenshots of the deployment and validation",
    ],
    category: "Linux / System Administration",
    image_url: "/projects/nextjs-nginx-deployment.png",
    live_url: "",
    github_url: "https://github.com/1hanson/nextjs-nginx-deployment",
    technologies: [
      "Ubuntu Linux",
      "Nginx",
      "Next.js",
      "Node.js",
      "HTTP",
      "cURL",
      "Git",
      "GitHub",
    ],
    featured: false,
    display_order: 13,
    is_active: true,
  }),
  makeProject("linux-server-automation", {
    title: "Linux Server Automation",
    short_description:
      "A Linux server monitoring toolkit combining Bash scripts with a Go command-line application.",
    description:
      "A Linux system administration and automation project that combines Bash monitoring scripts with a Go CLI application. It provides a unified interface for monitoring CPU usage, memory, disk space, processes, system information, logs and overall server health.",
    problem:
      "System administrators often need to execute multiple commands to inspect server performance and health. Performing these checks individually can be repetitive and makes routine monitoring less efficient.",
    solution:
      "Developed a collection of Bash monitoring scripts and integrated them into a Go CLI application. The application provides commands for individual monitoring tasks and a combined server monitoring report, with script resolution, error handling and automated tests.",
    outcome:
      "A versioned Linux monitoring application (v1.0.0) demonstrating practical Bash scripting, Go development, Linux system administration and software testing.",
    features: [
      "CPU usage monitoring",
      "Memory and RAM monitoring",
      "Disk space monitoring and alerts",
      "Running process monitoring",
      "System information and uptime",
      "System log monitoring",
      "Server health assessment",
      "Unified Go command-line interface",
      "Script execution and error handling",
      "Automated Go unit tests",
    ],
    category: "Linux / System Administration",
    image_url: "",
    live_url: "",
    github_url: "https://github.com/1hanson/linux-server-automation",
    technologies: [
      "Go",
      "Bash",
      "Linux",
      "Shell Scripting",
      "System Monitoring",
      "Git",
      "GitHub",
    ],
    featured: false,
    display_order: 14,
    is_active: true,
  }),
];

export const FEATURED_PROJECT_SLUGS = [
  "server-performance-stats",
  "go-cli-task-tracker",
  "bit-clash",
] as const;

export const PROJECT_FILTER_ORDER: ProjectFilter[] = [
  "All Projects",
  "Software Development",
  "Linux & Systems",
  "Full Stack & Web",
  "Databases",
  "Creative Work",
];

/**
 * Page-level presentation metadata for the Projects showcase.
 * This deliberately sits outside the canonical project rows so the
 * homepage summary and admin records keep their existing content.
 */
export const PROJECT_PAGE_META: Record<string, ProjectPageMeta> = {
  "server-performance-stats": {
    displayCategory: "Linux / Bash / System Administration",
    filterCategory: "Linux & Systems",
    summary:
      "A Bash utility that collects and displays Linux server performance information, including CPU usage, memory usage and disk utilization.",
  },
  "log-archive-tool": {
    displayCategory: "Linux / System Administration",
    filterCategory: "Linux & Systems",
    summary:
      "A Bash-based Linux utility that validates a target directory and creates timestamped, logged .tar.gz archives while leaving the original files in place.",
    learning:
      "Building this strengthened my understanding of Bash argument validation, filesystem path handling, tar/gzip compression and append-only logging on Linux. It also showed me how a small script can make a routine administrative task repeatable and easier to audit.",
  },
  "nextjs-nginx-deployment": {
    displayCategory: "Linux / System Administration",
    filterCategory: "Linux & Systems",
    summary:
      "A local production deployment of a Next.js application on Ubuntu WSL, with Nginx configured as a reverse proxy forwarding incoming HTTP requests to the Next.js server on port 3000.",
  },
  "linux-server-automation": {
    displayCategory: "Linux / Go / Bash / System Administration",
    filterCategory: "Linux & Systems",
    summary:
      "A Linux server monitoring toolkit combining Bash scripts with a Go CLI application to monitor CPU, memory, disk usage, processes, logs and overall server health.",
    learning:
      "Building this project strengthened my understanding of Linux system administration, Bash scripting, Go application development, process execution, error handling, automated testing and Git-based version control.",
  },
  "go-cli-task-tracker": {
    displayCategory: "Go / Software Development",
    filterCategory: "Software Development",
    summary:
      "A command-line task manager written in Go, using structs and slices with an interactive terminal menu for adding, viewing, completing and deleting tasks.",
  },
  "ecommerce-sales-analysis": {
    displayCategory: "Database / Data Analysis",
    filterCategory: "Databases",
    summary:
      "A PostgreSQL data analysis project using SQL queries, aggregation and reporting to explore e-commerce sales data.",
  },
  "bit-clash": {
    displayCategory: "Full Stack Development",
    filterCategory: "Full Stack & Web",
    summary:
      "A university football tournament platform built for course mates, combining a Go API and PostgreSQL with registration, team allocation, live statistics and a protected admin dashboard.",
  },
  "bekind-hotel": {
    displayCategory: "Web Development",
    filterCategory: "Full Stack & Web",
  },
  "chow-heaven": {
    displayCategory: "Web Development",
    filterCategory: "Full Stack & Web",
  },
  "wedding-invitation": {
    displayCategory: "Web Development",
    filterCategory: "Full Stack & Web",
  },
  "prompt-to-design": {
    displayCategory: "Creative Design",
    filterCategory: "Creative Work",
  },
  "bekind-flyers": {
    displayCategory: "Graphic Design",
    filterCategory: "Creative Work",
  },
  "abena-foods-flyers": {
    displayCategory: "Graphic Design",
    filterCategory: "Creative Work",
  },
  "chow-heaven-flyers": {
    displayCategory: "Graphic Design",
    filterCategory: "Creative Work",
  },
};
