// Single source of truth for everything shown on the site.

export const profile = {
  name: "Ahmad Munab",
  shortName: "Munab",
  role: "Student · Founder · Software Engineer · Debater",
  tagline: "17 y/o Founder · Software Engineer & Debater. Class 10 SSC Candidate.",
  seeking: "Open to opportunities",
  seekingLong: "Building modern SaaS products & full-stack solutions",
  location: "Dhaka, Bangladesh",
  timeZone: "Asia/Dhaka",
  email: "ahmadmunab22@gmail.com",
  academicEmail: "",
  cv: "/Ahmad_Munab_Resume.pdf",
  site: "https://munab.vercel.app",
} as const;

export const socials = [
  { id: "github", label: "GitHub", href: "https://github.com/ahmad-munab" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/ahmad-munab/" },
  { id: "x", label: "X (Twitter)", href: "https://x.com/ahmadmunab" },
] as const;

export type SocialId = (typeof socials)[number]["id"];

/* ───────────────────────── Work ───────────────────────── */

export interface Project {
  id: string;
  title: string;
  blurb: string;
  accent: string;
  badge?: string;
  metric?: string;
  featured?: boolean;
  role?: string;
  tags: string[];
  live: string;
  host: string;
  code: string;
  video: string | null;
  poster: string;
}

export const projects: Project[] = [
  {
    id: "bengallaunch",
    title: "BengalLaunch",
    blurb: "A product discovery and launch platform for SaaS products, apps, and tools built by Bangladeshi builders — grown to 300+ active users.",
    accent: "#10b981",
    badge: "300+ users",
    metric: "300+ Users",
    featured: true,
    role: "Founder & Lead Engineer",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://www.bengallaunch.com/",
    host: "bengallaunch.com",
    code: "",
    video: null,
    poster: "/project-images/bengallaunch.png",
  },
  {
    id: "amar-syllabus",
    title: "AmarSyllabus",
    blurb: "A friendly study companion and academic platform for Bangladeshi NCTB and Madrasah curriculum students.",
    accent: "#3b82f6",
    badge: "EdTech",
    metric: "NCTB & Madrasah",
    featured: true,
    role: "Creator & Full-Stack Engineer",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://daily-porashuna.vercel.app/",
    host: "daily-porashuna.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/amar-syllabus.png",
  },
  {
    id: "admit-path",
    title: "AdmitPath",
    blurb: "A two-sided marketplace connecting college applicants with experienced admissions counselors, onboarding a large network of counselors and students.",
    accent: "#ef4444",
    badge: "Counselor Network",
    metric: "Marketplace",
    role: "Software Engineer",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "Supabase"],
    live: "https://www.instagram.com/admitpath/",
    host: "admit-path.com",
    code: "",
    video: null,
    poster: "/project-images/admit-path.png",
  },
  {
    id: "preparify",
    title: "Preparify",
    blurb: "AI-powered mock interview preparation platform tailored for Big 4 consulting and audit candidates.",
    accent: "#06b6d4",
    badge: "AI SaaS",
    metric: "Big 4 Prep",
    role: "Full-Stack & AI Engineer",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "OpenAI"],
    live: "https://preparify-mvp.vercel.app/",
    host: "preparify-mvp.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/preparify.png",
  },
  {
    id: "ramadan-daily",
    title: "Ramadan Daily",
    blurb: "A daily Ramadan companion for Bangladesh with accurate Sehri & Iftar timings, checklists, and notifications — reaching 2,000+ visits and widespread app installs in one Ramadan.",
    accent: "#8b5cf6",
    badge: "2,000+ visits · High installs",
    metric: "2,000+ Visits",
    role: "Creator & Engineer",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://ramadan-daily.ascendralabs.com/",
    host: "ramadan-daily.ascendralabs.com",
    code: "",
    video: null,
    poster: "/project-images/ramadan-daily.png",
  },
  {
    id: "uttara-youth-society",
    title: "Uttara Youth Society",
    blurb: "Official community platform for Uttara Youth Society, showcasing youth initiatives, events, and social impact programs.",
    accent: "#10b981",
    badge: "Community",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://www.uttarayouthsociety.org/",
    host: "uttarayouthsociety.org",
    code: "",
    video: null,
    poster: "/project-images/uttarayouthsociety-org.png",
  },
  {
    id: "acs-future-school",
    title: "ACS Future School",
    blurb: "Official website for ACS Future School, offering modern education solutions.",
    accent: "#f59e0b",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    live: "https://acsfutureschool.com",
    host: "acsfutureschool.com",
    code: "",
    video: null,
    poster: "/project-images/acs-affiliation.png",
  },
  {
    id: "abida-purvin",
    title: "Abida Purvin",
    blurb: "Portfolio website for the legendary singer Abida Parveen.",
    accent: "#ec4899",
    tags: ["Next.js", "Tailwind CSS"],
    live: "https://abida-purvin-chowdhury.vercel.app",
    host: "abida-purvin-chowdhury.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/abida-purvin-portfolio.png",
  },
  {
    id: "supertodo",
    title: "SuperTodo",
    blurb: "A feature-rich todo application for productivity.",
    accent: "#6366f1",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://supertodo.ascendralabs.com/",
    host: "supertodo.ascendralabs.com",
    code: "",
    video: null,
    poster: "/project-images/supertodo.png",
  },
  {
    id: "b360",
    title: "B360",
    blurb: "Customer support and IT solutions",
    accent: "#14b8a6",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    live: "https://b360-one.vercel.app/",
    host: "b360-one.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/b360.png",
  },
  {
    id: "ascendra-labs",
    title: "AscendraLabs",
    blurb: "Building modern solutions with brilliant young minds.",
    accent: "#22c55e",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "Supabase"],
    live: "https://ascendralabs.com",
    host: "ascendralabs.com",
    code: "",
    video: null,
    poster: "/project-images/ascendra-labs.png",
  },
  {
    id: "project-mate",
    title: "ProjectMate",
    blurb: "An AI Powered platform for project management and collaboration",
    accent: "#a855f7",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Groq AI"],
    live: "https://project-mate-develop.vercel.app",
    host: "project-mate-develop.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/project-mate.png",
  },
  {
    id: "nano-link",
    title: "Nano Link",
    blurb: "URL shortener with analytics and custom links",
    accent: "#0ea5e9",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "PostgreSQL"],
    live: "https://nano-link.vercel.app",
    host: "nano-link.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/nano-link.png",
  },
  {
    id: "munab-ai",
    title: "Munab AI",
    blurb: "AI-powered assistant for developers and content creators",
    accent: "#84cc16",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI"],
    live: "https://munab-ai.vercel.app",
    host: "munab-ai.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/munab-ai.png",
  },
  {
    id: "2-cents-podcast",
    title: "2 Cents Podcast",
    blurb: "Portfolio site for a popular podcast series.",
    accent: "#d946ef",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://2centspodcast-demo.ascendralabs.com/",
    host: "2centspodcast-demo.ascendralabs.com",
    code: "",
    video: null,
    poster: "/project-images/2-cents-podcast-portfolio.png",
  },
  {
    id: "clipping-path",
    title: "Clipping Path",
    blurb: "Image editing service provider website.",
    accent: "#64748b",
    tags: ["Next.js", "Tailwind CSS"],
    live: "https://clippath-one.vercel.app/",
    host: "clippath-one.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/clipping-path.png",
  },
  {
    id: "hd-real-estate",
    title: "HD Real Estate",
    blurb: "Real estate portfolio showcasing premium properties.",
    accent: "#0f172a",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://hd-real-estate-portfolio.vercel.app/",
    host: "hd-real-estate-portfolio.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/hd-real-estate-portfolio.png",
  },
  {
    id: "tudc",
    title: "TUDC",
    blurb: "University debate club website.",
    accent: "#be123c",
    tags: ["Next.js", "TypeScript"],
    live: "https://tudc.vercel.app/",
    host: "tudc.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/tudc.png",
  },
];

