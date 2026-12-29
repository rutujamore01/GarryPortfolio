import type { ReactNode } from "react";
import { contact, footer, profile } from "@/content/portfolio";
import { Container, Eyebrow } from "./container";
import { ContactCardBody, contactCardClass } from "./contact-card";
import { LinkedInIcon, MailIcon } from "./icons";
import { ResumeCard } from "./resume-viewer";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="surface-texture">
      <Container className="flex flex-col items-center py-24 text-center md:py-32">
        <Eyebrow className="text-sage">Contact</Eyebrow>
        <h2
          id="contact-heading"
          className="mt-5 max-w-[16ch] font-display text-[clamp(2.75rem,7vw,4.75rem)] leading-[1] font-semibold tracking-[-0.035em]"
        >
          {contact.heading}
        </h2>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-paper/90">{contact.body}</p>

        <ul className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <li>
            <ContactCard
              href={`mailto:${profile.email}`}
              icon={<MailIcon size={18} />}
              label="Email"
              value={profile.email}
            />
          </li>
          {profile.resumeUrl && (
            <li>
              <ResumeCard url={profile.resumeUrl} />
            </li>
          )}
        </ul>

        {profile.linkedinUrl && (
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={contact.linkedinLabel}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-sage/30 px-4 text-sm font-medium text-paper/85 transition-colors hover:border-sage/60 hover:bg-paper/[0.06] hover:text-paper"
          >
            <LinkedInIcon className="text-sage" />
            LinkedIn
          </a>
        )}
      </Container>
    </section>
  );
}

function ContactCard({ href, ...body }: { href: string; icon: ReactNode; label: string; value: string }) {
  return (
    <a href={href} className={contactCardClass}>
      <ContactCardBody {...body} />
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative z-10">
      <Container className="flex flex-col items-center gap-0.5 py-4 text-center text-sm sm:py-5 sm:flex-row sm:justify-between sm:text-left">
        <p className="text-paper/80">
          <span className="font-semibold text-paper">{footer.name}</span>{" "}
          <span className="px-1 text-sage/50">|</span> {footer.title}
        </p>
        <p className="text-sage">{footer.copyright}</p>
      </Container>
    </footer>
  );
}
