"use client";

import { useEffect } from "react";

/**
 * Page-wide button micro-interactions, wired with event delegation so every
 * `.btn` gets them without being a client component:
 *  - the hover fill grows from the exact point the pointer entered
 *  - `.btn[data-magnetic]` leans toward the pointer and springs back
 */
export default function ButtonFx() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;

    const setOrigin = (btn: HTMLElement, e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty("--mx", `${e.clientX - r.left}px`);
      btn.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    const onOver = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".btn");
      if (!btn || btn.contains(e.relatedTarget as Node)) return;
      setOrigin(btn, e);
    };

    const onOut = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".btn");
      if (!btn || btn.contains(e.relatedTarget as Node)) return;
      setOrigin(btn, e);
      if (btn.dataset.magnetic !== undefined) btn.style.transform = "";
    };

    const onMove = (e: PointerEvent) => {
      if (reduced) return;
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".btn[data-magnetic]");
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.3;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    };

    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
