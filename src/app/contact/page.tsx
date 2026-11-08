import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { SocialIcon } from "@/components/icons";
import { CvButton, PageHeader } from "@/components/ui";
import { profile, socials } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk."
        intro="Have an internship opportunity, a project idea or just want to say hi? Send me a message and I'll reply as soon as I can."
      />

      <div className="grid gap-8 md:grid-cols-[1fr_340px]">
        <section aria-label="Contact form" className="spot-card animate-rise rounded-3xl border border-line bg-ink-2/80 p-6 md:p-8">
          <ContactForm />
        </section>

        <aside className="animate-rise space-y-3 [animation-delay:120ms]">
          {socials.map((s) => (
            <a
              key={s.key}
              href={s.href}
              target={s.key === "email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="spot-card group flex items-center gap-4 rounded-2xl border border-line bg-ink-2/80 p-4 transition-transform hover:-translate-y-0.5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-navy/60 text-muted transition-colors group-hover:text-white">
                <SocialIcon name={s.key} className="size-[18px]" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-white">{s.label}</span>
                <span className="block truncate text-sm text-muted">{s.handle}</span>
              </span>
            </a>
          ))}
          <div className="pt-3">
            <CvButton className="w-full justify-center" />
          </div>
        </aside>
      </div>
    </>
  );
}
