import Link from "next/link";
import type { ReactNode } from "react";
import { FaDownload } from "react-icons/fa6";
import { cv, socials } from "@/data/profile";
import { SocialIcon } from "./icons";

export function CvButton({ variant = "solid", className = "" }: { variant?: "solid" | "ghost"; className?: string }) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200";
  const styles =
    variant === "solid"
      ? "bg-accent text-white shadow-[0_0_0_1px_rgb(122_162_255/0.4),0_8px_30px_-8px_rgb(59_108_246/0.7)] hover:bg-[#4d7bff] hover:-translate-y-0.5"
      : "border border-line bg-ink-2/60 text-fg hover:border-accent/60 hover:text-white hover:-translate-y-0.5";
  return (
    <a href={cv.path} download={cv.downloadName} className={`${base} ${styles} ${className}`}>
      <FaDownload aria-hidden className="size-3.5" />
      Download CV
    </a>
  );
}

export function ButtonLink({ href, children, variant = "ghost" }: { href: string; children: ReactNode; variant?: "solid" | "ghost" }) {
  const styles =
    variant === "solid"
      ? "bg-accent text-white hover:bg-[#4d7bff] shadow-[0_8px_30px_-8px_rgb(59_108_246/0.7)]"
      : "border border-line bg-ink-2/60 text-fg hover:border-accent/60 hover:text-white";
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${styles}`}
    >
      {children}
    </Link>
  );
}

export function SocialLinks({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" }) {
  const box = size === "sm" ? "size-9" : "size-11";
  const icon = size === "sm" ? "size-4" : "size-[18px]";
  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {socials.map((s) => (
        <li key={s.key}>
          <a
            href={s.href}
            target={s.key === "email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
            className={`grid ${box} place-items-center rounded-full border border-line bg-ink-2/70 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-white hover:shadow-[0_0_20px_-4px_rgb(59_108_246/0.7)]`}
          >
            <SocialIcon name={s.key} className={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="animate-rise mb-12 max-w-3xl md:mb-16">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent-soft">{eyebrow}</p>
      <h1 className="font-display text-4xl font-semibold tracking-tight text-white md:text-6xl">
        <span className="text-gradient">{title}</span>
      </h1>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
    </header>
  );
}

export function SectionTitle({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="flex items-center gap-3 font-display text-xl font-semibold text-white md:text-2xl">
        <span aria-hidden className="h-5 w-1 rounded-full bg-accent" />
        {children}
      </h2>
      {aside}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-ink-2/80 px-2.5 py-1 text-xs text-muted">{children}</span>
  );
}
