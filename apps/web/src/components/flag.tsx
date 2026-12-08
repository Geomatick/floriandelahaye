import type { ReactNode } from "react";

/** Drapeaux en SVG (les emojis drapeaux ne s'affichent pas sous Windows). */
const FLAGS: Record<string, { label: string; svg: ReactNode }> = {
  fr: {
    label: "France",
    svg: (
      <>
        <rect width="30" height="20" fill="#fff" />
        <rect width="10" height="20" fill="#002654" />
        <rect x="20" width="10" height="20" fill="#ce1126" />
      </>
    ),
  },
  gb: {
    label: "Royaume-Uni",
    svg: (
      <>
        <clipPath id="flag-gb">
          <path d="M0 0v20h30V0z" />
        </clipPath>
        <g clipPath="url(#flag-gb)">
          <path d="M0 0v20h30V0z" fill="#012169" />
          <path d="M0 0l30 20m0-20L0 20" stroke="#fff" strokeWidth="4" />
          <path d="M0 0l30 20m0-20L0 20" stroke="#c8102e" strokeWidth="1.6" />
          <path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="6" />
          <path d="M15 0v20M0 10h30" stroke="#c8102e" strokeWidth="3.6" />
        </g>
      </>
    ),
  },
  pt: {
    label: "Portugal",
    svg: (
      <>
        <rect width="30" height="20" fill="#da291c" />
        <rect width="12" height="20" fill="#046a38" />
        <circle cx="12" cy="10" r="4" fill="#ffe900" />
        <path d="M10 7.5h4v3.6a2 2 0 0 1-4 0z" fill="#da291c" stroke="#fff" strokeWidth="0.6" />
      </>
    ),
  },
  es: {
    label: "Espagne",
    svg: (
      <>
        <rect width="30" height="20" fill="#aa151b" />
        <rect y="5" width="30" height="10" fill="#f1bf00" />
      </>
    ),
  },
};

const BY_LANGUAGE: Record<string, keyof typeof FLAGS> = {
  français: "fr",
  anglais: "gb",
  portugais: "pt",
  espagnol: "es",
};

export function LanguageFlag({ language, className = "" }: { language: string; className?: string }) {
  const code = BY_LANGUAGE[language.trim().toLowerCase()];
  if (!code) return null;
  const flag = FLAGS[code];
  return (
    <svg
      data-flag={flag.label}
      viewBox="0 0 30 20"
      width="21"
      height="14"
      aria-hidden
      className={`shrink-0 rounded-[2px] ring-1 ring-black/10 ${className}`}
    >
      {flag.svg}
    </svg>
  );
}
