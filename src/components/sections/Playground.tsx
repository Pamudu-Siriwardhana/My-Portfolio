"use client";

import { useEffect, useRef, useState } from "react";
import { LuCheck, LuMapPin, LuPrinter, LuRotateCcw, LuSparkles, LuX } from "react-icons/lu";
import Reveal from "../Reveal";

/**
 * Small, working recreations of features from FixIT and Malabe Spares Depot.
 * Each card plays when it scrolls into view and has a replay button.
 */
export default function Playground() {
  return (
    <section aria-labelledby="play-title" className="frame">
      <div className="frame-pad pb-24 md:pb-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="play-title" className="text-base text-muted">
            Pieces of my projects, working
          </h2>
          <p className="mono-label">Interactive recreations · tap to play</p>
        </Reveal>

        <Reveal scale delay={120} className="panel mt-6 rounded-[2rem] p-3 md:p-4">
          <div className="grid gap-3 md:grid-cols-6">
            <Demo className="md:col-span-2" project="Malabe Spares Depot" title="Point of sale">
              {(k) => <ReceiptPrinter key={k} />}
            </Demo>
            <Demo className="md:col-span-2" project="Malabe Spares Depot" title="Inventory">
              {(k) => <StockGauge key={k} />}
            </Demo>
            <Demo className="md:col-span-2" project="FixIT" title="AI profession match">
              {(k) => <ProblemMatcher key={k} />}
            </Demo>
            <Demo className="md:col-span-3" project="FixIT" title="Technicians nearby">
              {(k) => <TechnicianMap key={k} />}
            </Demo>
            <Demo className="md:col-span-3" project="FixIT" title="Fair bidding">
              {(k) => <FairBid key={k} />}
            </Demo>
            <Demo className="!min-h-0 md:col-span-6" project="Malabe Spares Depot" title="JUnit 5">
              {(k) => <TestRunner key={k} />}
            </Demo>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── shared bits ───────────────────────── */

function useInView<T extends HTMLElement>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function Demo({ project, title, className = "", children }: { project: string; title: string; className?: string; children: (k: number) => React.ReactNode }) {
  const [k, setK] = useState(0);
  return (
    <article className={`panel-2 group/demo relative flex min-h-[300px] flex-col overflow-hidden rounded-3xl p-5 ${className}`}>
      <header className="relative z-10 flex items-start justify-between gap-3">
        <div>
          <p className="mono-label">{project}</p>
          <h3 className="mt-1 text-sm font-medium">{title}</h3>
        </div>
        <button
          type="button"
          onClick={() => setK((n) => n + 1)}
          aria-label={`Replay ${title} demo`}
          className="grid size-8 place-items-center rounded-full bg-elev-3 text-muted transition-all duration-500 hover:-rotate-180 hover:text-fg active:scale-90"
        >
          <LuRotateCcw className="size-3.5" />
        </button>
      </header>
      <div className="relative mt-4 flex flex-1 flex-col">{children(k)}</div>
    </article>
  );
}

/* ───────────────────────── Malabe: receipt printer ───────────────────────── */

const ITEMS = [
  ["Brake shoe set", 2, 2400],
  ["Clutch cable", 1, 1250],
  ["Spark plug", 4, 550],
] as const;

function ReceiptPrinter() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [printed, setPrinted] = useState(false);
  const [printing, setPrinting] = useState(false);
  const subtotal = ITEMS.reduce((s, [, q, p]) => s + q * p, 0);
  const discount = Math.round(subtotal * 0.05);

  const print = async () => {
    if (printing) return;
    setPrinted(false);
    setPrinting(true);
    await wait(60);
    setPrinted(true);
    await wait(1600);
    setPrinting(false);
  };
  useEffect(() => {
    if (inView) print();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <div ref={ref} className="flex flex-1 flex-col items-center">
      {/* printer slot */}
      <div className="relative z-10 h-3 w-[78%] rounded-full bg-elev-3 shadow-[inset_0_2px_4px_rgb(0_0_0/0.6)]">
        <span className={`absolute right-3 top-1/2 size-1.5 -translate-y-1/2 rounded-full ${printing ? "animate-pulse bg-emerald-400" : "bg-dim"}`} />
      </div>
      <div className="relative -mt-1.5 h-[230px] w-[70%] overflow-hidden">
        <div
          className="mx-auto w-full rounded-b-md bg-[#f6f5f1] px-3.5 pb-4 pt-4 font-mono text-[9.5px] leading-relaxed text-neutral-800 shadow-[0_20px_30px_-15px_rgb(0_0_0/0.6)]"
          style={{ transform: printed ? "translateY(0)" : "translateY(-100%)", transition: printed ? "transform 1.6s steps(14)" : "none" }}
        >
          <p className="text-center font-bold tracking-widest">MALABE SPARES</p>
          <p className="text-center text-neutral-500">Order #0418 · POS 1</p>
          <div className="my-1.5 border-t border-dashed border-neutral-400" />
          {ITEMS.map(([n, q, p]) => (
            <p key={n} className="flex justify-between gap-2">
              <span className="truncate">
                {q} × {n}
              </span>
              <span>{(q * p).toLocaleString()}</span>
            </p>
          ))}
          <div className="my-1.5 border-t border-dashed border-neutral-400" />
          <p className="flex justify-between text-neutral-500">
            <span>Dealer discount 5%</span>
            <span>-{discount.toLocaleString()}</span>
          </p>
          <p className="flex justify-between font-bold">
            <span>TOTAL LKR</span>
            <span>{(subtotal - discount).toLocaleString()}</span>
          </p>
          <div className="mx-auto mt-2 h-5 w-3/4 bg-[repeating-linear-gradient(90deg,#222_0_1px,transparent_1px_3px,#222_3px_5px,transparent_5px_6px)]" />
        </div>
      </div>
      <button type="button" onClick={print} disabled={printing} className="btn btn-sm mt-auto disabled:opacity-50">
        <LuPrinter aria-hidden className="size-3.5" /> {printing ? "Printing…" : "Print receipt"}
      </button>
    </div>
  );
}

/* ───────────────────────── Malabe: stock gauge ───────────────────────── */

function StockGauge() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [level, setLevel] = useState(0);
  const [restocked, setRestocked] = useState(false);
  useEffect(() => {
    if (inView) setTimeout(() => setLevel(62), 200);
  }, [inView]);
  const low = restocked ? [] : ["Clutch cable", "Headlight bulb"];

  return (
    <div ref={ref} className="flex flex-1 flex-col">
      <div className="relative mx-auto size-40 overflow-hidden rounded-full bg-elev-3 shadow-[inset_0_2px_10px_rgb(0_0_0/0.5)]">
        {/* liquid */}
        <div className="absolute inset-x-0 bottom-0 transition-[height] duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ height: `${level}%` }}>
          <svg className="absolute -top-3 left-0 h-4 w-[200%] animate-[wave_3s_linear_infinite] text-fg/90" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden>
            <path fill="currentColor" d="M0 5 Q 12.5 0 25 5 T 50 5 T 75 5 T 100 5 T 125 5 T 150 5 T 175 5 T 200 5 V10 H0 Z" />
          </svg>
          <div className="size-full bg-fg/90" />
        </div>
        <div className="absolute inset-0 grid place-items-center mix-blend-difference">
          <div className="text-center text-white">
            <p className="text-3xl font-semibold tracking-[-0.04em]">{level}%</p>
            <p className="text-[10px] opacity-70">stock health</p>
          </div>
        </div>
      </div>
      <ul className="mt-4 space-y-1.5 text-xs">
        {low.map((n) => (
          <li key={n} className="flex items-center justify-between rounded-xl bg-elev-3 px-3 py-2">
            <span>{n}</span>
            <span className="text-amber-400">Low</span>
          </li>
        ))}
        {restocked && <li className="rounded-xl bg-elev-3 px-3 py-2 text-emerald-400">All parts above minimum</li>}
      </ul>
      <button
        type="button"
        disabled={restocked}
        onClick={() => {
          setRestocked(true);
          setLevel(94);
        }}
        className="btn btn-sm mt-auto self-center disabled:opacity-50"
      >
        {restocked ? "Restocked" : "Restock low items"}
      </button>
    </div>
  );
}

/* ───────────────────────── FixIT: AI profession match ───────────────────────── */

const PROBLEMS = [
  ["My ceiling fan sparks when I switch it on", "Electrician"],
  ["Water is leaking under the kitchen sink", "Plumber"],
  ["The wardrobe door hinge broke off", "Carpenter"],
] as const;

function ProblemMatcher() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [text, setText] = useState("");
  const [state, setState] = useState<"idle" | "typing" | "thinking" | "done">("idle");
  const [result, setResult] = useState("");
  const run = useRef(0);

  const play = async (idx: number) => {
    const id = ++run.current;
    const [problem, profession] = PROBLEMS[idx];
    setResult("");
    setState("typing");
    for (let i = 1; i <= problem.length; i++) {
      if (run.current !== id) return;
      setText(problem.slice(0, i));
      await wait(22);
    }
    setState("thinking");
    await wait(900);
    if (run.current !== id) return;
    setResult(profession);
    setState("done");
  };
  useEffect(() => {
    if (inView) play(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <div ref={ref} className="flex flex-1 flex-col gap-3">
      <div className="min-h-[72px] rounded-2xl bg-elev-3 px-3.5 py-3 text-sm">
        <p className="mono-label mb-1">Describe the problem</p>
        <p>
          {text}
          {state === "typing" && <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-fg" />}
        </p>
      </div>
      <div className="flex min-h-[52px] items-center gap-3 rounded-2xl px-1">
        <span className={`grid size-8 shrink-0 place-items-center rounded-full bg-fg text-bg transition-transform duration-500 ${state === "thinking" ? "animate-spin" : ""}`}>
          <LuSparkles className="size-4" />
        </span>
        {state === "thinking" && <span className="text-sm text-muted">Matching a profession…</span>}
        {state === "done" && (
          <p key={result} className="intro text-sm" style={{ "--delay": "0ms", "--intro-offset": "0ms" } as React.CSSProperties}>
            Suggested: <span className="font-semibold">{result}</span>
          </p>
        )}
      </div>
      <div className="mt-auto flex flex-wrap gap-1.5">
        {PROBLEMS.map(([, prof], i) => (
          <button key={prof} type="button" className="chip bg-elev-3" onClick={() => play(i)}>
            Try {prof.toLowerCase()} job
          </button>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── FixIT: technicians on a map ───────────────────────── */

const TECHS = [
  { x: 22, y: 30, p: "Electrician" },
  { x: 70, y: 22, p: "Plumber" },
  { x: 60, y: 68, p: "Electrician" },
  { x: 33, y: 74, p: "Carpenter" },
  { x: 82, y: 52, p: "Carpenter" },
  { x: 45, y: 18, p: "Plumber" },
  { x: 15, y: 58, p: "Electrician" },
];

function TechnicianMap() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [filter, setFilter] = useState("All");
  const [radius, setRadius] = useState(0);
  useEffect(() => {
    if (inView) setTimeout(() => setRadius(1), 150);
  }, [inView]);
  const shown = TECHS.map((t) => ({ ...t, on: inView && (filter === "All" || t.p === filter) }));
  const count = shown.filter((t) => t.on).length;

  return (
    <div ref={ref} className="flex flex-1 flex-col gap-3">
      <div className="relative h-52 overflow-hidden rounded-2xl bg-elev-3">
        <svg aria-hidden className="absolute inset-0 size-full text-fg/10" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[12, 38, 63, 88].map((y) => (
            <line key={`h${y}`} x1="0" x2="100" y1={y} y2={y + 6} stroke="currentColor" strokeWidth="2.2" />
          ))}
          {[18, 48, 76].map((x) => (
            <line key={`v${x}`} y1="0" y2="100" x1={x} x2={x - 8} stroke="currentColor" strokeWidth="2.2" />
          ))}
          <rect x="52" y="40" width="16" height="14" fill="currentColor" opacity=".6" />
        </svg>
        {/* search radius around "you" */}
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-fg/25 bg-fg/[0.04] transition-all duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ width: `${radius * 78}%`, aspectRatio: "1" }}
        />
        <span aria-label="You" className="pulse-dot absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400 ring-2 ring-[var(--bg-elev-3)]" />
        {shown.map((t, i) => (
          <span
            key={i}
            title={t.p}
            className="absolute -translate-x-1/2 -translate-y-full transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            style={{ left: `${t.x}%`, top: `${t.y}%`, opacity: t.on ? 1 : 0, transform: `translate(-50%, ${t.on ? "-100%" : "-60%"}) scale(${t.on ? 1 : 0.4})`, transitionDelay: `${i * 70}ms` }}
          >
            <LuMapPin className="size-6 fill-fg text-bg" />
          </span>
        ))}
        <p className="absolute bottom-2 right-3 font-mono text-[10px] text-muted">{count} verified nearby</p>
      </div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by profession">
        {["All", "Electrician", "Plumber", "Carpenter"].map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── FixIT: fair bidding ───────────────────────── */

const MIN = 1500,
  MAX = 25000;

function FairBid() {
  const [offer, setOffer] = useState(4000);
  const [phase, setPhase] = useState<"set" | "sent" | "counter" | "agreed">("set");
  const counter = Math.min(MAX, Math.round((offer * 1.25) / 50) * 50);
  const pct = (v: number) => ((v - MIN) / (MAX - MIN)) * 100;

  const send = async () => {
    setPhase("sent");
    await wait(900);
    setPhase("counter");
  };

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="rounded-2xl bg-elev-3 p-4">
        <div className="flex items-baseline justify-between">
          <p className="mono-label">Your offer · Electrician</p>
          <p className="text-2xl font-semibold tracking-[-0.04em]">LKR {offer.toLocaleString()}</p>
        </div>
        <div className="relative mt-4">
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={250}
            value={offer}
            disabled={phase !== "set"}
            onChange={(e) => setOffer(Number(e.target.value))}
            aria-label="Offer in rupees"
            className="range w-full"
            style={{ "--p": `${pct(offer)}%` } as React.CSSProperties}
          />
          <div className="mt-1 flex justify-between font-mono text-[10px] text-dim">
            <span>{MIN.toLocaleString()}</span>
            <span>Admin-set range</span>
            <span>{MAX.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="min-h-[64px] space-y-2 text-sm">
        {phase !== "set" && (
          <p className="intro ml-auto w-fit rounded-2xl rounded-br-md bg-fg px-3 py-2 text-bg" style={{ "--intro-offset": "0ms" } as React.CSSProperties}>
            Offer sent: LKR {offer.toLocaleString()}
          </p>
        )}
        {phase === "sent" && <p className="text-xs text-muted">Technician is typing…</p>}
        {(phase === "counter" || phase === "agreed") && (
          <p className="intro w-fit rounded-2xl rounded-bl-md bg-elev-3 px-3 py-2" style={{ "--intro-offset": "0ms" } as React.CSSProperties}>
            Counter-offer: LKR {counter.toLocaleString()}
          </p>
        )}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2">
        {phase === "set" && (
          <button type="button" className="btn btn-sm btn-solid" onClick={send}>
            Send offer
          </button>
        )}
        {phase === "counter" && (
          <>
            <button type="button" className="btn btn-sm btn-solid" onClick={() => setPhase("agreed")}>
              <LuCheck className="size-3.5" /> Accept
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setPhase("set")}>
              <LuX className="size-3.5" /> Revise
            </button>
          </>
        )}
        {phase === "agreed" && (
          <p className="intro inline-flex items-center gap-2 text-sm text-emerald-400" style={{ "--intro-offset": "0ms" } as React.CSSProperties}>
            <LuCheck className="size-4" /> Booked at LKR {counter.toLocaleString()} · 10% service charge applies
          </p>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────── Malabe: JUnit run ───────────────────────── */

const TESTS = [
  "Discount rules apply at checkout",
  "Parser reads mixed delimiters",
  "Parser normalises date formats",
  "Audit log records each sale",
  "Dealer lookup filters by area",
  "Stock drops after a sale",
];

function TestRunner() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);
  const run = async () => {
    if (running) return;
    setRunning(true);
    setDone(0);
    for (let i = 1; i <= TESTS.length; i++) {
      await wait(260 + (i % 3) * 120);
      setDone(i);
    }
    setRunning(false);
  };
  useEffect(() => {
    if (inView) run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <div ref={ref} className="grid flex-1 gap-4 md:grid-cols-[1fr_auto] md:items-end">
      <ul className="grid gap-1.5 font-mono text-xs sm:grid-cols-2">
        {TESTS.map((t, i) => {
          const ok = i < done;
          const active = i === done && running;
          return (
            <li key={t} className={`flex items-center gap-2.5 rounded-xl bg-elev-3 px-3 py-2 transition-colors ${ok ? "text-fg" : "text-dim"}`}>
              <span className={`grid size-4 place-items-center rounded-full ${ok ? "bg-emerald-400 text-black" : active ? "animate-pulse bg-fg/30" : "bg-fg/10"}`}>
                {ok && <LuCheck className="size-3" />}
              </span>
              {t}
            </li>
          );
        })}
      </ul>
      <div className="flex items-center gap-4 md:flex-col md:items-end">
        <p className="font-mono text-xs text-muted">
          <span className="text-2xl font-semibold tracking-[-0.04em] text-fg">
            {done}/{TESTS.length}
          </span>{" "}
          passed
        </p>
        <button type="button" onClick={run} disabled={running} className="btn btn-sm disabled:opacity-50">
          {running ? "Running…" : "Run tests"}
        </button>
      </div>
    </div>
  );
}
