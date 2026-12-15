"use client";

import { useEffect, useState } from "react";

const ZONE = "Asia/Colombo";

/** Live local time in Sri Lanka, with a small analog clock. Renders a placeholder until mounted so server and client match. */
export default function LocalTime() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const parts = now
    ? Object.fromEntries(
        new Intl.DateTimeFormat("en-GB", { timeZone: ZONE, hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" })
          .formatToParts(now)
          .map((p) => [p.type, p.value]),
      )
    : null;
  const h = parts ? Number(parts.hour) : 10;
  const m = parts ? Number(parts.minute) : 10;
  const s = parts ? Number(parts.second) : 0;
  const label = now
    ? new Intl.DateTimeFormat("en-US", { timeZone: ZONE, hour: "numeric", minute: "2-digit" }).format(now)
    : "--:--";
  const [time, ampm] = label.split(" ");

  return (
    <>
      <span className="flex items-center justify-between gap-2 text-sm text-muted">
        Local time
        <svg viewBox="0 0 24 24" aria-hidden className="size-8 shrink-0">
          <circle cx="12" cy="12" r="11" fill="none" stroke="var(--dim)" strokeWidth="1" />
          {[0, 90, 180, 270].map((d) => (
            <path key={d} d="M12 2.2 V3.6" stroke="var(--muted)" strokeWidth="1" strokeLinecap="round" style={{ transform: `rotate(${d}deg)`, transformOrigin: "12px 12px" }} />
          ))}
          <g stroke="var(--fg)" strokeLinecap="round">
            <path d="M12 12 V7.5" strokeWidth="1.6" style={{ transform: `rotate(${(h % 12) * 30 + m / 2}deg)`, transformOrigin: "12px 12px" }} />
            <path d="M12 12 V5" strokeWidth="1.1" style={{ transform: `rotate(${m * 6}deg)`, transformOrigin: "12px 12px" }} />
          </g>
          <path d="M12 12 V3.5" stroke="var(--dim)" strokeWidth="0.75" strokeLinecap="round" style={{ transform: `rotate(${s * 6}deg)`, transformOrigin: "12px 12px" }} />
          <circle cx="12" cy="12" r="1.3" fill="var(--fg)" />
        </svg>
      </span>
      <span>
        <span className="block text-3xl font-semibold tabular-nums tracking-[-0.04em]">
          {time}
          {ampm && <span className="ml-1.5 text-base font-medium tracking-normal text-muted">{ampm}</span>}
        </span>
        <span className="mt-1 block text-xs text-dim">Sri Lanka · GMT+5:30</span>
      </span>
    </>
  );
}
