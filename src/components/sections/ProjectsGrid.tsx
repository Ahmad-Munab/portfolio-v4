"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { projects } from "@/content/data";
import Nav from "@/components/nav/Nav";
import CommandPalette from "@/components/nav/CommandPalette";
import Footer from "@/components/sections/Footer";
import BackToTop from "@/components/ui/BackToTop";
import Chip from "@/components/ui/Chip";
import Panel from "@/components/ui/Panel";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/Icons";

const FILTERS = ["All", "Featured", "AI", "Python", "Next.js"] as const;
type Filter = (typeof FILTERS)[number];

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(() => {
    if (filter === "All") return projects;
    if (filter === "Featured") return projects.filter((p) => p.featured);
    if (filter === "AI") {
      return projects.filter((p) =>
        p.tags.some((t) => /ai|openai|groq/i.test(t)) || /\bai\b/i.test(p.blurb),
      );
    }
    return projects.filter((p) => p.tags.some((t) => t.toLowerCase() === filter.toLowerCase()));
  }, [filter]);

  return (
    <>
      <Nav />
      <CommandPalette />
      <main id="main" className="min-h-screen pt-28 pb-20 lg:pt-32">
        <div className="wrap">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[12px] tracking-wide text-ash-400 transition-colors hover:text-ash-50"
          >
            <ArrowLeft width={14} height={14} />
            Back to home
          </Link>

          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label">Archive · {projects.length} Shipped Builds</p>
              <h1 className="display mt-3 text-[clamp(2.4rem,6vw,4.5rem)] text-ash-50">
                All <span className="serif-italic text-ember-500">projects.</span>
              </h1>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
              {FILTERS.map((f) => {
                const active = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={
                      active
                        ? "rounded-full bg-ash-50 px-4 py-2 text-[13px] font-medium text-ink transition-colors"
                        : "rounded-full border border-white/[0.14] px-4 py-2 text-[13px] text-ash-300 transition-colors hover:border-white/30 hover:text-white"
                    }
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <li key={p.id}>
                <Panel
                  as="article"
                  spotlight={false}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.1] bg-ink-2 transition-transform duration-300 hover:-translate-y-1"
                >
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${p.title} live site`}
                    className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-ink"
                  >
                    {p.poster ? (
                      <Image
                        src={p.poster}
                        alt={`${p.title} preview`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center text-sm text-ash-500">
                        No preview
                      </div>
                    )}
                    {p.badge && (
                      <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-ink/85 px-2.5 py-1 font-mono text-[10.5px] tracking-wide text-ash-100 backdrop-blur-sm">
                        {p.badge}
                      </span>
                    )}
                  </a>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="text-[19px] font-medium tracking-tight text-ash-50">{p.title}</h2>
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${p.title}`}
                          className="grid size-8 shrink-0 place-items-center rounded-full border border-white/[0.12] text-ash-300 transition-colors hover:border-white/35 hover:text-white"
                        >
                          <ArrowUpRight width={15} height={15} />
                        </a>
                      </div>
                      <p className="mt-2 text-[14px] leading-relaxed text-ash-300">{p.blurb}</p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-4">
                      <ul className="flex flex-wrap gap-1.5">
                        {p.tags.slice(0, 3).map((t) => (
                          <li key={t}>
                            <Chip className="border-white/12 bg-white/[0.03] text-[11px] text-ash-200">{t}</Chip>
                          </li>
                        ))}
                      </ul>
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] tracking-wide text-ash-400 transition-colors hover:text-ember-400"
                      >
                        {p.host}
                      </a>
                    </div>
                  </div>
                </Panel>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
