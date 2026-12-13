"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuRepeat2 } from "react-icons/lu";
import type { Project } from "@/data/profile";
import OrbitIcon, { defaultWallpaper, wallpapers } from "./OrbitIcon";
import ProjectVisual from "./ProjectVisual";

/**
 * Projects as a stack of cards. The top card flips (front: visual, back:
 * details). Swipe/drag sideways or use the arrows to move through the deck.
 */
export default function DeckView({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [drag, setDrag] = useState(0);
  const startX = useRef<number | null>(null);
  const n = projects.length;

  const go = (dir: 1 | -1) => {
    setFlipped(false);
    setIndex((i) => (i + dir + n) % n);
  };

  const onDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
  };
  const onMove = (e: React.PointerEvent) => {
    if (startX.current !== null) setDrag(e.clientX - startX.current);
  };
  const onUp = () => {
    if (Math.abs(drag) > 80 && n > 1) go(drag < 0 ? 1 : -1);
    else if (Math.abs(drag) < 6) setFlipped((f) => !f);
    startX.current = null;
    setDrag(0);
  };

  if (!n) return null;

  return (
    <div className="flex flex-col items-center" onKeyDown={(e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    }}>
      <div className="relative h-[460px] w-full max-w-[380px] [perspective:1400px] md:h-[500px]">
        {projects.map((p, i) => {
          const pos = (i - index + n) % n; // 0 = top card
          const isTop = pos === 0;
          const depth = Math.min(pos, 3);
          return (
            <div
              key={p.slug}
              className="absolute inset-0 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                zIndex: n - pos,
                opacity: pos > 3 ? 0 : 1,
                transform: isTop
                  ? `translateX(${drag}px) rotate(${drag / 25}deg)`
                  : `translateY(${-depth * 30}px) scale(${1 - depth * 0.05}) rotate(${depth % 2 ? 4 : -4}deg)`,
                transition: isTop && drag ? "none" : undefined,
              }}
              aria-hidden={!isTop}
            >
              <div
                className="relative size-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] [transform-style:preserve-3d]"
                style={{ transform: isTop && flipped ? "rotateY(180deg)" : "none" }}
              >
                {/* front */}
                <div
                  onPointerDown={isTop ? onDown : undefined}
                  onPointerMove={isTop ? onMove : undefined}
                  onPointerUp={isTop ? onUp : undefined}
                  onPointerCancel={isTop ? onUp : undefined}
                  className="absolute inset-0 flex cursor-grab touch-pan-y select-none flex-col overflow-hidden rounded-[2rem] p-4 text-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] [backface-visibility:hidden] active:cursor-grabbing"
                  style={{ background: wallpapers[p.slug] ?? defaultWallpaper }}
                >
                  <div className="pointer-events-none mt-6">
                    <ProjectVisual project={p} sizes="380px" />
                  </div>
                  <div className="pointer-events-none mt-auto px-2 pb-2">
                    <p className="font-mono text-xs text-white/60">
                      {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                      {p.ongoing && " · Ongoing"}
                    </p>
                    <div className="mt-1 flex items-end justify-between">
                      <h3 className="text-3xl font-semibold tracking-[-0.04em]">{p.name}</h3>
                      <span className="text-sm text-white/60">{p.date.split(" ").pop()}</span>
                    </div>
                    <p className="mt-4 flex items-center justify-between text-xs text-white/60">
                      Front · tap to flip, drag to swipe
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-white">
                        <LuRepeat2 className="size-3.5" /> Flip
                      </span>
                    </p>
                  </div>
                </div>
                {/* back */}
                <div className="panel absolute inset-0 flex flex-col rounded-[2rem] p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <p className="mono-label">
                    {p.context}
                    {p.ongoing && " · Ongoing"}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">{p.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 8).map((s) => (
                      <li key={s} className="rounded-full bg-elev-2 px-2.5 py-1 text-xs text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    <Link href={`/projects/${p.slug}`} className="btn btn-solid group/btn !pl-1.5" tabIndex={isTop && flipped ? 0 : -1}>
                      <OrbitIcon className="size-8" /> Learn more
                    </Link>
                    <button type="button" className="btn" onClick={() => setFlipped(false)} tabIndex={isTop && flipped ? 0 : -1}>
                      <LuRepeat2 className="size-4" /> Back
                    </button>
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-sm self-center" tabIndex={isTop && flipped ? 0 : -1}>
                        Code <LuArrowUpRight className="btn-arrow size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex items-center gap-4">
        <button type="button" onClick={() => go(-1)} className="icon-btn !size-11" aria-label="Previous project" disabled={n < 2}>
          <LuArrowLeft className="size-4 no-spin" />
        </button>
        <div className="flex gap-1.5" role="tablist" aria-label="Projects">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={p.name}
              onClick={() => {
                setFlipped(false);
                setIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? "w-6 bg-fg" : "w-1.5 bg-dim hover:bg-muted"}`}
            />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} className="icon-btn !size-11" aria-label="Next project" disabled={n < 2}>
          <LuArrowRight className="size-4 no-spin" />
        </button>
      </div>
      <button type="button" onClick={() => setFlipped((f) => !f)} className="sr-only focus:not-sr-only focus:mt-4">
        {flipped ? "Show front of card" : "Show details of current project"}
      </button>
    </div>
  );
}
