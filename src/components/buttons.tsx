import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-5 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-200 motion-safe:hover:-translate-y-px";

/** Buttons for the textured green surfaces. */
export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: "primary" | "secondary" }) {
  const styles =
    variant === "primary"
      ? "bg-paper text-deep hover:bg-white"
      : "border border-sage/40 text-paper/90 hover:border-paper/70 hover:bg-paper/5 hover:text-paper";
  return <a className={`${base} ${styles} ${className}`} {...props} />;
}
