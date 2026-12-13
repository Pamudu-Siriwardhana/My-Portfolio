"use client";

import { useEffect, useRef } from "react";
import { skillGroups } from "@/data/profile";
import { SkillIcon } from "../icons";
import Reveal from "../Reveal";

/**
 * Endless row of tech "bubbles" inside a panel. Bubbles near the cursor get
 * pushed away and swell slightly, then spring back, like objects in water.
 */
export default function TechMarquee() {
  const tech = skillGroups
    .filter((g) => g.title === "Languages" || g.title === "Tools & Frameworks")
    .flatMap((g) => g.skills)
    .filter((s, i, all) => all.findIndex((x) => x.icon === s.icon) === i);
  const sizes = [136, 104, 92, 120, 96, 144, 100, 116];
  const loop = [...tech, ...tech];
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bubbles = Array.from(panel.querySelectorAll<HTMLElement>("[data-bubble]"));
    const state = bubbles.map(() => ({ x: 0, y: 0, s: 1 }));
    let px = -9999,
      py = -9999,
      raf = 0,
      running = false;

    const step = () => {
      let moving = false;
      bubbles.forEach((b, i) => {
        const r = b.parentElement!.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = cx - px;
        const dy = cy - py;
        const dist = Math.hypot(dx, dy) || 1;
        const reach = 90 + r.width * 0.6;
        const f = Math.max(0, reach - dist) / reach;
        const tx = (dx / dist) * f * 46;
        const ty = (dy / dist) * f * 46;
        const ts = 1 + f * 0.12;
        const st = state[i];
        st.x += (tx - st.x) * 0.12;
        st.y += (ty - st.y) * 0.12;
        st.s += (ts - st.s) * 0.12;
        if (Math.abs(tx - st.x) > 0.1 || Math.abs(ty - st.y) > 0.1 || Math.abs(ts - st.s) > 0.001) moving = true;
        b.style.transform = `translate(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px) scale(${st.s.toFixed(3)})`;
      });
      if (moving || px > -9999) raf = requestAnimationFrame(step);
      else running = false;
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(step);
      }
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      kick();
    };
    const onLeave = () => {
      px = py = -9999;
      kick();
    };
    panel.addEventListener("pointermove", onMove);
    panel.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      panel.removeEventListener("pointermove", onMove);
      panel.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section aria-labelledby="tech-title" className="frame">
      <div className="hr-cross" />
      <div className="frame-pad py-14">
        <Reveal as="h2" id="tech-title" className="text-base text-muted">
          Building with
        </Reveal>
        <Reveal delay={150} className="mt-6">
          <div ref={panelRef} className="panel marquee overflow-hidden rounded-[2rem] py-10">
            <ul className="marquee-track items-center gap-6 px-3">
              {loop.map((s, i) => {
                // both copies must match exactly or the loop jumps when it restarts
                const k = i % tech.length;
                const size = sizes[k % sizes.length];
                return (
                  <li
                    key={`${s.name}-${i}`}
                    aria-hidden={i >= tech.length || undefined}
                    className="shrink-0"
                    style={{ width: size, height: size, animation: `bob ${5 + (k % 4)}s ease-in-out ${(k % 5) * -0.8}s infinite` }}
                    title={s.name}
                  >
                    <div
                      data-bubble
                      className="grid size-full place-items-center rounded-full bg-elev-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_20px_40px_-20px_rgb(0_0_0/0.7)] will-change-transform"
                    >
                      <SkillIcon name={s.icon} className="size-[40%] text-fg" />
                      <span className="sr-only">{s.name}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
