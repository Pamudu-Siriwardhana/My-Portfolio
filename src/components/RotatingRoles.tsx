"use client";

import { useEffect, useState } from "react";

/** Cycles through roles with a blur-in / blur-out. All roles stay in the DOM for SEO and screen readers. */
export default function RotatingRoles({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t2: ReturnType<typeof setTimeout>;
    const t = setInterval(() => {
      setOut(true);
      t2 = setTimeout(() => {
        setI((n) => (n + 1) % roles.length);
        setOut(false);
      }, 550);
    }, 3200);
    return () => {
      clearInterval(t);
      clearTimeout(t2);
    };
  }, [roles.length]);

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden className="block min-h-[2.1em]">
        <span key={i} className={`role-word ${out ? "is-out" : ""}`}>
          {roles[i]}
        </span>
      </span>
    </>
  );
}
