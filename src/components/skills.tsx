import { skillGroups } from "@/content/portfolio";
import { Container, Eyebrow } from "./container";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="pt-24 md:pt-32">
      <Container>
        <Eyebrow className="text-forest">Skills</Eyebrow>
        <h2
          id="skills-heading"
          className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.03em] md:text-5xl"
        >
          Planning, materials, and quality
        </h2>

        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {skillGroups.map((group) => (
            <li key={group.name} className="rounded-md border border-sage/60 bg-sage/20 p-6 md:p-8">
              <h3 className="font-display text-xl font-semibold tracking-[-0.015em]">{group.name}</h3>
              <ul className="mt-4 space-y-1.5 text-[0.95rem] leading-relaxed">
                {group.primary.map((skill) => (
                  <li key={skill.label} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-forest/60" />
                    <span className={skill.strong ? "font-semibold text-ink" : "text-ink/85"}>
                      {skill.label}
                    </span>
                  </li>
                ))}
              </ul>
              {group.secondary.length > 0 && (
                <p className="mt-5 border-t border-sage/50 pt-4 text-sm leading-relaxed text-ink-muted">
                  <span className="sr-only">Also: </span>
                  {group.secondary.join(" · ")}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
