"use client";

import { useEffect, useRef } from "react";

/**
 * A rolling "data terrain" drawn with characters: a 3D wave surface seen in
 * perspective, where each cell's height picks a glyph (· : - = + * # %) and
 * peaks flip to 0/1. The cursor drops a ripple into the surface.
 */
const RAMP = " .·:-=+*#%";

export default function AsciiField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0,
      h = 0,
      raf = 0,
      visible = false,
      t = 0;
    const ripple = { x: 0.5, y: 0.5, age: 99 };
    const CELL = 11;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `10px ui-monospace, "Geist Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
    };

    const draw = () => {
      const fg = getComputedStyle(document.documentElement).getPropertyValue("--fg").trim() || "#fafafa";
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = fg;
      const cols = Math.ceil(w / CELL) + 2;
      const rows = 26;
      for (let r = 0; r < rows; r++) {
        const depth = r / rows; // 0 far, 1 near
        const persp = 0.35 + depth * 0.65;
        const rowY = h * 0.08 + Math.pow(depth, 1.35) * h * 0.86;
        const spacing = CELL * persp * 1.25;
        const count = Math.ceil(w / spacing) + 2;
        for (let c = 0; c < Math.min(count, cols * 2); c++) {
          const x = (c - count / 2) * spacing + w / 2;
          const u = x / w;
          // layered waves + a travelling swell
          let z =
            Math.sin(u * 7 + t * 0.9 + depth * 3) * 0.45 +
            Math.sin(u * 13 - t * 0.6 + depth * 7) * 0.25 +
            Math.cos(depth * 9 - t * 0.8 + u * 2) * 0.3;
          // cursor ripple
          if (ripple.age < 6) {
            const d = Math.hypot(u - ripple.x, depth - ripple.y);
            z += Math.sin(d * 40 - ripple.age * 9) * Math.max(0, 1 - ripple.age / 6) * Math.max(0, 1 - d * 3) * 0.9;
          }
          const n = (z + 1) / 2; // 0..1
          const y = rowY - z * 22 * persp;
          let ch = RAMP[Math.max(0, Math.min(RAMP.length - 1, Math.floor(n * RAMP.length)))];
          if (n > 0.9) ch = (c + r) % 2 ? "1" : "0";
          if (ch === " ") continue;
          ctx.globalAlpha = (0.12 + n * 0.75) * (0.25 + depth * 0.75);
          ctx.font = `${Math.round(7 + persp * 5)}px ui-monospace, monospace`;
          ctx.fillText(ch, x, y);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      t += 0.016;
      ripple.age += 0.016;
      draw();
      if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    resize();
    draw();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) loop();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      if (ripple.age > 0.6 || Math.hypot(nx - ripple.x, ny - ripple.y) > 0.15) {
        ripple.x = nx;
        ripple.y = ny;
        ripple.age = 0;
      }
    };
    canvas.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`block h-full w-full ${className}`} />;
}
