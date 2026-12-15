import { LuArrowUpRight, LuFileText } from "react-icons/lu";
import { profile, socials } from "@/data/profile";
import ContactForm from "../ContactForm";
import CvButton from "../CvButton";
import CopyEmail from "../CopyEmail";
import { socialIcons } from "../icons";
import Reveal from "../Reveal";

export default function Contact() {
  const links = socials.filter((s) => s.key !== "email");
  return (
    <section id="contact" aria-labelledby="contact-title" className="frame">
      <div className="hr-cross" />
      <div className="frame-pad grid gap-14 py-20 md:py-28 lg:grid-cols-[1fr_1fr]">
        <div>
          <Reveal>
            <h2 id="contact-title" className="text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
              Let&apos;s build
              <br />
              something.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted">Have a question, an idea or a project in mind? Send me a message.</p>
          </Reveal>
          <Reveal delay={120} className="mt-10">
            <CopyEmail email={profile.email} />
          </Reveal>
          <Reveal delay={200} className="mt-8 flex flex-wrap gap-2">
            {links.map((s) => {
              const Icon = socialIcons[s.key];
              return (
                <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer me" className="btn btn-sm" aria-label={`${s.label} (${s.handle})`}>
                  <Icon aria-hidden className="size-3.5" />
                  {s.label}
                  <LuArrowUpRight aria-hidden className="btn-arrow size-3.5" />
                </a>
              );
            })}
            <CvButton className="btn btn-sm btn-solid">
              <LuFileText aria-hidden className="size-3.5" /> My CV
            </CvButton>
          </Reveal>
        </div>
        <Reveal delay={150}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
