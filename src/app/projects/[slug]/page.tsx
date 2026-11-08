import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaGithub, FaYoutube } from "react-icons/fa6";
import { SectionTitle, Tag } from "@/components/ui";
import { projects } from "@/data/profile";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.name, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article>
      <Link href="/projects" className="mb-10 inline-flex items-center gap-2 text-sm text-muted hover:text-white">
        <FaArrowLeft aria-hidden className="size-3" /> All projects
      </Link>

      <header className="animate-rise max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-soft">
          {project.context} · {project.date}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">
          <span className="text-gradient">{project.name}</span>
        </h1>
        <p className="mt-4 text-xl text-fg">{project.subtitle}</p>
        {project.team && <p className="mt-2 text-sm text-dim">{project.team}</p>}
        <div className="mt-7 flex flex-wrap gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-[#4d7bff]"
            >
              <FaGithub aria-hidden /> View code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2/60 px-5 py-2.5 text-sm font-medium text-fg hover:border-accent/60"
            >
              <FaYoutube aria-hidden /> Watch demo
            </a>
          )}
        </div>
      </header>

      <div className="animate-rise mt-12 overflow-hidden rounded-2xl border border-line bg-ink-3 [animation-delay:120ms]">
        {project.youtubeId ? (
          <div className="relative aspect-video">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}`}
              title={`${project.name} demo video`}
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 size-full"
            />
          </div>
        ) : project.image ? (
          <div className="relative aspect-video">
            <Image src={project.image} alt={`${project.name} screenshot`} fill sizes="(min-width: 1152px) 1088px, 100vw" className="object-cover" />
          </div>
        ) : null}
      </div>

      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_300px]">
        <div>
          <SectionTitle>Overview</SectionTitle>
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            {project.description.map((d) => (
              <p key={d.slice(0, 24)}>{d}</p>
            ))}
          </div>

          <div className="mt-12">
            <SectionTitle>Key features</SectionTitle>
            <ul className="space-y-3">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-muted">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span className="leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside>
          <div className="spot-card rounded-2xl border border-line bg-ink-2/80 p-6 md:sticky md:top-24">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent-soft">Built with</h2>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
