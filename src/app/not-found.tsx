import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-sm text-accent-soft">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-white">This page doesn&apos;t exist.</h1>
      <p className="mt-3 text-muted">The link may be broken, or the page may have moved.</p>
      <div className="mt-8">
        <ButtonLink href="/" variant="solid">
          Back home
        </ButtonLink>
      </div>
    </div>
  );
}
