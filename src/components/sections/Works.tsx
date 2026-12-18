"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LuArrowUpRight, LuDownload, LuGalleryVerticalEnd, LuGlobe, LuLayers, LuLayoutGrid, LuSparkles } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { projects } from "@/data/profile";
import DeckView from "../DeckView";
import OngoingBadge from "../OngoingBadge";
import OrbitIcon, { defaultWallpaper, wallpapers } from "../OrbitIcon";
import ProjectVisual from "../ProjectVisual";
import Reveal from "../Reveal";

type View = "showcase" | "grid" | "deck";

export default function Works() {
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState<View>("showcase");

  const filters = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => p.categories.forEach((c) => counts.set(c, (counts.get(c) ?? 0) + 1)));
    return [["All", projects.length] as const, ...counts.entries()];
  }, []);

  const shown = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="work" aria-labelledby="work-title" className="frame">
      <div className="hr-cross" />
      <div className="frame-pad pb-8 pt-20 md:pt-28">
        <Reveal as="h2" id="work-title" className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
          My Works.
        </Reveal>

        <Reveal delay={120} className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1 rounded-full bg-elev p-1">
            {filters.map(([name, count]) => (
              <button key={name} type="button" className="chip" aria-pressed={filter === name} onClick={() => setFilter(name)}>
                {name === "All" && <LuSparkles aria-hidden className="size-3.5" />}
                {name}
                <span className="text-[10px] text-dim">{count}</span>
              </button>
            ))}
          </div>
          <div role="group" aria-label="Layout" className="flex gap-1 self-start rounded-full bg-elev p-1">
            <button type="button" className="chip" aria-pressed={view === "showcase"} onClick={() => setView("showcase")}>
              <LuGalleryVerticalEnd aria-hidden className="size-3.5" /> Showcase
            </button>
            <button type="button" className="chip" aria-pressed={view === "grid"} onClick={() => setView("grid")}>
              <LuLayoutGrid aria-hidden className="size-3.5" /> Grid
            </button>
            <button type="button" className="chip" aria-pressed={view === "deck"} onClick={() => setView("deck")}>
              <LuLayers aria-hidden className="size-3.5" /> Deck
            </button>
          </div>
        </Reveal>
        <p className="sr-only" aria-live="polite">
          Showing {shown.length} of {projects.length} projects
        </p>
      </div>

      {view === "showcase" ? (
        <div key={`s-${filter}`} className="frame-pad space-y-28 pb-24 pt-10 md:space-y-36">
          {shown.map((p) => (
            <article key={p.slug} aria-labelledby={`p-${p.slug}`}>
              <Reveal>
                <h3 id={`p-${p.slug}`} className="max-w-2xl text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                  {p.name}. <span className="text-muted">{p.subtitle}.</span>
                </h3>
                <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-dim">
                  {p.ongoing && <OngoingBadge className="text-fg" />}
                  {p.categories.map((c) => (
                    <span key={c}>#{c.replace(/\s/g, "")}</span>
                  ))}
                </p>
              </Reveal>

              <div className="mt-8 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
                <Reveal scale className="group relative isolate flex flex-col gap-6 overflow-hidden rounded-3xl p-4 md:p-6">
                  <div aria-hidden className="absolute inset-0 -z-10 transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" style={{ background: wallpapers[p.slug] ?? defaultWallpaper }} />
                  <div aria-hidden className="grain-local absolute inset-0 -z-10 opacity-40" />
                  <Link href={`/projects/${p.slug}`} aria-label={`Open the ${p.name} case study`} className="block rounded-2xl shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                    <ProjectVisual project={p} />
                  </Link>
                  <div className="flex items-end justify-between gap-4 px-1 text-sm text-white">
                    <div>
                      <p className="font-medium">{p.name}</p>
                      <p className="text-white/65">{p.context}</p>
                    </div>
                    <p className="shrink-0 text-white/65">Year: {p.date.split(" ").pop()}</p>
                  </div>
                </Reveal>

                <Reveal scale delay={120} className="flex flex-col justify-between gap-8 panel rounded-3xl p-3 md:p-4">
                  <p className="panel-2 rounded-2xl p-5 text-lg leading-relaxed tracking-[-0.02em] md:p-6">{p.summary}</p>
                  <div className="space-y-5 px-2 pb-2 md:px-3">
                    {p.team && <p className="text-sm text-muted">{p.team}</p>}
                    <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                      {p.stack.slice(0, 6).map((s) => (
                        <li key={s} className="rounded-full bg-elev-2 px-2.5 py-1 text-xs text-muted">
                          {s}
                        </li>
                      ))}
                      {p.stack.length > 6 && <li className="px-1 py-1 text-xs text-dim">+{p.stack.length - 6}</li>}
                    </ul>
                    <div className="flex flex-wrap items-center gap-3">
                      <Link href={`/projects/${p.slug}`} className="btn btn-solid group/btn !pl-1.5" data-magnetic aria-label={`Learn more about ${p.name}`}>
                        <OrbitIcon className="size-8" />
                        Learn more
                      </Link>
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn" aria-label={`${p.name} source code on GitHub`}>
                          <SiGithub aria-hidden className="size-4" /> Code
                          <LuArrowUpRight aria-hidden className="btn-arrow size-3.5" />
                        </a>
                      )}
                      {p.download && (
                        <a href={p.download} target="_blank" rel="noopener noreferrer" className="btn" aria-label={`Download ${p.name}`}>
                          <LuDownload aria-hidden className="size-4" /> Download
                          <LuArrowUpRight aria-hidden className="btn-arrow size-3.5" />
                        </a>
                      )}
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn" aria-label={`Visit the live ${p.name}`}>
                          <LuGlobe aria-hidden className="size-4" /> Visit
                          <LuArrowUpRight aria-hidden className="btn-arrow size-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              </div>

              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {p.highlights.slice(0, 4).map((h, i) => (
                  <Reveal
                    as="li"
                    key={h}
                    delay={i * 90}
                    className="group panel rounded-2xl p-5 transition-colors duration-500 hover:bg-elev-2"
                  >
                    <span className="font-mono text-xs text-dim transition-colors group-hover:text-fg">0{i + 1}</span>
                    <p className="mt-6 text-sm leading-relaxed text-muted transition-colors group-hover:text-fg">{h}</p>
                  </Reveal>
                ))}
              </ul>
            </article>
          ))}
        </div>
      ) : view === "deck" ? (
        <div key={`d-${filter}`} className="frame-pad pb-24 pt-6">
          <DeckView projects={shown} />
        </div>
      ) : (
        <ul key={`g-${filter}`} className="frame-pad grid gap-4 pb-24 pt-10 md:grid-cols-2">
          {shown.map((p, i) => (
            <Reveal as="li" key={p.slug} scale delay={i * 120}>
              <Link
                href={`/projects/${p.slug}`}
                className="group block panel rounded-3xl p-3 transition-colors duration-500 hover:bg-elev-2 md:p-4"
              >
                <ProjectVisual project={p} sizes="(min-width: 768px) 560px, 100vw" />
                <div className="flex items-start justify-between gap-4 px-2 pb-2 pt-5">
                  <div>
                    <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xl font-semibold tracking-[-0.03em]">
                      {p.name}
                      {p.ongoing && <OngoingBadge className="tracking-normal" />}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{p.subtitle}</p>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-500 group-hover:rotate-45 group-hover:bg-fg group-hover:text-bg">
                    <LuArrowUpRight aria-hidden className="size-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      )}
    </section>
  );
}
