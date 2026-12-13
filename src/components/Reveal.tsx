"use client";

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react";

/**
 * Fades + un-blurs its children in when they scroll into view.
 * One shared IntersectionObserver for the whole page.
 */
let observer: IntersectionObserver | null = null;
function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.shown = "true";
            observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
  }
  return observer;
}

type Props = {
  children?: ReactNode;
  as?: ElementType;
  delay?: number;
  scale?: boolean;
  className?: string;
  style?: CSSProperties;
  id?: string;
  /** Skip the fade/blur classes and only toggle data-shown (for custom effects). */
  bare?: boolean;
} & Record<string, unknown>;

export default function Reveal({ children, as: Tag = "div", delay = 0, scale, className = "", style, bare, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = getObserver();
    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);

  const cls = bare ? className : `reveal ${scale ? "reveal-scale" : ""} ${className}`;
  return (
    <Tag ref={ref} className={cls} style={{ ...style, "--delay": `${delay}ms` } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}
