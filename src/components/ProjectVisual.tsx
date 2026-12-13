import Image from "next/image";
import type { Project } from "@/data/profile";

/**
 * The picture for a project card. Uses the project's screenshot if it has one;
 * Malabe Spares Depot (a POS system) gets a small receipt drawn in CSS, and the
 * nutrition project (still being built) gets an illustrated food label.
 */
export default function ProjectVisual({ project, priority = false, sizes }: { project: Project; priority?: boolean; sizes?: string }) {
  if (project.image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden panel-2 rounded-2xl">
        <Image
          src={project.image}
          alt={`${project.name} screenshot: ${project.subtitle}`}
          fill
          priority={priority}
          sizes={sizes ?? "(min-width: 1024px) 560px, 100vw"}
          className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  if (project.slug === "malabe-spares-depot") return <ReceiptMock />;
  if (project.slug === "nutrition-analysis") return <NutritionMock />;

  return (
    <div className="grid aspect-[16/10] w-full place-items-center panel-2 rounded-2xl">
      <span className="text-5xl font-semibold tracking-[-0.05em] text-dim">{project.name}</span>
    </div>
  );
}

function ReceiptMock() {
  const rows = [
    ["2 × Brake shoe set", "4,800.00"],
    ["1 × Clutch cable", "1,250.00"],
    ["4 × Spark plug", "2,200.00"],
    ["1 × Headlight bulb", "650.00"],
  ];
  return (
    <div
      role="img"
      aria-label="Illustration of a point-of-sale receipt from the Malabe Spares Depot system"
      className="relative grid aspect-[16/10] w-full place-items-center overflow-hidden rounded-2xl border border-line bg-[radial-gradient(circle_at_30%_20%,var(--bg-elev-3),var(--bg-elev-2)_60%)]"
    >
      <div className="w-[min(62%,250px)] translate-y-3 rounded-t-md bg-[#f6f5f1] px-4 pb-6 pt-4 font-mono text-[9px] leading-relaxed text-neutral-800 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 sm:text-[10px]">
        <p className="text-center text-[11px] font-bold tracking-widest sm:text-xs">MALABE SPARES</p>
        <p className="text-center text-neutral-500">Tuk-tuk &amp; three-wheeler parts</p>
        <div className="my-2 border-t border-dashed border-neutral-400" />
        {rows.map(([a, b]) => (
          <p key={a} className="flex justify-between gap-2">
            <span className="truncate">{a}</span>
            <span>{b}</span>
          </p>
        ))}
        <div className="my-2 border-t border-dashed border-neutral-400" />
        <p className="flex justify-between text-neutral-500">
          <span>Dealer discount</span>
          <span>-445.00</span>
        </p>
        <p className="flex justify-between font-bold">
          <span>TOTAL (LKR)</span>
          <span>8,455.00</span>
        </p>
        <div className="mx-auto mt-3 h-6 w-3/4 bg-[repeating-linear-gradient(90deg,#222_0_1px,transparent_1px_3px,#222_3px_5px,transparent_5px_6px)]" />
      </div>
    </div>
  );
}

/** SVG so it scales cleanly from the nav menu thumbnail up to the project page. */
function NutritionMock() {
  const rows: [string, number, string][] = [
    ["Sugar", 150, "#d9534a"],
    ["Salt", 104, "#e0a03a"],
    ["Saturated fat", 82, "#e0a03a"],
    ["Fibre", 48, "#4f9d5a"],
    ["Protein", 122, "#4f9d5a"],
  ];
  const ease = "transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)]";
  return (
    <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-[radial-gradient(circle_at_30%_20%,var(--bg-elev-3),var(--bg-elev-2)_60%)]">
      <svg
        viewBox="0 0 640 400"
        role="img"
        aria-label="Illustration of a food label being turned into a health risk level and a healthier alternative"
        className="size-full"
        fontFamily="inherit"
      >
        <g className={`${ease} group-hover:-translate-y-2`}>
          <g transform="rotate(-4 200 215)">
            <rect x="76" y="48" width="250" height="330" rx="10" fill="#f6f5f1" />
            <text x="98" y="92" fontSize="28" fontWeight="700" letterSpacing="-1" fill="#1c1c1c">
              Nutrition facts
            </text>
            <rect x="98" y="106" width="206" height="8" fill="#1c1c1c" />
            {rows.map(([label, w, colour], i) => (
              <g key={label} transform={`translate(98 ${140 + i * 46})`}>
                <text fontSize="15" fontWeight="500" fill="#3a3a3a">
                  {label}
                </text>
                <rect y="9" width="206" height="8" rx="4" fill="#dedcd4" />
                <rect y="9" width={w} height="8" rx="4" fill={colour} />
              </g>
            ))}
          </g>
        </g>
        <g className={`${ease} delay-75 group-hover:-translate-y-3`}>
          <rect x="356" y="70" width="224" height="148" rx="20" fill="#141414" stroke="#ffffff" strokeOpacity=".14" />
          <text x="378" y="102" fontSize="15" fill="#a3a3a3">
            Your health risk
          </text>
          <g fill="none" strokeWidth="13" strokeLinecap="round">
            <path d="M414 190 A54 54 0 0 1 436.2 146.3" stroke="#4f9d5a" />
            <path d="M455 137.2 A54 54 0 0 1 481 137.2" stroke="#e0a03a" />
            <path d="M499.8 146.3 A54 54 0 0 1 522 190" stroke="#d9534a" />
          </g>
          <path d="M468 190 L474 152" stroke="#fafafa" strokeWidth="5" strokeLinecap="round" />
          <circle cx="468" cy="190" r="7" fill="#fafafa" />
        </g>
        <g className={`${ease} delay-150 group-hover:-translate-y-3`}>
          <rect x="356" y="238" width="224" height="92" rx="20" fill="#141414" stroke="#ffffff" strokeOpacity=".14" />
          <circle cx="398" cy="284" r="20" fill="#4f9d5a" />
          <path d="M389 284 L396 291 L408 277" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="432" y="279" fontSize="17" fontWeight="600" fill="#fafafa">
            Healthier pick
          </text>
          <text x="432" y="300" fontSize="14" fill="#a3a3a3">
            chosen for you
          </text>
        </g>
      </svg>
    </div>
  );
}
