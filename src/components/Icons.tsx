import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (props: P, w = 1.3) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth: w,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});

export const ArrowRight = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base(p)}>
    <path d="M3 12h17M14 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRight = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base(p)}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const Phone = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base(p)}>
    <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
  </svg>
);

export const Pin = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base(p)}>
    <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

export const Globe = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
  </svg>
);

export const Play = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base(p)}>
    <rect x="2.5" y="5" width="19" height="14" rx="3" />
    <path d="m10 9.5 5 2.5-5 2.5Z" fill="currentColor" />
  </svg>
);

export const Check = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base(p, 1.6)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const WhatsApp = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...p}>
    <path
      fill="currentColor"
      d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.23 8.23 0 0 1 8.24 8.24c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06a6.7 6.7 0 0 1-3.37-2.94c-.25-.44.25-.41.72-1.36.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.67.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74 1.58.68 2.2.74 2.99.62.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.22-.16-.47-.29Z"
    />
  </svg>
);

/* ── Fine line icons (48 grid) for Matta-Sure™ checks & project demand ── */
const L = (p: P, children: React.ReactNode) => (
  <svg viewBox="0 0 48 48" width="40" height="40" {...base(p, 1.1)}>
    {children}
  </svg>
);

export const ICONS = {
  search: (p: P) => L(p, <><circle cx="21" cy="21" r="11" /><path d="m29 29 11 11M16 21h10M21 16v10" /></>),
  inspect: (p: P) => L(p, <><path d="M7 22 24 9l17 13" /><path d="M11 19v20h26V19" /><path d="M20 39V29h8v10" /><path d="M31 25h4v4h-4z" /></>),
  documents: (p: P) => L(p, <><path d="M14 6h15l8 8v28H14z" /><path d="M29 6v8h8M19 22h13M19 28h13M19 34h8" /><path d="M10 11v35h22" /></>),
  scale: (p: P) => L(p, <><path d="M24 7v34M14 41h20M10 13h28" /><path d="m10 13-6 13h12zM38 13l-6 13h12z" /><path d="M4 26a6 4 0 0 0 12 0M32 26a6 4 0 0 0 12 0" /></>),
  location: (p: P) => L(p, <><path d="M24 43s-12-10-12-21a12 12 0 0 1 24 0c0 11-12 21-12 21Z" /><path d="m19 22 3.5 3.5L29.5 18" /></>),
  chart: (p: P) => L(p, <><path d="M6 42h36M10 42V30M19 42V22M28 42V26M37 42V12" /><path d="m8 22 10-8 9 4 12-11" /><path d="M33 7h6v6" /></>),
  opinion: (p: P) => L(p, <><path d="M7 10h34v22H22l-9 8v-8H7z" /><path d="M15 18h18M15 24h11" /></>),
  key: (p: P) => L(p, <><circle cx="16" cy="24" r="8" /><circle cx="16" cy="24" r="2.5" /><path d="M24 24h18M36 24v6M41 24v4" /></>),
  bell: (p: P) => L(p, <><path d="M8 34h32M24 12v-4M20 8h8" /><path d="M10 34a14 14 0 0 1 28 0" /><path d="M6 40h36" /></>),
  briefcase: (p: P) => L(p, <><rect x="6" y="14" width="36" height="25" rx="2" /><path d="M18 14V9h12v5M6 25h36M22 25v4h4v-4" /></>),
  sofa: (p: P) => L(p, <><path d="M10 26v-6a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v6" /><path d="M6 26a3 3 0 0 1 6 0v4h24v-4a3 3 0 0 1 6 0v10H6z" /><path d="M10 36v4M38 36v4" /></>),
  income: (p: P) => L(p, <><ellipse cx="20" cy="14" rx="12" ry="5" /><path d="M8 14v8c0 2.8 5.4 5 12 5s12-2.2 12-5v-8" /><path d="M8 22v8c0 2.8 5.4 5 12 5" /><path d="m30 40 4-6 4 3 5-8" /></>),
  managed: (p: P) => L(p, <><rect x="11" y="8" width="26" height="34" rx="2" /><path d="M19 8V5h10v3M17 20l3 3 5-6M17 31l3 3 5-6M29 21h4M29 32h4" /></>),
};
