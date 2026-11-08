import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaLocationDot } from "react-icons/fa6";
import ProjectCard from "@/components/ProjectCard";
import { SkillIcon } from "@/components/icons";
import { ButtonLink, CvButton, SectionTitle, SocialLinks } from "@/components/ui";
import { certifications, profile, projects, skillGroups } from "@/data/profile";

export default function HomePage() {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const techSkills = skillGroups.slice(0, 2).flatMap((g) => g.skills);

  const stats = [
    { value: "2nd", label: "Year, BSc AI & Data Science" },
    { value: String(projects.length), label: projects.length === 1 ? "Project shipped" : "Projects shipped" },
    { value: String(certifications.length), label: "Certifications" },
    { value: "6h", label: "Hackathon build, team of 4" },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section className="grid items-center gap-12 md:grid-cols-[1.25fr_1fr] md:gap-10">
        <div className="animate-rise order-2 md:order-1">
          {profile.openToWork && (
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-ink-2/80 px-3.5 py-1.5 text-xs text-muted">
              <span className="animate-pulse-dot size-2 rounded-full bg-emerald-400" />
              Open to internship opportunities
            </p>
          )}
          <p className="font-mono text-sm text-accent-soft">Hi, I&apos;m</p>
          <h1 className="mt-2 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white md:text-7xl">
            <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="mt-5 text-xl font-medium text-fg md:text-2xl">{profile.title}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">{profile.tagline}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-dim">
            <FaLocationDot aria-hidden className="text-accent-soft" /> {profile.location}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/projects" variant="solid">
              View projects <FaArrowRight aria-hidden className="size-3" />
            </ButtonLink>
            <CvButton variant="ghost" />
          </div>
          <SocialLinks className="mt-8" />
        </div>

        <div className="animate-rise order-1 mx-auto w-full max-w-[290px] [animation-delay:120ms] md:order-2 md:max-w-none">
          <div className="relative">
            <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgb(59_108_246/0.35),transparent)] blur-2xl" />
            <div className="spot-card relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-ink-3">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(min-width: 768px) 600px, 420px"
                className="object-cover object-[50%_12%] scale-[1.35] origin-[50%_10%]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-soft">Currently</p>
                <p className="mt-1 text-sm text-white">Robert Gordon University · IIT Colombo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section aria-label="Highlights" className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-ink-2/95 p-6">
            <p className="font-display text-3xl font-semibold text-white">{s.value}</p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </section>

      {/* ── Skills strip ── */}
      <section className="mt-20">
        <SectionTitle
          aside={
            <Link href="/about" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-white">
              All skills <FaArrowRight aria-hidden className="size-3" />
            </Link>
          }
        >
          Tech I work with
        </SectionTitle>
        <ul className="flex flex-wrap gap-2.5">
          {techSkills.map((s) => (
            <li
              key={s.name}
              className="flex items-center gap-2 rounded-full border border-line bg-ink-2/80 px-3.5 py-2 text-sm text-fg transition-colors hover:border-accent/50"
            >
              <SkillIcon name={s.icon} className="size-4 text-accent-soft" />
              {s.name}
            </li>
          ))}
        </ul>
      </section>

      {/* ── Featured project ── */}
      <section className="mt-20">
        <SectionTitle
          aside={
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-white">
              All projects <FaArrowRight aria-hidden className="size-3" />
            </Link>
          }
        >
          Featured projects
        </SectionTitle>
        <div className="grid gap-6 md:grid-cols-2">
          {[featured, ...projects.filter((p) => p !== featured)].slice(0, 2).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="spot-card mt-20 overflow-hidden rounded-3xl border border-line bg-[linear-gradient(135deg,#0b1f4d_0%,#0a0f1c_60%)] p-8 md:p-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">Let&apos;s build something together.</h2>
            <p className="mt-2 max-w-lg text-muted">
              I&apos;m looking for internships and collaborations in AI, data science and software engineering.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="solid">
              Contact me <FaArrowRight aria-hidden className="size-3" />
            </ButtonLink>
            <CvButton variant="ghost" />
          </div>
        </div>
      </section>
    </>
  );
}
