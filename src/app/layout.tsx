import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SpotlightCursor from "@/components/SpotlightCursor";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: `${profile.name} · AI & Data Science Undergraduate`,
    template: `%s · ${profile.name}`,
  },
  description: `${profile.name}: ${profile.title} based in ${profile.location}. ${profile.tagline}`,
  authors: [{ name: profile.name }],
  openGraph: {
    title: profile.name,
    description: profile.tagline,
    type: "website",
    images: [profile.photo],
  },
};

export const viewport: Viewport = {
  themeColor: "#05070d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <SpotlightCursor />
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-accent px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 pt-12 md:px-8 md:pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
