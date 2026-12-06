"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const RING = 2 * Math.PI * 82;
const SEEN_KEY = "am-seen";

const preload = (src: string) =>
  new Promise<void>((resolve) => {
    const img = new window.Image();
    img.onload = () => (img.decode ? img.decode().catch(() => {}).finally(resolve) : resolve());
    img.onerror = () => resolve();
    img.src = src;
  });

/**
 * Loading screen. Everything that would otherwise stutter on first view is
 * warmed up behind it: web fonts, the hero portrait, the first project poster,
 * and the water shader (which compiles and settles on a quality tier for the
 * visitor's hardware). Progress is real — it follows those tasks — and the
 * curtain only lifts when they are done. It is server-rendered, so the page
 * never flashes before it; <noscript> hides it for visitors without JS.
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"loading" | "leaving" | "gone">("loading");
  const numRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);
  const doneRef = useRef(onDone);

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const root = document.documentElement;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}

    const minMs = calm ? 150 : seen ? 320 : 850; // crisp on repeat visits, intentional on first visit
    const maxMs = 2800; // never trap anyone behind a slow asset
    const deepLink = window.scrollY > 200 || location.hash.length > 1; // the hero (and its water) may be off-screen

    root.style.overflow = "hidden";
    const t0 = performance.now();

    let finished = 0;
    let all = false;
    const waterReady =
      deepLink || root.dataset.waterReady === "1"
        ? Promise.resolve()
        : new Promise<void>((res) => window.addEventListener("water:ready", () => res(), { once: true }));
    const tasks = [
      document.fonts?.ready ?? Promise.resolve(),
      preload("/Picture.jpeg"),
      preload("/project-images/bengallaunch.png"),
      waterReady,
    ];
    tasks.forEach((t) => Promise.resolve(t).catch(() => {}).then(() => void finished++));
    Promise.all(tasks.map((t) => Promise.resolve(t).catch(() => {}))).then(() => {
      all = true;
    });

    let shown = 0;
    let raf = 0;
    let leaving = false;
    let timers: number[] = [];

    const leave = () => {
      if (leaving) return;
      leaving = true;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      setPhase("leaving");
      // the hero starts moving as the curtain begins to lift
      timers.push(window.setTimeout(() => doneRef.current(), calm ? 0 : 240));
      timers.push(
        window.setTimeout(
          () => {
            root.style.overflow = "";
            setPhase("gone");
          },
          calm ? 180 : 740,
        ),
      );
    };

    const paint = () => {
      if (numRef.current) numRef.current.textContent = String(Math.round(shown * 100)).padStart(3, "0");
      const offset = String(RING * (1 - shown));
      if (ringRef.current) ringRef.current.style.strokeDashoffset = offset;
      if (glowRef.current) glowRef.current.style.strokeDashoffset = offset;
    };

    let prev = t0;
    const tick = (now: number) => {
      const elapsed = Math.max(0, now - t0); // rAF timestamps can precede t0 on the first frame
      const dt = Math.max(0, now - prev);
      prev = now;
      // the bar follows real task completion, but can't outrun the minimum show time
      const real = all ? 1 : 0.12 + 0.88 * (finished / tasks.length);
      const target = Math.min(real, 0.05 + 0.95 * (elapsed / minMs));
      // time-based easing, so a slow device doesn't crawl through the last 20%
      shown += (target - shown) * (1 - Math.exp(-dt / 55));
      if (target - shown < 0.002) shown = target;
      paint();
      if ((shown >= 0.999 && all) || elapsed > maxMs) {
        shown = 1;
        paint();
        leave();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      timers = [];
      root.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      id="loader"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className={cn(
        "fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-ink transition-[transform,opacity] duration-[680ms] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:duration-200",
        phase === "leaving" && "-translate-y-full rounded-b-[48px] sm:rounded-b-[64px] motion-reduce:translate-y-0 motion-reduce:opacity-0",
      )}
    >
      {/* atmospheric water-light & ember aura */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_55%_at_50%_105%,rgb(61_99_255/0.32),transparent_72%),radial-gradient(45%_45%_at_82%_8%,rgb(111_144_255/0.16),transparent_68%),radial-gradient(38%_38%_at_16%_18%,rgb(255_90_31/0.09),transparent_68%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgb(9_9_11/0.72)_100%)]"
      />

      <div
        className={cn(
          "relative flex flex-col items-center transition-[transform,opacity] duration-400 ease-out",
          phase === "leaving" && "scale-95 opacity-0",
        )}
      >
        <div className="relative grid h-[164px] w-[164px] place-items-center sm:h-[192px] sm:w-[192px]">
          {/* subtle ambient core glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgb(61_99_255/0.18)_0%,rgb(255_90_31/0.06)_55%,transparent_75%)] blur-xl"
          />

          <svg viewBox="0 0 188 188" className="h-full w-full -rotate-90 overflow-visible" aria-hidden>
            <defs>
              <linearGradient id="loader-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#c7d5ff" />
                <stop offset="52%" stopColor="#6f90ff" />
                <stop offset="82%" stopColor="#ff8a4c" />
                <stop offset="100%" stopColor="#ff5a1f" />
              </linearGradient>
            </defs>
            {/* faint outer hairline */}
            <circle cx="94" cy="94" r="89" fill="none" stroke="rgb(255 255 255 / 0.04)" strokeWidth="1" />
            {/* track */}
            <circle cx="94" cy="94" r="82" fill="none" stroke="rgb(255 255 255 / 0.09)" strokeWidth="2" />
            {/* luminous bloom behind active arc */}
            <circle
              ref={glowRef}
              cx="94"
              cy="94"
              r="82"
              fill="none"
              stroke="url(#loader-ring)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={RING}
              strokeDashoffset={RING}
              className="opacity-35 blur-[5px]"
            />
            {/* crisp progress arc */}
            <circle
              ref={ringRef}
              cx="94"
              cy="94"
              r="82"
              fill="none"
              stroke="url(#loader-ring)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={RING}
              strokeDashoffset={RING}
            />
          </svg>

          <span
            aria-label="Ahmad Munab"
            className="breathe absolute select-none bg-gradient-to-br from-ash-50 via-cobalt-200 to-ember-400 bg-clip-text font-serif text-[52px] italic leading-none tracking-[-0.04em] text-transparent sm:text-[62px]"
          >
            AM
          </span>
        </div>

        <div
          className={cn(
            "mt-7 flex items-baseline gap-1.5 transition-opacity duration-250",
            phase === "leaving" && "opacity-0",
          )}
        >
          <span
            ref={numRef}
            className="font-mono text-[16px] font-medium tabular-nums tracking-[0.26em] text-ash-100 sm:text-[18px]"
          >
            000
          </span>
          <span className="font-serif text-[17px] italic text-ember-400 sm:text-[19px]">%</span>
        </div>
      </div>

      <p className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap text-ash-400">
        <span className="h-1.5 w-1.5 rounded-full bg-ember-500 shadow-[0_0_8px_rgb(255_90_31/0.8)]" aria-hidden />
        <span className="font-sans text-[12px] font-medium tracking-[0.14em] uppercase text-ash-300">
          Ahmad Munab
        </span>
        <span className="text-ash-600" aria-hidden>
          ·
        </span>
        <span className="font-serif text-[14px] italic tracking-[0.02em] text-cobalt-300">Portfolio</span>
      </p>
    </div>
  );
}