export interface MoreBuild {
  id: string;
  title: string;
  line: string;
  href: string;
  kind: "brain" | "agents" | "xray" | "memory";
}

export const moreBuilds: MoreBuild[] = [];

/* ───────────────────────── Research ───────────────────────── */

export type PaperStatus = "published" | "presented" | "review" | "ready" | "preparing";
export type GlyphKind = "vit" | "mri" | "cells" | "xray" | "liver" | "gut" | "graph" | "bags";

export interface Paper {
  id: string;
  title: string;
  full: string;
  venue: string;
  year: number;
  status: PaperStatus;
  role: "First author" | "Co-author";
  glyph: GlyphKind;
  doi?: string;
  code?: string;
  venueFull: string;
  publisher?: string;
  pages?: string;
  statusNote: string;
  authors: string;
  with?: string;
  summary: string;
  ideas: string[];
}

export const statusMeta: Record<PaperStatus, { label: string; color: string }> = {
  published: { label: "Published", color: "#1b35bd" },
  presented: { label: "Presented", color: "#3d63ff" },
  review: { label: "Under review", color: "#e34400" },
  ready: { label: "Manuscript complete", color: "#464541" },
  preparing: { label: "In preparation", color: "#8a8984" },
};

export const papers: Paper[] = [];

/* ───────────────────────── Experience ───────────────────────── */

