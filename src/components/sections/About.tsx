"use client";

import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <section id="about" className="relative py-12 sm:py-16">
      <div className="wrap">
        <Reveal>
          <div className="grid gap-6 rounded-3xl border border-white/[0.09] bg-white/[0.025] p-6 sm:p-8 lg:grid-cols-[0.36fr_0.64fr] lg:items-start lg:gap-12 lg:p-10">
            <div>
              <p className="label flex items-center gap-3">
                <span className="h-px w-8 bg-gradient-to-r from-ember-500 to-transparent" />
                About me
              </p>
              <h2 className="mt-3 text-[clamp(1.6rem,2.8vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.03em] text-ash-50">
                Building real products and AI powered applications
              </h2>
            </div>

            <div className="space-y-3.5 text-[15.5px] leading-relaxed text-ash-300 sm:text-[16.5px]">
              <p>
                I’m <span className="font-medium text-ash-50">Ahmad Munab</span> — a{" "}
                <span className="font-medium text-ash-50">17-year-old</span> software engineer,
                founder of <span className="font-medium text-ash-50">BengalLaunch</span>, and a debater currently
                studying as a Class 10 SSC/Dakhil candidate.
              </p>
              <p>
                Over the past three years, I’ve shipped 20+ web apps and SaaS tools serving{" "}
                <span className="font-medium text-ash-50">1,100+ users</span>, generating{" "}
                <span className="font-medium text-ash-50">30K+ page views</span>, and working with{" "}
                <span className="font-medium text-ash-50">20+ clients</span> across the USA, Canada, UK, Singapore,
                Pakistan, and Bangladesh. Outside of code, I compete in science fests, programming contests, and
                parliamentary debate.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
