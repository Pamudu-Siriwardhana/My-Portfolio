import type { Metadata } from "next";
import Image from "next/image";
import { FaArrowRight, FaLocationDot } from "react-icons/fa6";
import { SkillIcon } from "@/components/icons";
import { ButtonLink, CvButton, PageHeader, SectionTitle } from "@/components/ui";
import { activities, profile, skillGroups } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name}, skills and activities.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About me" title="Curious, hands-on, always learning." />

      <section className="grid gap-10 md:grid-cols-[280px_1fr] md:gap-14">
        <aside className="animate-rise [animation-delay:80ms]">
          <div className="spot-card relative aspect-square max-w-[260px] overflow-hidden rounded-3xl border border-line bg-ink-3 md:max-w-none">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="560px"
              className="origin-[50%_14%] scale-[1.9] object-cover object-[50%_10%]"
            />
          </div>
          <dl className="mt-6 space-y-3 text-sm">
            <div>
              <dt className="text-dim">Full name</dt>
              <dd className="mt-0.5 text-fg">{profile.fullName}</dd>
            </div>
            <div>
              <dt className="text-dim">Based in</dt>
              <dd className="mt-0.5 flex items-center gap-1.5 text-fg">
                <FaLocationDot aria-hidden className="text-accent-soft" /> {profile.location}
              </dd>
            </div>
          </dl>
          <CvButton className="mt-6" />
        </aside>

        <div className="animate-rise space-y-5 text-lg leading-relaxed text-muted [animation-delay:160ms]">
          {profile.bio.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className="pt-2">
            <ButtonLink href="/projects">
              See what I&apos;ve built <FaArrowRight aria-hidden className="size-3" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="mt-24">
        <SectionTitle>Skills</SectionTitle>
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="spot-card rounded-2xl border border-line bg-ink-2/80 p-6">
              <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-accent-soft">{group.title}</h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {group.skills.map((s) => (
                  <li
                    key={s.name}
                    className="group flex flex-col items-center gap-2.5 rounded-xl border border-line/70 bg-ink/60 px-2 py-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50"
                  >
                    <SkillIcon
                      name={s.icon}
                      className="size-7 text-muted transition-colors duration-200 group-hover:text-accent-soft"
                    />
                    <span className="text-xs leading-snug text-fg">{s.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <SectionTitle>Activities</SectionTitle>
        <ul className="grid gap-4 md:grid-cols-3">
          {activities.map((a) => (
            <li key={a.role} className="spot-card rounded-2xl border border-line bg-ink-2/80 p-6">
              <p className="font-medium text-white">{a.role}</p>
              <p className="mt-2 text-sm text-muted">{a.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
