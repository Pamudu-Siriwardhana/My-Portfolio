"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * First-visit loading screen: a line-art isometric keyboard whose keys
 * "type" themselves while a mono counter runs to 100. Shown once per
 * browser session; skipped for reduced motion and when JS is off
 * (the inline head script decides by adding `has-loader` to <html>).
 */
const ROWS = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
  [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
  [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75],
  [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25],
];
const U = 15; // one key unit in px
const iso = (x: number, y: number, z = 0) => {
  // rotate the board ~30° into an isometric-ish view
  const px = (x - y * 0.55) * 0.92;
  const py = (x * 0.32 + y * 0.78) - z;
  return `${px.toFixed(1)},${py.toFixed(1)}`;
};

type Key = { x: number; y: number; w: number; id: number };

export const loaderSeenKey = "pamudu-loaded";

export default function Loader() {
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  const keys = useMemo(() => {
    const out: Key[] = [];
    let id = 0;
    ROWS.forEach((row, r) => {
      let x = 0;
      row.forEach((w) => {
        out.push({ x: x * U, y: r * U, w: w * U, id: id++ });
        x += w;
      });
    });
    return out;
  }, []);
  // a pseudo-random but stable typing order
  const order = useMemo(() => keys.map((k) => k.id).sort((a, b) => ((a * 7919) % 61) - ((b * 7919) % 61)), [keys]);

  useEffect(() => {
    if (!document.documentElement.classList.contains("has-loader")) return;
    setActive(true);
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const DURATION = 1300;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / DURATION);
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        try {
          sessionStorage.setItem(loaderSeenKey, "1");
        } catch {}
        setTimeout(() => {
          document.documentElement.style.overflow = "";
          setActive(false);
          // later client-side navigations shouldn't wait for a loader
          setTimeout(() => document.documentElement.classList.remove("has-loader"), 1500);
        }, 650);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (!active) return <div className="loader" aria-hidden />;

  const lit = new Set(order.slice(0, Math.round((progress / 100) * order.length)));
  const bw = 15 * U;
  const bh = 5 * U;

  return (
    <div
      role="progressbar"
      aria-label="Loading"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`loader fixed inset-0 z-[300] grid place-items-center bg-bg transition-[opacity,filter] duration-[650ms] ${
        leaving ? "pointer-events-none opacity-0 blur-md" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-10">
        <svg viewBox="-60 -20 300 170" className="w-[min(70vw,340px)] overflow-visible" fill="none" strokeLinejoin="round">
          {/* case: bottom outline, top outline, and the visible edges between them */}
          <g stroke="var(--fg)" strokeOpacity="0.22" strokeWidth="1">
            <polygon points={[iso(-6, -6, -8), iso(bw + 6, -6, -8), iso(bw + 6, bh + 6, -8), iso(-6, bh + 6, -8)].join(" ")} />
            <polygon points={[iso(-6, -6), iso(bw + 6, -6), iso(bw + 6, bh + 6), iso(-6, bh + 6)].join(" ")} fill="var(--bg)" />
            <polyline points={[iso(-6, bh + 6), iso(-6, bh + 6, -8)].join(" ")} />
            <polyline points={[iso(bw + 6, bh + 6), iso(bw + 6, bh + 6, -8)].join(" ")} />
            <polyline points={[iso(bw + 6, -6), iso(bw + 6, -6, -8)].join(" ")} />
          </g>
          {keys.map((k) => {
            const on = lit.has(k.id);
            const g = 1.6; // gap between keys
            const base = [iso(k.x + g, k.y + g), iso(k.x + k.w - g, k.y + g), iso(k.x + k.w - g, k.y + U - g), iso(k.x + g, k.y + U - g)];
            const z = on ? 1.5 : 4; // pressed keys sink
            const top = [
              iso(k.x + g + 1.5, k.y + g + 1, z),
              iso(k.x + k.w - g - 1.5, k.y + g + 1, z),
              iso(k.x + k.w - g - 1.5, k.y + U - g - 2, z),
              iso(k.x + g + 1.5, k.y + U - g - 2, z),
            ];
            return (
              <g key={k.id} stroke="var(--fg)" strokeWidth="0.8">
                <polygon points={base.join(" ")} strokeOpacity="0.2" />
                <polygon
                  points={top.join(" ")}
                  strokeOpacity={on ? 0.9 : 0.4}
                  fill={on ? "var(--fg)" : "var(--bg)"}
                  fillOpacity={on ? 0.85 : 1}
                  style={{ transition: "fill-opacity .25s, stroke-opacity .25s" }}
                />
              </g>
            );
          })}
        </svg>
        <div className="w-44">
          <div className="h-px w-full bg-line">
            <div className="h-px bg-fg transition-[width] duration-100" style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-3 flex justify-between font-mono text-[11px] text-muted">
            <span>Loading</span>
            <span>{String(progress).padStart(3, "0")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
