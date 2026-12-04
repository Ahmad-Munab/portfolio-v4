"use client";

import { useState, type FormEvent } from "react";
import { profile, socials } from "@/content/data";
import { cn } from "@/lib/cn";
import LiveClock from "@/components/ui/LiveClock";
import Reveal from "@/components/ui/Reveal";
import SplitWords from "@/components/ui/SplitWords";
import Sheet from "@/components/ui/Sheet";
import { ArrowUpRight, Check, Copy, Download, Mail, socialIcon } from "@/components/ui/Icons";

const WHATSAPP_URL = "https://wa.me/8801968450105";

function WhatsAppIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.3 4.7 4.8-1.2A9.9 9.9 0 1 0 12 2Z"
        fill="#000000"
      />
      <path
        d="M16.6 14.3c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a7.4 7.4 0 0 1-3.7-3.2c-.1-.2 0-.4.1-.5l.6-.7c.1-.1.1-.3.1-.5l-.7-1.7c-.2-.4-.4-.3-.6-.3h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 3 4.7 4.2 1.7.7 2.4.8 3.2.7.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3Z"
        fill="#ffffff"
      />
    </svg>
  );
}

/** A compact, single-line email with a copy button — small type on purpose. */
function EmailPill() {
  const [done, setDone] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  };

  return (
    <div className="inline-flex w-full max-w-full items-center gap-2 rounded-full border border-ink/20 bg-ash-50/70 p-1.5 pl-3.5 sm:w-auto sm:pl-5">
      <Mail width={17} height={17} className="shrink-0 text-ash-500" />
      <a
        href={`mailto:${profile.email}`}
        className="min-w-0 flex-1 truncate px-1 text-[13.5px] font-medium tracking-tight text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:decoration-cobalt-600 sm:flex-initial sm:text-[15px]"
      >
        {profile.email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={done ? "Email copied" : "Copy email address"}
        className={cn(
          "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-medium text-ash-50 transition-colors duration-300 sm:h-10 sm:px-4 sm:text-[13px]",
          done ? "bg-cobalt-600" : "bg-ink hover:bg-cobalt-700",
        )}
      >
        {done ? <Check width={14} height={14} /> : <Copy width={14} height={14} />}
        {done ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Could not send message.");
        return;
      }
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again or reach out on WhatsApp.");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-ink/15 bg-ash-50/70 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[11.5px] uppercase tracking-wider text-ash-600">Send a direct message</p>
        {status === "sent" && (
          <span className="inline-flex items-center gap-1 font-mono text-[11.5px] text-emerald-700">
            <Check width={14} height={14} /> Sent!
          </span>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="sr-only">Name</label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 w-full rounded-xl border border-ink/15 bg-white/80 px-3.5 text-[14px] text-ink placeholder:text-ash-400 focus:border-cobalt-600 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="sr-only">Email or WhatsApp number</label>
          <input
            id="contact-email"
            type="text"
            required
            placeholder="Email or WhatsApp number"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 w-full rounded-xl border border-ink/15 bg-white/80 px-3.5 text-[14px] text-ink placeholder:text-ash-400 focus:border-cobalt-600 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="sr-only">Message</label>
        <textarea
          id="contact-message"
          required
          rows={4}
          placeholder="Tell me about your project, idea, or opportunity..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-none rounded-xl border border-ink/15 bg-white/80 p-3.5 text-[14px] text-ink placeholder:text-ash-400 focus:border-cobalt-600 focus:outline-none"
        />
      </div>

      {status === "error" && <p className="text-[13px] text-ember-600">{errorMsg}</p>}
      {status === "sent" && (
        <p className="text-[13px] text-emerald-700">Thanks! Your message has been sent to my inbox, I'll get back to you asap~!</p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-11 items-center justify-center rounded-full bg-ink px-6 text-[14px] font-medium text-ash-50 transition-colors hover:bg-cobalt-700 disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/20 bg-white/70 px-5 text-[14px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ash-50"
        >
          <WhatsAppIcon />
          Chat on WhatsApp now
        </a>
      </div>
    </form>
  );
}

function Row({
  href,
  label,
  meta,
  icon,
  download,
  external,
  keepIconColor,
}: {
  href: string;
  label: string;
  meta?: string;
  icon: React.ReactNode;
  download?: boolean;
  external?: boolean;
  keepIconColor?: boolean;
}) {
  return (
    <a
      href={href}
      download={download}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex min-w-0 items-center gap-3 rounded-2xl px-2 py-3.5 transition-colors duration-300 hover:bg-ink hover:text-ash-50 sm:-mx-3 sm:gap-4 sm:px-3 sm:py-4"
    >
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-full border border-ink/20 transition-colors duration-300 group-hover:border-white/25 sm:size-10",
          !keepIconColor && "text-ink group-hover:text-cobalt-300",
        )}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1 truncate text-[1rem] font-medium tracking-[-0.02em] sm:text-[clamp(1.1rem,1.6vw,1.35rem)]">{label}</span>
      {meta && <span className="hidden font-mono text-[11px] tracking-wider text-ash-500 sm:block">{meta}</span>}
      <ArrowUpRight
        width={18}
        height={18}
        className="shrink-0 text-ash-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ash-200"
      />
    </a>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative py-3 sm:py-5">
      <Sheet className="bg-paper text-ink">
        <div aria-hidden className="bg-paper-grid pointer-events-none absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute -bottom-56 -right-40 size-[760px] rounded-full bg-[radial-gradient(closest-side,rgb(61_99_255/0.14),transparent)]" />
        <div aria-hidden className="pointer-events-none absolute -left-48 -top-48 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(111_144_255/0.18),transparent)]" />

        <div className="section wrap">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
              <p className="label flex items-center gap-3 !text-ash-500">
                <span className="h-px w-8 bg-gradient-to-r from-ink to-transparent" />
                <span className="opacity-50">06 /</span>
                Contact
              </p>
              <p className="flex items-center gap-2.5 text-[14px] text-ash-700">
                <span className="relative grid size-2 place-items-center">
                  <span className="ping-soft absolute inset-0 rounded-full bg-ember-500" />
                  <span className="size-1.5 rounded-full bg-ember-500" />
                </span>
                {profile.seekingLong}
              </p>
            </div>
          </Reveal>

          <h2 className="display mt-6 text-[clamp(2.8rem,10vw,8.5rem)] text-ink">
            <SplitWords text="Let’s" inView />{" "}
            <SplitWords
              text="talk."
              inView
              delay={0.2}
              wordClassName={() => "serif-italic pr-[0.06em] text-[1.04em] text-ember-500"}
            />
          </h2>

          <div className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-16">
            <div className="flex min-w-0 flex-col gap-6">
              <Reveal>
                <p className="max-w-[30rem] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-snug text-ash-700">
                  Open to building SaaS products, founding engineering roles, and collaborating with ambitious teams. Send a message below or reach out on WhatsApp.
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <EmailPill />
              </Reveal>
              <Reveal delay={0.1} className="min-w-0">
                <ContactForm />
              </Reveal>
              <Reveal delay={0.14}>
                <p className="font-mono text-[12px] tracking-wide text-ash-600">
                  {profile.location} · <LiveClock timeZone={profile.timeZone} />
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="min-w-0">
              <ul className="divide-y divide-ink/15 border-y border-ink/15">
                <li>
                  <Row href={profile.cv} download label="Resume / CV" meta="PDF" icon={<Download width={17} height={17} />} />
                </li>
                {socials.map((s) => {
                  const Icon = socialIcon[s.id];
                  return (
                    <li key={s.id}>
                      <Row href={s.href} external label={s.label} icon={<Icon width={17} height={17} />} />
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </div>
      </Sheet>
    </section>
  );
}
