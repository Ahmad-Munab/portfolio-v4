"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { projects, type Project } from "@/content/data";
import { EASE_OUT } from "@/lib/scroll";
import BrowserFrame from "@/components/ui/BrowserFrame";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { ArrowRight, ArrowUpRight, GitHub } from "@/components/ui/Icons";

const featuredProjects = projects.filter((p) => p.featured);

function ProjectCard({ p, index, total }: { p: Project; index: number; total: number }) {
  const n = String(index + 1).padStart(2, "0");
  return (
    <Panel
      as="article"
      aria-label={p.title}
      spotlight={false}
      className="relative grid gap-6 overflow-hidden rounded-[28px] p-4 sm:p-6 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-8 lg:p-7"
      style={{
        background: `radial-gradient(90% 80% at 100% 0%, color-mix(in oklab, ${p.accent} 26%, transparent), transparent 64%), color-mix(in oklab, ${p.accent} 9%, #0b0b0d)`,
        borderColor: `color-mix(in oklab, ${p.accent} 24%, transparent)`,
      }}
    >
      {/* ambient pool of the product's colour */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-44 -left-36 size-[520px] rounded-full opacity-40"
        style={{ background: `radial-gradient(closest-side, ${p.accent}, transparent)` }}
      />

      {/* copy */}
      <div className="relative order-2 flex min-w-0 flex-col justify-between gap-6 px-1 pb-1 lg:order-1 lg:px-3 lg:py-2">
        {/* big outlined index */}
        <span
          aria-hidden
          className="outline-text pointer-events-none absolute -left-2 top-[38%] hidden select-none text-[clamp(6.5rem,10vw,9.5rem)] font-medium leading-none tracking-[-0.06em] lg:block"
          style={{ ["--outline" as string]: `color-mix(in oklab, ${p.accent} 34%, transparent)` }}
        >
          {n}
        </span>

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="label">
              {n} <span className="text-ash-600">/ {String(total).padStart(2, "0")}</span>
            </span>
            {p.badge && (
              <Chip tone="ember" className="border-ember-500/35 bg-ember-500/10 text-ember-400">
                {p.badge}
              </Chip>
            )}
          </div>
          <h3 className="display mt-4 text-[clamp(1.85rem,3.6vw,3rem)] text-ash-50">{p.title}</h3>
          <p className="mt-3 max-w-[24rem] text-[15px] leading-relaxed text-ash-200/90 sm:text-[16px]">
            {p.blurb}
          </p>
        </div>

        <div className="relative">
          <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
            {p.tags.map((t) => (
              <li key={t}>
                <Chip className="border-white/15 bg-black/25 text-ash-100">{t}</Chip>
              </li>
            ))}
          </ul>
          {p.role && <p className="label mt-4 !text-ash-300">{p.role}</p>}
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button href={p.live} external size="sm" trailing={<ArrowUpRight width={15} height={15} />}>
              Live site
            </Button>
            {p.code && (
              <Button href={p.code} external variant="outline" size="sm" leading={<GitHub width={15} height={15} />}>
                Code
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* live preview with the original slide-up & radial aura effect */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.95, delay: 0.08, ease: EASE_OUT }}
        className="order-1 min-w-0 lg:order-2 lg:flex lg:items-center"
      >
        <div className="w-full">
          {p.video || p.poster ? (
            <BrowserFrame
              host={p.host}
              href={p.live}
              video={p.video}
              poster={p.poster}
              accent={p.accent}
              title={p.title}
            />
          ) : (
            <div className="flex aspect-[16/10] items-center justify-center rounded-[20px] border border-white/[0.11] bg-ink">
              <span className="text-sm text-ash-400">No preview available</span>
            </div>
          )}
        </div>
      </motion.div>
    </Panel>
  );
}

export default function Projects() {
  const remainingCount = projects.length - featuredProjects.length;

  return (
    <section id="projects" className="section">
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-x-0 top-0 h-[75%]" />
      <div className="wrap relative">
        <SectionHead
          label="Selected Work"
          index="01"
          lead="Featured"
          accent="projects."
          accentClass="text-ember-500"
          aside={
            <p className="flex items-center gap-2.5 pb-1 text-[14px] text-ash-400 sm:text-[15px]">
              <span className="relative grid size-2 place-items-center">
                <span className="ping-soft absolute inset-0 rounded-full bg-ember-500" />
                <span className="size-1.5 rounded-full bg-ember-500" />
              </span>
              {featuredProjects.length} featured · {projects.length} total live products.
            </p>
          }
        />

        <div className="mt-10 space-y-6 lg:mt-14 lg:space-y-8">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} total={featuredProjects.length} />
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl border border-white/[0.1] bg-white/[0.03] p-5 sm:flex-row sm:items-center sm:p-7">
            <div>
              <p className="label !text-ash-400">Archive · {projects.length} total builds</p>
              <h3 className="mt-2 text-[clamp(1.25rem,2.2vw,1.7rem)] font-medium tracking-[-0.025em] text-ash-50">
                Explore the other {remainingCount} projects
              </h3>
              <p className="mt-1 text-[14px] text-ash-300 sm:text-[15px]">
                AdmitPath, Preparify, Ramadan Daily, Uttara Youth Society, and more.
              </p>
            </div>
            <Link
              href="/projects"
              className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-ash-50 px-5 text-[14px] font-medium tracking-tight text-ink transition-all duration-300 hover:bg-white hover:shadow-[0_0_0_1px_rgb(255_255_255/0.25),0_14px_44px_-10px_rgb(111_144_255/0.55)]"
            >
              <span>View all {projects.length} projects</span>
              <ArrowRight
                width={16}
                height={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