export interface Role {
  id: string;
  title: string;
  org: string;
  period: string;
  now: boolean;
  logo: string;
  logoBg: "light" | "dark";
  tags: string[];
  with?: string;
}

export const roles: Role[] = [
  {
    id: "bengallaunch",
    title: "Founder",
    org: "BengalLaunch",
    period: "2025 → now",
    now: true,
    logo: "/assets/logos/bengallaunch-logo.png",
    logoBg: "dark",
    tags: ["300+ users", "SaaS discovery", "Next.js"],
  },
  {
    id: "ascendra",
    title: "Founder",
    org: "AscendraLabs",
    period: "2025 → now",
    now: true,
    logo: "/assets/logos/ascendralabs-logo.png",
    logoBg: "dark",
    tags: ["Building modern solutions", "Gen-Z developers"],
  },

  {
    id: "admitpath",
    title: "Software Engineer",
    org: "AdmitPath",
    period: "2024 – 2025",
    now: false,
    logo: "/assets/logos/admit-path.jpg",
    logoBg: "light",
    tags: ["Counselor marketplace", "Next.js", "FastAPI", "PostgreSQL"],
  },
  {
    id: "minitzgo",
    title: "Web Development Intern",
    org: "Minitzgo",
    period: "2024",
    now: false,
    logo: "/assets/logos/minitzgo-logo.jpg",
    logoBg: "light",
    tags: ["React.js", "Bootstrap", "Tailwind CSS", "Node.js"],
  }, {
    id: "zendevz",
    title: "Co-founder",
    org: "ZenDevz",
    period: "2024 → now",
    now: true,
    logo: "/assets/logos/zendevz-logo.webp",
    logoBg: "dark",
    tags: ["Software solutions", "Gen-Z"],
  },
];

export interface School {
  id: string;
  level: string;
  org: string;
  place: string;
  period: string;
  badge?: string;
  grade?: number;
  scale?: number;
  gradeLabel?: "CGPA" | "GPA";
  note: string;
  current?: boolean;
}

export const schools: School[] = [
  {
    id: "ssc",
    level: "SSC / Dakhil Candidate (Class 10)",
    org: "Tanzimul Ummah Alim Madrasah",
    place: "Dhaka, Bangladesh",
    period: "Class 10 · Current",
    badge: "SSC Candidate",
    note: "Balancing Class 10 SSC studies at Tanzimul Ummah Alim Madrasah while founding BengalLaunch and shipping full-stack SaaS products.",
    current: true,
  },
];

export interface Language {
  id: string;
  lang: string;
  name: string;
  script: string;
  level: string;
  step: number;
  caption: string;
}

export const languages: Language[] = [
  { id: "bn", lang: "bn", name: "Bengali", script: "বাংলা", level: "Native", step: 6, caption: "Mother tongue" },
  { id: "en", lang: "en", name: "English", script: "English", level: "C1", step: 5, caption: "Proficient user" },
  { id: "ur", lang: "ur", name: "Urdu / Hindi", script: "اردو / हिन्दी", level: "B2", step: 4, caption: "Upper intermediate" },
  { id: "ar", lang: "ar", name: "Arabic", script: "العربية", level: "B1", step: 3, caption: "Intermediate" },
];

