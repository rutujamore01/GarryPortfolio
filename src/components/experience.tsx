import { experience } from "@/content/portfolio";
import { Container, Eyebrow } from "./container";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="pt-24 md:pt-32">
      <Container>
        <Eyebrow className="text-forest">Experience</Eyebrow>
        {/* The label sits above both columns so the heading's first line starts level with the first role. */}
        <div className="mt-4 grid grid-cols-1 gap-10 lg:mt-6 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <h2
              id="experience-heading"
              className="font-display text-[2.125rem] leading-[1.08] font-semibold tracking-[-0.03em] md:text-[2.5rem] lg:sticky lg:top-28 lg:text-[2.75rem]"
            >
              <span className="lg:block">From design</span> <span className="lg:block">to production</span>
            </h2>
          </div>

          <ol className="soft-grid-backdrop relative isolate lg:col-span-8">
            {experience.map((role, i) => (
              <li key={role.company} className="relative pb-12 pl-8 last:pb-0 md:pl-10">
                <span
                  aria-hidden="true"
                  className={`absolute top-2 left-[5px] w-px bg-line ${i === experience.length - 1 ? "h-0" : "bottom-0"}`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 left-0 size-[11px] rounded-full border-2 ${
                    i === 0 ? "border-forest bg-forest" : "border-forest bg-paper"
                  }`}
                />
                <div className="flex flex-col gap-1.5 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <div>
                    <h3 className="font-display text-2xl leading-tight font-semibold tracking-[-0.02em]">
                      {role.title}
                    </h3>
                    <p className="mt-1 text-base text-ink-muted">
                      {role.company} <span className="px-1 text-sage">·</span> {role.location}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-sm text-ink-muted tabular-nums md:text-right">
                    <time dateTime={role.startISO}>{role.start}</time>–
                    {role.endISO ? <time dateTime={role.endISO}>{role.end}</time> : role.end}
                  </p>
                </div>
                <p className="mt-4 leading-relaxed">{role.summary}</p>
                <ul className="mt-4 space-y-2.5 leading-relaxed text-ink/90">
                  {role.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-forest" />
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
