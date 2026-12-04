"use client";

import { motion } from "motion/react";
import { activities, type ActivityBadgeKind, type ActivityItem } from "@/content/data";
import { EASE_OUT } from "@/lib/scroll";
import Chip from "@/components/ui/Chip";
import SectionHead from "@/components/ui/SectionHead";

function ActivityLogo({ badge }: { badge: ActivityBadgeKind }) {
  switch (badge) {
    case "ict":
      // ICT Division, Bangladesh inspired emblem
      return (
        <span
          title="ICT Division, Bangladesh"
          className="grid size-12 shrink-0 place-items-center rounded-2xl border border-emerald-500/30 bg-emerald-950/60 text-emerald-400"
        >
          <svg viewBox="0 0 32 32" className="size-7" fill="none" aria-hidden>
            <circle cx="16" cy="16" r="12" stroke="#10b981" strokeWidth="1.6" />
            <circle cx="16" cy="16" r="5" fill="#ef4444" opacity="0.9" />
            <path d="M16 4v4M16 24v4M4 16h4M24 16h4" stroke="#34d399" strokeWidth="1.6" strokeLinecap="round" />
            <text
              x="16"
              y="18.2"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="6.5"
              fontWeight="700"
              fontFamily="ui-monospace, monospace"
            >
              ICT
            </text>
          </svg>
        </span>
      );
    case "science":
      // DRMC National Science Fest — Trophy & Atom
      return (
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
            <path d="M8 6H5a2 2 0 0 0 2 4M16 6h3a2 2 0 0 1-2 4M12 13v4M9 20h6" />
          </svg>
        </span>
      );
    case "debate":
      // Debate — Microphone / Podium
      return (
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-cobalt-400/30 bg-cobalt-500/10 text-cobalt-300">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="9" y="3" width="6" height="10" rx="3" />
            <path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8" />
          </svg>
        </span>
      );
    case "scout":
      // Scout Patrol Leader — Compass / Scout emblem
      return (
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <circle cx="12" cy="12" r="9" />
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
          </svg>
        </span>
      );
    case "redcross":
      // Red Crescent & Red Cross
      return (
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-red-500/30 bg-white/95">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden>
            <path d="M9.5 6.5a5.5 5.5 0 1 0 0 11 4.4 4.4 0 1 1 0-11Z" fill="#dc2626" />
            <path d="M16 9v6M13 12h6" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </span>
      );
  }
}

const rule = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1.0, ease: EASE_OUT } },
};
const body = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, delay: 0.06, ease: EASE_OUT } },
};

function LedgerRow({ item, last }: { item: ActivityItem; last: boolean }) {
  return (
    <motion.li
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      className="group relative"
    >
      <motion.span aria-hidden variants={rule} className="absolute inset-x-0 top-0 h-px origin-left bg-white/[0.14]" />
      {last && <motion.span aria-hidden variants={rule} className="absolute inset-x-0 bottom-0 h-px origin-left bg-white/[0.14]" />}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/[0.05] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <motion.div
        variants={body}
        className="relative flex flex-col gap-3 py-6 md:grid md:grid-cols-[105px_minmax(0,1fr)_auto] md:items-center md:gap-x-6"
      >
        <span className="font-mono text-[12px] tracking-wide text-ash-400">{item.when}</span>
        <div className="flex min-w-0 items-start gap-3.5 sm:items-center sm:gap-4">
          <ActivityLogo badge={item.badge} />
          <div className="min-w-0 transition-transform duration-500 ease-out-quint group-hover:translate-x-1.5">
            <h3 className="text-[clamp(1.1rem,1.8vw,1.4rem)] font-medium leading-tight tracking-[-0.02em] text-ash-50">
              {item.title}
            </h3>
            <p className="mt-1 text-[13.5px] text-ash-300 sm:text-[14.5px]">{item.org}</p>
            {item.note && <p className="mt-1 text-[13px] leading-snug text-ash-500">{item.note}</p>}
          </div>
        </div>
        <Chip className="self-start md:justify-self-end">{item.tag}</Chip>
      </motion.div>
    </motion.li>
  );
}

export default function Activities() {
  return (
    <section id="achievements" className="section overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-[6%] size-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_31/0.12),transparent)]" />
      <div className="wrap relative">
        <SectionHead
          label="Achievements & Activities"
          index="05"
          lead="Awards &"
          accent="activities."
          accentClass="text-ember-400"
        />

        <ul className="mt-12 lg:mt-14">
          {activities.map((a, i) => (
            <LedgerRow key={a.id} item={a} last={i === activities.length - 1} />
          ))}
        </ul>
      </div>
    </section>
  );
}
