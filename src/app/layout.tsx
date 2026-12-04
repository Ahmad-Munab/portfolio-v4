import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers/Providers";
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

const title = "Ahmad Munab — Founder @AscendraLabs | Co-founder @ZenDevz";
const description =
  "16 y/o Software Engineer and SaaS Founder. Building modern solutions with brilliant young minds. 3+ years of experience across JavaScript and Python ecosystems.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description,
  applicationName: "Ahmad Munab",
  authors: [{ name: profile.name, url: profile.site }],
  creator: profile.name,
  keywords: [
    "Ahmad Munab",
    "Software Engineer",
    "Full-Stack Developer",
    "SaaS Builder",
    "Next.js",
    "TypeScript",
    "Python",
    "AI Enthusiast",
    "AscendraLabs",
    "ZenDevz",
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
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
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
  jobTitle: "Founder @AscendraLabs | Co-founder @ZenDevz",
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "Bangladesh" },
  knowsAbout: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python", "FastAPI", "MongoDB", "PostgreSQL", "AI/ML", "SaaS Development"],
  knowsLanguage: ["Bengali", "English"],
  sameAs: socials.map((s) => s.href),
};

const personLd = { "@context": "https://schema.org", "@graph": [person] };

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
      </body>
    </html>
  );
}
