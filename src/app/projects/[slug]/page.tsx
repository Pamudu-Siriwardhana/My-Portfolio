import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuDownload, LuGlobe, LuPlay } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { profile, projects } from "@/data/profile";
import OngoingBadge from "@/components/OngoingBadge";
import ProjectVisual from "@/components/ProjectVisual";
import Reveal from "@/components/Reveal";
import { JsonLd, projectJsonLd } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.name}: ${p.subtitle}`;
  return {
    title,
    description: p.summary,
    keywords: [p.name, ...p.stack, ...p.categories, profile.name],
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${p.slug}`,
      title,
      description: p.summary,
      authors: [profile.name],
      ...(p.image && { images: [{ url: p.image, width: 1280, height: 720, alt: `${p.name} screenshot` }] }),
    },
    twitter: { card: "summary_large_image", title, description: p.summary },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  const facts = [
    ["Date", p.date],
    ...(p.ongoing ? [["Status", "Ongoing"]] : []),
    ["Context", p.context],
    ...(p.team ? [["Team", p.team]] : []),
  ];

  return (
    <>
      <JsonLd data={projectJsonLd(p)} />
      <div aria-hidden className="progress-bar fixed inset-x-0 top-0 z-[60] h-0.5 bg-fg" />

      <article className="frame">
        <header className="frame-pad pb-14 pt-32 md:pt-40">
          <nav aria-label="Breadcrumb" className="intro text-sm text-muted">
            <Link href="/#work" className="group inline-flex items-center gap-2 hover:text-fg">
              <LuArrowLeft aria-hidden className="size-4 transition-transform duration-500 group-hover:-translate-x-1" /> All work
            </Link>
          </nav>
          <p className="intro mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-dim" style={{ "--delay": "100ms" } as React.CSSProperties}>
            {p.ongoing && <OngoingBadge className="text-fg" />}
            {p.categories.map((c) => (
              <span key={c}>#{c.replace(/\s/g, "")}</span>
            ))}
          </p>
          <h1 className="intro mt-3 text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]" style={{ "--delay": "150ms" } as React.CSSProperties}>
            {p.name}.
          </h1>
          <p className="intro mt-4 max-w-2xl text-[clamp(1.2rem,2.4vw,1.7rem)] font-medium leading-snug tracking-[-0.03em] text-muted" style={{ "--delay": "250ms" } as React.CSSProperties}>
            {p.subtitle}
          </p>
          <div className="intro mt-8 flex flex-wrap gap-3" style={{ "--delay": "350ms" } as React.CSSProperties}>
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-solid" data-magnetic>
                <SiGithub aria-hidden className="size-4" /> View code
                <LuArrowUpRight aria-hidden className="btn-arrow size-4" />
              </a>
            )}
            {p.download && (
              <a href={p.download} target="_blank" rel="noopener noreferrer" className="btn" data-magnetic>
                <LuDownload aria-hidden className="size-4" /> Download
                <LuArrowUpRight aria-hidden className="btn-arrow size-4" />
              </a>
            )}
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn" data-magnetic>
                <LuGlobe aria-hidden className="size-4" /> Visit site
                <LuArrowUpRight aria-hidden className="btn-arrow size-4" />
              </a>
            )}
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn" data-magnetic>
                <LuPlay aria-hidden className="size-4" /> Watch demo
                <LuArrowUpRight aria-hidden className="btn-arrow size-4" />
              </a>
            )}
          </div>
        </header>

        <Reveal scale className="frame-pad">
          <div className="group panel rounded-3xl p-3 md:p-4">
            <ProjectVisual project={p} priority sizes="(min-width: 1216px) 1080px, 100vw" />
          </div>
        </Reveal>

        <div className="frame-pad grid gap-12 py-20 md:grid-cols-[1fr_2fr] md:py-28">
          <Reveal as="dl" className="space-y-6 text-sm">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-dim">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
            <div>
              <dt className="text-dim">Stack</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-full bg-elev-2 px-2.5 py-1 text-xs text-muted">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </Reveal>

          <div>
            <Reveal as="h2" className="text-sm text-muted">
              Overview
            </Reveal>
            <Reveal delay={80} className="mt-4 space-y-4 text-xl leading-relaxed tracking-[-0.015em]">
              <p>{p.summary}</p>
              {p.description.map((d) => (
                <p key={d} className="text-base text-muted">
                  {d}
                </p>
              ))}
            </Reveal>

            <Reveal as="h2" className="mt-16 text-sm text-muted">
              {p.ongoing ? "What it will do" : "What it does"}
            </Reveal>
            <ol className="mt-4 border-t border-line">
              {p.highlights.map((h, i) => (
                <Reveal
                  as="li"
                  key={h}
                  delay={i * 60}
                  className="group flex gap-6 border-b border-line py-5 transition-colors duration-300 hover:bg-elev md:px-2"
                >
                  <span className="font-mono text-xs text-dim transition-colors group-hover:text-fg">{String(i + 1).padStart(2, "0")}</span>
                  <span className="leading-relaxed text-muted transition-colors group-hover:text-fg">{h}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        {p.youtubeId && (
          <section aria-labelledby="demo-title" className="frame-pad pb-24">
            <Reveal as="h2" id="demo-title" className="text-3xl font-semibold tracking-[-0.04em]">
              Demo
            </Reveal>
            <Reveal scale delay={100} className="mt-8 overflow-hidden panel rounded-3xl">
              <iframe
                className="aspect-video w-full"
                src={`https://www.youtube-nocookie.com/embed/${p.youtubeId}`}
                title={`${p.name} demo video`}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </Reveal>
          </section>
        )}

        {next.slug !== p.slug && (
          <Link href={`/projects/${next.slug}`} className="group block border-t border-line">
            <div className="frame-pad flex items-center justify-between gap-6 py-16 md:py-24">
              <div>
                <p className="text-sm text-muted">Next project</p>
                <p className="mt-2 text-[clamp(2rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.05em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
                  {next.name}
                </p>
              </div>
              <span className="grid size-14 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-500 group-hover:bg-fg group-hover:text-bg md:size-20">
                <LuArrowRight aria-hidden className="size-6 transition-transform duration-500 group-hover:-rotate-45" />
              </span>
            </div>
          </Link>
        )}
      </article>
    </>
  );
}
