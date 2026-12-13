"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Press-and-hold button: a fill sweeps across while you hold, and the label
 * swaps to "Keep holding". Let go early and it drains back. Keyboard and
 * screen-reader users activate it instantly with Enter/Space.
 */
export default function HoldButton({
  children,
  onComplete,
  onHoverChange,
  holdMs = 1100,
  className = "",
}: {
  children: React.ReactNode;
  onComplete: () => void;
  onHoverChange?: (hovered: boolean) => void;
  holdMs?: number;
  className?: string;
}) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [nudge, setNudge] = useState(false);
  const raf = useRef(0);
  const start = useRef(0);
  const from = useRef(0);
  const progressRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const animate = (dir: 1 | -1) => {
    cancelAnimationFrame(raf.current);
    start.current = performance.now();
    from.current = progressRef.current;
    const step = (t: number) => {
      const dt = (t - start.current) / (dir === 1 ? holdMs : holdMs * 0.4);
      const p = Math.min(1, Math.max(0, from.current + dir * dt));
      progressRef.current = p;
      setProgress(p);
      if (dir === 1 && p >= 1) {
        setHolding(false);
        onComplete();
        setTimeout(() => {
          progressRef.current = 0;
          setProgress(0);
        }, 500);
        return;
      }
      if ((dir === 1 && p < 1) || (dir === -1 && p > 0)) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  const down = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setHolding(true);
    animate(1);
  };
  const up = () => {
    if (!holding) return;
    setHolding(false);
    if (progressRef.current < 0.25) {
      setNudge(true);
      setTimeout(() => setNudge(false), 900);
    }
    animate(-1);
  };

  return (
    <>
    <button
      type="button"
      onPointerDown={down}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerEnter={() => onHoverChange?.(true)}
      onPointerLeave={() => {
        onHoverChange?.(false);
        up();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onComplete();
        }
      }}
      onContextMenu={(e) => e.preventDefault()}
      className={`btn select-none touch-none ${nudge ? "animate-[nudge_0.5s_ease]" : ""} ${className}`}
      aria-describedby="hold-hint"
    >
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 -z-10 bg-fg/90"
        style={{ width: `${progress * 100}%`, transition: holding ? "none" : "width .2s" }}
      />
      <span className="relative grid overflow-hidden">
        <span
          className={`col-start-1 row-start-1 transition-all duration-300 ${holding || nudge ? "-translate-y-full opacity-0" : ""}`}
          style={{ color: progress > 0.55 ? "var(--bg)" : undefined }}
        >
          {children}
        </span>
        <span
          aria-hidden
          className={`col-start-1 row-start-1 transition-all duration-300 ${holding || nudge ? "" : "translate-y-full opacity-0"}`}
          style={{ color: progress > 0.55 ? "var(--bg)" : undefined }}
        >
          Keep holding
        </span>
      </span>
    </button>
    <span id="hold-hint" className="sr-only">
      Press and hold, or press Enter
    </span>
    </>
  );
}
