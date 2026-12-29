"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * Playback for the farewell street. The walking loops are pure CSS; this pauses them while the
 * scene is offscreen or when the visitor presses Pause, and reveals the dome once on first view.
 * Without JavaScript the loops simply run; with reduced motion the CSS shows a still scene.
 */
export function StreetPlayback() {
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-farewell]");
    if (!root) return;
    const motion = window.matchMedia(REDUCED);

    const stage = root.querySelector<HTMLElement>(".farewell-stage") ?? root;
    let revealed = motion.matches || stage.getBoundingClientRect().top < window.innerHeight;
    if (!revealed) root.dataset.dome = "pending";

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        delete root.dataset.offscreen;
        if (!revealed) {
          revealed = true;
          requestAnimationFrame(() => requestAnimationFrame(() => delete root.dataset.dome));
        }
      } else {
        root.dataset.offscreen = "";
      }
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-farewell]");
    if (!root) return;
    if (paused) root.dataset.paused = "";
    else delete root.dataset.paused;
  }, [paused]);

  if (reduced) return null;

  return (
    <button
      type="button"
      onClick={() => setPaused((value) => !value)}
      aria-pressed={paused}
      aria-label={paused ? "Play street animation" : "Pause street animation"}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-sage/30 text-sage transition-colors hover:border-sage/60 hover:text-paper"
    >
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
        {paused ? <path d="M4 2.5v9l7.5-4.5Z" /> : <path d="M3.5 2.5h2.5v9H3.5ZM8 2.5h2.5v9H8Z" />}
      </svg>
    </button>
  );
}
