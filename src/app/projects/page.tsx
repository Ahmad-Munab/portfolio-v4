import type { Metadata } from "next";
import ProjectsGrid from "@/components/sections/ProjectsGrid";
import { projects } from "@/content/data";

export const metadata: Metadata = {
  title: "Projects",
  description: `Explore ${projects.length} shipped SaaS products, AI tools, and client web applications built by Ahmad Munab.`,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — Ahmad Munab",
    description: `Explore ${projects.length} shipped SaaS products, AI tools, and client web applications built by Ahmad Munab.`,
    url: "/projects",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects — Ahmad Munab",
    description: `Explore ${projects.length} shipped SaaS products, AI tools, and client web applications built by Ahmad Munab.`,
  },
};

export default function ProjectsPage() {
  return <ProjectsGrid />;
}
