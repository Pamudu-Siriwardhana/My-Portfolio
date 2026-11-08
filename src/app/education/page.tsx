import type { Metadata } from "next";
import { FaArrowUpRightFromSquare, FaAward, FaGraduationCap } from "react-icons/fa6";
import { PageHeader, SectionTitle } from "@/components/ui";
import { certifications, education } from "@/data/profile";

export const metadata: Metadata = {
  title: "Education",
  description: "Education and certifications.",
};

export default function EducationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Education & certifications"
        title="Learning, on and off campus."
        intro="My degree in AI and Data Science, and the courses I take alongside it."
      />

      <section>
        <SectionTitle>Education</SectionTitle>
        <ol className="relative space-y-6 border-l border-line pl-8">
          {education.map((e, i) => (
            <li key={e.degree} className="animate-rise relative" style={{ animationDelay: `${i * 90}ms` }}>
              <span
                aria-hidden
                className={`absolute -left-[45px] top-6 grid size-[26px] place-items-center rounded-full border ${
                  e.current ? "border-accent bg-navy text-accent-soft shadow-[0_0_16px_-2px_rgb(59_108_246/0.8)]" : "border-line bg-ink-3 text-dim"
                }`}
              >
                <FaGraduationCap className="size-3" />
              </span>
              <div className="spot-card rounded-2xl border border-line bg-ink-2/80 p-6">
                <div className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">{e.degree}</h3>
                    <p className="mt-1 text-accent-soft">{e.institution}</p>
                  </div>
                  <p className="shrink-0 text-sm text-dim">{e.period}</p>
                </div>
                <ul className="mt-4 space-y-1.5 text-sm text-muted">
                  {e.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24">
        <SectionTitle aside={<span className="text-sm text-dim">{certifications.length} total</span>}>
          Licenses & certifications
        </SectionTitle>
        <ul className="grid gap-4 md:grid-cols-2">
          {certifications.map((c) => {
            const body = (
              <>
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-navy/60 text-accent-soft">
                    <FaAward aria-hidden className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium leading-snug text-white">{c.name}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {c.issuer} · <span className="text-dim">Issued {c.date}</span>
                    </p>
                    {c.credentialId && (
                      <p className="mt-1 font-mono text-[11px] tracking-wide text-dim">ID {c.credentialId}</p>
                    )}
                  </div>
                  {c.url && <FaArrowUpRightFromSquare aria-hidden className="mt-1 size-3.5 shrink-0 text-dim" />}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 pl-15">
                  {c.skills.map((s) => (
                    <span key={s} className="rounded-full bg-ink-3 px-2.5 py-1 text-xs text-muted">
                      {s}
                    </span>
                  ))}
                </div>
              </>
            );
            return (
              <li key={c.name} className="spot-card rounded-2xl border border-line bg-ink-2/80 transition-transform hover:-translate-y-0.5">
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="block p-6" aria-label={`${c.name}, show credential`}>
                    {body}
                  </a>
                ) : (
                  <div className="p-6">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
