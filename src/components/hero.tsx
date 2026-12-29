import { profile } from "@/content/portfolio";
import { ButtonLink } from "./buttons";
import { Container } from "./container";

export function Hero() {
  return (
    <section id="about" aria-labelledby="hero-heading" className="surface-texture hero-fill flex">
      <Container className="flex flex-col items-center justify-center pt-28 pb-16 text-center md:pt-32 md:pb-20">
        <h1
          id="hero-heading"
          className="font-display text-[clamp(3.25rem,11vw,7.5rem)] leading-[0.95] font-semibold tracking-[-0.035em]"
        >
          {profile.displayName}
        </h1>
        <p className="mt-8 text-lg font-medium text-sage md:mt-10 md:text-xl">{profile.tagline}</p>
        <p className="mt-5 max-w-[580px] text-lg leading-relaxed text-paper/90">{profile.intro}</p>
        <p className="mt-5 flex items-center justify-center gap-2 text-sm text-paper/75">
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 14.5s5-4.6 5-8.5a5 5 0 1 0-10 0c0 3.9 5 8.5 5 8.5Z"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <circle cx="8" cy="6" r="1.8" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          {profile.location}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="#work">Explore my work</ButtonLink>
          <ButtonLink href="#contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
