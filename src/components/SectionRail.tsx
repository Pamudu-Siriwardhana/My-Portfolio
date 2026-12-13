"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sections } from "@/lib/site";
import { useActiveSection } from "./useActiveSection";

/** Left-edge rail of ticks: the active section's tick is the longest. */
export default function SectionRail() {
  const active = useActiveSection();
  const pathname = usePathname();
  if (pathname !== "/") return null;
  const activeIndex = sections.findIndex((s) => s.id === active);

  return (
    <nav aria-label="Sections" className="fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <ul className="flex flex-col gap-1 py-2 pl-3">
        {sections.map(({ id, label }, i) => {
          const dist = Math.abs(i - activeIndex);
          const width = dist === 0 ? 48 : Math.max(10, 34 - dist * 8);
          return (
            <li key={id}>
              <Link href={`/#${id}`} aria-label={label} className="group flex h-4 items-center gap-3">
                <span
                  className={`block h-px transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:!w-12 group-hover:bg-fg ${
                    dist === 0 ? "bg-fg" : "bg-dim"
                  }`}
                  style={{ width }}
                />
                <span className="-translate-x-2 text-xs text-muted opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
