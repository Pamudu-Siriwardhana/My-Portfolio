"use client";

import { useEffect, useRef } from "react";

/**
 * A big sentence whose words light up one by one as you scroll through it.
 * Pure DOM writes in a rAF, no re-renders.
 */
export default function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => (s.style.opacity = "1"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top hits 85% of the viewport, 1 when its bottom reaches 45%
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.4)));
      const lit = p * spans.length;
      spans.forEach((s, i) => {
        const o = Math.min(1, Math.max(0, lit - i));
        s.style.opacity = String(0.16 + o * 0.84);
        s.style.filter = o < 1 ? `blur(${(1 - o) * 2}px)` : "";
      });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return (
    <section aria-label="Introduction" className="frame">
      <div className="frame-pad py-24 md:py-36">
        <p ref={ref} className="max-w-5xl text-[clamp(1.6rem,3.6vw,3rem)] font-medium leading-[1.15] tracking-[-0.035em]">
          {words.map((w, i) => (
            <span key={i} data-w className="transition-[opacity,filter] duration-200" style={{ opacity: 0.16 }}>
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
