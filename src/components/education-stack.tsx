import type { Education } from "@/content/portfolio";

/**
 * Natural sticky stack: the cards sit in normal page flow and each one sticks at the same offset
 * below the navbar (see `.edu-stack` in globals.css). Later cards have higher z-index, so as the page
 * scrolls each card travels up and covers the one before it. Scrolling back up reveals them in reverse,
 * and the stack releases on its own when the list ends. On small screens and with reduced motion the
 * sticky rule is off, leaving a regular vertical list.
 */
export function EducationStack({ items }: { items: Education[] }) {
  const ranges = items.map((item) => item.dates);

  return (
    <ol className="edu-stack mt-10 flex flex-col gap-6">
      {items.map((item, i) => (
        <li key={item.degree} className="edu-stack-card" style={{ zIndex: i + 1 }}>
          <EducationCard item={item} index={i} ranges={ranges} />
        </li>
      ))}
    </ol>
  );
}

function EducationCard({ item, index, ranges }: { item: Education; index: number; ranges: string[] }) {
  const meta = [item.school, item.location, item.dates, item.detail].filter(Boolean);

  return (
    <article className="flex h-full flex-col gap-8 rounded-[28px] border border-sage/70 bg-[#fcfbf8] p-7 shadow-[0_1px_2px_rgb(28_46_35/0.05),0_18px_40px_-24px_rgb(28_46_35/0.35)] md:flex-row md:items-stretch md:justify-between md:gap-10 md:p-10 lg:p-12">
      <div className="flex min-w-0 flex-col">
        <p className="font-mono text-sm text-forest tabular-nums md:text-base">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-4 font-display text-[1.75rem] leading-[1.08] font-semibold tracking-[-0.025em] md:mt-auto md:text-[2.25rem] lg:text-[2.75rem]">
          {item.degree}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-ink/80 md:text-lg">
          {meta.map((part, i) => (
            <span key={part}>
              {i > 0 && (
                <span aria-hidden="true" className="px-2 text-sage">
                  ·
                </span>
              )}
              <span className={i === 0 ? "font-medium text-ink" : ""}>{part}</span>
              {i < meta.length - 1 && <span className="sr-only">,</span>}
            </span>
          ))}
        </p>
      </div>

      {/* Decorative: the card's own dates are in the text above. */}
      <ol
        aria-hidden="true"
       
        className="flex shrink-0 gap-5 border-t border-sage/50 pt-5 md:w-44 md:flex-col md:justify-center md:gap-0 md:border-t-0 md:border-l md:pt-0 md:pl-8"
      >
        {ranges.map((range, i) => {
          const current = i === index;
          return (
            <li key={range} className="relative flex items-center gap-3 md:py-2.5">
              <span
                className={`size-2 shrink-0 rounded-full md:absolute md:-left-[calc(2rem+4.5px)] ${
                  current ? "bg-forest ring-4 ring-sage/40" : "border border-sage bg-[#fcfbf8]"
                }`}
              />
              <span
                className={`font-mono text-sm tabular-nums ${current ? "font-semibold text-forest" : "text-ink-muted"}`}
              >
                {range}
              </span>
            </li>
          );
        })}
      </ol>
    </article>
  );
}
