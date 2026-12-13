import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa6";
import { LuArrowUpRight, LuBrainCircuit, LuBadgeCheck } from "react-icons/lu";
import { SiCisco, SiGoogle } from "react-icons/si";
import { certifications } from "@/data/profile";
import Reveal from "../Reveal";

const issuerIcons: Record<string, IconType> = {
  Google: SiGoogle,
  Cisco: SiCisco,
  LinkedIn: FaLinkedinIn,
  "DeepLearning.AI": LuBrainCircuit,
};

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="cert-title" className="frame">
      <div className="hr-cross" />
      <div className="frame-pad py-20 md:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="cert-title" className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
            Certifications.
          </h2>
          <p className="text-sm text-muted">{certifications.length} completed · always learning</p>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => {
            const Icon = issuerIcons[c.issuer] ?? LuBadgeCheck;
            const Card = c.url ? "a" : "div";
            return (
              <Reveal as="li" key={c.name} delay={(i % 3) * 100} className="h-full">
                <Card
                  {...(c.url ? { href: c.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col panel rounded-3xl p-6 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:bg-elev-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-full bg-elev-3 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[-12deg] group-hover:scale-110">
                      <Icon aria-hidden className="size-[18px]" />
                    </span>
                    <span className="font-mono text-xs text-dim">{c.date}</span>
                  </div>
                  <h3 className="mt-8 text-lg font-medium leading-snug tracking-[-0.02em]">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-8">
                    <ul className="flex flex-wrap gap-1.5" aria-label="Skills">
                      {c.skills.map((s) => (
                        <li key={s} className="rounded-full bg-elev-2 px-2.5 py-1 text-[11px] text-muted">
                          {s}
                        </li>
                      ))}
                    </ul>
                    {c.url && <LuArrowUpRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:rotate-45" />}
                  </div>
                  {c.credentialId && <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-dim">ID · {c.credentialId}</p>}
                </Card>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
