"use client";

import { useEffect } from "react";

/**
 * Cursor effect "C": a soft navy-blue spotlight that follows the mouse,
 * plus a grid that is revealed only around the cursor.
 *
 * It writes --cursor-x / --cursor-y on <html>; the CSS in globals.css
 * (.bg-spotlight, .bg-grid-reveal) does the drawing. The light trails the
 * mouse slightly for a smooth feel. Turned off on touch screens and when
 * the visitor prefers reduced motion.
 */
export default function SpotlightCursor() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer) return;

    const root = document.documentElement;
    const target = { x: window.innerWidth / 2, y: -400 };
    const current = { ...target };
    let frame = 0;
    let started = false;

    const render = () => {
      const ease = reduceMotion ? 1 : 0.14;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      root.style.setProperty("--cursor-x", `${current.x.toFixed(1)}px`);
      root.style.setProperty("--cursor-y", `${current.y.toFixed(1)}px`);
      const done = Math.abs(target.x - current.x) < 0.3 && Math.abs(target.y - current.y) < 0.3;
      frame = done ? 0 : requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!started) {
        // first move: jump straight to the pointer instead of sliding in
        current.x = target.x;
        current.y = target.y;
        started = true;
      }
      root.style.setProperty("--spot-opacity", "1");
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onLeave = () => root.style.setProperty("--spot-opacity", "0");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    // Per-card glow: any element with .spot-card gets --x / --y relative to itself
    const onCardMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(".spot-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--y", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onCardMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("pointermove", onCardMove);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-ambient absolute inset-0" />
      <div className="bg-grid absolute inset-0" />
      <div className="bg-grid-reveal absolute inset-0" />
      <div className="bg-spotlight absolute inset-0" />
    </div>
  );
}
