import { headlineResults } from "@/content/portfolio";
import { Container } from "./container";

export function ResultsStrip() {
  return (
    <section id="achievements" aria-labelledby="results-heading" className="pt-16 md:pt-24">
      <Container>
        <h2
          id="results-heading"
          className="text-xs font-semibold uppercase tracking-[0.16em] text-forest"
        >
          Results at SuperAbrasives
        </h2>
        <ul className="mt-6 grid grid-cols-1 gap-x-6 md:grid-cols-3">
          {headlineResults.map((result) => (
            <li key={result.label} className="border-t-2 border-ink py-6 md:py-8">
              <p className="font-display text-7xl leading-none font-semibold tracking-[-0.045em] lg:text-[6.5rem]">
                {result.value}
              </p>
              <p className="mt-3 font-display text-xl font-medium md:text-2xl">{result.label}</p>
              <p className="mt-2 max-w-[22rem] text-sm leading-relaxed text-ink-muted">
                {result.context}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
