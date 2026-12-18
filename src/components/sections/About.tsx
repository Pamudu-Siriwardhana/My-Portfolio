import Image from "next/image";
import { LuArrowUpRight, LuMapPin } from "react-icons/lu";
import { activities, certifications, education, profile, projects, socials } from "@/data/profile";
import { socialIcons } from "../icons";
import DataViz from "../DataViz";
import LocalTime from "../LocalTime";
import Reveal from "../Reveal";

const MOSAIC = 6;

export default function About() {
  const journey = [
    ...education.map((e) => ({
      title: e.degree,
      org: e.institution,
      place: e.institution.includes("Dharmasoka") ? "Ambalangoda, LK" : "Colombo, LK",
      when: e.period.replace("Present", "Now"),
    })),
    ...activities.map((a) => ({ title: a.role, org: a.detail, place: "", when: "" })),
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="frame">
      <div className="hr-cross" />
      <div className="frame-pad py-20 md:py-28">
        <Reveal>
          <h2 id="about-title" className="text-lg text-muted">
            About me
          </h2>
        </Reveal>
        <div className="mt-8 grid max-w-4xl gap-4 text-muted md:grid-cols-2 md:gap-8">
          {profile.bio.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 100} className="leading-relaxed">
              {p}
            </Reveal>
          ))}
        </div>
        <Reveal delay={200} className="mt-8 flex flex-wrap gap-2">
          {socials
            .filter((s) => s.key === "github" || s.key === "linkedin")
            .map((s) => {
              const Icon = socialIcons[s.key];
              return (
                <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer me" className="btn btn-sm" aria-label={`${s.label} (${s.handle})`}>
                  <Icon aria-hidden className="size-3.5" />
                  {s.label}
                  <LuArrowUpRight aria-hidden className="btn-arrow size-3.5" />
                </a>
              );
            })}
        </Reveal>

        {/* Bento tiles */}
        <div className="focus-group mt-16 grid auto-rows-[150px] grid-cols-2 gap-4 md:auto-rows-[190px] md:grid-cols-4">
          {/* Photo: stays pixelated + grey until you hover it */}
          <Reveal bare className="focus-item group relative row-span-2 overflow-hidden panel rounded-3xl">
            <Image
              src="/images/profile-portrait.jpg"
              alt={`${profile.name} in a black shirt and glasses`}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover object-top grayscale transition-[filter,transform] duration-1000 group-hover:scale-105 group-hover:grayscale-0"
            />
            <Mosaic />
          </Reveal>

          <Reveal delay={80} className="focus-item flex flex-col justify-between panel rounded-3xl p-6">
            <span className="text-sm text-muted">Projects</span>
            <span className="text-5xl font-semibold tracking-[-0.05em]">{String(projects.length).padStart(2, "0")}</span>
          </Reveal>

          <Reveal delay={160} className="focus-item flex flex-col justify-between panel rounded-3xl p-6">
            <span className="text-sm text-muted">Certifications</span>
            <span className="text-5xl font-semibold tracking-[-0.05em]">{String(certifications.length).padStart(2, "0")}</span>
          </Reveal>

          {/* classification chart over a faint dot field */}
          <Reveal delay={240} className="focus-item group relative row-span-2 overflow-hidden panel rounded-3xl max-md:col-span-2 max-md:row-span-1">
            <div aria-hidden className="dot-field absolute inset-0 !opacity-20" />
            <DataViz className="absolute right-3 top-3 h-[calc(100%-1.5rem)] w-[48%] md:inset-x-5 md:top-8 md:h-[calc(100%-6rem)] md:w-[calc(100%-2.5rem)]" />
            <p className="absolute bottom-5 left-6 right-[52%] text-sm text-muted md:right-6">Turning data into decisions.</p>
          </Reveal>

          {/* hackathon screenshot, same treatment as the photo */}
          <Reveal bare className="focus-item group relative col-span-2 overflow-hidden panel rounded-3xl">
            <Image
              src="/images/projects/fixit.jpg"
              alt="FixIT, built at the Hack For Humanity hackathon"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover grayscale transition-[filter,transform] duration-1000 group-hover:scale-105 group-hover:grayscale-0"
            />
            <Mosaic />
            <p className="absolute bottom-3 left-4 rounded-full bg-black/60 px-3 py-1 text-xs text-white/85 backdrop-blur">Hack For Humanity · 6 hours · team of 4</p>
          </Reveal>

          <Reveal delay={120} className="focus-item col-span-2 flex flex-col justify-between panel rounded-3xl p-6">
            <span className="flex items-center gap-2 text-sm text-muted">
              <LuMapPin aria-hidden className="size-4" /> Based in
            </span>
            <span className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{profile.location}</span>
          </Reveal>
          <Reveal delay={180} className="focus-item flex flex-col justify-between panel rounded-3xl p-6">
            <LocalTime />
          </Reveal>
          <Reveal delay={240} className="focus-item flex flex-col justify-between panel rounded-3xl p-6">
            <span className="text-sm text-muted">Member</span>
            <span className="text-3xl font-semibold tracking-[-0.04em]">IEEE</span>
          </Reveal>
        </div>

        {/* Journey */}
        <Reveal as="h3" className="mt-24 text-3xl font-semibold tracking-[-0.04em]">
          Journey
        </Reveal>
        <ol className="mt-8 border-t border-line">
          {journey.map((j, i) => (
            <Reveal
              as="li"
              key={j.title}
              delay={i * 70}
              className="group grid grid-cols-1 gap-1 border-b border-line px-2 py-4 text-sm transition-colors duration-300 hover:bg-elev md:grid-cols-[1.4fr_1.4fr_0.8fr_0.6fr] md:items-center md:gap-6"
            >
              <span className="font-medium transition-transform duration-500 group-hover:translate-x-1.5">{j.title}</span>
              <span className="text-muted">{j.org}</span>
              <span className="text-dim">{j.place}</span>
              <span className="text-dim md:text-right">{j.when}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Grid of blocks over a photo. A scattered few stay as "pixels"; all clear on hover. */
function Mosaic() {
  return (
    <div aria-hidden className="absolute inset-0 grid transition-opacity duration-700 group-hover:opacity-0" style={{ gridTemplateColumns: `repeat(${MOSAIC}, 1fr)`, gridTemplateRows: `repeat(${MOSAIC}, 1fr)` }}>
      {Array.from({ length: MOSAIC * MOSAIC }, (_, i) => {
        // deterministic scatter so server and client match
        const d = ((i * 37) % (MOSAIC * MOSAIC)) * 28;
        const keep = (i * 53) % 7 < 2 ? ((i * 29) % 3) * 0.22 + 0.35 : 0;
        return <span key={i} className="mosaic-cell" style={{ "--d": `${d}ms`, "--keep": keep } as React.CSSProperties} />;
      })}
    </div>
  );
}
