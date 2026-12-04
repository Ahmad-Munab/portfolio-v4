"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { profile, socials } from "@/content/data";
import { EASE_OUT, scrollToId } from "@/lib/scroll";
import { useLoaded } from "@/components/providers/LoadedContext";
import Button from "@/components/ui/Button";
import SplitWords from "@/components/ui/SplitWords";
import WordCycler from "@/components/ui/WordCycler";
import { ArrowDown, Download, socialIcon } from "@/components/ui/Icons";

const BUILDS = [
  "SaaS products",
  "modern web apps",
  "AI-powered tools",
  "full-stack solutions",
  "products that ship",
];

function CountryFlags() {
  return (
    <span className="inline-flex items-center gap-1.5" aria-label="USA, Canada, UK, Singapore, Pakistan, Bangladesh">
      {/* USA */}
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] ring-1 ring-white/15" aria-label="USA">
        <rect width="24" height="16" fill="#b22234" />
        <path d="M0 2.5h24M0 5.5h24M0 8.5h24M0 11.5h24M0 14.5h24" stroke="#fff" strokeWidth="1.2" />
        <rect width="10" height="8.5" fill="#3c3b6e" />
      </svg>
      {/* Canada */}
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] ring-1 ring-white/15" aria-label="Canada">
        <rect width="24" height="16" fill="#fff" />
        <rect width="6" height="16" fill="#d80621" />
        <rect x="18" width="6" height="16" fill="#d80621" />
        <path d="M12 3.5 13 6.5l2-.5-.8 1.8 1.3 1-2.5.4v1.8h-2v-1.8l-2.5-.4 1.3-1L9 6l2 .5z" fill="#d80621" />
      </svg>
      {/* UK */}
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] ring-1 ring-white/15" aria-label="UK">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0l24 16M24 0L0 16" stroke="#fff" strokeWidth="3" />
        <path d="M0 0l24 16M24 0L0 16" stroke="#c8102e" strokeWidth="1.4" />
        <path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="4.5" />
        <path d="M12 0v16M0 8h24" stroke="#c8102e" strokeWidth="2.5" />
      </svg>
      {/* Singapore */}
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] ring-1 ring-white/15" aria-label="Singapore">
        <rect width="24" height="8" fill="#ef3340" />
        <rect y="8" width="24" height="8" fill="#fff" />
        <circle cx="6.2" cy="4" r="2.3" fill="#fff" />
        <circle cx="7" cy="4" r="2" fill="#ef3340" />
      </svg>
      {/* Pakistan */}
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] ring-1 ring-white/15" aria-label="Pakistan">
        <rect width="24" height="16" fill="#01411c" />
        <rect width="6" height="16" fill="#fff" />
        <circle cx="15" cy="8" r="4" fill="#fff" />
        <circle cx="16.2" cy="7.2" r="3.4" fill="#01411c" />
      </svg>
      {/* Bangladesh */}
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] ring-1 ring-white/15" aria-label="Bangladesh">
        <rect width="24" height="16" fill="#006a4e" />
        <circle cx="10.8" cy="8" r="4.5" fill="#f42a41" />
      </svg>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const loaded = useLoaded();
  const onScreen = useInView(ref, { margin: "120px 0px 120px 0px" });

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 0.75, delay, ease: EASE_OUT },
  });

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-x-clip pb-16 pt-24 lg:pb-24 lg:pt-28"
    >
      <div className="wrap grid items-center gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:gap-10">
        {/* ── copy ── */}
        <div className="relative z-10 order-2 min-w-0 lg:order-1">
          <motion.p
            {...rise(0.04)}
            className="flex items-center gap-2.5 font-mono text-[12px] tracking-wide text-ash-300"
          >
            <span className="relative grid size-2 place-items-center">
              <span className="ping-soft absolute inset-0 rounded-full bg-ember-500" />
              <span className="size-1.5 rounded-full bg-ember-500" />
            </span>
            {profile.seeking} · {profile.location}
          </motion.p>

          <h1 className="display mt-5 text-[clamp(3.2rem,14vw,4.6rem)] text-ash-50 sm:text-[clamp(3.6rem,8.8vw,7.4rem)]">
            <span className="md:block pr-3">
              <SplitWords text="Ahmad" delay={0.08} play={loaded} />
            </span>
            <span className="md:block">
              <SplitWords
                text="Munab."
                delay={0.22}
                play={loaded}
                wordClassName={() => "serif-italic text-ice pr-[0.08em] text-[1.06em]"}
              />
            </span>
          </h1>

          <motion.div {...rise(0.45)} className="mt-7 text-[clamp(1.05rem,1.5vw,1.3rem)] leading-snug">
            <p className="font-medium text-ash-50">{profile.role}</p>
            <p className="mt-1.5 text-ash-300">
              I build{" "}
              <WordCycler
                words={BUILDS}
                play={loaded && onScreen}
                className="serif-italic text-[1.12em] text-cobalt-200"
              />
            </p>
          </motion.div>

          <motion.div {...rise(0.58)} className="mt-7 flex flex-nowrap items-center gap-2.5 sm:mt-8 sm:gap-3">
            <Button
              onClick={() => scrollToId("projects")}
              trailing={<ArrowDown width={16} height={16} />}
              className="h-11 px-4 text-[13.5px] sm:h-12 sm:px-6 sm:text-[15px]"
            >
              View projects
            </Button>
            <Button
              href={profile.cv}
              download
              variant="outline"
              leading={<Download width={15} height={15} />}
              className="h-11 px-4 text-[13.5px] sm:h-12 sm:px-6 sm:text-[15px]"
            >
              Resume (PDF)
            </Button>
          </motion.div>

          {/* aggregate traction & global client strip */}
          <motion.dl
            {...rise(0.7)}
            className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/[0.1] pt-6 sm:grid-cols-4"
          >
            <div>
              <dt className="font-mono text-[11px] tracking-wide text-ash-400">Total users served</dt>
              <dd className="mt-1 text-[18px] font-medium tracking-tight text-ash-50">1,100+</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-wide text-ash-400">Total page views</dt>
              <dd className="mt-1 text-[18px] font-medium tracking-tight text-ash-50">30K+</dd>
            </div>
            <div className="col-span-2 sm:col-span-2">
              <dt className="font-mono text-[11px] tracking-wide text-ash-400">Total clients served</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-2.5 text-[18px] font-medium tracking-tight text-ash-50">
                <span>20+</span>
                <CountryFlags />
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* ── clean portrait frame (top & smaller on mobile, right on desktop) ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={loaded ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT }}
          className="relative order-1 mx-auto w-44 sm:w-52 lg:order-2 lg:ml-auto lg:mr-2 lg:w-[min(36vw,410px)]"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,rgb(61_99_255/0.22),transparent_72%)]"
          />

          <div className="relative rounded-full border border-white/[0.12] bg-white/[0.03] p-2.5 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)]">
            <div className="relative aspect-square overflow-hidden rounded-full bg-ink-2">
              <Image
                src="/Picture.jpeg"
                alt="Portrait of Ahmad Munab"
                fill
                priority
                sizes="(max-width: 1024px) 78vw, 430px"
                className="object-cover object-[50%_18%]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* bottom rail */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 hidden lg:block">
        <motion.div {...rise(0.85)} className="wrap flex items-center justify-between">
          <ul className="pointer-events-auto flex gap-2">
            {socials.slice(0, 3).map((s) => {
              const Icon = socialIcon[s.id];
              return (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-full border border-white/[0.14] text-ash-300 transition-colors hover:border-white/35 hover:text-white"
                  >
                    <Icon width={16} height={16} />
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-3 text-ash-400">
            <span className="label">Scroll</span>
            <span className="relative h-9 w-px overflow-hidden bg-white/10">
              <span className="absolute inset-x-0 top-0 h-3 animate-[scroll-cue_1.8s_ease-in-out_infinite] bg-gradient-to-b from-transparent via-cobalt-300 to-transparent" />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
