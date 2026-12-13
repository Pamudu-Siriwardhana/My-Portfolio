"use client";

import Link from "next/link";
import { useState } from "react";
import { LuArrowRight, LuGlobe, LuMonitor } from "react-icons/lu";
import { projects } from "@/data/profile";
import ProjectVisual from "./ProjectVisual";

/** Mega-menu under "Work": a live preview card plus the project list. */
export default function WorkMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  const [hover, setHover] = useState(0);
  const p = projects[hover];

  return (
    <div
      id="work-menu"
      role="region"
      aria-label="Projects"
      className={`absolute left-0 top-full z-20 mt-2 hidden w-[600px] origin-top-left grid-cols-[230px_1fr] gap-2 rounded-3xl border border-line-strong bg-elev p-2 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)] transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:grid ${
        open ? "visible scale-100 opacity-100 blur-0" : "pointer-events-none invisible scale-95 opacity-0 blur-sm"
      }`}
    >
      <Link href={`/projects/${p.slug}`} onClick={onNavigate} className="group panel-2 flex flex-col rounded-2xl p-2" tabIndex={open ? 0 : -1}>
        <div key={p.slug} className="intro overflow-hidden rounded-xl" style={{ "--delay": "0ms", "--intro-offset": "0ms" } as React.CSSProperties}>
          <ProjectVisual project={p} sizes="230px" />
        </div>
        <p className="mt-3 px-1 text-sm font-medium leading-snug">
          {p.name}. <span className="text-muted">{p.subtitle}</span>
        </p>
        <p className="mt-auto flex justify-between px-1 pt-3 text-xs text-dim">
          <span>{p.context.split("·")[0].trim()}</span>
          <span>{p.date.split(" ").pop()}</span>
        </p>
      </Link>

      <div className="flex flex-col p-2">
        <p className="mono-label px-2">Projects</p>
        <ul className="mt-2 space-y-0.5">
          {projects.map((x, i) => {
            const Icon = x.categories.includes("Desktop App") ? LuMonitor : LuGlobe;
            return (
              <li key={x.slug}>
                <Link
                  href={`/projects/${x.slug}`}
                  onClick={onNavigate}
                  onPointerEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  tabIndex={open ? 0 : -1}
                  className={`flex items-center gap-3 rounded-xl px-2 py-2 transition-colors ${hover === i ? "bg-elev-3" : "hover:bg-elev-2"}`}
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-elev-2">
                    <Icon aria-hidden className="size-4 text-muted" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium">{x.name}</span>
                    <span className="block text-xs text-muted">
                      {x.categories.join(" · ")} · {x.ongoing ? "Ongoing" : x.date.split(" ").pop()}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-auto flex items-center justify-between border-t border-line px-2 pt-3">
          <span className="mono-label">{projects.length} projects</span>
          <Link href="/#work" onClick={onNavigate} tabIndex={open ? 0 : -1} className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted hover:text-fg">
            Browse all works <LuArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
