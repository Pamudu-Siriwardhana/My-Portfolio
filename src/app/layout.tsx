import type { Metadata, Viewport } from "next";
import { Caveat, Geist_Mono, TikTok_Sans } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SectionRail from "@/components/SectionRail";
import ButtonFx from "@/components/ButtonFx";
import Loader from "@/components/Loader";
import SpotlightCursor from "@/components/SpotlightCursor";
import { themeScript } from "@/components/ThemeToggle";
import { profile, siteUrl, socials } from "@/data/profile";
import { seo } from "@/lib/seo";
import "./globals.css";

const sans = TikTok_Sans({ subsets: ["latin"], variable: "--font-sans-face", display: "swap", adjustFontFallback: false, fallback: ["ui-sans-serif", "system-ui", "sans-serif"] });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap", weight: ["500"] });

const xHandle = socials.find((s) => s.key === "x")?.handle;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: `%s · ${profile.name}` },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  category: "portfolio",
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
  openGraph: {
    type: "profile",
    firstName: profile.firstName,
    lastName: profile.lastName,
    url: "/",
    siteName: profile.name,
    title: seo.title,
    description: seo.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    creator: xHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${geistMono.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <Loader />
        <a
          href="#main"
          className="sr-only z-[200] rounded-full bg-fg px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Nav />
        <SectionRail />
        <main id="main">{children}</main>
        <Footer />
        <ButtonFx />
        <SpotlightCursor />
        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
