// Single source of truth for everything shown on the site.

export const profile = {
  name: "Ahmad Munab",
  shortName: "Munab",
  role: "Founder @AscendraLabs | Co-founder @ZenDevz",
  tagline: "16 y/o Founder & SaaS Builder. AI Enthusiast.",
  seeking: "Open to opportunities",
  seekingLong: "Building modern solutions with brilliant young minds",
  location: "Dhaka, Bangladesh",
  timeZone: "Asia/Dhaka",
  email: "ahmadmunab22@gmail.com",
  academicEmail: "",
  cv: "",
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
    id: "amar-syllabus",
    title: "AmarSyllabus",
    blurb: "A friendly study companion and academic platform for Bangladeshi NCTB and Madrasah curriculum students.",
    accent: "#3b82f6",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://daily-porashuna.vercel.app/",
    host: "daily-porashuna.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/amar-syllabus.png",
  },
  {
    id: "bengallaunch",
    title: "BengalLaunch",
    blurb: "A product discovery and launch platform for SaaS products, apps, and tools built by Bangladeshi builders.",
    accent: "#10b981",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://www.bengallaunch.com/",
    host: "bengallaunch.com",
    code: "",
    video: null,
    poster: "/project-images/bengallaunch.png",
  },
  {
    id: "ramadan-daily",
    title: "Ramadan Daily",
    blurb: "A daily companion app for Ramadan, providing accurate Sehri & Iftar timings, checklists, and notification features for Bangladesh.",
    accent: "#8b5cf6",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://ramadan-daily.ascendralabs.com/",
    host: "ramadan-daily.ascendralabs.com",
    code: "",
    video: null,
    poster: "/project-images/ramadan-daily.png",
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
    id: "admit-path",
    title: "AdmitPath",
    blurb: "A Marketplace Connecting College Applicants and Counselors",
    accent: "#ef4444",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "Supabase"],
    live: "https://admit-path.com",
    host: "admit-path.com",
    code: "",
    video: null,
    poster: "/project-images/admit-path.png",
  },
  {
    id: "preparify",
    title: "Preparify",
    blurb: "AI Powered Mock Interview Preparation Platform for the big4",
    accent: "#06b6d4",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "OpenAI"],
    live: "https://preparify-mvp.vercel.app/",
    host: "preparify-mvp.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/preparify.png",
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
    id: "promo-bars",
    title: "PromoBars",
    blurb: "A customizable promotion bar solution for e-commerce websites",
    accent: "#f97316",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    live: "https://promo-bars.vercel.app",
    host: "promo-bars.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/promo-bars.png",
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
    id: "bikroybot",
    title: "BikroyBot",
    blurb: "Automated bot for Bikroy.com marketplace.",
    accent: "#eab308",
    tags: ["Python", "TypeScript"],
    live: "https://bikroybot.vercel.app/",
    host: "bikroybot.vercel.app",
    code: "",
    video: null,
    poster: "/project-images/bikroybot.png",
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
    id: "ramadan-times",
    title: "Ramadan Times",
    blurb: "Application for tracking Ramadan timings and schedules.",
    accent: "#7c3aed",
    tags: ["Next.js", "TypeScript"],
    live: "https://ramadan-times.netlify.app/",
    host: "ramadan-times.netlify.app",
    code: "",
    video: null,
    poster: "/project-images/ramadan-times.png",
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
    id: "ascendra",
    title: "Founder",
    org: "AscendraLabs",
    period: "2025 → now",
    now: true,
    logo: "",
    logoBg: "light",
    tags: ["Building modern solutions", "Gen-Z developers"],
  },
  {
    id: "zendevz",
    title: "Co-founder",
    org: "ZenDevz",
    period: "2024 → now",
    now: true,
    logo: "",
    logoBg: "light",
    tags: ["Software solutions", "Gen-Z"],
  },
  {
    id: "admitpath",
    title: "Founding Engineer",
    org: "AdmitPath",
    period: "2024 – 2025",
    now: false,
    logo: "",
    logoBg: "light",
    tags: ["Next.js", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL"],
  },
  {
    id: "minitzgo",
    title: "Web Development Intern",
    org: "Minitzgo",
    period: "2024",
    now: false,
    logo: "",
    logoBg: "light",
    tags: ["React.js", "Bootstrap", "Tailwind CSS", "Node.js"],
  },
];

export interface School {
  id: string;
  level: string;
  org: string;
  place: string;
  period: string;
  grade: number;
  scale: number;
  gradeLabel: "CGPA" | "GPA";
  note: string;
  current?: boolean;
}

export const schools: School[] = [];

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

export interface ActivityItem {
  id: string;
  kind: ActivityKind;
  when: string;
  title: string;
  org: string;
  note?: string;
}

export const activities: ActivityItem[] = [];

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
    items: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    group: "DevOps & Tools",
    items: ["Docker", "Cloudflare", "Git", "GitHub"],
  },
  {
    group: "AI",
    items: ["Groq", "OpenAI"],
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

export const bio = "I'm a 16 year old Software Engineer passionate about building scalable and resilient systems. With 3+ years of experience across the JavaScript and Python ecosystem, I've contributed to high-impact projects at AdmitPath, Minitzgo, Pranerbangla.com, and more. I thrive on designing great user experiences and am deeply passionate about AI and SaaS. #BuildInPublic";
