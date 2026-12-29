import type { ReactNode } from "react";
import { ArrowIcon } from "./icons";

export const contactCardClass =
  "group flex w-full items-center gap-3 rounded-md border border-sage/30 bg-paper/[0.06] px-4 py-4 text-left transition-[background-color,border-color] duration-200 hover:border-sage/60 hover:bg-paper/[0.1] sm:w-auto sm:min-w-[20rem] sm:gap-4 sm:px-5";

/** Inner layout shared by the contact cards (icon, label, value, arrow). */
export function ContactCardBody({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-sage/30 text-sage">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-sage">
          {label}
        </span>
        <span className="mt-0.5 block text-[0.9rem] font-medium break-words text-paper sm:text-[0.95rem]">
          {value}
        </span>
      </span>
      <ArrowIcon className="shrink-0 text-sage/70 transition-transform duration-200 group-hover:text-paper motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
    </>
  );
}
