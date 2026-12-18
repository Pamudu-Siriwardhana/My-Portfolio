/** Small round badge with three dots orbiting a centre dot. Used inside primary buttons. */
export default function OrbitIcon({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`relative grid shrink-0 place-items-center rounded-full bg-[var(--bg)] ${className}`}>
      <span className="absolute inset-[22%] animate-[orbit_6s_linear_infinite] group-hover/btn:animate-[orbit_1.2s_linear_infinite]">
        <span className="absolute left-1/2 top-0 size-1 -translate-x-1/2 rounded-full bg-[var(--fg)]" />
        <span className="absolute bottom-[8%] left-0 size-1 rounded-full bg-[var(--fg)] opacity-70" />
        <span className="absolute bottom-[8%] right-0 size-1 rounded-full bg-[var(--fg)] opacity-40" />
      </span>
      <span className="size-1.5 rounded-full bg-[var(--fg)]" />
    </span>
  );
}

/** Per-project soft gradient "wallpaper" behind its visual. */
export const wallpapers: Record<string, string> = {
  "nutrition-analysis":
    "radial-gradient(110% 90% at 12% 10%, rgb(96 168 74 / 0.5), transparent 55%), radial-gradient(90% 80% at 92% 92%, rgb(206 128 44 / 0.45), transparent 60%), linear-gradient(160deg, #131b11, #1a150d)",
  fixit:
    "radial-gradient(120% 90% at 10% 10%, rgb(214 38 95 / 0.55), transparent 55%), radial-gradient(90% 80% at 90% 90%, rgb(64 72 140 / 0.6), transparent 60%), linear-gradient(160deg, #1b1420, #0f1220)",
  "malabe-spares-depot":
    "radial-gradient(110% 90% at 85% 10%, rgb(222 150 60 / 0.5), transparent 55%), radial-gradient(90% 80% at 10% 95%, rgb(40 120 110 / 0.55), transparent 60%), linear-gradient(160deg, #1d1810, #0d1715)",
  "disk-cleaner":
    "radial-gradient(110% 90% at 12% 8%, rgb(49 87 181 / 0.6), transparent 55%), radial-gradient(90% 80% at 92% 95%, rgb(91 127 214 / 0.35), transparent 60%), linear-gradient(160deg, #0e1b3f, #05070d)",
  portfolio:
    "radial-gradient(110% 90% at 15% 10%, rgb(255 255 255 / 0.2), transparent 55%), radial-gradient(90% 80% at 90% 92%, rgb(110 125 160 / 0.4), transparent 60%), linear-gradient(160deg, #1b1b1e, #0d0d10)",
};
export const defaultWallpaper = "linear-gradient(160deg, #222, #111)";
