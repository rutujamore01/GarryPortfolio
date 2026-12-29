import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Farewell } from "@/components/farewell";
import { Hero } from "@/components/hero";
import { ResultsStrip } from "@/components/results-strip";
import { SelectedWork } from "@/components/selected-work";
import { SiteHeader } from "@/components/site-header";
import { Skills } from "@/components/skills";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-sm bg-paper px-4 py-3 text-sm font-semibold text-deep focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <div className="surface-grid">
          <ResultsStrip />
          <SelectedWork />
          <Experience />
          <Skills />
          <Education />
        </div>
        <Contact />
      </main>
      <Farewell />
    </>
  );
}
