import { education } from "@/content/portfolio";
import { Container, Eyebrow } from "./container";
import { EducationStack } from "./education-stack";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="pt-24 pb-24 md:pt-32 md:pb-32">
      <Container>
        <Eyebrow className="text-forest">Education</Eyebrow>
        <h2
          id="education-heading"
          className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.03em] md:text-5xl"
        >
          Mechanical engineering
        </h2>
        <EducationStack items={education} />
      </Container>
    </section>
  );
}
