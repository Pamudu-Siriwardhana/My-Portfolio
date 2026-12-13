import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";

export default function NotFound() {
  return (
    <section className="frame frame-pad flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <p className="intro font-mono text-sm text-dim">404</p>
      <h1 className="intro mt-4 text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-[0.95] tracking-[-0.05em]" style={{ "--delay": "100ms" } as React.CSSProperties}>
        This page wandered off.
      </h1>
      <Link href="/" className="btn btn-solid intro mt-10" data-magnetic style={{ "--delay": "200ms" } as React.CSSProperties}>
        <LuArrowLeft aria-hidden className="size-4" /> Back home
      </Link>
    </section>
  );
}
