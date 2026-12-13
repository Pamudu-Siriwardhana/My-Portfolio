"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through phrases letter by letter: each character blurs out in a
 * stagger, then the next phrase's characters blur in. All phrases stay in
 * the DOM as screen-reader text.
 */
export default function MorphText({ items, interval = 3400, paused = false }: { items: string[]; interval?: number; paused?: boolean }) {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"in" | "out">("in");

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // never freeze mid-exit (that would leave the headline invisible)
      if (phase === "out") {
        setI((n) => (n + 1) % items.length);
        setPhase("in");
      }
      return;
    }
    // "in": hold the phrase, then start exiting; "out": wait for the exit, then swap
    const outTime = 380 + items[i].length * 18;
    const t =
      phase === "in"
        ? setTimeout(() => setPhase("out"), interval)
        : setTimeout(() => {
            setI((n) => (n + 1) % items.length);
            setPhase("in");
          }, outTime);
    return () => clearTimeout(t);
  }, [i, items, interval, paused, phase]);

  const word = items[i];
  return (
    <>
      <span className="sr-only">{items.join(", ")}</span>
      <span aria-hidden key={`${i}-${phase}`} className="inline">
        {word.split(" ").map((w, wi, all) => {
          const offset = all.slice(0, wi).join(" ").length + (wi ? 1 : 0);
          return (
            <span key={wi} className="inline-block whitespace-nowrap">
              {[...w].map((ch, ci) => (
                <span
                  key={ci}
                  className={phase === "in" ? "char-in" : "char-out"}
                  style={{ "--ci": offset + ci } as React.CSSProperties}
                >
                  {ch}
                </span>
              ))}
              {wi < all.length - 1 && <span>&nbsp;</span>}
            </span>
          );
        })}
      </span>
    </>
  );
}
