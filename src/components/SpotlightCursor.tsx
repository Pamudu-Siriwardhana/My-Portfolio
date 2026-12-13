"use client";

import { useEffect, useRef } from "react";

/**
 * Spotlight cursor: a soft light follows the mouse and reveals a hidden dot
 * grid behind the page, plus a small ring that replaces the arrow. The ring
 * grows over anything clickable and shrinks on press. Only for mouse/trackpad
 * users; touch devices and text fields keep the normal cursor.
 */
const CLICKABLE = "a, button, [role='button'], [role='tab'], summary, label, select, input[type='range'], input[type='checkbox'], [data-magnetic]";
const TEXT_FIELD = "input:not([type='range']):not([type='checkbox']), textarea, [contenteditable='true']";

export default function SpotlightCursor() {
  const gridRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const grid = gridRef.current;
    const ring = ringRef.current;
    if (!grid || !ring) return;
    const root = document.documentElement;
    root.classList.add("custom-cursor");

    let x = -500,
      y = -500,
      raf = 0;
    const render = () => {
      raf = 0;
      grid.style.setProperty("--cx", `${x}px`);
      grid.style.setProperty("--cy", `${y}px`);
      ring.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      const t = e.target as Element | null;
      const inField = !!t?.closest?.(TEXT_FIELD);
      ring.dataset.state = inField ? "hidden" : t?.closest?.(CLICKABLE) ? "hover" : "idle";
      grid.dataset.on = "true";
      ring.dataset.on = "true";
      if (!raf) raf = requestAnimationFrame(render);
    };
    const onLeave = () => {
      grid.dataset.on = "false";
      ring.dataset.on = "false";
    };
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div ref={gridRef} aria-hidden className="spotlight-grid" data-on="false" />
      <div ref={ringRef} aria-hidden className="spotlight-ring" data-on="false" data-state="idle" />
    </>
  );
}
