// Line icons drawn on a 16px grid with a 1.3 stroke so they sit together at the same visual weight.

type IconProps = { size?: number; className?: string };

/** Outlined lowercase "in" mark, no surrounding square. */
export function LinkedInIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="3.6" cy="3.55" r="1.25" />
      <rect x="2.45" y="6.15" width="2.3" height="7.1" rx="0.6" />
      <path d="M7.3 6.15h1.1a.6.6 0 0 1 .6.6v.45c.5-.7 1.35-1.2 2.45-1.2 1.65 0 2.55 1.1 2.55 2.95v3.7a.6.6 0 0 1-.6.6h-1.1a.6.6 0 0 1-.6-.6V9.3c0-.85-.4-1.35-1.1-1.35-.9 0-1.5.6-1.5 1.5v3.2a.6.6 0 0 1-.6.6H7.3a.6.6 0 0 1-.6-.6V6.75a.6.6 0 0 1 .6-.6Z" />
    </svg>
  );
}

export function MailIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="1.75" />
      <path d="m2.5 4.25 5.5 4.25 5.5-4.25" />
    </svg>
  );
}

export function DocumentIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 1.75h5.25L12.5 5v8.5a.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75V2.5A.75.75 0 0 1 4 1.75Z" />
      <path d="M9 1.75V5.25h3.5M5.75 8.5h4.5M5.75 11h4.5" />
    </svg>
  );
}

export function ArrowIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4.5 11.5 11.5 4.5M5.75 4.5h5.75v5.75" />
    </svg>
  );
}

export function DownloadIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M8 2v8M4.75 7 8 10.25 11.25 7M2.75 13.25h10.5" />
    </svg>
  );
}

export function CloseIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      className={className}
    >
      <path d="m3.75 3.75 8.5 8.5M12.25 3.75l-8.5 8.5" />
    </svg>
  );
}

/** Gear G: a bold filled G with short gear teeth on its upper-left and an open right side. Drawn for 24–28px. */
export function GearGIcon({ size = 26, className }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12.4 12H20.60A8.6 8.6 0 1 1 17.75 5.61L14.94 8.73A4.4 4.4 0 1 0 14.91 15.30H12.4Z" />
      <rect x="10.6" y="1.2" width="2.8" height="3.2" rx="0.5" transform="rotate(-70 12 12)" />
      <rect x="10.6" y="1.2" width="2.8" height="3.2" rx="0.5" transform="rotate(-38 12 12)" />
      <rect x="10.6" y="1.2" width="2.8" height="3.2" rx="0.5" transform="rotate(-6 12 12)" />
    </svg>
  );
}