export interface Honour {
  id: string;
  big: string;
  title: string;
  sub: string;
}

export interface StageMoment {
  id: string;
  rank: string;
  title: string;
  event: string;
  sub: string;
  photo: string;
  project: { name: string; href: string };
}

export const stage: StageMoment[] = [];

export const honours: Honour[] = [];

/* ───────────────────────── Extracurricular activities ───────────────────────── */

export type ActivityKind = "contest" | "olympiad" | "expo" | "conference" | "school" | "community" | "kaggle";
export type ActivityBadgeKind = "science" | "debate" | "ict" | "scout" | "redcross";

export interface ActivityItem {
  id: string;
  kind: ActivityKind;
  badge: ActivityBadgeKind;
  when: string;
  title: string;
  org: string;
  tag: string;
  note?: string;
}

export const activities: ActivityItem[] = [
  {
    id: "nhspc-2026",
    kind: "contest",
    badge: "ict",
    when: "2026",
    title: "Regional Winner — NHSPC",
    org: "National High School Programming Contest · ICT Division, Bangladesh",
    tag: "Programming Contest",
    note: "Recognized at the regional level in the national high school programming competition organized under the ICT Division.",
  },
  {
    id: "debate-2024",
    kind: "school",
    badge: "debate",
    when: "2024",
    title: "Champion — Inter-Class Debate Tournament",
    org: "Tanzimul Ummah Alim Madrasah",
    tag: "Debate",
    note: "Won 1st place in the school-wide inter-class parliamentary debate competition.",
  },
  {
    id: "drmc-2023",
    kind: "expo",
    badge: "science",
    when: "2023",
    title: "Champion — DRMC National Science Fest",
    org: "Dhaka Residential Model College",
    tag: "National Science Fest",
    note: "Secured the Champion title competing against students nationwide at DRMC National Science Fest.",
  },
  {
    id: "scout-2025",
    kind: "community",
    badge: "scout",
    when: "2025 – 2026",
    title: "Patrol Leader — Scout Group",
    org: "Bangladesh Scouts · School Unit",
    tag: "Leadership",
    note: "Leading a scout patrol, organizing team drills, community service, and outdoor leadership activities.",
  },
];

/* ───────────────────────── Skills ───────────────────────── */

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["JavaScript", "TypeScript", "Python"],
  },
  {
    group: "Frontend",
    items: ["Next.js", "React.js", "Tailwind CSS", "Bootstrap", "shadcn UI", "Aceternity UI"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "FastAPI"],
  },
  {
    group: "Database",
    items: ["PostgreSQL", "Supabase", "Convex", "MongoDB", "MySQL"],
  },
  {
    group: "DevOps & Tools",
    items: ["Docker", "Cloudflare", "Git", "GitHub"],
  },
  {
    group: "AI",
    items: ["OpenAI", "Groq", "HeyGen", "Vapi"],
  },
];

export const strengths: { title: string; line: string }[] = [
  { title: "SaaS Building", line: "Building modern solutions at scale" },
  { title: "Team Leadership", line: "Leading teams at AscendraLabs & ZenDevz" },
  { title: "Full-Stack Development", line: "End-to-end product development" },
  { title: "AI Integration", line: "Integrating AI into products" },
];

export const ticker = [
  "SaaS Builder",
  "Full-Stack Developer",
  "Next.js",
  "TypeScript",
  "Python",
  "FastAPI",
  "Founder",
  "20+ Products",
];

/* ───────────────────────── About Bio ───────────────────────── */

export const bio = "I'm a 17 year old Software Engineer passionate about building scalable and resilient systems. With 3+ years of experience across the JavaScript and Python ecosystem, I've contributed to high-impact projects at AdmitPath, Minitzgo, Pranerbangla.com, and more. I thrive on designing great user experiences and am deeply passionate about AI and SaaS. #BuildInPublic";
