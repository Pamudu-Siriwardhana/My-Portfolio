import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaGithub, FaYoutube } from "react-icons/fa6";
import type { Project } from "@/data/profile";
import { Tag } from "./ui";

function Cover({ project }: { project: Project }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.name} cover`}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }
  // Generated cover when no image is set
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_0%_0%,#132c6b_0%,#0b1f4d_40%,#05070d_100%)]">
      <div className="bg-grid absolute inset-0 opacity-70" />
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-soft">{project.context}</p>
        <p className="mt-1 font-display text-3xl font-semibold text-white">{project.name}</p>
      </div>
    </div>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="spot-card group flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-2/80">
      <Link href={`/projects/${project.slug}`} className="relative block aspect-video overflow-hidden border-b border-line" tabIndex={-1} aria-hidden>
        <Cover project={project} />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3 text-xs text-dim">
          <span>{project.context}</span>
          <span className="shrink-0">{project.date}</span>
        </div>
        <h3 className="mt-3 font-display text-xl font-semibold text-white">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-0">
            {project.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-accent-soft">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 6).map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
          {project.stack.length > 6 && <Tag>+{project.stack.length - 6}</Tag>}
        </div>
        <div className="relative z-10 mt-auto flex items-center gap-4 pt-6 text-sm">
          <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 font-medium text-white hover:text-accent-soft">
            Details <FaArrowRight aria-hidden className="size-3 transition-transform group-hover:translate-x-1" />
          </Link>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-white">
              <FaGithub aria-hidden /> Code
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-white">
              <FaYoutube aria-hidden /> Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
