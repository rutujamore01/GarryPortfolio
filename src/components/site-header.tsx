"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { contact, nav, profile } from "@/content/portfolio";
import { GearGIcon, LinkedInIcon, MailIcon } from "./icons";

type OpenSource = "hover" | "click";

const CLOSE_DELAY_MS = 160;
const WORDMARK_MS = 1200;

// Small brass icons with a 44px tap target (the ::after extends the 36px circle).
const iconButton =
  "relative flex size-9 items-center justify-center rounded-full text-[#8a6c42] transition-colors after:absolute after:-inset-1 after:content-[''] hover:bg-sage/35 hover:text-[#6f5532] focus-visible:bg-sage/35 focus-visible:text-[#6f5532]";

export function SiteHeader() {
  const [open, setOpenState] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const closeTimer = useRef<number | undefined>(undefined);
  // Refs mirror the open state so back-to-back events (hover, then click) see it immediately.
  const openRef = useRef(false);
  // "hover" panels close when the pointer leaves; "click" panels stay until dismissed.
  const sourceRef = useRef<OpenSource>("click");
  // After a mouse click closes the panel, ignore hover until the pointer leaves.
  const suppressHover = useRef(false);

  const cancelClose = () => window.clearTimeout(closeTimer.current);

  const setOpen = (next: boolean, source: OpenSource = "click") => {
    openRef.current = next;
    if (next) sourceRef.current = source;
    setOpenState(next);
  };

  useEffect(() => {
    if (!open) return;

    const close = (returnFocus = false) => {
      window.clearTimeout(closeTimer.current);
      openRef.current = false;
      setOpenState(false);
      if (returnFocus) buttonRef.current?.focus();
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(rootRef.current?.contains(document.activeElement) ?? false);
      }
    };
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    const onFocusIn = (event: FocusEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open]);

  useEffect(() => cancelClose, []);

  // Show the full name briefly on load, then settle on the GM monogram (once per page load).
  const [showMark, setShowMark] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setShowMark(true), WORDMARK_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // Desktop hover: the button and panel share one hover region, so the
  // pointer can travel from the dots into the panel without it closing.
  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || suppressHover.current) return;
    cancelClose();
    if (!openRef.current) setOpen(true, "hover");
  };

  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    suppressHover.current = false;
    if (openRef.current && sourceRef.current === "hover") {
      cancelClose();
      closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
    }
  };

  const onButtonClick = (event: MouseEvent) => {
    cancelClose();
    if (!openRef.current) {
      setOpen(true, "click");
    } else if (sourceRef.current === "hover") {
      // Clicking a hover-opened panel pins it open instead of closing it.
      sourceRef.current = "click";
    } else {
      setOpen(false);
      // detail > 0 means a real pointer click rather than Enter/Space.
      if (event.detail > 0) suppressHover.current = true;
    }
  };

  const focusLink = (index: number) => {
    const count = nav.length;
    linkRefs.current[(index + count) % count]?.focus();
  };

  const onButtonKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true, "click");
      const target = event.key === "ArrowDown" ? 0 : nav.length - 1;
      requestAnimationFrame(() => focusLink(target));
    }
  };

  const onPanelKeyDown = (event: KeyboardEvent) => {
    const index = linkRefs.current.findIndex((link) => link === document.activeElement);
    if (index === -1) return;
    const moves: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowUp: index - 1,
      Home: 0,
      End: nav.length - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      focusLink(moves[event.key]);
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-5">
      <div
        ref={rootRef}
        className="pointer-events-auto relative w-full max-w-[34rem]"
        onPointerLeave={onPointerLeave}
      >
        <div className="flex h-12 items-center justify-between rounded-full border border-ink/[0.07] bg-[#f7f6f1]/90 pr-1.5 pl-5 text-ink shadow-[0_1px_1px_rgb(28_46_35/0.04),0_6px_20px_-10px_rgb(28_46_35/0.22)] backdrop-blur-md">
          {/* Wordmark and monogram share one fixed box so the header never shifts during the crossfade. */}
          <a
            href="#top"
            aria-label={`${profile.displayName} — back to top`}
            data-mark={showMark ? "on" : "off"}
            className="brand-swap group relative flex h-10 w-[7.25rem] items-center"
          >
            <span
              aria-hidden="true"
              className="brand-word absolute inset-y-0 left-0 flex items-center font-display text-base font-semibold tracking-tight whitespace-nowrap group-hover:text-forest"
            >
              {profile.displayName}
            </span>
            <span
              aria-hidden="true"
              className="brand-mark absolute inset-y-0 left-0 flex items-center text-forest group-hover:text-deep"
            >
              <GearGIcon />
            </span>
          </a>

          <div className="flex items-center">
            {/* On sm+ this wrapper anchors the dropdown directly below the dots;
                on mobile the panel spans the pill instead. */}
            <div className="sm:relative">
              <button
                ref={buttonRef}
                type="button"
                aria-label="Menu"
                aria-expanded={open}
                aria-controls={panelId}
                onPointerEnter={onPointerEnter}
                onClick={onButtonClick}
                onKeyDown={onButtonKeyDown}
                className={`${iconButton} ${open ? "bg-sage/35 text-[#6f5532]" : ""}`}
              >
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="8" cy="3" r="1.35" />
                  <circle cx="8" cy="8" r="1.35" />
                  <circle cx="8" cy="13" r="1.35" />
                </svg>
              </button>

              {/* pt keeps the gap between header and panel inside the hover region. */}
              <div
                id={panelId}
                onPointerEnter={onPointerEnter}
                onKeyDown={onPanelKeyDown}
                className={`absolute top-full right-0 left-0 pt-1.5 transition-[opacity,translate,visibility] duration-200 ease-out sm:right-auto sm:left-1/2 sm:w-56 sm:-translate-x-1/2 sm:pt-2.5 ${
                  open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-0.5 opacity-0"
                }`}
              >
                <nav
                  aria-label="Primary"
                  className="rounded-2xl border border-ink/[0.07] bg-[#f7f6f1] p-1.5 text-ink shadow-[0_1px_1px_rgb(28_46_35/0.04),0_12px_32px_-14px_rgb(28_46_35/0.3)]"
                >
                  <ul className="flex flex-col gap-0.5">
                    {nav.map((item, i) => (
                      <li key={item.href}>
                        <a
                          ref={(el) => {
                            linkRefs.current[i] = el;
                          }}
                          href={item.href}
                          onClick={() => {
                            cancelClose();
                            setOpen(false);
                          }}
                          className="flex min-h-11 items-center rounded-xl px-3.5 text-[0.9rem] font-medium transition-colors hover:bg-sage/35 focus-visible:bg-sage/35 focus-visible:outline-offset-0"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>

            <span aria-hidden="true" className="mx-1.5 h-5 w-px bg-ink/15" />

            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={contact.linkedinLabel}
                className={iconButton}
              >
                <LinkedInIcon />
              </a>
            )}
            <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.displayName}`} className={iconButton}>
              <MailIcon />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
