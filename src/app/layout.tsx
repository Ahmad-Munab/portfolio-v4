import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers/Providers";
import { Analytics } from "@vercel/analytics/next";
import { papers, profile, socials } from "@/content/data";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const title = "Ahmad Munab — Founder · Software Engineer · Debater";
const description =
  "17 y/o Founder of BengalLaunch, Software Engineer & Debater. Class 10 SSC Candidate serving 1,100+ users, 30K+ page views, and 20+ global clients.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.site }],
  creator: profile.name,
  publisher: profile.name,
  keywords: [
    "Ahmad Munab",
    "BengalLaunch",
    "Software Engineer",
    "Full-Stack Developer",
    "SaaS Builder",
    "Debater",
    "Next.js",
    "TypeScript",
    "Python",
    "AscendraLabs",
    "ZenDevz",
    "Tanzimul Ummah Alim Madrasah",
    "Bangladesh",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.site,
    siteName: profile.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@ahmadmunab",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const person = {
  "@type": "Person",
  "@id": `${profile.site}/#person`,
  name: profile.name,
  url: profile.site,
  image: `${profile.site}/Picture.jpeg`,
  jobTitle: "Student · Founder · Software Engineer · Debater",
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "Bangladesh" },
  knowsAbout: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python", "FastAPI", "MongoDB", "PostgreSQL", "AI/ML", "SaaS Development"],
  knowsLanguage: ["Bengali", "English"],
  sameAs: socials.map((s) => s.href),
};

const website = {
  "@type": "WebSite",
  "@id": `${profile.site}/#website`,
  url: profile.site,
  name: profile.name,
  description,
  publisher: { "@id": `${profile.site}/#person` },
};

const personLd = { "@context": "https://schema.org", "@graph": [person, website] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <body className="min-h-screen font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, "\\u003c") }}
        />
        <noscript>
          <style>{`#loader{display:none!important}.reveal,#top *,.sheet,h1 [style],h2 [style],[style*="opacity:0"],[style*="opacity: 0"],[style*="scaleX(0)"],[style*="scaleY(0)"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
