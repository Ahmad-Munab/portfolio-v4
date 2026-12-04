import { NextResponse } from "next/server";
import { profile } from "@/content/data";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s\-()]{6,20}$/;

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Email service is not configured (missing RESEND_API_KEY)." },
      { status: 500 },
    );
  }

  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contact = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 120) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  const isEmail = EMAIL_RE.test(contact);
  const isPhone = PHONE_RE.test(contact);
  if ((!isEmail && !isPhone) || contact.length > 200) {
    return NextResponse.json({ error: "Please enter a valid email or WhatsApp number." }, { status: 400 });
  }
  if (!message || message.length > 4000) {
    return NextResponse.json({ error: "Please enter a message." }, { status: 400 });
  }

  const from = process.env.RESEND_FROM_EMAIL || "Contact Form | Portfolio-v4 <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [profile.email],
      ...(isEmail ? { reply_to: contact } : {}),
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail / WhatsApp: ${contact}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error("[contact] Resend error:", res.status, errText);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or email directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
