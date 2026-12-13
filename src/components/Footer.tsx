import Link from "next/link";
import { profile, socials } from "@/data/profile";
import { sections } from "@/lib/site";
import AsciiField from "./AsciiField";
import Reveal from "./Reveal";
import Starfield from "./Starfield";

const QUOTE = ["Turning data", "into decisions,", "one project at a time."];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative isolate overflow-hidden">
      <Starfield className="-z-10" />
      <div aria-hidden className="pointer-events-none absolute right-[14%] top-24 -z-10 size-24 rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.55),rgb(255_255_255/0.08)_45%,transparent_70%)] blur-sm" />

      <div className="frame">
        <div className="hr-cross" />

        {/* a handwritten line that writes itself in */}
        <Reveal bare as="p" className="write-on frame-pad pt-28 text-center font-hand text-[clamp(2rem,5vw,3.4rem)] leading-[1.15] text-fg md:pt-36">
          <span className="sr-only">{QUOTE.join(" ")}</span>
          {QUOTE.map((line, i) => (
            <span key={line} aria-hidden className="write-line" style={{ "--i": i } as React.CSSProperties}>
              {line}
            </span>
          ))}
        </Reveal>

        {/* rolling ASCII data terrain; move the cursor over it to make ripples */}
        <div className="relative mt-10 h-[260px] md:h-[340px]">
          <AsciiField />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--bg),transparent_25%,transparent_70%,var(--bg))]" />
        </div>

        <div className="frame-pad grid gap-12 pb-10 pt-10 md:grid-cols-[1fr_auto_auto] md:gap-20">
          <div>
            <p className="text-lg font-medium tracking-[-0.03em]">{profile.name}</p>
            <p className="mt-2 max-w-xs text-sm text-dim">
              {profile.title} · {profile.location}
            </p>
          </div>
          <nav aria-label="Footer">
            <h2 className="text-sm font-medium">Menu</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {sections.map((s) => (
                <li key={s.id}>
                  <Link href={`/#${s.id}`} className="link-draw hover:text-fg">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-sm font-medium">Elsewhere</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {socials.map((s) => (
                <li key={s.key}>
                  <a href={s.href} {...(s.key !== "email" && { target: "_blank", rel: "noopener noreferrer me" })} className="link-draw hover:text-fg">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="frame-pad pb-6 text-center text-xs text-dim">
          © {year} {profile.name}. Designed and built by {profile.firstName}.
        </p>
      </div>
      <p aria-hidden className="wordmark pointer-events-none -mb-[0.2em] select-none text-center text-[26vw] font-semibold leading-[0.8] tracking-[-0.07em]">
        {profile.firstName.toLowerCase()}
      </p>
    </footer>
  );
}
