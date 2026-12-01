import React from "react";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Container({
  children,
  className,
  wide = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** Matches the two-column hero width instead of the narrower content width. */
  wide?: boolean;
}) {
  return (
    <div className={cn("mx-auto w-full px-4 sm:px-6", wide ? "max-w-[1400px] lg:px-8" : "max-w-6xl", className)}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
  label,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  label?: string;
}) {
  return (
    <section id={id} aria-label={label} className={cn("scroll-mt-20 py-12 text-center md:py-20", className)}>
      <Container>{children}</Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Typography                                                          */
/* ------------------------------------------------------------------ */

export function SectionHeading({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "mx-auto max-w-3xl text-[28px] font-semibold leading-[1.15] tracking-tight text-[#1E1D1B] text-balance md:text-[42px]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function SectionSubtitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#6B6862] text-pretty md:text-lg", className)}>
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Badges                                                              */
/* ------------------------------------------------------------------ */

// Traditional Japanese colours, flat (no gradients): matcha, ai, kohaku, shu, fuji, asagi, nezumi
const BADGE_TONES = {
  green: "border-[#4A6741]/25 bg-[#DCE1C8] text-[#3E5736]",
  blue: "border-[#2E4A62]/20 bg-[#DADFE3] text-[#2E4A62]",
  amber: "border-[#9A6B1E]/20 bg-[#EEE2C6] text-[#86591A]",
  red: "border-[#B33A2B]/20 bg-[#F0D9D2] text-[#9C3224]",
  purple: "border-[#6D5D86]/20 bg-[#E2DDE6] text-[#5D4F74]",
  cyan: "border-[#2F7676]/20 bg-[#D6E3DF] text-[#2A6766]",
  gray: "border-[#1E1D1B]/12 bg-[#E2DED3] text-[#4A4844]",
} as const;

export type BadgeTone = keyof typeof BADGE_TONES;

export function Badge({
  children,
  tone = "green",
  icon,
  size = "md",
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  icon?: React.ReactNode;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1 rounded-[6px] border font-medium",
        size === "sm" ? "px-1.5 py-0.5 text-[10px] font-bold tracking-wide" : "px-2 py-0.5 text-xs",
        BADGE_TONES[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

/** Paper tray that frames a card or group of cards (a slightly darker washi fold). */
export function CardShell({
  children,
  className,
  padding = "md",
  rounded = "lg",
}: {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "xs" | "sm" | "md";
  rounded?: "sm" | "md" | "lg" | "full";
}) {
  const pad = { none: "", xs: "p-1.5", sm: "p-3", md: "p-3 md:p-5" }[padding];
  const round = { sm: "rounded-[14px]", md: "rounded-[18px]", lg: "rounded-[18px] md:rounded-[22px]", full: "rounded-full" }[rounded];
  return (
    <div className={cn("border border-[#1E1D1B]/10 bg-[#E4E0D5]/70 text-left", pad, round, className)}>
      {children}
    </div>
  );
}

export function Card({
  children,
  className,
  rounded = "md",
}: {
  children: React.ReactNode;
  className?: string;
  rounded?: "md" | "lg" | "full";
}) {
  const round = { md: "rounded-[10px]", lg: "rounded-[14px]", full: "rounded-full" }[rounded];
  return (
    <div
      className={cn(
        "flex flex-col border border-[#1E1D1B]/10 bg-[#F5F3EC] text-left",
        round,
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Feature card: header text on top, illustration panel below. */
export function DisplayCard({
  eyebrow,
  title,
  description,
  children,
  center = false,
  className,
}: {
  eyebrow: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <Card rounded="lg" className={cn("h-full overflow-hidden", className)}>
      <div className="p-6">
        <div className="flex items-center">{eyebrow}</div>
        <h3 className="mt-5 text-lg font-semibold leading-snug text-[#1E1D1B]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#6B6862]">{description}</p>
      </div>
      <div
        className={cn(
          "mt-auto flex min-h-44 flex-1 border-t border-[#E2DED3] bg-[#F0EDE5]",
          center ? "items-center justify-center p-6" : "items-end",
        )}
      >
        {children}
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A6741] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ECE9E0]",
        size === "lg" ? "min-h-[48px] px-6 text-[15px]" : "min-h-[40px] px-4 text-sm",
        variant === "primary"
          ? "bg-[#4A6741] text-[#F5F3EC] hover:bg-[#3E5736]"
          : "border border-[#1E1D1B]/25 bg-transparent text-[#1E1D1B] hover:bg-[#1E1D1B]/[0.05]",
        className,
      )}
    >
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Japanese accents                                                    */
/* ------------------------------------------------------------------ */

/*
 * Brush stroke divider, drawn like the calligraphic 一 ("one"): an angled
 * entry where the brush lands, a slim body, and a small press-and-lift at the
 * end. Painted in matcha with softly rough edges and a faint dry-brush texture
 * through the middle of the stroke only.
 */
const ICHI_STROKE =
  "M14 13 C30 9 44 11 60 14 C120 17 190 15 250 13 C268 12 282 12 290 17 C294 21 290 27 280 27 C262 26 248 24 230 24 C170 24 110 26 60 25 C40 25 24 25 16 22 C10 20 9 15 14 13 Z";

export function SumiStroke({ id, className, flip = false }: { id: string; className?: string; flip?: boolean }) {
  const seed = id.length * 7;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 304 40"
      preserveAspectRatio="none"
      className={cn("text-[#4A6741]", flip && "-scale-x-100", className)}
    >
      <defs>
        <filter id={`${id}-rough`} x="-2%" y="-30%" width="104%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" />
        </filter>
        <filter id={`${id}-bristle`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.45" numOctaves="2" seed={seed + 5} />
          <feColorMatrix values="2.4 0 0 0 -0.55  2.4 0 0 0 -0.55  2.4 0 0 0 -0.55  0 0 0 0 1" />
        </filter>
        {/* Solid ink at the entry and the end press; slightly dry through the body */}
        <linearGradient id={`${id}-load`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.25" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.82" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="304" height="40">
          <rect width="304" height="40" fill="#fff" filter={`url(#${id}-bristle)`} />
          <rect width="304" height="40" fill={`url(#${id}-load)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-dry)`}>
        <path d={ICHI_STROKE} fill="currentColor" filter={`url(#${id}-rough)`} />
      </g>
    </svg>
  );
}

/** A matcha brush stroke used as a pause between sections. */
export function BrushDivider({ id, flip = false, className }: { id: string; flip?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex justify-center py-10 md:py-16", className)}>
      <SumiStroke id={id} flip={flip} className="h-7 w-[min(340px,80%)] opacity-90 md:h-9 md:w-[460px]" />
    </div>
  );
}

/** Small mincho kanji with an English gloss for screen readers. */
export function Kanji({ children, gloss, className }: { children: string; gloss: string; className?: string }) {
  return (
    <span lang="ja" title={gloss} className={cn("font-[family-name:var(--font-mincho)] font-semibold", className)}>
      <span aria-hidden="true">{children}</span>
      <span className="sr-only">{gloss}</span>
    </span>
  );
}
