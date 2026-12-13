import { skillGroups } from "@/data/profile";
import { SkillIcon } from "../icons";
import Reveal from "../Reveal";

export default function Stack() {
  const tech = skillGroups.filter((g) => g.title === "Languages" || g.title === "Tools & Frameworks");
  const other = skillGroups.filter((g) => !tech.includes(g));

  return (
    <section id="stack" aria-labelledby="stack-title" className="frame">
      <div className="hr-cross" />
      <div className="frame-pad py-20 md:py-28">
        <Reveal as="h2" id="stack-title" className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
          My Stack.
        </Reveal>

        {tech.map((g, gi) => (
          <div key={g.title} className="mt-12">
            <Reveal as="h3" className="text-sm text-muted">
              {g.title}
            </Reveal>
            <ul className="focus-group mt-6 grid grid-cols-4 gap-y-10 sm:grid-cols-6 lg:grid-cols-8">
              {g.skills.map((s, i) => (
                <Reveal as="li" key={s.name} delay={gi * 60 + i * 50} className="focus-item">
                  <div tabIndex={0} className="group relative flex flex-col items-start outline-none">
                    <SkillIcon
                      name={s.icon}
                      className="size-8 text-fg transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1 group-hover:scale-125 group-focus-visible:scale-125"
                    />
                    <span aria-hidden className="pointer-events-none absolute left-0 top-full mt-2 translate-y-1 whitespace-nowrap rounded-full bg-fg px-2.5 py-1 text-[11px] text-bg opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      {s.name}
                    </span>
                    <span className="sr-only">{s.name}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        ))}

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {other.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 120}>
              <h3 className="text-sm text-muted">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li
                    key={s.name}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-elev px-3.5 py-2 text-sm transition-colors duration-300 hover:bg-elev-2"
                  >
                    <SkillIcon name={s.icon} className="size-4 text-muted" />
                    {s.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
