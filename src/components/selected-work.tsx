import { caseStudies, type CaseStudy } from "@/content/portfolio";
import { Container, Eyebrow } from "./container";

export function SelectedWork() {
  const [featured, ...rest] = caseStudies;

  return (
    <section id="work" aria-labelledby="work-heading" className="pt-24 md:pt-32">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow className="text-forest">Selected work</Eyebrow>
            <h2
              id="work-heading"
              className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.03em] md:text-5xl"
            >
              Three changes and what they improved
            </h2>
          </div>
          <p className="max-w-[30rem] text-base leading-relaxed text-ink-muted lg:col-span-5 lg:self-end">
            Each case leads with its strongest result. Open a case to see the problem, what I did,
            and where each result came from.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <CaseCard study={featured} index={1} featured />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:content-start">
            {rest.map((study, i) => (
              <CaseCard key={study.id} study={study} index={i + 2} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function CaseCard({
  study,
  index,
  featured = false,
}: {
  study: CaseStudy;
  index: number;
  featured?: boolean;
}) {
  const headingId = `case-${study.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className={`flex h-full flex-col rounded-md border border-line bg-[#fcfbf8] transition-[border-color,box-shadow] duration-200 hover:border-ink/30 hover:shadow-[0_1px_2px_rgb(30_42_34/0.06),0_8px_24px_-12px_rgb(30_42_34/0.18)] ${
        featured ? "p-6 md:p-10" : "p-6 md:p-8"
      }`}
    >
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest">
        <span className="font-mono whitespace-nowrap tabular-nums">Case 0{index}</span>
        <span aria-hidden="true" className="h-px w-6 bg-forest/40" />
        {study.eyebrow}
        {featured && <span className="sr-only">(featured)</span>}
      </p>
      <h3
        id={headingId}
        className={`mt-4 font-display font-semibold tracking-[-0.025em] ${
          featured ? "text-3xl leading-[1.1] md:text-[2.5rem]" : "text-2xl leading-tight"
        }`}
      >
        {study.title}
      </h3>

      <div className={`border-t border-line ${featured ? "mt-8 pt-8" : "mt-6 pt-6"}`}>
        <p
          className={`font-display leading-none font-semibold tracking-[-0.045em] text-forest ${
            featured ? "text-7xl md:text-8xl" : "text-6xl"
          }`}
        >
          {study.headline.value}
        </p>
        <p className={`mt-2 font-medium ${featured ? "text-xl" : "text-lg"}`}>
          {study.headline.label}
        </p>
      </div>

      <ul
        className={`grid gap-x-6 gap-y-4 ${featured ? "mt-8 sm:grid-cols-3" : "mt-6 grid-cols-2"}`}
      >
        {study.supporting.map((metric) => (
          <li key={metric.label} className="border-l-2 border-sage pl-3">
            <p className="font-display text-2xl font-semibold tracking-[-0.02em]">{metric.value}</p>
            <p className="mt-1 text-sm leading-snug text-ink-muted">{metric.label}</p>
          </li>
        ))}
      </ul>

      <div aria-hidden="true" className="flex-1" />
      <details data-animate className="group mt-8 border-t border-line">
        <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 pt-4 text-sm font-semibold text-forest transition-colors hover:text-ink">
          <span>
            <span className="group-open:hidden">Read the case</span>
            <span className="hidden group-open:inline">Hide the case</span>
            <span className="sr-only">: {study.title}</span>
          </span>
          <span
            aria-hidden="true"
            className="relative flex size-7 items-center justify-center rounded-sm border border-line transition-colors group-hover:border-ink/40"
          >
            <span className="absolute h-px w-3 bg-current" />
            <span className="absolute h-3 w-px bg-current transition-transform duration-200 group-open:scale-y-0" />
          </span>
        </summary>

        <div className="space-y-6 pt-6 pb-1 text-[0.95rem] leading-relaxed">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Problem
            </h4>
            <p className="mt-2">{study.problem}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              What I did
            </h4>
            <ul className="mt-2 space-y-2">
              {study.actions.map((action) => (
                <li key={action} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-forest" />
                  {action}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Result
            </h4>
            <div className={`mt-3 grid gap-4 ${featured && study.results.length > 1 ? "sm:grid-cols-2" : ""}`}>
              {study.results.map((group) => (
                <div key={group.source} className="rounded-sm bg-paper p-4">
                  <p className="text-sm font-semibold">{group.source}</p>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {group.metrics.map((metric) => (
                      <li key={metric.label}>
                        <span className="font-semibold text-forest">{metric.value}</span>{" "}
                        {metric.label}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {study.note && <p className="mt-4 text-sm text-ink-muted">{study.note}</p>}
          </div>
        </div>
      </details>
    </article>
  );
}
