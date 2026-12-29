"use client";

import { useEffect, useId, useRef, useState, type MouseEvent, type RefObject } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist/legacy/build/pdf.mjs";
import { profile } from "@/content/portfolio";
import { ContactCardBody, contactCardClass } from "./contact-card";
import { CloseIcon, DocumentIcon, DownloadIcon } from "./icons";

const DOWNLOAD_NAME = "Gaurav_More_Resume.pdf";
// Copied into /public by scripts/copy-pdf-worker.mjs.
const WORKER_SRC = "/pdfjs/pdf.worker.min.mjs";

/**
 * Résumé contact card that opens the PDF in an on-page viewer.
 * Pages are drawn with PDF.js so every page scrolls inline, including on iPhone Safari,
 * where an <iframe> would only show the first page. Without JavaScript the link opens the PDF.
 */
export function ResumeCard({ url }: { url: string }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  const show = (event: MouseEvent) => {
    event.preventDefault();
    setOpen(true);
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    // Lets CSS fade out the floating site header behind the viewer.
    document.documentElement.dataset.resumeOpen = "";
  };

  const close = () => dialogRef.current?.close();

  // Fires for ×, Escape, and outside taps alike.
  const onClose = () => {
    setOpen(false);
    document.documentElement.style.overflow = "";
    delete document.documentElement.dataset.resumeOpen;
    triggerRef.current?.focus();
  };

  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
      delete document.documentElement.dataset.resumeOpen;
    },
    [],
  );

  return (
    <>
      <a
        ref={triggerRef}
        href={url}
        onClick={show}
        aria-haspopup="dialog"
        className={contactCardClass}
      >
        <ContactCardBody icon={<DocumentIcon size={18} />} label="Résumé (PDF)" value="View or download résumé" />
      </a>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={onClose}
        className="resume-dialog fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-paper backdrop:bg-forest/55 backdrop:backdrop-blur-[6px]"
      >
        {/* Clicks that land outside the panel close the viewer. */}
        <div
          className="flex h-full w-full items-center justify-center p-2 sm:p-6"
          onClick={(event) => event.target === event.currentTarget && close()}
        >
          <div className="flex h-full max-h-[64rem] w-full max-w-[56rem] flex-col rounded-2xl border border-white/20 bg-[#1c2e23]/85 p-1.5 text-left shadow-[0_24px_80px_-20px_rgb(0_0_0/0.55),inset_0_1px_0_rgb(255_255_255/0.12)] backdrop-blur-xl sm:p-2">
            {/* On very narrow phones the buttons wrap below the title rather than truncating it. */}
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 py-1.5 pr-0.5 pl-2.5 sm:gap-x-2 sm:py-2 sm:pr-1 sm:pl-4">
              <h2
                id={titleId}
                className="shrink-0 font-display text-sm font-semibold tracking-tight sm:text-lg"
              >
                {profile.displayName} — Résumé
              </h2>
              <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
                <a
                  href={url}
                  download={DOWNLOAD_NAME}
                  className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-paper px-2.5 text-[0.8rem] font-semibold text-deep transition-colors hover:bg-white sm:gap-2 sm:px-4 sm:text-sm"
                >
                  <DownloadIcon />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close résumé"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-paper transition-colors hover:bg-white/10"
                >
                  <CloseIcon size={18} />
                </button>
              </div>
            </div>

            <div
              ref={scrollerRef}
              tabIndex={0}
              aria-label="Résumé pages"
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-xl bg-[#e7e6df] p-2 text-ink focus-visible:outline-offset-[-2px] sm:p-4"
            >
              {open && <PdfPages url={url} scrollerRef={scrollerRef} />}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

type LoadState = "loading" | "ready" | "error";

function PdfPages({ url, scrollerRef }: { url: string; scrollerRef: RefObject<HTMLDivElement | null> }) {
  const [state, setState] = useState<LoadState>("loading");
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [width, setWidth] = useState(0);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  // Fit pages to the scroll area's content width.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const measure = () => {
      const style = getComputedStyle(scroller);
      const inner = scroller.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      setWidth(Math.floor(inner));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    return () => observer.disconnect();
  }, [scrollerRef]);

  useEffect(() => {
    let cancelled = false;
    let destroyTask: (() => void) | undefined;

    (async () => {
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = WORKER_SRC;
      const task = pdfjs.getDocument({ url });
      destroyTask = () => void task.destroy();
      const loaded = await task.promise;
      if (cancelled) return;
      setDoc(loaded);
      setState("ready");
    })().catch(() => !cancelled && setState("error"));

    return () => {
      cancelled = true;
      destroyTask?.();
    };
  }, [url]);

  useEffect(() => {
    if (!doc || width === 0) return;
    const tasks: RenderTask[] = [];
    let cancelled = false;
    // Render at device resolution so text stays sharp; capped to keep mobile memory in check.
    const ratio = Math.min(window.devicePixelRatio || 1, 3);

    (async () => {
      for (let n = 1; n <= doc.numPages; n++) {
        const page = await doc.getPage(n);
        const canvas = canvasRefs.current[n - 1];
        if (cancelled || !canvas) return;
        const fit = width / page.getViewport({ scale: 1 }).width;
        const viewport = page.getViewport({ scale: fit * ratio });
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${Math.floor(viewport.height / ratio)}px`;
        const task = page.render({ canvas, canvasContext: canvas.getContext("2d")!, viewport });
        tasks.push(task);
        await task.promise.catch(() => {});
      }
    })();

    return () => {
      cancelled = true;
      tasks.forEach((task) => task.cancel());
    };
  }, [doc, width]);

  if (state === "error") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="font-medium">The résumé couldn’t be displayed here.</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-forest underline underline-offset-4">
          Open the PDF in a new tab
        </a>
      </div>
    );
  }

  if (state === "loading" || !doc) {
    return (
      <div role="status" className="flex h-full items-center justify-center p-6 text-sm text-ink-muted">
        Loading résumé…
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 sm:gap-4">
      {Array.from({ length: doc.numPages }, (_, i) => (
        <canvas
          key={i}
          ref={(el) => {
            canvasRefs.current[i] = el;
          }}
          role="img"
          aria-label={`Résumé page ${i + 1} of ${doc.numPages}`}
          className="block bg-white shadow-[0_1px_2px_rgb(0_0_0/0.08),0_4px_16px_-6px_rgb(0_0_0/0.18)]"
          style={{ width, aspectRatio: "8.5 / 11" }}
        />
      ))}
    </div>
  );
}
