"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LuChevronDown } from "react-icons/lu";
import { sections } from "@/lib/site";
import CvButton from "./CvButton";
import { sectionIcons } from "./icons";
import OrbitIcon from "./OrbitIcon";
import ThemeToggle from "./ThemeToggle";
import WorkMenu from "./WorkMenu";
import { useActiveSection, useScrolled } from "./useActiveSection";

/** Floating pill navigation. Icons only at the top; labels slide out once you scroll. */
export default function Nav() {
  const active = useActiveSection();
  const scrolled = useScrolled(120);
  const listRef = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const [menu, setMenu] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openMenu = () => {
    clearTimeout(closeTimer.current);
    if (window.matchMedia("(min-width: 1024px)").matches) setMenu(true);
  };
  const closeMenu = (delay = 180) => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(false), delay);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Slide the highlight pill under the active item
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const el = list.querySelector<HTMLElement>(`[data-id="${active}"]`);
      setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    measure();
    // labels animate open/closed, so re-measure while that happens
    const ro = new ResizeObserver(measure);
    list.querySelectorAll("a").forEach((a) => ro.observe(a));
    return () => ro.disconnect();
  }, [active, scrolled]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="flex items-start justify-center gap-2 px-3 pt-4 md:pt-6">
        <nav aria-label="Main" className="intro pointer-events-auto" style={{ "--delay": "100ms" } as React.CSSProperties}>
          <ul
            ref={listRef}
            className="relative flex items-center gap-0.5 rounded-full border border-line-strong bg-[var(--glass)] p-1 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.5)] backdrop-blur-xl"
          >
            {pill && (
              <li
                aria-hidden
                className="absolute top-1 bottom-1 rounded-full bg-elev-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ left: pill.left, width: pill.width }}
              />
            )}
            {sections.map(({ id, label }) => {
              const Icon = sectionIcons[id];
              const isActive = active === id;
              return (
                <li
                  key={id}
                  {...(id === "work" && {
                    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && openMenu(),
                    onPointerLeave: () => closeMenu(),
                    onFocus: openMenu,
                    onBlur: (e: React.FocusEvent) => !e.currentTarget.contains(e.relatedTarget as Node) && closeMenu(0),
                  })}
                >
                  <Link
                    href={`/#${id}`}
                    data-id={id}
                    aria-current={isActive ? "true" : undefined}
                    aria-label={label}
                    {...(id === "work" && { "aria-controls": "work-menu", "aria-expanded": menu })}
                    className={`group relative z-10 flex h-9 items-center rounded-full px-2.5 text-sm transition-colors duration-300 md:h-10 md:px-3 ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    <Icon aria-hidden className="size-4 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-active:scale-90" />
                    <span
                      className={`hidden overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:inline-block ${
                        scrolled ? "ml-1.5 max-w-32 opacity-100" : "ml-0 max-w-0 opacity-0"
                      }`}
                    >
                      {label}
                    </span>
                    {id === "work" && (
                      <LuChevronDown
                        aria-hidden
                        className={`hidden size-3 transition-all duration-300 lg:block ${scrolled ? "ml-1 opacity-60" : "w-0 opacity-0"} ${menu ? "rotate-180" : ""}`}
                      />
                    )}
                  </Link>
                  {id === "work" && <WorkMenu open={menu} onNavigate={() => setMenu(false)} />}
                </li>
              );
            })}
          </ul>
        </nav>

        <CvButton
          magnetic
          className="btn btn-solid group/btn intro pointer-events-auto !h-[46px] !gap-2.5 !pl-1.5 !pr-2.5 sm:!h-[50px] sm:!pr-5"
          style={{ "--delay": "250ms" } as React.CSSProperties}
        >
          <OrbitIcon className="size-9 sm:size-10" />
          <span className="max-sm:sr-only">My CV</span>
        </CvButton>
      </div>

      <ThemeToggle className="intro pointer-events-auto fixed bottom-5 right-5 md:bottom-auto md:right-6 md:top-6" />
    </header>
  );
}
