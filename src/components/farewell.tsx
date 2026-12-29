import type { CSSProperties } from "react";
import Image from "next/image";
import { farewell } from "@/content/portfolio";
import { SiteFooter } from "./contact";
import { Container } from "./container";
import { StreetPlayback } from "./farewell-street";

// Sizes and positions are in stage units (`--u` in globals.css: 1px on desktop, smaller on narrow screens).
// Sprite sheets in /public/street, built by scripts/build-street-sprites.mjs from pedestrian-sprites.zip.
// Each holds two square walking frames side by side.
type Sprite = "backpack-commuter" | "coffee-walker" | "tote-carrier" | "phone-walker" | "walking-pair";

/** The direction each figure faces as drawn in its PNG. */
const FACING: Record<Sprite, "left" | "right"> = {
  "backpack-commuter": "right",
  "tote-carrier": "right",
  "walking-pair": "right",
  "coffee-walker": "left",
  "phone-walker": "left",
};

type Walker = {
  sprite: Sprite;
  /** Frame height (and width) in stage units. */
  h: number;
  /** Seconds to cross the street, and seconds per frame of the two-frame walk. */
  dur: number;
  step: number;
  /** Where in its loop the walker starts (0–1), so people are spread out from the first frame. */
  phase: number;
  /** Resting position (% of the stage width) for the reduced-motion still. */
  still: number;
};

const PORTRAIT_W = 300;

// Far lane, behind Gaurav, walking right on the pavement line.
const backLane: Walker[] = [
  { sprite: "backpack-commuter", h: 168, dur: 34, step: 0.62, phase: 0.05, still: 9 },
  { sprite: "tote-carrier", h: 160, dur: 38, step: 0.58, phase: 0.22, still: 23 },
  { sprite: "coffee-walker", h: 172, dur: 31, step: 0.64, phase: 0.4, still: 35 },
  { sprite: "walking-pair", h: 166, dur: 36, step: 0.6, phase: 0.57, still: 66 },
  { sprite: "phone-walker", h: 176, dur: 29, step: 0.66, phase: 0.72, still: 79 },
  { sprite: "coffee-walker", h: 156, dur: 40, step: 0.56, phase: 0.88, still: 92 },
];

// Near lane, in front, walking left. Feet fall below the frame so only the lower torso is overlapped.
const frontLane: Walker[] = [
  { sprite: "tote-carrier", h: 262, dur: 19, step: 0.52, phase: 0.1, still: 16 },
  { sprite: "backpack-commuter", h: 272, dur: 17, step: 0.5, phase: 0.45, still: 84 },
  { sprite: "phone-walker", h: 252, dur: 21, step: 0.54, phase: 0.78, still: 70 },
];

const BACK_GROUND = 58; // pavement line height above the stage base
const FRONT_DROP = 162; // how far the near lane's feet sit below the frame, so only heads and upper bodies show

const walkerStyle = (w: Walker, bottom: number): CSSProperties =>
  ({
    "--w": `calc(${w.h} * var(--u))`,
    "--still": `${w.still}%`,
    "--step": `${w.step}s`,
    bottom: `calc(${bottom} * var(--u))`,
    height: `calc(${w.h} * var(--u))`,
    animationDuration: `${w.dur}s`,
    animationDelay: `${-w.phase * w.dur}s`,
  }) as CSSProperties;

/**
 * A square window onto one half of a two-frame sprite sheet; CSS swaps between the halves.
 * The outer `.walker` track carries the route, so mirroring this inner window to match the walking
 * direction never affects the path or the frame swap.
 */
function SpriteFrame({ sprite, heading }: { sprite: Sprite; heading: "left" | "right" }) {
  const flip = FACING[sprite] !== heading;
  return (
    <div
      data-sprite={sprite}
      data-facing={heading}
      className="walker-figure h-full overflow-hidden"
      style={{ width: "var(--w)", transform: flip ? "scaleX(-1)" : undefined }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- a plain lazy <img> keeps the sprite sheet's exact 2:1 layout */}
      <img src={`/street/${sprite}.webp`} alt="" width={1120} height={560} loading="lazy" decoding="async" className="sprite-sheet block h-full w-[200%] max-w-none" />
    </div>
  );
}

/**
 * Closing street scene: a slim heading row, then a textured dome where pedestrians walk past
 * Gaurav's anchored portrait in two lanes. The copyright footer sits on the same dome surface,
 * directly below the artwork, and outside the <section> so it keeps its page-footer landmark role.
 */
export function Farewell() {
  return (
    <div data-farewell className="relative overflow-hidden bg-deep">
      <section aria-labelledby="farewell-heading">
        <Container className="flex items-center justify-between gap-4 py-6 md:py-8">
          <h2
            id="farewell-heading"
            className="font-display text-2xl leading-none font-semibold tracking-[-0.02em] text-paper md:text-[2rem]"
          >
            {farewell.heading}
          </h2>
          <div className="flex items-center gap-3 sm:gap-5">
            <StreetPlayback />
            <a
              href="#top"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium text-sage underline-offset-4 transition-colors hover:text-paper hover:underline"
            >
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </Container>

        {/* Layers: dome (extends under the copyright line), far lane, anchored portrait, near lane.
            Each lane clips to the stage so walkers enter and leave unseen and the near lane is cropped at the base. */}
        <div className="farewell-stage relative">
          <div data-layer="dome" aria-hidden="true" className="farewell-dome surface-texture absolute inset-x-0 top-0" />
          <div aria-hidden="true" className="absolute inset-0 z-[1] overflow-hidden">
            <div className="street-pavement absolute inset-x-0" style={{ bottom: `calc(${BACK_GROUND} * var(--u))` }} />
            {backLane.map((w, i) => (
              <div key={`b${i}`} className="walker walker-right absolute inset-x-0" style={walkerStyle(w, BACK_GROUND - 2)}>
                <SpriteFrame sprite={w.sprite} heading="right" />
              </div>
            ))}
          </div>
          <Image
            src={farewell.portrait.src}
            width={farewell.portrait.width}
            height={farewell.portrait.height}
            alt={farewell.portrait.alt}
            // Served as-is: the optimizer can re-encode to JPEG for some clients, which would drop the transparency.
            unoptimized
            className="absolute bottom-0 z-[2] h-auto"
            style={{ left: `calc(50% - ${PORTRAIT_W / 2} * var(--u))`, width: `calc(${PORTRAIT_W} * var(--u))` }}
          />
          <div aria-hidden="true" className="absolute inset-0 z-[3] overflow-hidden">
            {frontLane.map((w, i) => (
              <div key={`f${i}`} className="walker walker-left absolute inset-x-0" style={walkerStyle(w, -FRONT_DROP)}>
                <SpriteFrame sprite={w.sprite} heading="left" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
