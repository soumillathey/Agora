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
 * Sumi brush strokes. Each is a filled, tapered calligraphic shape: a loaded
 * press where the brush lands, thinning to a tail. Two SVG effects sell it:
 *  - rough edges (turbulence displacement), and
 *  - dry-brush bristle streaks that open up toward the tail (a mask made of
 *    horizontal noise, with a solid gradient over the loaded head).
 */
const SUMI_SHAPES = {
  // long horizontal stroke, heavy start, fine tail
  sweep:
    "M10 36 C6 22 26 12 50 16 C130 22 250 15 370 19 C455 22 530 21 594 25 C540 30 455 33 365 35 C245 38 125 44 52 46 C28 48 12 45 10 36 Z",
  // shorter, slightly arched stroke
  arc: "M12 40 C8 27 30 18 56 20 C150 12 280 8 400 14 C480 18 545 26 592 34 C540 33 470 30 395 30 C280 30 160 38 60 46 C34 50 14 49 12 40 Z",
  // fat rising stroke used behind the hero
  rise: "M14 48 C8 30 34 16 66 18 C170 10 300 4 430 8 C500 10 560 14 596 18 C560 26 500 34 425 38 C300 46 170 52 70 56 C40 58 18 58 14 48 Z",
} as const;

export function SumiStroke({
  id,
  shape = "sweep",
  className,
  flip = false,
}: {
  /** Unique per page: used to scope the SVG filter/mask ids. */
  id: string;
  shape?: keyof typeof SUMI_SHAPES;
  className?: string;
  flip?: boolean;
}) {
  const seed = id.length * 7 + (shape === "arc" ? 3 : shape === "rise" ? 11 : 0);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 64"
      preserveAspectRatio="none"
      className={cn("text-[#1E1D1B]", flip && "-scale-x-100", className)}
    >
      <defs>
        <filter id={`${id}-rough`} x="-3%" y="-30%" width="106%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
        </filter>
        <filter id={`${id}-bristle`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0025 0.32" numOctaves="2" seed={seed + 5} />
          <feColorMatrix values="3.2 0 0 0 -1.15  3.2 0 0 0 -1.15  3.2 0 0 0 -1.15  0 0 0 0 1" />
          <feComponentTransfer>
            <feFuncR type="discrete" tableValues="0 1" />
            <feFuncG type="discrete" tableValues="0 1" />
            <feFuncB type="discrete" tableValues="0 1" />
          </feComponentTransfer>
        </filter>
        <linearGradient id={`${id}-load`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.38" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="0.72" stopColor="#fff" stopOpacity="0.15" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="64">
          <rect width="600" height="64" fill="#fff" filter={`url(#${id}-bristle)`} />
          <rect width="600" height="64" fill={`url(#${id}-load)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-dry)`}>
        <path d={SUMI_SHAPES[shape]} fill="currentColor" filter={`url(#${id}-rough)`} />
      </g>
    </svg>
  );
}

/** A sumi stroke used as a pause between sections. */
export function BrushDivider({
  id,
  shape = "sweep",
  flip = false,
  className,
}: {
  id: string;
  shape?: keyof typeof SUMI_SHAPES;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={cn("flex justify-center py-2", className)}>
      <SumiStroke id={id} shape={shape} flip={flip} className="h-6 w-[min(520px,72%)] opacity-80 md:h-7" />
    </div>
  );
}

/** Vermilion hanko seal. `chars` should be 1–4 kanji; laid out in a 2-column seal grid. */
export function Hanko({ chars, label, className }: { chars: string; label: string; className?: string }) {
  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        "inline-grid h-12 w-12 shrink-0 rotate-[-4deg] grid-cols-2 place-items-center rounded-[6px] border-[2.5px] border-[#B33A2B] p-0.5 font-[family-name:var(--font-mincho)] text-[15px] font-extrabold leading-none text-[#B33A2B] [writing-mode:vertical-rl]",
        className,
      )}
    >
      {chars.split("").map((c, i) => (
        <span key={i} aria-hidden="true">
          {c}
        </span>
      ))}
    </span>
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
