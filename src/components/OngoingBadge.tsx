/** Small pill with a pulsing dot, shown on projects that are still being built. */
export default function OngoingBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-current/25 px-2.5 py-0.5 text-xs font-medium ${className}`}>
      <span aria-hidden className="relative flex size-1.5">
        <span className="absolute inset-0 rounded-full bg-emerald-500 motion-safe:animate-ping" />
        <span className="relative size-1.5 rounded-full bg-emerald-500" />
      </span>
      Ongoing
    </span>
  );
}
